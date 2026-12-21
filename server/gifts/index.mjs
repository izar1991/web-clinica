import Stripe from 'stripe';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import {readFileSync,existsSync} from 'node:fs';
import {hash,openStore} from './store.mjs';
import {active,quote,total,version,productName,closes} from './catalogue.mjs';
import {site,mailer} from './mail.mjs';

export const permitted = new Set(['/gifts/checkout','/gifts/receipt','/gifts/webhook','/gifts/status']);
const orderKey = value => typeof value==='string' && /^[a-f0-9]{64}$/.test(value);
export const checkoutURL = url => {
  try {
    const dest=new URL(url);
    return dest.origin==='https://checkout.stripe.com' && !dest.username && !dest.password && ['/c/pay/','/g/pay/'].some(prefix=>dest.pathname.startsWith(prefix));
  } catch {return false;}
};

export function parameters(id,cart,lang,created) {
  const ca=lang==='ca',page=site+(ca?'/ca':'')+'/navidad/';
  const expiry=Math.floor(created/1000)+1860;
  if (expiry>closes/1000+1860) throw Error('ended');
  return {
    mode:'payment',allowed_payment_method_types:['card'],locale:ca?'auto':'es',
    line_items:cart.map(x=>({quantity:x.n,price_data:{currency:'eur',unit_amount:x.price,
      product_data:{name:'Villaquet · '+productName(x,ca)}}})),
    metadata:{order:id,campaign:version},payment_intent_data:{metadata:{campaign:version,order:id}},
    expires_at:expiry,
    success_url:page+'?gift=return#carrito',cancel_url:page+'?gift=cancel#carrito',
    custom_text:{submit:{message:ca?'Rebràs el regal per correu. Vàlid 12 mesos en estètica a Calafell.':
       'Recibirás tu regalo por correo. Válido 12 meses en estética en Calafell.'}},
  };
}

