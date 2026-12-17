/* Projeto Maikon — V1.7.0. Aumente a versão do cache a cada publicação. */
'use strict';
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'maikon-shell:' + SCOPE.pathname + ':';
const CACHE = PREFIX + '1.7.0';
const INDEX = new URL('index.html', SCOPE).href;
const ASSETS = ['index.html','pwa.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'].map(p=>new URL(p,SCOPE).href);
const assetSet = new Set(ASSETS);
self.addEventListener('install', event => {
  // All files must be available before the new release can become active.
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    try {
      await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
      const index=await cache.match(INDEX);
      if (!index || !(await index.text()).includes('PROJETO MAIKON • V1.7.0')) throw new Error('Versão incompleta no servidor');
    } catch(error) { await caches.delete(CACHE); throw error; }
  })());
  // Do not force a reload or interrupt a workout on install.
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('message',event=>{
  if(event.data?.type==='MAIKON_ACTIVATE_UPDATE') event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==SCOPE.origin)return; // Never cache or intercept YouTube or other external content.
  const nav=req.mode==='navigate'&&(url.pathname===SCOPE.pathname||url.pathname===new URL(INDEX).pathname);
  const asset=assetSet.has(url.href);
  if(!nav&&!asset)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(nav?INDEX:url.href);
    if(hit)return hit;
    try{return await fetch(req)}catch(error){
      if(nav)return new Response('Projeto Maikon indisponível offline. Conecte-se à internet e abra novamente.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      throw error;
    }
  })());
});
