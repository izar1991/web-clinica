import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import Stripe from 'stripe';
import {handler,checkoutURL} from './index.mjs';
import {hash,openStore,validUntil} from './store.mjs';
import {active,quote,total,version,goods} from './catalogue.mjs';
import {mailer,message,site} from './mail.mjs';

const random=()=>randomBytes(32).toString('hex');
const input=goods.map(({id})=>({id,n:1}));
const timestamp=Date.parse('2026-12-20T15:00:00+01:00');
test('campaña en hora de Calafell, caducidad por mes natural',()=>{
  assert.equal(active(Date.parse('2026-12-17T22:59:59Z')),false);
  assert(active(Date.parse('2026-12-17T23:00:00Z')));
  assert(active(Date.parse('2027-01-06T22:59:59Z')));
  assert(!active(Date.parse('2027-01-06T23:00:00Z')));
  assert.equal(validUntil(Date.parse('2026-12-31T23:50:00Z')),'2028-01-01');
  assert.equal(validUntil(Date.parse('2028-02-29T10:00:00Z')),'2029-02-28');
});
test('precios y exclusiones, sin importes del navegador',()=>{
  assert.deepEqual(quote(input).map(p=>p.price),[5000,5000,9500,14100,18600]);
  assert.deepEqual(quote(input).map(p=>p.face),[5000,5000,10000,15000,20000]);
  assert.deepEqual(quote(input).map(p=>p.discount),[0,0,5,6,7]);
  assert.equal(total(quote(input)),52200);
  for(const n of [0,-1,'1',NaN,1.5,10,1e15]) assert.throws(()=>quote([{id:'N01',n}]));
  for(const id of ['N03','N04','N09','N10','N11','N12','N13','__proto__'])assert.throws(()=>quote([{id,n:1}]));
  for(const items of [[],[input[0],input[0]],null,[null],[{...input[0],price:1}]])assert.throws(()=>quote(items));
  assert.equal(total(quote([{id:'N07',n:3}])),42300);
});
test('solo Checkout alojado en Stripe',()=>{
  assert(checkoutURL("https://checkout.stripe.com/c/pay/abc"));
  assert(checkoutURL('https://checkout.stripe.com/g/pay/abc'));
  for(const url of ['http://checkout.stripe.com/g/pay/a','https://checkout.stripe.com.invalid/c/pay/a',
    'https://checkout.stripe.com:8011/c/pay/a','https://checkout.stripe.com@evil.invalid/c/pay/a',null])assert(!checkoutURL(url));
});

function setup(file=':memory:') {
  const secret=random(),clock={ms:timestamp};
  const store=openStore(file,secret,false,()=>clock.ms);
  const buyer=random(),key=random(),id=hash(buyer+':'+key);
  const session={id:'cs_test_'+random(),livemode:false,mode:'payment',metadata:{order:id,campaign:version},
    currency:'eur',amount_total:52200,payment_intent:'pi_'+random(),status:'complete',payment_status:'paid',
    customer_details:{email:'test@example.invalid'}};
  const bind=()=>{store.reserve(id,input,'es');store.bind(id,session.id);};
  return {store,buyer,key,id,session,clock,bind,secret};
}

