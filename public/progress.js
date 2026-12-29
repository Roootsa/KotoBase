import {decode} from './checkpoints.js';
import {defaults,day,progress,streak} from './learning.js';
import {words,byId,allGroups as groups} from './material.js';
import {letterSets} from './letter-sets.js';

import {countGrammar,countChapters} from './levels.js';
const gaps=[1,3,7,14,30,60], modes=['quiz','sentence','typing','listening','review','grammar'];
const idsByIndex=words.map(w=>w.id);
const exists=id=>typeof id==='string'&&Object.hasOwn(byId,id);
const validGroup=c=>groups.some(g=>c===g.id)||['hard','known','saved','new'].includes(c);
const count=n=>Number.isSafeInteger(n)&&n>0?n:0;
const iso=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s);
const after=(d,n)=>day(n,new Date(d+'T12:00:00'));
function fresh(){
 const p={...defaults(),xp:0,extra:{},mocks:{},activity:{},badges:{},chapters:{},letters:{},notes:{},cursorAt:0};
 for(const k of modes)p[k]??={right:0,total:0};
 return p;
}
const due=(p,today=day())=>Object.keys(p.records).filter(id=>p.records[id]?.due<=today&&exists(id)).map(id=>byId[id]).sort((a,b)=>p.records[a.id].due.localeCompare(p.records[b.id].due));
const nextDue=p=>Object.values(p.records).map(r=>r.due).filter(Boolean).sort()[0];
const level=p=>1+Math.floor(p.xp/100);
const passed=(p,index=0)=>Array.from({length:8},(_,j)=>p.chapters[index*8+j]).filter(c=>c?.best>=80).length;
const awards=[
 ['first','Langkah pertama','Raih XP pertamamu','flag',p=>p.xp>0],
 ['ten','Pencinta kata','Hafal 10 kata','book',p=>Object.values(p.records).filter(r=>r.status==='known').length>=10],
 ['listen','Telinga tajam','Jawab benar 10 soal menyimak','sound',p=>p.listening.right>=10],
 ['type','Jari terampil','Ketik 10 jawaban benar','keyboard',p=>p.typing.right>=10],
 ['recall','Daya ingat','Jawab benar 10 soal ulasan','rotate',p=>p.review.right>=10],
 ['chain','Konsisten','Belajar 3 hari beruntun','flame',(p,d)=>streak(p,new Date(d+'T12:00:00'))>=3],
 ['chapter','Naik kelas','Lulus satu bab N5','target',p=>passed(p)>0],
 ['graduate','Penjelajah N5','Lulus seluruh 8 bab','trophy',p=>passed(p)===8],
 ['n4pass','Penjelajah N4','Lulus seluruh 8 bab N4','trophy',p=>passed(p,1)===8],
 ['n2pass','Penjelajah N2','Lulus seluruh 8 bab N2','trophy',p=>passed(p,3)===8],
 ['n1pass','Penjelajah N1','Lulus seluruh 8 bab N1','trophy',p=>passed(p,4)===8],
 ['n3pass','Penjelajah N3','Lulus seluruh 8 bab N3','trophy',p=>passed(p,2)===8]
];
function unlock(p,d){
 for(const [key,,,,test] of awards)if(!p.badges[key]&&test(p,d))p.badges[key]=d;
}

