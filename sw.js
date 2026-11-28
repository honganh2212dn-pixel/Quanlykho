/* QUAN LY KHO PRO - cache v6: force fresh app shell after deployment */
const CACHE='kho-pro-fashion-v6';
const CORE=[
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './assets/ui/store.webp',
  './assets/products/jacket.webp',
  './assets/products/sweater.webp',
  './assets/products/sneakers.webp',
  './assets/products/boots.webp',
  './assets/products/accessories.webp'
];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.all(CORE.map(async path=>{try{const response=await fetch(path,{cache:'reload'});if(response.ok)await cache.put(path,response)}catch(_){}}));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  // Always try the deployed version first; use cache only when offline.
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(request,{cache:'no-store'});
      if(response&&response.ok){cache.put(request,response.clone()).catch(()=>{});}
      return response;
    }catch(_){
      const cached=await cache.match(request);
      if(cached)return cached;
      if(request.mode==='navigate')return (await cache.match('./index.html'))||Response.error();
      return Response.error();
    }
  })());
});
