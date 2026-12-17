import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { register } from 'node:module';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const checkOnly = process.argv.includes('--check');

const manifestJsonPath = resolve(root, 'docs/web-sync-manifest.json');
const manifestMdPath = resolve(root, 'docs/web-sync-summary.md');

// Lightweight ESM hook so Astro data modules (`import.meta.env.BASE_URL` and bare `.json` imports) run cleanly in plain Node
const hookSource = `
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (err) {
    if (err.code === 'ERR_MODULE_NOT_FOUND' && (specifier.startsWith('./') || specifier.startsWith('../')) && !/\\.[a-z0-9]+$/i.test(specifier)) {
      return nextResolve(specifier + '.js', context);
    }
    throw err;
  }
}

export async function load(url, context, nextLoad) {
  if (url.startsWith('file://') && url.endsWith('.json')) {
    const raw = await readFile(fileURLToPath(url), 'utf8');
    return { format: 'module', shortCircuit: true, source: 'export default ' + raw + ';' };
  }
  const result = await nextLoad(url, context);
  if (result.format === 'module' && typeof result.source === 'string' && result.source.includes('import.meta.env')) {
    return {
      ...result,
      source: result.source.replaceAll('import.meta.env', '({ BASE_URL: "/" })'),
    };
  }
  if (result.format === 'module' && result.source instanceof Uint8Array) {
    const text = new TextDecoder().decode(result.source);
    if (text.includes('import.meta.env')) {
      return {
        ...result,
        source: text.replaceAll('import.meta.env', '({ BASE_URL: "/" })'),
      };
    }
  }
  return result;
}
`;
register(`data:text/javascript;base64,${Buffer.from(hookSource).toString('base64')}`);

const clinic = JSON.parse(await readFile(resolve(root, 'src/data/clinic.json'), 'utf8'));
const { contenidoEspecialidades, profesionales } = await import(pathToFileURL(resolve(root, 'src/data/especialidades.js')).href);
const { esteticaCatalog } = await import(pathToFileURL(resolve(root, 'src/data/estetica.js')).href);
const { gynecologyCatalog, gynecologyInsurers } = await import(pathToFileURL(resolve(root, 'src/data/ginecologia.js')).href);
const { podologyCatalog, podologyInsurers } = await import(pathToFileURL(resolve(root, 'src/data/podologia.js')).href);
const { specialtyCatalogs } = await import(pathToFileURL(resolve(root, 'src/data/specialties/index.js')).href);
const { socialReels, clinicPhotos, specialtyAccessMode } = await import(pathToFileURL(resolve(root, 'src/data/realMedia.js')).href);
const { professionalsCa } = await import(pathToFileURL(resolve(root, 'src/data/catala.js')).href);
const { getLocaleContent } = await import(pathToFileURL(resolve(root, 'src/i18n/localized.js')).href);

const LOCALES = ['es', 'ca', 'en-GB', 'de-DE', 'fr-FR', 'zh-CN', 'ar'];

const KB_MAPPING = {
  clinicIdentity: [
    '01_identidad_y_legal/datos_centro_y_contacto.md',
    '01_identidad_y_legal/horarios_centro.md',
  ],
  insurersIndex: [
    '04_mutuas_y_tarifas/mutuas/00_indice_mutuas.md',
    '04_mutuas_y_tarifas/mutuas/adeslas.md',
    '04_mutuas_y_tarifas/mutuas/asisa.md',
    '04_mutuas_y_tarifas/mutuas/dkv.md',
    '04_mutuas_y_tarifas/mutuas/fiatc.md',
    '04_mutuas_y_tarifas/mutuas/mgc.md',
    '04_mutuas_y_tarifas/mutuas/mutuacat.md',
    '04_mutuas_y_tarifas/mutuas/occident.md',
  ],
  clubCsv: ['04_mutuas_y_tarifas/club_csv.md'],
  specialtiesIndex: ['03_catalogo_servicios/especialidades/00_indice_especialidades.md'],
  specialties: {
    'medicina-general': ['03_catalogo_servicios/especialidades/medicina_general_y_enfermeria.md'],
    'ginecologia-obstetricia': [
      '03_catalogo_servicios/especialidades/ginecologia_y_obstetricia.md',
      '03_catalogo_servicios/especialidades/fertilidad_natuvitro.md',
    ],
    dermatologia: ['03_catalogo_servicios/especialidades/dermatologia.md'],
    traumatologia: ['03_catalogo_servicios/especialidades/traumatologia.md'],
    'aparato-digestivo': ['03_catalogo_servicios/especialidades/aparato_digestivo.md'],
    psicologia: ['03_catalogo_servicios/especialidades/psicologia.md'],
    fisioterapia: ['03_catalogo_servicios/especialidades/fisioterapia_y_rehabilitacion.md'],
    podologia: ['03_catalogo_servicios/especialidades/podologia.md'],
    enfermeria: [
      '03_catalogo_servicios/especialidades/medicina_general_y_enfermeria.md',
      '03_catalogo_servicios/especialidades/diagnostico_por_imagen_y_laboratorio.md',
    ],
    estetica: ['03_catalogo_servicios/especialidades/estetica_y_dermoestetica.md'],
    nutricion: ['03_catalogo_servicios/especialidades/nutricion_y_obesidad.md'],
    'diagnostico-por-imagen': ['03_catalogo_servicios/especialidades/diagnostico_por_imagen_y_laboratorio.md'],
  },
};

