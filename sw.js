const scope=self.registration.scope
const prefix="jarvis:"+scope+":"
const cache=prefix+"81d83aec4deb2407"
const assets=["icon-180.png","icon-192.png","icon-512.png","index-DDqOvXtr.js","index-HVl63Z59.css","index.html","j.svg","manifest.webmanifest","terminal.svg"].map(path=>new URL(path,scope).href)
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cache).then(store=>store.addAll(assets.map(url=>new Request(url,{cache:"reload"}))))
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=="GET"||!req.url.startsWith(scope))return
 const url=req.mode==="navigate"?new URL('index.html',scope).href:req.url
 if(!assets.includes(url))return
 event.respondWith(caches.open(cache).then(store=>store.match(url)).then(hit=>hit||fetch(req)))
})