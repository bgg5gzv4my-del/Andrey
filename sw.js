const CACHE='photoskazka-v1.2';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{for(const path of FILES){const response=await fetch(path,{cache:'reload'});if(!response.ok)throw Error('Не удалось загрузить '+path);await c.put(path,response)}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('photoskazka-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw Error('HTTP '+r.status);const c=await caches.open(CACHE);await c.put('./index.html',r.clone());return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return}
e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