const CUSTOM_LANDINGS = new Set([
  'estetica',
  'ginecologia-obstetricia',
  'podologia',
  ...Object.keys(specialtyCatalogs),
]);

// Scan src/ for protected price tokens, forbidden compliance terms, and public euro leaks
const FORBIDDEN_RE =
  /medicina\s+est[eéè]tica|m[eé]dico[-\s]?est[eéè]tic|aesthetic\s+medicine|medical\s+aesthetic|ästhetische\s+medizin|m[eé]decine\s+esth[eé]tique|医学美容|医疗美容|الطب\s+التجميلي/gi;
const PUBLIC_EURO_RE = /€|欧元|يورو|\d\s*EUR\b/i;
const TOKEN_RE = /\[\[VQ(p\d+)\]\]/g;

async function walkSrc(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walkSrc(full, out);
    } else if (/\.(js|mjs|ts|astro|json)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const srcFiles = (await walkSrc(resolve(root, 'src'))).sort();
const uniquePriceTokens = new Set();
const forbiddenHits = [];
const publicEuroFiles = [];

for (const file of srcFiles) {
  const rel = relative(root, file).replaceAll('\\', '/');
  const content = await readFile(file, 'utf8');
  for (const m of content.matchAll(TOKEN_RE)) uniquePriceTokens.add(m[1]);
  if (PUBLIC_EURO_RE.test(content)) publicEuroFiles.push(rel);
  FORBIDDEN_RE.lastIndex = 0;
  if (FORBIDDEN_RE.test(content)) forbiddenHits.push(rel);
}

// Check translations & image existence for every professional
const localizedCache = Object.fromEntries(
  LOCALES.filter((l) => l !== 'es' && l !== 'ca').map((l) => [l, getLocaleContent(l)])
);

const brokenImages = [];
const pendingAssets = [];
const missingTranslations = [];

async function checkPublicAsset(webPath) {
  if (!webPath) return false;
  const rel = webPath.replace(/^\/+/, '');
  const exists = Boolean(await stat(resolve(root, 'public', rel)).catch(() => null));
  if (!exists && !brokenImages.includes(rel)) brokenImages.push(rel);
  return exists;
}

const professionalsSummary = [];
for (const prof of clinic.professionals) {
  const mapped = profesionales.find((p) => p.id === prof.id);
  const exists = await checkPublicAsset(prof.image);
  const isPlaceholder = prof.image.endsWith('.svg');
  if (isPlaceholder) {
    pendingAssets.push({
      type: 'professional_photo',
      id: prof.id,
      name: prof.name,
      currentAsset: prof.image,
      note: 'Avatar corporativo SVG temporal; sustituir cuando haya retrato real.',
    });
  }

  const missingLangs = [];
  if (!professionalsCa[prof.id]) missingLangs.push('ca');
  for (const loc of Object.keys(localizedCache)) {
    const locProf = localizedCache[loc].professionals?.find((p) => p.id === prof.id);
    // Detect untranslated fallback (exact same Spanish bio in non-ES locale)
    if (!locProf || locProf.bio === prof.bio) missingLangs.push(loc);
  }
  if (missingLangs.length > 0) {
    missingTranslations.push({ professionalId: prof.id, name: prof.name, missingLocales: missingLangs });
  }

  professionalsSummary.push({
    id: prof.id,
    name: prof.name,
    primarySpecialty: prof.specialty,
    additionalSpecialties: prof.additionalSpecialties || [],
    specialtySlugs: mapped?.especialidades || [],
    bio: prof.bio,
    image: prof.image,
    imageExists: exists,
    photoStatus: isPlaceholder ? 'placeholder_svg' : 'real_photo',
  });
}

// Build specialty inventory including custom catalogs
const specialtiesSummary = [];
for (const spec of clinic.specialties) {
  const detail = contenidoEspecialidades[spec.slug];
  const access = specialtyAccessMode[spec.slug] || null;
  const specDocs = professionalsSummary
    .filter((p) => p.specialtySlugs.includes(spec.slug))
    .map((p) => ({ id: p.id, name: p.name }));
  const specReels = socialReels.filter((r) => r.specialtySlug === spec.slug);

  if (detail?.image) await checkPublicAsset(detail.image);
  if (detail?.asideImage) await checkPublicAsset(detail.asideImage);

  let structuredAreas = null;
  let specialtyInsurers = null;

  if (spec.slug === 'estetica') {
    structuredAreas = esteticaCatalog.es.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      items: cat.items.map((item) => item.name),
    }));
    specialtyInsurers = { mode: 'private_only', insurers: [] };
  } else if (spec.slug === 'ginecologia-obstetricia') {
    structuredAreas = gynecologyCatalog.es.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      items: cat.items.map((item) => item.name),
    }));
    specialtyInsurers = {
      mode: 'mixed',
      insurers: gynecologyInsurers.map((m) => m.name),
      exclusions: ['ISFAS', 'Fertilidad (NatuVitro) modalidad privada'],
    };
  } else if (spec.slug === 'podologia') {
    structuredAreas = podologyCatalog.es.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      items: cat.items.map((item) => item.name),
    }));
    specialtyInsurers = {
      mode: 'mixed',
      insurers: podologyInsurers.map((m) => m.name),
      exclusions: ['ISFAS', 'Plantillas a medida y cirugía habitualmente privadas salvo póliza'],
    };
  } else if (specialtyCatalogs[spec.slug]) {
    const customSpec = specialtyCatalogs[spec.slug];
    for (const cat of customSpec.es.categories) {
      if (cat.image) await checkPublicAsset(cat.image);
    }
    for (const doc of customSpec.es.heroSpecialists || []) {
      if (doc.image) await checkPublicAsset(doc.image);
    }
    structuredAreas = customSpec.es.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      items: cat.items.map((item) => item.name),
    }));
    specialtyInsurers = {
      mode: customSpec.accessType === 'private' ? 'private_only' : 'mixed',
      insurers: (customSpec.insurers || []).map((m) => m.name),
      exclusions: customSpec.exclusions || [],
    };
  }

  specialtiesSummary.push({
    slug: spec.slug,
    name: spec.name,
    url: `${clinic.website}/servicios/${spec.slug}/`,
    customLanding: CUSTOM_LANDINGS.has(spec.slug),
    accessMode: access?.type || 'unknown',
    accessLabelEs: access?.es || '',
    description: spec.description,
    bullets: detail?.bullets || [],
    professionals: specDocs,
    reelsCount: specReels.length,
    kbFiles: KB_MAPPING.specialties[spec.slug] || [],
    ...(structuredAreas ? { structuredAreas } : {}),
    ...(specialtyInsurers ? { specialtyInsurers } : {}),
  });
}

