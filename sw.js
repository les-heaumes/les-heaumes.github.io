// Le jeu se garde dans l'appareil : la deuxième ouverture ne retélécharge rien, et il s'ouvre même sans réseau.
// La page elle-même se redemande à chaque fois ; ses fichiers portent un numéro de version et ne changent jamais sous ce numéro. L'ancienne version part quand plus aucune page ne s'en sert.
const V='67',C='heaumes-jeu'
self.addEventListener('activate',e=>e.waitUntil(caches.open(C).then(async k=>{for(const q of await k.keys()){const v=new URL(q.url).searchParams.get('v');if(v&&v!==V)await k.delete(q)}}).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return
 if(q.mode==='navigate'||!u.searchParams.has('v')){const nu=u.origin+u.pathname;e.respondWith(fetch(q.mode==='navigate'?u.href:q,{cache:'no-cache'}).then(r=>{if(r.status===200&&!r.redirected){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(nu,c)).catch(()=>{}))}return r}).catch(async()=>await caches.match(nu)||Response.error()));return}
 e.respondWith(caches.open(C).then(async k=>{const d=await k.match(q);if(d)return d;const r=await fetch(q);if(r.status===200)e.waitUntil(k.put(q,r.clone()).catch(()=>{}));return r}))})
