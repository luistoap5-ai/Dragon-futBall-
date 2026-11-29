const CACHE='galactic-career-v334';
const IMAGE_CACHE='galactic-career-images-v2';
const FILES=['./','./index.html','./styles.css?v=2.45.0','./manifest.webmanifest','./src/main.js?v=2.45.0','./src/db.js','./src/data.js?v=2.45.0','./assets/icon.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('galactic-career-')&&k!==CACHE&&k!==IMAGE_CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const isAppAsset=url.pathname.endsWith('.js')||url.pathname.endsWith('.css')||url.pathname.endsWith('.svg')||url.pathname.endsWith('.webmanifest');
 const isDragonBallImage=/\.(png|jpe?g|webp|gif)$/i.test(url.pathname)&&/(dragonball-api\.com|fandom\.com|wikia\.nocookie\.net|wikimedia\.org)$/i.test(url.hostname);
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{if(response.ok||response.type==='opaque'){const copy=response.clone();caches.open(isDragonBallImage?IMAGE_CACHE:CACHE).then(c=>c.put(event.request,copy));}return response;}).catch(()=>{
   if(event.request.mode==='navigate')return caches.match('./index.html');
   return new Response('Recurso no disponible sin conexión',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 })));
});