// Verify clinic gallery & reel images
for (const photo of clinicPhotos) await checkPublicAsset(photo.src);
for (const reel of socialReels) await checkPublicAsset(reel.poster);

const manifest = {
  schemaVersion: '1.0.0',
  purpose:
    'Manifiesto determinista del contenido publicado en villaquet.com para auditoría automática frente a villaquet-kb (fuente única de verdad). Compara horarios, mutuas, profesionales, especialidades, servicios y reglas de cumplimiento. NO contiene importes en euros (las tarifas se protegen tras /acceso/) ni baremos internos Nivel 2.',
  auditRulesForAI: [
    'Compara cada sección contra los archivos listados en kbSourceOfTruth y specialties[].kbFiles dentro de villaquet-kb.',
    'Reporta como desfase: profesionales añadidos/dados de baja en la KB que difieran de professionals[], cambios en horarios/teléfono/dirección, cambios en mutuas colaboradoras o exclusiones (como ISFAS), o servicios nuevos/retirados.',
    'NO reportes como error la ausencia de importes en euros en este manifiesto: los precios privados están protegidos intencionadamente detrás del acceso de pacientes (/acceso/) mediante marcadores [[VQpXXXX]].',
    'NO publiques ni sugieras publicar baremos internos de mutuas (04_mutuas_y_tarifas/baremos_staff/, Nivel 2 confidencial) ni datos personales de contacto de profesionales.',
    'Vigila cumplimiento terminológico: nunca usar el término prohibido de estética médica (forbiddenTermsHits debe ser 0).',
  ],
  kbSourceOfTruth: KB_MAPPING,
  clinic: {
    name: clinic.name,
    website: clinic.website,
    bookingUrl: clinic.bookingUrl,
    patientAccessUrl: `${clinic.website}/acceso/`,
    address: clinic.address,
    phone: clinic.phone,
    email: clinic.email,
    hours: clinic.hours,
    instagram: clinic.instagram,
    reviewUrl: clinic.reviewUrl,
    locales: LOCALES,
  },
  insurers: {
    globalCount: clinic.mutuas.length,
    globalList: clinic.mutuas.map((m) => m.name),
    universalExclusions: ['ISFAS'],
    privateOnlySpecialties: ['estetica', 'nutricion', 'fertilidad-natuvitro'],
  },
  specialties: specialtiesSummary,
  professionals: professionalsSummary,
  mediaInventory: {
    realClinicPhotosCount: clinicPhotos.length,
    realReelsCount: socialReels.length,
    reels: socialReels.map((r) => ({
      id: r.id,
      specialtySlug: r.specialtySlug,
      professionalName: r.professionalName,
      title: r.title.es,
      instagramUrl: r.instagramUrl,
    })),
  },
  pricingProtection: {
    enabled: true,
    authEndpointEnvVar: 'PUBLIC_PATIENT_API',
    protectedTokenCount: uniquePriceTokens.size,
    publicEuroFilesInSrc: publicEuroFiles,
  },
  complianceAndHealth: {
    forbiddenTermsHits: forbiddenHits,
    brokenImages,
    missingTranslations,
    pendingAssets,
  },
};

