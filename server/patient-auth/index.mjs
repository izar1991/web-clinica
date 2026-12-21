import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env if present (zero external dependencies)
async function loadDotEnv(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = val;
    }
  } catch {
    // .env is optional
  }
}

await loadDotEnv(path.join(__dirname, '.env'));

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const NODE_ENV = process.env.NODE_ENV || 'development';
const IS_PROD = NODE_ENV === 'production';

const SESSION_SECRET = process.env.SESSION_SECRET || (IS_PROD ? '' : 'dev-only-insecure-secret-change-me');
if (!SESSION_SECRET || SESSION_SECRET.length < 24) {
  throw new Error('SESSION_SECRET debe estar definido con al menos 24 caracteres.');
}

const PUBLIC_WEB_ORIGIN = (process.env.PUBLIC_WEB_ORIGIN || (IS_PROD ? 'https://www.villaquet.com' : 'http://localhost:4321')).replace(/\/$/, '');
const PUBLIC_API_ORIGIN = (process.env.PUBLIC_API_ORIGIN || (IS_PROD ? 'https://acceso.villaquet.com' : `http://localhost:${PORT}`)).replace(/\/$/, '');
const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN || (IS_PROD ? '.villaquet.com' : '');
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || (IS_PROD
    ? 'https://www.villaquet.com,https://villaquet.com'
    : 'http://localhost:4321,http://127.0.0.1:4321'))
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean)
);

const GOOGLE_CLIENT_ID = (process.env.GOOGLE_CLIENT_ID || '').trim();
const GOOGLE_CLIENT_SECRET = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
const GOOGLE_ENABLED = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

const RESEND_API_KEY = (process.env.RESEND_API_KEY || '').trim();
const EMAIL_FROM = (process.env.EMAIL_FROM || 'Centre Sanitari Villaquet <acceso@villaquet.com>').trim();
const ALLOW_DEV_OTP_PREVIEW = !IS_PROD && process.env.ALLOW_DEV_OTP_PREVIEW !== 'false';

const DATA_DIR = path.resolve(__dirname, process.env.DATA_DIR || 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PRICES_FILE = path.resolve(__dirname, process.env.PRICES_FILE || path.join('data', 'prices.json'));

const SESSION_COOKIE = 'vq_session';
const OAUTH_COOKIE = 'vq_oauth';
const SESSION_TTL_SEC = 60 * 60 * 24 * 30; // 30 days
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const OTP_MAX_ATTEMPTS = 5;

await fs.mkdir(DATA_DIR, { recursive: true });

// In-memory OTP store & rate limiter (ephemeral by design)
const otpStore = new Map(); // email -> { salt, hash, expiresAt, attempts, name }
const rateBuckets = new Map(); // key -> { count, resetAt }

function checkRateLimit(key, limit, windowMs) {
  const now = Date.now();
  const existing = rateBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) return false;
  existing.count += 1;
  return true;
}

// Atomic JSON file store for registered web users
let userWriteQueue = Promise.resolve();

