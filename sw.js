// Saves the whole game on the device. Change the version when you change any file.
const V="vesper-2",FILES=["./","peerjs.min.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("vesper-")&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!="GET"||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode=="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
