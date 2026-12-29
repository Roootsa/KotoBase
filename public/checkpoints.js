import {byId,allGroups as groups} from './material.js';
import {recordings} from './recordings.js';

import {tracks,countGrammar} from './levels.js';
const kinds={'tes-n2':'Tes bab N2','tes-n1':'Tes bab N1',ketik:'Kuis ketik',menyimak:'Kuis menyimak',ulasan:'Ulasan',latihan:'Kuis tata bahasa','tes-n5':'Tes bab N5','tes-n4':'Tes bab N4','tes-n3':'Tes bab N3'};
function checkpoint(k,s,style,pack){
 if(!Object.hasOwn(kinds,k))return null;
 const i=s.i+1;
 if(i>=s.items.length)return null;
 return {k,i,part:s.part,style,pack,cat:s.cat,rows:s.items.map(q=>q.w?[q.w.id,q.reverse,!!q.ok]:
   [q.prompt,q.sub,q.answer,q.options,q.tip,q.lesson??0,!!q.ok])};
}
function decode(cp){
 if(!cp||typeof cp.k!=='string'||!Object.hasOwn(kinds,cp.k)||
   (cp.k==='ketik'&&!['meaning','reading'].includes(cp.style))||
   (cp.k==='menyimak'&&!['meaning','jp'].includes(cp.style))||!Array.isArray(cp.rows)||cp.rows.length>(cp.k.startsWith('tes-')?20:10)||
   !Number.isInteger(cp.i)||cp.i<1||cp.i>=cp.rows.length||!groups.some(g=>g.id===cp.cat)||
   !Number.isInteger(cp.part)||cp.part<0||cp.part>=countGrammar||cp.k.startsWith('tes-')&&cp.k!=='tes-'+tracks[Math.floor(cp.part/8)])return null;
 const result={i:cp.i,cat:cp.cat,part:cp.part,items:[],score:0};
 for(const row of cp.rows){
  if(!Array.isArray(row))return null;
  if(cp.k.startsWith('tes-')||cp.k==='latihan'){
   const [prompt,sub,answer,options,tip,lesson,ok]=row;
   if(!Array.isArray(options)||options.length!==4||!options.includes(answer)||!Number.isInteger(lesson)||lesson<0||lesson>=countGrammar||
    [prompt,sub,answer,tip,...options].some(x=>typeof x!=='string'||/[<>]/.test(x)||x.length>500))return null;
   result.items.push({prompt,sub,answer,options,tip,lesson,ok:!!ok});
  }else{
   const [id,reverse,ok]=row;
   if(!Object.hasOwn(byId,id)||typeof id!=='string'||(cp.k==='menyimak'&&cp.pack&&!recordings.has(id)))return null;
   result.items.push({w:byId[id],reverse:!!reverse,ok:!!ok});
  }
 }
 for(const q of result.items.slice(0,cp.i)){q.done=true;if(q.ok)result.score++}
 return result;
}
export {kinds,checkpoint,decode};
