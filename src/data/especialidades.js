import { z } from 'zod';
import clinic from './clinic.json';

const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export const especialidades = [
  ...clinic.specialties.map(({ slug, name }) => ({ slug, title: name })),
];

const especialidadSlugs = especialidades.map((especialidad) => especialidad.slug);

const profesionalSchema = z.object({
  id: z.string().trim().min(1),
  nombre: z.string().trim().min(1),
  role: z.string().trim().min(1),
  especialidad: z.enum(especialidadSlugs),
  especialidades: z.array(z.enum(especialidadSlugs)).min(1),
  image: z.string().trim().min(1),
  bio: z.string().trim().min(1),
});

const profesionalesSchema = z
  .array(profesionalSchema)
  .superRefine((items, ctx) => {
    const ids = new Set();

    items.forEach((item, index) => {
      if (ids.has(item.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [index, 'id'],
          message: `El id \"${item.id}\" está duplicado en profesionales.`,
        });
      }

      ids.add(item.id);
    });
  });

const resolveSpecialtySlug = (specialtyName) =>
  clinic.specialties.find(({ name }) => name === specialtyName)?.slug;

const profesionalesData = clinic.professionals.map(({ id, name, specialty, additionalSpecialties = [], bio, image }) => {
  const primarySlug = resolveSpecialtySlug(specialty);
  const allNames = [specialty, ...additionalSpecialties];
  const allSlugs = [...new Set(allNames.map(resolveSpecialtySlug).filter(Boolean))];
  return {
    id,
    nombre: name,
    role: allNames.join(' · '),
    especialidad: primarySlug,
    especialidades: allSlugs,
    image: `${base}${image}`,
    bio,
  };
});

export const profesionales = profesionalesSchema.parse(profesionalesData);

