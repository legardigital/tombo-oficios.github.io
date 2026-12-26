/* siempre busca la version nueva; si no hay internet, muestra la ultima guardada */
const C='tombo';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(C).then(k=>k.put(r,c)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
