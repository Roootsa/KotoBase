import {kanjiGroups} from './kanji.js';
import {expandedKanji,baseLevels} from './extended-kanji.js';
import {tracks} from './levels.js';
for(const g of kanjiGroups)for(const k of g.items)k.level=baseLevels[k.char];
for(const [level,rows] of expandedKanji){
 const items=rows.map(([char,on,kun,meaning,example,read])=>({level,char,on,kun,meaning,example,read,extra:true}));
 for(const k of items)if(k.char==='棺')k.kun.push('ひつぎ');
 if(items.length<10){kanjiGroups[5].items.push(...items);continue}
 kanjiGroups.push({topic:level.toUpperCase()+' · Kanji tambahan',items:items.filter(k=>k.example)});
 const names=items.filter(k=>!k.example);
 if(names.length){for(const k of names)k.level='names';kanjiGroups.push({topic:'Pelengkap · Kanji nama',items:names})}
}
export const levelTopic=i=>-2-i;
export const acceptsTopic=(item,topic)=>topic===-1||topic< -1&&item.level===tracks[-topic-2]||item.topic===topic;
export const levelOptions=tracks.map((key,i)=>[levelTopic(i),key.toUpperCase()+' · Semua kanji']);
export const kanjiCount=level=>kanjiGroups.reduce((n,g)=>n+g.items.filter(k=>k.level===level).length,0);
export {kanjiGroups};
