/* Garde la page dans l'appareil. Le code se redemande au réseau à chaque ouverture ; les voix et les polices viennent d'abord de l'appareil. */
const C='allemand-1',A=["./", "css/app.css", "css/schrift.css", "fonts/barlow-condensed-latin-500-normal.woff2", "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-condensed-latin-700-normal.woff2", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-500-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-latin-700-normal.woff2", "js/core.js", "js/data-audio.js", "js/data-faelle.js", "js/data-hoeren.js", "js/data-karten.js", "js/data-oral.js", "js/data-saetze.js", "js/data-verben.js", "js/exam.js", "js/home.js", "js/items.js", "js/lib.js", "js/module.js", "js/oral.js", "js/run.js", "js/satz.js", "js/web.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('allemand-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;
  const merk=r=>{if(r.status===200){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(u.pathname,c)).catch(()=>{}));}return r;};
  const da=()=>caches.open(C).then(k=>k.match(u.pathname));
  if(/\/(audio|fonts)\//.test(u.pathname)){e.respondWith(da().then(r=>r||fetch(q).then(merk)));return;}
  e.respondWith(fetch(q.mode==='navigate'?u.href:q,{cache:'no-cache'}).then(merk).catch(()=>da().then(r=>r||caches.match('./')).then(r=>r||Response.error())));
});
