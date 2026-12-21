import {chromium} from 'playwright-core';
import {existsSync,readdirSync} from 'node:fs';
import {resolve,sep} from 'node:path';
import {isDeepStrictEqual} from 'node:util';

const locales=['es','ca','en-GB','de-DE','fr-FR','zh-CN','ar'];
const root=resolve('dist');
const prefix=l=>l==='es'?'':'/'+l;
const files=readdirSync(root,{recursive:true}).filter(f=>f.endsWith('index.html'));
const paths=new Set(files.map(f=>'/'+f.replace(/index\.html$/,'').replace(/^(ca|en-GB|de-DE|fr-FR|zh-CN|ar)\//,'')));
const global=process.argv.includes('--all');
const audit=global?[...paths]:['/','/condiciones/','/mutuas/',...['limpieza-facial','peeling-quimico','tratamientos-corporales'].map(s=>'/servicios/estetica/'+s+'/')];
const errors=[];
const chrome=await chromium.launch({channel:'chrome',headless:true});
let count=0;
try {
 for(const width of [375,1440]){
  const context=await chrome.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});
  await context.route('**/*',async r=>{
    const url=new URL(r.request().url());
    const path=resolve(root,'.'+decodeURIComponent(url.pathname)+(url.pathname.endsWith('/')?'index.html':''));
    if(url.origin!=='https://clinic.invalid'||!path.startsWith(root+sep)||!existsSync(path)||!['document','stylesheet','font','script'].includes(r.request().resourceType()))return r.abort();
    return r.fulfill({path});
  });
  const page=await context.newPage();
  for(const path of audit){
   let reference;
   for(const lang of locales){
    const url=prefix(lang)+path, id=width+' '+url;
    if(!existsSync(root+url+'index.html')){errors.push(id+' falta la página');continue}
    await page.goto('https://clinic.invalid'+url);
    await page.addStyleTag({content:'*,*::after,*::before{transition:none!important;animation:none!important}'});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    if(path==='/'){
      const campaigns=await page.locator('[data-campaign]').evaluateAll(nodes=>nodes.map(el=>({
        visible:!el.hidden,id:el.dataset.campaign,from:Number(el.dataset.opens),until:Number(el.dataset.closes),
        priority:Number(el.dataset.priority),url:el.querySelector('a').pathname
      })));
      for(const row of campaigns)if(!existsSync(root+row.url+'index.html'))errors.push(id+' campaña sin destino');
      const current=await page.evaluate(()=>Date.now());
      const choice=campaigns.filter(c=>c.from<=current&&current<c.until).sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id))[0];
      if(campaigns.some(c=>c.visible!==(choice?.id===c.id)))errors.push(id+' visibilidad campaña');
      if(await page.locator('#mutuas img[alt="Alan"]').count()!==1)errors.push(id+' logo Alan ausente');
      const alan=page.locator('#mutuas img[alt="Alan"]');
      const now=await page.evaluate(()=>Date.now());
      if(await alan.isVisible()!==(now<Date.parse('2026-12-31T23:00:00Z')))errors.push(id+' fecha Alan');
      if(await page.locator('main > section:nth-of-type(1)#inicio ~ section:nth-of-type(2)#mutuas ~ section:nth-of-type(3)#nosotros').count()!==1)errors.push(id+' orden mutuas');
      if(!await page.locator('#mutuas a[href="'+prefix(lang)+'/mutuas/#dkv"] img[alt="IMQ"]').count())errors.push(id+' IMQ');
    }
    if(path==='/mutuas/'){
      const search=page.locator('#insurance-search');
      await search.fill('Alan');
      if(await page.locator('.plans article:visible').count()!==1||!await page.locator('#dkv').isVisible())errors.push(id+' filtro Alan');
      await search.fill('');
    }
    const data=await page.evaluate(async()=>{
      await document.fonts.ready;
      const doc=document.documentElement;
      const items=[...document.querySelectorAll('header,header *,main,main *,footer,footer *,[data-campaign], [data-campaign] *')].filter(n=>!n.closest('script,style,svg,noscript'));
      const style=n=>{
        const s=getComputedStyle(n);
        return ['display','visibility','position','color','backgroundColor','fontFamily','fontSize','fontWeight','lineHeight','borderRadius','paddingBlock','paddingInline','gap','flexDirection','justifyContent','alignItems'].map(k=>s[k]).join('|');
      };
      return {lang:doc.lang,dir:doc.dir,overflow:doc.scrollWidth>innerWidth+1,
        title:document.title,main:!!document.querySelector('main h1'),
        structure:items.map(n=>[n.tagName,n.id,n.className]),
        slots:items.map(n=>[...n.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())),
        controls:items.map(n=>[n.getAttribute('href')?.replace(/^\/(ca|en-GB|de-DE|fr-FR|zh-CN|ar)\//,'/').replace(/\?.*/,'')||'',n.getAttribute('src'),n.dataset.sku,n.dataset.campaign,n.hasAttribute('aria-label')]),
        styles:items.map(style),
        numbers:[...document.querySelectorAll('main,main *')].filter(n=>!n.closest('script,style')).flatMap(n=>[...n.childNodes].filter(v=>v.nodeType===3).map(v=>v.textContent).join(" ").normalize('NFKC').replace(/(\d+)年(\d+)月(\d+)日/g,(_,y,m,d)=>[y,m,d].join(' ')).replace(/\benero\b|\bgener\b|January|Januar\b|janvier|يناير/gi,' 1 ').replace(/diciembre|desembre|December|Dezember|décembre|ديسمبر/gi,' 12 ').replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).match(/\d+/g)||[]).filter(n=>n!=='00').sort(),
        copies:items.map(n=>[...n.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim())
      };
    });
    if(path==='/mutuas/'){
      await page.goto('https://clinic.invalid'+url+'#dkv');
      const offer=page.locator('#dkv .club-link');
      await offer.waitFor({state:'visible',timeout:4000});
      if(!await page.locator('#dkv:target').count()||await offer.getAttribute('href')!==prefix(lang)+'/ClubCSV/'||
         !await offer.locator('strong').textContent()||await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))
        errors.push(id+' enlace de DKV a Club CSV');
      await offer.click({timeout:4000});
      if(new URL(page.url()).pathname!==prefix(lang)+'/ClubCSV/')errors.push(id+' destino Club CSV');
    }
    count++;
    if(data.lang!==lang||data.dir!==(lang==='ar'?'rtl':'ltr')||!data.title||!data.main||data.overflow)errors.push(id+' idioma, dirección, h1, título o desbordamiento '+JSON.stringify([data.lang,data.dir,data.main,data.overflow]));
    if(lang==='es'){reference=data;continue}
    if(!reference)continue;
    for(const k of ['structure','slots','controls','styles','numbers']){
      const first=reference[k].findIndex((v,i)=>!isDeepStrictEqual(v,data[k][i]));
      if(first!==-1||reference[k].length!==data[k].length){
       if(k==='numbers')console.log(id,reference[k].join(','),data[k].join(','));
       if(k==='styles')console.log(id,reference[k][first],data[k][first]);
       errors.push(id+' '+k+' #'+first+' '+JSON.stringify(reference.structure[first])+' '+JSON.stringify(data.structure[first]));}
    }
    const stale=data.copies.findIndex((s,i)=>s.length>55&&!['ADDRESS'].includes(data.structure[i][0])&&s===reference.copies[i]&&!s.startsWith('«')&&!s.includes('Carrer Molí')&&!s.includes('B21760129')&&!s.includes('Clínica Segur de Calafell')&&!s.includes('B217')&&!s.includes('Molí del Blanquet')&&!s.includes('Línea Directa Salud')&&!s.includes('Catalana Occidente'));
    if(stale>=0)errors.push(id+' revisar traducción #'+stale);
   }
  }
  await context.close();
 }
} finally {await chrome.close()}
console.log(count+' vistas, '+errors.length+' diferencias');
for(const e of errors)console.log(e);
if(errors.length)process.exitCode=1;
