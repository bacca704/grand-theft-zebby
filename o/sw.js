/* Serve solo questa cartella (o/). Non scarica e non aggiorna niente da solo: decide tutto la pagina,
   cosi' una copia gia' salvata sul telefono non cambia mai a meta'. */
self.addEventListener('install',function(e){e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url),base=new URL('./',self.location.href);if(u.origin!==base.origin)return;
 if(r.cache==='no-store')return;                       /* scaricamenti fatti dalla pagina: sempre dalla rete */
 if(r.mode!=='navigate'&&!/\/o\/f\.css$|\/img\/icona-\d+\.png$/.test(u.pathname))return;
 e.respondWith(caches.open('gtz-meta').then(function(m){return m.match('ptr')}).then(function(p){return p?p.json():null}).then(function(p){
  if(!p)return fetch(r);
  var k=r.mode==='navigate'?new URL('index.html',base).href:u.origin+u.pathname;
  return caches.open('gtz-'+p.v).then(function(c){return c.match(k)}).then(function(x){return x||fetch(r)})
 }).catch(function(){return fetch(r)}))});
