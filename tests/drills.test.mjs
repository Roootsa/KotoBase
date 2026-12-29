import test from 'node:test';
import assert from 'node:assert/strict';
import {defaults} from '../public/learning.js';
import {sampleKana,symbols} from '../public/reference.js';
import {hiragana,romanize} from '../public/readings.js';
import {banks,scripts,topics,optionsFor,createRound,answer,difficult,stats} from '../public/drills.js';

test('Each kana, combination or kanji has only one valid answer per question in both directions',()=>{
 for(const [key,bank] of Object.entries(banks)){
  assert.equal(new Set(bank.map(x=>x.char)).size,key==='kanji'?2387:124);
  for(const t of bank){
   const pool=bank.filter(x=>x.topic===t.topic);
   for(let count=0;count<5;count++){
    const choices=optionsFor(t,pool);
    assert.equal(choices.length,4);
    for(const field of ['char','rom','kana'])assert.equal(new Set(choices.map(o=>o[field])).size,4);
    assert.deepEqual(choices.filter(o=>o.valid.has(t.rom)),[t]);
    assert.deepEqual(choices.filter(o=>t.valid.has(o.rom)),[t]);
   }
   if(key!=='kanji'){
    assert.equal(hiragana(t.char),t.kana);
    assert.equal(romanize(t.char),t.rom);
    assert.ok(sampleKana(t.kana).length);
   }
  }
 }
});
test('Kanji readings match a listed on or kun reading and the given example word',()=>{
 for(const t of banks.kanji){
  const k=symbols.find(x=>x.char===t.char);
  const readings=[...k.on,...k.kun].map(v=>hiragana(v.replace('.','')));
  assert.ok(readings.includes(t.kana)||k.extra&&t.full&&t.word.kana===t.kana,t.char+' '+t.kana);
  assert.equal(romanize(t.kana),t.rom);
  assert.ok(t.form.includes(t.char));
  assert.ok(t.word.jp.includes(t.form));
  assert.ok(!t.word.jp.replace(t.char,'').includes(t.char));
  assert.ok(t.word.meaning&&t.word.rom&&t.word.kana.includes(t.kana));
 }
});
test('Ten distinct questions in each direction, mixed mode alternates and filters apply',()=>{
 for(const script of Object.keys(scripts)){
  for(const topic of [-1,...topics(script).keys()]){
   for(const direction of ['read','write','mix']){
    const r=createRound(defaults(),script,{topic,direction});
    assert.equal(r.items.length,10);
    assert.equal(new Set(r.items.map(q=>q.item.char)).size,10);
    for(const [i,q] of r.items.entries()){
     assert.ok(topic<0||q.item.topic===topic);
     assert.equal(q.reverse,direction==='write'||direction==='mix'&&i%2===1);
     assert.equal(q.options.length,4);
     assert.ok(q.options.every(o=>o.topic===q.item.topic));
    }
   }
  }
 }
});
test('Persist mistakes in each direction and script, ignore double submissions and preserve vocabulary data',()=>{
 const p=defaults();
 p.records.laptop={saved:true,status:'hard',misses:3};
 const before=JSON.stringify(p);
 const script='hiragana',settings={topic:0,direction:'write'};
 const r=createRound(p,script,settings);
 const q=r.items[0];
 assert.ok(answer(p,r,q.options.findIndex(o=>o!==q.item)));
 assert.equal(answer(p,r,q.options.indexOf(q.item)),false);
 assert.deepEqual(stats(p,script),{total:1,right:0,seen:1,hard:1});
 assert.equal(stats(p,'katakana').hard,0);
 const copy=JSON.parse(JSON.stringify(p));
 assert.equal(createRound(copy,script,settings).items[0].item.char,q.item.char);
 const opposite=createRound(copy,script,settings,[{item:q.item,reverse:false}]);
 answer(copy,opposite,opposite.items[0].options.indexOf(q.item));
 assert.equal(stats(copy,script).hard,1);
 const retry=createRound(copy,script,settings,difficult(copy,script));
 assert.equal(retry.items.length,1);
 assert.equal(retry.items[0].reverse,true);
 assert.equal(retry.items[0].item,q.item);
 answer(copy,retry,retry.items[0].options.indexOf(q.item));
 assert.deepEqual(stats(copy,script),{total:3,right:2,seen:1,hard:0});
 delete copy.letters;
 assert.equal(JSON.stringify(copy),before);
});
test('Session can repeat precisely the missed questions in their original directions',()=>{
 for(const script of Object.keys(scripts)){
  const p=defaults(),settings={topic:-1,direction:'mix'};
  const r=createRound(p,script,settings);
  while(r.i<r.items.length){
   const q=r.items[r.i];
   answer(p,r,q.options.findIndex(o=>r.i%3===0?o!==q.item:o===q.item));
   r.i++;
  }
  assert.deepEqual(stats(p,script),{seen:10,total:10,right:6,hard:4});
  const failed=r.items.filter(q=>!q.correct);
  const retry=createRound(p,script,settings,failed);
  assert.deepEqual(retry.items.map(q=>[q.item.char,q.reverse]),failed.map(q=>[q.item.char,q.reverse]));
  for(const q of retry.items){
   assert.ok(!q.done);
   answer(p,retry,q.options.indexOf(q.item));
   retry.i++;
  }
  assert.deepEqual(stats(p,script),{seen:10,total:14,right:10,hard:0});
 }
});