async function readUsers() {
  try {
    const raw = await fs.readFile(USERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function upsertUser({ email, name = '', picture = '', provider = 'email', googleSub = '' }) {
  const normalizedEmail = email.trim().toLowerCase();
  const op = userWriteQueue.then(async () => {
    const users = await readUsers();
    const now = new Date().toISOString();
    const prev = users[normalizedEmail];
    const providers = new Set([...(prev?.providers || []), provider]);
    const user = {
      id: prev?.id || crypto.randomUUID(),
      email: normalizedEmail,
      name: (name || prev?.name || normalizedEmail.split('@')[0]).trim().slice(0, 80),
      picture: picture || prev?.picture || '',
      googleSub: googleSub || prev?.googleSub || '',
      providers: [...providers],
      createdAt: prev?.createdAt || now,
      lastLoginAt: now,
    };
    users[normalizedEmail] = user;
    const tmp = `${USERS_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(users, null, 2), { mode: 0o600 });
    await fs.rename(tmp, USERS_FILE);
    return user;
  });
  userWriteQueue = op.catch(() => {});
  return op;
}

async function readPrices() {
  try {
    const raw = await fs.readFile(PRICES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

// HMAC-SHA256 signed stateless tokens (JWT-like, zero dependencies)
function b64urlEncode(buf) {
  return Buffer.from(buf).toString('base64url');
}

function b64urlDecode(str) {
  return Buffer.from(str, 'base64url').toString('utf8');
}

function signToken(payload) {
  const body = b64urlEncode(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(b64urlDecode(body));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const raw = req.headers.cookie || '';
  const out = {};
  for (const part of raw.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

function formatCookie(name, value, maxAgeSec) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (IS_PROD || PUBLIC_API_ORIGIN.startsWith('https://')) parts.push('Secure');
  if (COOKIE_DOMAIN) parts.push(`Domain=${COOKIE_DOMAIN}`);
  return parts.join('; ');
}

function sanitizeReturnPath(dst) {
  if (typeof dst !== 'string') return '/ClubCSV/';
  if (!dst.startsWith('/') || dst.startsWith('//') || dst.includes('\\')) return '/ClubCSV/';
  return /^\/[a-zA-Z0-9_/-]*$/.test(dst) ? dst : '/ClubCSV/';
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function applyCors(req, res) {
  const origin = (req.headers.origin || '').replace(/\/$/, '');
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

function isTrustedPostOrigin(req) {
  const origin = (req.headers.origin || '').replace(/\/$/, '');
  if (origin) return ALLOWED_ORIGINS.has(origin);
  // Allow non-browser curl/health checks only when explicitly sent without Origin in non-prod
  return !IS_PROD;
}

function sendJson(res, statusCode, data, extraCookies = []) {
  if (extraCookies.length) res.setHeader('Set-Cookie', extraCookies);
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function redirect(res, location, extraCookies = []) {
  if (extraCookies.length) res.setHeader('Set-Cookie', extraCookies);
  res.writeHead(302, { Location: location });
  res.end();
}

async function readJsonBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 32 * 1024) throw new Error('payload_too_large');
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function hashOtp(email, code, salt) {
  return crypto.scryptSync(`${email}:${code}`, salt, 32).toString('hex');
}

async function sendOtpEmail(email, code) {
  const subject = `Tu código de acceso a Centre Sanitari Villaquet: ${code}`;
  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#143b39">
      <h2 style="margin:0 0 12px;color:#095456">Centre Sanitari Villaquet</h2>
      <p style="margin:0 0 16px;line-height:1.5">Usa este código de verificación para iniciar sesión en el área de pacientes de la web:</p>
      <p style="font-size:32px;font-weight:800;letter-spacing:8px;background:#eef7f7;color:#095456;padding:16px 20px;border-radius:12px;text-align:center;margin:0 0 16px">${code}</p>
      <p style="margin:0;font-size:13px;color:#5a6578">Este código caduca en 10 minutos. Si no has solicitado este acceso, puedes ignorar este correo.</p>
    </div>
  `;

  if (RESEND_API_KEY) {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [email],
        subject,
        html,
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`Email delivery failed (${resp.status}): ${errText}`);
    }
    return { delivered: true, channel: 'resend' };
  }

  if (!IS_PROD) {
    console.log(`[DEV OTP] Email: ${email} | Código: ${code}`);
    return { delivered: true, channel: 'dev-console' };
  }

  throw new Error('No hay proveedor de correo configurado (define RESEND_API_KEY).');
}

function getSessionFromReq(req) {
  const cookies = parseCookies(req);
  const payload = verifyToken(cookies[SESSION_COOKIE]);
  if (!payload || payload.level !== 1 || !payload.email) return null;
  return payload;
}

function createSessionCookie(user) {
  const token = signToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    picture: user.picture || '',
    level: 1,
    exp: Date.now() + SESSION_TTL_SEC * 1000,
  });
  return formatCookie(SESSION_COOKIE, token, SESSION_TTL_SEC);
}

// Puerto de loopback del túnel privado al servicio de códigos en el Mac Studio.
const waEnabled = process.env.PATIENT_WHATSAPP === 'true';
const waCookie = '__Host-villaquet';
async function waRequest(req, operation, body = {}) {
  const token = parseCookies(req)[waCookie] || '';
  if (!/^[a-zA-Z0-9_-]{0,100}$/.test(token)) throw Error('Invalid challenge');
  return fetch('http://127.0.0.1:8118/auth/' + operation, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
    headers: {'Content-Type':'application/json', Origin:'https://www.villaquet.com',
              Cookie: waCookie + '=' + token},
    body: JSON.stringify(body)
  });
}