const jsonOutput = `${JSON.stringify(manifest, null, 2)}\n`;

const mdLines = [
  '# Manifiesto de Sincronización Web ↔ KB (`villaquet.com`)',
  '',
  '> Generado automáticamente por `npm run web:manifest` desde el código fuente real de la web.  ',
  '> **Fuente única de verdad:** `villaquet-kb`. Usa este resumen junto a `docs/web-sync-manifest.json` para que una IA auditora (Dots / n8n / agente) compare la web publicada con la KB y avise de cualquier desfase.',
  '',
  '## 1. Datos oficiales publicados en la web',
  `- **Centro:** ${manifest.clinic.name} (${manifest.clinic.website})`,
  `- **Dirección:** ${manifest.clinic.address}`,
  `- **Teléfono:** ${manifest.clinic.phone} · **Email:** ${manifest.clinic.email}`,
  `- **Horario:** ${manifest.clinic.hours}`,
  `- **Reserva online:** ${manifest.clinic.bookingUrl} · **Acceso pacientes:** ${manifest.clinic.patientAccessUrl}`,
  `- **Idiomas activos (${LOCALES.length}):** ${LOCALES.join(', ')}`,
  `- **Archivos KB a contrastar:** ${KB_MAPPING.clinicIdentity.map((f) => `\`${f}\``).join(', ')}`,
  '',
  '## 2. Mutuas y cobertura',
  `- **Mutuas globales publicadas (${manifest.insurers.globalCount}):** ${manifest.insurers.globalList.join(', ')}`,
  `- **Exclusión universal:** No se atiende el colectivo **ISFAS** en ninguna mutua.`,
  `- **Servicios privados (sin mutuas):** Tratamientos Estéticos, Nutrición y Obesidad, Fertilidad (NatuVitro).`,
  `- **Archivos KB a contrastar:** \`04_mutuas_y_tarifas/mutuas/00_indice_mutuas.md\` y \`04_mutuas_y_tarifas/club_csv.md\`.`,
  '',
  `## 3. Especialidades publicadas (${specialtiesSummary.length})`,
  '',
  '| Especialidad | Acceso | Profesionales en web | Landing propia | Archivos KB de referencia |',
  '| --- | --- | --- | --- | --- |',
  ...specialtiesSummary.map(
    (s) =>
      `| ${s.name} (\`${s.slug}\`) | ${s.accessLabelEs || s.accessMode} | ${s.professionals.map((p) => p.name).join(', ') || '—'} | ${s.customLanding ? 'Sí' : 'Plantilla estándar'} | ${s.kbFiles.map((f) => `\`${f}\``).join('<br>') || '—'} |`
  ),
  '',
  `## 4. Equipo publicado (${professionalsSummary.length})`,
  '',
  '| Profesional | Especialidad(es) | Estado foto |',
  '| --- | --- | --- |',
  ...professionalsSummary.map((p) => {
    const specs = [p.primarySpecialty, ...p.additionalSpecialties].join(' · ');
    const photoBadge = p.photoStatus === 'real_photo' ? 'Foto real' : 'Pendiente foto real (avatar SVG)';
    return `| ${p.name} (\`${p.id}\`) | ${specs} | ${photoBadge} |`;
  }),
  '',
  '## 5. Estado de salud, seguridad y cumplimiento',
  `- **Tarifas protegidas tras login (\`/acceso/\`):** ${manifest.pricingProtection.protectedTokenCount} marcadores \`[[VQpXXXX]]\` · fugas públicas en euros en \`src/\`: **${publicEuroFiles.length}**`,
  `- **Incidencias de terminología restringida:** **${forbiddenHits.length}**`,
  `- **Imágenes rotas:** **${brokenImages.length}**`,
  `- **Traducciones faltantes de profesionales:** **${missingTranslations.length}**`,
  `- **Activos pendientes:** ${pendingAssets.length === 0 ? 'Ninguno' : pendingAssets.map((a) => `${a.name} (${a.note})`).join('; ')}`,
  '',
  '## 6. Prompt recomendado para auditoría automática (Dots / agente IA)',
  '```text',
  'Compara docs/web-sync-manifest.json (estado real publicado en villaquet.com) contra los archivos correspondientes de villaquet-kb listados en kbSourceOfTruth y specialties[].kbFiles.',
  'Devuelve un informe breve con:',
  '1. DESFASES CRÍTICOS: profesionales añadidos o dados de baja, cambios de horarios/teléfono/dirección, mutuas o exclusiones (ISFAS) desactualizadas.',
  '2. DESFASES DE SERVICIOS: prestaciones nuevas o retiradas en la KB que no coincidan con la web.',
  '3. PENDIENTES DE CALIDAD: elementos en complianceAndHealth.pendingAssets, brokenImages o missingTranslations.',
  'Reglas: no marques como error la ausencia de importes en euros (están protegidos tras /acceso/) ni incluyas baremos confidenciales de baremos_staff/.',
  '```',
  '',
];

