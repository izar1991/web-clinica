export function selectCampaign(rows,time) {
 return rows.filter(c=>c.enabled && time>=c.opens && time<c.closes)
   .sort((a,b)=>b.priority-a.priority || a.id.localeCompare(b.id))[0]?.id;
}

export function banners(rows,languages,path){
 const seen=new Set();
 for(const c of rows){
   if(!/^[a-z0-9-]+$/.test(c.id)||seen.has(c.id)||!Number.isFinite(c.priority)||
      !Number.isFinite(c.opens)||!Number.isFinite(c.closes)||c.opens>=c.closes||
      typeof c.enabled!=='boolean'||!c.image||!c.routes.length)throw Error('Campaña inválida '+c.id);
   seen.add(c.id);
   for(const lang of languages){
     const copy=c.copy[lang];
     if(copy?.length!==4||!copy.every(v=>typeof v==='string'&&v.trim())||
        !/^\/[A-Za-z0-9_/-]+\/$/.test(copy[3])||copy[3].includes('//'))throw Error(c.id+' '+lang);
   }
 }
 return rows.filter(c=>c.enabled&&c.routes.includes(path));
}
