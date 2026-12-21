export const version = 'VQ26-20261220-2';
export const opens = Date.parse('2026-12-18T00:00:00+01:00');
export const closes = Date.parse('2027-01-07T00:00:00+01:00');
export const active = time => time >= opens && time < closes;

// Las únicas ofertas de cobro público. Todos los importes se expresan en céntimos.
export const goods = Object.freeze([
  { id: 'N01', face: 5000, discount: 0, service: true, es: 'Limpieza facial', ca: 'Neteja facial' },
  { id: 'N05', face: 5000, discount: 0 },
  { id: 'N06', face: 10000, discount: 6 },
  { id: 'N07', face: 15000, discount: 7 },
  { id: 'N08', face: 20000, discount: 5 },
].map(row => Object.freeze({
  ...row, price: row.face - Math.round(row.face * row.discount / 100),
})));

export function quote(items) {
  if (!Array.isArray(items) || !items.length || items.length > goods.length) throw Error('cart');
  const seen = new Set();
  return items.map(item => {
    if (!item || Object.keys(item).sort().join(',') !== 'id,n') throw Error('item');
    const {id,n} = item;
    const product = goods.find(p => p.id === id);
    if (!product || !Number.isInteger(n) || n < 1 || n > 9 || seen.has(id)) throw Error('item');
    seen.add(id);
    return {...product, n};
  }).sort((a,b) => a.id.localeCompare(b.id));
}
export const total = lines => lines.reduce((sum, item) => sum + item.price * item.n, 0);
export const money = (cents, ca=false) => new Intl.NumberFormat(ca ? 'ca-ES' : 'es-ES', {
  currency: 'EUR', style: 'currency', minimumFractionDigits: cents % 100 ? 2 : 0,
}).format(cents/100);
export const productName = (item,ca=false) => item.service
  ? (ca ? 'Neteja facial amb estudi de la pell i rutina' : 'Limpieza facial con estudio de la piel y rutina')
  : (ca ? 'Val regal de ' : 'Vale regalo de ') + money(item.face,ca);
