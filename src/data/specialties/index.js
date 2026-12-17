import { SHARED_UI, resolveLocaleKey } from './shared.js';
import { catalog as medicinaGeneral } from './medicina-general.js';
import { catalog as dermatologia } from './dermatologia.js';
import { catalog as traumatologia } from './traumatologia.js';
import { catalog as aparatoDigestivo } from './aparato-digestivo.js';
import { catalog as psicologia } from './psicologia.js';
import { catalog as fisioterapia } from './fisioterapia.js';
import { catalog as enfermeria } from './enfermeria.js';
import { catalog as nutricion } from './nutricion.js';
import { catalog as diagnosticoPorImagen } from './diagnostico-por-imagen.js';

export const specialtyCatalogs = {
  'medicina-general': medicinaGeneral,
  dermatologia,
  traumatologia,
  'aparato-digestivo': aparatoDigestivo,
  psicologia,
  fisioterapia,
  enfermeria,
  nutricion,
  'diagnostico-por-imagen': diagnosticoPorImagen,
};

export function hasSpecialtyCatalog(slug) {
  return Boolean(slug && Object.prototype.hasOwnProperty.call(specialtyCatalogs, slug));
}

export function getSpecialtyCatalog(slug, locale = 'es') {
  const entry = specialtyCatalogs[slug];
  if (!entry) return null;
  const loc = resolveLocaleKey(locale);
  const ui = SHARED_UI[loc];
  const localized = entry[loc] || entry.es;
  const hasInsurers = Array.isArray(entry.insurers) && entry.insurers.length > 0;
  return {
    ...ui,
    ...localized,
    navInsurers: localized.navInsurers || (hasInsurers ? ui.navInsurers : ui.navPrivate),
    accessType: entry.accessType,
    insurers: entry.insurers || [],
    exclusions: entry.exclusions || [],
    showClubCta: Boolean(entry.showClubCta),
    clubHash: entry.clubHash || '',
  };
}
