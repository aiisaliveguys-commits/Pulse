const key='pulse-1'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./pulse-192.png','./pulse-180.png','./pulse-512.png'])))
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request).then(r=>{
 if(r.ok)caches.open(key).then(c=>c.put(e.request,r.clone())).catch(()=>{})
 return r
 }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))
}