export const contenidoEspecialidades = {
  'medicina-general': {
    title: 'Medicina General en Calafell',
    subtitle: 'Atención primaria, urgencias y seguimiento integral para toda la familia.',
    intro: 'La medicina general es la base de la atención preventiva y continua en nuestro centro. En Centre Sanitari Villaquet te ayudamos a cuidar tu salud en cada etapa, con revisiones periódicas, diagnóstico precoz, seguimiento de patologías y atención personalizada para adultos y familias.',
    image: `${base}images/clinica/consulta-medica.webp`,
    highlights: [
      { title: 'Consulta integral', text: 'Valoración clínica completa, diagnóstico y seguimiento en un entorno cercano y profesional.' },
      { title: 'Prevención', text: 'Revisiones, cribados y consejos para mantener una salud estable a largo plazo.' },
      { title: 'Atención continua', text: 'Acompañamiento para pacientes con necesidades crónicas, revisiones periódicas y seguimiento clínico.' },
    ],
    bullets: [
      'Consulta de medicina general, seguimiento y lectura de analíticas',
      'Pack Chequeo Salud Básico (visita + analítica + ECG), espirometría y test rápidos (gripe, COVID, estreptococo, orina)',
      'Urgencias diurnas, infiltraciones articulares, drenaje de abscesos, suturas, férulas y certificados médicos',
      'Terapia neural, chequeo deportivo (ECG + espirometría) y derivación coordinada a especialistas',
    ],
    cta: 'Reservar medicina general',
  },
  'ginecologia-obstetricia': {
    title: 'Ginecología y Obstetricia en Calafell',
    subtitle: 'Salud femenina integral con diagnóstico preciso y atención personalizada.',
    intro: 'La ginecología y obstetricia en Calafell es una de las especialidades más demandadas por la atención preventiva, diagnóstica y terapéutica de la salud femenina. En nuestro centro te acompañamos en cada etapa, desde la revisión anual hasta el control durante el embarazo y la atención en la menopausia.',
    image: `${base}images/clinica/consulta-medica.webp`,
    highlights: [
      { title: 'Salud preventiva', text: 'Controles regulares, revisiones y seguimiento para mantener un equilibrio integral de salud.' },
      { title: 'Acompañamiento', text: 'Atención cercana en embarazo, fertilidad, menopausia y salud reproductiva.' },
      { title: 'Diagnóstico preciso', text: 'Ecografías y valoraciones para un abordaje seguro, personalizado y eficaz.' },
    ],
    bullets: [
      'Pack Revisión Anual (visita + ecografía transvaginal + citología) y prevención ginecológica',
      'Control y seguimiento de embarazo, ecografías obstétricas (1r, 2º y 3r trimestre con Doppler)',
      'Colocación y retirada de DIU (cobre u hormonal) e implante subdérmico',
      'Atención en menopausia y consulta de fertilidad y reproducción asistida en colaboración con NatuVitro',
    ],
    cta: 'Reservar ginecología',
  },
  dermatologia: {
    title: 'Dermatología en Calafell',
    subtitle: 'Diagnóstico y tratamiento de la piel, pelo y uñas con tecnología y experiencia.',
    intro: 'La dermatología es una especialidad clave para la prevención, diagnóstico y tratamiento de alteraciones cutáneas. En Centre Sanitari Villaquet tratamos afecciones comunes y complejas con un enfoque preventivo, diagnóstico preciso y tratamiento eficaz para mejorar la salud de la piel en todos los grupos de edad.',
    image: `${base}images/servicios/dermatologia/dermatologia.jpg`,
    highlights: [
      { title: 'Piel sana', text: 'Diagnóstico y tratamiento de eccemas, infecciones, dermatitis y alteraciones cutáneas frecuentes.' },
      { title: 'Prevención', text: 'Seguimiento y control de lesiones cutáneas con foco en la detección temprana.' },
      { title: 'Atención integral', text: 'Valoración para adultos, adolescentes y pacientes pediátricos con necesidades específicas.' },
    ],
    bullets: [
      'Valoración dermatológica inicial con dermatoscopia digital y circuito de teledermatología especializada',
      'Mapeo de lunares, prevención del cáncer de piel y seguimiento dermatológico',
      'Crioterapia de verrugas y lesiones cutáneas, biopsia cutánea sencilla y cirugía menor',
      'Atención dermatológica integral para adultos, adolescentes y pacientes pediátricos',
    ],
    cta: 'Reservar dermatología',
  },
  traumatologia: {
    title: 'Traumatología en Calafell',
    subtitle: 'Valoración y atención especializada de lesiones y problemas del aparato locomotor.',
    intro: 'La traumatología aborda las lesiones y enfermedades del aparato locomotor, desde fracturas y lesiones articulares hasta problemas de rodilla, hombro, mano, muñeca y cadera. En Centre Sanitari Villaquet te ofrecemos una valoración profesional y un seguimiento personalizado.',
    image: `${base}images/servicios/traumatologia/sala_rx_centre_sanitari_villaquet.jpeg`,
    asideImage: `${base}images/servicios/traumatologia/traumatologia.png`,
    highlights: [
      { title: 'Valoración especializada', text: 'Evaluación de lesiones y problemas musculoesqueléticos con un enfoque preciso y personalizado.' },
      { title: 'Extremidades y articulaciones', text: 'Formación específica en patología de rodilla, hombro, mano, muñeca y cadera.' },
      { title: 'Atención integral', text: 'Coordinación con pruebas diagnósticas y otros profesionales cuando sea necesario.' },
    ],
    bullets: [
      'Valoración de lesiones y problemas del aparato locomotor (rodilla, hombro, mano, muñeca y cadera)',
      'Cirugía mayor ortopédica, prótesis (rodilla, cadera, hombro) y artroscopia en quirófanos externos (Clínica Corachan y otros)',
      'Cirugía menor traumatológica ambulatoria directamente en nuestro centro de Calafell',
      'Atención de fracturas, radiología digital en clínica, infiltraciones articulares y control postquirúrgico',
    ],
    cta: 'Reservar traumatología',
  },
  'aparato-digestivo': {
    title: 'Aparato Digestivo en Calafell',
    subtitle: 'Especialidad en gastroenterología, endoscopia avanzada y ecografía digestiva.',
    intro: 'La especialidad de aparato digestivo del Dr. Jordi Asensio Porti integra la gastroenterología clínica, la hepatología y la endoscopia digestiva para ofrecer una atención precisa, preventiva y altamente especializada. En Centre Sanitari Villaquet se combinan la ecografía digestiva avanzada, la elastografía hepática y el seguimiento de enfermedades inflamatorias intestinales para diagnosticar a tiempo y tratar con máxima seguridad y cercanía.',
    image: `${base}images/servicios/aparato-digestivo/consulta-gastroenterologia.webp`,
    gallery: [
      `${base}images/servicios/aparato-digestivo/endoscopia-digestiva.webp`,
      `${base}images/servicios/aparato-digestivo/fibroscan-elastografia-hepatica.webp`,
      `${base}images/servicios/aparato-digestivo/ecografia-abdominal.webp`,
    ],
    highlights: [
      { title: 'Gastroenterología clínica y hepatología', text: 'Diagnóstico y seguimiento de enfermedades del tracto digestivo y del hígado con un enfoque preventivo, preciso y personalizado.' },
      { title: 'Endoscopia digestiva avanzada', text: 'Exploraciones diagnósticas y terapéuticas con máxima seguridad, precisión y enfoque individualizado.' },
      { title: 'Ecografía digestiva y fibroscan', text: 'Valoración no invasiva del hígado, tracto digestivo y fibrosis hepática para detectar alteraciones en fases tempranas.' },
    ],
    bullets: [
      'Consulta de gastroenterología, hepatología y aparato digestivo',
      'Endoscopia digestiva avanzada y detección precoz de patologías complejas',
      'Ecografía digestiva avanzada y elastografía hepática / fibroscan',
      'Acompañamiento integral en enfermedad inflamatoria intestinal, hepatopatías y patología digestiva compleja',
      'Atención cercana en Calafell y Baix Penedès con enfoque personalizado',
    ],
    cta: 'Reservar aparato digestivo',
  },
  psicologia: {
    title: 'Psicología en Calafell',
    subtitle: 'Acompañamiento profesional para tu salud mental y emocional.',
    intro: 'La psicología clínica ofrece un espacio de escucha, comprensión y tratamiento para afrontar momentos de ansiedad, estrés, duelos, cambios vitales y dificultades emocionales. En nuestro centro te brindamos terapia personalizada, un enfoque humano y un acompañamiento orientado a mejorar tu bienestar emocional y calidad de vida.',
    image: `${base}images/servicios/psicologia/psicologia.jpg`,
    highlights: [
      { title: 'Terapia individual', text: 'Acompañamiento en ansiedad, depresión, autoestima, duelos, relaciones y cambios vitales.' },
      { title: 'Atención personal', text: 'Abordaje integral para adolescentes, adultos y familias según cada situación.' },
      { title: 'Bienestar emocional', text: 'Herramientas y apoyo para fortalecer la salud mental y las capacidades de afrontamiento.' },
    ],
    bullets: [
      'Terapia individual, de pareja y acompañamiento familiar',
      'Atención en ansiedad, estrés, autoestima y procesos de duelo',
      'Apoyo emocional para adolescentes, adultos y personas en situaciones complejas',
      'Consultas centradas en la escucha activa, la comprensión y la estrategia terapéutica',
    ],
    cta: 'Reservar psicología',
  },
  fisioterapia: {
    title: 'Fisioterapia en Calafell',
    subtitle: 'Recuperación funcional, fisioterapia neurológica, visitas a domicilio y bienestar físico.',
    intro: 'La fisioterapia en Calafell es una herramienta esencial para reducir el dolor, recuperar la movilidad y ganar autonomía. Nuestro equipo combina fisioterapia traumatológica y deportiva con fisioterapia neurológica (neurorrehabilitación) y visitas a domicilio para adaptar la rehabilitación a cada paciente, tanto en nuestro gimnasio clínico como en su propio hogar.',
    image: `${base}images/clinica/gimnasio-fisioterapia.webp`,
    asideImage: `${base}images/servicios/fisioterapia/Lic.Luciano_Ezequiel_Herlein.png`,
    highlights: [
      { title: 'Traumatología, deporte y dolor', text: 'Rehabilitación funcional y postquirúrgica, dolor muscular y articular, EPI/MEP ecoguiada, punción seca y ondas de choque.' },
      { title: 'Fisioterapia neurológica (Neurorrehabilitación)', text: 'Rehabilitación neurológica especializada con nuestra fisioterapeuta Laura para recuperar movilidad, equilibrio, coordinación y autonomía.' },
      { title: 'Visitas de fisioterapia a domicilio', text: 'Atención fisioterapéutica en tu propio hogar (sesiones individuales de 1 hora o bonos) con nuestra fisioterapeuta Laura para pacientes con movilidad reducida, posoperatorios o neurorrehabilitación.' },
    ],
    bullets: [
      'Fisioterapia individual (45 min), traumatológica, deportiva y rehabilitación postquirúrgica',
      'Fisioterapia neurológica y neurorrehabilitación con nuestra fisioterapeuta Laura',
      'Visitas de fisioterapia a domicilio (sesiones de 1 h y bonos de 5 sesiones) en Calafell y alrededores con Laura',
      'Fisioterapia invasiva ecoguiada (EPI / MEP), punción seca, ondas de choque y fisioterapia respiratoria infantil (20 min)',
      'Bonos de sesiones y plan de recuperación adaptado a tu evolución',
    ],
    cta: 'Reservar fisioterapia',
  },
  podologia: {
    title: 'Podología, Estudio Biomecánico y Plantillas a Medida en Calafell',
    subtitle: 'Especialistas en biomecánica deportiva, plantillas personalizadas, quiropodia y cirugía del pie.',
    intro: 'Nuestra unidad de Podología y Biomecánica en Calafell combina estudio biomecánico de la marcha y carrera, diseño de plantillas a medida para deportistas y uso diario, quiropodia clínica, pie diabético y cirugía de antepié, con apoyo de ecografía, radiología digital y fisioterapia en la misma clínica.',
    image: `${base}images/clinica/consulta-podologia.webp`,
    asideImage: `${base}images/reels/didac-podologia-consulta.webp`,
    highlights: [
      { title: 'Cuidado del pie', text: 'Diagnóstico de deformidades, dolor, callosidades y patologías funcionales del pie.' },
      { title: 'Prevención', text: 'Revisiones periódicas para prevenir complicaciones y mejorar la movilidad.' },
      { title: 'Comodidad', text: 'Tratamientos personalizados para recuperar la funcionalidad y reducir el dolor diario.' },
    ],
    bullets: [
      'Quiropodia básica (corte de uñas y durezas), papilomas y cuidado del pie diabético',
      'Estudio biomecánico de la marcha, plantillas a medida y ortesis de silicona',
      'Cirugía ungueal definitiva (matricectomía) y cirugía menor de dedos en garra/martillo',
      'Pack Ahorro de estudio biomecánico + plantillas y seguimiento personalizado',
    ],
    cta: 'Reservar podología',
  },
  enfermeria: {
    title: 'Enfermería en Calafell',
    subtitle: 'Cuidado profesional, extracción y seguimiento clínico cercano.',
    intro: 'La enfermería en Calafell ofrece atención clínica de alta calidad para extracciones, controles, valoración de síntomas y coordinación con el resto del equipo médico. Nuestro servicio está pensado para acompañarte con eficacia, rigor y cercanía en cada etapa del tratamiento y seguimiento.',
    image: `${base}images/servicios/enfermeria/enfermeria.jpg`,
    highlights: [
      { title: 'Procedimientos', text: 'Extracciones, control de tratamientos y valoración inicial de síntomas.' },
      { title: 'Seguimiento', text: 'Acompañamiento continuo para mejorar la adherencia al tratamiento y la evolución clínica.' },
      { title: 'Coordinación', text: 'Trabajo conjunto con el resto del equipo médico para una atención más segura y completa.' },
    ],
    bullets: [
      'Extracciones y más de 3.300 pruebas de laboratorio con Cerba Internacional (analíticas, hormonas, VPH, intolerancias, ETS)',
      'Curas simples y postquirúrgicas, inyectables, lavado de oídos y control de tensión',
      'Pendientes de bebé, seguimiento clínico de tratamientos y apoyo en pruebas diagnósticas',
      'Coordinación asistencial directa con medicina general y especialidades del centro',
    ],
    cta: 'Reservar enfermería',
  },
  estetica: {
    title: 'Tratamientos Estéticos y Dermoestética en Calafell',
    subtitle: 'Tratamientos de estética, técnicas médicas y enfermería dermoestética para cuidar tu piel y armonizar tus rasgos con seguridad clínica y resultados naturales.',
    intro: 'Nuestra Unidad de Tratamientos Estéticos y Enfermería Dermoestética combina técnicas médicas individualizadas, aparatología avanzada y cuidados dermoestéticos bajo supervisión médica, consentimiento informado y trazabilidad completa de cada producto. Ofrecemos neuromoduladores (toxina botulínica), tratamientos faciales (Hidrafacial, radiofrecuencia Zemits Eau Santé, Dermapen, peelings BioRePeel), inyectables y bioestimulación (ácido hialurónico, skin boosters, polinucleótidos, exosomas), PRP estético facial y capilar, maderoterapia corporal y depilación láser.',
    image: `${base}images/servicios/estetica/enfermera-iliane-casanova-ramos.jpeg`,
    asideImage: `${base}images/servicios/estetica/enfermera-iliane-casanova-ramos.jpeg`,
    highlights: [
      { title: 'Técnicas médicas (neuromoduladores, inyectables y PRP)', text: 'Toxina botulínica (1 a 3 zonas, full face, cuello Nefertiti, bruxismo, sonrisa gingival, hiperhidrosis), ácido hialurónico labial y armonización facial, polinucleótidos, exosomas y PRP estético facial y capilar en sistema cerrado CE.' },
      { title: 'Valoración facial, Hidrafacial y aparatología Zemits', text: 'Análisis integral cutáneo con lámpara de Wood, rutina dermocosmética personalizada, higiene Hidrafacial, radiofrecuencia facial bipolar Zemits Eau Santé, Dermapen (microneedling) y peelings BioRePeel o específicos para acné.' },
      { title: 'Seguridad clínica, trazabilidad y seguimiento', text: 'Primera valoración previa, historia clínica, consentimiento informado, productos autorizados con control de lote/caducidad y acompañamiento clínico integral. Modalidad exclusivamente privada.' },
    ],
    bullets: [
      'Toxina botulínica (1, 2 y 3 zonas, full face, cuello Nefertiti, bruxismo, sonrisa gingival, mesobotox e hiperhidrosis axilar)',
      'Primera visita de valoración facial con lámpara de Wood + higiene Hidrafacial y educación dermocosmética',
      'Radiofrecuencia facial Zemits Eau Santé, Dermapen (microneedling individual o combinado) y peelings (BioRePeel y piel acneica)',
      'Inyectables y bioestimulación: ácido hialurónico labial y armonización facial, skin boosters, inductores de colágeno, mesoterapia, polinucleótidos y exosomas',
      'PRP estético facial, escote/manos y capilar (alopecia) en sesiones individuales y bonos',
      'Maderoterapia corporal (sesiones y bonos de 5 o 10) y depilación láser médica',
    ],
    cta: 'Reservar valoración estética',
  },
  nutricion: {
    title: 'Nutrición y Obesidad en Calafell',
    subtitle: 'Nutrición deportiva, pérdida de peso sostenible y salud metabólica con bioimpedancia Tanita y seguimiento médico.',
    intro: 'Nuestra Unidad de Nutrición, Obesidad y Composición Corporal en Calafell combina dietética basada en evidencia científica con seguimiento médico multidisciplinar. Trabajamos nutrición deportiva y rendimiento, pérdida de peso y recomposición corporal sin dietas extremas, nutrición clínica (diabetes, colesterol, hipertensión, tiroides, hígado graso), bienestar digestivo y educación nutricional.',
    image: `${base}images/reels/eric-nutricion-plat.webp`,
    asideImage: `${base}images/servicios/nutricion/Eric_Raventos.webp`,
    highlights: [
      { title: 'Bioimpedancia médica Tanita', text: 'Estudio antropométrico y análisis detallado de masa muscular, grasa corporal y evolución real en cada revisión.' },
      { title: 'Nutrición deportiva y rendimiento', text: 'Planificación personalizada para deportistas (pádel, gimnasio, fútbol, running) orientada a fuerza, recuperación y energía.' },
      { title: 'Programa médico-nutricional', text: 'Seguimiento conjunto con Medicina de Familia (Dra. Carolina Labrador) y Dietista-Nutricionista (Eric Raventós). Primera visita informativa gratuita.' },
    ],
    bullets: [
      'Primera visita informativa gratuita para conocer tus objetivos y elegir el plan adecuado',
      'Análisis de composición corporal con bioimpedancia médica Tanita',
      'Pérdida de peso y grasa con planes personalizados de recomposición corporal',
      'Nutrición deportiva y rendimiento (ganancia muscular, fuerza, timing y competición)',
      'Nutrición clínica y bienestar digestivo (intolerancias, SII, reflujo, colesterol, diabetes, menopausia)',
      'Modalidad privada con seguimiento mensual coordinado con el equipo médico',
    ],
    cta: 'Reservar primera visita informativa',
  },
  'diagnostico-por-imagen': {
    title: 'Diagnóstico por imagen en Calafell',
    subtitle: 'Tecnología avanzada para un diagnóstico preciso y seguro.',
    intro: 'El diagnóstico por imagen es esencial para detectar, confirmar y monitorizar patologías con rapidez y precisión. En Centre Sanitari Villaquet disponemos de ecografía Doppler color de alta resolución (CHISON QBit 7 con 4D y elastografía), sala de radiología digitalizada (Universal Vertix) y análisis clínicos en colaboración con Cerba Internacional, además de derivación a RMN y TAC en centros colaboradores.',
    image: `${base}images/clinica/sala-radiologia-rx.webp`,
    highlights: [
      { title: 'Ecografía Doppler color', text: 'Ecografía abdominal, mamaria, tiroidea/cervical, urológica/prostática, partes blandas/muscular, renal, pulmonar, ginecológica y Eco-Doppler vascular.' },
      { title: 'Radiología digital', text: 'Radiografía de tórax (2 proyecciones), columna completa (escoliograma), ósea simple de extremidades/articulaciones y senos paranasales/cráneo.' },
      { title: 'Laboratorio Cerba y derivación', text: 'Más de 3.300 determinaciones de análisis clínicos en clínica y coordinación externa para resonancias magnéticas (RMN) y TAC.' },
    ],
    bullets: [
      'Ecografías abdominales, mamarias, tiroideas, urológicas, musculoesqueléticas, pulmonares, ginecológicas y Eco-Doppler vascular',
      'Radiología digital para estudios generales y traumatológicos (tórax, columna completa, extremidades y cráneo)',
      'Electrocardiograma (ECG), espirometría y analíticas clínicas con Laboratorio Cerba Internacional',
      'Derivación coordinada para Resonancia Magnética (RMN) y TAC en centros colaboradores',
    ],
    cta: 'Reservar diagnóstico',
  },
};
