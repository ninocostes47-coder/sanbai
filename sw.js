// Garde toute l'appli sur le téléphone, puis la met à jour discrètement quand il y a du réseau.
const V="sanbai-9ea26155",F=["./","manifest.webmanifest","icons/icone-180.png","icons/icone-192.png","icons/icone-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sanbai-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
