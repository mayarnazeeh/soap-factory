// Soap Factory: keeps the app working offline after the first visit.
const CACHE='soap-factory-v1';
const FILES=['./','./index.html','./i18n.js','./manifest.json','./icon-192.png','./icon-512.png',
 './games/saboona.html','./games/zaytouna.html','./games/tannour.html','./games/rush.html','./games/zaid.png','./games/zaid_atlas.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('./index.html'))))});
