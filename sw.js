const CACHE='tatu-shell-20261130-tatu11';
const CORE=['./','./index.html','./manifest.webmanifest?v=20261130-tatu11','./TATU_icon.png?v=20261130-tatu11'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tatu-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const u=new URL(req.url);
 if(req.mode!=='navigate'&&!u.pathname.endsWith('/manifest.webmanifest')&&!u.pathname.endsWith('/TATU_icon.png'))return;
 if(req.mode==='navigate'||u.pathname.endsWith('index.html')){
  event.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));return res;}).catch(()=>caches.match('./index.html')));
 }else{
  event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res;})));
 }
});