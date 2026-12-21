import {randomBytes} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {openStore, hash} from './store.mjs';
import {mailer} from './mail.mjs';
import {version} from './catalogue.mjs';

const read = file=>readFileSync('/run/private/'+file,'utf8').trim();
const store=openStore(':memory:',randomBytes(32).toString('hex'),false);
const id=hash(version+'-sample-01');
store.reserve(id,[{id:'N01',n:1},{id:'N07',n:1}],'es');
store.bind(id,'demo');
store.fulfill({id:'demo',mode:'payment',metadata:{order:id,campaign:version},status:'complete',
  payment_status:'paid',livemode:false,amount_total:19100,currency:'eur',payment_intent:'pi_sample'}, Date.now());
const envelope=store.startMail(id);
envelope.gifts.forEach(item=>{item.code='MUESTRA · SIN VALOR';});
envelope.row.expires='2027-12-20';
const mail=mailer(read('sender'),read('from'));
try {
  const internalRef=await mail('info@villaquet.com',envelope,true);
  console.log('Email de muestra aceptado',!!internalRef);
} finally { store.close(); }
