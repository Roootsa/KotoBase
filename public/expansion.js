import {supplement,otherReadings,levels,upperUnits} from './dictionary.js';
import {patterns} from './patterns.js';
import {romanize} from './readings.js';
export const tracks=['n5','n4','n3','n2','n1'];
export const countGrammar=58+patterns.length;
export const countChapters=tracks.length*8;
export const grammarLevel=i=>i<16?0:i<37?1:i<58?2:tracks.indexOf(patterns[i-58]?.[0].toLowerCase());
export function extendWords(words,byId,sentences){
 const byJp=new Map();
 for(const w of words){w.level=w.unit?.slice(0,2)||levels[w.jp]||w.level;byJp.set(w.jp,w)}
 for(const [level,jp,kana,pos,meaning] of supplement){
  const id='v'+[...jp].map(c=>c.codePointAt(0).toString(36)).join('-');
  const spoken=({は:'わ',へ:'え',を:'お'})[jp];
  const rom=romanize(spoken||kana,!(pos==='Kata kerja'&&jp.endsWith('う')));
  const w={jp,id,level,cat:level,kana,rom,meaning,pos,spoken};
  words.push(w);byId[id]=w;byJp.set(jp,w);
 }
 for(const [jp,readings] of Object.entries(otherReadings))byJp.get(jp).more=readings;
 for(const u of upperUnits){
  for(const j of u.bundle)byJp.get(j).unit=u.unit;
  const head=byJp.get(u.head);
  u.build={focus:head.id,tokens:u.tokens,prompt:u.prompt,categories:[u.unit,head.level],tip:u.content};
  sentences.push({...u.build,id:sentences.length,valid:[u.tokens.map(t=>t.jp).join('')]});
 }
 // Reuse actual teaching examples only for exact vocabulary matches.

 for(const [level,,,formula,example,tr] of patterns){
  const ex=example.replace(/[\[\]]/g,'');
  for(let n=2;n<=8;n++)for(let i=0;i+n<=ex.length;i++){
   const w=byJp.get(ex.slice(i,i+n));
   if(w&&!w.ex&&w.level===level.toLowerCase()&&/[一-龥]/.test(w.jp)){w.ex=ex;w.translation=tr}
  }
 }
 for(const u of upperUnits){
  const w=byJp.get(u.head);
  if(u.passage.includes(w.jp)){w.ex=u.passage;w.translation=u.tr}
 }
}
export function makeLessons(){
 return patterns.map(([level,pattern,title,formula,example,tr,rom],index)=>{
  const answer=example.match(/\[(.+?)\]/)[1];
  const options=[answer];
  // Pair each cloze with meanings from distinct functions and different constructions.
  const available=patterns.filter((p,i)=>i!==index&&p[0]===level&&p[1].slice(0,2)!==pattern.slice(0,2));
  for(let step=0;options.length<4&&step<available.length;step++){
   const opt=available[(index*13+step)%available.length][4].match(/\[(.+?)\]/)[1];
   if(!options.includes(opt)&&!opt.includes(answer)&&!answer.includes(opt))options.push(opt);
  }
  const sentence=example.replace(/[\[\]]/g,'');
  return [pattern,title,formula,'Dalam contoh ini, bentuk 「'+answer+'」 digunakan untuk '+title[0].toLowerCase()+title.slice(1)+'.',sentence,rom,tr,example.replace(/\[.+?\]/,'＿'),tr,options.join(' '),title+'. '+formula+'.'];
 });
}
export {upperUnits};
