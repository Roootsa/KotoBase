import {list,day,shuffled,pickOther} from './learning.js';
import {byId} from './material.js';
import {due} from './progress.js';
import {table,explanation} from './verbs.js';
import {particles,scenes,conversations,beginnerTexts} from './context.js';
import {tracks} from './levels.js';

export const courseTypes={ubah:'Konjugasi',partikel:'Partikel',dialog:'Percakapan',simulasi:'Simulasi JLPT',penempatan:'Tes penempatan',harian:'Jadwal adaptif'};
const make=(kind,prompt,task,a,tip='',props={})=>({kind,prompt,task,options:shuffled(a),answer:a[0],tip,...props});
function priority(pool,p,key){
 const prior=p.extra?.[key]?.miss||{};
 return shuffled(pool).sort((a,b)=>Number(!!prior[b.id])-Number(!!prior[a.id]));
}
export function particleQuiz(p,topic='all'){
 let pool=particles.map(([a,t,prompt,tr,hint,wrong,tip],i)=>make('Partikel',prompt,tr,[a,...wrong.split(' ')],tip,{id:String(i),hint,complete:prompt.replace('＿',a),topic:t}));
 return priority(pool.filter(x=>topic==='all'||x.answer===topic),p,'partikel').slice(0,10);
}
export function dialogue(i){
 const [name,who,title,icon,level,lines]=scenes[i];
 return lines.map(([prompt,tr,task,a,reply,b,c,tip],n)=>make('Percakapan',prompt,task,[a,b,c],tip,{tr,reply,title,who,id:i+'-'+n}));
}
const commonForms=[1,2,3,4,5,6,7,8,9,10,11,12,13,15];
export function verbQuiz(p,w,form='mix',level='all'){
 const pool=w?[w]:priority(list(p,'verb').filter(v=>level==='all'||v.level===level),p,'ubah');
 const out=[];
 for(const verb of pool){
  const rows=table(verb),targets=shuffled(rows.filter(r=>form==='mix'?commonForms.includes(r.n):r.n===Number(form)));
  for(const row of targets){
   const answers=[row.jp];
   for(const other of shuffled(rows))if(!answers.includes(other.jp)&&answers.length<4)answers.push(other.jp);
   out.push(make('Konjugasi',verb.jp,'Ubah ke bentuk '+row.label.toLowerCase()+'.',answers,explanation(verb),{hint:verb.meaning+' · '+verb.kana,id:verb.id,word:verb.id,reading:row.kana+' · '+row.rom}));
   if(out.length===10)return out;
   if(!w)break;
  }
 }
 return out;
}
function vocab(w,pool,read){
 const field=read?'kana':'meaning';
 const others=pickOther(w,pool);
 const tip=w.jp+' ('+w.kana+' · '+w.rom+') berarti '+w.meaning.toLowerCase()+'.';
 return make(read?'Kanji':'Kosakata',w.jp,read?'Pilih bacaan yang sesuai.':'Apa arti kata ini?',[w,...others].map(x=>x[field]),tip,{word:w.id,id:w.id});
}
export function todayPlan(p,level,today=day()){
 const reviewed=new Set(p.days[today]||[]);
 const left=Math.max(0,p.goal-reviewed.size);
 const all=due(p,today).sort((a,b)=>(p.records[b.id].misses||0)-(p.records[a.id].misses||0));
 const queue=all.filter(w=>!reviewed.has(w.id)),remaining=list(p,level).filter(w=>!reviewed.has(w.id)&&!p.records[w.id]?.status);
 const hard=all.filter(w=>reviewed.has(w.id)&&p.records[w.id].status==='hard');
 const target=[...queue,...remaining].slice(0,left);
 const gaps=['ubah','partikel','dialog'].map(key=>[key,Object.keys(p.extra?.[key]?.miss||{}).length]).sort((a,b)=>b[1]-a[1]);
 const skill=gaps[0][1]?gaps[0][0]:['partikel','ubah','dialog'][new Date(today+'T12:00:00').getDay()%3];
 const next=Array.from({length:6},(_,i)=>{
  const date=day(i+1,new Date(today+'T12:00:00'));
  const n=Object.values(p.records).filter(r=>r.due===date).length;
  return {date,n};
 });
 return {target,hard,skill,review:Math.min(queue.length,left),left,next,due:all.length};
}
export function dailyRound(p,level){
 const plan=todayPlan(p,level);
 const pool=list(p,level);
 const selected=plan.target.length?plan.target:plan.hard.length?plan.hard:shuffled(pool);
 return selected.slice(0,10).map(w=>vocab(w,pool,false));
}
function readingPool(level,chapters){
 if(!level)return beginnerTexts;
 return chapters.slice(level*8,level*8+7).map(c=>c[5]).map(u=>[u.passage,u.question,u.choices,u.reason]);
}
function reading([s,t,choices,reason]){return make('Bacaan',s,t,choices,reason)}
export function examSet(stage,placement,course){
 const {chapters,lessonIndices,drillGrammar}=course;
 const level=tracks[stage],pool=shuffled(list({},level).filter(w=>w.jp.length>1&&!w.jp.includes('〜')));
 const read=pool.filter(w=>/[一-龯]/.test(w.jp)&&!w.more).slice(0,placement?1:3);
 const lex=pool.filter(w=>!read.includes(w)).slice(0,placement?1:4);
 const tasks=lessonIndices(stage).filter(i=>!course.grammar[i][7].includes('〈')).map(i=>({...drillGrammar(i),lesson:i}));
 const out=[...read.map(w=>vocab(w,pool,true)),...lex.map(w=>vocab(w,pool,false)),...shuffled(tasks).slice(0,placement?1:5).map(q=>make('Tata bahasa',q.prompt,q.sub,[q.answer,...q.options.filter(x=>x!==q.answer)],q.tip,{lesson:q.lesson,complete:q.prompt.replace('＿',q.answer)})),...shuffled(readingPool(stage,chapters)).slice(0,placement?1:3).map(reading)];
 if(!placement)for(const [s,t,choices,reason] of shuffled(conversations.slice(stage*3,stage*3+3)))out.push(make('Menyimak',s,t,choices,reason,{listen:true}));
 return out.map((q,i)=>({...q,level,id:q.id??level+'-'+i}));
}
export function placementLevel(items){
 for(const code of tracks){
  const part=items.filter(q=>q.level===code);
  if(!part.length||part.filter(q=>q.pick===q.answer).length<Math.ceil(part.length*.75))return code;
 }
 return 'n1';
}
export function answerRound(round,index){
 if(round.done)return false;
 const q=round.items[round.i];if(!q||q.pick!=null||!q.options[index])return false;
 q.pick=q.options[index];q.ok=q.answer===q.pick;
 return true;
}
export function scores(items){
 const groups={};
 for(const q of items){
  const k=q.transcript?'Transkrip':q.kind;
  const t=groups[k]??={correct:0,total:0};t.total++;if(q.pick===q.answer)t.correct++;
 }
 return groups;
}
export const restoreLevel=(p,fallback)=>tracks.includes(p.planLevel)?p.planLevel:tracks.includes(p.placement?.level)?p.placement.level:fallback;
export {scenes,particles,byId};

