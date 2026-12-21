import {readFileSync} from 'node:fs';
import {openStore} from './store.mjs';
const store=openStore('/data/gifts.sqlite',readFileSync('/run/private/codes','utf8').trim(),true);
try {
  const [action,value,ref]=process.argv.slice(2);
  if(action==='pending'){ console.log(JSON.stringify(store.pending())); }
  else {
    const code=readFileSync(0,'utf8').trim().toUpperCase();
    if(!/^VQ-([0-9A-F]{4}-){5}[0-9A-F]{4}$/.test(code)) throw Error('code');
    const before=store.inspect(code);
    if(action==='check') console.log(JSON.stringify(before));
    else if(action==='redeem' && /^[1-9][0-9]{0,4}$/.test(value) && /^[A-Z0-9-]{8,40}$/.test(ref)) {
      console.log(JSON.stringify(store.redeem(code,Number(value),ref)));
    } else throw Error('command');
  }
} catch {console.error('No se pudo validar la operación. Verifica código, saldo, fecha, referencia y estado de pago.');process.exitCode=2;}
finally {store.close();}
