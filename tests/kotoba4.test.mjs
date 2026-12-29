import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {connect} from '../public/sync.js';
import {handleProgress} from '../app/api/progress/service.mjs';
import {fresh,restore,apply,passed,due,nextDue,level} from '../public/progress.js';
import {practiceSet,accepts} from '../public/training.js';
import {words,groups} from '../public/material.js';
import {grammar,exam} from '../public/course.js';

const date='2026-12-27';
function createDb(){
 const sqlite=new DatabaseSync(':memory:');
 sqlite.exec(readFileSync('drizzle/0000_learning.sql','utf8'));
 return {
  prepare(sql){const q=sqlite.prepare(sql);return {bind(...args){return {all:()=>({results:q.all(...args)}),run:()=>q.run(...args)}}}},
  batch(queries){return queries.map(q=>q.run())}
 };
}
const event=(fields,d=date)=>({uid:crypto.randomUUID(),at:Date.parse(d),date:d,...fields});
const study=(id,ok,d=date,mode='quiz')=>event({type:'study',ok,id,mode},d);
test('Account data stays separate, and retries are idempotent on actual SQLite schema',async()=>{
 const db=createDb();
 const call=(user,key,body,after=0)=>handleProgress(new Request('https://site.test/api/progress?after='+after,{method:body?'POST':'GET',headers:{...(user?{'oai-authenticated-user-id':user}:{}),'content-type':'application/json','x-kotoba-account':key||''},body:body&&JSON.stringify(body)}),db);
 assert.equal((await call()).status,401);
 const a=await (await call('A')).json(),b=await (await call('B')).json();
 assert.notEqual(a.key,b.key);
 const events=[study('phone',true),study('laptop',false)];
 assert.equal((await call('B',a.key,events)).status,409);
 const saved=await(await call('A',a.key,events)).json();
 assert.deepEqual(saved.events,events);
 assert.deepEqual((await(await call('B')).json()).events,[]);
 assert.deepEqual((await(await call('A',a.key,events,saved.cursor)).json()).events,[]);
 assert.deepEqual((await(await call('A')).json()).events,events);
});
test('Two separate device caches, guest merge, offline edits, simultaneous changes, reload and account isolation',async()=>{
 const db=createDb();
 const laptop={},phone={},guest='kotoba.progress.v1';
 laptop[guest]=JSON.stringify({...fresh(),records:{laptop:{saved:true,status:'hard'}},quiz:{right:5,total:10},days:{[date]:['laptop']}});
 let online=true;
 const local=memory=>new Proxy(memory,{get(target,key){
   if(key==='getItem')return k=>target[k]??null;
   if(key==='setItem')return (k,v)=>target[k]=v;
   if(key==='removeItem')return k=>delete target[k];
   return target[key];
 }});
 function use(device,user='learner'){
  globalThis.localStorage=local(device);
  globalThis.fetch=(url,opts)=>{
   if(!online)throw Error('offline');
   return handleProgress(new Request('https://test.invalid'+url,{...opts,headers:{...opts.headers,'oai-authenticated-user-id':user}}),db);
  };
 }
 const warn=()=>assert.fail('storage error');
 use(laptop);
 const a=await connect(warn);
 assert.ok(a.status().importable);
 a.merge();await a.sync();assert.equal(a.status().waiting,0);
 assert.ok(!laptop[guest]);
 const drill=practiceSet(a.p,'ketik','tech','reading');
 drill[0].ok=true;
 a.send({type:'study',mode:'typing',id:drill[0].w.id,ok:true,checkpoint:checkpoint('ketik',{i:0,cat:'tech',part:0,items:drill},'reading',true)});
 a.send({type:'position',cat:'tech',id:'phone',mix:false});
 await a.sync();
 use(phone);
 const b=await connect(warn);
 const continued=decode(b.p.checkpoint);
 assert.equal(continued.score,1);assert.equal(continued.items[continued.i].w.id,drill[1].w.id);
 assert.equal(b.p.last,'phone');assert.equal(b.p.records.laptop.saved,true);
 assert.equal(b.p.quiz.total,10);assert.equal(b.p.typing.right,1);
 online=false;
 b.send({type:'letter',script:'hiragana',char:'あ',reverse:true,ok:false});
 await b.sync();
 assert.ok(b.status().waiting&&b.status().offline);
 online=true;
 use(laptop);
 a.send({type:'exam',id:1,score:90});await a.sync();
 use(phone);await b.sync();
 assert.equal(b.p.chapters[1].best,90);assert.equal(b.p.letters.hiragana['あ'].write,false);
 use(laptop);await a.sync();
 assert.equal(a.p.xp,b.p.xp);assert.equal(a.p.xp,36);
 const reloaded=await connect(warn);
 assert.equal(reloaded.p.xp,36);
 const chapter=exam(18);chapter[0].ok=true;
 reloaded.send({type:'resume',kind:'n3',part:18,ok:true,checkpoint:checkpoint('tes-n3',{i:0,cat:'n3',part:18,items:chapter})});
 reloaded.send({type:'lesson',id:57});
 reloaded.send({type:'plan',level:'n2'});
 reloaded.send({type:'practice7',kind:'partikel',id:'7',ok:false});
 reloaded.send({type:'result7',kind:'simulasi',level:'n1',score:87});
 reloaded.send({type:'result7',kind:'penempatan',level:'n3',score:52});
 await reloaded.sync();
 use(phone);await b.sync();
 assert.equal(b.p.planLevel,'n2');
 assert.equal(b.p.extra.partikel.miss['7'],true);
 assert.equal(b.p.mocks.n1.best,87);
 assert.equal(b.p.placement.level,'n3');
 const synced=decode(b.p.checkpoint);
 assert.equal(synced.i,1);assert.equal(synced.part,18);assert.equal(synced.items[1].prompt,chapter[1].prompt);
 assert.equal(synced.score,1);assert.equal(b.p.notes[57],true);
 b.send({type:'resume',kind:'n3',part:18,ok:true,checkpoint:null});
 b.send({type:'exam',id:18,score:90});await b.sync();
 use(laptop);await reloaded.sync();
 assert.equal(reloaded.p.chapters[18].best,90);
 assert.equal(reloaded.p.chapters[1].best,90);
 assert.equal(reloaded.p.checkpoint,null);
 assert.equal(passed(reloaded.p,0),1);assert.equal(passed(reloaded.p,2),1);
 use(laptop,'someone-else');
 const other=await connect(warn);assert.equal(other.p.xp,0);assert.equal(other.p.records.laptop,undefined);
});
test('Review intervals advance at most once per day, mistakes reset and late uploads do not erase a newer rating',()=>{
 const p=fresh();
 apply(p,study('laptop',false));assert.equal(due(p,date).length,1);
 apply(p,study('laptop',true));assert.equal(nextDue(p),'2026-12-28');
 apply(p,study('laptop',true));assert.equal(nextDue(p),'2026-12-28');
 for(const next of ['2026-12-31','2027-01-07','2027-01-21','2027-02-20','2027-04-21']){
  apply(p,study('laptop',true,nextDue(p),'review'));assert.equal(nextDue(p),next);
 }
 apply(p,study('laptop',false));assert.equal(p.records.laptop.status,'known');
 apply(p,study('laptop',false,'2027-04-21'));
 assert.equal(p.records.laptop.stage,0);assert.equal(due(p,'2027-04-21').length,1);
});
test('All 11,024 cards and all groups work for typing and listening with unambiguous choices',()=>{
 assert.equal(words.filter(w=>w.cat==='verb').length,150);
 for(const w of words){
  assert.ok(accepts(w,w.rom));assert.ok(accepts(w,w.kana));assert.ok(accepts(w,w.jp,true));
  assert.ok(!accepts(w,''));
 }
 const school=words.find(w=>w.jp==='学校');
 for(const read of ['gakkou','gakkō','がっこう','ガッコウ','GAKKOU'])assert.ok(accepts(school,read));
 assert.ok(!accepts(school,'gakko'));
 for(const {id} of groups)for(const kind of ['menyimak','ketik'])for(const target of ['jp','meaning']){
  const items=practiceSet(fresh(),kind,id,target);
  assert.equal(items.length,10);
  for(const q of items){
   assert.equal(new Set(q.options).size,4);
   assert.ok(q.options.includes(q.answer));
   if(kind==='menyimak')assert.equal(words.filter(w=>w.kana===q.w.kana).length,1);
  }
 }
});
test('N5 path, grammar, best scores, level and badges',()=>{
 assert.equal(grammar.length,653);
 const p=fresh();
 for(let i=0;i<8;i++){
  const items=exam(i);
  assert.equal(items.length,i===7?20:10);
  for(const q of items){
   assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));assert.ok(q.tip);
  }
  apply(p,event({type:'exam',id:i,score:80}));apply(p,event({type:'exam',id:i,score:60}));
 }
 assert.equal(passed(p),8);assert.equal(p.xp,280);assert.equal(level(p),3);
 assert.equal(p.badges.graduate,date);
 const loaded=restore(p);assert.equal(passed(loaded),8);assert.equal(loaded.xp,280);
});


