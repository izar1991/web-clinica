import { brands } from './networks.mjs';
import { mutuas } from './mutuas';

export const coveragePath = locale => (locale === 'es' ? '' : '/' + locale) + '/mutuas/';

export const logos = brands.flatMap(({ id, name }) => {
  const key = name === 'Línea Directa Salud' ? 'Línea Directa' : name;
  const file = mutuas.find(m => m.name.toLowerCase() === key.toLowerCase())?.file;
  return file || name === 'Allianz Partners' ? [{ id, name, file }] : [];
});

export function logoFor(file) {
  const logo = logos.find(item => item.file === file);
  if (!file || !logo) throw new Error('Logo sin grupo de cobertura: ' + file);
  return logo;
}
