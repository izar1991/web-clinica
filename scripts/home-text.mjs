import {parseFragment,serialize} from 'parse5';
export function transform(html,t,locale='es'){
 const doc=parseFragment(html);
 function visit(n){
  if(['script','style','svg'].includes(n.tagName))return;
  if(n.attrs?.some(a=>['data-translated','data-club-payments'].includes(a.name)))return;
  for(const a of n.attrs||[])if(a.name==='href'&&locale!=='es'&&/^\/(servicios|reservar-cita|Equipoyservicios|ClubCSV)\b/.test(a.value))a.value='/'+locale+a.value;
  const translate=s=>s.replace(/^(\s*)(.*?)(\s*)$/s,(_,a,v,b)=>a+(/[a-zá-úñ]/i.test(v)&&!v.includes('@')&&!v.startsWith('http')?t(v):v)+b);
  if(n.nodeName==='#text'&&n.value.includes('[[VQ')){
    n.value=n.value.split(/(\[\[VQp\d+\]\])/).map(x=>x.startsWith('[[VQ')?x:translate(x)).join('');
    return;
  }
  if(n.nodeName==='#text')n.value=translate(n.value);
  for(const a of n.attrs||[])if(['alt','aria-label','title','placeholder'].includes(a.name))a.value=translate(a.value);
  n.childNodes?.forEach(visit);
 }
 visit(doc);return serialize(doc);
}
