import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectCampaign,banners} from '../src/campaigns.mjs';
import {alanActive,brands,networks,services} from '../src/data/networks.mjs';
const a={id:'a',priority:0,enabled:true,opens:100,closes:200,image:'/a.jpg',routes:[''],copy:{es:['uno','dos','tres','/regalos/']}};
test('Programación, prioridad y cierre sin solapamiento',()=>{
 const rows=[a,{...a,id:'b',priority:1,opens:125,closes:180},{...a,id:'c',priority:3,enabled:false}];
 assert.deepEqual([99,100,124,125,179,180,200].map(t=>selectCampaign(rows,t)),[undefined,'a','a','b','b','a',undefined]);
 assert.equal(banners(rows,['es'],'').length,2);
 assert.equal(banners(rows,['es'],'otro').length,0);
 assert.throws(()=>banners([a],['es','ca'],''));
 assert.throws(()=>banners([a,a],['es'],''));
 assert.throws(()=>banners([{...a,closes:99}],['es'],''));
});
test('Alan cambia a medianoche de Calafell y las submarcas pertenecen a su red',()=>{
 assert(alanActive(Date.parse('2026-12-31T22:59:59Z')));
 assert(!alanActive(Date.parse('2026-12-31T23:00:00Z')));
 for(const name of ['Alan','IMQ','Vivaz','Línea Directa Salud','Allianz Salud','Globality','Afemefa'])assert.equal(brands.find(b=>b.name===name).id,'dkv');
 assert.equal(networks.length,8);
 for(const n of networks){
   assert.equal(new Set(n.services).size,n.services.length);
   for(const c of n.services)assert(services[c]);
   for(const c of n.authorization||'')assert(n.services.includes(c));
 }
 assert(!networks.find(n=>n.id==='dkv').services.includes('f'));
});
test('La imagen y el nombre de MGC coinciden en todas las páginas',async()=>{
 const {readFile,readdir}=await import('node:fs/promises');
 const clinic=JSON.parse(await readFile('src/data/clinic.json','utf8'));
 assert.equal(clinic.mutuas.find(m=>m.name==='MGC Mútua').file,'mgc-mutua.webp');
 for(const path of (await readdir('dist',{recursive:true})).filter(f=>f.endsWith('.html'))){
   const html=await readFile('dist/'+path,'utf8');
   assert(!/granollers/i.test(html),path);
   if(/^(ca\/|en-GB\/|de-DE\/|fr-FR\/|zh-CN\/|ar\/)?index.html$/.test(path)){
     for(const file of ['mgc-mutua.webp','globality-seguro-salud.webp','afemefa-seguro-salud.png','alan-seguro-salud.webp'])assert(html.includes(file),path+' '+file);
   }
 }
});
