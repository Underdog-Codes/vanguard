const prefix = 'meridian-' + self.registration.scope
const version = '39822e7abcfeec27'
const name = prefix + version
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys())
    if (key.startsWith(prefix) && key !== name) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  const r=e.request, scope=self.registration.scope
  if(r.method!=='GET'||!r.url.startsWith(scope))return
  const file=r.url.slice(scope.length)
  if(r.mode==='navigate'){
    e.respondWith((async()=>{
      const cache=await caches.open(name)
      try {
        const res=await fetch(r,{cache:'no-cache'})
        if(res.ok && (await res.clone().text()).includes('./'+version+'/'))await cache.put(scope,res.clone())
        return res
      } catch(error){return await cache.match(scope) || Response.error()}
    })())
  } else if(file.startsWith(version+'/') || file.startsWith('assets/')){
    e.respondWith((async()=>{
      const cache=await caches.open(name)
      const hit=r.cache==='reload'?null:await cache.match(r)
      if(hit)return hit
      const res=await fetch(r)
      if(res.ok)await cache.put(r,res.clone()).catch(console.warn)
      return res
    })())
  }
})

// Performance entries omit worker-initiated requests. Include the startup
// textures and the launch tiles explicitly, and fill only this build.
self.addEventListener('message',event=>{
  const scope=self.registration.scope, base=scope+version+'/'
  if(event.data?.fill!==base)return
  event.waitUntil((async()=>{
    const cache=await caches.open(name)
    const urls=new Set(["scene.dat","tiles/midtown/manifest.json","tiles/midtown/terrain.bin","textures/asphalt/diff.webp","textures/asphalt/nor.webp","textures/grass/diff.webp","textures/grass/nor.webp","textures/ground/diff.webp","textures/pavers/diff.webp","textures/ground/nor.webp","textures/pavers/nor.webp","textures/roof/diff.webp","textures/roof/nor.webp","textures/wall_brick/nor.webp","textures/wall_brick/diff.webp","textures/wall_concrete/diff.webp","textures/wall_concrete/nor.webp","textures/wall_plaster/nor.webp","textures/wall_siding/diff.webp","textures/wall_plaster/diff.webp","textures/wall_siding/nor.webp","textures/wall_tile/nor.webp","textures/wall_tile/diff.webp","tiles/midtown/t_-1_-6.bin","tiles/midtown/t_0_-6.bin","tiles/midtown/t_1_-6.bin","tiles/midtown/t_2_-6.bin","tiles/midtown/t_3_-6.bin","tiles/midtown/t_4_-6.bin","tiles/midtown/t_5_-6.bin","tiles/midtown/t_-1_-5.bin","tiles/midtown/t_0_-5.bin","tiles/midtown/t_1_-5.bin","tiles/midtown/t_2_-5.bin","tiles/midtown/t_3_-5.bin","tiles/midtown/t_4_-5.bin","tiles/midtown/t_5_-5.bin","tiles/midtown/t_-1_-4.bin","tiles/midtown/t_0_-4.bin","tiles/midtown/t_1_-4.bin","tiles/midtown/t_2_-4.bin","tiles/midtown/t_3_-4.bin","tiles/midtown/t_4_-4.bin","tiles/midtown/t_5_-4.bin","tiles/midtown/t_0_-3.bin","tiles/midtown/t_1_-3.bin","tiles/midtown/t_2_-3.bin","tiles/midtown/t_3_-3.bin","tiles/midtown/t_4_-3.bin"].map(path=>base+path))
    for(const url of event.data.resources)
      if(url.startsWith(scope+'assets/')||url.startsWith(base))urls.add(url)
    for(const url of urls){
      if(await cache.match(url))continue
      try{
        const response=await fetch(url,{cache:'force-cache',priority:'low'})
        if(response.ok)await cache.put(url,response)
      }catch(error){console.warn('Cache fill',error)}
    }
  })())
})
