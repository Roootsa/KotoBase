import test from 'node:test';
import assert from 'node:assert/strict';
import {words,byId,groups} from '../public/material.js';
import {units} from '../public/units.js';
import {list,questions,builds,evaluate} from '../public/learning.js';
import {passed,fresh,restore,apply} from '../public/progress.js';
import {tracks,chapters,grammar,lessonIndices,exam,drillGrammar,pathOf} from '../public/course.js';
import {checkpoint,decode} from '../public/checkpoints.js';
import {practiceSet} from '../public/training.js';
const date='2026-12-27';
const event=fields=>({at:Date.now(),date,...fields});
test('Level filters, chapter drills and examples',()=>{
 const p=fresh();
 assert.deepEqual(tracks.map(id=>list(p,id).length),[1079,1216,1770,2840,4119]);
 assert.equal(list(p,'verb').length,1666);
 assert.equal(units.length,14);
 for(const u of units){
  const deck=list(p,u.unit);
  assert.equal(deck.length,50);
  assert.ok(deck.every(w=>w.level===pathOf(u.part)&&w.ex.includes(w.jp)));
  assert.equal(questions(p,u.unit).length,10);
  for(const q of questions(p,u.unit))assert.ok(q.options.every(w=>w.unit===u.unit));
  for(const q of practiceSet(p,'ketik',u.unit,'meaning'))assert.ok(q.w.unit===u.unit);
  const [sentence]=builds(u.unit);
  assert.ok(byId[sentence.focus].unit===u.unit);
  sentence.picked=sentence.tokens.map((_,i)=>i);
  assert.ok(evaluate(sentence));
  assert.equal(u.indices.length,3);
  for(const i of u.indices)assert.equal(grammar[i][7].replace('＿',drillGrammar(i).answer).includes('＿'),false);
 }
 assert.equal(new Set(words.map(w=>w.jp)).size,words.length);
});
test('All chapters have valid answer sets and exam checkpoints',()=>{
 assert.equal(chapters.length,40);
 for(let i=8;i<40;i++){
  for(let n=0;n<12;n++){
   const items=exam(i),cat=pathOf(i);
   assert.equal(items.length,i%8===7?20:10);
   for(const q of items){
    assert.ok(q.prompt&&q.sub&&q.answer&&q.tip);
    assert.equal(new Set(q.options).size,4);
    assert.ok(q.options.includes(q.answer));
   }
   assert.ok(items.at(-1).prompt.includes('。'));
   items[0].ok=true;
   const saved=checkpoint('tes-'+cat,{items,cat,part:i,i:1});
   assert.ok(JSON.stringify(saved).length<60000);
   const round=decode(JSON.parse(JSON.stringify(saved)));
   assert.equal(round.score,1);assert.equal(round.part,i);
   assert.equal(round.items.at(-1).answer,items.at(-1).answer);
   assert.ok(!decode({...saved,k:'tes-n5'}));
  }
 }
});
test('Record levels independently while retaining N5 data on guest import',()=>{
 const p=fresh();
 apply(p,event({type:'exam',id:0,score:90}));
 for(let id=8;id<40;id++)apply(p,event({type:'exam',id,score:80}));
 for(const id of lessonIndices(2))apply(p,event({type:'lesson',id}));
 const legacy=fresh();legacy.chapters[1]={best:100,tries:1};legacy.notes[5]=true;
 apply(p,event({type:'merge',profile:legacy}));
 const loaded=restore(p);
 assert.deepEqual(tracks.map((_,i)=>passed(loaded,i)),[2,8,8,8,8]);
 assert.equal(loaded.chapters[0].best,90);assert.equal(loaded.chapters[1].best,100);
 assert.equal(loaded.notes[57],true);assert.equal(loaded.notes[5],true);
 assert.ok(loaded.badges.n3pass&&loaded.badges.n4pass&&!loaded.badges.graduate);
});
test('Grammar quizzes work per level, including final N3 lesson',()=>{
 for(const i of [0,1,2,3,4]){
  const ids=lessonIndices(i);
  for(const lesson of ids){
   const q=drillGrammar(lesson);
   assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));
  }
  const items=ids.slice(-10).map(lesson=>({...drillGrammar(lesson),lesson}));
  const cp=checkpoint('latihan',{items,i:8,cat:tracks[i],part:ids[0]});
  assert.equal(decode(cp).items[9].lesson,ids.at(-1));
 }
});
