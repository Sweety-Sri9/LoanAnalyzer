// keeps the app working offline; updates when online
const C="loan-planner-3";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","icon.png","manifest.webmanifest","default.xlsx"]))));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.method==="GET"){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request))));
