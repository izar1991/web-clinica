import { profesionales } from '../data/especialidades';

const services = {
  'medicina-general': {
    es: ['Medicina General', 'Atención primaria, urgencias y seguimiento integral para toda la familia.'],
    'en-GB': ['General medicine', 'Primary care, urgent attention and comprehensive follow-up for the whole family.'],
    'de-DE': ['Allgemeinmedizin', 'Hausärztliche Versorgung, dringende Anliegen und umfassende Betreuung für die ganze Familie.'],
    'fr-FR': ['Médecine générale', 'Soins primaires, consultations urgentes et suivi global pour toute la famille.'],
    'zh-CN': ['全科医疗', '为全家提供初级医疗、紧急护理和全面的健康随访。'],
    ar: ['الطب العام', 'رعاية أولية واستشارات عاجلة ومتابعة شاملة لجميع أفراد الأسرة.'],
  },
  'ginecologia-obstetricia': {
    es: ['Ginecología y Obstetricia', 'Salud femenina integral con diagnóstico preciso y atención personalizada.'],
    'en-GB': ['Gynaecology and obstetrics', 'Comprehensive women’s health with precise diagnosis and personalised care.'],
    'de-DE': ['Gynäkologie und Geburtshilfe', 'Ganzheitliche Frauengesundheit mit präziser Diagnostik und persönlicher Betreuung.'],
    'fr-FR': ['Gynécologie et obstétrique', 'Santé féminine globale avec diagnostic précis et accompagnement personnalisé.'],
    'zh-CN': ['妇科与产科', '提供精准诊断和个性化服务的女性全生命周期健康护理。'],
    ar: ['أمراض النساء والتوليد', 'رعاية شاملة لصحة المرأة مع تشخيص دقيق وعناية شخصية.'],
  },
  dermatologia: {
    es: ['Dermatología', 'Diagnóstico y tratamiento de la piel, el cabello y las uñas.'],
    'en-GB': ['Dermatology', 'Diagnosis and treatment of skin, hair and nail conditions.'],
    'de-DE': ['Dermatologie', 'Diagnose und Behandlung von Erkrankungen der Haut, Haare und Nägel.'],
    'fr-FR': ['Dermatologie', 'Diagnostic et traitement des affections de la peau, des cheveux et des ongles.'],
    'zh-CN': ['皮肤科', '皮肤、毛发和指甲疾病的诊断与治疗。'],
    ar: ['الأمراض الجلدية', 'تشخيص وعلاج أمراض الجلد والشعر والأظافر.'],
  },
  traumatologia: {
    es: ['Traumatología', 'Valoración y atención especializada de lesiones y problemas del aparato locomotor.'],
    'en-GB': ['Traumatology', 'Specialist assessment and care for injuries and musculoskeletal conditions.'],
    'de-DE': ['Traumatologie', 'Spezialisierte Untersuchung und Behandlung von Verletzungen und Erkrankungen des Bewegungsapparats.'],
    'fr-FR': ['Traumatologie', 'Évaluation et prise en charge spécialisées des blessures et des troubles musculosquelettiques.'],
    'zh-CN': ['创伤骨科', '为运动系统损伤和疾病提供专业评估与治疗。'],
    ar: ['طب العظام والرضوض', 'تقييم ورعاية متخصصة لإصابات واضطرابات الجهاز العضلي الهيكلي.'],
  },
  'aparato-digestivo': {
    es: ['Aparato Digestivo', 'Especialidad en gastroenterología, endoscopia avanzada y ecografía digestiva.'],
    'en-GB': ['Digestive system', 'Specialised gastroenterology, advanced endoscopy and digestive ultrasound.'],
    'de-DE': ['Verdauungssystem', 'Spezialisierte Gastroenterologie, fortgeschrittene Endoskopie und Verdauungsultraschall.'],
    'fr-FR': ['Appareil digestif', 'Gastroentérologie spécialisée, endoscopie avancée et échographie digestive.'],
    'zh-CN': ['消化系统', '专业胃肠科、先进内镜检查和消化系统超声检查。'],
    ar: ['الجهاز الهضمي', 'تخصص في أمراض الجهاز الهضمي، المناظير المتقدمة والموجات فوق الصوتية الهضمية.'],
  },
  psicologia: {
    es: ['Psicología', 'Acompañamiento profesional para tu salud mental y emocional.'],
    'en-GB': ['Psychology', 'Professional support for your mental and emotional wellbeing.'],
    'de-DE': ['Psychologie', 'Professionelle Begleitung für Ihre psychische und emotionale Gesundheit.'],
    'fr-FR': ['Psychologie', 'Accompagnement professionnel pour votre santé mentale et émotionnelle.'],
    'zh-CN': ['心理咨询', '为心理和情绪健康提供专业支持。'],
    ar: ['علم النفس', 'دعم مهني لصحتك النفسية والعاطفية.'],
  },
  fisioterapia: {
    es: ['Fisioterapia', 'Recuperación funcional, fisioterapia neurológica (neurorrehabilitación), visitas a domicilio y deporte.'],
    'en-GB': ['Physiotherapy', 'Functional recovery, neurological physiotherapy (neurorehabilitation), home visits and sports rehab.'],
    'de-DE': ['Physiotherapie', 'Funktionelle Rehabilitation, neurologische Physiotherapie (Neurorehabilitation), Hausbesuche und Sport.'],
    'fr-FR': ['Kinésithérapie', 'Rééducation fonctionnelle, kinésithérapie neurologique (neurorééducation), visites à domicile et sport.'],
    'zh-CN': ['物理治疗', '功能康复、神经物理治疗（神经康复）、上门理疗及运动损伤康复。'],
    ar: ['العلاج الطبيعي', 'إعادة التأهيل الوظيفي، العلاج الطبيعي العصبي (إعادة التأهيل العصبي)، الزيارات المنزلية والرياضة.'],
  },
  podologia: {
    es: ['Podología', 'Cuidado experto del pie para mejorar la movilidad y el confort.'],
    'en-GB': ['Podiatry', 'Expert foot care to improve mobility and comfort.'],
    'de-DE': ['Podologie', 'Kompetente Fußversorgung für bessere Beweglichkeit und mehr Komfort.'],
    'fr-FR': ['Podologie', 'Soins spécialisés des pieds pour améliorer la mobilité et le confort.'],
    'zh-CN': ['足病科', '专业足部护理，改善行动能力和舒适度。'],
    ar: ['طب القدم', 'رعاية متخصصة للقدم لتحسين الحركة والراحة.'],
  },
  enfermeria: {
    es: ['Enfermería', 'Extracciones, controles y seguimiento clínico cercano.'],
    'en-GB': ['Nursing', 'Sample collection, clinical checks and close follow-up.'],
    'de-DE': ['Krankenpflege', 'Blutentnahmen, Kontrollen und persönliche klinische Betreuung.'],
    'fr-FR': ['Soins infirmiers', 'Prélèvements, contrôles et suivi clinique de proximité.'],
    'zh-CN': ['护理', '提供采样、临床检查和持续护理。'],
    ar: ['التمريض', 'سحب العينات والفحوصات والمتابعة السريرية القريبة.'],
  },
  estetica: {
    es: ['Tratamientos estéticos y dermoestética', 'Técnicas médicas, tratamientos faciales Zemits y Dermapen, neuromoduladores, inyectables, PRP estético, maderoterapia y depilación láser.'],
    'en-GB': ['Aesthetic treatments & aesthetic nursing', 'Medical techniques, HydraFacial & Zemits radiofrequency, Dermapen, neuromodulators, injectables, aesthetic PRP, body therapy and laser.'],
    'de-DE': ['Ästhetische Behandlungen & Dermoästhetik', 'Medizinische Verfahren, Gesichtsbehandlungen (HydraFacial, Zemits RF, Dermapen), Neuromodulatoren, Injektionen, ästhetisches PRP und Laser.'],
    'fr-FR': ['Traitements esthétiques et dermo-esthétique', 'Techniques médicales, soins visage (HydraFacial, radiofréquence Zemits, Dermapen), neuromodulateurs, injectables, PRP esthétique et laser.'],
    'zh-CN': ['美学护理与皮肤管理', '临床美学技术、HydraFacial、Zemits 射频、微针、肉毒素神经调节、玻尿酸与生物刺激、美学 PRP 及激光脱毛。'],
    ar: ['العلاجات التجميلية والتمريض التجميلي', 'تقنيات طبية وعلاجات تجميلية: البوتوكس، علاجات الوجه المتقدمة (هيدرافيشال، راديوفريكونسي Zemits، ديرمابن)، الحقن التجميلية، البلازما PRP والليزر.'],
  },
  nutricion: {
    es: ['Nutrición y obesidad', 'Nutrición deportiva, pérdida de peso con bioimpedancia Tanita y seguimiento médico-nutricional.'],
    'en-GB': ['Nutrition & weight management', 'Sports nutrition, Tanita body-composition analysis, clinical nutrition and medical follow-up.'],
    'de-DE': ['Ernährung & Adipositas', 'Sporternährung, Tanita-Körperanalyse, klinische Ernährung und ärztliche Begleitung.'],
    'fr-FR': ['Nutrition et obésité', 'Nutrition sportive, analyse corporelle Tanita, nutrition clinique et suivi médico-nutritionnel.'],
    'zh-CN': ['营养与体重管理', '运动营养、Tanita 体成分分析、临床营养及医疗随访。'],
    ar: ['التغذية وعلاج السمنة', 'التغذية الرياضية وتحليل تكوين الجسم Tanita والمتابعة الطبية الغذائية.'],
  },
  'diagnostico-por-imagen': {
    es: ['Diagnóstico por imagen', 'Tecnología avanzada para un diagnóstico preciso, ágil y seguro.'],
    'en-GB': ['Diagnostic imaging', 'Advanced technology for accurate, efficient and safe diagnosis.'],
    'de-DE': ['Bildgebende Diagnostik', 'Moderne Technologie für eine präzise, schnelle und sichere Diagnostik.'],
    'fr-FR': ['Imagerie médicale', 'Technologie avancée pour un diagnostic précis, rapide et sûr.'],
    'zh-CN': ['影像诊断', '采用先进技术，实现精准、高效和安全的诊断。'],
    ar: ['التصوير التشخيصي', 'تقنيات متقدمة لتشخيص دقيق وسريع وآمن.'],
  },
};

