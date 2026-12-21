import {opens,closes} from '../../server/gifts/catalogue.mjs';
import poster from '../assets/navidad/regalo.webp';

export const languages=['es','ca','en-GB','de-DE','fr-FR','zh-CN','ar'];
export const campaigns=[{
 id:'navidad-2026', enabled:true, priority:10, opens, closes,
 routes:['','servicios/estetica','servicios/estetica/peeling-quimico'],
 image:poster.src,
 copy:{
  es:['Esta Navidad, regala tiempo para cuidarse','Limpieza facial y hasta un 7 % de descuento en vales de estética seleccionados.','Carrito','/navidad/'],
  ca:['Aquest Nadal, regala temps per cuidar-se','Neteja facial i fins a un 7 % de descompte en vals d’estètica seleccionats.','Cistella','/ca/navidad/'],
  'en-GB':['Give the gift of time this Christmas','Facial cleansing and up to 7% off selected beauty vouchers.','Basket (ES)','/navidad/'],
  'de-DE':['Zu Weihnachten Zeit für sich schenken','Gesichtsreinigung und bis zu 7 % Rabatt auf ausgewählte Kosmetikgutscheine.','Warenkorb (ES)','/navidad/'],
  'fr-FR':['À Noël, offrez du temps pour soi','Nettoyage du visage et jusqu’à 7 % de réduction sur certains bons beauté.','Panier (ES)','/navidad/'],
  'zh-CN':['圣诞节，送一份呵护','面部清洁及精选美容礼券，礼券最高优惠 7%。','购物车（西语）','/navidad/'],
  ar:['أهدِ لحظة عناية في عيد الميلاد','تنظيف البشرة وخصم يصل إلى 7٪ على قسائم تجميل مختارة.','السلة (بالإسبانية)','/navidad/']
 }
}];
