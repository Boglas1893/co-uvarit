const cacheName='co-uvarit-v6'
const files=['./','./index.html','./style.css','./app.js','./core.js','./recipes.js','./food.js','./art.js','./hero.svg','./manifest.webmanifest','./icon192.png','./icon512.png','./apple.png']
files.push('./timer.js','./mobil.png','./mobil.html','./mobil.js','./dinners.js')
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  // Nová verze musí obejít i starou HTTP cache prohlížeče a CDN.
  const requests=files.map(file=>{
   const url=new URL(file,self.registration.scope)
   url.searchParams.set('build',cacheName)
   return new Request(url,{cache:'reload'})
  })
  await cache.addAll(requests)
  await self.skipWaiting()
 })())
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name.startsWith('co-uvarit-')&&name!==cacheName)await caches.delete(name)
  }
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const hit=await cache.match(req,{ignoreSearch:true})
  return hit||fetch(req)
 })())
})
