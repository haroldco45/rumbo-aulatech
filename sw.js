const C='rumbo-v2',CORE=['./','index.html','app.css','contenido.js','retos.js','app.js','manifest.webmanifest','icon-192.png','fonts/bricolage.woff2','fonts/figtree.woff2','data/noticias.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('rumbo-')).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(k=>k.put(u.pathname,c))}return r}).catch(()=>caches.match(u.pathname).then(r=>r||caches.match(e.request,{ignoreSearch:true}))))});
