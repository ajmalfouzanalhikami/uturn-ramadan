const CACHE='uturn-ramadan-v2';
const SHELL=['./','index.html','assets/style.css','assets/app.js','manifest.json','icons/icon-192.png','icons/icon-512.png'];
const CACHEABLE=(u)=>u.origin===self.location.origin && !/\.(woff2?|ttf|otf|eot)$/i.test(u.pathname);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.pathname.startsWith('/api/'))return;
  /* A page is fetched from the network first. The cache is a fallback for when
     the network is gone, never the thing a first load is served from. */
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{
      if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));}
      return r;
    }).catch(()=>caches.match(req).then(r=>r||caches.match('index.html'))));
    return;
  }
  /* Assets come from the cache when held and are refreshed in the background.
     Only a successful, same-origin response is ever stored, so a failed load
     cannot be cached and served back as a stale shell. Fonts are not cached. */
  e.respondWith((async()=>{
    const hit=await caches.match(req);
    if(hit){
      fetch(req).then(r=>{if(r.ok&&CACHEABLE(u)){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));}}).catch(()=>{});
      return hit;
    }
    const r=await fetch(req);
    if(r.ok&&CACHEABLE(u)){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));}
    return r;
  })());
});