import {checkpoint,decode} from '../public/checkpoints.js';
import {recordings} from '../public/recordings.js';
import {statSync} from 'node:fs';
test('Resume a typed drill and all eight exams after reloading. Dismiss a completed checkpoint.',()=>{
 const p=fresh();
 const items=practiceSet(p,'ketik','verb','reading');
 items[0].ok=true;
 const cp=checkpoint('ketik',{i:0,cat:'verb',part:0,items},'reading',true);
 apply(p,{...study(items[0].w.id,true),checkpoint:cp});
 const round=decode(restore(p).checkpoint);
 assert.equal(round.i,1);assert.equal(round.score,1);assert.equal(round.items[1].w.id,items[1].w.id);
 for(let i=0;i<8;i++){
  const items=exam(i);items[0].ok=true;
  const saved=checkpoint('tes-n5',{i:1,cat:'all',part:i,items});
  const restored=decode(JSON.parse(JSON.stringify(saved)));
  assert.equal(restored.items[2].prompt,items[2].prompt);
  assert.equal(restored.score,1);
  assert.equal(checkpoint('tes-n5',{i:items.length-1,cat:'all',part:i,items}),null);
  saved.rows[0][0]='<div>';assert.equal(decode(saved),null);
 }
 apply(p,{...study(items[1].w.id,false),checkpoint:null});
 assert.ok(!restore(p).checkpoint);
});
test('Audio Kotoba has 58 playable files and every supported category forms a full round',()=>{
 assert.equal(recordings.size,58);
 const cats=new Set();
 for(const id of recordings){
  assert.ok(statSync('public/audio/'+id+'.mp3').size>3000);
  cats.add(words.find(w=>w.id===id).cat);
 }
 for(const cat of cats){
  const items=practiceSet(fresh(),'menyimak',cat,'jp',undefined,true);
  assert.equal(items.length,10,cat);
  assert.ok(items.every(q=>recordings.has(q.w.id)));
  const recovered=decode(checkpoint('menyimak',{i:2,cat,part:0,items},'jp',true));
  assert.equal(recovered.items[3].w.id,items[3].w.id);
 }
});
