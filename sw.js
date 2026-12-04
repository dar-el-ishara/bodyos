const V="bodyos-web-v12.29";
const ASSETS=["./","./index.html","./manifest.webmanifest","./d1.js","./d2.js","./d3.js","./d4.js","./d5a.js","./d5b.js","./d5c.js","./d5d.js","./d5e.js","./d6.js","./d7.js","./d8.js","./d9.js","./d10.js","./d11.js","./d13.js","./d14.js","./d15.js","./d16.js","./d17.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(ASSETS.map(u=>c.add(u))))) });
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res}).catch(()=>e.request.mode==="navigate"?caches.match("./index.html"):Response.error()))) });
