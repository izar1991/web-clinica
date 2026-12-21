import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {version,opens} from '../server/gifts/catalogue.mjs';
import {existsSync} from 'node:fs';
const browser=await chromium.launch({channel:'chrome'});
const site='https://www.villaquet.com';
try {
 for(const [lang,width] of [['/',375],['/ca/',1440]]){
  const page=await browser.newPage({viewport:{width,height:820},serviceWorkers:'block'});
  page.setDefaultTimeout(5000);
  await page.clock.setFixedTime(new Date(opens+3600000));
  let signed=false,checkout=0;
  await page.route('**/*',r=>{
   const req=r.request(),url=new URL(req.url());
   if(url.origin===site){
     const path='dist'+url.pathname+(url.pathname.endsWith('/')?'index.html':'');
     if(existsSync(path))return r.fulfill({path});
   }
   if(url.origin==='https://acceso.villaquet.com'){
    const headers={'access-control-allow-origin':site,'access-control-allow-credentials':'true','access-control-allow-headers':'content-type'};
    const reply=(json,status=200)=>r.fulfill({json,headers,status});
    if(req.method()==='OPTIONS')return reply({});
    switch(url.pathname){
      case '/auth/session':return reply(signed?{level:1,user:{name:'Demo',email:'demo@example.invalid'}}:{level:0});
      case '/auth/request':return reply({ok:true});
      case '/auth/verify':signed=true;return reply({ok:true});
      case '/gifts/status':return reply({version,open:true});
      case '/gifts/checkout':
       checkout++;
       assert(signed);
       assert.deepEqual(req.postDataJSON().items,[{id:'N06',n:1}]);
       return reply({},401);
    }
   }
   return r.abort();
  });
  await page.goto(site+lang);
  const dismiss=async()=>{if(await page.locator('#cookie-reject-btn').isVisible())await page.locator('#cookie-reject-btn').click()};
  await dismiss();
  assert(await page.locator('[data-patient-nav]').isVisible());
  await page.locator('[data-cart-link]').click();
  await dismiss();
  await page.locator('[data-sku="N06"] [data-step="1"]').click();
  assert.equal(await page.locator('[data-count]').innerText(),'1');
  assert(!await page.locator('.pay').isVisible());
  await page.locator('[data-sign-in]').click();
  await page.fill('#email','demo@example.invalid');
  await page.click('#request-code button');
  await page.fill('#otp','000000');
  await page.click('#verify-code button[type="submit"]');
  await page.waitForURL(site+lang+'navidad/');
  await page.locator('#terms').waitFor();
  assert.equal(checkout,0);
  assert.equal(await page.locator('[data-count]').innerText(),'1');
  assert(await page.locator('.pay').isDisabled());
  await page.check('#terms');
  await page.click('.pay');
  await page.waitForURL('**/acceso/**');
  assert.equal(checkout,1);
  console.log(lang,width,'OK');
 }
} finally {await browser.close()}