const mdOutput = mdLines.join('\n');

if (forbiddenHits.length > 0) {
  throw new Error(`Término restringido detectado en: ${forbiddenHits.join(', ')}`);
}
if (publicEuroFiles.length > 0) {
  throw new Error(`Importe público detectado en src/: ${publicEuroFiles.join(', ')}`);
}
if (brokenImages.length > 0) {
  throw new Error(`Imágenes faltantes en public/: ${brokenImages.join(', ')}`);
}

if (checkOnly) {
  const curJson = await readFile(manifestJsonPath, 'utf8').catch(() => '');
  const curMd = await readFile(manifestMdPath, 'utf8').catch(() => '');
  if (curJson !== jsonOutput || curMd !== mdOutput) {
    console.error('docs/web-sync-manifest.json o docs/web-sync-summary.md no están actualizados. Ejecuta: npm run web:manifest');
    process.exitCode = 1;
  } else {
    console.log(
      `Manifiesto web↔KB actualizado (${specialtiesSummary.length} especialidades, ${professionalsSummary.length} profesionales, ${uniquePriceTokens.size} tokens protegidos, 0 errores).`
    );
  }
} else {
  await writeFile(manifestJsonPath, jsonOutput);
  await writeFile(manifestMdPath, mdOutput);
  console.log(`Manifiesto generado en ${manifestJsonPath} y ${manifestMdPath}`);
}