const ui = {
  es: { localeName: 'Español', home: 'Inicio', services: 'Servicios', team: 'Equipo profesional', book: 'Reservar cita', viewAll: 'Ver todas las especialidades', viewDetails: 'Ver detalle completo', appointment: 'Solicita una consulta con nosotros', appointmentText: 'Rellena el formulario y contactaremos contigo para confirmar tu visita.', teamTitle: 'Especialistas que acompañan cada etapa de tu salud', specialty: 'Especialidad', professionalsOf: 'Profesionales de', brandDescription: 'Centre Sanitari Villaquet — Un centro médico de excelencia y proximidad en Calafell.', club: 'Club CSV', clubTitle: 'Una forma más fácil de cuidar tu salud', contact: 'Contacto', call: 'Llamar al centro', next: 'Próximamente nuevas colaboraciones' },
  ca: { localeName: 'Català', home: 'Inici', services: 'Serveis', team: 'Equip professional', book: 'Reservar visita', viewAll: 'Veure totes les especialitats', viewDetails: 'Veure el detall complet', appointment: 'Sol·licita una consulta amb nosaltres', appointmentText: 'Omple el formulari i contactarem amb tu per confirmar la teva visita.', teamTitle: 'Especialistes que t’acompanyen en cada etapa de la teva salut', specialty: 'Especialitat', professionalsOf: 'Professionals de', brandDescription: 'Centre Sanitari Villaquet — Un centre mèdic d’excel·lència i proximitat a Calafell.', club: 'Club CSV', clubTitle: 'Una manera més fàcil de cuidar la teva salut', contact: 'Contacte', call: 'Trucar al centre', next: 'Properament, noves col·laboracions' },
  'en-GB': { localeName: 'English', home: 'Home', services: 'Services', team: 'Professional team', book: 'Book an appointment', viewAll: 'View all specialties', viewDetails: 'View details', appointment: 'Request a consultation with us', appointmentText: 'Complete the form and we will contact you to confirm your visit.', teamTitle: 'Specialists supporting every stage of your health', specialty: 'Specialty', professionalsOf: 'Professionals in', brandDescription: 'Centre Sanitari Villaquet — A centre of excellence and personal care in Calafell.', club: 'CSV Club', clubTitle: 'A simpler way to care for your health', contact: 'Contact', call: 'Call the centre', next: 'New partnerships coming soon' },
  'de-DE': { localeName: 'Deutsch', home: 'Startseite', services: 'Leistungen', team: 'Professionelles Team', book: 'Termin buchen', viewAll: 'Alle Fachbereiche ansehen', viewDetails: 'Details ansehen', appointment: 'Vereinbaren Sie eine Sprechstunde', appointmentText: 'Füllen Sie das Formular aus. Wir kontaktieren Sie zur Bestätigung Ihres Termins.', teamTitle: 'Spezialisten für jede Phase Ihrer Gesundheit', specialty: 'Fachbereich', professionalsOf: 'Fachkräfte für', brandDescription: 'Centre Sanitari Villaquet — Ein medizinisches Zentrum für exzellente und persönliche Betreuung in Calafell.', club: 'CSV Club', clubTitle: 'Gesundheit einfacher gestalten', contact: 'Kontakt', call: 'Zentrum anrufen', next: 'Neue Kooperationen folgen in Kürze' },
  'fr-FR': { localeName: 'Français', home: 'Accueil', services: 'Services', team: 'Équipe professionnelle', book: 'Prendre rendez-vous', viewAll: 'Voir toutes les spécialités', viewDetails: 'Voir les détails', appointment: 'Demandez une consultation', appointmentText: 'Remplissez le formulaire et nous vous contacterons pour confirmer votre rendez-vous.', teamTitle: 'Des spécialistes à vos côtés à chaque étape de votre santé', specialty: 'Spécialité', professionalsOf: 'Professionnels en', brandDescription: 'Centre Sanitari Villaquet — Un centre médical d’excellence et de proximité à Calafell.', club: 'Club CSV', clubTitle: 'Une façon plus simple de prendre soin de votre santé', contact: 'Contact', call: 'Appeler le centre', next: 'De nouvelles collaborations prochainement' },
  'zh-CN': { localeName: '简体中文', home: '首页', services: '服务', team: '专业团队', book: '预约就诊', viewAll: '查看全部专科', viewDetails: '查看详情', appointment: '向我们申请咨询', appointmentText: '填写表格后，我们会联系您确认就诊安排。', teamTitle: '陪伴您每个健康阶段的专业团队', specialty: '专科', professionalsOf: '专科团队：', brandDescription: 'Centre Sanitari Villaquet — 位于加拉费尔的卓越且贴心的医疗中心。', club: 'CSV 会员计划', clubTitle: '更轻松地守护您的健康', contact: '联系我们', call: '致电中心', next: '即将推出新的合作服务' },
  ar: { localeName: 'العربية (الفصحى)', home: 'الرئيسية', services: 'الخدمات', team: 'الفريق الطبي', book: 'حجز موعد', viewAll: 'عرض جميع التخصصات', viewDetails: 'عرض التفاصيل', appointment: 'اطلب استشارة معنا', appointmentText: 'املأ النموذج وسنتواصل معك لتأكيد موعدك.', teamTitle: 'أخصائيون يرافقونك في كل مرحلة من مراحل صحتك', specialty: 'التخصص', professionalsOf: 'متخصصو', brandDescription: 'Centre Sanitari Villaquet — مركز طبي للتميز والرعاية القريبة في كالافيل.', club: 'نادي CSV', clubTitle: 'طريقة أسهل للعناية بصحتك', contact: 'اتصل بنا', call: 'اتصل بالمركز', next: 'شراكات جديدة قريباً' },
};

const seoByLocale = {
  es: {
    homeTitle: 'Centro médico en Calafell | Centre Sanitari Villaquet',
    homeDescription: 'Centro médico en Calafell con medicina general, ginecología, dermatología, psicología, fisioterapia, podología y diagnóstico por imagen.',
    serviceSuffix: 'en Calafell',
  },
  ca: {
    homeTitle: 'Centre mèdic a Calafell | Centre Sanitari Villaquet',
    homeDescription: 'Centre mèdic a Calafell amb medicina general, ginecologia, dermatologia, psicologia, fisioteràpia, podologia i diagnòstic per la imatge.',
    serviceSuffix: 'a Calafell',
  },
  'en-GB': {
    homeTitle: 'Medical centre in Calafell | Centre Sanitari Villaquet',
    homeDescription: 'Medical centre in Calafell offering general medicine, gynaecology, dermatology, psychology, physiotherapy, podiatry and diagnostic imaging.',
    serviceSuffix: 'in Calafell',
  },
  'de-DE': {
    homeTitle: 'Medizinisches Zentrum in Calafell | Centre Sanitari Villaquet',
    homeDescription: 'Medizinisches Zentrum in Calafell für Allgemeinmedizin, Gynäkologie, Dermatologie, Psychologie, Physiotherapie, Podologie und bildgebende Diagnostik.',
    serviceSuffix: 'in Calafell',
  },
  'fr-FR': {
    homeTitle: 'Centre médical à Calafell | Centre Sanitari Villaquet',
    homeDescription: 'Centre médical à Calafell proposant médecine générale, gynécologie, dermatologie, psychologie, kinésithérapie, podologie et imagerie médicale.',
    serviceSuffix: 'à Calafell',
  },
  'zh-CN': {
    homeTitle: '加拉费尔医疗中心 | Centre Sanitari Villaquet',
    homeDescription: '位于加拉费尔的医疗中心，提供全科医疗、妇科、皮肤科、心理咨询、物理治疗、足病科和影像诊断服务。',
    serviceSuffix: '在加拉费尔',
  },
  ar: {
    homeTitle: 'مركز طبي في كالافيل | Centre Sanitari Villaquet',
    homeDescription: 'مركز طبي في كالافيل يقدم الطب العام وأمراض النساء والأمراض الجلدية وعلم النفس والعلاج الطبيعي وطب القدم والتصوير التشخيصي.',
    serviceSuffix: 'في كالافيل',
  },
};

const serviceSlugs = Object.keys(services);

