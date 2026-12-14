export const esteticaCatalog = {
  es: {
    tag: 'Unidad Médico-Estética y Dermoestética',
    title: 'Catálogo oficial de tratamientos y tarifas orientativas',
    subtitle:
      'Protocolos médicos y de enfermería dermoestética orientados a resultados naturales, seguridad clínica y trazabilidad completa de producto.',
    colTreatment: 'Tratamiento',
    colFormat: 'Zona / Formato',
    colPrice: 'Tarifa orientativa',
    colDetails: 'Detalles clínicos',
    disclaimer:
      'Modalidad exclusivamente privada (no cubierta por mutuas). Todos los precios son orientativos y están sujetos a valoración clínica previa individualizada, indicación profesional y consentimiento informado. Bonos no reembolsables. No ofrecemos remodelación muscular HIFEM Sculpt GT.',
    categories: [
      {
        id: 'toxina-botulinica',
        name: 'Toxina Botulínica (Neuromoduladores)',
        lead: 'Acto médico estético para suavizar arrugas de expresión, redefinir el óvalo facial y tratar bruxismo o hiperhidrosis.',
        items: [
          { name: 'Neuromodulador 1 zona', format: 'Frente, entrecejo o patas de gallo', price: '150 €', details: 'Precio por zona individual' },
          { name: 'Neuromodulador 2 zonas', format: '2 zonas combinadas', price: '250 €', details: 'Combinación estándar a valorar' },
          { name: 'Neuromodulador 3 zonas', format: 'Tercio superior completo', price: '350 €', details: 'Frente, entrecejo y patas de gallo' },
          { name: 'Full face', format: 'Facial completo', price: '420 €', details: 'Rejuvenecimiento facial integral' },
          { name: 'Full face + cuello', format: 'Facial completo + cuello', price: '550 €', details: 'Abordaje cérvico-facial global' },
          { name: 'Cuello (efecto Nefertiti)', format: 'Bandas platismales', price: '240 €', details: 'Definición de línea mandibular y cuello' },
          { name: 'Bruxismo', format: 'Músculos maseteros', price: '330 €', details: 'Relajación muscular y afinamiento facial' },
          { name: 'Sonrisa gingival', format: 'Zona perioral', price: '100 €', details: 'Modulación de elevadores del labio' },
          { name: 'Mesobotox con vitaminas', format: 'Rostro completo', price: '240 €', details: 'Microinyecciones dérmicas revitalizantes' },
          { name: 'Hiperhidrosis axilar', format: 'Axilar bilateral', price: '400 €', details: 'Control avanzado de la sudoración' },
        ],
      },
      {
        id: 'faciales-aparatologia',
        name: 'Tratamientos Faciales y Aparatología',
        lead: 'Diagnóstico cutáneo con lámpara de Wood, hidrodermoabrasión, radiofrecuencia Zemits Eau Santé, microneedling y peelings médicos.',
        items: [
          { name: 'Primera visita: valoración facial + higiene Hidrafacial', format: '1 sesión inicial', price: '50 € – 60 €', details: 'Análisis integral con lámpara de Wood, rutina dermocosmética y seguimiento (opcional cóctel multivitamínico +40 €)' },
          { name: 'Dermapen (microneedling)', format: '1 sesión / Bono 3 sesiones', price: '80 € · Bono 3: 225 €', details: 'Terapia de inducción de colágeno con principios activos' },
          { name: 'Radiofrecuencia facial Zemits Eau Santé', format: '1 sesión / Bono 3 sesiones', price: '60 € · Bono 3: 165 €', details: 'Estimulación térmica y firmeza tisular (55 €/sesión en bono)' },
          { name: 'Peeling químico BioRePeel', format: '1 sesión individual', price: '100 €', details: 'Biorrevitalización celular sin descamación' },
          { name: 'Tratamiento facial combinado con Dermapen', format: '1 sesión combinada', price: '100 € – 120 €', details: 'Según principios activos aplicados' },
          { name: 'Peeling para piel acneica', format: '1 sesión especializada', price: '90 € – 110 €', details: 'Protocolo adaptado a valoración dermatológica' },
        ],
      },
      {
        id: 'inyectables-bioestimulacion',
        name: 'Inyectables y Bioestimulación',
        lead: 'Hidratación profunda, calidad cutánea y armonización facial con productos autorizados y trazabilidad completa.',
        items: [
          { name: 'Aumento o perfilado de labios (ácido hialurónico)', format: '1 vial / sesión', price: '250 €', details: 'Sujeto a marca, densidad y valoración clínica' },
          { name: 'Skin booster', format: '1 sesión', price: '200 € – 250 €', details: 'Hidratación profunda y luminosidad según producto y volumen' },
          { name: 'Mesoterapia facial', format: '1 sesión', price: '120 € – 160 €', details: 'Microinyecciones de activos adaptados a cada piel' },
          { name: 'Polinucleótidos', format: '1 sesión', price: '270 € orientativos', details: 'Biorrevitalización y regeneración dérmica' },
          { name: 'Exosomas', format: '1 sesión', price: '250 € orientativos', details: 'Terapia celular regenerativa avanzada' },
          { name: 'Inductores de colágeno y armonización facial', format: 'Protocolo personalizado', price: 'Según valoración', details: 'Plan individualizado tras diagnóstico clínico' },
        ],
      },
      {
        id: 'prp-estetico',
        name: 'PRP Estético (Plasma Rico en Plaquetas)',
        lead: 'Bioestimulación autóloga mediante sistema cerrado homologado CE para rejuvenecimiento cutáneo y fortalecimiento capilar.',
        items: [
          { name: 'PRP Facial Rejuvenecimiento', format: 'Cara completa / cuello', price: '180 € · Bono 3: 460 € · Bono 4: 580 €', details: 'Bioestimulación facial regenerativa' },
          { name: 'PRP Facial + Escote / Manos', format: 'Zona combinada', price: '240 € · Bono 3: 610 € · Bono 4: 770 €', details: 'Rejuvenecimiento cutáneo integral' },
          { name: 'PRP Capilar (Alopecia)', format: 'Cuero cabelludo', price: '190 € · Bono 3: 485 € · Bono 4: 610 €', details: 'Bioestimulación folicular y fortalecimiento capilar' },
        ],
      },
      {
        id: 'corporales-laser',
        name: 'Tratamientos Corporales y Láser',
        lead: 'Cuidado corporal no invasivo, drenaje y depilación médica adaptados a tus objetivos.',
        items: [
          { name: 'Maderoterapia corporal', format: 'Sesión 50 min / Bonos 5 y 10', price: '65 € · Bono 5: 300 € · Bono 10: 580 €', details: 'Técnica reductora y drenante (hasta 70 € de ahorro en bono de 10)' },
          { name: 'Mesoterapia corporal', format: 'Zona localizada', price: 'Según valoración', details: 'Mejora de calidad cutánea, celulitis y flacidez' },
          { name: 'Depilación láser', format: 'Por zonas / bonos', price: 'Según valoración', details: 'Protocolo seguro adaptado a fototipo y zona' },
        ],
      },
    ],
  },
  ca: {
    tag: 'Unitat Medicoestètica i Dermoestètica',
    title: 'Catàleg oficial de tractaments i tarifes orientatives',
    subtitle:
      'Protocols mèdics i d’infermeria dermoestètica orientats a resultats naturals, seguretat clínica i traçabilitat completa de producte.',
    colTreatment: 'Tractament',
    colFormat: 'Zona / Format',
    colPrice: 'Tarifa orientativa',
    colDetails: 'Detalls clínics',
    disclaimer:
      'Modalitat exclusivament privada (no coberta per mútues). Tots els preus són orientatius i estan subjectes a valoració clínica prèvia individualitzada, indicació professional i consentiment informat. Bons no reemborsables. No oferim remodelació muscular HIFEM Sculpt GT.',
    categories: [
      {
        id: 'toxina-botulinica',
        name: 'Toxina Botulínica (Neuromoduladors)',
        lead: 'Acte medicoestètic per suavitzar arrugues d’expressió, redefinir l’òval facial i tractar el bruxisme o la hiperhidrosi.',
        items: [
          { name: 'Neuromodulador 1 zona', format: 'Front, entrecella o potes de gall', price: '150 €', details: 'Preu per zona individual' },
          { name: 'Neuromodulador 2 zones', format: '2 zones combinades', price: '250 €', details: 'Combinació estàndard a valorar' },
          { name: 'Neuromodulador 3 zones', format: 'Terç superior complet', price: '350 €', details: 'Front, entrecella i potes de gall' },
          { name: 'Full face', format: 'Facial complet', price: '420 €', details: 'Rejoveniment facial integral' },
          { name: 'Full face + coll', format: 'Facial complet + coll', price: '550 €', details: 'Abordatge cervicofacial global' },
          { name: 'Coll (efecte Nefertiti)', format: 'Bandes platismals', price: '240 €', details: 'Definició de línia mandibular i coll' },
          { name: 'Bruxisme', format: 'Músculs masseters', price: '330 €', details: 'Relaxació muscular i afinament facial' },
          { name: 'Somriure gingival', format: 'Zona perioral', price: '100 €', details: 'Modulació dels elevadors del llavi' },
          { name: 'Mesobotox amb vitamines', format: 'Rostre complet', price: '240 €', details: 'Microinjeccions dèrmiques revitalitzants' },
          { name: 'Hiperhidrosi axil·lar', format: 'Axil·lar bilateral', price: '400 €', details: 'Control avançat de la sudoració' },
        ],
      },
      {
        id: 'faciales-aparatologia',
        name: 'Tractaments Facials i Aparatologia',
        lead: 'Diagnòstic cutani amb làmpada de Wood, hidrodermoabrasió, radiofreqüència Zemits Eau Santé, microneedling i peelings mèdics.',
        items: [
          { name: 'Primera visita: valoració facial + higiene Hidrafacial', format: '1 sessió inicial', price: '50 € – 60 €', details: 'Anàlisi integral amb làmpada de Wood, rutina dermocosmètica i seguiment (opcional còctel multivitamínic +40 €)' },
          { name: 'Dermapen (microneedling)', format: '1 sessió / Bo 3 sessions', price: '80 € · Bo 3: 225 €', details: 'Teràpia d’inducció de col·lagen amb principis actius' },
          { name: 'Radiofreqüència facial Zemits Eau Santé', format: '1 sessió / Bo 3 sessions', price: '60 € · Bo 3: 165 €', details: 'Estimulació tèrmica i fermesa tissular (55 €/sessió en bo)' },
          { name: 'Peeling químic BioRePeel', format: '1 sessió individual', price: '100 €', details: 'Biorevitalització cel·lular sense descamació' },
          { name: 'Tractament facial combinat amb Dermapen', format: '1 sessió combinada', price: '100 € – 120 €', details: 'Segons els principis actius aplicats' },
          { name: 'Peeling per a pell acneica', format: '1 sessió especialitzada', price: '90 € – 110 €', details: 'Protocol adaptat a valoració dermatològica' },
        ],
      },
      {
        id: 'inyectables-bioestimulacion',
        name: 'Injectables i Bioestimulació',
        lead: 'Hidratació profunda, qualitat cutània i harmonització facial amb productes autoritzats i traçabilitat completa.',
        items: [
          { name: 'Augment o perfilat de llavis (àcid hialurònic)', format: '1 vial / sessió', price: '250 €', details: 'Subjecte a marca, densitat i valoració clínica' },
          { name: 'Skin booster', format: '1 sessió', price: '200 € – 250 €', details: 'Hidratació profunda i lluminositat segons producte i volum' },
          { name: 'Mesoteràpia facial', format: '1 sessió', price: '120 € – 160 €', details: 'Microinjeccions d’actius adaptats a cada pell' },
          { name: 'Polinucleòtids', format: '1 sessió', price: '270 € orientatius', details: 'Biorevitalització i regeneració dèrmica' },
          { name: 'Exosomes', format: '1 sessió', price: '250 € orientatius', details: 'Teràpia cel·lular regenerativa avançada' },
          { name: 'Inductors de col·lagen i harmonització facial', format: 'Protocol personalitzat', price: 'Segons valoració', details: 'Pla individualitzat després del diagnòstic clínic' },
        ],
      },
      {
        id: 'prp-estetico',
        name: 'PRP Estètic (Plasma Ric en Plaquetes)',
        lead: 'Bioestimulació autòloga mitjançant sistema tancat homologat CE per a rejoveniment cutani i enfortiment capil·lar.',
        items: [
          { name: 'PRP Facial Rejoveniment', format: 'Cara completa / coll', price: '180 € · Bo 3: 460 € · Bo 4: 580 €', details: 'Bioestimulació facial regenerativa' },
          { name: 'PRP Facial + Escot / Mans', format: 'Zona combinada', price: '240 € · Bo 3: 610 € · Bo 4: 770 €', details: 'Rejoveniment cutani integral' },
          { name: 'PRP Capil·lar (Alopècia)', format: 'Cuir cabellut', price: '190 € · Bo 3: 485 € · Bo 4: 610 €', details: 'Bioestimulació fol·licular i enfortiment capil·lar' },
        ],
      },
      {
        id: 'corporales-laser',
        name: 'Tractaments Corporals i Làser',
        lead: 'Cura corporal no invasiva, drenatge i depilació mèdica adaptats als teus objectius.',
        items: [
          { name: 'Maderoteràpia corporal', format: 'Sessió 50 min / Bons 5 i 10', price: '65 € · Bo 5: 300 € · Bo 10: 580 €', details: 'Tècnica reductora i drenant (fins a 70 € d’estalvi en bo de 10)' },
          { name: 'Mesoteràpia corporal', format: 'Zona localitzada', price: 'Segons valoració', details: 'Millora de la qualitat cutània, cel·lulitis i flaccidesa' },
          { name: 'Depilació làser', format: 'Per zones / bons', price: 'Segons valoració', details: 'Protocol segur adaptat a fototipus i zona' },
        ],
      },
    ],
  },
  'en-GB': {
    tag: 'Aesthetic Medicine & Aesthetic Nursing Unit',
    title: 'Treatment catalogue and indicative pricing',
    subtitle:
      'Medical aesthetic and aesthetic nursing protocols designed for natural results, clinical safety and full product traceability.',
    colTreatment: 'Treatment',
    colFormat: 'Area / Format',
    colPrice: 'Indicative price',
    colDetails: 'Clinical details',
    disclaimer:
      'Private service only (not covered by health insurance). All prices are indicative and subject to prior individual clinical assessment, professional indication and informed consent. Packages are non-refundable.',
    categories: [
      {
        id: 'botulinum-toxin',
        name: 'Botulinum Toxin (Neuromodulators)',
        lead: 'Medical aesthetic treatments for expression lines, facial contour, bruxism and axillary hyperhidrosis.',
        items: [
          { name: 'Neuromodulator 1 area', format: 'Forehead, glabella or crow’s feet', price: '€150', details: 'Single area' },
          { name: 'Neuromodulator 2 areas', format: '2 combined areas', price: '€250', details: 'Standard combination' },
          { name: 'Neuromodulator 3 areas', format: 'Full upper third', price: '€350', details: 'Forehead, glabella and crow’s feet' },
          { name: 'Full face / Full face + neck', format: 'Global facial / cervico-facial', price: '€420 / €550', details: 'Comprehensive facial rejuvenation' },
          { name: 'Neck (Nefertiti lift)', format: 'Platysmal bands', price: '€240', details: 'Jawline and neck definition' },
          { name: 'Bruxism (Masseters)', format: 'Masseter muscles', price: '€330', details: 'Muscle relaxation and facial slimming' },
          { name: 'Gummy smile / Mesobotox / Hyperhidrosis', format: 'Perioral / full face / axillae', price: '€100 / €240 / €400', details: 'Targeted clinical protocols' },
        ],
      },
      {
        id: 'facial-devices',
        name: 'Facial Treatments & Medical Devices',
        lead: 'Wood’s lamp skin analysis, HydraFacial cleansing, Zemits Eau Santé radiofrequency, Dermapen and chemical peels.',
        items: [
          { name: 'First visit: skin analysis + HydraFacial', format: 'Initial session', price: '€50 – €60', details: 'Includes personalised dermocosmetic routine (+€40 multivitamin boost)' },
          { name: 'Dermapen (microneedling)', format: '1 session / 3-session pack', price: '€80 · Pack of 3: €225', details: 'Collagen induction therapy' },
          { name: 'Zemits Eau Santé Facial Radiofrequency', format: '1 session / 3-session pack', price: '€60 · Pack of 3: €165', details: 'Thermal stimulation and skin firmness' },
          { name: 'BioRePeel chemical peel', format: 'Single session', price: '€100', details: 'Cellular biorevitalisation without peeling' },
          { name: 'Acne peel', format: 'Single session', price: '€90 – €110', details: 'Protocol adapted to dermatological assessment' },
          { name: 'Combined facial treatment with Dermapen', format: 'Combined session', price: '€100 – €120', details: 'Depending on the active ingredients applied' },
        ],
      },
      {
        id: 'injectables-prp',
        name: 'Injectables, Biostimulation & Aesthetic PRP',
        lead: 'Hyaluronic acid, skin boosters, polynucleotides, exosomes and CE-certified closed-system PRP.',
        items: [
          { name: 'Lip augmentation / contour (hyaluronic acid)', format: '1 vial / session', price: '€250', details: 'Subject to brand, density and clinical assessment' },
          { name: 'Skin booster / Facial mesotherapy', format: '1 session', price: '€200–€250 / €120–€160', details: 'Deep hydration and revitalisation' },
          { name: 'Polynucleotides / Exosomes', format: '1 session', price: '€270 / €250 indicative', details: 'Advanced dermal regeneration' },
          { name: 'Facial PRP / Facial + Décolletage / Hair PRP', format: 'Single session (3 & 4 packs available)', price: '€180 / €240 / €190', details: 'Packs from €460 to €770' },
        ],
      },
      {
        id: 'body-laser',
        name: 'Body Treatments & Laser Hair Removal',
        lead: 'Non-invasive body care and personalised medical protocols.',
        items: [
          { name: 'Body Wood Therapy (Maderoterapia)', format: '50 min / 5 & 10 packs', price: '€65 · Pack 5: €300 · Pack 10: €580', details: 'Draining and contouring body therapy' },
          { name: 'Body mesotherapy & Laser hair removal', format: 'By area', price: 'Upon assessment', details: 'Tailored to phototype and clinical goals' },
        ],
      },
    ],
  },
};

export function getEsteticaCatalog(locale = 'es') {
  if (locale === 'es') return { ...esteticaCatalog.es, lang: 'es', dir: 'ltr' };
  if (locale === 'ca') return { ...esteticaCatalog.ca, lang: 'ca', dir: 'ltr' };
  return { ...esteticaCatalog['en-GB'], lang: 'en-GB', dir: 'ltr' };
}
