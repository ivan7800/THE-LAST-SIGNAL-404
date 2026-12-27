const CACHE='tls404-3bb8d8e8eee25663'
const ASSETS=["index.html","game.js","manifest.webmanifest","turno.mp3","eco.mp3","llamada.mp3","ascensor.mp3","derrumbe.mp3","magnetofono.mp3","comprobar.html","icon-192.png","icon-512.png"]
self.addEventListener('install',event=>event.waitUntil(
 caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('tls404-')&&id!==CACHE)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const url=new URL(req.url)
 if(url.href===self.registration.scope)url.pathname+='index.html'
 if(!ASSETS.includes(url.href.slice(self.registration.scope.length)))return
 event.respondWith((async()=>{
  const hit=await (await caches.open(CACHE)).match(url.href)
  if(!hit)return fetch(req)
  const range=req.headers.get('Range')
  if(!range)return hit
  const parts=/^bytes=(\d+)-(\d*)$/.exec(range)
  if(!parts)return fetch(req)
  const bytes=await hit.arrayBuffer(),n=bytes.byteLength,start=Number(parts[1]),end=parts[2]?Math.min(n-1,Number(parts[2])):n-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}})
  return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+n,'Accept-Ranges':'bytes'}})
 })())
})
