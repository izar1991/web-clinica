const configuredApi = (import.meta.env.PUBLIC_PATIENT_API || '').trim().replace(/\/$/, '');
const isDev = Boolean(import.meta.env.DEV);
const api = configuredApi || (isDev ? 'http://localhost:8787' : '');

const byId = (id) => document.getElementById(id);
const status = byId('patient-status');
const prices = [...document.querySelectorAll('[data-amount]')];
const originalPrices = prices.map((el) => el.textContent);
const navIndicators = [...document.querySelectorAll('[data-patient-nav]')];
const originalNavLabels = navIndicators.map((el) => el.textContent);

let useMobile = false;
let mobileEnabled = false;
const mobileForm = byId('mobile-code');
let pendingEmail = '';
let pendingName = '';

function isValidApiUrl(url) {
  if (!url) return false;
  if (/^https:\/\/[a-z0-9-]+\.villaquet\.com$/i.test(url)) return true;
  if (isDev && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(url)) return true;
  return false;
}

function showClubPayments(values = {}) {
  for (const details of document.querySelectorAll('[data-payment-details]')) {
    const cells = [...details.querySelectorAll('[data-amount]')];
    details.hidden = cells.length !== 3 || !cells.every(el => values[el.dataset.amount]);
  }
}

const clearPrices = () => {
  showClubPayments();
  prices.forEach((el, i) => {
    el.textContent = originalPrices[i];
    el.style.textDecoration = 'underline';
    el.style.pointerEvents = '';
  });
};

function updateNavIndicators(user) {
  document.documentElement.dataset.shopLogin=user?.email?'yes':'no';
  window.dispatchEvent(new Event('shop-session'));
  navIndicators.forEach((el, i) => {
    const link=el.closest('a');
    if(link)link.href=user||location.pathname==='/acceso/'?'/acceso/':'/acceso/?volver='+encodeURIComponent(location.pathname);
    if (user) {
      el.textContent = el.dataset.account || originalNavLabels[i];
      el.dataset.authenticated = 'true';
    } else {
      el.textContent = originalNavLabels[i];
      delete el.dataset.authenticated;
    }
  });
}

async function post(route, body = {}) {
  if (!isValidApiUrl(api)) throw new Error('unavailable');
  const signal = typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
    ? AbortSignal.timeout(12_000)
    : undefined;
  const response = await fetch(api + route, {
    method: 'POST',
    credentials: 'include',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || 'denied');
    err.status = response.status;
    throw err;
  }
  return data;
}

function destination() {
  const dst = new URLSearchParams(location.search).get('volver');
  return dst && /^\/[a-zA-Z0-9_/-]*$/.test(dst) && !dst.startsWith('//') ? dst : '/ClubCSV/';
}

function setStatus(message, tone = 'info') {
  if (!status) return;
  status.textContent = message;
  status.dataset.tone = tone;
}

function readOAuthError() {
  const code = new URLSearchParams(location.search).get('error');
  if (!code) return '';
  const map = {
    google_not_configured: 'El acceso con Google aún no está activado. Puedes entrar con tu correo electrónico.',
    google_state: 'La verificación de seguridad con Google ha caducado. Inténtalo de nuevo.',
    google_token: 'No se pudo completar el inicio de sesión con Google. Inténtalo de nuevo.',
    google_profile: 'No pudimos obtener tu perfil de Google. Prueba de nuevo o accede con tu correo.',
    google_unverified: 'Tu cuenta de Google necesita tener el correo verificado.',
  };
  return map[code] || 'No se pudo completar el acceso con Google. Inténtalo de nuevo.';
}

function renderMemberProfile(user) {
  const nameEl = byId('member-name');
  const emailEl = byId('member-email');
  const avatarEl = byId('member-avatar');
  if (nameEl) nameEl.textContent = user?.name || 'Paciente';
  if (emailEl) emailEl.textContent = user?.email || '';
  if (avatarEl) {
    if (user?.picture && /^https:\/\//.test(user.picture)) {
      const img = document.createElement('img');
      img.src = user.picture;
      img.alt = user.name || '';
      img.referrerPolicy = 'no-referrer';
      avatarEl.replaceChildren(img);
    } else {
      avatarEl.replaceChildren((user?.name || user?.email || 'P').slice(0, 1).toUpperCase());
    }
  }
}

