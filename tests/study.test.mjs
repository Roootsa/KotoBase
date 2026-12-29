import test from 'node:test';
import assert from 'node:assert/strict';
import {groups,words,byId,sentences} from '../public/material.js';
import {defaults,day,streak,list,progress,deck,questions,builds,evaluate,shuffled} from '../public/learning.js';
test('All decks have complete, distinct cards',()=>{
 assert.equal(words.length,11024);
 assert.equal(Object.keys(byId).length,11024);
 for(const w of words) {
   for(const k of ['id','jp','kana','rom','meaning','level'])assert.ok(w[k],w.id+' '+k);
   assert.match(w.kana,/^[ぁ-ゖー]+$/);
 }
 for(const g of groups.slice(1))assert.ok(list(defaults(),g.id).length>=15);
});
test('Quizzes always offer one right answer and three distinct alternatives',()=>{
 for(const g of groups){
  for(let r=0;r<50;r++){
    let qs=questions(defaults(),g.id);
    assert.equal(qs.length,10);assert.equal(new Set(qs.map(q=>q.word.id)).size,10);
    for(const q of qs){
      assert.equal(q.options.length,4);
      assert.equal(q.options.filter(w=>q.word===w).length,1);
      assert.equal(new Set(q.options.map(w=>q.reverse?w.jp:w.meaning)).size,4);
    }
  }
 }
});
test('All sentence exercises are solvable and reject misplaced particles',()=>{
 assert.equal(sentences.length,153);
 for(let i=0;i<20;i++){
 for(const s of builds('all')){
  assert.ok(byId[s.focus]);assert.ok(s.tip&&s.prompt);
  assert.ok(s.tokens.every(t=>t.rom&&t.jp));
  s.picked=s.bank;assert.equal(evaluate(s),false,s.prompt);
  s.picked=s.tokens.map((_,i)=>i);assert.ok(evaluate(s));
  s.picked.reverse();assert.equal(evaluate(s),false);
  for(const valid of s.valid)assert.equal([...valid].sort().join(''),[...s.valid[0]].sort().join(''));
 }}
 for(const g of groups)assert.ok(builds(g.id).length>=5);
 assert.ok(sentences[0].valid.includes('携帯とノートパソコンを比べました'));
 assert.ok(sentences[1].valid.includes('ノートパソコンと携帯電話のどちらかを選べます'));
});
test('Difficulty survives serialization, receives priority, and clears on recovery',()=>{
 const p=defaults();
 progress(p,'can',false,'sentence');
 progress(p,'laptop',false,'cards');
 progress(p,'laptop',false,'quiz');
 const restored=JSON.parse(JSON.stringify(p));
 assert.equal(restored.days[day()].length,2);
 assert.equal(list(restored,'hard')[0].id,'laptop');
 assert.equal(questions(restored,'tech')[0].word.id,'laptop');
 assert.equal(questions(restored,'hard').length,2);
 progress(restored,'laptop','seen');
 assert.equal(list(restored,'hard').length,2);
 progress(restored,'laptop',true,'quiz');
 assert.deepEqual(list(restored,'hard'),[byId.can]);
 assert.deepEqual(list(restored,'known'),[byId.laptop]);
 assert.deepEqual(restored.quiz,{right:1,total:2});
 assert.deepEqual(restored.sentence,{right:0,total:1});
});
test('Daily progress deduplicates and streaks handle month rollover',()=>{
 const p=defaults(),d=new Date(2026,0,1,10,0);
 for(let n=-2;n<1;n++)progress(p,'chair',true,'cards',day(n,d));
 progress(p,'chair',true,'cards',day(0,d));
 assert.equal(streak(p,d),3);
 assert.equal(p.days[day(0,d)].length,1);
 assert.equal(streak(p,new Date(2026,0,2)),3);
 assert.equal(streak(p,new Date(2026,0,3)),0);
});
test('Saved cards and mixed decks restore in order',()=>{
 const p=defaults();
 p.records.laptop={saved:true};assert.deepEqual(list(p,'saved'),[byId.laptop]);
 p.order=shuffled(words).map(w=>w.id);assert.deepEqual(deck(p,'all',true).map(w=>w.id),p.order);
 assert.deepEqual(deck(p,'all',false),words);
});
import {sounds,blocks,hiragana,romanize} from '../public/readings.js';
import {findKanji,symbols,sampleKana,normalize} from '../public/reference.js';
test('Distinct entries, translations, and complete new categories',()=>{
 for(const key of ['id','jp'])assert.equal(new Set(words.map(w=>w[key])).size,11024);
 assert.equal(groups.length,29);
 for(const w of words){
   assert.ok(groups.some(g=>g.id===w.cat));
   assert.match(w.rom,/^[a-zōīūēā' -]+$/i);
   if(!w.pos||w.ex)assert.ok(w.translation&&w.ex&&!w.ex.includes('%')&&!w.translation.includes('%'));
 }
 for(const s of sentences)assert.ok(s.valid.every(v=>!v.includes('undefined')));
});
test('All 124 kana pairs have romaji and supporting examples',()=>{
 assert.deepEqual(blocks.map(b=>b.cells.flat().filter(Boolean).length),[46,25,33,20]);
 assert.equal(sounds.length,124);
 for(const c of sounds){
  assert.equal(hiragana(c.k),c.h);
  assert.equal(romanize(c.h),c.r);
  assert.ok(sampleKana(c.h).some(w=>w.kana.includes(c.h)),c.h);
 }
 for(const [jp,r] of [['がっこう','gakkō'],['シャンプー','shanpū'],['きょう','kyō'],['チケット','chiketto'],['まっちゃ','matcha'],['にっぽん','nippon'],['じゃあ','jaa']])assert.equal(romanize(jp),r);
});
test('Kanji readings, meanings and matching examples',()=>{
 assert.equal(symbols.length,2387);
 assert.equal(new Set(symbols.map(k=>k.char)).size,2387);
 for(const k of symbols){
   if(k.example)assert.ok(k.example.includes(k.char)&&words.some(w=>w.jp===k.example),k.char);else assert.ok(k.extra&&k.level==='names');
   assert.ok(k.meaning&&k.on.length+k.kun.length);
   for (const r of [...k.on,...k.kun]){
    assert.match(romanize(r.replace('.','')),/^[a-zōūīēā' -]+$/);
   }
   assert.ok(findKanji(k.char,k.topic).includes(k));
 }
 for(const q of ['山','gunung','yama','サン','やま'])assert.ok(findKanji(q).some(k=>k.char==='山'));
 assert.equal(normalize('gakkō'),normalize('gakko'));
 for (const q of ['gakkō','gakko','gakkou','がっこう','学校','sekolah'])assert.deepEqual(findKanji(q).filter(k=>'学校'.includes(k.char)).map(k=>k.char),['学','校']);
 for(const q of ['けいたいでんわ','携帯電話','keitai denwa','ponsel'])assert.equal(findKanji(q).filter(k=>'携帯電話'.includes(k.char)).length,4);

 assert.notEqual(normalize('パ'),normalize('バ'));
});
test('Existing bookmarks, daily progress and last card survive an older shuffled order',()=>{
 let profile=defaults();
 profile.records.laptop={saved:true,status:'hard',misses:1};
 profile.days[day()]=['laptop'];
 profile.last='laptop';
 profile.order=words.slice(0,60).map(w=>w.id).reverse();
 const expanded=deck(profile,'all',true);
 assert.equal(expanded.length,11024);
 assert.deepEqual(expanded.slice(0,60).map(w=>w.id),profile.order);
 assert.equal(list(profile,'saved')[0].id,'laptop');
 assert.equal(list(profile,'hard')[0].id,'laptop');
 assert.equal(streak(profile),1);
});
