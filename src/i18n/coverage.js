// Translations for the coverage button and the reception contact card it opens.
const coverage = {
  es: ['Consultar cobertura', 'Consulta con recepción sobre tu cobertura', 'Antes de reservar, dinos qué seguro tienes y qué consulta o prueba necesitas. Te ayudaremos a comprobar si tu póliza la cubre.'],
  ca: ['Consultar la cobertura', 'Consulta la cobertura amb recepció', 'Abans de reservar, digues-nos quina mútua tens i quina visita o prova necessites. T’ajudarem a comprovar si la teva pòlissa la cobreix.'],
  'en-GB': ['Check your cover', 'Check your cover with reception', 'Before booking, tell us who your insurer is and which appointment or test you need. We can help you check whether your policy covers it.'],
  'de-DE': ['Versicherungsschutz prüfen', 'Versicherungsschutz mit der Rezeption klären', 'Teilen Sie uns vor der Buchung mit, bei wem Sie versichert sind und welche Untersuchung oder welchen Termin Sie benötigen. Wir helfen Ihnen zu klären, ob Ihre Versicherung die Leistung abdeckt.'],
  'fr-FR': ['Vérifier ma couverture', 'Vérifiez votre couverture auprès de l’accueil', 'Avant de prendre rendez-vous, indiquez-nous votre organisme d’assurance et la consultation ou l’examen dont vous avez besoin. Nous vous aiderons à vérifier si votre contrat le couvre.'],
  'zh-CN': ['查询保险保障范围', '向前台查询保险保障范围', '预约前，请告诉我们您的保险公司以及您需要的门诊或检查。我们会协助您确认保单是否涵盖该项目。'],
  ar: ['تحقّق من التغطية التأمينية', 'تحقّق من التغطية التأمينية مع قسم الاستقبال', 'قبل الحجز، أخبرنا باسم شركة التأمين ونوع الزيارة أو الفحص الذي تحتاج إليه. سنساعدك في التحقّق مما إذا كانت وثيقتك تغطّيه.'],
};

// Update this revision when changing the navigation assets or the coverage destination.
export const navigationRevision = '20261221-nav2';
export const coverageContactId = 'contacte-mutues';
export const coverageContactUrl = (localeBase) => `${localeBase}reservar-cita/?v=${navigationRevision}#${coverageContactId}`;
export const getCoverageText = (locale) => coverage[locale] || coverage.es;