async function render() {
  clearPrices();
  if (!status && !prices.length && !navIndicators.length) return;

  try {
    const session = await post('/auth/session');
    const active = session.level === 1 && Boolean(session.user);
    updateNavIndicators(active ? session.user : null);

    if (status) {
      byId('account-action').hidden=active;
      byId('account-lead').hidden=active;
      const oauthErr = readOAuthError();
      const loginBox = byId('login-box');
      const memberBox = byId('member-links');
      const googleBtn = byId('google-login');
      const divider = byId('auth-divider');
      const requestForm = byId('request-code');
      const verifyForm = byId('verify-code');
      const returnLink = byId('return-price');

      if (active) {
        setStatus(`Sesión activa como ${session.user.email || session.user.name}. Ya puedes consultar todas las tarifas de la web.`, 'success');
        renderMemberProfile(session.user);
        if (loginBox) loginBox.hidden = true;
        if (memberBox) memberBox.hidden = false;
        if (returnLink) {
          returnLink.href = destination();
          if(destination().endsWith('/navidad/'))returnLink.textContent='Volver a mi carrito';
        }
      } else {
        if (oauthErr) {
          setStatus(oauthErr, 'error');
        } else {
          setStatus(
            'Crea tu cuenta o inicia sesión con Google o con tu correo electrónico (recibirás un código de 6 cifras sin contraseñas).',
            'info'
          );
        }
        mobileEnabled = session.whatsappOtp === true;
        if (mobileForm) mobileForm.hidden = !mobileEnabled;
        if (mobileEnabled) setStatus('Elige WhatsApp, correo electrónico o Google para entrar.', 'info');
        if (loginBox) loginBox.hidden = false;
        if (memberBox) memberBox.hidden = true;
        if (requestForm) requestForm.hidden = false;
        if (verifyForm) verifyForm.hidden = true;
        if (googleBtn) {
          const showGoogle = Boolean(session.google);
          googleBtn.hidden = !showGoogle;
          googleBtn.href = `${api}/auth/google?volver=${encodeURIComponent(destination())}`;
          if (divider) divider.hidden = !showGoogle;
        }
      }
    }

    if (active && prices.length) {
      const values = await post('/patient/prices', { keys: prices.map((el) => el.dataset.amount) });
      showClubPayments(values);
      for (const el of prices) {
        if (values[el.dataset.amount]) {
          el.textContent = values[el.dataset.amount];
          el.style.textDecoration = 'none';
          el.style.pointerEvents = 'none';
        }
      }
    }
  } catch {
    clearPrices();
    updateNavIndicators(null);
    if (status) {
      const loginBox = byId('login-box');
      const memberBox = byId('member-links');
      if (loginBox) loginBox.hidden = true;
      if (memberBox) memberBox.hidden = true;
      setStatus(
        'El servicio de acceso propio no está conectado en este entorno. Contacta con recepción (877 643 360) o accede a tus informes en el portal de DriCloud.',
        'warn'
      );
    }
  }
}

if (status) {
  const requestForm = byId('request-code');
  const verifyForm = byId('verify-code');
  const changeEmailBtn = byId('change-email');
  const verifyTarget = byId('verify-email-target');

  mobileForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = mobileForm.querySelector('button');
    const phone = byId('mobile').value.trim();
    button.disabled = true;
    try {
      const result = await post('/auth/whatsapp/request',{phone});
      useMobile = true;
      mobileForm.hidden = requestForm.hidden = true;
      verifyForm.hidden = false;
      verifyTarget.textContent = 'WhatsApp · ' + phone.slice(-3);
      setStatus(result.message,'info');
      byId('otp').focus();
    } catch {
      setStatus('No se pudo solicitar el código. Inténtalo más tarde.', 'error');
    } finally { button.disabled = false; }
  });
  requestForm?.addEventListener('submit', async (e) => {
    useMobile = false;
    e.preventDefault();
    const form = e.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(form));
    pendingEmail = String(data.email || '').trim().toLowerCase();
    pendingName = String(data.name || '').trim();

    if (button) button.disabled = true;
    setStatus('Enviando código de verificación…', 'info');
    try {
      const result = await post('/auth/request', { email: pendingEmail, name: pendingName });
      setStatus(result.message || 'Código enviado. Revisa tu bandeja de entrada.', 'success');
      if (verifyTarget) verifyTarget.textContent = pendingEmail;
      if (mobileForm) mobileForm.hidden = true;
      requestForm.hidden = true;
      if (verifyForm) verifyForm.hidden = false;
      byId('otp')?.focus();
    } catch (err) {
      setStatus(
        err instanceof Error && err.message && err.message !== 'denied'
          ? err.message
          : 'No se pudo enviar el código. Comprueba tu correo e inténtalo de nuevo.',
        'error'
      );
    } finally {
      if (button) button.disabled = false;
    }
  });

  verifyForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(form));
    const code = String(data.code || '').replace(/\s+/g, '');

    if (button) button.disabled = true;
    setStatus('Verificando código…', 'info');
    try {
      if (useMobile) await post('/auth/whatsapp/verify',{code});
      else await post('/auth/verify', { email: pendingEmail, name: pendingName, code });
      form.reset();
      location.replace(destination());
    } catch (err) {
      setStatus(
        err instanceof Error && err.message && err.message !== 'denied'
          ? err.message
          : 'No se ha podido verificar el código. Revísalo o solicita uno nuevo.',
        'error'
      );
    } finally {
      if (button) button.disabled = false;
    }
  });

  changeEmailBtn?.addEventListener('click', () => {
    useMobile = false;
    verifyForm.reset();
    if (mobileForm) mobileForm.hidden = !mobileEnabled;
    if (verifyForm) verifyForm.hidden = true;
    if (requestForm) requestForm.hidden = false;
    setStatus('Introduce tu correo electrónico para recibir un nuevo código de acceso.', 'info');
    byId('email')?.focus();
  });

  byId('close-session')?.addEventListener('click', async () => {
    try {
      await post('/auth/logout');
      const {version}=await import('../server/gifts/catalogue.mjs');
      try{sessionStorage.removeItem(version)}catch{}
      await render();
    } catch {
      setStatus('No se ha podido cerrar la sesión. Inténtalo de nuevo.', 'error');
    }
  });
}

window.addEventListener('pagehide', clearPrices);
window.addEventListener('pageshow', render);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearPrices();
  else if (prices.length || navIndicators.length) render();
});