test('relectura del pago y exclusión de cambios de pedido',()=>{
  const {store,id,bind,session}=setup();bind();
  assert.throws(()=>store.reserve(id,[input[0]],'es'));
  assert.throws(()=>store.bind(id,'other'));
  for(const wrong of [{livemode:true},{payment_status:'unpaid'},{currency:'usd'},{amount_total:1},{id:'other'},
    {mode:'setup'},{metadata:{order:id,campaign:'unknown'}},{payment_intent:null}])
    assert.throws(()=>store.fulfill({...session,...wrong},timestamp));
  assert.equal(store.receipt(id).status,'pending');
  assert.equal(store.startMail(id),undefined);
  assert(store.fulfill(session,timestamp));assert(store.fulfill(session,timestamp));
  const mail=store.startMail(id);
  assert.equal(new Set(mail.gifts.map(v=>v.code)).size,5);
  assert(!JSON.stringify(store.receipt(id)).includes('TEST-'));
  assert(!JSON.stringify(mail.row).includes('@'));
  store.close();
});
test('canje parcial exactamente una vez, saldo completo, cita facial indivisible y caducidad',()=>{
  const {store,id,session,clock,bind}=setup();bind();store.fulfill(session,timestamp);
  const [clean,small,medium,large]=store.startMail(id).gifts;
  assert.equal(store.inspect(medium.code).balance,10000);
  assert.throws(()=>store.redeem(clean.code,4900,'FICHA-01'));
  assert.equal(store.redeem(clean.code,5000,'FICHA-01').remaining,0);
  assert.throws(()=>store.redeem(clean.code,5000,'FICHA-02'));
  assert.equal(store.redeem(medium.code,2700,'FICHA-03').remaining,7300);
  assert(store.redeem(medium.code,2700,'FICHA-03').duplicate);
  assert.throws(()=>store.redeem(large.code,2700,'FICHA-03'));
  assert.throws(()=>store.redeem(medium.code,2500,'FICHA-03'));
  assert.throws(()=>store.redeem(medium.code,7301,'FICHA-04'));
  assert.equal(store.redeem(medium.code,7300,'FICHA-04').remaining,0);
  clock.ms=Date.parse('2027-12-20T22:59:59Z');
  assert(store.inspect(small.code).valid);
  clock.ms+=1000;
  assert(!store.inspect(small.code).valid);
  assert.throws(()=>store.redeem(small.code,2000,'FICHA-05'));
  store.close();
});
test('devolución o disputa antes o después del pago',()=>{
  for(const reason of ['refund','dispute']) for(const early of [false,true]) {
    const {store,id,bind,session}=setup();bind();let code;
    if(!early){store.fulfill(session,timestamp);code=store.startMail(id).gifts[1].code;store.redeem(code,10,'TEST-0001');}
    store.block(session.payment_intent,reason);
    assert(!store.fulfill(session,timestamp));
    assert.equal(store.receipt(id).status,'blocked');
    if(code)assert.throws(()=>store.redeem(code,50,'TEST-0002'));
    assert.equal(store.pending()[0].status,'blocked');
    store.close();
  }
});
test('reinicio conserva saldos y evita duplicar correo',()=>{
  const folder=mkdtempSync(join(tmpdir(),'vq-')),file=join(folder,'shop.db');
  try {
    const {store,id,session,secret,bind}=setup(file);bind();store.fulfill(session,timestamp);
    const code=store.startMail(id).gifts[2].code;
    store.finishMail(id,'correo');store.redeem(code,1500,'TEST-0001');store.close();
    assert.throws(()=>openStore(file,secret,true));
    assert.throws(()=>openStore(file,random(),false));
    const s=openStore(file,secret,false,()=>timestamp);
    assert.equal(s.inspect(code).balance,8500);assert.equal(s.startMail(id),undefined);assert.equal(s.receipt(id).sent,true);
    s.close();
  } finally {rmSync(folder,{recursive:true,force:true});}
});

test('correo ES y CA con referencia, saldo nominal y validez, sin destinatarios reales',async()=>{
  const {store,bind,id,session}=setup();bind();store.fulfill(session,timestamp);
  const e=store.startMail(id);
  for(const lang of ['ca','es']) {
    e.row.lang=lang;
    const m=message(e);
    assert(m.html.includes('20/12/2027'));
    assert(m.text.includes('141') && m.text.includes('522'));
    assert(m.html.includes(lang==='ca'?'Neteja':'Limpieza'));
    assert(e.gifts.every(g=>m.html.includes(g.code)));
  }
  let calls=0;
  const send=mailer(random(),'regalos@villaquet.com',async(url,params)=>{
    calls++;assert.equal(url,'https://api.resend.com/emails');assert(!params.body.includes('Bearer'));
    assert.equal(params.headers['idempotency-key'],'gift-'+id);
    return {ok:true,json:async()=>({id:'simulado'})};
  });
  assert.equal(await send('test@example.invalid',e),'simulado');
  await assert.rejects(send('test@example.invalid',e,true));
  assert.equal(calls,1);store.close();
});