const professionalDetails = {
  es: {},
  ca: {
    'jaime-paredes': { role: 'Director mèdic · Medicina general · Urgències', bio: "Més de 25 anys d'experiència en urgències i medicina general. Especialista en atenció primària, diagnòstic clínic i coordinació de tractaments complexos." },
    'esteban-pedro-mussin': { role: 'Ginecologia i obstetrícia', bio: "Més de 20 anys d'experiència internacional en ginecologia i obstetrícia, amb especial interès en cirurgia ginecològica i atenció integral de la salut femenina." },

    'alvaro-gomez-tomas': { role: 'Dermatologia', bio: 'Especialista en dermatologia integral i pediàtrica, diagnòstic de patologies cutànies, prevenció i tractaments estètics i terapèutics.' },
    'jose-andres-collantes-cosquillo': { role: 'Traumatologia', bio: 'Metge cirurgià amb el títol homologat a Espanya i resident de Cirurgia Ortopèdica i Traumatologia a l’Hospital Universitari Joan XXIII de Tarragona. Té formació en fractures, patologia de genoll, espatlla, mà, canell i maluc, i és membre de la SECOT i la SEROD.' },
    'jordi-asensio-porti': { role: 'Gastroenterologia · Aparell digestiu', bio: 'Graduat en Medicina per la Universitat Autònoma de Barcelona i especialitzat en Aparell Digestiu (Gastroenterologia i Hepatologia) mitjançant MIR al prestigiós Hospital de la Santa Creu i Sant Pau de Barcelona, el Dr. Jordi Asensio Porti ofereix una atenció mèdica de primer nivell basada en una formació rigorosa i una àmplia experiència clínica. Compta amb la titulació en ecografia digestiva avançada reconeguda per l’Associació Espanyola d’Ecografia Digestiva, i s’ha format pràcticament a l’Hospital Universitari 12 d’Octubre de Madrid, on també es va especialitzar en elastografia hepàtica / fibroscan. A més, complementa la seva alta qualificació amb un màster universitari en Patologia Digestiva per la Universitat Oberta de Catalunya. Actualment, el Dr. Asensio consolida la seva activitat de consultori privat i endoscòpia digestiva al Centre Sanitari Villaquet de Calafell, aportant una assistència mèdica de màxima especialització, proximitat i confiança als pacients de tot el Baix Penedès. Aquesta activitat privada la combina amb la seva tasca en un hospital universitari de l’àrea de Barcelona, on forma part de la unitat de malaltia inflamatòria intestinal (colitis ulcerosa i malaltia de Crohn), assisteix a la planta d’hospitalització d’aguts de Patologia Digestiva i exerceix a la Unitat d’Endoscòpia Digestiva, a més de participar activament en la formació de residents i futurs digestòlegs. La seva sòlida trajectòria hospitalària, sumada a la seva dedicació personalitzada a Calafell, li permet oferir als seus pacients un diagnòstic precís i un tractament avançat per garantir el seu benestar i salut digestiva.' },
    'maria-cecilia-cristaldi': { role: 'Psicologia', bio: 'Psicòloga amb experiència en teràpia individual, acompanyament emocional i abordatge del trauma per a adolescents i adults.' },
    'klay-escobar': { role: 'Psicologia', bio: 'Especialitzada en psicologia infantil, teràpia breu i acompanyament de processos emocionals i familiars, amb més de 25 anys d’experiència.' },
    'luciano-herlein': { role: 'Fisioteràpia i rehabilitació', bio: 'Fisioterapeuta especialitzat en traumatologia, rehabilitació funcional i esport, amb tècniques avançades per recuperar i prevenir lesions.' },
    'laura-fisioterapia': { role: 'Fisioteràpia neurològica · Visites a domicili', bio: 'Fisioterapeuta especialitzada en fisioteràpia neurològica (neurorrehabilitació) i visites de fisioteràpia a domicili per recuperar mobilitat, equilibri i autonomia.' },
    'didac-melero': { role: 'Podologia', bio: 'Especialista en podologia, imatge diagnòstica, medicina nuclear i cirurgia de l’avantpeu, amb formació a les universitats de Barcelona i Manresa.' },
    'meritxell-paredes': { role: 'Medicina general', bio: 'Doctora amb experiència en atenció primària i medicina general, amb una visió integral basada en la seguretat, la confiança i l’atenció personalitzada.' },
    'calipso-del-pino': { role: 'Infermeria', bio: 'Infermera amb experiència en extraccions, consultes, urgències, control de tractaments i suport en procediments diagnòstics.' },
    'iliane-casanova-ramos': { role: 'Infermeria dermoestètica', bio: 'Infermera especialitzada en dermoestètica amb màster en estètica. Realitza valoració facial amb làmpada de Wood, Hidrafacial, radiofreqüència Zemits, Dermapen i peelings amb enfocament segur i natural.' },
    'carolina-labrador': { role: 'Medicina general · Diagnòstic per la imatge · Nutrició i obesitat', bio: 'Metgessa cirurgiana amb formació integral en medicina familiar i diagnòstic ecogràfic. Disposa de Diplomat en Ecografia Integral i Ecofast, Curs d’Ecografia Pulmonar i Teràpia Neural.' },
    'eric-raventos': { role: 'Nutrició i obesitat', bio: 'Dietista-Nutricionista graduat en Nutrició Humana i Dietètica (URV) i Tècnic Superior en Animació Socioesportiva (TSEAS). Especialitzat en nutrició esportiva, bioimpedància Tanita i educació nutricional.' },
    'cristina-perez': { role: 'Ginecologia i fertilitat · NatuVitro', bio: 'Ginecòloga experta en fertilitat i Directora Mèdica de NatuVitro. Ofereix consulta i seguiment presencial de reproducció assistida a Calafell.' },
  },
  'en-GB': {
    'jaime-paredes': { role: 'Medical director · General medicine · Urgent care', bio: 'More than 25 years of experience in urgent care and general medicine, specialising in primary care, clinical diagnosis and complex treatment coordination.' },
    'esteban-pedro-mussin': { role: 'Gynaecology and obstetrics', bio: 'More than 20 years of international experience in gynaecology and obstetrics, with a special interest in gynaecological surgery and comprehensive women’s health.' },

    'alvaro-gomez-tomas': { role: 'Dermatology', bio: 'Specialist in adult and paediatric dermatology, skin condition diagnosis, prevention and aesthetic and therapeutic treatment.' },
    'jose-andres-collantes-cosquillo': { role: 'Traumatology & Orthopaedic Surgery', bio: 'Surgeon specialising in Orthopaedic Surgery and Traumatology, fractures and knee, shoulder, hand, wrist and hip surgery. Member of SECOT and SEROD. Speaks Spanish, English and French.' },
    'jordi-asensio-porti': { role: 'Gastroenterology · Digestive system', bio: 'Graduated in Medicine from the Autonomous University of Barcelona and specialised in Digestive System (Gastroenterology and Hepatology) through MIR at the prestigious Hospital de la Santa Creu i Sant Pau in Barcelona, Dr. Jordi Asensio Porti offers first-class medical care grounded in rigorous training and extensive clinical experience. He holds a qualification in advanced digestive ultrasound recognised by the Spanish Association of Digestive Ultrasound and trained practically at the Hospital Universitario 12 de Octubre in Madrid, where he also specialised in hepatic elastography / fibroscan. He also complements his high-level qualifications with a university master’s degree in Digestive Pathology from the Universitat Oberta de Catalunya. Today, Dr. Asensio develops his private consultation and digestive endoscopy activity at Centre Sanitari Villaquet in Calafell, bringing highly specialised, close and trustworthy medical care to patients throughout the Baix Penedès region. He combines this private activity with his work in a university hospital in the Barcelona area, where he is part of the inflammatory bowel disease unit (ulcerative colitis and Crohn’s disease), assists in the acute digestive pathology inpatient ward and works in the Digestive Endoscopy Unit, while also actively training residents and future gastroenterologists. His solid hospital background, together with his personalised dedication in Calafell, allows him to offer precise diagnosis and advanced treatment to ensure the wellbeing and digestive health of his patients.' },
    'maria-cecilia-cristaldi': { role: 'Psychology', bio: 'Psychologist experienced in individual therapy, emotional support and trauma care for adolescents and adults.' },
    'klay-escobar': { role: 'Psychology', bio: 'Specialist in child psychology, brief therapy and support through emotional and family processes, with more than 25 years of experience.' },
    'luciano-herlein': { role: 'Physiotherapy and rehabilitation', bio: 'Physiotherapist specialising in trauma care, functional rehabilitation and sport, using advanced techniques for recovery and injury prevention.' },
    'laura-fisioterapia': { role: 'Neurological physiotherapy · Home visits', bio: 'Physiotherapist specialising in neurological physiotherapy (neurorehabilitation) and home-visit sessions, supporting mobility, balance and independence in clinic and at home.' },
    'didac-melero': { role: 'Podiatry', bio: 'Podiatry specialist with training in diagnostic imaging, nuclear medicine and forefoot surgery at the universities of Barcelona and Manresa.' },
    'meritxell-paredes': { role: 'General medicine', bio: 'Doctor with primary care and general medicine experience, offering a whole-person approach based on safety, trust, precision and personalised care.' },
    'calipso-del-pino': { role: 'Nursing', bio: 'Nurse experienced in sample collection, consultations, urgent care, treatment monitoring and support during diagnostic procedures.' },
    'iliane-casanova-ramos': { role: 'Aesthetic nursing', bio: 'Aesthetic nurse holding a master’s degree in aesthetics, specialising in Wood’s lamp skin analysis, HydraFacial, Zemits radiofrequency, Dermapen, chemical peels and personalised skincare.' },
    'carolina-labrador': { role: 'General medicine · Diagnostic imaging · Nutrition', bio: 'Medical doctor trained in family medicine, diagnostic ultrasound (Comprehensive & E-FAST Ultrasound Diploma, Lung Ultrasound) and Neural Therapy. Provides primary care, ultrasound scans and preventive follow-up.' },
    'eric-raventos': { role: 'Nutrition & weight management', bio: 'Registered Dietitian-Nutritionist (URV) and sports specialist (TSEAS), focusing on sports nutrition, Tanita body-composition analysis, clinical nutrition and sustainable weight management.' },
    'cristina-perez': { role: 'Gynaecology & fertility · NatuVitro', bio: 'Gynaecologist specialising in fertility and Medical Director of NatuVitro, providing in-person assisted reproduction consultations and follow-up in Calafell.' },
  },
  'de-DE': {
    'jaime-paredes': { role: 'Medizinischer Direktor · Allgemeinmedizin · Notfallversorgung', bio: 'Mehr als 25 Jahre Erfahrung in Notfallversorgung und Allgemeinmedizin, mit Schwerpunkt auf Primärversorgung, klinischer Diagnostik und der Koordination komplexer Behandlungen.' },
    'esteban-pedro-mussin': { role: 'Gynäkologie und Geburtshilfe', bio: 'Mehr als 20 Jahre internationale Erfahrung in Gynäkologie und Geburtshilfe, mit besonderem Interesse an gynäkologischer Chirurgie und ganzheitlicher Frauengesundheit.' },
    'alvaro-gomez-tomas': { role: 'Dermatologie', bio: 'Spezialist für allgemeine und pädiatrische Dermatologie, die Diagnose von Hauterkrankungen sowie Prävention und ästhetische und therapeutische Behandlungen.' },
    'jose-andres-collantes-cosquillo': { role: 'Traumatologie & Orthopädische Chirurgie', bio: 'Facharzt für Orthopädische Chirurgie und Traumatologie, spezialisiert auf Frakturen sowie Knie-, Schulter-, Hand-, Handgelenks- und Hüftchirurgie. Mitglied von SECOT und SEROD. Spricht Spanisch, Englisch und Französisch.' },
    'jordi-asensio-porti': { role: 'Gastroenterologie · Verdauungssystem', bio: 'Spezialist für Gastroenterologie, Hepatologie, fortgeschrittene Verdauungsendoskopie, Verdauungsultraschall und Leberelastographie (Fibroscan).' },
    'maria-cecilia-cristaldi': { role: 'Psychologie', bio: 'Psychologin mit Erfahrung in Einzeltherapie, emotionaler Begleitung und Traumatherapie für Jugendliche und Erwachsene.' },
    'klay-escobar': { role: 'Psychologie', bio: 'Spezialistin für Kinderpsychologie, Kurzzeittherapie und die Begleitung emotionaler und familiärer Prozesse mit mehr als 25 Jahren Berufserfahrung.' },
    'luciano-herlein': { role: 'Physiotherapie und Rehabilitation', bio: 'Physiotherapeut mit Schwerpunkt auf Traumatologie, funktioneller Rehabilitation und Sport sowie modernen Methoden zur Genesung und Verletzungsprävention.' },
    'laura-fisioterapia': { role: 'Neurologische Physiotherapie · Hausbesuche', bio: 'Physiotherapeutin mit Schwerpunkt auf neurologischer Physiotherapie (Neurorehabilitation) und Hausbesuchen zur Förderung von Beweglichkeit, Gleichgewicht und Selbstständigkeit.' },
    'didac-melero': { role: 'Podologie', bio: 'Podologe mit Ausbildung in bildgebender Diagnostik, Nuklearmedizin und Vorfußchirurgie an den Universitäten Barcelona und Manresa.' },
    'meritxell-paredes': { role: 'Allgemeinmedizin', bio: 'Ärztin mit Erfahrung in der Primärversorgung und Allgemeinmedizin mit einem ganzheitlichen Ansatz für Sicherheit, Vertrauen und individuelle Betreuung.' },
    'calipso-del-pino': { role: 'Krankenpflege', bio: 'Pflegefachkraft mit Erfahrung in Blutentnahmen, Sprechstunden, Notfallversorgung, Behandlungskontrollen und diagnostischer Assistenz.' },
    'iliane-casanova-ramos': { role: 'Ästhetische Pflege', bio: 'Pflegefachkraft für Dermoästhetik mit Masterabschluss in Ästhetik: Hautanalyse mit Wood-Lampe, HydraFacial, Zemits-Radiofrequenz, Dermapen und Peelings.' },
    'carolina-labrador': { role: 'Allgemeinmedizin · Bildgebende Diagnostik · Ernährung', bio: 'Ärztin mit umfassender Ausbildung in Familienmedizin, Ultraschalldiagnostik (Diplom für umfassende Sonographie, Ecofast und Lungensonographie) und Neuraltherapie.' },
    'eric-raventos': { role: 'Ernährung & Adipositas', bio: 'Ernährungswissenschaftler (URV) und Sportfachkraft (TSEAS) mit Fokus auf Sporternährung, Tanita-Körperanalyse und klinische Ernährungsberatung.' },
    'cristina-perez': { role: 'Gynäkologie & Kinderwunsch · NatuVitro', bio: 'Gynäkologin mit Spezialisierung auf Kinderwunschmedizin und Ärztliche Leiterin von NatuVitro mit Sprechstunden vor Ort in Calafell.' },
  },
  'fr-FR': {
    'jaime-paredes': { role: 'Directeur médical · Médecine générale · Urgences', bio: 'Plus de 25 ans d’expérience en urgences et médecine générale, avec une expertise en soins primaires, diagnostic clinique et coordination des traitements complexes.' },
    'esteban-pedro-mussin': { role: 'Gynécologie et obstétrique', bio: 'Plus de 20 ans d’expérience internationale en gynécologie et obstétrique, avec un intérêt particulier pour la chirurgie gynécologique et la santé globale des femmes.' },

    'alvaro-gomez-tomas': { role: 'Dermatologie', bio: 'Spécialiste en dermatologie adulte et pédiatrique, diagnostic des maladies cutanées, prévention et traitements esthétiques et thérapeutiques.' },
    'jose-andres-collantes-cosquillo': { role: 'Traumatologie et chirurgie orthopédique', bio: 'Médecin chirurgien spécialisé en chirurgie orthopédique et traumatologie, fractures et chirurgie du genou, de l’épaule, de la main, du poignet et de la hanche. Membre de la SECOT et de la SEROD. Parle espagnol, anglais et français.' },
    'jordi-asensio-porti': { role: 'Gastroentérologie · Appareil digestif', bio: 'Spécialiste en gastroentérologie, hépatologie, endoscopie digestive avancée, échographie digestive et élastographie hépatique (Fibroscan).' },
    'maria-cecilia-cristaldi': { role: 'Psychologie', bio: 'Psychologue expérimentée en thérapie individuelle, accompagnement émotionnel et prise en charge du traumatisme chez les adolescents et les adultes.' },
    'klay-escobar': { role: 'Psychologie', bio: 'Spécialiste en psychologie de l’enfant, thérapie brève et accompagnement des processus émotionnels et familiaux, avec plus de 25 ans d’expérience.' },
    'luciano-herlein': { role: 'Kinésithérapie et rééducation', bio: 'Kinésithérapeute spécialisé en traumatologie, rééducation fonctionnelle et sport, avec des techniques avancées pour la récupération et la prévention des blessures.' },
    'laura-fisioterapia': { role: 'Kinésithérapie neurologique · Domicile', bio: 'Kinésithérapeute spécialisée en kinésithérapie neurologique (neurorééducation) et visites à domicile pour accompagner la mobilité, l’équilibre et l’autonomie.' },
    'didac-melero': { role: 'Podologie', bio: 'Spécialiste en podologie, formé en imagerie diagnostique, médecine nucléaire et chirurgie de l’avant-pied aux universités de Barcelone et de Manresa.' },
    'meritxell-paredes': { role: 'Médecine générale', bio: 'Médecin expérimentée en soins primaires et médecine générale, avec une approche globale fondée sur la sécurité, la confiance et la personnalisation.' },
    'calipso-del-pino': { role: 'Soins infirmiers', bio: 'Infirmière expérimentée en prélèvements, consultations, urgences, suivi des traitements et assistance aux procédures diagnostiques.' },
    'iliane-casanova-ramos': { role: 'Soins infirmiers dermo-esthétiques', bio: 'Infirmière spécialisée en dermo-esthétique (master en esthétique) : analyse cutanée à la lampe de Wood, HydraFacial, radiofréquence Zemits, Dermapen et peelings.' },
    'carolina-labrador': { role: 'Médecine générale · Imagerie médicale · Nutrition', bio: 'Médecin formée en médecine familiale, échographie diagnostique (diplôme d’échographie intégrale, Ecofast et échographie pulmonaire) et thérapie neurale.' },
    'eric-raventos': { role: 'Nutrition et obésité', bio: 'Diététicien-nutritionniste diplômé (URV) et spécialiste du sport (TSEAS) : nutrition sportive, analyse corporelle Tanita et suivi nutritionnel personnalisé.' },
    'cristina-perez': { role: 'Gynécologie et fertilité · NatuVitro', bio: 'Gynécologue spécialisée en fertilité et directrice médicale de NatuVitro, proposant consultations et suivi de PMA à Calafell.' },
  },
  'zh-CN': {
    'jaime-paredes': { role: '医疗主任 · 全科医疗 · 急诊护理', bio: '拥有超过 25 年急诊和全科医疗经验，专长于初级医疗、临床诊断和复杂治疗协调。' },
    'esteban-pedro-mussin': { role: '妇科与产科', bio: '拥有超过 20 年国际妇科和产科经验，重点关注妇科手术和女性全生命周期健康。' },
    'alvaro-gomez-tomas': { role: '皮肤科', bio: '专长于成人及儿童皮肤科、皮肤疾病诊断、预防以及美容和治疗性护理。' },
    'jose-andres-collantes-cosquillo': { role: '创伤骨科', bio: '骨科与创伤外科医师，专长骨折及膝、肩、手、腕、髋部手术。SECOT 与 SEROD 会员，精通西班牙语、英语和法语。' },
    'jordi-asensio-porti': { role: '消化内科 · 消化系统', bio: '专长胃肠病学、肝病学、高级消化内镜、消化超声及肝脏弹性成像（Fibroscan）。' },
    'maria-cecilia-cristaldi': { role: '心理咨询', bio: '心理学家，擅长青少年和成人个体治疗、情绪支持及创伤干预。' },
    'klay-escobar': { role: '心理咨询', bio: '专长于儿童心理学、短期治疗以及情绪和家庭问题支持，拥有超过 25 年从业经验。' },
    'luciano-herlein': { role: '物理治疗与康复', bio: '物理治疗师，专长于创伤、功能康复和运动康复，采用先进技术帮助恢复并预防损伤。' },
    'laura-fisioterapia': { role: '神经物理治疗 · 上门理疗', bio: '物理治疗师，专长于神经物理治疗（神经康复）及上门物理治疗服务，在诊所或患者家中协助恢复活动能力、平衡与自理能力。' },
    'didac-melero': { role: '足病科', bio: '足病专家，接受过诊断影像、核医学和前足手术培训，培训经历来自巴塞罗那和曼雷萨的大学。' },
    'meritxell-paredes': { role: '全科医学', bio: '具有初级医疗与全科医学经验的医生，以安全、信任、专业精准和个性化护理为基础，提供全方位健康服务。' },
    'calipso-del-pino': { role: '护理', bio: '护士，擅长采样、门诊、急诊护理、治疗监测和诊断操作支持。' },
    'iliane-casanova-ramos': { role: '皮肤美容护理', bio: '皮肤美容专科护士（美容硕士），擅长伍德灯皮肤评估、HydraFacial、Zemits 射频、微针及化学换肤。' },
    'carolina-labrador': { role: '全科医学 · 影像诊断 · 营养管理', bio: '全科医师，拥有综合超声及 Ecofast 文凭、肺部超声课程及神经疗法文凭，提供全科诊疗、超声检查及个性化预防护理。' },
    'eric-raventos': { role: '营养与体重管理', bio: '注册营养师（URV 营养学学士）兼运动指导专家（TSEAS），专长运动营养、Tanita 体成分评估与科学减重。' },
    'cristina-perez': { role: '妇科与生殖医学 · NatuVitro', bio: '辅助生殖与不孕不育专科妇科医生、NatuVitro 医疗总监，在加拉费尔提供面对面生育咨询与随访。' },
  },
  ar: {
    'jaime-paredes': { role: 'المدير الطبي · الطب العام · الرعاية العاجلة', bio: 'أكثر من 25 عاماً من الخبرة في الرعاية العاجلة والطب العام، مع تخصص في الرعاية الأولية والتشخيص السريري وتنسيق العلاجات المعقدة.' },
    'esteban-pedro-mussin': { role: 'أمراض النساء والتوليد', bio: 'أكثر من 20 عاماً من الخبرة الدولية في أمراض النساء والتوليد، مع اهتمام خاص بالجراحة النسائية والرعاية الشاملة لصحة المرأة.' },
    'alvaro-gomez-tomas': { role: 'الأمراض الجلدية', bio: 'متخصص في الأمراض الجلدية للبالغين والأطفال، وتشخيص أمراض الجلد والوقاية منها والعلاجات التجميلية والعلاجية.' },
    'jose-andres-collantes-cosquillo': { role: 'طب العظام والرضوض', bio: 'طبيب جراح متخصص في جراحة العظام والرضوض والكسور وجراحة الركبة والكتف واليد والمعصم والورك. عضو في SECOT وSEROD، ويتحدث الإسبانية والإنجليزية والفرنسية.' },
    'jordi-asensio-porti': { role: 'أمراض الجهاز الهضمي والكبد', bio: 'متخصص في أمراض الجهاز الهضمي والكبد والمناظير الهضمية المتقدمة والموجات فوق الصوتية الهضمية وفيبروسكان الكبد.' },
    'maria-cecilia-cristaldi': { role: 'علم النفس', bio: 'أخصائية نفسية تتمتع بخبرة في العلاج الفردي والدعم العاطفي ومعالجة الصدمات للمراهقين والبالغين.' },
    'klay-escobar': { role: 'علم النفس', bio: 'متخصصة في علم نفس الأطفال والعلاج المختصر ودعم العمليات العاطفية والأسرية، مع أكثر من 25 عاماً من الخبرة.' },
    'luciano-herlein': { role: 'العلاج الطبيعي وإعادة التأهيل', bio: 'معالج طبيعي متخصص في الإصابات وإعادة التأهيل الوظيفي والرياضة، ويستخدم تقنيات متقدمة للتعافي والوقاية من الإصابات.' },
    'laura-fisioterapia': { role: 'العلاج الطبيعي العصبي · الزيارات المنزلية', bio: 'أخصائية علاج طبيعي متخصصة في العلاج الطبيعي العصبي (إعادة التأهيل العصبي) والزيارات المنزلية، لدعم الحركة والتوازن والاستقلالية في العيادة والمنزل.' },
    'didac-melero': { role: 'طب القدم', bio: 'متخصص في طب القدم والتصوير التشخيصي والطب النووي وجراحة مقدمة القدم، مع تدريب في جامعتي برشلونة ومانريسا.' },
    'meritxell-paredes': { role: 'الطب العام', bio: 'طبيبة تتمتع بخبرة في الرعاية الأولية والطب العام بنهج شامل قائم على السلامة والثقة والرعاية الشخصية.' },
    'calipso-del-pino': { role: 'التمريض', bio: 'ممرضة تتمتع بخبرة في سحب العينات والاستشارات والرعاية العاجلة ومتابعة العلاجات ودعم الإجراءات التشخيصية.' },
    'iliane-casanova-ramos': { role: 'التمريض التجميلي', bio: 'ممرضة متخصصة في التمريض التجميلي (ماجستير في التجميل): تحليل البشرة بمصباح وود، الهيدرافيشال، راديوفريكونسي Zemits، ديرمابن والتقشير.' },
    'carolina-labrador': { role: 'الطب العام · التصوير التشخيصي · التغذية', bio: 'طبيبة متخصصة في طب الأسرة والتصوير بالموجات فوق الصوتية (دبلوم الإيكو الشامل وإيكو الرئة) والعلاج العصبي.' },
    'eric-raventos': { role: 'التغذية وعلاج السمنة', bio: 'أخصائي تغذية سريرية ورياضية (جامعة URV) متخصص في تحليل تكوين الجسم Tanita وبرامج إنقاص الوزن الصحية.' },
    'cristina-perez': { role: 'أمراض النساء والخصوبة · NatuVitro', bio: 'طبيبة نسائية متخصصة في الخصوبة والمديرة الطبية لمركز NatuVitro، تقدم الاستشارات والمتابعة حضورياً في كالافيل.' },
  },
};

