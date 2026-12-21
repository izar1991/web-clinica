import fs from 'node:fs';
import assert from 'node:assert/strict';
const base='https://www.villaquet.com';
const urls=[...fs.readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const pages=new Map();
const errors=[];
for(const u of urls){
 const h=fs.readFileSync('dist'+new URL(u).pathname+'index.html','utf8');
 const tags=[...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
 const alt=new Map(tags.map(m=>[m[1],m[2]]));
 if(!h.includes('rel="canonical" href="'+u+'"'))errors.push(['canonical',u]);
 if(!h.includes('property="og:url" content="'+u+'"'))errors.push(['og',u]);
 if(!h.includes('<h1')||!h.includes('<title>'))errors.push(['title',u]);
 for(const x of h.matchAll(/<a\b[^>]*?\shref="(\/[^"?#\s]*)/g)){
   if(!x[1].endsWith('/')&&urls.includes(base+x[1]+'/'))errors.push(['redirect',u,x[1]]);
 }
 pages.set(u,alt);
}
for(const [u,alt] of pages){
 if(!alt.has('x-default'))errors.push(['default',u]);
 for(const v of alt.values()){
  if(!pages.has(v)||![...pages.get(v).values()].includes(u))errors.push(['alternate',u,v]);
 }
}
console.log(pages.size,'páginas',errors.length,'incidencias',errors.slice(0,4));
assert.equal(errors.length,0);

for (const prefix of ['', '/ca']) {
 const guide = base + prefix + '/servicios/estetica/peeling-quimico/';
 assert(pages.has(guide));
 assert(pages.get(guide).has('ca') && pages.get(guide).has('es'));
 assert(!pages.has(base + prefix + '/servicios/nutricion/obesidad/'));
 const body=fs.readFileSync('dist'+prefix+'/servicios/estetica/index.html','utf8');
 assert(body.includes('href="'+prefix+'/servicios/estetica/peeling-quimico/"'));
}
assert(!pages.has(base+'/acceso/'));

// Prices are deliberately public only for the approved treatments and routes.
const languages=['es','ca','en-GB','de-DE','fr-FR','zh-CN','ar'];
const guides=['limpieza-facial','peeling-quimico','tratamientos-corporales'];
for (const lang of languages) {
 const prefix=lang==='es'?'':'/'+lang;
 const read=path=>fs.readFileSync('dist'+prefix+path+'index.html','utf8');
 const path='/servicios/estetica/';
 const catalog=read(path);
 const prices=html=>[...html.matchAll(/data-facial="p\d+">(\d+) €<\/span>/g)].map(m=>Number(m[1]));
 assert.deepEqual(prices(catalog),[50,60,60,80,100,90,110]);
 assert(catalog.includes('data-amount="p'+String(({es:98,ca:149})[lang]??200).padStart(4,'0')+'"'));
 for (const [i,slug] of guides.entries()){
   const route=path+slug+'/';
   const html=read(route);
   for(const source of [read('/'),catalog])assert(source.includes('href="'+prefix+route+'"'));
   assert.deepEqual(prices(html),[[50,60,60,80],[100,90,110,60,80],[]][i]);
   assert(html.includes('https://wa.me/34877643360?text=') && html.includes('tel:+34877643360'));
   assert(html.includes('"@type":"Service"') && html.includes('"@type":"BreadcrumbList"'));
   assert(!html.includes('[[VQ'));
   for(const locale of languages) assert(pages.get(base+prefix+route)?.has(locale));
 }
}
for(const url of urls){
 const route=new URL(url).pathname;
 if(!/\/servicios\/estetica\/(?:limpieza-facial\/|peeling-quimico\/)?$/.test(route))
   assert(!fs.readFileSync('dist'+route+'index.html','utf8').includes('data-facial='),route);
}

// A campaign fragment must land on the advertised service. The CTA must mention
// that service in the user's language without passing tracking or patient data.
for (const lang of languages) {
 const prefix=lang==='es'?'':'/'+lang;
 for(const [slug,anchors] of [
   ['tratamientos-corporales',['maderoterapia','depilacion-laser']],
   ['limpieza-facial',['radiofrecuencia-facial','dermapen']],
   ['peeling-quimico',['biorepeel','radiofrecuencia-facial','dermapen']],
 ]){
   const html=fs.readFileSync('dist'+prefix+'/servicios/estetica/'+slug+'/index.html','utf8');
   for (const id of anchors) {
     const parts=html.split('id="'+id+'"');
     assert.equal(parts.length,2,lang+' '+slug+' '+id);
     const block=parts[1].split('</section>')[0];
     const title=block.match(/<h2[^>]*>([^<]+)<\/h2>/)?.[1];
     const href=block.match(/href="(https:\/\/wa\.me\/34877643360\?text=[^"]+)"/)?.[1];
     assert(title && href,id);
     const url=new URL(href);
     assert.deepEqual([...url.searchParams.keys()],['text']);
     assert(url.searchParams.get('text').endsWith(' · '+title));
     if(id==='radiofrecuencia-facial') assert.deepEqual(block.match(/data-facial="[^"]+">\d+ €/g),['data-facial="p0099">60 €']);
     if(id==='dermapen') assert.deepEqual(block.match(/data-facial="[^"]+">\d+ €/g),['data-facial="p0102">80 €']);
   }
 }
}
