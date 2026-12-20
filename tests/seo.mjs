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
