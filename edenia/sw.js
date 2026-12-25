const CACHE='edenia-aset-v1';
const MIME={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif'};
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})())});
function b64ToBytes(b64){
  const bin=atob(b64.replace(/\s/g,''));
  const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return bytes;
}
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  const m=url.pathname.match(/\/assets\/([^/]+\.(png|jpg|jpeg|webp|gif))$/i);
  if(!m||(e.request.method!=='GET'&&e.request.method!=='HEAD'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const b64url=url.href+'.b64';
    let res=await cache.match(b64url);
    if(!res){
      res=await fetch(b64url);
      if(!res.ok)return res;
      cache.put(b64url,res.clone());
    }
    const bytes=b64ToBytes(await res.text());
    const headers={'Content-Type':MIME[m[2].toLowerCase()]||'application/octet-stream','Content-Length':String(bytes.length)};
    if(e.request.method==='HEAD')return new Response(null,{headers});
    return new Response(bytes,{headers});
  })());
});
