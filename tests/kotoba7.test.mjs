import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import * as course from '../public/course.js';
import {words} from '../public/material.js';
import {tracks} from '../public/levels.js';
import {fresh,restore,apply} from '../public/progress.js';
import {todayPlan,dailyRound,verbQuiz,examSet,particleQuiz,answerRound,dialogue,placementLevel,particles,scenes,scores} from '../public/practice7.js';
import {lookup} from '../public/search.js';
import {furidata} from '../public/furidata.js';
import {ruby} from '../public/ruby.js';
import {table} from '../public/verbs.js';
import {list,day} from '../public/learning.js';
import {corrections} from '../public/corrections.js';
const read=path=>readFileSync(new URL('../public'+path,import.meta.url));
const options=(items,n=4)=>items.forEach(q=>{
 assert.equal(q.options.length,n,q.prompt);
 assert.equal(new Set(q.options).size,n,q.prompt);
 assert.ok(q.options.every(x=>x&&x.trim())&&q.options.includes(q.answer),q.prompt);
});
test('Audit totals, fields and original unique IDs retained',()=>{
 assert.equal(words.length,11024);
 for(const k of ['id','jp'])assert.equal(new Set(words.map(w=>w[k])).size,words.length);
 for(const w of words){
  assert.match(w.rom,/^[a-zāīūēō '-]+$/i,w.jp);assert.match(w.kana,/^[ぁ-ゖー]+$/u,w.jp);
  assert.ok(w.meaning.trim()&&tracks.includes(w.level));assert.equal(!!w.ex,!!w.translation);
 }
 assert.deepEqual(tracks.map(track=>list({},track).length),[1079,1216,1770,2840,4119]);
 assert.equal(Object.keys(corrections).length,1821);
});
test('Two-way dictionary, explicit directions, loanwords, romanization and alternate readings',()=>{
 for(const [q,d,jp] of [['makan','id','食べる'],['laptop','id','ノートパソコン'],['sekolah','id','学校'],['学校','jp','学校'],['TABERU','jp','食べる'],['たべる','auto','食べる'],['タベル','jp','食べる'],['nōto pasokon','jp','ノートパソコン'],['joshu','jp','助手']])assert.equal(lookup(q,d)[0]?.jp,jp,q);
 assert.ok(lookup('hp','id').some(w=>w.jp==='スマホ'));
 assert.ok(lookup('たいか','jp').some(w=>w.jp==='大家'));
 assert.equal(lookup('学校','id').length,0);assert.equal(lookup('食べる','jp')[0].meaning,'Makan');
});
test('Every conjugation table produces valid rows with consistent readings',()=>{
 const verbs=list({},'verb');assert.equal(verbs.length,1666);
 for(const w of verbs){
  const rows=table(w);
  assert.ok(rows.length>=9&&rows.length<=16,w.jp);
  for(const r of rows){
   assert.ok(r.jp&&r.kana&&r.rom&&r.label&&r.meaning,w.jp);
   assert.doesNotMatch(r.jp+r.kana+r.rom,/undefined|null/);
   assert.match(r.kana,/^[ぁ-ゖー]+$/u,w.jp);
   assert.match(r.rom,/^[a-zāīūēō '-]+$/i,w.jp);
  }
 }
 for(const [jp,n,s] of [['食べる',5,'食べられる'],['選ぶ',5,'選べる'],['書く',3,'書いた'],['来る',2,'来ない'],['行く',4,'行って'],['読む',4,'読んで'],['買う',2,'買わない'],['する',5,'できる'],['ある',2,'ない']]){
  const w=verbs.find(w=>w.jp===jp);assert.equal(table(w).find(r=>r.n===n)?.jp,s,jp);
 }
 for(const lv of tracks)for(let n=1;n<16;n++){
  const qs=verbQuiz(fresh(),null,n,lv);assert.ok(qs.length);options(qs);
 }
});
test('Furigana, contextual token boundaries, dialogue and particle practice',()=>{
 for(const [s,tokens] of Object.entries(furidata))assert.equal(tokens.map(x=>x[0]).join(''),s);
 for(const w of words.filter(w=>w.ex))assert.ok(furidata[w.ex],w.jp);
 assert.equal(ruby('食べる','たべる'),'<ruby>食<rt>た</rt></ruby>べる');
 assert.equal(particles.length,30);for(const p of particles)assert.ok(furidata[p[2]]);
 for(const p of new Set(particles.map(p=>p[0])))options(particleQuiz(fresh(),p));
 assert.equal(scenes.length,7);
 for(const [i] of scenes.entries()){
  const d=dialogue(i);assert.equal(d.length,3);options(d,3);
  for(const q of d)assert.ok(furidata[q.prompt]&&furidata[q.answer],q.prompt);
 }
 const round={i:0,items:dialogue(0)},q=round.items[0];
 assert.ok(answerRound(round,q.options.indexOf(q.answer)));assert.ok(q.ok);
 assert.equal(answerRound(round,0),false);
});
test('Placement and timed practice through N1 have unique choices and scored sections',()=>{
 const placement=[];
 for(let i=0;i<5;i++){
  const qs=examSet(i,true,course);assert.equal(qs.length,4);options(qs);placement.push(...qs);
  for(let k=0;k<5;k++){
   const full=examSet(i,false,course);assert.equal(full.length,18);options(full);
   assert.equal(full.filter(q=>q.listen).length,3);
   assert.equal(Object.keys(scores(full)).length,5);
  }
 }
 assert.equal(placement.length,20);assert.equal(placementLevel(placement),'n5');
 placement.slice(0,8).forEach(q=>q.pick=q.answer);assert.equal(placementLevel(placement),'n3');
 placement.forEach(q=>q.pick=q.answer);assert.equal(placementLevel(placement),'n1');
});
test('Plan prioritises reviews and errors on reload and clears fixed errors',()=>{
 const p=fresh(),date=day();p.goal=5;
 p.records.laptop={status:'hard',due:date,misses:4};p.records.phone={status:'hard',due:date,misses:1};
 const ev={type:'practice7',kind:'partikel',id:'7',ok:false,date,at:1200};apply(p,ev);
 const v=restore(p),plan=todayPlan(v,'n1');assert.equal(plan.target[0].id,'laptop');
 assert.equal(plan.target.length,5);assert.equal(plan.next.length,6);assert.equal(plan.review,2);
 assert.equal(plan.skill,'partikel');assert.equal(particleQuiz(v)[0].id,'7');options(dailyRound(v,'n1'));
 apply(v,{...ev,ok:true,at:1210});assert.ok(!restore(v).extra.partikel.miss['7']);
});
test('Opt-in cache contains the offline shell and all modules. No accounts or API responses are cached',async()=>{
 const events={},store=new Map(),origin='https://kotoba.test';let online=true,reply,pending;
 const cache={put:async(u,r)=>store.set(u,r),keys:async()=>Array.from(store.keys(),s=>({url:origin+s})),match:async u=>store.get(u)?.clone()};
 const fetch=async u=>{if(!online)throw Error('offline');return new Response(read(u))};
 vm.runInNewContext(read('/sw.js').toString(),{self:{addEventListener:(k,f)=>events[k]=f},URL,location:{origin},caches:{open:async()=>cache,keys:async()=>[]},fetch,Response});
 const write=async sound=>{events.message({data:{cmd:'cache',sound},ports:[{postMessage:r=>reply=r}],waitUntil:p=>pending=p});await pending;assert.equal(reply.ready,true);assert.equal(reply.withSound,sound)};
 await write(false);assert.ok(![...store.keys()].some(x=>/^\/(api|auth|audio)/.test(x)));
 await write(true);assert.equal([...store.keys()].filter(x=>x.startsWith('/audio/')).length,58);
 online=false;
 const request=(url,mode='cors',headers=new Headers())=>{let output;events.fetch({request:{method:'GET',url:origin+url,mode,headers},respondWith:p=>output=p});return output};
 assert.match(await (await request('/','navigate')).text(),/v7\/start-[a-f0-9]+\.js/);
 for(const u of ['/api/progress','/api/progress?who=1','/auth/login','/?account=123'])assert.equal(request(u),undefined);
 const mp3=[...store.keys()].find(u=>u.startsWith('/audio/'));
 const res=await request(mp3,'cors',new Headers({range:'bytes=0-23'}));assert.equal(res.status,206);assert.equal((await res.arrayBuffer()).byteLength,24);
 for(const path of [...store.keys()].filter(x=>x.startsWith('/v7/'))){
  const source=await (await request(path)).text();
  for(const [,name] of source.matchAll(/[`"']\.\/([a-zA-Z0-9_-]+\.js)[`"']/g))assert.ok(store.has('/v7/'+name),name);
 }
});
test('Portable edition bundles CSS, Japanese fonts, 58 recordings and the app with no runtime imports',()=>{
 const text=read('/Kotoba-v7.html').toString();
 assert.match(text,/window.kotobaFile=true/);
 assert.doesNotMatch(text,/<script[^>]+src=|\bimport\s*\(|url\(['"]?\.?\/assets\//);
 assert.equal((text.match(/data:audio\/mpeg;base64,/g)||[]).length,58);
 assert.match(text,/data:font\/woff;base64,/);
 assert.match(text,/data:image\/webp;base64,/);
 assert.match(text,/Ruang latihan/);
 assert.match(text,/Kamus dua arah/);
});
