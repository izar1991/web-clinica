import { base, pickInsurers } from './shared.js';

export const insurers = pickInsurers('adeslas', 'dkv', 'asisa', 'fiatc', 'mgc', 'mutuacat', 'occident');
export const exclusions = ['ISFAS'];

const heroSpecialistsEs = [
  {
    id: 'jose-andres-collantes-cosquillo',
    name: 'Dr. José Andrés Collantes Cosquillo',
    role: 'Cirugía Ortopédica y Traumatología · Español, Inglés y Francés',
    image: `${base}images/servicios/traumatologia/Dr.Collantes.png`,
    photoMode: 'cover',
    width: 263,
    height: 360,
  },
];

const heroSpecialistsCa = [
  {
    ...heroSpecialistsEs[0],
    role: 'Cirurgia Ortopèdica i Traumatologia · Català/Castellà, Anglès i Francès',
  },
];

const heroSpecialistsEn = [
  {
    ...heroSpecialistsEs[0],
    role: 'Orthopaedic Surgery & Traumatology · Spanish, English & French',
  },
];

export const catalog = {
  accessType: 'mixed',
  insurers,
  exclusions,
  showClubCta: true,
  clubHash: 'sport',
  es: {
    heroAccessLabel: '7 Mutuas (sin ISFAS) y privado · Cirugía Mayor (Clínica Corachan y otros) y Menor en Calafell',
    heroTitle: 'Traumatología y Cirugía Ortopédica en Calafell',
    heroSubtitle:
      'Diagnóstico, infiltraciones, cirugía menor en nuestro centro de Calafell y cirugía mayor y prótesis (rodilla, cadera, hombro, artroscopia) en quirófanos externos como Clínica Corachan y otros centros hospitalarios, con el Dr. José Andrés Collantes Cosquillo (SECOT y SEROD).',
    heroCtaPrimary: 'Reservar traumatología',
    heroCtaWhatsapp: 'Consultar por WhatsApp',
    heroAnchorLabel: 'Cirugía mayor, prótesis y RX',
    heroAnchorHref: '#diagnostico-trauma',
    heroWhatsappText:
      'Hola, quiero pedir cita o información de Traumatología y Cirugía Ortopédica con el Dr. José Andrés Collantes en Centre Sanitari Villaquet',
    heroTrust: [
      'Cirugía mayor y prótesis en quirófano externo (Clínica Corachan y otros)',
      'Cirugía menor ambulatoria y sala propia de Rayos X en Calafell',
      'Atención en español, inglés y francés · Miembro SECOT y SEROD',
    ],
    heroSpecialists: heroSpecialistsEs,
    navLabel: 'Áreas de traumatología',
    pillarsTag: 'Especialista del aparato locomotor y cirugía',
    pillarsTitle: 'Del diagnóstico en Calafell hasta el quirófano y tu recuperación completa',
    pillarsIntro:
      'Te acompañamos en todo el proceso: radiología digital e infiltraciones en Calafell, cirugía menor en nuestro centro, cirugía mayor y prótesis en Clínica Corachan y otros quirófanos concertados, y rehabilitación en nuestro gimnasio clínico.',
    pillars: [
      {
        icon: '🏥',
        badge: 'Corachan y otros',
        badgeVariant: 'soft',
        featured: true,
        title: 'Cirugía Mayor, Prótesis y Artroscopia',
        subLabel: 'Operamos en Clínica Corachan y otros quirófanos externos',
        subNote: 'Preoperatorio, revisiones y rehabilitación en Calafell',
        audience:
          'Intervenciones de cirugía ortopédica mayor y protésica con hospitalización y seguridad quirúrgica de primer nivel, manteniendo todo tu seguimiento cerca de casa.',
        highlights: [
          'Prótesis de rodilla, prótesis de cadera y cirugía protésica articular',
          'Artroscopia de rodilla (menisco, ligamento cruzado) y hombro (manguito)',
          'Cirugía de fracturas, mano, muñeca y cirugía reconstructiva',
          'Preoperatorio, curas, control radiológico y fisioterapia en Calafell',
        ],
        cta: 'Consultar valoración quirúrgica',
        waText: 'Hola, quiero información o valoración quirúrgica (prótesis / cirugía mayor) con el Dr. Collantes',
        anchor: '#cirugia-mayor-menor',
      },
      {
        icon: '🦴',
        badge: 'Calafell · En clínica',
        badgeVariant: '',
        featured: false,
        title: 'Cirugía Menor, Infiltraciones y Articulaciones',
        subLabel: 'Cirugía menor ambulatoria y tratamiento conservador en Calafell',
        subNote: '7 mutuas colaboradoras y consulta privada',
        audience:
          'Resolvemos procedimientos menores y lesiones de rodilla, hombro, cadera, mano y muñeca sin desplazamientos innecesarios.',
        highlights: [
          'Cirugía menor traumatológica directamente en nuestro centro de Calafell',
          'Infiltraciones articulares y periarticulares (corticoides y ácido hialurónico)',
          'Valoración especializada de artrosis, tendinitis y lesiones deportivas',
          'Alternativas conservadoras antes de indicar una intervención mayor',
        ],
        cta: 'Pedir valoración en consulta',
        waText: 'Hola, quiero pedir cita de Traumatología (consulta, infiltraciones o cirugía menor en Calafell)',
        anchor: '#articulaciones-extremidades',
      },
      {
        icon: '🩻',
        badge: 'RX en clínica',
        badgeVariant: 'warm',
        featured: false,
        title: 'Fracturas, Rayos X Digitales y Postoperatorio',
        subLabel: 'Radiología digital Universal Vertix + seguimiento integral',
        subNote: 'Diagnóstico ágil y coordinación con Fisioterapia',
        audience:
          'Atención rápida de traumatismos, esguinces y fracturas con sala propia de Rayos X y rehabilitación postquirúrgica en el mismo edificio.',
        highlights: [
          'Radiografía digital ósea, de extremidades y columna en Calafell',
          'Inmovilizaciones, férulas y seguimiento de consolidación ósea',
          'Control postquirúrgico tras prótesis o artroscopia sin viajar a Barcelona',
          'Consultas en español, inglés y francés (derivación a RMN/TAC si hace falta)',
        ],
        cta: 'Consultar fractura o RX',
        waText: 'Hola, necesito valoración traumatológica, control postquirúrgico o radiografía en Centre Sanitari Villaquet',
        anchor: '#fracturas-diagnostico',
      },
    ],
    spotlight: {
      id: 'diagnostico-trauma',
      navLabel: 'Cirugía y RX',
      tag: 'Circuito quirúrgico y clínico completo',
      title: 'Cirugía mayor en Clínica Corachan y otros quirófanos + Cirugía menor y seguimiento en Calafell',
      intro:
        'Un mismo especialista te diagnostica en Calafell, te opera en quirófano hospitalario concertado cuando se trata de cirugía mayor o prótesis, realiza la cirugía menor en nuestro centro y controla toda tu recuperación.',
      cards: [
        {
          title: 'Cirugía mayor y prótesis en Clínica Corachan y otros',
          text: 'Prótesis de rodilla y cadera, artroscopias, cirugía de hombro, ligamentos y traumatología compleja en quirófanos externos de máxima garantía.',
        },
        {
          title: 'Cirugía menor directamente en nuestro centro de Calafell',
          text: 'Procedimientos ambulatorios de mano, partes blandas y pequeña cirugía traumatológica con máxima comodidad y sin desplazamientos.',
        },
        {
          title: 'Sala propia de Radiología Digital + Gimnasio de Fisioterapia',
          text: 'Rayos X Universal Vertix, infiltraciones, curas de Enfermería y rehabilitación postoperatoria coordinada en el mismo centro.',
        },
        {
          title: 'Atención multilingüe (ES / EN / FR) · SECOT y SEROD',
          text: 'El Dr. José Andrés Collantes Cosquillo atiende con fluidez en español, inglés y francés y coordina derivaciones a RMN o TAC cuando es necesario.',
        },
      ],
      chipsTitle: 'Intervenciones y patologías habituales',
      chips: [
        'Prótesis de rodilla y cadera',
        'Cirugía mayor (Corachan y otros)',
        'Cirugía menor en Calafell',
        'Artroscopia y menisco',
        'Ligamento cruzado (LCA)',
        'Manguito rotador y hombro',
        'Túnel carpiano y mano',
        'Fracturas e infiltraciones',
      ],
      ctaPrimary: 'Reservar traumatología online',
      ctaSecondary: 'Consultar cirugía por WhatsApp',
      ctaSecondaryType: 'whatsapp',
    },
    categories: [
      {
        id: 'cirugia-mayor-menor',
        index: '01',
        shortLabel: 'Cirugía y Prótesis',
        image: `${base}images/clinica/consulta-medica.webp`,
        imageAlt: 'Planificación de cirugía ortopédica, prótesis y cirugía menor en Centre Sanitari Villaquet',
        name: 'Cirugía Mayor y Prótesis (Corachan y otros) · Cirugía Menor en Calafell',
        lead: 'Cobertura quirúrgica completa con el mismo cirujano ortopédico desde el primer diagnóstico hasta el alta funcional.',
        items: [
          {
            name: 'Cirugía mayor y prótesis en quirófano externo',
            details: 'Prótesis de rodilla, prótesis de cadera, recambios y cirugía ortopédica mayor en Clínica Corachan y otros quirófanos hospitalarios concertados.',
          },
          {
            name: 'Artroscopia y cirugía reconstructiva',
            details: 'Intervenciones mínimamente invasivas de menisco, ligamento cruzado (LCA), hombro y manguito rotador en quirófano externo.',
          },
          {
            name: 'Cirugía menor en nuestro centro de Calafell',
            details: 'Procedimientos quirúrgicos menores ambulatorios (pequeñas lesiones de mano, dedos, partes blandas) con rápida recuperación en clínica.',
          },
          {
            name: 'Preoperatorio y postoperatorio en Calafell',
            details: 'Analíticas Cerba, ECG, radiografías, retirada de puntos con Enfermería y rehabilitación en nuestro gimnasio de Fisioterapia.',
          },
        ],
      },
      {
        id: 'articulaciones-extremidades',
        index: '02',
        shortLabel: 'Articulaciones',
        image: `${base}images/servicios/traumatologia/traumatologia.png`,
        imageAlt: 'Especialidad de Traumatología y Cirugía Ortopédica en Calafell',
        imageFit: 'portrait',
        name: 'Patología de Rodilla, Hombro, Cadera, Mano y Muñeca',
        lead: 'Evaluación ortopédica minuciosa orientada a recuperar la función articular con el tratamiento menos invasivo y más efectivo.',
        items: [
          { name: 'Rodilla y lesiones deportivas', details: 'Valoración de roturas de menisco, ligamento cruzado, condromalacia rotuliana y artrosis avanzada candidata a prótesis.' },
          { name: 'Hombro y manguito rotador', details: 'Diagnóstico de tendinitis calcificante, pinzamiento subacromial, luxaciones y roturas tendinosas.' },
          { name: 'Mano, muñeca y codo', details: 'Síndrome del túnel carpiano, dedo en resorte, tendinitis de De Quervain y epicondilitis.' },
          { name: 'Cadera y columna', details: 'Estudio de trocanteritis, coxartrosis, lumbalgias mecánicas y valoración protésica de cadera.' },
        ],
      },
      {
        id: 'fracturas-diagnostico',
        index: '03',
        shortLabel: 'Fracturas y RX',
        image: `${base}images/servicios/traumatologia/sala_rx_centre_sanitari_villaquet.jpeg`,
        imageAlt: 'Sala real de radiología digital en Centre Sanitari Villaquet Calafell',
        name: 'Fracturas, Radiología Digital y Control Postquirúrgico',
        lead: 'Sala de Rayos X digital en la misma clínica para valorar traumatismos, inmovilizar correctamente y vigilar prótesis o consolidaciones.',
        items: [
          { name: 'Fracturas, fisuras y esguinces', details: 'Diagnóstico clínico y radiológico rápido con pauta clara de inmovilización o indicación quirúrgica.' },
          { name: 'Inmovilizaciones y férulas', details: 'Colocación, revisión y retirada controlada según evolución radiológica en Calafell.' },
          { name: 'Control postquirúrgico cercano', details: 'Seguimiento radiológico y clínico tras cirugía mayor o prótesis sin desplazarte lejos de casa.' },
        ],
      },
      {
        id: 'infiltraciones-conservador',
        index: '04',
        shortLabel: 'Infiltraciones',
        image: `${base}images/clinica/gimnasio-fisioterapia.webp`,
        imageAlt: 'Tratamiento conservador, infiltraciones y rehabilitación traumatológica en Calafell',
        name: 'Infiltraciones Articulares y Tratamiento Conservador',
        lead: 'Procedimientos ambulatorios precisos para aliviar el dolor articular y complementar o retrasar la cirugía.',
        items: [
          { name: 'Infiltración con corticoides', details: 'Reducción eficaz de inflamación aguda en articulaciones, bursas y vainas tendinosas.' },
          { name: 'Infiltración con ácido hialurónico', details: 'Lubricación y protección del cartílago articular en fases leves y moderadas de artrosis.' },
          { name: 'Plan multidisciplinar con Fisioterapia y Podología', details: 'Integración con rehabilitación activa en gimnasio y plantillas biomecánicas a medida.' },
        ],
      },
    ],
    insurersTitle: 'Mutuas colaboradoras en Traumatología',
    insurersDesc:
      'Trabajamos con 7 mutuas colaboradoras para Traumatología y Cirugía Ortopédica, además de consulta privada y valoración quirúrgica.',
    insurersNote:
      'Traumatología está cubierta por SegurCaixa Adeslas, DKV (y red de sub-mutuas), ASISA, FIATC, MGC Mútua, MutuaCat (consultas y visitas sucesivas) y Occident (y Allianz Partners bajo autorización). No se atiende el colectivo ISFAS en ninguna mutua (disponible en modalidad privada). Las autorizaciones de cirugía mayor en quirófanos externos (Clínica Corachan y otros) se gestionan según las condiciones de cada póliza o modalidad privada.',
    processTitle: 'Cómo es tu circuito traumatológico y quirúrgico',
    processSteps: [
      { title: '1. Valoración y RX en Calafell', text: 'El Dr. Collantes explora tu lesión y realiza radiografía digital en el centro (o solicita RMN/TAC si se precisa).' },
      { title: '2. Tratamiento o cirugía adecuada', text: 'Aplicamos tratamiento conservador, infiltración o cirugía menor en Calafell, o cirugía mayor/prótesis en Clínica Corachan y otros quirófanos.' },
      { title: '3. Postoperatorio y fisioterapia aquí', text: 'Curas con Enfermería, controles de RX y rehabilitación en nuestro gimnasio clínico hasta tu recuperación completa.' },
    ],
    faqTitle: 'Preguntas frecuentes sobre Traumatología y Cirugía',
    faqs: [
      {
        q: '¿Realizáis operaciones de cirugía mayor, prótesis y cirugía menor?',
        a: 'Sí. Realizamos cirugía mayor ortopédica y prótesis (rodilla, cadera, hombro, artroscopias, fracturas y cirugía reconstructiva) en quirófanos externos concertados como Clínica Corachan y otros centros hospitalarios, mientras que la cirugía menor ambulatoria la efectuamos directamente en nuestro centro de Calafell.',
      },
      {
        q: '¿Dónde se hace el preoperatorio y el seguimiento después de operarme?',
        a: 'Todo el preoperatorio (analíticas Cerba, ECG, consultas), las revisiones postquirúrgicas, las radiografías de control, la retirada de puntos y la fisioterapia de rehabilitación se hacen cómodamente en Centre Sanitari Villaquet en Calafell.',
      },
      { q: '¿Puedo hacerme una radiografía el mismo día en la clínica?', a: 'Sí, disponemos de sala propia de radiología digital (Universal Vertix) en el centro, sujeta a indicación médica y cobertura de tu póliza o tarifa privada.' },
      { q: '¿Qué mutuas cubren Traumatología?', a: 'Adeslas, DKV (y sub-mutuas), ASISA, FIATC, MGC Mútua, MutuaCat (consultas y visitas sucesivas) y Occident. No atendemos ISFAS.' },
      { q: '¿El traumatólogo atiende en inglés o francés?', a: 'Sí, el Dr. José Andrés Collantes Cosquillo atiende con fluidez en español, inglés y francés.' },
    ],
    closingTag: 'Traumatología y Cirugía Ortopédica en Calafell',
    closingTitle: 'Desde una valoración rápida hasta cirugía mayor y prótesis con el mismo especialista',
    closingText:
      'Reserva tu cita con el Dr. José Andrés Collantes Cosquillo o consúltanos por WhatsApp sobre pruebas, cirugía o mutuas.',
    closingCtaBook: 'Reservar traumatología',
  },
  ca: {
    heroAccessLabel: '7 Mútues (sense ISFAS) i privat · Cirurgia Major (Clínica Corachan i altres) i Menor a Calafell',
    heroTitle: 'Traumatologia i Cirurgia Ortopèdica a Calafell',
    heroSubtitle:
      'Diagnòstic, infiltracions, cirurgia menor al nostre centre de Calafell i cirurgia major i pròtesis (genoll, maluc, espatlla, artroscòpia) en quiròfans externs com Clínica Corachan i altres centres hospitalaris, amb el Dr. José Andrés Collantes Cosquillo (SECOT i SEROD).',
    heroCtaPrimary: 'Reservar traumatologia',
    heroCtaWhatsapp: 'Consultar per WhatsApp',
    heroAnchorLabel: 'Cirurgia major, pròtesis i RX',
    heroAnchorHref: '#diagnostico-trauma',
    heroWhatsappText:
      'Hola, vull demanar cita o informació de Traumatologia i Cirurgia Ortopèdica amb el Dr. José Andrés Collantes a Centre Sanitari Villaquet',
    heroTrust: [
      'Cirurgia major i pròtesis en quiròfan extern (Clínica Corachan i altres)',
      'Cirurgia menor ambulatòria i sala pròpia de Raigs X a Calafell',
      'Atenció en castellà, anglès i francès · Membre SECOT i SEROD',
    ],
    heroSpecialists: heroSpecialistsCa,
    navLabel: 'Àrees de traumatologia',
    pillarsTag: 'Especialista de l’aparell locomotor i cirurgia',
    pillarsTitle: 'Del diagnòstic a Calafell fins al quiròfan i la recuperació completa',
    pillarsIntro:
      'T’acompanyem en tot el procés: radiologia digital i infiltracions a Calafell, cirurgia menor al nostre centre, cirurgia major i pròtesis a Clínica Corachan i altres quiròfans concertats, i rehabilitació al nostre gimnàs.',
    pillars: [
      {
        icon: '🏥',
        badge: 'Corachan i altres',
        badgeVariant: 'soft',
        featured: true,
        title: 'Cirurgia Major, Pròtesis i Artroscòpia',
        subLabel: 'Operem a Clínica Corachan i altres quiròfans externs',
        subNote: 'Preoperatori, revisions i rehabilitació a Calafell',
        audience:
          'Intervencions de cirurgia ortopèdica major i protèsica en entorn hospitalari de primer nivell, mantenint tot el seguiment a prop de casa.',
        highlights: [
          'Pròtesis de genoll, pròtesis de maluc i cirurgia protèsica articular',
          'Artroscòpia de genoll (menisc, lligament encreuat) i espatlla (manegot)',
          'Cirurgia de fractures, mà, canell i cirurgia reconstructiva',
          'Preoperatori, cures, control radiològic i fisioteràpia a Calafell',
        ],
        cta: 'Consultar valoració quirúrgica',
        waText: 'Hola, vull informació o valoració quirúrgica (pròtesis / cirurgia major) amb el Dr. Collantes',
        anchor: '#cirugia-mayor-menor',
      },
      {
        icon: '🦴',
        badge: 'Calafell · A clínica',
        badgeVariant: '',
        featured: false,
        title: 'Cirurgia Menor, Infiltracions i Articulacions',
        subLabel: 'Cirurgia menor ambulatòria i tractament conservador a Calafell',
        subNote: '7 mútues col·laboradores i consulta privada',
        audience:
          'Resolem procediments menors i lesions de genoll, espatlla, maluc, mà i canell sense desplaçaments innecessaris.',
        highlights: [
          'Cirurgia menor traumatològica directament al nostre centre de Calafell',
          'Infiltracions articulars i periarticulars (corticoides i àcid hialurònic)',
          'Valoració especialitzada d’artrosi, tendinitis i lesions esportives',
          'Alternatives conservadores abans d’indicar una intervenció major',
        ],
        cta: 'Demanar valoració a consulta',
        waText: 'Hola, vull demanar cita de Traumatologia (consulta, infiltracions o cirurgia menor a Calafell)',
        anchor: '#articulaciones-extremidades',
      },
      {
        icon: '🩻',
        badge: 'RX a clínica',
        badgeVariant: 'warm',
        featured: false,
        title: 'Fractures, Raigs X Digitals i Postoperatori',
        subLabel: 'Radiologia digital Universal Vertix + seguiment integral',
        subNote: 'Diagnòstic àgil i coordinació amb Fisioteràpia',
        audience:
          'Atenció ràpida de traumatismes, esquinços i fractures amb sala pròpia de Raigs X i rehabilitació al mateix edifici.',
        highlights: [
          'Radiografia digital òssia, d’extremitats i columna a Calafell',
          'Immobilitzacions, fèrules i seguiment de consolidació òssia',
          'Control postquirúrgic després de pròtesis o artroscòpia a Calafell',
          'Consultes en castellà, anglès i francès (derivació a RMN/TAC si cal)',
        ],
        cta: 'Consultar fractura o RX',
        waText: 'Hola, necessito valoració traumatològica, control postquirúrgic o radiografia a Centre Sanitari Villaquet',
        anchor: '#fracturas-diagnostico',
      },
    ],
    spotlight: {
      id: 'diagnostico-trauma',
      navLabel: 'Cirurgia i RX',
      tag: 'Circuit quirúrgic i clínic complet',
      title: 'Cirurgia major a Clínica Corachan i altres quiròfans + Cirurgia menor i seguiment a Calafell',
      intro:
        'Un mateix especialista et diagnostica a Calafell, t’opera en quiròfan hospitalari concertat per a cirurgia major o pròtesis, fa la cirurgia menor al nostre centre i controla tota la recuperació.',
      cards: [
        {
          title: 'Cirurgia major i pròtesis a Clínica Corachan i altres',
          text: 'Pròtesis de genoll i maluc, artroscòpies, cirurgia d’espatlla, lligaments i traumatologia complexa en quiròfans externs de màxima garantia.',
        },
        {
          title: 'Cirurgia menor directament al nostre centre de Calafell',
          text: 'Procediments ambulatoris de mà, parts toves i petita cirurgia traumatològica amb màxima comoditat.',
        },
        {
          title: 'Sala pròpia de Radiologia Digital + Gimnàs de Fisioteràpia',
          text: 'Raigs X Universal Vertix, infiltracions, cures d’Infermeria i rehabilitació postoperatòria al mateix centre.',
        },
        {
          title: 'Atenció multilingüe (ES / EN / FR) · SECOT i SEROD',
          text: 'El Dr. José Andrés Collantes Cosquillo atén amb fluïdesa en castellà, anglès i francès.',
        },
      ],
      chipsTitle: 'Intervencions i patologies habituals',
      chips: [
        'Pròtesis de genoll i maluc',
        'Cirurgia major (Corachan i altres)',
        'Cirurgia menor a Calafell',
        'Artroscòpia i menisc',
        'Lligament encreuat (LCA)',
        'Manegot rotador i espatlla',
        'Túnel carpià i mà',
        'Fractures i infiltracions',
      ],
      ctaPrimary: 'Reservar traumatologia online',
      ctaSecondary: 'Consultar cirurgia per WhatsApp',
      ctaSecondaryType: 'whatsapp',
    },
    categories: [
      {
        id: 'cirugia-mayor-menor',
        index: '01',
        shortLabel: 'Cirurgia i Pròtesis',
        image: `${base}images/clinica/consulta-medica.webp`,
        imageAlt: 'Planificació de cirurgia ortopèdica, pròtesis i cirurgia menor a Centre Sanitari Villaquet',
        name: 'Cirurgia Major i Pròtesis (Corachan i altres) · Cirurgia Menor a Calafell',
        lead: 'Cobertura quirúrgica completa amb el mateix cirurgià ortopèdic des del diagnòstic fins a l’alta funcional.',
        items: [
          {
            name: 'Cirurgia major i pròtesis en quiròfan extern',
            details: 'Pròtesis de genoll, pròtesis de maluc, recanvis i cirurgia ortopèdica major a Clínica Corachan i altres quiròfans hospitalaris.',
          },
          {
            name: 'Artroscòpia i cirurgia reconstructiva',
            details: 'Intervencions mínimament invasives de menisc, lligament encreuat (LCA), espatlla i manegot rotador en quiròfan extern.',
          },
          {
            name: 'Cirurgia menor al nostre centre de Calafell',
            details: 'Procediments quirúrgics menors ambulatoris (mà, dits, parts toves) amb recuperació ràpida a clínica.',
          },
          {
            name: 'Preoperatori i postoperatori a Calafell',
            details: 'Analítiques Cerba, ECG, radiografies, retirada de punts amb Infermeria i rehabilitació al gimnàs de Fisioteràpia.',
          },
        ],
      },
      {
        id: 'articulaciones-extremidades',
        index: '02',
        shortLabel: 'Articulacions',
        image: `${base}images/servicios/traumatologia/traumatologia.png`,
        imageAlt: 'Especialitat de Traumatologia i Cirurgia Ortopèdica a Calafell',
        imageFit: 'portrait',
        name: 'Patologia de Genoll, Espatlla, Maluc, Mà i Canell',
        lead: 'Avaluació ortopèdica minuciosa orientada a recuperar la funció articular amb el tractament més eficaç.',
        items: [
          { name: 'Genoll i lesions esportives', details: 'Valoració de ruptures de menisc, lligament encreuat, condromalàcia i artrosi avançada candidata a pròtesi.' },
          { name: 'Espatlla i manegot dels rotadors', details: 'Diagnòstic de tendinitis calcificant, pinçament subacromial, luxacions i ruptures tendinoses.' },
          { name: 'Mà, canell i colze', details: 'Síndrome del túnel carpià, dit en ressort, De Quervain i epicondilitis.' },
          { name: 'Maluc i columna', details: 'Estudi de trocanteritis, coxartrosi, lumbàlgies mecàniques i valoració protèsica de maluc.' },
        ],
      },
      {
        id: 'fracturas-diagnostico',
        index: '03',
        shortLabel: 'Fractures i RX',
        image: `${base}images/servicios/traumatologia/sala_rx_centre_sanitari_villaquet.jpeg`,
        imageAlt: 'Sala real de radiologia digital a Centre Sanitari Villaquet Calafell',
        name: 'Fractures, Radiologia Digital i Control Postquirúrgic',
        lead: 'Sala de Raigs X digital al mateix centre per valorar traumatismes, immobilitzar i controlar pròtesis o consolidacions.',
        items: [
          { name: 'Fractures, fissures i esquinços', details: 'Diagnòstic clínic i radiològic ràpid amb pauta d’immobilització o indicació quirúrgica.' },
          { name: 'Immobilitzacions i fèrules', details: 'Col·locació, revisió i retirada controlada segons evolució radiològica.' },
          { name: 'Control postquirúrgic proper', details: 'Seguiment radiològic i clínic després de cirurgia major o pròtesis a Calafell.' },
        ],
      },
      {
        id: 'infiltraciones-conservador',
        index: '04',
        shortLabel: 'Infiltracions',
        image: `${base}images/clinica/gimnasio-fisioterapia.webp`,
        imageAlt: 'Tractament conservador, infiltracions i rehabilitació traumatològica a Calafell',
        name: 'Infiltracions Articulars i Tractament Conservador',
        lead: 'Procediments ambulatoris precisos per alleujar el dolor articular i complementar o endarrerir la cirurgia.',
        items: [
          { name: 'Infiltració amb corticoides', details: 'Reducció eficaç d’inflamació aguda en articulacions, burses i tendons.' },
          { name: 'Infiltració amb àcid hialurònic', details: 'Lubricació i protecció del cartílag articular en artrosi lleu o moderada.' },
          { name: 'Pla multidisciplinari amb Fisioteràpia i Podologia', details: 'Integració amb rehabilitació activa al gimnàs i plantilles biomecàniques.' },
        ],
      },
    ],
    insurersTitle: 'Mútues col·laboradores en Traumatologia',
    insurersDesc:
      'Treballem amb 7 mútues col·laboradores per a Traumatologia i Cirurgia Ortopèdica, a més de consulta privada i valoració quirúrgica.',
    insurersNote:
      'Traumatologia està coberta per SegurCaixa Adeslas, DKV (i sub-mútues), ASISA, FIATC, MGC Mútua, MutuaCat (consultes i visites successives) i Occident (i Allianz Partners sota autorització). No atenem ISFAS en cap mútua (disponible en privat). Les autoritzacions de cirurgia major en quiròfans externs (Clínica Corachan i altres) es gestionen segons pòlissa o modalitat privada.',
    processTitle: 'Com és el teu circuit traumatològic i quirúrgic',
    processSteps: [
      { title: '1. Valoració i RX a Calafell', text: 'El Dr. Collantes explora la lesió i fa radiografia digital al centre (o sol·licita RMN/TAC si cal).' },
      { title: '2. Tractament o cirurgia adequada', text: 'Tractament conservador, infiltració o cirurgia menor a Calafell, o cirurgia major/pròtesis a Clínica Corachan i altres quiròfans.' },
      { title: '3. Postoperatori i fisioteràpia aquí', text: 'Cures amb Infermeria, controls de RX i rehabilitació al nostre gimnàs fins a l’alta completa.' },
    ],
    faqTitle: 'Preguntes freqüents sobre Traumatologia i Cirurgia',
    faqs: [
      {
        q: 'Feu operacions de cirurgia major, pròtesis i cirurgia menor?',
        a: 'Sí. Fem cirurgia major ortopèdica i pròtesis (genoll, maluc, espatlla, artroscòpies, fractures i cirurgia reconstructiva) en quiròfans externs concertats com Clínica Corachan i altres hospitals, mentre que la cirurgia menor ambulatòria la fem directament al nostre centre de Calafell.',
      },
      {
        q: 'On es fa el preoperatori i el seguiment després d’operar-me?',
        a: 'Tot el preoperatori (analítiques Cerba, ECG, consultes), les revisions postquirúrgiques, les radiografies de control, la retirada de punts i la fisioteràpia es fan còmodament a Centre Sanitari Villaquet a Calafell.',
      },
      { q: 'Puc fer-me una radiografia el mateix dia a la clínica?', a: 'Sí, disposem de sala pròpia de radiologia digital (Universal Vertix) al centre, subjecta a indicació mèdica i cobertura o tarifa privada.' },
      { q: 'Quines mútues cobreixen Traumatologia?', a: 'Adeslas, DKV (i sub-mútues), ASISA, FIATC, MGC Mútua, MutuaCat (consultes i successives) i Occident. No atenem ISFAS.' },
      { q: 'El traumatòleg atén en anglès o francès?', a: 'Sí, el Dr. José Andrés Collantes Cosquillo atén amb fluïdesa en castellà, anglès i francès.' },
    ],
    closingTag: 'Traumatologia i Cirurgia Ortopèdica a Calafell',
    closingTitle: 'Des d’una valoració ràpida fins a cirurgia major i pròtesis amb el mateix especialista',
    closingText:
      'Reserva cita amb el Dr. José Andrés Collantes Cosquillo o consulta’ns per WhatsApp sobre proves, cirurgia o mútues.',
    closingCtaBook: 'Reservar traumatologia',
  },
  'en-GB': {
    heroAccessLabel: '7 Insurers (excl. ISFAS) & private · Major Surgery (Clínica Corachan & partner hospitals) + Minor Surgery in Calafell',
    heroTitle: 'Orthopaedics & Orthopaedic Surgery in Calafell',
    heroSubtitle:
      'Diagnosis, joint injections, minor outpatient surgery at our Calafell clinic, and major orthopaedic surgery & joint replacements (knee, hip, shoulder, arthroscopy) in external operating theatres such as Clínica Corachan and partner hospitals with Dr. José Andrés Collantes Cosquillo (SECOT & SEROD).',
    heroCtaPrimary: 'Book orthopaedics',
    heroCtaWhatsapp: 'Enquire on WhatsApp',
    heroAnchorLabel: 'Major surgery, prostheses & X-ray',
    heroAnchorHref: '#diagnostico-trauma',
    heroWhatsappText:
      'Hello, I would like an appointment or information for Orthopaedics & Surgery with Dr. José Andrés Collantes at Centre Sanitari Villaquet',
    heroTrust: [
      'Major surgery & joint replacements at Clínica Corachan & partner theatres',
      'Minor outpatient surgery & digital X-ray room right in Calafell',
      'Consultations in Spanish, English & French · SECOT & SEROD member',
    ],
    heroSpecialists: heroSpecialistsEn,
    navLabel: 'Orthopaedics & surgery areas',
    pillarsTag: 'Musculoskeletal & surgical specialist',
    pillarsTitle: 'From diagnosis in Calafell to surgery and full rehabilitation',
    pillarsIntro:
      'Seamless end-to-end care: on-site digital X-ray, injections and minor surgery in Calafell, major surgery and joint replacements at Clínica Corachan and partner hospitals, and post-op physiotherapy in our rehab gym.',
    pillars: [
      {
        icon: '🏥',
        badge: 'Corachan & partners',
        badgeVariant: 'soft',
        featured: true,
        title: 'Major Surgery, Joint Replacements & Arthroscopy',
        subLabel: 'Operating at Clínica Corachan & partner surgical hospitals',
        subNote: 'Pre-op workup, follow-ups & rehab in Calafell',
        audience:
          'Major orthopaedic and prosthetic surgery in top hospital theatres while keeping all pre- and post-op care close to home.',
        highlights: [
          'Knee replacement, hip replacement and joint arthroplasty',
          'Knee arthroscopy (meniscus, ACL) and shoulder arthroscopy (rotator cuff)',
          'Fracture surgery, hand/wrist surgery and reconstructive procedures',
          'Pre-op tests, wound care, X-rays and physiotherapy in Calafell',
        ],
        cta: 'Request surgical assessment',
        waText: 'Hello, I would like a surgical consultation (joint replacement / major surgery) with Dr. Collantes',
        anchor: '#cirugia-mayor-menor',
      },
      {
        icon: '🦴',
        badge: 'In Calafell clinic',
        badgeVariant: '',
        featured: false,
        title: 'Minor Surgery, Injections & Joint Care',
        subLabel: 'Outpatient minor surgery & conservative care in Calafell',
        subNote: '7 partner insurers & private consultations',
        audience:
          'Effective outpatient minor procedures and tailored care for knee, shoulder, hip, hand and wrist conditions.',
        highlights: [
          'Minor orthopaedic surgery performed directly at our Calafell centre',
          'Intra-articular injections (corticosteroids & hyaluronic acid)',
          'Specialist assessment of osteoarthritis, tendinitis and sports injuries',
          'Conservative pathways before considering major surgery',
        ],
        cta: 'Book consultation',
        waText: 'Hello, I would like to book Orthopaedics (consultation, injections or minor surgery in Calafell)',
        anchor: '#articulaciones-extremidades',
      },
      {
        icon: '🩻',
        badge: 'On-site X-ray',
        badgeVariant: 'warm',
        featured: false,
        title: 'Fractures, Digital X-Ray & Post-Op Control',
        subLabel: 'Universal Vertix digital X-ray + integrated recovery',
        subNote: 'Fast diagnosis & physiotherapy coordination',
        audience:
          'Prompt fracture and trauma management with our own digital X-ray suite and post-surgical rehab in the same building.',
        highlights: [
          'Digital X-rays of limbs, joints and spine in Calafell',
          'Splints, immobilisation and bone-healing follow-up',
          'Local post-op follow-up after joint replacement or arthroscopy',
          'Consultations in Spanish, English and French (MRI/CT referrals)',
        ],
        cta: 'Enquire about X-ray / fracture',
        waText: 'Hello, I need an orthopaedic assessment, post-op review or X-ray at Centre Sanitari Villaquet',
        anchor: '#fracturas-diagnostico',
      },
    ],
    spotlight: {
      id: 'diagnostico-trauma',
      navLabel: 'Surgery & X-Ray',
      tag: 'Complete clinical & surgical pathway',
      title: 'Major surgery at Clínica Corachan & partner hospitals + Minor surgery & follow-up in Calafell',
      intro:
        'The same orthopaedic surgeon assesses you in Calafell, operates in accredited hospital theatres for major surgery or prostheses, performs minor surgery at our clinic and guides your full recovery.',
      cards: [
        {
          title: 'Major surgery & prostheses at Clínica Corachan & partners',
          text: 'Knee and hip replacements, arthroscopy, shoulder repair, ligaments and complex trauma in top hospital operating rooms.',
        },
        {
          title: 'Minor surgery directly at our Calafell centre',
          text: 'Outpatient minor hand, soft-tissue and orthopaedic procedures in clinic without unnecessary travel.',
        },
        {
          title: 'In-house Digital X-Ray + Physiotherapy Gym',
          text: 'Universal Vertix X-rays, joint injections, nursing wound care and post-op physiotherapy under one roof.',
        },
        {
          title: 'Multilingual care (ES / EN / FR) · SECOT & SEROD',
          text: 'Dr. José Andrés Collantes Cosquillo consults fluently in Spanish, English and French.',
        },
      ],
      chipsTitle: 'Common procedures & conditions',
      chips: [
        'Knee & hip replacements',
        'Major surgery (Corachan & partners)',
        'Minor surgery in Calafell',
        'Arthroscopy & meniscus',
        'ACL knee surgery',
        'Rotator cuff & shoulder',
        'Carpal tunnel & hand',
        'Fractures & injections',
      ],
      ctaPrimary: 'Book orthopaedics online',
      ctaSecondary: 'Enquire about surgery on WhatsApp',
      ctaSecondaryType: 'whatsapp',
    },
    categories: [
      {
        id: 'cirugia-mayor-menor',
        index: '01',
        shortLabel: 'Surgery & Prostheses',
        image: `${base}images/clinica/consulta-medica.webp`,
        imageAlt: 'Orthopaedic surgery, joint replacement and minor surgery planning at Centre Sanitari Villaquet',
        name: 'Major Surgery & Prostheses (Corachan & partners) · Minor Surgery in Calafell',
        lead: 'Continuous care with the same orthopaedic surgeon from initial diagnosis through surgery and full recovery.',
        items: [
          {
            name: 'Major surgery & joint replacements (external theatres)',
            details: 'Total knee and hip replacements, revisions and major orthopaedic surgery performed at Clínica Corachan and partner hospital theatres.',
          },
          {
            name: 'Arthroscopy & reconstructive surgery',
            details: 'Minimally invasive meniscus, ACL ligament, shoulder and rotator cuff surgery in partner operating rooms.',
          },
          {
            name: 'Minor surgery at our Calafell centre',
            details: 'Outpatient minor orthopaedic procedures (hand, fingers, soft tissue) performed conveniently on site.',
          },
          {
            name: 'Pre-op & post-op care in Calafell',
            details: 'Cerba pre-op bloods, ECG, X-rays, stitch removal with Nursing and recovery in our Physiotherapy gym.',
          },
        ],
      },
      {
        id: 'articulaciones-extremidades',
        index: '02',
        shortLabel: 'Joints & Limbs',
        image: `${base}images/servicios/traumatologia/traumatologia.png`,
        imageAlt: 'Orthopaedics and Traumatology in Calafell',
        imageFit: 'portrait',
        name: 'Knee, Shoulder, Hip, Hand & Wrist Pathology',
        lead: 'Thorough orthopaedic assessment focused on restoring joint function with the least invasive effective option.',
        items: [
          { name: 'Knee & sports injuries', details: 'Meniscus tears, ACL injury, patellofemoral pain and advanced osteoarthritis assessment.' },
          { name: 'Shoulder & rotator cuff', details: 'Calcific tendinitis, impingement, instability and tendon tears.' },
          { name: 'Hand, wrist & elbow', details: 'Carpal tunnel syndrome, trigger finger, De Quervain’s tenosynovitis and tennis elbow.' },
          { name: 'Hip & spine', details: 'Trochanteric bursitis, hip osteoarthritis and hip-replacement assessment.' },
        ],
      },
      {
        id: 'fracturas-diagnostico',
        index: '03',
        shortLabel: 'Fractures & X-Ray',
        image: `${base}images/servicios/traumatologia/sala_rx_centre_sanitari_villaquet.jpeg`,
        imageAlt: 'Real digital X-ray room at Centre Sanitari Villaquet in Calafell',
        name: 'Fractures, Digital X-Ray & Post-Op Control',
        lead: 'On-site digital X-ray room to diagnose trauma promptly and monitor prostheses or bone healing locally.',
        items: [
          { name: 'Fractures, hairline cracks & sprains', details: 'Rapid clinical and radiographic diagnosis with conservative or surgical plan.' },
          { name: 'Splints & immobilisation', details: 'Fitting, monitoring and safe removal guided by healing progress.' },
          { name: 'Local post-surgical follow-up', details: 'Clinical and X-ray checks in Calafell after major surgery or joint replacement.' },
        ],
      },
      {
        id: 'infiltraciones-conservador',
        index: '04',
        shortLabel: 'Injections',
        image: `${base}images/clinica/gimnasio-fisioterapia.webp`,
        imageAlt: 'Conservative care, joint injections and orthopaedic physiotherapy in Calafell',
        name: 'Joint Injections & Conservative Care',
        lead: 'Targeted outpatient procedures to calm joint inflammation and complement or postpone surgery.',
        items: [
          { name: 'Corticosteroid injections', details: 'Targeted anti-inflammatory relief for joints, bursae and tendon sheaths.' },
          { name: 'Hyaluronic acid injections', details: 'Joint lubrication and cartilage support for mild-to-moderate osteoarthritis.' },
          { name: 'Integrated Physiotherapy & Podiatry plan', details: 'Active rehab gym and bespoke biomechanical insoles under one roof.' },
        ],
      },
    ],
    insurersTitle: 'Partner insurers for Orthopaedics',
    insurersDesc:
      'We partner with 7 health insurers for Orthopaedics & Traumatology, alongside private consultations and surgical planning.',
    insurersNote:
      'Orthopaedics is covered by SegurCaixa Adeslas, DKV (and sub-insurers), ASISA, FIATC, MGC Mútua, MutuaCat (consultations and follow-ups) and Occident (plus Allianz Partners with authorisation). ISFAS is excluded (private care available). Authorisations for major surgery at external hospitals (Clínica Corachan and partners) follow your policy or private terms.',
    processTitle: 'Your orthopaedic & surgical pathway',
    processSteps: [
      { title: '1. Assessment & X-ray in Calafell', text: 'Dr. Collantes examines your joint and arranges on-site X-ray (or MRI/CT referral if required).' },
      { title: '2. Right treatment or surgery', text: 'Conservative care, injections or minor surgery in Calafell, or major surgery/prostheses at Clínica Corachan & partner hospitals.' },
      { title: '3. Local post-op & physiotherapy', text: 'Nursing wound care, X-ray follow-ups and physiotherapy in our Calafell gym until full recovery.' },
    ],
    faqTitle: 'Orthopaedics & Surgery FAQ',
    faqs: [
      {
        q: 'Do you perform major surgery, joint replacements and minor surgery?',
        a: 'Yes — major orthopaedic surgery and joint replacements (knee, hip, shoulder, arthroscopy, fractures and reconstructive surgery) are performed in external accredited operating theatres such as Clínica Corachan and partner hospitals, while minor outpatient surgery is performed directly at our Calafell clinic.',
      },
      {
        q: 'Where are pre-op checks and post-op follow-ups done?',
        a: 'All pre-op tests (Cerba bloods, ECG), post-surgical reviews, follow-up X-rays, stitch removal and physiotherapy rehabilitation take place right here at Centre Sanitari Villaquet in Calafell.',
      },
      { q: 'Can I have an X-ray on the same day?', a: 'Yes, our clinic has its own digital X-ray suite (Universal Vertix), subject to medical indication and policy coverage or private fee.' },
      { q: 'Which insurers cover Orthopaedics?', a: 'Adeslas, DKV (and sub-insurers), ASISA, FIATC, MGC, MutuaCat (consultations and follow-ups) and Occident. ISFAS is excluded.' },
      { q: 'Does the orthopaedic surgeon speak English or French?', a: 'Yes — Dr. José Andrés Collantes Cosquillo consults fluently in Spanish, English and French.' },
    ],
    closingTag: 'Orthopaedics & Surgery in Calafell',
    closingTitle: 'From prompt assessment to major surgery & prostheses with the same specialist',
    closingText:
      'Book an appointment with Dr. José Andrés Collantes Cosquillo or message us on WhatsApp.',
    closingCtaBook: 'Book orthopaedics',
  },
};
