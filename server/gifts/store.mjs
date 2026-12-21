import {DatabaseSync} from 'node:sqlite';
import {createHash, createHmac} from 'node:crypto';
import {version, total, quote} from './catalogue.mjs';

export const hash = value => createHash('sha256').update(value).digest('hex');
const madrid = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Madrid',dateStyle:'short'});
export const localDay = ms => madrid.format(new Date(ms));
export function validUntil(ms) {
  const [year, month, day] = localDay(ms).split('-').map(Number);
  const last = new Date(Date.UTC(year+1, month, 0)).getUTCDate();
  return new Date(Date.UTC(year+1, month-1, Math.min(day,last))).toISOString().slice(0,10);
}

export function openStore(file, codeSecret, live, now=Date.now) {
  if (typeof codeSecret !== 'string' || codeSecret.length < 48 || typeof live !== 'boolean') throw Error('config');
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=3500; PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS shop_config (mode TEXT PRIMARY KEY, key_check TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY, cart TEXT NOT NULL, lang TEXT NOT NULL, created INTEGER NOT NULL,
      session TEXT UNIQUE, payment TEXT UNIQUE, status TEXT NOT NULL DEFAULT 'pending',
      paid_at INTEGER, expires TEXT, mail_id TEXT, attempts INTEGER NOT NULL DEFAULT 0, last_try INTEGER
    );
    CREATE TABLE IF NOT EXISTS vouchers (
      fingerprint TEXT PRIMARY KEY, parent TEXT NOT NULL REFERENCES orders(id), item TEXT NOT NULL,
      amount INTEGER NOT NULL, balance INTEGER NOT NULL CHECK(balance>=0 AND balance<=amount)
    );
    CREATE TABLE IF NOT EXISTS ledger (
      operation TEXT PRIMARY KEY, fingerprint TEXT NOT NULL REFERENCES vouchers(fingerprint),
      amount INTEGER NOT NULL, remaining INTEGER NOT NULL, at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS blocked (payment TEXT PRIMARY KEY, at INTEGER NOT NULL, reason TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS delivery_events (event_id TEXT PRIMARY KEY, order_id TEXT, at INTEGER NOT NULL);`);
  const run = (sql,...args) => db.prepare(sql).run(...args);
  const get = (sql,...args) => db.prepare(sql).get(...args);
  const all = (sql,...args) => db.prepare(sql).all(...args);
  const mode = live?'production':'test';
  const cfg = get('SELECT * FROM shop_config LIMIT 1');
  if (cfg && (cfg.mode !== mode || cfg.key_check !== hash(codeSecret))) {db.close();throw Error('wrong store');}
  if (!cfg) run('INSERT INTO shop_config VALUES(?,?)',mode,hash(codeSecret));
  const order = id => get('SELECT * FROM orders WHERE id=?',id);
  function atomic(fn) {
    db.exec('BEGIN IMMEDIATE');
    try {const result=fn();db.exec('COMMIT');return result;}
    catch (e) {db.exec('ROLLBACK');throw e;}
  }
  function reserve(id,items,lang) {
    const cart=JSON.stringify(quote(items).map(({id,n})=>({id,n})));
    if (!/^[a-f0-9]{64}$/.test(id) || !['ca','es'].includes(lang)) throw Error('order');
    return atomic(()=>{
      run('INSERT OR IGNORE INTO orders(id,cart,lang,created) VALUES(?,?,?,?)',id,cart,lang,now());
      const row=order(id);
      if (row.cart!==cart || row.lang!==lang || row.status!=='pending' || now()-row.created>3600000) throw Error('conflict');
      return row;
    });
  }
  function bind(id,session) {
    if (!run('UPDATE orders SET session=? WHERE id=? AND (session IS NULL OR session=?)',session,id,session).changes) throw Error('bind');
  }
  function block(payment,reason) {
    if (!payment || !['refund','dispute'].includes(reason)) throw Error('missing payment');
    atomic(()=>{
      run('INSERT OR IGNORE INTO blocked VALUES(?,?,?)',payment,now(),reason);
      run("UPDATE orders SET status='blocked' WHERE payment=?",payment);
    });
  }
  function codes(row) {
    const gifts=[];
    for (const product of quote(JSON.parse(row.cart))) for (let j=0;j<product.n;j++) {
      const digest=createHmac('sha256',codeSecret).update([version,mode,row.id,product.id,j].join(':')).digest('hex');
      const code=(live?'VQ-':'TEST-')+digest.slice(0,24).toUpperCase().match(/.{4}/g).join('-');
      gifts.push({product,code});
    }
    return gifts;
  }
  function fulfill(session,paidAt) {
    return atomic(()=>{
      const id=session.metadata?.order;
      const row=id && order(id);
      if (!row || row.session!==session.id || session.metadata.campaign!==version ||
          session.livemode!==live || session.mode!=='payment' || session.status!=='complete' ||
          session.payment_status!=='paid' || !/^pi_[a-zA-Z0-9_]+$/.test(session.payment_intent || '') ||
          session.currency!=='eur' || session.amount_total!==total(quote(JSON.parse(row.cart))) ||
          !Number.isSafeInteger(paidAt) || paidAt<row.created-60000 || paidAt>now()+60000) throw Error('payment');
      const payment=session.payment_intent;
      if (row.payment && row.payment!==payment) throw Error('transaction');
      if (row.status==='blocked' || get('SELECT 1 FROM blocked WHERE payment=?',payment)) {
        run("UPDATE orders SET payment=?, status='blocked' WHERE id=?",payment,id);
        return false;
      }
      if (row.status==='paid') return true;
      if (row.status!=='pending') throw Error('state');
      for (const {code,product} of codes(row)) {
        run('INSERT INTO vouchers VALUES(?,?,?,?,?)',hash(code),id,product.id,product.face,product.face);
      }
      run("UPDATE orders SET payment=?,status='paid',paid_at=?,expires=? WHERE id=?",payment,paidAt,validUntil(paidAt),id);
      return true;
    });
  }
  function receipt(id) {
    const row=order(id);
    return !row ? {status:'missing'} : {
      status:row.status, sent:!!row.mail_id, reference:row.id.slice(0,12).toUpperCase(),
      total:total(quote(JSON.parse(row.cart))),
    };
  }
  function startMail(id) {
    const time=now();
    if (!run(`UPDATE orders SET attempts=attempts+1,last_try=? WHERE id=? AND status='paid'
           AND mail_id IS NULL AND attempts<8 AND (last_try IS NULL OR last_try<?)`,time,id,time-30000).changes) return;
    const row=order(id);
    return {row,gifts:codes(row)};
  }
  function finishMail(id,messageId) {
    if (typeof messageId!=='string' || !messageId) throw Error('delivery');
    run('UPDATE orders SET mail_id=? WHERE id=? AND mail_id IS NULL',messageId,id);
  }
  function inspect(code) {
    const v=get(`SELECT v.item,v.amount,v.balance,o.expires,o.status FROM vouchers v
      JOIN orders o ON v.parent=o.id WHERE v.fingerprint=?`, hash(code));
    if (!v) throw Error('unknown');
    return {...v,valid:v.status==='paid' && v.expires>=localDay(now()) && v.balance>0};
  }
  function redeem(code,cents,operation) {
    if (!Number.isSafeInteger(cents) || cents<=0 || !/^[A-Z0-9-]{8,40}$/.test(operation)) throw Error('request');
    return atomic(()=>{
      const fingerprint=hash(code),previous=get('SELECT * FROM ledger WHERE operation=?',operation);
      if (previous) {
        if (previous.fingerprint!==fingerprint || previous.amount!==cents) throw Error('conflict');
        return {debited:cents,remaining:previous.remaining,duplicate:true};
      }
      const v=inspect(code);
      if (!v.valid || cents>v.balance || (v.item==='N01' && cents!==v.amount)) throw Error('not redeemable');
      run('UPDATE vouchers SET balance=balance-? WHERE fingerprint=?',cents,fingerprint);
      run('INSERT INTO ledger VALUES(?,?,?,?,?)',operation,fingerprint,cents,v.balance-cents,now());
      return {debited:cents,remaining:v.balance-cents,duplicate:false};
    });
  }
  function pending() {
    return all(`SELECT substr(id,1,12) AS reference,status,attempts FROM orders
                WHERE status='blocked' OR (status='paid' AND mail_id IS NULL) ORDER BY created`);
  }
  function forgetOld() {
    run("DELETE FROM orders WHERE status='pending' AND created<?",now()-30*86400000);
    run("DELETE FROM blocked WHERE at<? AND payment NOT IN (SELECT payment FROM orders WHERE payment IS NOT NULL)",now()-30*86400000);
  }
  return {order, reserve, bind, block, fulfill, receipt, redeem, inspect, startMail, finishMail,
    forgetOld, pending, close:()=>db.close()};
}
