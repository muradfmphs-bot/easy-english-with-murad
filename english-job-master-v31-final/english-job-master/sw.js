const C="ejm-v31";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(["./","index.html","questions.js","extras.js","premium.js","supabase-client.js","premium.css","supabase.js","manifest.json","icon-192.png","icon-512.png","assets/App-Icon-EJM.webp","assets/English-Job-Master-Logo.webp","assets/EJM-Splash-Background-1080x1620.jpg"].map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!="GET"||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
});