export function handler({stripe,store,mail,secret,live,enabled=()=>false,now=Date.now}) {
  if (typeof live!=='boolean') throw Error('mode');
  const limits=new Map();
  function limit(key,max) {
    const current=now(), window=60*1000;
    for (const [k,v] of limits) if (v.until<=current) limits.delete(k);
    if (!limits.has(key)) {
      if(limits.size>2500) return true;
      limits.set(key,{n:0,until:current+window});
    }
    const v=limits.get(key);
    return ++v.n>max;
  }
  async function settle(s,at) {
    const id=s.metadata?.order;
    if (!orderKey(id) || s.metadata.campaign!==version) return;
    if (!store.fulfill(s,at)) return;
    if (store.receipt(id).sent) return;
    const envelope=store.startMail(id);
    if (!envelope) throw Error('delivery pending');
    const email=s.customer_details?.email;
    if (!live && !email?.endsWith('.invalid')) throw Error('sandbox recipient');
    const mailId=await mail(email,envelope);
    store.finishMail(id,mailId);
  }
  return async (req,res)=>{
    const done=(code,data={})=>{
      res.writeHead(code,{'content-type':'application/json; charset=utf-8','cache-control':'private, no-store',
        'x-content-type-options':'nosniff','referrer-policy':'no-referrer'});
      res.end(JSON.stringify(data));
    };
    if (!permitted.has(req.url)) return done(404);
    const hook=req.url==='/gifts/webhook';
    if (!hook) {
      if (req.headers.origin!==site) return done(403);
      res.setHeader('Access-Control-Allow-Origin',site);
      res.setHeader('Vary','Origin');
      res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers','Content-Type');
      if(req.method==='OPTIONS')return done(204);
    }
    if(req.method!=='POST')return done(405);
    if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return done(415);
    if(!hook) {
      const ip=req.headers['cf-connecting-ip'] || req.socket.remoteAddress;
      const isBuy=req.url==='/gifts/checkout';
      if (limit(req.url+ip,isBuy?8:60) || limit('all'+req.url,isBuy?100:900)) return done(429);
    }
    try {
      const buffers=[]; let size=0;
      for await(const buf of req) {
        size+=buf.length;
        if(size>(hook?262144:2048))return done(413);
        buffers.push(buf);
      }
      const raw=Buffer.concat(buffers);
      if(hook) {
        if(!secret)return done(503);
        let event;
        try {event=stripe.webhooks.constructEvent(raw,req.headers['stripe-signature'],secret,300);}
        catch {return done(400);}
        if(event.livemode!==live)return done(400);
        const object=event.data.object;
        if(['charge.refunded','charge.dispute.created'].includes(event.type) && object.payment_intent) {
          store.block(object.payment_intent,event.type==='charge.refunded'?'refund':'dispute');
        }
        if(['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type)
            && object.metadata?.campaign===version && object.payment_status==='paid') {
          const order=store.order(object.metadata.order);
          if(!order || !order.session)return done(503);
          if(order.session!==object.id)return done(400);
          const fresh=await stripe.checkout.sessions.retrieve(order.session);
          if(fresh.id!==order.session || fresh.metadata?.order!==order.id || fresh.metadata.campaign!==version)return done(502);
          await settle(fresh,event.created*1000);
        }
        return done(200,{received:true});
      }
      let body;
      try{body=JSON.parse(raw);}catch{return done(400);}
      if (req.url==='/gifts/status') return done(200,{version,open:!!(enabled()&&active(now())&&secret&&stripe&&mail)});
      if (!body||!orderKey(body.key)) return done(400);
      // La red interna recibe el identificador opaco del proxy, nunca la cookie.
      const buyer=req.headers['x-gift-buyer'];
      if(!orderKey(buyer))return done(401);
      const id=hash(buyer+':'+body.key);
      if (req.url==='/gifts/receipt') {
        const row=store.order(id);
        if (!row) return done(404);
        if (row.session && (row.status==='pending' || (row.status==='paid'&&!row.mail_id))) {
          const s=await stripe.checkout.sessions.retrieve(row.session);
          if (s.id!==row.session || s.metadata?.order!==id || s.metadata.campaign!==version) return done(502);
          if (s.payment_status==='paid') await settle(s,row.paid_at || now());
          else if (s.status==='expired')return done(200,{status:'expired'});
        }
        return done(200,store.receipt(id));
      }
      if (!active(now()))return done(410);
      if (!enabled()||!secret||!stripe||!mail)return done(503);
      if(body.terms!==version || !['ca','es'].includes(body.lang))return done(422);
      let cart;
      try{cart=quote(body.items);}catch{return done(400);}
      let row;
      try{row=store.reserve(id,body.items,body.lang);}catch{return done(409);}
      const session=row.session
        ? await stripe.checkout.sessions.retrieve(row.session)
        : await stripe.checkout.sessions.create(parameters(id,cart,body.lang,row.created),{idempotencyKey:'vq26-'+id});
      if(session.livemode!==live || session.metadata?.order!==id || session.metadata?.campaign!==version ||
         session.mode!=='payment'||session.currency!=='eur'||session.amount_total!==total(cart) ||
         session.status!=='open'||session.payment_status!=='unpaid'||!checkoutURL(session.url))return done(409);
      store.bind(id,session.id);
      return done(200,{url:session.url});
    } catch {return done(503,{error:'retry'});}
  };
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  process.umask(0o077);
  const read=name=>readFileSync('/run/private/'+name,'utf8').trim();
  const key=read('stripe'),secret=read('webhook');
  if (!key.startsWith('rk_live_') || !secret.startsWith('whsec_') || process.env.NODE_ENV!=='production')throw Error('configuration');
  const store=openStore('/data/gifts.sqlite',read('codes'),true);
  store.forgetOld();
  const stripe=new Stripe(key,{timeout:8500,maxNetworkRetries:1});
  const mail=mailer(read('sender'),read('from'));
  const server=createServer({requestTimeout:15000,headersTimeout:9000,maxHeaderSize:8192},
    handler({stripe,store,mail,secret,live:true,enabled:()=>existsSync('/data/sales-enabled')}));
  server.listen(8791,'0.0.0.0');
  process.on('SIGTERM',()=>server.close(()=>{store.close();process.exit(0);}));
}
