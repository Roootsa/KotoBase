// Public, versioned learning resources only. Never cache personalized HTML, auth or API responses.
const shell="<!doctype html><html lang=\"id\"><head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"theme-color\" content=\"#f6f8fc\">\n<title>Kotoba · Belajar bahasa Jepang</title><link rel=\"manifest\" href=\"/manifest.webmanifest\">\n<link rel=\"stylesheet\" href=\"/style.css\"><link rel=\"stylesheet\" href=\"/jp.css\"><link rel=\"stylesheet\" href=\"/v4.css\"><link rel=\"stylesheet\" href=\"/theme.css\"><link rel=\"stylesheet\" href=\"/v7.css\"></head>\n<body><header><div id=\"header\" class=\"wrap topbar\">Kotoba</div></header><div id=\"warning\" class=\"wrap\" role=\"status\"></div><main id=\"main\" class=\"wrap\">Membuka Kotoba…</main><dialog id=\"modal\" aria-labelledby=\"dialog-title\"></dialog><div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<script type=\"module\" src=\"/v7/start-ac79741886.js\"></script></body></html>\n";
const version='kotoba-v7-2c71e1f4ea1c',pack=["/offline.html","/manifest.webmanifest","/audit.txt","/tinjauan-kata.txt","/sumber.txt","/style.css","/jp.css","/v4.css","/theme.css","/v7.css","/v7/app-81V7kgB8.js","/v7/app-B-vIQMqV.js","/v7/app-DxGMQoN_.js","/v7/course-DK_uHpRU.js","/v7/course-DNThxe5w.js","/v7/extended-B6f-S5xN.js","/v7/extended-Bu2_2_JP.js","/v7/furidata-QjhTmirm.js","/v7/glossary-CPGjJlaR.js","/v7/player-CsbrRSDi.js","/v7/player-wtw8sezJ.js","/v7/progress-CXIcQ0nX.js","/v7/ruby-BnsHceDt.js","/v7/start-ac79741886.js","/v7/start.js","/v7/studio-DjSQBwD2.js","/assets/jp/Bold0.woff","/assets/jp/Bold1.woff","/assets/jp/Regular0.woff","/assets/jp/Regular1.woff","/assets/jp/Regular10.woff","/assets/jp/Regular11.woff","/assets/jp/Regular12.woff","/assets/jp/Regular13.woff","/assets/jp/Regular14.woff","/assets/jp/Regular15.woff","/assets/jp/Regular16.woff","/assets/jp/Regular2.woff","/assets/jp/Regular6.woff","/assets/jp/Regular7.woff","/assets/jp/Regular8.woff","/assets/jp/Regular9.woff","/assets/dm-400Regular.woff","/assets/dm-700Bold.woff","/assets/fuji.svg","/assets/icon192.png","/assets/icon512.png","/assets/kawaguchiko-mobile.webp","/assets/kawaguchiko.webp","/assets/shiba.webp"],audio=["/audio/laptop.mp3","/audio/phone.mp3","/audio/smart.mp3","/audio/tv.mp3","/audio/camera.mp3","/audio/tab.mp3","/audio/charger.mp3","/audio/ear.mp3","/audio/keyboard.mp3","/audio/mouse.mp3","/audio/remote.mp3","/audio/battery.mp3","/audio/table.mp3","/audio/chair.mp3","/audio/clock.mp3","/audio/mirror.mp3","/audio/fridge.mp3","/audio/washer.mp3","/audio/ac.mp3","/audio/door.mp3","/audio/window.mp3","/audio/key.mp3","/audio/spoon.mp3","/audio/pencil.mp3","/audio/pen.mp3","/audio/note.mp3","/audio/eraser.mp3","/audio/ruler.mp3","/audio/bag.mp3","/audio/case.mp3","/audio/dictionary.mp3","/audio/textbook.mp3","/audio/scissors.mp3","/audio/desk.mp3","/audio/board.mp3","/audio/w9jo-u7j.mp3","/audio/w9je-9kb-9ji-9l6.mp3","/audio/wi67-gl4.mp3","/audio/wg8q-s6j.mp3","/audio/whm1-9kn-9l5.mp3","/audio/wmd8-9jh-uzp.mp3","/audio/wmd8-9jh-uoq.mp3","/audio/w9m3-9nw-9oc.mp3","/audio/w9mp-9nn-9oc-9n3-9o3.mp3","/audio/wirl-itv.mp3","/audio/w9nt-9oc-9nl-9o3.mp3","/audio/w9ja-9k9-9lf.mp3","/audio/wu73-9kp-9l7.mp3","/audio/wu7m-9kw.mp3","/audio/wpcu-9jj.mp3","/audio/wkc8-9jj.mp3","/audio/wrch-9jt.mp3","/audio/wl7t-9jj.mp3","/audio/wsjc-9km.mp3","/audio/wlas-9kp-9l7.mp3","/audio/wlfe-9kx-9l7.mp3","/audio/wjnn-tpg-9jt-9l7.mp3","/audio/wg1x-ttn-9jt-9l7.mp3"],files=new Set([...pack,...audio]);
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
