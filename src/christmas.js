import {goods,total,money,productName,version,active} from '../server/gifts/catalogue.mjs';

export async function init(root) {
  const lang=root.dataset.language, ca=lang==='ca', t=(es,cat)=>ca?cat:es;
  const $=s=>root.querySelector(s), status=$('#shop-status'), terms=$('#terms');
  const movie=$('video');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    movie.src=movie.dataset.src;
    movie.play().catch(()=>{});
  }
  const slot=version;
  const loggedIn=()=>document.documentElement.dataset.shopLogin==='yes';
  window.addEventListener('shop-session',render);
  let cart={}, key='', busy=false, open=false;
  try {
    const saved=JSON.parse(sessionStorage.getItem(slot));
    if(saved){ cart=saved.cart; key=saved.key; }
  } catch {}
  const lines=()=>goods.filter(g=>Number.isInteger(cart[g.id])&&cart[g.id]>0&&cart[g.id]<=9).map(g=>({...g,n:cart[g.id]}));
  function render(){
    const items=lines(), sum=total(items), savings=items.reduce((a,g)=>a+(g.face-g.price)*g.n,0);
    for(const g of goods){
      const row=$('[data-sku="'+g.id+'"]'), n=cart[g.id]||0;
      row.querySelector('output').value=n;
      row.querySelectorAll('button').forEach(b=>b.disabled=busy||!open||(b.dataset.step==='1'?n>=9:n<=0));
    }
    $('[data-lines]').replaceChildren(...items.map(g=>{
      const li=document.createElement('li');
      li.textContent=g.n+' × '+productName(g,ca)+' · '+money(g.n*g.price,ca);
      return li;
    }));
    $('[data-empty]').hidden=!!sum;
    $('[data-saving]').hidden=!savings;
    $('[data-saving]').textContent=t('Ahorras ','Estalvies ')+money(savings,ca);
    $('[data-total]').textContent=money(sum,ca);
    $('[data-jump]').textContent=t('Ver carrito','Veure cistella')+' · '+money(sum,ca);
    $('[data-jump]').hidden=!sum||busy;
    $('.clear').hidden=!sum||busy;
    $('[data-purchase]').hidden=!sum||!open;
    $('[data-sign-in]').hidden=loggedIn();
    $('[data-member]').hidden=!loggedIn();
    $('.pay').disabled=!loggedIn()||!terms.checked||busy||!sum||!open;
    terms.disabled=busy;
  }
  async function post(path,data){
    const res=await fetch('https://acceso.villaquet.com/gifts/'+path,{method:'POST',credentials:path==='status'?'omit':'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
    if(res.status===401){
      document.documentElement.dataset.shopLogin='no';
      terms.checked=false;
      render();
      if(path==='checkout')location.assign($('[data-sign-in]').href);
    }
    if(!res.ok)throw Error('checkout');
    return res.json();
  }
  function save(){
    sessionStorage.setItem(slot,JSON.stringify({cart,key}));
    window.dispatchEvent(new Event('cart-change'));
  }
  function change(){
    terms.checked=false;
    key='';
    status.textContent='';
    try{save()}catch{}
    render();
  }
  root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
    if(busy||!open)return;
    const id=b.closest('article').dataset.sku;
    cart[id]=Math.min(9,Math.max(0,(cart[id]||0)+Number(b.dataset.step)));
    change();
  });
  $('.clear').onclick=()=>{cart={};change()};
  terms.onchange=render;
  const failed=t('Compra no disponible. Consulta con recepción.','Compra no disponible. Consulta amb recepció.');
  $('.pay').onclick=async()=>{
    if(!loggedIn()||busy||!open||!terms.checked||!lines().length)return;
    busy=true;render();
    status.textContent=t('Abriendo Stripe…','Obrint Stripe…');
    try{
      key ||= Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
      save();
      const {url}=await post('checkout',{lang,terms:version,key,items:lines().map(({id,n})=>({id,n}))});
      if(!['c','g'].some(p=>url.startsWith('https://checkout.stripe.com/'+p+'/pay/')))throw Error();
      location.assign(url);
    }catch{status.textContent=failed;busy=false;render()}
  };
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
  const result=new URLSearchParams(location.search).get('gift');
  if(!result&&lines().length)$('#carrito').scrollIntoView({block:'center'});
  if(result==='return'){
    busy=true;render();
    const pending=t('Pago pendiente de verificar. No repitas la compra. Consulta con recepción.','Pagament pendent de verificar. No repeteixis la compra. Consulta amb recepció.');
    status.textContent=pending;
    if(!key)return;
    try{
      for(let i=0;i<5;i++){
        const r=await post('receipt',{key});
        if(r.status==='paid'){
          cart={};save();render();
          status.textContent=t('Pago confirmado. ','Pagament confirmat. ')+r.reference+' · '+(r.sent?t('Correo enviado.','Correu enviat.'):t('Correo pendiente.','Correu pendent.'));
          if(r.sent){sessionStorage.removeItem(slot);return}
        }else if(r.status!=='pending'){status.textContent=t('Consulta con recepción.','Consulta amb recepció.');return}
        await new Promise(resolve=>setTimeout(resolve,2000));
      }
    }catch{}
    return;
  }
  if(result==='cancel')status.textContent=t('Has vuelto de Stripe. Revisa el carrito.','Has tornat de Stripe. Revisa la cistella.');
  try{
    const r=await post('status',{});
    open=r.open&&r.version===version;
  }catch{}
  if(!open)status.textContent=failed;
  $('[data-expired]').hidden=open||active(Date.now());
  render();
}
