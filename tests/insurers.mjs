import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {parse} from 'parse5';
import test from 'node:test';

const destinations={adeslas:'adeslas',dkv:'dkv',asisa:'asisa',fiatc:'fiatc',occident:'occident',mgc:'mgc',mutuacat:'mutuacat',imq:'dkv',vivaz:'dkv',linea:'dkv',alan:'dkv',globality:'dkv',afemefa:'dkv'};
const attr=(node,key)=>node?.attrs?.find(a=>a.name===key)?.value;
function* walk(node){
  yield node;
  for(const child of node.childNodes||[])yield* walk(child);
}
const files=readdirSync('dist',{recursive:true}).filter(file=>file.endsWith('index.html'));
for(const locale of ['','ca/','en-GB/','fr-FR/','ar/','de-DE/','zh-CN/']){
 test('Logos, enlaces y Club CSV '+(locale||'es'),()=>{
  let linked=0;
  const coverage=locale+'mutuas/index.html';
  const html=readFileSync('dist/'+coverage,'utf8');
  assert(existsSync('dist/'+locale+'ClubCSV/index.html'));
  const fmt=new Intl.NumberFormat(locale.slice(0,-1)||'es',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2});
  for(const n of [33.25,399,469])assert(html.includes(fmt.format(n)));
  const cards=[...walk(parse(html))].filter(n=>n.tagName==='article').map(n=>attr(n,'id'));
  for(const file of files.filter(f=>f.startsWith(locale)&&/^(index|mutuas\/|servicios\/)/.test(f.slice(locale.length)))){
   const content=readFileSync('dist/'+file,'utf8');
   if(!content.includes('/images/mutuas/') && file.includes('servicios/'))continue;
   const brands=new Set();
   for(const node of walk(parse(content))){
    if(attr(node,'class')==='club-comparison')assert.equal(attr(node,'href'),'/'+locale+'ClubCSV/');
    const src=attr(node,'src');
    if(!src?.startsWith('/images/mutuas/'))continue;
    assert(existsSync('dist'+src));
    const key=src.split('/').pop().split('-')[0];
    const group=destinations[key];
    assert(cards.includes(group));
    assert.equal(attr(node.parentNode,'href'),'/'+locale+'mutuas/#'+group,file+' '+key);
    brands.add(key);
    if(file.includes('servicios/'))linked++;
   }
   if(!file.includes('servicios/'))assert.equal(brands.size,13);
  }
  assert(linked>0);
 });
}
