import {fresh,apply,restore} from './progress.js';
import {day} from './learning.js';

const api='/api/progress',guestKey='kotoba.progress.v1',prefix='kotoba.v4.';
function get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const loggedData=p=>p&&(p.xp||p.planLevel||p.cursorAt||Object.keys(p.records||{}).length||Object.keys(p.letters||{}).length||Object.keys(p.days||{}).length||p.goal!==10);
function preferences(p){return {name:p.name,kana:p.kana,rom:p.rom,audio:p.audio}}
async function connect(warn,identity){
 let key='',offline=false,ready=false,timeout,busy=false,onChange=()=>{},onStatus=()=>{},queue=[],pendingMerge=false;
 const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{warn();return false}};
 const erase=k=>{try{localStorage.removeItem(k)}catch{warn()}};
 const legacy=get(guestKey);
 const prefs=get(prefix+'options')||preferences(legacy||fresh());
 let guest=restore(legacy);
 const p=fresh();
 const local=()=>{p.name=String(prefs.name||'Pelajar').slice(0,16);for(const k of ['kana','rom','audio'])p[k]=prefs[k]!==false};
 const fetchData=async(query,events=[])=>{
  const opts={cache:'no-store',signal:AbortSignal.timeout?.(7000)};
  if(events.length)Object.assign(opts,{method:'POST',headers:{'Content-Type':'application/json','X-Kotoba-Account':key},body:JSON.stringify(events)});
  const r=await fetch(api+'?'+query,opts);
  if(r.status===401&&!key)return null;
  if(r.status===409||r.status===401){location.reload();throw Error('account')}
  if(!r.ok)throw Error('sync');
  const data=await r.json();
  if(key&&data.key!==key){location.reload();throw Error('account')}
  return data;
 };
 try{key=(await (identity||fetchData('who=1')))?.key||''}catch{offline=true}
 const cache=prefix+'cache.'+key,queued=prefix+'out.'+key+'.';
 let {base,cursor}=key&&get(cache)||{base:key?fresh():guest,cursor:0};
 function restoreQueue(){
  const n=queue.length;
  if(!key)return false;
  try{
   const ids=new Set(queue.map(e=>e.uid));
   for(const k of Object.keys(localStorage))if(k.startsWith(queued)){
    const e=get(k);if(e&&!ids.has(e.uid))queue.push(e);
   }
   queue.sort((a,b)=>a.at-b.at);
  }catch{warn()}
  return n!==queue.length;
 }
 function expose(){
  Object.assign(p,structuredClone(base));p.extra??={};p.mocks??={};
  for(const e of queue)apply(p,e);
  local();
 }
 const status=()=>({signed:!!key,offline,waiting:queue.length,importable:!!key&&!!loggedData(guest),busy});
 function flushLater(){
  clearTimeout(timeout);
  timeout=setTimeout(sync,450);
 }
 async function sync(){
  if(busy||!key)return;
  busy=true;onStatus();
  let changed=false;
  try{
   changed=restoreQueue();
   let more=false;
   do{
    const big=queue.findIndex(e=>e.type==='merge'||e.order);
    const limit=big===0?1:big>0?Math.min(40,big):40;
    const batch=more?[]:queue.slice(0,limit);
    const result=await fetchData('after='+cursor,batch);
    more=result.more;
    const own=new Set(queue.map(e=>e.uid));
    for(const e of result.events){
     apply(base,e);
     if(!own.has(e.uid))changed=true;
    }
    if(result.events.length){
     cursor=result.cursor;
     const done=new Set(result.events.map(e=>e.uid));
     const stored=put(cache,{base,cursor});
     if(stored)for(const id of done)erase(queued+id);
     queue=queue.filter(e=>!done.has(e.uid));
    }
    if(!more&&!result.events.length&&batch.length)throw Error('cursor');
   }while(more||queue.length);
   offline=false;
  }catch{offline=true}
  finally{
   busy=false;
   if(changed||!ready)expose();
   if(ready&&changed)onChange();
   onStatus();
  }
 }
 restoreQueue();expose();
 const send=(event)=>{
  const e={...event,date:day(),at:Date.now(),uid:crypto.randomUUID()};
  apply(p,e);
  if(!key){put(guestKey,p);return true}
  queue.push(e);
  const stored=put(queued+e.uid,e);
  onStatus();flushLater();return stored;
 };
 function merge(){
  if(!status().importable||pendingMerge)return;
  pendingMerge=true;
  const profile=structuredClone(guest);
  for(const k of Object.keys(preferences(profile)))delete profile[k];
  if(send({type:'merge',profile})){
    erase(guestKey);guest=null;
  }
  pendingMerge=false;
  onChange();onStatus();
 }
 function savePrefs(){Object.assign(prefs,preferences(p));put(prefix+'options',prefs)}
 savePrefs();
 if(key&&!cursor)await sync();
 ready=true;
 function listen(change,statusChange){
  onChange=change;onStatus=statusChange;
  if(key){
   if(cursor)flushLater();
   window.addEventListener('focus',sync);
   window.addEventListener('online',sync);
   window.addEventListener('storage',e=>{if(e.key?.startsWith(queued)&&e.newValue)flushLater()});
   setInterval(()=>{if(document.visibilityState==='visible')sync()},35000);
   document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible')return sync();
    if(!queue.length||busy)return;
    const body=JSON.stringify(queue.slice(0,15));
    if(new Blob([body]).size<61000)fetch(api+'?after='+cursor,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','X-Kotoba-Account':key},body}).catch(()=>{});
   });
  }else{
   window.addEventListener('online',()=>{if(offline)location.reload()});
  }
 }
 return {p,send,sync,listen,savePrefs,status,merge};
}
export {connect};