async function patientSession(req) {
  const existing = getSessionFromReq(req);
  if (existing || !waEnabled || !parseCookies(req)[waCookie]) return existing;
  const response = await waRequest(req, 'session');
  if (response.ok && (await response.json()).level === 1)
    return {sub:'mobile', name:'Paciente', email:'', picture:''};
  return null;
}


// Solo se admiten las cuatro rutas de la tienda. Nunca se reenvían cookies ni datos de sesión.
function forwardGiftRequest(req, res, buyerFor) {
  const paths=['/gifts/checkout','/gifts/receipt','/gifts/status','/gifts/webhook'];
  if (!paths.includes(req.url)) return false;
  const fail=(status)=>{
    if(!res.headersSent)res.writeHead(status,{'cache-control':'no-store','content-type':'application/json'});
    res.end('{}');
  };
  if(!['POST','OPTIONS'].includes(req.method)) {fail(405);return true;}
  const headers={};
  if(req.url==='/gifts/checkout'||req.url==='/gifts/receipt'){
    if(req.headers.origin!=='https://www.villaquet.com'){fail(403);return true;}
    res.setHeader('Access-Control-Allow-Origin',req.headers.origin);
    res.setHeader('Access-Control-Allow-Credentials','true');
    res.setHeader('Vary','Origin');
    if(req.method==='POST'){
      let buyer;
      try{buyer=buyerFor(req)}catch{buyer=null}
      if(!buyer||!/^[a-f0-9]{64}$/.test(buyer)){fail(401);return true;}
      headers['x-gift-buyer']=buyer;
    }
  }
  for(const name of ['origin','content-type','stripe-signature','cf-connecting-ip']) {
    if(typeof req.headers[name]==='string') headers[name]=req.headers[name];
  }
  const proxy=http.request({hostname:'gift-checkout',port:8791,method:req.method,
      path:req.url,headers,timeout:24000}, upstream=>{
    const allowed={'cache-control':'private, no-store'};
    for(const name of ['content-type','access-control-allow-origin','access-control-allow-methods',
      'access-control-allow-headers','vary','x-content-type-options','referrer-policy']) {
      if(upstream.headers[name])allowed[name]=upstream.headers[name];
    }
    res.writeHead(upstream.statusCode,allowed);
    upstream.on('error',()=>res.destroy());
    upstream.pipe(res);
  });
  proxy.on('timeout',()=>proxy.destroy());
  proxy.on('error',()=>fail(503));
  req.on('aborted',()=>proxy.destroy());
  req.pipe(proxy);
  return true;
}

function giftBuyer(req){
  const session=getSessionFromReq(req);
  if(!session?.sub||!Number.isFinite(session.exp)||session.exp<=Date.now())return null;
  return crypto.createHmac('sha256',SESSION_SECRET).update('gift:'+session.sub).digest('hex');
}

