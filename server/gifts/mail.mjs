import {money, productName, total, quote} from './catalogue.mjs';

export const site = 'https://www.villaquet.com';
export function message({row,gifts},preview=false) {
  const ca=row.lang==='ca',t=(a,b)=>ca?b:a;
  const ref=row.id.slice(0,12).toUpperCase();
  const expires=row.expires.split('-').reverse().join('/');
  const title=t('Tu regalo de Villaquet','El teu regal de Villaquet');
  const label=t('Válido hasta el','Vàlid fins al');
  const general=t('Solo estética a tarifa habitual. Puedes usar el saldo en varias visitas. No acumulable con promociones.',
    'Només estètica a tarifa habitual. Pots fer servir el saldo en diverses visites. No acumulable amb promocions.');
  const facial=t('Incluye el estudio de la piel y la rutina de regalo. Para una sola sesión.',
    'Inclou l’estudi de la pell i la rutina de regal. Per a una sola sessió.');
  const intro=t('Guarda este correo. Para regalar un vale, comparte solo su tarjeta con la persona que lo va a usar.',
     'Desa aquest correu. Per regalar un val, comparteix només la seva targeta amb qui el farà servir.');
  const footer=t('Pide cita previa en recepción y muestra el código al llegar. Tratamientos sujetos a valoración. Para solicitar una devolución o ejercer el desistimiento, contacta con recepción indicando la referencia. Las devoluciones se realizan al medio de pago original.',
      'Demana cita prèvia a recepció i mostra el codi en arribar. Tractaments subjectes a valoració. Per demanar una devolució o exercir el desistiment, contacta amb recepció indicant la referència. Les devolucions es fan al mitjà de pagament original.');
  const rights=t('Para desistir en los primeros 14 días naturales puedes escribir a info@villaquet.com con tu nombre, fecha, referencia y decisión de desistir. Se respetan los demás derechos legales.',
      'Per desistir durant els primers 14 dies naturals pots escriure a info@villaquet.com amb el nom, la data, la referència i la decisió de desistir. Es respecten la resta de drets legals.');
  const summary=quote(JSON.parse(row.cart)).map(i=>i.n+' × '+productName(i,ca)+' · '+money(i.price*i.n,ca)).join(' / ');
  const info='Ref. '+ref+' · Total '+money(total(quote(JSON.parse(row.cart))),ca);
  const address='Clínica Segur de Calafell S.L. · B21760129 · C. del Molí del Blanquet, 24, baixos, local 1 · 43820 Calafell · 877 643 360 · info@villaquet.com';
  const url=site+(ca?'/ca':'')+'/navidad/#condiciones';
  const mark=preview?'PRUEBA INTERNA · SIN VALOR DE CANJE':'';
  return {
    subject:(preview?'[PRUEBA SIN VALOR] ':'')+title+' · '+ref,
    text:[mark,title,intro,...gifts.map(({product,code})=>[productName(product,ca),code,product.service?facial:general,label+' '+expires].join('\n')),summary,info,footer,rights,address,url].filter(Boolean).join('\n\n'),
    html:`<div style="max-width:585px;margin:auto;padding:20px;color:#123e34;font:16px/1.5 Arial,sans-serif">
      <strong>${mark}</strong><h1 style="font:normal 31px Georgia">${title}</h1><p>${intro}</p>
      ${gifts.map(({product,code})=>`<div style="background:#08382f;color:#fff4db;text-align:center;padding:24px;margin:18px 0;border:4px double #c3a366;border-radius:12px">
        <p style="letter-spacing:4px">VILLAQUET · CALAFELL</p><p style="font:normal 32px Georgia">${productName(product,ca)}</p>
        <p style="font:700 18px monospace;overflow-wrap:anywhere">${code}</p>
        <p>${product.service?facial:general}</p><p>${label} ${expires}</p><strong>${mark}</strong></div>`).join('')}
      <p>${summary}</p><p><strong>${info}</strong></p><p>${footer}</p><p>${rights}</p>
      <p><a href="${url}">${t('Condiciones','Condicions')}</a></p><p>${address}</p></div>`,
  };
}

export function mailer(apiKey,from,send=fetch) {
  if (!apiKey || !from || !/@villaquet\.com>?$/i.test(from)) throw Error('mailer');
  return async (to,envelope,preview=false) => {
    if (typeof to!=='string' || to.length>254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(to)) throw Error('recipient');
    if (preview && to!=='info@villaquet.com') throw Error('tester');
    const r=await send('https://api.resend.com/emails',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(7000),
      headers:{'content-type':'application/json',authorization:'Bearer '+apiKey,
        'idempotency-key':(preview?'preview-':'gift-')+envelope.row.id},
      body:JSON.stringify({from,to:[to],reply_to:'info@villaquet.com',...message(envelope,preview)}),
    });
    if (!r.ok) throw Error('delivery');
    const data=await r.json();
    if (!data.id) throw Error('mail id');
    return data.id;
  };
}
