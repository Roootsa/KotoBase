// Public, versioned learning resources only. Never cache personalized HTML, auth or API responses.
const shell=__SHELL__;
const version='kotoba-v7-__BUILD__',pack=__PACK__,audio=__AUDIO__,files=new Set([...pack,...audio]);
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function inspect(cache){
 const present=new Set((await cache.keys()).map(r=>new URL(r.url).pathname));
 return {ready:pack.every(f=>present.has(f)),withSound:audio.every(f=>present.has(f))};
}
self.addEventListener('message',event=>{
 const {cmd,sound}=event.data||{},port=event.ports[0];
 if(!port||!['cache','status'].includes(cmd))return;
 event.waitUntil((async()=>{
  const cache=await caches.open(version);
  if(cmd==='cache'){
   const urls=sound?[...pack,...audio]:pack;
   let n=0;
   for(let i=0;i<urls.length;i+=5){
    await Promise.all(urls.slice(i,i+5).map(async url=>{
     const res=url==='/offline.html'?new Response(shell,{headers:{'Content-Type':'text/html; charset=utf-8'}}):
      await fetch(url,{cache:'reload',credentials:'same-origin'});

     if(!res.ok||res.redirected||url!=='/offline.html'&&res.headers.get('content-type')?.includes('text/html'))throw Error(url);
     await cache.put(url,res);port.postMessage({n:++n,total:urls.length});
     }));
   }
   for(const key of await caches.keys())if(key.startsWith('kotoba-v7-')&&key!==version)await caches.delete(key);
  }
  port.postMessage(await inspect(cache));
 })().catch(e=>port.postMessage({error:true,file:files.has(e.message)?e.message:null})));
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(url.origin!==location.origin||req.method!=='GET'||url.search)return;
 if(req.mode==='navigate'&&url.pathname==='/'){
  event.respondWith(fetch(req).catch(async()=>{
   const cache=await caches.open(version);
   return await cache.match('/offline.html')||await caches.match('/offline.html')||Response.error();
  }));return;
 }
 if(!files.has(url.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version),file=await cache.match(url.pathname);
  if(!file)return fetch(req);
  if(url.pathname.startsWith('/audio/')&&req.headers.has('range')){
   const range=req.headers.get('range').match(/^bytes=(\d+)-(\d*)$/);
   if(range){const buffer=await file.arrayBuffer(),a=Number(range[1]),b=range[2]?Math.min(+range[2],buffer.byteLength-1):buffer.byteLength-1;
    return new Response(buffer.slice(a,b+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(b-a+1),'Content-Range':'bytes '+a+'-'+b+'/'+buffer.byteLength}});
   }
  }
  if(url.pathname.startsWith('/v7/')&&url.pathname!=='/v7/start.js')return file;
  if(url.pathname.startsWith('/assets/')||url.pathname.startsWith('/audio/'))return file;
  return fetch(req).catch(()=>file);
 })());
});
