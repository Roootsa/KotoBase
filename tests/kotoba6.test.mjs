import test from 'node:test';
import assert from 'node:assert/strict';
import {words} from '../public/material.js';
import {tracks,upperUnits} from '../public/expansion.js';
import {findKanji} from '../public/reference.js';
import {levelTopic} from '../public/kanji-index.js';
import {list,questions,builds} from '../public/learning.js';
import {fresh,restore,apply} from '../public/progress.js';
import {grammar} from '../public/course.js';
test('Distinct kanji for each of five levels, with example and meaning',()=>{
 const levels=tracks.map((id,i)=>findKanji('',levelTopic(i)));
 assert.deepEqual(levels.map(a=>a.length),[79,188,374,356,1155]);
 assert.equal(new Set(levels.flat().map(k=>k.char)).size,2152);
 for(const [i,l] of levels.entries())for(const k of l)assert.ok(k.level===tracks[i]&&k.example&&k.meaning);
});
test('N2 and N1 units have usable cards, quizzes and sentence exercises',()=>{
 const p=fresh();
 assert.equal(upperUnits.length,14);
 for(const u of upperUnits){
  const deck=list(p,u.unit);
  assert.equal(deck.length,50);
  assert.ok(deck.every(w=>w.level===u.unit.slice(0,2)));
  assert.equal(builds(u.unit).length,1);
  assert.equal(questions(p,u.unit).length,10);
 }
 assert.equal(grammar.length,653);
 assert.equal(new Set(grammar.map(g=>g[0])).size,653);
 for(const g of grammar.slice(58))assert.equal(g[7].replace('＿',g[9].split(' ')[0]),g[4]);
 for(const [jp,r] of [['は','wa'],['へ','e'],['を','o']])assert.equal(words.find(w=>w.jp===jp).rom,r);
});
test('Full deck shuffle fits a sync event and progress restores up to N1',()=>{
 const p=fresh(),id=words.at(-1).id,shared={date:'2026-12-27',at:Date.now()};
 const e={...shared,type:'position',cat:'all',mix:true,id,indexed:true,order:words.map((_,i)=>i).reverse()};
 assert.ok(Buffer.byteLength(JSON.stringify(e))<65000);
 apply(p,e);
 apply(p,{...shared,type:'study',mode:'cards',ok:false,id});
 apply(p,{...shared,type:'lesson',id:652});
 apply(p,{...shared,type:'exam',id:39,score:90});
 const restored=restore(JSON.parse(JSON.stringify(p)));
 assert.equal(restored.last,id);assert.equal(restored.order.length,words.length);
 assert.equal(restored.order[0],id);assert.equal(restored.records[id].status,'hard');
 assert.equal(restored.notes[652],true);assert.equal(restored.chapters[39].best,90);
});