const serviceDetailText = {
  es: { highlights: ['Valoración integral', 'Prevención y seguimiento', 'Atención personalizada'], texts: ['Valoración clínica y orientación adaptada a las necesidades de cada paciente.', 'Revisiones y seguimiento para detectar cambios y actuar a tiempo.', 'Un plan de atención claro, cercano y coordinado con nuestro equipo.'], bullets: ['Consulta especializada con enfoque preventivo', 'Valoración y seguimiento según cada caso', 'Orientación personalizada para adultos y familias', 'Coordinación con otros profesionales cuando sea necesario'] },
  ca: { highlights: ['Valoració integral', 'Prevenció i seguiment', 'Atenció personalitzada'], texts: ['Valoració clínica i orientació adaptada a les necessitats de cada pacient.', 'Revisions i seguiment per detectar canvis i actuar a temps.', 'Un pla d’atenció clar, proper i coordinat amb el nostre equip.'], bullets: ['Consulta especialitzada amb enfocament preventiu', 'Valoració i seguiment segons cada cas', 'Orientació personalitzada per a adults i famílies', 'Coordinació amb altres professionals quan sigui necessari'] },
  'en-GB': { highlights: ['Comprehensive assessment', 'Prevention and follow-up', 'Personalised care'], texts: ['Clinical assessment and guidance adapted to each patient’s needs.', 'Reviews and follow-up to identify changes and act promptly.', 'A clear, personal care plan coordinated with our team.'], bullets: ['Specialist consultation with a preventive approach', 'Assessment and follow-up tailored to each case', 'Personalised guidance for adults and families', 'Coordination with other professionals when needed'] },
  'de-DE': { highlights: ['Ganzheitliche Beurteilung', 'Prävention und Nachsorge', 'Persönliche Betreuung'], texts: ['Klinische Beurteilung und Beratung nach den Bedürfnissen jedes Patienten.', 'Kontrollen und Nachsorge, um Veränderungen frühzeitig zu erkennen.', 'Ein klarer, persönlicher und mit unserem Team abgestimmter Betreuungsplan.'], bullets: ['Fachärztliche Beratung mit präventivem Ansatz', 'Beurteilung und Nachsorge je nach Fall', 'Persönliche Beratung für Erwachsene und Familien', 'Koordination mit anderen Fachkräften bei Bedarf'] },
  'fr-FR': { highlights: ['Évaluation globale', 'Prévention et suivi', 'Accompagnement personnalisé'], texts: ['Évaluation clinique et conseils adaptés aux besoins de chaque patient.', 'Bilans et suivi pour détecter les changements et agir rapidement.', 'Un parcours de soins clair, proche et coordonné avec notre équipe.'], bullets: ['Consultation spécialisée avec une approche préventive', 'Évaluation et suivi adaptés à chaque situation', 'Conseils personnalisés pour adultes et familles', 'Coordination avec d’autres professionnels si nécessaire'] },
  'zh-CN': { highlights: ['综合评估', '预防与随访', '个性化护理'], texts: ['根据每位患者的需求提供临床评估和专业指导。', '通过检查和随访及时发现变化并采取行动。', '由我们的团队协调制定清晰、贴心的护理计划。'], bullets: ['以预防为重点的专科咨询', '根据具体情况进行评估和随访', '为成人和家庭提供个性化指导', '必要时与其他专业人员协作'] },
  ar: { highlights: ['تقييم شامل', 'الوقاية والمتابعة', 'رعاية شخصية'], texts: ['تقييم سريري وإرشاد يتناسبان مع احتياجات كل مريض.', 'فحوصات ومتابعة لاكتشاف التغييرات والتصرف في الوقت المناسب.', 'خطة رعاية واضحة وقريبة ومنسقة مع فريقنا.'], bullets: ['استشارة متخصصة تركز على الوقاية', 'تقييم ومتابعة حسب كل حالة', 'إرشاد شخصي للبالغين والعائلات', 'التنسيق مع متخصصين آخرين عند الحاجة'] },
};

