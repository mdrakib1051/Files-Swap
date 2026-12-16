self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('app').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)));
});
