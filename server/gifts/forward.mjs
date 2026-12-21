import http from 'node:http';

// Solo se admiten las cuatro rutas de la tienda. Nunca se reenvían cookies ni datos de sesión.
export function forwardGiftRequest(req, res) {
  const paths=['/gifts/checkout','/gifts/receipt','/gifts/status','/gifts/webhook'];
  if (!paths.includes(req.url)) return false;
  const fail=(status)=>{
    if(!res.headersSent)res.writeHead(status,{'cache-control':'no-store','content-type':'application/json'});
    res.end('{}');
  };
  if(!['POST','OPTIONS'].includes(req.method)) {fail(405);return true;}
  const headers={};
  for(const name of ['origin','content-type','stripe-signature','cf-connecting-ip']) {
    if(typeof req.headers[name]==='string') headers[name]=req.headers[name];
  }
  const proxy=http.request({hostname:'gift-checkout',port:8791,method:req.method,
      path:req.url,headers,timeout:24000}, upstream=>{
    const allowed={'cache-control':'private, no-store'};
    for(const name of ['content-type','access-control-allow-origin','access-control-allow-methods',
      'access-control-allow-headers','vary','x-content-type-options','referrer-policy']) {
      if(upstream.headers[name])allowed[name]=upstream.headers[name];
    }
    res.writeHead(upstream.statusCode,allowed);
    upstream.on('error',()=>res.destroy());
    upstream.pipe(res);
  });
  proxy.on('timeout',()=>proxy.destroy());
  proxy.on('error',()=>fail(503));
  req.on('aborted',()=>proxy.destroy());
  req.pipe(proxy);
  return true;
}
