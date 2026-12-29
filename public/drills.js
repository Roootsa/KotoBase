import {shuffled} from './learning.js';
import {blocks,romanize,hiragana} from './readings.js';
import {symbols} from './reference.js';
import {kanjiGroups,acceptsTopic} from './kanji-index.js';
import {words} from './material.js';

// Each compound tests the reading of the target kanji in that word.
// When a word has a single kanji we include its kana, e.g. 読む → よむ.
const exampleOverrides={日:'毎日',年:'来年',分:'分度器',兄:'兄',入:'入る',出:'出る',学:'学生',紙:'紙',口:'口'};
const compounds={
 半:'はん',田:'た',赤:'あか',飯:'はん',茶:'ちゃ',
 三:'さん',四:'し',六:'ろく',七:'しち',九:'く',十:'じゅう',万:'まん',億:'おく',数:'すう',金:'きん',分:'ぶん',
 日:'にち',月:'げつ',火:'か',水:'すい',木:'もく',土:'ど',曜:'よう',年:'ねん',時:'じ',間:'かん',今:'こん',週:'しゅう',毎:'まい',朝:'あさ',夜:'や',夕:'ゆう',午:'ご',前:'ぜん',後:'ご',
 人:'じん',子:'こ',女:'じょ',男:'だん',姉:'し',弟:'だい',友:'とも',家:'か',族:'ぞく',親:'しん',夫:'ふう',先:'せん',生:'せい',名:'な',
 山:'さん',空:'くう',天:'てん',気:'き',雨:'あめ',風:'ふう',花:'はな',海:'かい',
 下:'か',中:'ちゅう',外:'がい',東:'とう',国:'こく',道:'どう',車:'しゃ',駅:'えき',店:'てん',
 学:'がく',校:'こう',本:'ほん',語:'ご',文:'ぶん',字:'じ',漢:'かん',英:'えい',読:'どく',書:'しょ',聞:'ぶん',話:'わ',言:'こと',教:'きょう',室:'しつ',問:'もん',試:'し',験:'けん',
 行:'こう',来:'らい',食:'しょく',休:'きゅう',会:'かい',座:'ざ',歩:'ほ',作:'さく',
 大:'だい',小:'しょう',高:'こう',新:'しん',長:'ちょう',白:'はく',黒:'こく',手:'て',頭:'ず',心:'しん',体:'たい',
 電:'でん',携:'けい',帯:'たい',機:'き',計:'けい',画:'が',面:'めん',音:'おん',楽:'がく',写:'しゃ',真:'しん',自:'じ',転:'てん',動:'どう',物:'ぶつ',料:'りょう',理:'り',魚:'さかな'
};
const byWord=new Map(words.map(w=>[w.jp,w]));
const simpleForms={
 上:{jp:'上',kana:'うえ',rom:'ue',meaning:'Atas'},
 選:{jp:'選ぶ',kana:'えらぶ',rom:'erabu',meaning:'Memilih'},
 比:{jp:'比べる',kana:'くらべる',rom:'kuraberu',meaning:'Membandingkan'}
};
let kanjiBank;
function kanjiCards(){return kanjiBank??=symbols.map(k=>{
 const char=k.char;
 const word=simpleForms[char]||byWord.get(exampleOverrides[char]||k.example);
 if(k.extra){
   const read=k.read||(word?word.kana:hiragana((k.on[0]||k.kun[0]).replace('.','')));
   const rom=romanize(read);
   const form=k.read&&k.on.concat(k.kun).some(r=>hiragana(r)===read)?char:word?.jp||char;
   const valid=new Set([rom,...k.on.concat(k.kun).flatMap(r=>[romanize(r.replace('.','')),romanize(r.split('.')[0])])]);
   return {char,form,kana:read,rom,word:word||{jp:char,kana:read,rom,meaning:k.meaning},topic:k.topic,level:k.level,valid,standalone:!word,full:form!==char};
 }
 const single=/^[一-龯][ぁ-ゖ]*$/.test(word.jp);
 const reading=compounds[char]||(k.topic>=9&&!single?hiragana(k.on[0]):null);
 const kana=reading||word.kana;
 const form=reading?char:word.jp;
 const rom=reading?romanize(kana):word.rom;
 const other=[...k.on,...k.kun].flatMap(r=>[romanize(r.replace('.','')),romanize(r.split('.')[0])]);
 return {char,form,kana,rom,word,level:k.level,topic:k.topic,valid:new Set([...other,rom])};
});
}
function kanaBank(key){
 return blocks.flatMap((block,topic)=>block.cells.flat().filter(Boolean).map(s=>({
  char:s[key],form:s[key],topic,kana:s.h,rom:s.r,valid:new Set([s.r])
 })));
}
const banks={hiragana:kanaBank('h'),katakana:kanaBank('k'),get kanji(){return kanjiCards()}};
const scripts={hiragana:'Hiragana',katakana:'Katakana',kanji:'Kanji'};
const routes=Object.keys(scripts).map(k=>'kuis-'+k);
const topics=key=>key==='kanji'?kanjiGroups.map(g=>g.topic):blocks.map(b=>b.title);
const directions={mix:'Campuran',read:'Pilih bacaan',write:'Pilih huruf'};

function optionsFor(target,pool){
 const picked=[target];
 for(const o of shuffled(pool)){
  if(picked.some(c=>c.valid.has(o.rom)||o.valid.has(c.rom)))continue;
  picked.push(o);
  if(picked.length===4)break;
 }
 return shuffled(picked);
}
function entries(p,script){
 return p.letters?.[script]||{};
}
const modeKey=reverse=>reverse?'write':'read';
function difficult(p,script){
 const saved=entries(p,script);
 return banks[script].flatMap(item=>[false,true].filter(reverse=>saved[item.char]?.[modeKey(reverse)]===false).map(reverse=>({item,reverse})));
}
function stats(p,script){
 const records=Object.values(entries(p,script));
 return {seen:records.length,total:records.reduce((s,r)=>s+r.total,0),right:records.reduce((s,r)=>s+r.right,0),hard:difficult(p,script).length};
}
function createRound(p,script,{topic,direction},review=null){
 const bank=banks[script],saved=entries(p,script);
 const pool=shuffled(bank.filter(x=>acceptsTopic(x,topic)));
 const count=review?Math.min(10,review.length):Math.min(10,pool.length);
 const items=[];
 for(let i=0;i<count;i++){
  const reverse=review?review[i].reverse:direction==='write'||(direction==='mix'&&i%2===1);
  const priority=x=>({false:0,true:2})[saved[x.char]?.[modeKey(reverse)]]??1;
  if(!review)pool.sort((a,b)=>priority(a)-priority(b));
  const item=review?review[i].item:pool.shift();
  items.push({item,reverse,options:optionsFor(item,bank.filter(o=>topic< -1?o.level===item.level:o.topic===item.topic))});
 }
 return {script,topic,direction,items,i:0,review:!!review};
}
function answer(p,round,index){
 const q=round.items[round.i];
 if(!q||q.done||!q.options[index])return false;
 q.done=true;
 q.selected=index;
 q.correct=q.item===q.options[index];
 const group=(p.letters??={})[round.script]??={};
 const entry=group[q.item.char]??={total:0,right:0};
 entry.total++;
 if(q.correct)entry.right++;
 entry[modeKey(q.reverse)]=q.correct;
 return true;
}
export {scripts,routes,topics,directions,banks,optionsFor,createRound,answer,stats,difficult};