const server = http.createServer(async (req, res) => {
  if (forwardGiftRequest(req, res, giftBuyer)) return;
  applyCors(req, res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || '/', PUBLIC_API_ORIGIN);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  try {
    if (req.method === 'GET' && pathname === '/health') {
      return sendJson(res, 200, {
        ok: true,
        whatsappOtp: waEnabled,
        google: GOOGLE_ENABLED,
        emailOtp: Boolean(RESEND_API_KEY) || !IS_PROD,
        env: NODE_ENV,
      });
    }

    // Google OAuth Start
    if (req.method === 'GET' && pathname === '/auth/google') {
      if (!GOOGLE_ENABLED) {
        return redirect(res, `${PUBLIC_WEB_ORIGIN}/acceso/?error=google_not_configured`);
      }
      const volver = sanitizeReturnPath(url.searchParams.get('volver') || '/ClubCSV/');
      const state = crypto.randomBytes(24).toString('base64url');
      const codeVerifier = crypto.randomBytes(32).toString('base64url');
      const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');

      const oauthStateToken = signToken({
        state,
        codeVerifier,
        volver,
        exp: Date.now() + 10 * 60 * 1000,
      });

      const googleUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      googleUrl.searchParams.set('client_id', GOOGLE_CLIENT_ID);
      googleUrl.searchParams.set('redirect_uri', `${PUBLIC_API_ORIGIN}/auth/google/callback`);
      googleUrl.searchParams.set('response_type', 'code');
      googleUrl.searchParams.set('scope', 'openid email profile');
      googleUrl.searchParams.set('state', state);
      googleUrl.searchParams.set('code_challenge', codeChallenge);
      googleUrl.searchParams.set('code_challenge_method', 'S256');
      googleUrl.searchParams.set('prompt', 'select_account');

      return redirect(res, googleUrl.toString(), [formatCookie(OAUTH_COOKIE, oauthStateToken, 600)]);
    }

    // Google OAuth Callback
    if (req.method === 'GET' && pathname === '/auth/google/callback') {
      const clearOauth = formatCookie(OAUTH_COOKIE, '', 0);
      if (!GOOGLE_ENABLED) {
        return redirect(res, `${PUBLIC_WEB_ORIGIN}/acceso/?error=google_not_configured`, [clearOauth]);
      }

      const code = url.searchParams.get('code') || '';
      const returnedState = url.searchParams.get('state') || '';
      const cookies = parseCookies(req);
      const saved = verifyToken(cookies[OAUTH_COOKIE]);

      if (!code || !saved || !returnedState || saved.state !== returnedState) {
        console.warn('[google callback] invalid state/code', { hasCode: Boolean(code), hasSaved: Boolean(saved), stateMatch: saved?.state === returnedState });
        return redirect(res, `${PUBLIC_WEB_ORIGIN}/acceso/?error=google_state`, [clearOauth]);
      }

      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id: GOOGLE_CLIENT_ID,
          client_secret: GOOGLE_CLIENT_SECRET,
          redirect_uri: `${PUBLIC_API_ORIGIN}/auth/google/callback`,
          grant_type: 'authorization_code',
          code_verifier: saved.codeVerifier,
        }),
      });

      if (!tokenRes.ok) {
        console.warn('[google callback] token exchange failed:', tokenRes.status, await tokenRes.text().catch(() => ''));
        return redirect(res, `${PUBLIC_WEB_ORIGIN}/acceso/?error=google_token`, [clearOauth]);
      }

      const tokenJson = await tokenRes.json();
      const userInfoRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      });

      if (!userInfoRes.ok) {
        return redirect(res, `${PUBLIC_WEB_ORIGIN}/acceso/?error=google_profile`, [clearOauth]);
      }

      const profile = await userInfoRes.json();
      if (!profile.email || profile.email_verified === false) {
        return redirect(res, `${PUBLIC_WEB_ORIGIN}/acceso/?error=google_unverified`, [clearOauth]);
      }

      const user = await upsertUser({
        email: profile.email,
        name: profile.name || profile.given_name || '',
        picture: profile.picture || '',
        provider: 'google',
        googleSub: profile.sub || '',
      });

      const sessionCookie = createSessionCookie(user);
      const dest = sanitizeReturnPath(saved.volver);
      return redirect(res, `${PUBLIC_WEB_ORIGIN}${dest}`, [clearOauth, sessionCookie]);
    }

    // All remaining endpoints require POST + trusted Origin
    if (req.method !== 'POST') {
      return sendJson(res, 405, { error: 'method_not_allowed' });
    }
    if (!isTrustedPostOrigin(req)) {
      return sendJson(res, 403, { error: 'forbidden_origin' });
    }

    if (waEnabled && ['/auth/whatsapp/request','/auth/whatsapp/verify'].includes(pathname)) {
      const action = pathname.split('/').pop();
      if (!checkRateLimit('mobile:' + action + ':' + getClientIp(req), 20, 900000))
        return sendJson(res,429,{error:'Demasiados intentos.'});
      const body = await readJsonBody(req);
      const response = await waRequest(req,action,action === 'request' ? {phone:body.phone} : {code:body.code});
      const result = await response.json();
      const sessionCookie = response.headers.get('set-cookie');
      if (!response.ok || !sessionCookie?.startsWith(waCookie + '=') ||
          (action === 'verify' && result.level !== 1))
        return sendJson(res,403,{error:'No se ha podido verificar el acceso. Consulta con recepción.'});
      return sendJson(res,200,{ok:true,message:result.message},[sessionCookie]);
    }
    if (pathname === '/auth/session') {
      const session = await patientSession(req);
      return sendJson(res, 200, {
        authenticated: Boolean(session),
        level: session ? 1 : 0,
        whatsappOtp: waEnabled,
        google: GOOGLE_ENABLED,
        emailOtp: Boolean(RESEND_API_KEY) || !IS_PROD,
        user: session
          ? { id: session.sub, email: session.email, name: session.name, picture: session.picture || '' }
          : null,
      });
    }

    if (pathname === '/auth/request') {
      const ip = getClientIp(req);
      if (!checkRateLimit(`ip:${ip}`, 10, 15 * 60 * 1000)) {
        return sendJson(res, 429, { error: 'Demasiados intentos. Espera unos minutos antes de volver a intentarlo.' });
      }

      const body = await readJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const name = String(body.name || '').trim().slice(0, 80);

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) {
        return sendJson(res, 400, { error: 'Introduce un correo electrónico válido.' });
      }
      if (!checkRateLimit(`email:${email}`, 5, 15 * 60 * 1000)) {
        return sendJson(res, 429, { error: 'Ya hemos enviado varios códigos a este correo. Espera unos minutos.' });
      }

      const code = String(crypto.randomInt(100000, 1000000));
      const salt = crypto.randomBytes(16).toString('hex');
      otpStore.set(email, {
        salt,
        hash: hashOtp(email, code, salt),
        expiresAt: Date.now() + OTP_TTL_MS,
        attempts: 0,
        name,
      });

      const delivery = await sendOtpEmail(email, code);
      const payload = {
        ok: true,
        message: 'Hemos enviado un código de 6 cifras a tu correo. Revisa también la carpeta de spam.',
      };
      if (ALLOW_DEV_OTP_PREVIEW && delivery.channel === 'dev-console') {
        payload.devCode = code;
        payload.message = `Modo desarrollo local: tu código de verificación es ${code}`;
      }
      return sendJson(res, 200, payload);
    }

    if (pathname === '/auth/verify') {
      const ip = getClientIp(req);
      if (!checkRateLimit(`verify:${ip}`, 20, 15 * 60 * 1000)) {
        return sendJson(res, 429, { error: 'Demasiados intentos. Espera unos minutos.' });
      }

      const body = await readJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const code = String(body.code || '').replace(/\s+/g, '');
      const record = otpStore.get(email);

      if (!record || Date.now() > record.expiresAt) {
        otpStore.delete(email);
        return sendJson(res, 401, { error: 'El código ha caducado o no es válido. Solicita uno nuevo.' });
      }
      if (record.attempts >= OTP_MAX_ATTEMPTS) {
        otpStore.delete(email);
        return sendJson(res, 429, { error: 'Se ha superado el número máximo de intentos. Solicita un nuevo código.' });
      }

      record.attempts += 1;
      const computed = hashOtp(email, code, record.salt);
      const ok = crypto.timingSafeEqual(Buffer.from(computed, 'hex'), Buffer.from(record.hash, 'hex'));
      if (!ok) {
        return sendJson(res, 401, { error: 'El código introducido no coincide. Revísalo e inténtalo de nuevo.' });
      }

      otpStore.delete(email);
      const user = await upsertUser({
        email,
        name: String(body.name || record.name || '').trim(),
        provider: 'email',
      });

      return sendJson(
        res,
        200,
        {
          ok: true,
          user: { id: user.id, email: user.email, name: user.name, picture: user.picture },
        },
        [createSessionCookie(user)]
      );
    }

    if (pathname === '/auth/logout') {
      if (waEnabled && parseCookies(req)[waCookie]) await waRequest(req,'logout');
      return sendJson(res, 200, { ok: true }, [formatCookie(SESSION_COOKIE, '', 0),
        waCookie + '=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax']);
    }

    if (pathname === '/patient/prices') {
      const session = await patientSession(req);
      if (!session) {
        return sendJson(res, 401, { error: 'authentication_required' });
      }
      const body = await readJsonBody(req);
      const keys = Array.isArray(body.keys) ? body.keys.slice(0, 300) : [];
      const catalog = await readPrices();
      const result = {};
      for (const k of keys) {
        if (typeof k === 'string' && /^p\d+$/.test(k) && typeof catalog[k] === 'string') {
          result[k] = catalog[k];
        }
      }
      return sendJson(res, 200, result);
    }

    return sendJson(res, 404, { error: 'not_found' });
  } catch (err) {
    console.error('[patient-auth error]', err);
    return sendJson(res, 500, { error: 'internal_error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Centre Sanitari Villaquet Auth API escuchando en http://${HOST}:${PORT} (${NODE_ENV})`);
  console.log(`  Google OAuth: ${GOOGLE_ENABLED ? 'ACTIVO' : 'desactivado (define GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET)'}`);
  console.log(`  Email OTP:    ${RESEND_API_KEY ? 'Resend API' : IS_PROD ? 'SIN CONFIGURAR' : 'consola local (dev)'}`);
});