test('HTTP local, SDK y firma real, Stripe y correo simulados, errores y reintento',async()=>{
  const {store,buyer,key,id,session,clock}=setup(),secret=random();
  const sdk=new Stripe(random());
  const open={...session,status:'open',payment_status:'unpaid',url:'https://checkout.stripe.com/g/pay/example'};
  let creations=0, deliveries=0, paid=false, enabled=false;
  const stripe={webhooks:sdk.webhooks,checkout:{sessions:{
    create:async(params,options)=>{
      assert.deepEqual(params.allowed_payment_method_types,["card"]);assert(!("payment_method_types" in params));
      creations++;assert.equal(params.line_items.length,5);assert.equal(params.line_items[3].price_data.unit_amount,14100);
      assert.equal(options.idempotencyKey,'vq26-'+id);assert(!params.success_url.includes(key));return open;
    },
    retrieve:async sid=>{assert.equal(sid,session.id);return paid?session:open;},
  }}};
  const mail=async()=>{if(++deliveries===1)throw Error('timeout');return 'mail-test';};
  const server=createServer(handler({stripe,store,mail,secret,live:false,enabled:()=>enabled,now:()=>clock.ms}));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const endpoint='http://127.0.0.1:'+server.address().port+'/gifts/';
  const post=(path,b,headers={})=>fetch(endpoint+path,{method:'POST',headers:{origin:site,'x-gift-buyer':buyer,'content-type':'application/json',...headers},body:JSON.stringify(b)});
  const webhook=(type,object,live=false)=>{
    const event={type,livemode:live,created:timestamp/1000,data:{object}};
    const sig=sdk.webhooks.generateTestHeaderString({payload:JSON.stringify(event),secret});
    return post('webhook',event,{'stripe-signature':sig});
  };
  try {
    const basket={key,lang:'es',items:input,terms:version};
    assert.equal((await post('checkout',basket)).status,503);
    enabled=true;
    assert.equal((await post('checkout',basket,{'x-gift-buyer':''})).status,401);
    assert.equal(creations,0);
    assert.equal((await post('checkout',basket,{origin:'https://example.invalid'})).status,403);
    assert.equal((await post('checkout',{...basket,terms:'old'})).status,422);
    assert.equal((await post('checkout',{...basket,items:[{id:'N10',n:1}]})).status,400);
    assert.equal((await post('checkout',{...basket,price:1})).status,200);
    assert.equal((await post('checkout',basket)).status,200);assert.equal(creations,1);
    assert.equal((await post('webhook',{})).status,400);
    assert.equal((await webhook('checkout.session.completed',session,true)).status,400);
    assert.equal((await post('receipt',{key:random()})).status,404);
    assert.equal((await (await post('receipt',{key})).json()).status,'pending');
    assert.equal((await post('receipt',{key},{'x-gift-buyer':random()})).status,404);
    paid=true;
    assert.equal((await webhook('checkout.session.completed',session)).status,503);
    assert.equal(store.receipt(id).sent,false);
    clock.ms+=31000;
    assert.equal((await webhook('checkout.session.completed',session)).status,200);
    assert.equal((await webhook('checkout.session.completed',session)).status,200);
    assert.equal(deliveries,2);
    const found=await (await post('receipt',{key})).json();
    assert(found.sent && !found.gifts);
    assert.equal((await webhook('charge.refunded',session)).status,200);
    assert.equal(store.receipt(id).status,'blocked');
    clock.ms=Date.parse('2027-01-07T00:00:00+01:00');
    assert.equal((await post('checkout',basket)).status,410);
  } finally {await new Promise(r=>server.close(r));store.close();}
});

test('El proxy rechaza la compra anónima, cabeceras inventadas y origen ajeno',async()=>{
  const {forwardGiftRequest}=await import('./forward.mjs');
  const server=createServer((req,res)=>forwardGiftRequest(req,res,()=>null));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try{
    for(const path of ['checkout','receipt']){
      for(const origin of [site,'https://example.invalid']){
        const r=await fetch('http://127.0.0.1:'+server.address().port+'/gifts/'+path,{
          method:'POST',headers:{origin,'x-gift-buyer':random()},body:'{}'});
        assert.equal(r.status,origin===site?401:403);
        if(origin===site)assert.equal(r.headers.get('access-control-allow-credentials'),'true');
      }
    }
  }finally{await new Promise(resolve=>server.close(resolve))}
});
