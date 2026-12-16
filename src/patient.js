const api = import.meta.env.PUBLIC_PATIENT_API || '';
const byId = id => document.getElementById(id);
const status = byId('patient-status');
const prices = [...document.querySelectorAll('[data-amount]')];
const original = prices.map(el => el.textContent);
const clearPrices = () => prices.forEach((el,i) => { el.textContent=original[i]; });
async function post(route,body={}) {
  if (!/^https:\/\/[a-z0-9-]+\.villaquet\.com$/.test(api)) throw Error('unavailable');
  const response=await fetch(api+route,{method:'POST',credentials:'include',cache:'no-store',
    headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if (!response.ok) throw Error('denied');
  return response.json();
}
function destination() {
  const dst=new URLSearchParams(location.search).get('volver');
  return dst && /^\/[a-zA-Z0-9_/-]*$/.test(dst) && !dst.startsWith('//') ? dst : '/ClubCSV/';
}
async function render() {
  clearPrices();
  if (!status && !prices.length) return;
  try {
    const session=await post('/auth/session');
    const active=session.level===1;
    if (status) {
      status.textContent=active?'Sesión iniciada.':session.linking?'Verifica tu teléfono para vincular Google.':'Usa tu móvil. Si no figuras en el centro, contacta con recepción.';
      byId('member-links').hidden=!active;
      byId('request-code').hidden=active;
      byId('verify-code').hidden=true;
      byId('google-login').hidden=active||!session.google||session.linking;
      byId('google-login').href=api+'/auth/google';
      byId('return-price').href=destination();
    }
    if (active && prices.length) {
      const values=await post('/patient/prices',{keys:prices.map(el=>el.dataset.amount)});
      for(const el of prices) if(values[el.dataset.amount]) el.textContent=values[el.dataset.amount];
    }
  } catch {
    clearPrices();
    if(status) status.textContent='Acceso temporalmente no disponible. Contacta con recepción o usa el portal de DriCloud.';
  }
}
if(status){
  for(const [id,path] of [['request-code','request'],['verify-code','verify']]){
    byId(id).addEventListener('submit',async e=>{
      e.preventDefault();
      const form=e.currentTarget, button=form.querySelector('button');
      button.disabled=true;
      try{
        const result=await post('/auth/'+path,Object.fromEntries(new FormData(form)));
        form.reset();
        if(path==='request'){
          status.textContent=result.message;
          byId('verify-code').hidden=false;
          byId('otp').focus();
        }else location.replace(destination());
      }catch{status.textContent='No se ha podido verificar el acceso. Comprueba los datos o contacta con recepción.';}
      finally{button.disabled=false;}
    });
  }
  byId('close-session').onclick=async()=>{
    try{await post('/auth/logout');await render();}
    catch{status.textContent='No se ha podido cerrar la sesión. Inténtalo de nuevo.';}
  };
}
window.addEventListener('pagehide',clearPrices);
window.addEventListener('pageshow',render);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearPrices();else if(prices.length)render();});
