/* DIMAVIN: sempre busca a versão nova; usa a cópia salva só quando estiver sem internet */
const C='dimavin-site-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  const k=u.origin+u.pathname;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)));}return r;}).catch(()=>caches.open(C).then(x=>x.match(k)).then(r=>r||Response.error())));
});