const isTrack=v=>typeof v==='string'&&/^n[1-5]$/.test(v);
const newKinds=['ubah','partikel','dialog','simulasi','penempatan','harian'];
const validKey=k=>typeof k==='string'&&/^[a-z0-9-]{1,80}$/.test(k)&&!Object.hasOwn(Object.prototype,k);
function mergeNew(p,src){
 p.extra??={};p.mocks??={};
 for(const k of newKinds){
  const old=src.extra?.[k];if(!old)continue;
  const target=p.extra[k]??={total:0,right:0,miss:{},recent:{}};
  target.total+=count(old.total);target.right+=Math.min(count(old.total),count(old.right));
  for(const [id,at] of Object.entries(old.recent||{}))if(validKey(id)&&count(at)>(target.recent[id]||0)){
   target.recent[id]=at;
   if(old.miss?.[id])target.miss[id]=true;else delete target.miss[id];
  }
 }
 if(isTrack(src.planLevel)&&count(src.planAt)>(p.planAt||0)){p.planLevel=src.planLevel;p.planAt=src.planAt}
 if(isTrack(src.placement?.level)&&count(src.placement.at)>(p.placement?.at||0))p.placement={at:src.placement.at,level:src.placement.level,score:Math.min(100,count(src.placement.score))};
 for(const [k,m] of Object.entries(src.mocks||{}))if(isTrack(k)&&m){
  const prev=p.mocks[k]??={best:0,tries:0};
  prev.tries+=count(m.tries);prev.best=Math.max(prev.best,Math.min(100,count(m.best)));
 }
}
function importProfile(p,src,date){
 if(!src||typeof src!=='object')return;
 if(src.checkpointAt>(p.checkpointAt||0)&&decode(src.checkpoint)){p.checkpointAt=count(src.checkpointAt);p.checkpoint=src.checkpoint}
 mergeNew(p,src);
 const empty=!Object.keys(p.records).length&&!p.xp;
 for(const [k,ids] of Object.entries(src.days||{}))if(iso(k)&&Array.isArray(ids))p.days[k]=[...new Set([...(p.days[k]||[]),...ids.filter(exists)])];
 for(const k of Object.keys(src.activity||{}))if(iso(k))p.activity[k]=1;
 for(const [id,r] of Object.entries(src.records||{})){
  if(!exists(id)||!r)continue;
  const prev=p.records[id]??={};
  if(r.saved&&!prev.markAt)prev.saved=true;
  if(!['known','hard'].includes(r.status))continue;
  prev.misses=(prev.misses||0)+count(r.misses);
  if(!prev.status||count(r.at)>count(prev.at))Object.assign(prev,{status:r.status,stage:Math.min(6,count(r.stage)),at:count(r.at),rated:iso(r.rated)?r.rated:null,due:iso(r.due)?r.due:r.status==='hard'?date:after(date,1)});
 }
 for(const k of modes)for(const f of ['right','total'])p[k][f]+=count(src[k]?.[f]);
 for(const script of Object.keys(letterSets)){
  if(!src.letters?.[script])continue;
  const bank=letterSets[script];
  for(const char of bank){
   const t=src.letters?.[script]?.[char];if(!t)continue;
   const a=(p.letters[script]??={})[char]??={right:0,total:0};
   a.right+=count(t.right);a.total+=count(t.total);
   for(const field of ['read','write'])if(typeof t[field]==='boolean'&&a[field]===undefined)a[field]=t[field];
  }
 }
 for(const [key] of awards)if(iso(src.badges?.[key]))p.badges[key]=src.badges[key];
 for(let i=0;i<countChapters;i++){
  const c=src.chapters?.[i];if(!c)continue;
  const a=p.chapters[i]??={best:0,tries:0};
  a.tries+=count(c.tries);a.best=Math.min(100,Math.max(a.best,count(c.best)));
 }
 for(const k of Object.keys(src.notes||{}))if(/^[0-9]{1,4}$/.test(k)&&+k<countGrammar)p.notes[k]=true;
 p.xp+=count(src.xp);
 if(empty||count(src.cursorAt)>p.cursorAt){
  if(validGroup(src.category))p.category=src.category;
  if(exists(src.last))p.last=src.last;
  p.cursorAt=count(src.cursorAt);
  if(Array.isArray(src.order))p.order=src.order.filter(exists);
 }
 if(empty&&[5,10,15,20,30,60].includes(src.goal))p.goal=src.goal;
 unlock(p,date);
}
function apply(p,e){
 const {date,at,type}=e;
 if(!iso(date))return;
 if((type==='study'||type==='resume')&&Object.hasOwn(e,'checkpoint')&&at>=(p.checkpointAt||0)){
   p.checkpointAt=at;p.checkpoint=decode(e.checkpoint)?e.checkpoint:null;
 }
 switch(type){
  case 'merge':return importProfile(p,e.profile,date);
  case 'goal':if([5,10,15,20,30,60].includes(e.value))p.goal=e.value;return;
  case 'plan':
   if(isTrack(e.level)&&at>=(p.planAt||0)){p.planLevel=e.level;p.planAt=at}
   return;
  case 'result7':{
   if(!isTrack(e.level)||!['penempatan','simulasi'].includes(e.kind)||!Number.isInteger(e.score)||e.score<0||e.score>100)return;
   if(e.kind==='penempatan'){
    if(at>=(p.placement?.at||0))p.placement={level:e.level,score:e.score,at};
   }else{
    p.mocks??={};const item=p.mocks[e.level]??={best:0,tries:0};
    item.tries++;item.best=Math.max(item.best,e.score);
   }
   break;
  }
  case 'practice7':{
   if(!newKinds.includes(e.kind)||!validKey(e.id)||typeof e.ok!=='boolean')return;
   p.extra??={};const t=p.extra[e.kind]??={total:0,right:0,miss:{},recent:{}};
   t.total++;if(e.ok)t.right++;
   if(at>=(t.recent[e.id]||0)){
    t.recent[e.id]=at;if(e.ok)delete t.miss[e.id];else t.miss[e.id]=true;
   }
   if(!e.word)p.xp+=e.ok?5:1;
   break;
  }
  case 'mark':{
   if(!exists(e.id))return;
   const r=p.records[e.id]??={};
   if((r.markAt||0)<=at){r.saved=!!e.saved;r.markAt=at}
   return;
  }
  case 'position':
   if(at>=p.cursorAt&&validGroup(e.cat)&&exists(e.id)){
    p.last=e.id;p.category=e.cat;p.cursorAt=at;
    if(Array.isArray(e.order))p.order=(e.indexed?e.order.map(i=>idsByIndex[i]):e.order).filter(exists);
    else if(!e.mix)p.order=null;
   }
   return;
  case 'letter':{
   if(!Object.hasOwn(letterSets,e.script)||!letterSets[e.script].includes(e.char))return;
   const a=(p.letters[e.script]??={})[e.char]??={right:0,total:0};
   const field=e.reverse?'write':'read';
   a.total++;if(e.ok)a.right++;
   if(at>=(a[field+'At']||0)){a[field]=!!e.ok;a[field+'At']=at}
   p.xp+=e.ok?5:1;break;
  }
  case 'study':{
   if(!exists(e.id)||!['cards',...modes].includes(e.mode))return;
   const r=p.records[e.id]??={};
   const prev={...r},ok=e.ok===true,seen=e.ok==='seen';
   progress(p,e.id,seen?'seen':ok,e.mode,date);
   if(!seen){
    if(!r.at||at>=r.at){
     if(!ok){r.stage=0;r.due=date}
     else if(!r.stage||!r.due||r.due<=date){
      r.stage=Math.min(gaps.length,(r.stage||0)+1);
      r.due=after(date,gaps[r.stage-1]);
     }
     r.at=at;r.rated=date;
    }else r.status=prev.status;
    if(e.mode!=='cards'||prev.rated!==date)p.xp+=ok?e.mode==='review'?8:5:1;
   }
   break;
  }
  case 'lesson':
   if(!Number.isInteger(e.id)||e.id<0||e.id>=countGrammar)return;
   if(!p.notes[e.id])p.xp+=5;
   p.notes[e.id]=true;break;
  case 'exam':{
   if(!Number.isInteger(e.id)||e.id<0||e.id>=countChapters||!Number.isInteger(e.score)||e.score<0||e.score>100)return;
   const a=p.chapters[e.id]??={best:0,tries:0};
   p.xp+=e.score>=80&&a.best<80?30:5;
   a.tries++;a.best=Math.max(a.best,e.score);a.latest=e.score;break;
  }
  case 'resume':{
   if(!['grammar','n5','n4','n3','n2','n1','typing','listening','review'].includes(e.kind))return;
   if(e.kind==='grammar'){
    p.grammar.total++;if(e.ok)p.grammar.right++;
    p.xp+=e.ok?5:1;
   }
   if(!p.resume||at>=p.resume.at)p.resume={at,kind:e.kind,part:count(e.part),id:exists(e.id)?e.id:null};
   break;
  }
  default:return;
 }
 p.activity[date]=1;
 unlock(p,date);
}
function restore(src){const p=fresh();importProfile(p,src,day());return p}
export {fresh,restore,apply,level,passed,awards,due,nextDue,gaps};
