import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const labels = {
  ca: 'Veure preu',
  'en-GB': 'View price',
  'de-DE': 'Preis ansehen',
  'fr-FR': 'Voir le prix',
  'zh-CN': '查看价格',
  ar: 'عرض السعر',
};

// Approved individual treatments only. ES, CA and EN have distinct catalogue IDs.
const facialPrices = new Map([
  ['p0096','p0147','p0198',50], ['p0097','p0148','p0199',60],
  ['p0099','p0150','p0201',60], ['p0102','p0153','p0204',80],
  ['p0104','p0155','p0206',100], ['p0105','p0156','p0207',90],
  ['p0106','p0157','p0208',110],
].flatMap(([es,ca,en,price])=>[es,ca,en].map(id=>[id,price])));

function replacePlaceholders(html, pathname) {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = cleanPath.replace(/index\.html$/, '');
  const dest = encodeURIComponent(normalized || '/');
  const firstSeg = normalized.replace(/^\//, '').split('/')[0];
  const label = labels[firstSeg] || 'Ver precio';
  const facial = /^\/(?:(?:ca|en-GB|de-DE|fr-FR|zh-CN|ar)\/)?servicios\/estetica(?:\/(?:peeling-quimico|limpieza-facial))?\/?$/.test(normalized);
  return html.replace(
    /\[\[VQ(p\d+)\]\]/g,
    (_, id) => facial && facialPrices.has(id) ? `<span data-facial="${id}">${facialPrices.get(id)} €</span>` :
      `<a href="/acceso/?volver=${dest}" data-amount="${id}" style="color:inherit;text-decoration:underline;text-underline-offset:3px">${label}</a>`
  );
}

export default {
  name: 'villaquet-patient-prices',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, res, next) => {
        const originalWriteHead = res.writeHead.bind(res);
        const originalWrite = res.write.bind(res);
        const originalEnd = res.end.bind(res);
        let isHtml = false;
        let pendingHead = null;
        const chunks = [];

        const detectHtml = (headersObj) => {
          const fromRes = String(res.getHeader('content-type') || '');
          if (fromRes.includes('text/html')) return true;
          if (headersObj && typeof headersObj === 'object') {
            for (const [k, v] of Object.entries(headersObj)) {
              if (k.toLowerCase() === 'content-type' && String(v).includes('text/html')) return true;
            }
          }
          return false;
        };

        res.writeHead = function (statusCode, statusMessage, headers) {
          let hdrs = headers;
          let msg = statusMessage;
          if (typeof statusMessage === 'object' && statusMessage !== null) {
            hdrs = statusMessage;
            msg = undefined;
          }
          if (detectHtml(hdrs)) {
            isHtml = true;
            pendingHead = { statusCode, msg, hdrs: hdrs ? { ...hdrs } : null };
            return res;
          }
          return originalWriteHead(statusCode, statusMessage, headers);
        };

        const toBuf = (chunk, encoding) =>
          Buffer.isBuffer(chunk)
            ? chunk
            : chunk instanceof Uint8Array
              ? Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength)
              : Buffer.from(String(chunk), encoding || 'utf8');

        res.write = function (chunk, encoding, cb) {
          if (typeof encoding === 'function') {
            cb = encoding;
            encoding = undefined;
          }
          if (isHtml || detectHtml()) {
            isHtml = true;
            if (chunk) {
              chunks.push(toBuf(chunk, encoding));
            }
            if (typeof cb === 'function') cb();
            return true;
          }
          return originalWrite(chunk, encoding, cb);
        };

        res.end = function (chunk, encoding, cb) {
          if (typeof chunk === 'function') {
            cb = chunk;
            chunk = undefined;
            encoding = undefined;
          } else if (typeof encoding === 'function') {
            cb = encoding;
            encoding = undefined;
          }
          if (isHtml || detectHtml()) {
            if (chunk) {
              chunks.push(toBuf(chunk, encoding));
            }
            const html = Buffer.concat(chunks).toString('utf8');
            const out = html.includes('[[VQ')
              ? replacePlaceholders(html, (req.url || '/').split('?')[0])
              : html;
            if (!res.headersSent) {
              if (pendingHead) {
                if (pendingHead.hdrs) {
                  for (const k of Object.keys(pendingHead.hdrs)) {
                    if (k.toLowerCase() === 'content-length') delete pendingHead.hdrs[k];
                  }
                }
                res.removeHeader('content-length');
                if (pendingHead.msg !== undefined) {
                  originalWriteHead(pendingHead.statusCode, pendingHead.msg, pendingHead.hdrs || undefined);
                } else {
                  originalWriteHead(pendingHead.statusCode, pendingHead.hdrs || undefined);
                }
              } else {
                res.removeHeader('content-length');
              }
            }
            return originalEnd(out, 'utf8', cb);
          }
          return originalEnd(chunk, encoding, cb);
        };

        next();
      });
    },
    'astro:build:done': async ({ dir }) => {
      const folder = fileURLToPath(dir);
      for (const file of await readdir(folder, { recursive: true })) {
        if (!/\.(html|js|json|xml|txt)$/i.test(file)) continue;
        const path = join(folder, file);
        const html = await readFile(path, 'utf8');
        // Only the exact public gift prices on the campaign and terms pages.
        const campaign = /^(?:(ca|en-GB|de-DE|fr-FR|zh-CN|ar)\/)?(condiciones|navidad)\/index\.html$/.exec(file);
        let checked = html;
        // Solo la comparativa pública del Club en Mutuas. Los demás precios siguen protegidos.
        const coverage = /^(?:(ca|en-GB|de-DE|fr-FR|zh-CN|ar)\/)?mutuas\/index\.html$/.exec(file);
        if (coverage) {
          const fmt = new Intl.NumberFormat(coverage[1] || 'es', {style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2});
          checked = html.replace(/<a [^>]*class="club-comparison"[^>]*>[^]*?<\/a>/, block => {
            for (const price of [399/12,399,469]) {
              const formatted = fmt.format(price);
              const pos = block.indexOf(formatted);
              if (pos < 0 || /[0-9.,]/.test(block[pos-1]) || /[0-9]/.test(block[pos+formatted.length]))
                throw Error('Precio de Club CSV incorrecto en '+file);
              block = block.replace(formatted, '');
            }
            return block;
          });
        }
        if (campaign) {
          const locale = campaign[1] || 'es';
          const fmt = new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'});
          for (const cents of [0,5000,9500,10000,14100,15000,18600,20000]) {
            const price = campaign[2]==='condiciones' ? fmt.format(cents/100) :
              new Intl.NumberFormat(locale,{style:'currency',currency:'EUR',minimumFractionDigits:cents%100?2:0}).format(cents/100);
            const literal = price.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
            checked = checked.replace(new RegExp('(?<![0-9.,])'+literal+'(?![0-9])','gu'),'');
          }
        }
        if (/€|欧元|يورو|\d\s*EUR\b/i.test(checked)) throw Error('Importe público en ' + file);
        if (!html.includes('[[VQ')) continue;
        if (!file.endsWith('.html')) throw Error('Marcador fuera de una página');
        const text = replacePlaceholders(html, '/' + file);
        await writeFile(path, text);
      }
    },
  },
};
