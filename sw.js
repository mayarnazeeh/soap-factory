// Soap Factory: works offline after the first visit, and always shows the newest version when online.
const CACHE='soap-factory-v9';
const FILES=['./','./index.html','./i18n.js','./config.js','./manifest.json','./icon-192.png','./icon-512.png',
 './games/saboona.html','./games/zaytouna.html','./games/tannour.html','./games/rush.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Network first: newest files when online, saved copy when offline.
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 const same=new URL(req.url).origin===location.origin;
 if(!same){e.respondWith(fetch(req).catch(()=>caches.match(req)));return}
 e.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res})
  .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
