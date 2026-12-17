export const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export const INSURERS = {
  adeslas: { name: 'Adeslas', file: 'adeslas-seguro-salud.png' },
  dkv: { name: 'DKV', file: 'dkv-seguro-salud.png' },
  asisa: { name: 'ASISA', file: 'asisa-seguro-salud.png' },
  fiatc: { name: 'FIATC', file: 'fiatc-seguro-salud.svg' },
  mgc: { name: 'Mutua de Granollers', file: 'mutua-granollers-mgc.webp' },
  mutuacat: { name: 'Mutuacat', file: 'mutuacat-seguro-salud.webp' },
  occident: { name: 'Occident', file: 'occident-seguro-salud.png' },
};

export function pickInsurers(...keys) {
  return keys.map((k) => INSURERS[k]).filter(Boolean);
}

export const SHARED_UI = {
  es: {
    lang: 'es',
    dir: 'ltr',
    navInsurers: 'Mutuas y cobertura',
    navPrivate: 'Modalidad privada',
    navTeam: 'Equipo',
    navFaq: 'Preguntas frecuentes',
    navAllSpecialties: 'Ver todas las especialidades',
    pillarJumpLabel: 'Explorar área',
    waCategoryPrefix: 'Hola, quiero información sobre ',
    waItemPrefix: 'Hola, quiero consultar sobre ',
    cardAction: 'Consultar',
    categoryAction: 'Consultar esta área por WhatsApp',
    insurersTag: 'Cobertura transparente',
    insurersCta: 'Consultar cobertura de mi póliza',
    insurersClubCta: 'Conocer ventajas Club CSV',
    privatePanelAccessCta: 'Acceder a tarifas privadas (/acceso/)',
    processTag: 'Cómo funciona',
    faqTag: 'Preguntas frecuentes',
    closingCtaCall: 'Llamar · 877 643 360',
  },
  ca: {
    lang: 'ca',
    dir: 'ltr',
    navInsurers: 'Mútues i cobertura',
    navPrivate: 'Modalitat privada',
    navTeam: 'Equip',
    navFaq: 'Preguntes freqüents',
    navAllSpecialties: 'Veure totes les especialitats',
    pillarJumpLabel: 'Explorar àrea',
    waCategoryPrefix: 'Hola, vull informació sobre ',
    waItemPrefix: 'Hola, vull consultar sobre ',
    cardAction: 'Consultar',
    categoryAction: 'Consultar aquesta àrea per WhatsApp',
    insurersTag: 'Cobertura transparent',
    insurersCta: 'Consultar cobertura de la meva pòlissa',
    insurersClubCta: 'Conèixer avantatges Club CSV',
    privatePanelAccessCta: 'Accedir a tarifes privades (/acceso/)',
    processTag: 'Com funciona',
    faqTag: 'Preguntes freqüents',
    closingCtaCall: 'Trucar · 877 643 360',
  },
  'en-GB': {
    lang: 'en-GB',
    dir: 'ltr',
    navInsurers: 'Insurers & coverage',
    navPrivate: 'Private care',
    navTeam: 'Team',
    navFaq: 'FAQ',
    navAllSpecialties: 'View all specialties',
    pillarJumpLabel: 'Explore area',
    waCategoryPrefix: 'Hello, I would like information about ',
    waItemPrefix: 'Hello, I would like to enquire about ',
    cardAction: 'Enquire',
    categoryAction: 'Enquire about this area on WhatsApp',
    insurersTag: 'Transparent coverage',
    insurersCta: 'Confirm my policy coverage',
    insurersClubCta: 'Explore Club CSV benefits',
    privatePanelAccessCta: 'Access private fees (/acceso/)',
    processTag: 'How it works',
    faqTag: 'Frequently asked questions',
    closingCtaCall: 'Call · 877 643 360',
  },
};

export function resolveLocaleKey(locale = 'es') {
  if (locale === 'ca') return 'ca';
  if (locale === 'es') return 'es';
  return 'en-GB';
}