const clubComparisonByLocale = {
  es: { title: 'Comparativa de analíticas anuales', concept: 'Analítica anual', general: 'Básica', sport: 'Básica + Gamma, Fosfatasa, TSH/T3/T4, Cortisol, Vitamina D, Creatina-Cinasa, Hierro y Hemoglobina Glicosilada', senior: 'Básica + Vitamina D, PSA, Filtrado Glomerular y TSH/T3/T4' },
  ca: { title: 'Comparativa d’analítiques anuals', concept: 'Analítica anual', general: 'Bàsica', sport: 'Bàsica + Gamma, Fosfatasa, TSH/T3/T4, Cortisol, Vitamina D, Creatina-Cinasa, Ferro i Hemoglobina Glicosilada', senior: 'Bàsica + Vitamina D, PSA, Filtrat Glomerular i TSH/T3/T4' },
  'en-GB': { title: 'Annual blood test comparison', concept: 'Annual blood test', general: 'Basic', sport: 'Basic + Gamma, phosphatase, TSH/T3/T4, cortisol, vitamin D, creatine kinase, iron and glycated haemoglobin', senior: 'Basic + vitamin D, PSA, glomerular filtration and TSH/T3/T4' },
  'de-DE': { title: 'Vergleich der jährlichen Analysen', concept: 'Jährliche Analyse', general: 'Basis', sport: 'Basis + Gamma-GT, Phosphatase, TSH/T3/T4, Cortisol, Vitamin D, Kreatinkinase, Eisen und glykiertes Hämoglobin', senior: 'Basis + Vitamin D, PSA, glomeruläre Filtration und TSH/T3/T4' },
  'fr-FR': { title: 'Comparatif des bilans annuels', concept: 'Bilan annuel', general: 'De base', sport: 'Bilan de base + gamma-GT, phosphatase, TSH/T3/T4, cortisol, vitamine D, créatine kinase, fer et hémoglobine glyquée', senior: 'Bilan de base + vitamine D, PSA, filtration glomérulaire et TSH/T3/T4' },
  'zh-CN': { title: '年度检查对比', concept: '年度检查', general: '基础检查', sport: '基础检查 + γ-GT、磷酸酶、TSH/T3/T4、皮质醇、维生素D、肌酸激酶、铁和糖化血红蛋白', senior: '基础检查 + 维生素D、PSA、肾小球滤过和TSH/T3/T4' },
  ar: { title: 'مقارنة التحاليل السنوية', concept: 'التحليل السنوي', general: 'أساسي', sport: 'أساسي + غاما وفوسفاتاز وTSH/T3/T4 وكورتيزول وفيتامين د وكرياتين كيناز وحديد وهيموغلوبين سكري', senior: 'أساسي + فيتامين د وPSA والترشيح الكبيبي وTSH/T3/T4' },
};

const homeContent = {
  es: { whyTitle: 'Calidad, rapidez y atención cercana', whyText: 'Un equipo sanitario con experiencia, tecnología actual y una atención pensada para acompañarte.', techTitle: 'Tecnología para un diagnóstico preciso', techText: 'Equipos modernos y procesos coordinados para ofrecer resultados ágiles y seguros.', clubText: 'Modalidades de salud con beneficios preferentes para ti y tu familia.', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: 'Lunes - Viernes: 8:00–13:00, 15:00–20:00' },
  ca: { whyTitle: 'Qualitat, rapidesa i atenció propera', whyText: 'Un equip sanitari amb experiència, tecnologia actual i una atenció pensada per acompanyar-te.', techTitle: 'Tecnologia per a un diagnòstic precís', techText: 'Equips moderns i processos coordinats per oferir resultats àgils i segurs.', clubText: 'Modalitats de salut amb beneficis preferents per a tu i la teva família.', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: 'Dilluns - Divendres: 8:00–13:00, 15:00–20:00' },
  'en-GB': { whyTitle: 'Quality, speed and personal care', whyText: 'An experienced healthcare team, modern technology and care designed around you.', techTitle: 'Technology for accurate diagnosis', techText: 'Modern equipment and coordinated processes for fast, safe results.', clubText: 'Health plans with preferential benefits for you and your family.', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: 'Monday - Friday: 8:00–13:00, 15:00–20:00' },
  'de-DE': { whyTitle: 'Qualität, Schnelligkeit und persönliche Betreuung', whyText: 'Ein erfahrenes Gesundheitsteam, moderne Technologie und eine Betreuung, die Sie begleitet.', techTitle: 'Technologie für präzise Diagnosen', techText: 'Moderne Geräte und abgestimmte Abläufe für schnelle und sichere Ergebnisse.', clubText: 'Gesundheitsmodelle mit besonderen Vorteilen für Sie und Ihre Familie.', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: 'Montag - Freitag: 8:00–13:00, 15:00–20:00' },
  'fr-FR': { whyTitle: 'Qualité, rapidité et proximité', whyText: 'Une équipe de santé expérimentée, une technologie moderne et un accompagnement personnalisé.', techTitle: 'La technologie au service du diagnostic', techText: 'Des équipements modernes et des processus coordonnés pour des résultats rapides et sûrs.', clubText: 'Des formules de santé avec des avantages privilégiés pour vous et votre famille.', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: 'Lundi - Vendredi : 8:00–13:00, 15:00–20:00' },
  'zh-CN': { whyTitle: '品质、高效与贴心服务', whyText: '经验丰富的医疗团队、现代化技术和以您为中心的护理服务。', techTitle: '以技术助力精准诊断', techText: '采用现代设备和协调流程，提供快速、安全的检查结果。', clubText: '为您和家人提供多种健康计划与专属权益。', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: '周一至周五：8:00–13:00, 15:00–20:00' },
  ar: { whyTitle: 'جودة وسرعة وعناية قريبة', whyText: 'فريق صحي ذو خبرة وتقنيات حديثة ورعاية مصممة لمرافقتك.', techTitle: 'تقنيات لتشخيص دقيق', techText: 'أجهزة حديثة وعمليات منسقة لتقديم نتائج سريعة وآمنة.', clubText: 'خطط صحية بمزايا مفضلة لك ولعائلتك.', address: 'Carrer Molí del Blanquet, 24, Calafell', hours: 'من الإثنين إلى الجمعة: 8:00–13:00, 15:00–20:00' },
};

