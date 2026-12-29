import {scripts,topics,directions,banks,createRound,answer,difficult,stats} from './drills.js';
import {sampleKana} from './reference.js';
import {katakana} from './readings.js';
import {shuffled} from './learning.js';
import {levelOptions} from './kanji-index.js';
const modeKey=reverse=>reverse?'write':'read';

function letterQuizzes({action,icon,iconBtn,jp,bar,counter,shiba,p,send,render,go,dialog,wordQuiz,ref}){
 const rounds={};
 let script;
 const active=()=>rounds[script];
 const defaultTopic=s=>s==='kanji'?-1:0;
 function start(s,topic,direction,review=null){
  rounds[s]=createRound(p,s,{topic,direction},review);
 }
 function open(s,topic){
  if(!rounds[s]||(topic!=null&&(topic!==rounds[s].topic||!rounds[s].items[rounds[s].i]))){
   start(s,topic??defaultTopic(s),rounds[s]?.direction||'mix');
  }
  go('kuis-'+s);
 }
 function tabs(current='word'){
  return `<div class="quiz-tabs ${current==='word'?'word-tabs':'modes'}" role="group" aria-label="Jenis kuis">
   ${Object.entries({word:'Kosakata',...scripts}).map(([k,label])=>action('drill:'+k,label,(current==='word'?'':'mode ')+(current===k?'active':''),'',`aria-pressed="${current===k}"`)).join('')}
  </div>`;
 }
 function summary(){
  return `<section class="panel summary letter-summary"><h2>Kuis huruf</h2>${Object.entries(scripts).map(([key,label])=>{
   const s=stats(p,key);
   return action('drill:'+key,`<span class="label">${jp({hiragana:'あ',katakana:'ア',kanji:'字'}[key])}<span>${label}<small>${s.total?`${s.right}/${s.total} benar`:'Belum dilatih'}</small></span></span><span class="n">${s.hard?`<span class="hard">${s.hard} sulit</span>`:''}${icon('right',18)}</span>`,'statline');
  }).join('')}</section>`;
 }
 function select(id,label,options,current){
  return `<label class="selectwrap"><span>${label}</span><select id="drill-${id}" aria-label="${label}">
  ${options.map(([value,name])=>`<option value="${value}" ${current===value?'selected':''}>${name}</option>`).join('')}
  </select>${icon('down',17)}</label>`;
 }
 function controls(round){
  const options=[[-1,script==='kanji'?'Semua topik':'Semua bunyi'],...(script==='kanji'?levelOptions:[]),...topics(script).map((name,i)=>[i,name])];
  return `<section class="panel drill-controls">
   <h2>Pengaturan kuis</h2>
   ${select('direction','Arah latihan',Object.entries(directions),round.direction)}
   ${select('topic','Materi',options,round.topic)}
   ${action('drill:again',icon('rotate',17)+'Ulangi kuis','textbtn','Ulangi kuis')}
  </section>`;
 }
 function aside(){
  const s=stats(p,script);
  return `<aside class="drill-aside"><section class="panel drill-stats">
   <div class="goal-top"><div class="goal-main"><h2>Progres ${scripts[script]}</h2>
   <div class="daily"><b>${s.seen}</b><span>/ ${banks[script].length} dipelajari</span></div>${bar(s.seen,banks[script].length)}</div>${shiba}</div>
   <div class="goal-links">
   <div class="statline known"><span class="label">${icon('good',19)}Jawaban benar</span><b>${s.right}/${s.total}</b></div>
   <div class="statline hard"><span class="label">${icon('flag',19)}Soal sulit</span><b>${s.hard}</b></div></div>
   ${s.hard?action('drill:hard','Latih soal sulit'+icon('right',17),'subtle'):'<p>Soal yang kamu jawab salah akan tersimpan di sini.</p>'}
  </section></aside>`;
 }
 function context(item,reverse){
  if(!item.word)return '';
  const w=item.word;
  const context=reverse?w.jp.replace(item.char,'<i></i>'):w.jp.replace(item.form,`<b>${item.form}</b>`);
  return `<div class="drill-context">${!reverse&&w.jp===item.form?'':jp(context)+' · '}${w.meaning}</div>`;
 }
 function prompt(q){
  const k=script==='kanji',t=q.item;
  const question=t.standalone&&!q.reverse?'Mana salah satu bacaan kanji ini?':q.reverse?`Pilih ${k?'kanji':'huruf '+scripts[script]} yang sesuai`:
   (k&&t.form===t.char&&t.word.jp!==t.form?'Bagaimana kanji ini dibaca dalam kata berikut?':'Bagaimana cara membacanya?');
  const text=q.reverse?`<div class="reading-prompt">${t.rom}${k?jp(t.kana):''}</div>`:jp(t.form,'drill-glyph '+(t.form.length>2?'long':''));
  return `<div class="drill-prompt ${k?'with-word':''}"><h2>${question}</h2>${text}${context(t,q.reverse)}</div>`;
 }
 function choices(q){
  return `<div class="answers drill-answers">${q.options.map((o,i)=>{
   const result=q.done?(o===q.item?'correct':q.selected===i?'wrong':''):'';
   const value=q.reverse?jp(o.char,'pick-char'):script==='kanji'?`<span class="pick-reading">${jp(o.kana)}<small>${o.rom}</small></span>`:`<span>${o.rom}</span>`;
   return action('drill:pick:'+i,`<span class="letter">${'ABCD'[i]}</span>${value}${result?icon(result==='correct'?'check':'close',18):''}`,'answer '+result,'',q.done?'disabled':'');
  }).join('')}</div>`;
 }
 function reading(t){
  return `${jp(t.form)} · ${t.word?jp(t.kana)+' · ':''}${t.rom}`;
 }
 function feedback(q,last){
  const t=q.item,word=t.word||sampleKana(t.kana)[0];
  const audio=t.word?word.kana:t.kana==='を'?'オ':katakana(t.kana);
  const sample=word.jp===t.form?word.meaning:`${jp(word.jp)} (${word.rom}) · ${word.meaning}`;
  const note=({
   'お':'を juga dibaca o sebagai partikel.', 'を':'Partikel を dibaca o, sama seperti お.',
   'じ':'ぢ juga dibaca ji.', 'ぢ':'じ juga dibaca ji.', 'ず':'づ juga dibaca zu.', 'づ':'ず juga dibaca zu.'
  })[t.kana];
  return `<div class="feedback drill-feedback ${q.correct?'correct':'wrong'}" role="status">
   <div><b>${q.correct?'Benar!':'Belum tepat.'}</b> ${reading(t)} ${iconBtn('play:'+audio,'sound',t.word?'Dengarkan kata':'Dengarkan bunyi','pronounce')}
   <div>${sample}</div>${note&&!t.word?`<div>${script==='katakana'?katakana(note):note}</div>`:''}</div>
   ${action('drill:next',last?'Lihat hasil':'Lanjut'+icon('right',18),'primary')}</div>`;
 }
 function results(round){
  const missed=round.items.filter(q=>!q.correct);
  const n=round.items.length;
  return `<section class="panel results">${shiba}<h2>${missed.length?'Latihan selesai!':'Semuanya benar!'}</h2>
  <p>Kamu menjawab <b>${n-missed.length} dari ${n}</b> soal dengan benar.</p>
  ${missed.length?`<div class="missed"><h3>Tinjau jawaban</h3>${missed.map(({item,reverse})=>`<div><b>${reading(item)}</b><small>${directions[modeKey(reverse)]}${item.word?' · '+item.word.jp+' ('+item.word.rom+') · '+item.word.meaning:''}</small></div>`).join('')}</div>`:''}
  <div class="result-ctas">${missed.length?action('drill:missed','Ulangi yang salah','subtle'):''}${action('drill:again','Kuis baru','primary')}</div></section>`;
 }
 function session(round){
  const q=round.items[round.i],n=round.items.length;
  if(!q)return results(round);
  const score=round.items.filter(x=>x.correct).length;
  return `<section class="panel session drill-session">
  <div class="session-top"><span>${round.review?'Soal sulit':'Soal'} ${counter(round.i+1,n)}</span>${bar(round.i+Number(!!q.done),n)}<span class="score">${icon('good',18)} ${score} benar</span></div>
  ${prompt(q)}${choices(q)}${q.done?feedback(q,round.i+1===n):''}</section>`;
 }
 function view(page){
  script=page.slice(5);
  if(!active())start(script,defaultTopic(script),'mix');
  const round=active();
  return `<div class="layout drill-layout">
  <div class="workspace drill-work"><div class="drill-head"><div class="page-title"><h1>Kuis ${scripts[script]}</h1>
   ${action('drill:table',icon('book',18)+'Lihat tabel','textbtn')}</div>
  ${tabs(script)}</div>
  <div class="drill-main" aria-live="polite">${session(round)}</div></div>
  <div class="drill-tools">${controls(round)}${aside()}</div></div>`;
 }
 function refresh(){
  render();
  const main=document.querySelector('.drill-main');
  if(main.getBoundingClientRect().top<0)main.scrollIntoView({block:'start'});
 }
 function restart(topic,direction,review){
  if(document.querySelector('#modal').open)document.querySelector('#modal').close();
  start(script,topic,direction,review);
  refresh();
 }
 function confirmChange(topic,direction,review){
  const r=active();
  if(!r.items[r.i]||!r.items.some(q=>q.done))return restart(topic,direction,review);
  render();
  dialog('Mulai kuis baru?',`<p>Progres jawabanmu sudah tersimpan. Jika dilanjutkan, sesi ini akan berakhir.</p>
    <div class="result-ctas restart-actions">${action('close','Batal','subtle')}${action('drill:confirm','Mulai kuis','primary')}</div>`);
  document.querySelector('[data-act="drill:confirm"]').onclick=()=>restart(topic,direction,review);
 }
 document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='drill-direction')confirmChange(active().topic,el.value);
  if(el.id==='drill-topic')confirmChange(+el.value,active().direction);
 });
 function handle(v,key){
  if(v==='word')return wordQuiz();
  if(Object.hasOwn(scripts,v))return open(v,key==null?null:+key);
  const round=active();
  if(v==='table'){
   ref.showGroup(script,round.topic);
   return go(script==='kanji'?'kanji':'kana');
  }
  if(v==='pick'&&answer({},round,+key)){
   const q=round.items[round.i];
   send({type:'letter',script,char:q.item.char,reverse:q.reverse,ok:q.correct});render();
   const next=document.querySelector('.drill-feedback .primary');
   next.focus({preventScroll:true});
   if(next.getBoundingClientRect().bottom+12>window.innerHeight)next.closest('.drill-feedback').scrollIntoView({block:'end'});
  }
  if(v==='next'&&round.items[round.i]?.done){
   round.i++;refresh();
   document.querySelector('.drill-main .answer, .drill-main .result-ctas button')?.focus({preventScroll:true});
  }
  if(v==='again')confirmChange(round.topic,round.direction);
  if(v==='hard')confirmChange(-1,'mix',shuffled(difficult(p,script)));
  if(v==='missed')restart(round.topic,round.direction,shuffled(round.items.filter(q=>!q.correct)));
 }
 return {view,handle,tabs,summary};
}
export {letterQuizzes};
