import {verbGroups} from './verb-groups.js';
import {words,byId,sentences} from './material.js';

export const defaults=()=>({name:"Pelajar",goal:10,kana:true,rom:true,audio:true,records:{},days:{},quiz:{right:0,total:0},sentence:{right:0,total:0},category:'all',last:'laptop',order:null});
export function day(offset=0,now=new Date()){
  const date=new Date(now);
  date.setDate(date.getDate()+offset);
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
export function streak(p,now=new Date()){
  const active=d=>p.days[d]?.length||p.activity?.[d];
  let n=0,offset=active(day(0,now))?0:-1;
  while(active(day(offset--,now)))n++;
  return n;
}
export function progress(p,id,result,mode='cards',today=day()){
  const daily=p.days[today]??=[];
  if(!daily.includes(id))daily.push(id);
  const r=p.records[id]??={};
  if(result==='seen')return;
  r.status=result?'known':'hard';
  if(!result)r.misses=(r.misses||0)+1;
  if(mode!=='cards'){
    p[mode].total++;
    if(result)p[mode].right++;
  }
}
const cached=new Map();
export function list(p,filter){
 if(filter==='all')return words.slice();
 if(!['saved','hard','known','new'].includes(filter)){
  if(!cached.has(filter))cached.set(filter,computeList(p,filter));
  return cached.get(filter).slice();
 }
 return computeList(p,filter);
}
function computeList(p,filter){
 const status=w=>p.records[w.id]?.status;
 if(filter==='saved')return Object.keys(p.records).filter(id=>p.records[id]?.saved&&Object.hasOwn(byId,id)).map(id=>byId[id]);
 if(filter==='known'||filter==='hard')return Object.keys(p.records).filter(id=>p.records[id]?.status===filter&&Object.hasOwn(byId,id)).map(id=>byId[id]).sort((a,b)=>(p.records[b.id].misses||0)-(p.records[a.id].misses||0));
 if(filter==='new')return words.filter(w=>!status(w));
 if(filter==='verb')return words.filter(w=>!!verbGroups[w.jp]);
 if(/^n[1-5]$/.test(filter))return words.filter(w=>w.level===filter);
 return words.filter(w=>filter==='all'||w.cat===filter||w.unit===filter);
}
export function shuffled(input){
 const a=[...input];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
export function questions(p,filter){
 const pool=shuffled(list(p,filter));
 if(!['hard','known','saved','new'].includes(filter)){
   const priority=w=>({hard:0,known:2})[p.records[w.id]?.status]??1;
   pool.sort((a,b)=>priority(a)-priority(b));
 }
 return pool.slice(0,10).map((word,i)=>{
   const reverse=i%2===1;
   const distractors=pickOther(word,pool.length>=4&&filter!=='all'?pool:words.filter(x=>x.cat===word.cat));
   return {word, reverse, options:shuffled([word,...distractors])};
 });
}
export function builds(filter){
 return sentences.filter(x=>filter==='all'||x.categories.includes(filter)).map(s=>{
   const bank=shuffled(s.tokens.map((_,i)=>i));
   const trial=bank.map(i=>s.tokens[i].jp).join('');
   if(s.valid.includes(trial))bank.push(bank.shift());
   return {...s,bank,picked:[],hint:false};
 });
}
export function evaluate(s){
 return s.valid.includes(s.picked.map(i=>s.tokens[i].jp).join(''));
}
export function deck(p,filter,resume=false){
 const cards=list(p,filter);
 if(resume && Array.isArray(p.order)&&p.order.length){
   const allowed=new Set(cards.map(w=>w.id));
   const old=new Set(p.order.filter(id=>allowed.has(id)));
   return [...old].map(id=>byId[id]).concat(shuffled(cards.filter(w=>!old.has(w.id))));
 }
 return cards;
}

export function pickOther(word,pool){
 const picked=[word];
 const add=xs=>{
  for(const x of shuffled(xs)){
   if(!picked.some(o=>o.jp===x.jp||o.kana===x.kana||o.meaning.toLowerCase().split(',')[0]===x.meaning.toLowerCase().split(',')[0]))picked.push(x);
   if(picked.length===4)break;
  }
 };
 add(pool);if(picked.length<4)add(words);
 return picked.slice(1);
}
