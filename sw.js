const V="aph-v1",CORE=["./","index.html","offline.html","manifest.webmanifest","assets/icon-192.png","assets/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const doc=r.mode==="navigate"&&(u.pathname.endsWith("/")||u.pathname.endsWith("index.html"));
 e.respondWith(fetch(r).then(res=>{if(res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(doc?"index.html":r,cp))}return res})
  .catch(()=>caches.match(doc?"index.html":r).then(m=>m||(doc?caches.match("offline.html"):Response.error()))))});