const homeDetails = {
  es: {
    why: [['Profesionales cualificados', 'Equipo con experiencia clínica y atención cercana, rigurosa y personalizada.'], ['Instalaciones punteras', 'Tecnología moderna para facilitar un diagnóstico ágil y seguro.'], ['Salud integral', 'Especialidades y servicios coordinados para cuidar de toda la familia.']],
    tech: [['Ecografía', 'Ecógrafo Doppler color CHISON QBit 7 con alta definición, ecografía 4D y elastografía.'], ['Radiología', 'Sistema Universal Vertix digitalizado para estudios generales y traumatológicos.']],
    insurerNotice: ['Cobertura de mutuas', 'La cobertura depende de tu póliza y del servicio solicitado. No trabajamos con el colectivo ISFAS en ninguna mutua; consulta tu cobertura antes de reservar.'],
    plans: [['General', 'Ideal para adultos y familias.', '[[VQp0231]] / año'], ['Sport', 'Para personas activas y deportistas.', '[[VQp0233]] / año'], ['Senior (+60)', 'Para mayores de 60 años.', '[[VQp0235]] / año']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: 'Teléfono', email: 'Email', hoursLabel: 'Horario', map: 'Ubicación Centre Sanitari Villaquet', online: 'Reserva tu cita online', onlineText: 'Completa tus datos en nuestra página de reserva dedicada.'
  },
  ca: {
    why: [['Professionals qualificats', 'Equip amb experiència clínica i atenció propera, rigorosa i personalitzada.'], ['Instal·lacions capdavanteres', 'Tecnologia moderna per facilitar un diagnòstic àgil i segur.'], ['Salut integral', 'Especialitats i serveis coordinats per cuidar de tota la família.']],
    tech: [['Ecografia', 'Ecògraf Doppler color CHISON QBit 7 amb alta definició, ecografia 4D i elastografia.'], ['Radiologia', 'Sistema Universal Vertix digitalitzat per a estudis generals i traumatològics.']],
    insurerNotice: ['Cobertura de mútues', 'La cobertura depèn de la teva pòlissa i del servei sol·licitat. No treballem amb el col·lectiu ISFAS en cap mútua; consulta la cobertura abans de reservar.'],
    plans: [['General', 'Ideal per a adults i famílies.', '[[VQp0237]] / any'], ['Sport', 'Per a persones actives i esportistes.', '[[VQp0239]] / any'], ['Sènior (+60)', 'Per a majors de 60 anys.', '[[VQp0241]] / any']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: 'Telèfon', email: 'Email', hoursLabel: 'Horari', map: 'Ubicació Centre Sanitari Villaquet', online: 'Reserva la teva visita en línia', onlineText: 'Completa les teves dades a la nostra pàgina de reserva dedicada.'
  },
  'en-GB': {
    why: [['Qualified professionals', 'An experienced team providing close, rigorous and personalised care.'], ['Leading facilities', 'Modern technology to support fast and safe diagnosis.'], ['Whole-person care', 'Coordinated specialties and services for the whole family.']],
    tech: [['Ultrasound', 'CHISON QBit 7 colour Doppler ultrasound with high definition, 4D imaging and elastography.'], ['Radiology', 'Digital Universal Vertix system for general and trauma examinations.']],
    insurerNotice: ['Insurance coverage', 'Coverage depends on your policy and the requested service. We do not accept ISFAS policies under any insurer; please confirm your coverage before booking.'],
    plans: [['General', 'Ideal for adults and families.', '[[VQp0243]] / year'], ['Sport', 'For active people and athletes.', '[[VQp0245]] / year'], ['Senior (+60)', 'For people aged over 60.', '[[VQp0247]] / year']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: 'Telephone', email: 'Email', hoursLabel: 'Opening hours', map: 'Centre location', online: 'Book your appointment online', onlineText: 'Complete your details on our dedicated booking page.'
  },
  'de-DE': {
    why: [['Qualifizierte Fachkräfte', 'Ein erfahrenes Team mit persönlicher, sorgfältiger und individueller Betreuung.'], ['Moderne Einrichtungen', 'Moderne Technologie für eine schnelle und sichere Diagnostik.'], ['Ganzheitliche Gesundheit', 'Koordinierte Fachbereiche und Leistungen für die ganze Familie.']],
    tech: [['Ultraschall', 'Farbdoppler-Ultraschall CHISON QBit 7 mit hoher Auflösung, 4D-Ultraschall und Elastografie.'], ['Radiologie', 'Digitales Universal-Vertix-System für allgemeine und traumatologische Untersuchungen.']],
    insurerNotice: ['Versicherungsdeckung', 'Die Kostenübernahme hängt von Ihrer Police und der gewünschten Leistung ab. Wir arbeiten bei keinem Versicherer mit dem Kollektiv ISFAS zusammen; bitte prüfen Sie Ihren Schutz vor der Buchung.'],
    plans: [['Allgemein', 'Ideal für Erwachsene und Familien.', '[[VQp0249]] / Jahr'], ['Sport', 'Für aktive Menschen und Sportler.', '[[VQp0251]] / Jahr'], ['Senior (+60)', 'Für Menschen über 60.', '[[VQp0253]] / Jahr']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: 'Telefon', email: 'E-Mail', hoursLabel: 'Öffnungszeiten', map: 'Standort des Zentrums', online: 'Termin online buchen', onlineText: 'Füllen Sie Ihre Daten auf unserer Buchungsseite aus.'
  },
  'fr-FR': {
    why: [['Professionnels qualifiés', 'Une équipe expérimentée pour un accompagnement proche, rigoureux et personnalisé.'], ['Installations modernes', 'Une technologie actuelle pour un diagnostic rapide et sûr.'], ['Santé globale', 'Des spécialités et services coordonnés pour toute la famille.']],
    tech: [['Échographie', 'Échographe Doppler couleur CHISON QBit 7 avec haute définition, échographie 4D et élastographie.'], ['Radiologie', 'Système Universal Vertix numérique pour les examens généraux et traumatologiques.']],
    insurerNotice: ['Couverture d’assurance', 'La prise en charge dépend de votre contrat et du service demandé. Nous ne travaillons pas avec le régime ISFAS auprès d’aucune mutuelle ; veuillez confirmer votre couverture avant de réserver.'],
    plans: [['Général', 'Idéal pour les adultes et les familles.', '[[VQp0255]] / an'], ['Sport', 'Pour les personnes actives et les sportifs.', '[[VQp0257]] / an'], ['Senior (+60)', 'Pour les personnes de plus de 60 ans.', '[[VQp0259]] / an']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: 'Téléphone', email: 'E-mail', hoursLabel: 'Horaires', map: 'Localisation du centre', online: 'Prenez rendez-vous en ligne', onlineText: 'Complétez vos informations sur notre page de rendez-vous.'
  },
  'zh-CN': {
    why: [['专业医疗团队', '经验丰富的团队，为您提供贴心、严谨和个性化的护理。'], ['先进设施', '现代化技术支持快速、安全的诊断。'], ['全方位健康服务', '协调的专科和服务，守护全家健康。']],
    tech: [['超声检查', 'CHISON QBit 7 彩色多普勒超声，支持高清、四维超声和弹性成像。'], ['放射科', 'Universal Vertix 数字化系统，适用于常规和创伤检查。']],
    insurerNotice: ['保险覆盖说明', '报销范围取决于您的保单及所选项目。本中心不接受任何保险公司旗下的 ISFAS 计划，请在预约前确认您的保障范围。'],
    plans: [['普通计划', '适合成人和家庭。', '每年 [[VQp0261]]'], ['运动计划', '适合积极生活和运动人群。', '每年 [[VQp0263]]'], ['长者计划（60岁以上）', '适合 60 岁以上人士。', '每年 [[VQp0265]]']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: '电话', email: '电子邮箱', hoursLabel: '服务时间', map: '中心位置', online: '在线预约就诊', onlineText: '请在我们的预约页面填写您的信息。'
  },
  ar: {
    why: [['متخصصون مؤهلون', 'فريق ذو خبرة يقدم رعاية قريبة ودقيقة وشخصية.'], ['مرافق متقدمة', 'تقنيات حديثة لدعم تشخيص سريع وآمن.'], ['رعاية صحية شاملة', 'تخصصات وخدمات منسقة للعناية بالعائلة بأكملها.']],
    tech: [['التصوير بالموجات فوق الصوتية', 'جهاز CHISON QBit 7 دوبلر ملون بدقة عالية وتصوير رباعي الأبعاد وإلاستوغرافيا.'], ['الأشعة', 'نظام Universal Vertix الرقمي للفحوصات العامة وفحوصات الإصابات.']],
    insurerNotice: ['تغطية التأمين', 'تعتمد التغطية على وثيقة التأمين والخدمة المطلوبة. لا يتعامل المركز مع نظام ISFAS في أي شركة تأمين؛ يرجى التحقق من تغطيتك قبل الحجز.'],
    plans: [['عام', 'مثالي للبالغين والعائلات.', '[[VQp0267]] / سنة'], ['رياضي', 'للأشخاص النشطين والرياضيين.', '[[VQp0269]] / سنة'], ['كبار السن (+60)', 'للأشخاص الذين تزيد أعمارهم عن 60 عاماً.', '[[VQp0271]] / سنة']],
    address: 'Carrer Molí del Blanquet, 24, baixos', city: 'El Vilarenc, 43820 Calafell, Tarragona', phone: 'الهاتف', email: 'البريد الإلكتروني', hoursLabel: 'ساعات العمل', map: 'موقع المركز', online: 'احجز موعدك عبر الإنترنت', onlineText: 'أكمل بياناتك في صفحة الحجز المخصصة.'
  },
};

const layoutLabels = {
  es: { searchLabel: 'Buscar en el sitio', searchPlaceholder: 'Buscar especialidades, profesionales o servicios', portal: 'Intranet del paciente', follow: 'Síguenos', sections: 'Secciones', rights: 'Todos los derechos reservados.', menu: 'Abrir menú', technology: 'Tecnología', insurers: 'Mutuas' },
  ca: { searchLabel: 'Cercar al lloc web', searchPlaceholder: 'Cercar especialitats, professionals o serveis', portal: 'Intranet del pacient', follow: 'Segueix-nos', sections: 'Seccions', rights: 'Tots els drets reservats.', menu: 'Obrir el menú', technology: 'Tecnologia', insurers: 'Mútues' },
  'en-GB': { searchLabel: 'Search the site', searchPlaceholder: 'Search specialties, professionals or services', portal: 'Patient portal', follow: 'Follow us', sections: 'Sections', rights: 'All rights reserved.', menu: 'Open menu', technology: 'Technology', insurers: 'Insurers' },
  'de-DE': { searchLabel: 'Website durchsuchen', searchPlaceholder: 'Fachbereiche, Fachkräfte oder Leistungen suchen', portal: 'Patientenportal', follow: 'Folgen Sie uns', sections: 'Bereiche', rights: 'Alle Rechte vorbehalten.', menu: 'Menü öffnen', technology: 'Technologie', insurers: 'Versicherungen' },
  'fr-FR': { searchLabel: 'Rechercher sur le site', searchPlaceholder: 'Rechercher une spécialité, un professionnel ou un service', portal: 'Portail patient', follow: 'Suivez-nous', sections: 'Rubriques', rights: 'Tous droits réservés.', menu: 'Ouvrir le menu', technology: 'Technologie', insurers: 'Assurances' },
  'zh-CN': { searchLabel: '搜索网站', searchPlaceholder: '搜索专科、专业人员或服务', portal: '患者平台', follow: '关注我们', sections: '栏目', rights: '版权所有。', menu: '打开菜单', technology: '医疗技术', insurers: '保险' },
  ar: { searchLabel: 'البحث في الموقع', searchPlaceholder: 'ابحث عن التخصصات أو المختصين أو الخدمات', portal: 'بوابة المرضى', follow: 'تابعنا', sections: 'الأقسام', rights: 'جميع الحقوق محفوظة.', menu: 'فتح القائمة', technology: 'التقنية', insurers: 'التأمين' },
};

const clubBenefitsByLocale = {
  es: [
    ['Medicina General: 12 visitas / año', 'Visitas posteriores: [[VQp0273]]', 'Enfermería: 12 visitas / año (Curas e Inyectables*)', 'Analítica Básica Anual: hemograma, glucosa, colesterol, triglicéridos, creatinina y transaminasas', 'Analíticas posteriores: 15% DTO', 'Ginecología: revisión anual (Citología + Ecografía + Visita)', 'Fisioterapia: 5 sesiones (45\') / año', 'Sesiones posteriores: [[VQp0274]]', 'Podología: 1 quiropedia / año', 'Quiropedias posteriores: [[VQp0275]]'],
    ['Medicina General: 12 visitas / año', 'Visitas posteriores: [[VQp0276]]', 'Enfermería: 12 visitas / año (Curas e Inyectables*)', 'Analítica Deportiva Anual: básica + Gamma, Fosfatasa, TSH/T3/T4, Cortisol, Vitamina D, Hierro y Hemoglobina Glicosilada', 'Analíticas posteriores: 15% DTO', 'Fisioterapia: 10 sesiones (30\') / año', 'Sesiones posteriores: [[VQp0277]]', 'Bono 5 sesiones (mensual): [[VQp0278]]', 'Sesión MEP-EPI: [[VQp0279]]', 'Podología: 1 quiropedia / año + Estudio Biomecánico Anual'],
    ['Medicina General: 12 visitas / año', 'Visitas posteriores: [[VQp0280]]', 'Enfermería: 12 visitas / año (Curas e Inyectables*)', 'Analítica Senior Anual: básica + Vitamina D, PSA, Filtrado Glomerular y TSH/T3/T4', 'Analíticas posteriores: 15% DTO', 'Fisioterapia: 5 sesiones (45\') / año', 'Bono 5 sesiones (mensual): [[VQp0281]]', 'Podología: 2 quiropedias / año', 'Quiropedias posteriores: Bono 3x2'],
  ],
  ca: [
    ['Medicina general: 12 visites / any', 'Visites posteriors: [[VQp0282]]', 'Infermeria: 12 visites / any (cures i injectables*)', 'Analítica bàsica anual: hemograma, glucosa, colesterol, triglicèrids, creatinina i transaminases', 'Analítiques posteriors: 15% de descompte', 'Ginecologia: revisió anual (citologia + ecografia + visita)', 'Fisioteràpia: 5 sessions (45\') / any', 'Sessions posteriors: [[VQp0283]]', 'Podologia: 1 quiropòdia / any', 'Quiropòdies posteriors: [[VQp0284]]'],
    ['Medicina general: 12 visites / any', 'Visites posteriors: [[VQp0285]]', 'Infermeria: 12 visites / any (cures i injectables*)', 'Analítica esportiva anual: bàsica + gamma, fosfatasa, TSH/T3/T4, cortisol, vitamina D, ferro i hemoglobina glicosilada', 'Analítiques posteriors: 15% de descompte', 'Fisioteràpia: 10 sessions (30\') / any', 'Sessions posteriors: [[VQp0286]]', 'Bono de 5 sessions (mensual): [[VQp0287]]', 'Sessió MEP-EPI: [[VQp0288]]', 'Podologia: 1 quiropòdia / any + estudi biomecànic anual'],
    ['Medicina general: 12 visites / any', 'Visites posteriors: [[VQp0289]]', 'Infermeria: 12 visites / any (cures i injectables*)', 'Analítica sènior anual: bàsica + vitamina D, PSA, filtrat glomerular i TSH/T3/T4', 'Analítiques posteriors: 15% de descompte', 'Fisioteràpia: 5 sessions (45\') / any', 'Bono de 5 sessions (mensual): [[VQp0290]]', 'Podologia: 2 quiropòdies / any', 'Quiropòdies posteriors: bono 3x2'],
  ],
  'en-GB': [
    ['General medicine: 12 visits / year', 'Further visits: [[VQp0291]]', 'Nursing: 12 visits / year (dressings and injections*)', 'Annual basic blood test: full blood count, glucose, cholesterol, triglycerides, creatinine and liver enzymes', 'Further tests: 15% discount', 'Gynaecology: annual check-up (cytology + ultrasound + consultation)', 'Physiotherapy: 5 sessions (45 minutes) / year', 'Further sessions: [[VQp0292]]', 'Podiatry: 1 foot-care treatment / year', 'Further foot-care treatments: [[VQp0293]]'],
    ['General medicine: 12 visits / year', 'Further visits: [[VQp0294]]', 'Nursing: 12 visits / year (dressings and injections*)', 'Annual sports blood test: basic panel plus vitamin D, iron, thyroid and muscle markers', 'Further tests: 15% discount', 'Physiotherapy: 10 sessions (30 minutes) / year', 'Further sessions: [[VQp0295]]', 'Five-session monthly package: [[VQp0296]]', 'MEP-EPI session: [[VQp0297]]', 'Podiatry: 1 treatment / year + annual biomechanical assessment'],
    ['General medicine: 12 visits / year', 'Further visits: [[VQp0298]]', 'Nursing: 12 visits / year (dressings and injections*)', 'Annual senior blood test: basic panel plus vitamin D, PSA, renal filtration and thyroid markers', 'Further tests: 15% discount', 'Physiotherapy: 5 sessions (45 minutes) / year', 'Five-session monthly package: [[VQp0299]]', 'Podiatry: 2 treatments / year', 'Further treatments: 3-for-2 package'],
  ],
  'de-DE': [
    ['Allgemeinmedizin: 12 Besuche / Jahr', 'Weitere Besuche: [[VQp0300]]', 'Krankenpflege: 12 Besuche / Jahr (Verbände und Injektionen*)', 'Jährliche Basisanalyse: Blutbild, Glukose, Cholesterin, Triglyceride, Kreatinin und Leberwerte', 'Weitere Analysen: 15 % Rabatt', 'Gynäkologie: jährliche Kontrolle (Zytologie + Ultraschall + Besuch)', 'Physiotherapie: 5 Sitzungen (45 Minuten) / Jahr', 'Weitere Sitzungen: [[VQp0301]]', 'Podologie: 1 Behandlung / Jahr', 'Weitere Behandlungen: [[VQp0302]]'],
    ['Allgemeinmedizin: 12 Besuche / Jahr', 'Weitere Besuche: [[VQp0303]]', 'Krankenpflege: 12 Besuche / Jahr (Verbände und Injektionen*)', 'Jährliche Sportanalyse: Basisprofil plus Vitamin D, Eisen, Schilddrüsen- und Muskelwerte', 'Weitere Analysen: 15 % Rabatt', 'Physiotherapie: 10 Sitzungen (30 Minuten) / Jahr', 'Weitere Sitzungen: [[VQp0304]]', 'Monatliches Paket mit 5 Sitzungen: [[VQp0305]]', 'MEP-EPI-Sitzung: [[VQp0306]]', 'Podologie: 1 Behandlung / Jahr + jährliche biomechanische Untersuchung'],
    ['Allgemeinmedizin: 12 Besuche / Jahr', 'Weitere Besuche: [[VQp0307]]', 'Krankenpflege: 12 Besuche / Jahr (Verbände und Injektionen*)', 'Jährliche Seniorenanalyse: Basisprofil plus Vitamin D, PSA, Nierenfiltration und Schilddrüsenwerte', 'Weitere Analysen: 15 % Rabatt', 'Physiotherapie: 5 Sitzungen (45 Minuten) / Jahr', 'Monatliches Paket mit 5 Sitzungen: [[VQp0308]]', 'Podologie: 2 Behandlungen / Jahr', 'Weitere Behandlungen: 3-für-2-Paket'],
  ],
  'fr-FR': [
    ['Médecine générale : 12 visites / an', 'Visites supplémentaires : [[VQp0309]]', 'Soins infirmiers : 12 visites / an (pansements et injections*)', 'Bilan annuel de base : hémogramme, glucose, cholestérol, triglycérides, créatinine et transaminases', 'Analyses supplémentaires : 15 % de remise', 'Gynécologie : bilan annuel (cytologie + échographie + consultation)', 'Kinésithérapie : 5 séances (45 minutes) / an', 'Séances supplémentaires : [[VQp0310]]', 'Podologie : 1 soin / an', 'Soins supplémentaires : [[VQp0311]]'],
    ['Médecine générale : 12 visites / an', 'Visites supplémentaires : [[VQp0312]]', 'Soins infirmiers : 12 visites / an (pansements et injections*)', 'Bilan sportif annuel : bilan de base avec vitamine D, fer, thyroïde et marqueurs musculaires', 'Analyses supplémentaires : 15 % de remise', 'Kinésithérapie : 10 séances (30 minutes) / an', 'Séances supplémentaires : [[VQp0313]]', 'Forfait mensuel de 5 séances : [[VQp0314]]', 'Séance MEP-EPI : [[VQp0315]]', 'Podologie : 1 soin / an + bilan biomécanique annuel'],
    ['Médecine générale : 12 visites / an', 'Visites supplémentaires : [[VQp0316]]', 'Soins infirmiers : 12 visites / an (pansements et injections*)', 'Bilan senior annuel : bilan de base avec vitamine D, PSA, filtration rénale et thyroïde', 'Analyses supplémentaires : 15 % de remise', 'Kinésithérapie : 5 séances (45 minutes) / an', 'Forfait mensuel de 5 séances : [[VQp0317]]', 'Podologie : 2 soins / an', 'Soins supplémentaires : forfait 3 pour 2'],
  ],
  'zh-CN': [
    ['全科医疗：每年 12 次就诊', '后续就诊：[[VQp0318]]', '护理：每年 12 次（换药和注射*）', '年度基础检查：血常规、血糖、胆固醇、甘油三酯、肌酐和肝酶', '后续检查：优惠 15%', '妇科：年度检查（细胞学 + 超声 + 就诊）', '物理治疗：每年 5 次（45 分钟）', '后续治疗：[[VQp0319]]', '足病护理：每年 1 次', '后续护理：[[VQp0320]]'],
    ['全科医疗：每年 12 次就诊', '后续就诊：[[VQp0321]]', '护理：每年 12 次（换药和注射*）', '年度运动检查：基础项目加维生素D、铁、甲状腺和肌肉指标', '后续检查：优惠 15%', '物理治疗：每年 10 次（30 分钟）', '后续治疗：[[VQp0322]]', '每月 5 次治疗套餐：[[VQp0323]]', 'MEP-EPI 治疗：[[VQp0324]]', '足病护理：每年 1 次 + 年度生物力学评估'],
    ['全科医疗：每年 12 次就诊', '后续就诊：[[VQp0325]]', '护理：每年 12 次（换药和注射*）', '年度长者检查：基础项目加维生素D、PSA、肾小球滤过和甲状腺指标', '后续检查：优惠 15%', '物理治疗：每年 5 次（45 分钟）', '每月 5 次治疗套餐：[[VQp0326]]', '足病护理：每年 2 次', '后续护理：买二送一套餐'],
  ],
  ar: [
    ['الطب العام: 12 زيارة / السنة', 'الزيارات اللاحقة: [[VQp0327]]', 'التمريض: 12 زيارة / السنة (تغيير الضمادات والحقن*)', 'تحليل أساسي سنوي: تعداد الدم والسكر والكوليسترول والدهون الثلاثية والكرياتينين وإنزيمات الكبد', 'التحاليل اللاحقة: خصم 15%', 'أمراض النساء: فحص سنوي (علم الخلايا + الموجات فوق الصوتية + زيارة)', 'العلاج الطبيعي: 5 جلسات (45 دقيقة) / السنة', 'الجلسات اللاحقة: [[VQp0328]]', 'العناية بالقدم: جلسة واحدة / السنة', 'جلسات العناية اللاحقة: [[VQp0329]]'],
    ['الطب العام: 12 زيارة / السنة', 'الزيارات اللاحقة: [[VQp0330]]', 'التمريض: 12 زيارة / السنة (تغيير الضمادات والحقن*)', 'تحليل رياضي سنوي: الفحوص الأساسية مع فيتامين د والحديد والغدة الدرقية ومؤشرات العضلات', 'التحاليل اللاحقة: خصم 15%', 'العلاج الطبيعي: 10 جلسات (30 دقيقة) / السنة', 'الجلسات اللاحقة: [[VQp0331]]', 'باقة شهرية من 5 جلسات: [[VQp0332]]', 'جلسة MEP-EPI: [[VQp0333]]', 'العناية بالقدم: جلسة واحدة / السنة + تقييم ميكانيكا حيوية سنوي'],
    ['الطب العام: 12 زيارة / السنة', 'الزيارات اللاحقة: [[VQp0334]]', 'التمريض: 12 زيارة / السنة (تغيير الضمادات والحقن*)', 'تحليل سنوي لكبار السن: الفحوص الأساسية مع فيتامين د وPSA وترشيح الكلى والغدة الدرقية', 'التحاليل اللاحقة: خصم 15%', 'العلاج الطبيعي: 5 جلسات (45 دقيقة) / السنة', 'باقة شهرية من 5 جلسات: [[VQp0335]]', 'العناية بالقدم: جلستان / السنة', 'الجلسات اللاحقة: باقة 3 مقابل 2'],
  ],
};

const clubCardBenefitsByLocale = {
  es: [['Medicina General', 'Enfermería', 'Analítica General Completa', 'Revisión Anual Ginecológica', 'Fisioterapia (5 sesiones)', 'Podología (Quiropedia)'], ['Medicina General', 'Enfermería', 'Analítica “Sport” Completa', 'Fisioterapia (10 sesiones)', 'Podología (Quiropedia + Estudio Biomecánico)'], ['Medicina General', 'Enfermería', 'Analítica Senior Completa', 'Fisioterapia (5 sesiones)', 'Podología (2 Quiropedias)']],
  ca: [['Medicina general', 'Infermeria', 'Analítica general completa', 'Revisió ginecològica anual', 'Fisioteràpia (5 sessions)', 'Podologia (quiropòdia)'], ['Medicina general', 'Infermeria', 'Analítica “Sport” completa', 'Fisioteràpia (10 sessions)', 'Podologia (quiropòdia + estudi biomecànic)'], ['Medicina general', 'Infermeria', 'Analítica sènior completa', 'Fisioteràpia (5 sessions)', 'Podologia (2 quiropòdies)']],
  'en-GB': [['General medicine', 'Nursing', 'Complete general health check', 'Annual gynaecology check-up', 'Physiotherapy (5 sessions)', 'Podiatry (foot-care treatment)'], ['General medicine', 'Nursing', 'Complete Sport health check', 'Physiotherapy (10 sessions)', 'Podiatry (foot-care treatment + biomechanical assessment)'], ['General medicine', 'Nursing', 'Complete senior health check', 'Physiotherapy (5 sessions)', 'Podiatry (2 foot-care treatments)']],
  'de-DE': [['Allgemeinmedizin', 'Krankenpflege', 'Vollständige allgemeine Analyse', 'Jährliche gynäkologische Kontrolle', 'Physiotherapie (5 Sitzungen)', 'Podologie (Fußpflege)'], ['Allgemeinmedizin', 'Krankenpflege', 'Vollständige Sportanalyse', 'Physiotherapie (10 Sitzungen)', 'Podologie (Fußpflege + biomechanische Untersuchung)'], ['Allgemeinmedizin', 'Krankenpflege', 'Vollständige Seniorenanalyse', 'Physiotherapie (5 Sitzungen)', 'Podologie (2 Fußpflegebehandlungen)']],
  'fr-FR': [['Médecine générale', 'Soins infirmiers', 'Bilan général complet', 'Bilan gynécologique annuel', 'Kinésithérapie (5 séances)', 'Podologie (soin du pied)'], ['Médecine générale', 'Soins infirmiers', 'Bilan Sport complet', 'Kinésithérapie (10 séances)', 'Podologie (soin du pied + bilan biomécanique)'], ['Médecine générale', 'Soins infirmiers', 'Bilan Senior complet', 'Kinésithérapie (5 séances)', 'Podologie (2 soins du pied)']],
  'zh-CN': [['全科医疗', '护理', '完整基础检查', '年度妇科检查', '物理治疗（5 次）', '足病护理（足部护理）'], ['全科医疗', '护理', '完整运动检查', '物理治疗（10 次）', '足病护理（足部护理 + 生物力学评估）'], ['全科医疗', '护理', '完整长者检查', '物理治疗（5 次）', '足病护理（2 次足部护理）']],
  ar: [['الطب العام', 'التمريض', 'تحليل عام شامل', 'فحص نسائي سنوي', 'العلاج الطبيعي (5 جلسات)', 'العناية بالقدم'], ['الطب العام', 'التمريض', 'تحليل رياضي شامل', 'العلاج الطبيعي (10 جلسات)', 'العناية بالقدم + تقييم ميكانيكا حيوية'], ['الطب العام', 'التمريض', 'تحليل شامل لكبار السن', 'العلاج الطبيعي (5 جلسات)', 'العناية بالقدم (جلستان)']],
};

export function getLocaleContent(locale) {
  const selected = ui[locale] || ui['en-GB'];
  const professionalTranslations = professionalDetails[locale] || professionalDetails['en-GB'];
  return {
    ...selected,
    giftConditions: giftConditions[locale],
    ...layoutLabels[locale] || layoutLabels['en-GB'],
    ...homeContent[locale] || homeContent['en-GB'],
    ...homeDetails[locale] || homeDetails['en-GB'],
    clubBenefits: clubBenefitsByLocale[locale] || clubBenefitsByLocale['en-GB'],
    clubCardBenefits: clubCardBenefitsByLocale[locale] || clubCardBenefitsByLocale['en-GB'],
    clubComparison: clubComparisonByLocale[locale] || clubComparisonByLocale['en-GB'],
    locale,
    professionals: profesionales.map((professional) => ({
      ...professional,
      ...(professionalTranslations[professional.id] || professionalDetails.es[professional.id] || {}),
    })),
    serviceList: serviceSlugs.map((slug) => ({ slug, title: services[slug][locale]?.[0] || services[slug].es[0], description: services[slug][locale]?.[1] || services[slug].es[1] })),
  };
}

export function getLocaleSeo(locale) {
  return seoByLocale[locale] || seoByLocale['en-GB'];
}

export function getServiceContent(locale, slug) {
  const content = services[slug]?.[locale] || services[slug]?.es;
  const details = serviceDetailText[locale] || serviceDetailText['en-GB'];
  return content ? { title: content[0], subtitle: content[1], intro: content[1], highlights: details.highlights.map((title, index) => ({ title, text: details.texts[index] })), bullets: details.bullets, slug } : null;
}

export { serviceSlugs };

const giftConditions = {
  es: ['Condiciones de compra','Regalos de estética','Hasta el 6 de enero de 2027. Revisa las cantidades y paga en Stripe. Enviamos un código por regalo al correo del comprador tras confirmar el pago. Impuestos incluidos y entrega gratuita.','Limpieza con estudio de la piel y rutina','Vale','Válidos 12 meses desde la compra. Solo estética a tarifa habitual. Los vales admiten saldo parcial. La limpieza incluye una sesión. Sin acumular promociones. Solicita cita y presenta el código en recepción. Tratamientos sujetos a valoración profesional.','Para desistir de un vale sin usar, comunica tu decisión a recepción en 14 días naturales desde la compra. Indica referencia, fecha, nombre y dirección. Si lo has usado parcialmente, consulta con recepción. Reembolso al medio de pago original. Se mantienen tus derechos legales.','Usamos los datos para gestionar el pedido y su entrega.'],
  ca: ['Condicions de compra','Regals d’estètica','Fins al 6 de gener de 2027. Revisa les quantitats i paga a Stripe. Enviem un codi per regal al correu del comprador un cop confirmat el pagament. Impostos inclosos i lliurament gratuït.','Neteja amb estudi de la pell i rutina','Val','Vàlids 12 mesos des de la compra. Només estètica a tarifa habitual. Els vals admeten saldo parcial. La neteja inclou una sessió. No acumulable amb promocions. Demana cita i presenta el codi a recepció. Tractaments subjectes a valoració professional.','Per desistir d’un val sense utilitzar, comunica la decisió a recepció en 14 dies naturals des de la compra. Indica referència, data, nom i adreça. Si l’has fet servir parcialment, consulta amb recepció. Reemborsament al mitjà de pagament original. Es mantenen els teus drets legals.','Fem servir les dades per gestionar la comanda i el lliurament.'],
  'en-GB':['Terms of purchase','Beauty gifts','Until 6 January 2027. Check quantities and pay via Stripe. Once payment is confirmed, we email the buyer one code per gift. Taxes included and delivery free.','Facial with skin analysis and skincare routine','Voucher','Valid for 12 months from purchase. Standard-rate beauty services only. Vouchers can be used in part. The facial covers one session. Offers cannot be combined. Book ahead and show the code at reception. Treatments require professional assessment.','To withdraw from an unused voucher purchase, notify reception within 14 calendar days of purchase. Include the reference, date, name and address. For partial use contact reception. Refunds use the original payment method. Statutory rights remain unaffected.','We use order details to process and deliver your purchase.'],
  'de-DE':['Kaufbedingungen','Kosmetikgeschenke','Bis 6. Januar 2027. Mengen prüfen und über Stripe bezahlen. Nach Zahlungsbestätigung senden wir pro Geschenk einen Code per E-Mail an den Käufer. Inklusive Steuern und kostenlosem Versand.','Gesichtsreinigung mit Hautanalyse und Pflegeroutine','Gutschein','Ab Kauf 12 Monate gültig. Nur für Kosmetik zum regulären Preis. Teilbeträge sind bei Wertgutscheinen möglich. Die Reinigung umfasst eine Sitzung. Angebote nicht kombinierbar. Termin vereinbaren und Code am Empfang vorzeigen. Fachliche Beurteilung vor der Behandlung erforderlich.','Für den Widerruf eines ungenutzten Gutscheins informieren Sie den Empfang innerhalb von 14 Kalendertagen ab Kauf mit Referenz, Datum, Namen und Anschrift. Bei Teilnutzung an den Empfang wenden. Erstattung über das ursprüngliche Zahlungsmittel. Gesetzliche Rechte bleiben erhalten.','Ihre Daten dienen der Bestellabwicklung und Lieferung.'],
  'fr-FR':['Conditions d’achat','Cadeaux beauté','Jusqu’au 6 janvier 2027. Vérifiez les quantités et payez via Stripe. Après confirmation du paiement, nous envoyons un code par cadeau à l’acheteur par e-mail. Taxes incluses et livraison gratuite.','Nettoyage du visage avec analyse de peau et routine','Bon','Validité de 12 mois après achat. Soins esthétiques au tarif habituel uniquement. Bons utilisables en plusieurs fois. Le nettoyage comprend une séance. Offres non cumulables. Prenez rendez-vous et présentez le code à l’accueil. Soins soumis à évaluation professionnelle.','Pour vous rétracter sur un bon inutilisé, prévenez l’accueil dans les 14 jours calendaires suivant l’achat avec référence, date, nom et adresse. En cas d’utilisation partielle, contactez l’accueil. Remboursement sur le moyen de paiement initial. Vos droits légaux restent garantis.','Vos données servent au traitement et à la livraison de la commande.'],
  'zh-CN':['购买条款','美容礼物','截至2027年1月6日。核对数量后通过 Stripe 付款。确认付款后，每份礼物的兑换码将发送至购买人的电子邮箱。含税，免费发送。','面部清洁含皮肤分析和护理方案','礼券','自购买起有效期12个月。仅适用于原价美容服务。金额礼券可分次使用。清洁限一次。优惠不可叠加。请预约并在前台出示兑换码。护理须经专业评估。','未使用的礼券可在购买后14个自然日内向前台明确提出撤销购买，并注明订单号、日期、姓名和地址。部分使用请联系前台。退款原路退回。法定权利不受影响。','订单信息用于处理订单和交付。'],
  ar:['شروط الشراء','هدايا التجميل','حتى 6 يناير 2027. راجع الكميات وادفع عبر Stripe. بعد تأكيد الدفع نرسل رمزًا لكل هدية إلى بريد المشتري الإلكتروني. السعر يشمل الضرائب والتوصيل مجاني.','تنظيف الوجه مع تحليل البشرة وروتين العناية','قسيمة','صالحة لمدة 12 شهرًا من الشراء لخدمات التجميل بالسعر المعتاد فقط. يمكن استخدام جزء من رصيد القسيمة. التنظيف لجلسة واحدة. لا تجمع العروض. احجز موعدًا وأبرز الرمز في الاستقبال. تخضع العلاجات للتقييم المهني.','للعدول عن شراء قسيمة غير مستخدمة، أبلغ الاستقبال خلال 14 يومًا تقويميًا من الشراء مع ذكر المرجع والتاريخ والاسم والعنوان. عند الاستخدام الجزئي تواصل مع الاستقبال. يتم رد المبلغ بوسيلة الدفع الأصلية مع حفظ حقوقك القانونية.','نستخدم البيانات لمعالجة الطلب وتسليمه.']
};
