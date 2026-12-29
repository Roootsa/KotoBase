import {kanjiCount,levelTopic} from './kanji-index.js';
import {pickOther} from './learning.js';
import {normalize} from './reference.js';
import {kinds,checkpoint,decode} from './checkpoints.js';
import {playClip,stopPlayback} from './player.js';
import {recordings} from './recordings.js';
import {words,allGroups as groups} from './material.js';
import {grammar,chapters,exam,drillGrammar,tracks,pathOf,lessonTrack,lessonIndices} from './course.js';
import {due,nextDue,passed} from './progress.js';
import {list,shuffled} from './learning.js';
import {hiragana,romanize} from './readings.js';

const titles={n2:'Jalur N2',n1:'Jalur N1','tes-n2':'Tes bab','tes-n1':'Tes bab',menyimak:'Kuis menyimak',ketik:'Kuis ketik',ulasan:'Ulasan terjadwal',n5:'Jalur N5',n4:'Jalur N4',n3:'Jalur N3','tes-n3':'Tes bab','tes-n4':'Tes bab','tata-bahasa':'Tata bahasa','tes-n5':'Tes bab',pola:'Pelajari pola',latihan:'Kuis tata bahasa'};
const isExam=k=>typeof k==='string'&&k.startsWith('tes-');
const pages=Object.keys(titles);
const kindFor={ketik:'typing',menyimak:'listening',ulasan:'review'};
const norm=s=>hiragana(s.normalize('NFKC').trim().toLowerCase()).replace(/[\s.。?!？！・’'\-]/g,'');
function accepts(w,value,translation=false){
 const response=norm(value);
 if(!response)return false;
 if(!translation&&w.more?.some(([kana])=>[kana,romanize(kana),romanize(kana,false)].some(r=>norm(r)===response)))return true;
 if(response===norm(w.kana)||translation&&response===norm(w.jp))return true;
 const latin=[w.rom,romanize(w.kana,false),w.rom.replace(/[āīūēō]/g,x=>({ā:'aa',ī:'ii',ū:'uu',ē:'ee',ō:'ou'})[x]),w.rom.replace(/[āīūēō]/g,x=>({ā:'aa',ī:'ii',ū:'uu',ē:'ee',ō:'oo'})[x])];
 return latin.some(x=>norm(x)===response);
}
const recordedGroups=groups.filter(g=>g.id==='all'||words.some(w=>recordings.has(w.id)&&w.cat===g.id));
const uniqueSound=new Set(),seenSounds=new Set(),ambiguous=new Set(),meanings=new Set();
for(const w of words){if(meanings.has(w.meaning.toLowerCase()))ambiguous.add(w.meaning.toLowerCase());meanings.add(w.meaning.toLowerCase())}
for(const w of words){if(seenSounds.has(w.kana))uniqueSound.add(w.kana);seenSounds.add(w.kana)}
function practiceSet(p,mode,cat,setting,retry,pack=false){
 let pool=mode==='ulasan'?due(p):shuffled(list(p,cat));
 if(mode==='menyimak')pool=pool.filter(w=>pack?recordings.has(w.id):!uniqueSound.has(w.kana));
 if(mode==='ketik'&&setting==='meaning')pool=pool.filter(w=>!ambiguous.has(w.meaning.toLowerCase()));
 if(mode!=='ulasan'){
  const priority=w=>p.records[w.id]?.status==='hard'?0:p.records[w.id]?.status==='known'?2:1;
  pool.sort((a,b)=>priority(a)-priority(b));
 }
 if(retry)pool=retry.map(q=>q.w);
 return pool.slice(0,10).map((w,i)=>{
  const reverse=mode==='menyimak'?setting==='jp':mode==='ketik'?setting==='meaning':retry?retry[i].reverse:i%2===1;
  const opts=[w];
  const optionsPool=mode!=='ulasan'&&cat!=='all'&&pool.length>=4?pool:words.filter(o=>o.cat===w.cat);
  opts.push(...pickOther(w,optionsPool));
  const value=o=>reverse?o.jp:o.meaning;
  return {w,reverse,options:shuffled(opts.map(value)),answer:value(w),prompt:reverse?w.meaning:w.jp,sub:reverse?'Pilih kata bahasa Jepang.':'Apa arti kata ini?'};
 });
}
function training({r,action,icon,jp,esc,bar,shiba,p,go,render,record,send,dialog,speak,ref,header,overview,toast,currentCategory}){
 const state={},config={ketik:'reading',menyimak:'meaning'};
 let page,part=0,pack=true,track=0,query='';
 const currentTrack=()=>tracks[track];
 function selectTrack(n){if(track!==n)query='';track=n}
 if(tracks.includes(location.hash.slice(1)))selectTrack(tracks.indexOf(location.hash.slice(1)));
 else if(tracks.includes(p.planLevel))selectTrack(tracks.indexOf(p.planLevel));
 else if(p.checkpoint&&isExam(p.checkpoint.k))selectTrack(Math.floor(p.checkpoint.part/8));
 else if(/^n[1-5]/.test(p.category))selectTrack(tracks.indexOf(p.category.slice(0,2)));
 else if(p.chapters[32]||passed(p,3)===8)selectTrack(4);
 else if(p.chapters[24]||passed(p,2)===8)selectTrack(3);
 else if(p.chapters[16]||passed(p,1)===8)selectTrack(2);
 else if(p.chapters[8]||passed(p)===8)selectTrack(1);
 const links=()=>`<div class="study-links">${[['menyimak','sound','Menyimak'],['ketik','keyboard','Ketik'],['tata-bahasa','book','Tata bahasa'],['ulasan','rotate','Ulasan'+(due(p).length?' · '+due(p).length:'')]].map(([key,ic,title])=>action('nav:'+key,icon(ic,19)+title,key===page?'active':'')).join('')}</div>`;
 function continueLabel(){
   const c=p.checkpoint;
   return c?action('train:continue',icon('cards',18)+'Lanjutkan · '+kinds[c.k]+' ('+(c.i+1)+'/'+c.rows.length+')','resume-training'):'';
 }
 function resume(){
   const cp=p.checkpoint,s=decode(cp);
   if(!s)return;
   const k=cp.k;
   if(isExam(k))selectTrack(tracks.indexOf(k.slice(4)));
   if(k==='menyimak')pack=!!cp.pack;
   if(k==='menyimak'||k==='ketik')config[k]=cp.style;
   if(s.items[0].w){
     const fresh=practiceSet(p,k,s.cat,config[k],s.items,pack);
     for(let i=s.i;i<fresh.length;i++)s.items[i]=fresh[i];
   }
   part=s.part;if(k==='latihan')selectTrack(lessonTrack(part));state[k]=s;go(k);
 }
 function begin(k,group,missed){
  let cat=group??state[k]?.cat??currentCategory();
  if(isExam(k)||k==='latihan')cat=tracks[track];
  if(k==='ketik'&&config[k]==='meaning'&&!list(p,cat).some(w=>!ambiguous.has(w.meaning.toLowerCase())))config[k]='reading';
  if(k==='menyimak'&&pack&&!recordedGroups.some(g=>g.id===cat))cat='all';
  const items=isExam(k)?exam(part):k==='latihan'?(missed?shuffled(missed.map(q=>({...drillGrammar(q.lesson),lesson:q.lesson}))):shuffled(lessonIndices(track).map(i=>({...drillGrammar(i),lesson:i}))).slice(0,10)):practiceSet(p,k,cat,config[k],missed,pack);
  state[k]={i:0,items,cat,part,score:0};
 }
 function navigate(k,n){
  part=n;
  if(k==='pola'&&state.pola?.part!==n)delete state.pola;
  if(isExam(k)||k==='latihan')begin(k);
  go(k);
 }
 function sidebar(){
  return `<aside class="training-aside">${overview()}<section class="panel notes">
  <h2>${page==='menyimak'?'Tips menyimak':page==='ketik'?'Tips mengetik':page==='ulasan'?'Kapan perlu diulang?':'Cara belajar'}</h2>
  <p>${page==='menyimak'?'Putar suara Jepang lalu pilih jawaban. Kamu bisa mendengarkan ulang dengan tempo lambat. Paket Kotoba berisi 58 rekaman sintetis. Untuk kategori lainnya, pilih suara Jepang di perangkatmu.':page==='ketik'?'Ketik dengan romaji atau kana. Misalnya, untuk 学校 kamu bisa mengetik gakkō, gakkou, atau がっこう. Spasi dan kapitalisasi bebas.':page==='ulasan'?'Kata yang salah langsung kembali ke daftar ulasan. Jawaban benar pada jadwalnya memberi jarak 1, 3, 7, 14, 30, lalu 60 hari.':'Pelajari contoh, lalu kerjakan tes bab. Raih nilai minimal 80% untuk lulus. Semua materi bebas dibuka kapan saja.'}</p>
  ${action('nav:'+(tracks.includes(page)?'tata-bahasa':tracks[track]),icon('book',17)+(tracks.includes(page)?'Buka tata bahasa':'Buka jalur '+tracks[track].toUpperCase()),'textbtn')}</section></aside>`;
 }
 function hero(title,sub,right=''){
  return `<div class="page-title"><h1>${title}</h1>${right}</div>${sub?`<p class="training-sub">${sub}</p>`:''}`;
 }

 function levelTabs(forGrammar=false){
  return `<div class="level-tabs" role="group" aria-label="Level JLPT">${tracks.map((k,i)=>action(forGrammar?'train:level:'+i:'nav:'+k,k.toUpperCase()+'<span>'+['Pemula','Dasar','Menengah','Lanjut','Mahir'][i]+'</span>','','','aria-pressed="'+(track===i)+'"')).join('')}</div>`;
 }
 function path(){
  const base=track*8,code=tracks[track],label=code.toUpperCase(),done=passed(p,track);
  const local=chapters.slice(base,base+8);
  const next=local.findIndex((_,j)=>!(p.chapters[base+j]?.best>=80));
  const n=words.filter(w=>w.level===code).length;
  return `${levelTabs()}<section class="path-cover"><span>JLPT ${label} · ${['Pemula','Dasar','Menengah','Lanjut','Mahir'][track]}</span><h1>Jalur belajar ${label}</h1>
   <p>${done} dari 8 bab lulus</p>${bar(done,8)}${action('train:chapter:'+(base+(next<0?7:next)),next<0?'Ulangi tes akhir':next===0?'Mulai belajar':'Lanjutkan bab '+(next+1),'primary')}</section>
   <div class="jlpt-jump">${action('view:'+code,icon('cards',18)+n.toLocaleString('id-ID')+' kata','subtle')}${action('nav:tata-bahasa',icon('book',18)+lessonIndices(track).length+' pola','subtle')}${action('train:kanji:'+track,icon('library',18)+kanjiCount(code).toLocaleString('id-ID')+' kanji','subtle')}</div>
   <div class="exam-entry">${action('nav:penempatan',icon('target',17)+'Tes penempatan','textbtn')}${action('nav:simulasi',icon('pencil',17)+'Simulasi JLPT','textbtn')}</div><div class="path-list">${local.map(([title,desc,glyph],j)=>{
    const i=base+j,c=p.chapters[i],completed=c?.best>=80;
    return action('train:chapter:'+i,`${jp(glyph,'unit-glyph')}<span class="unit-body"><small>Bab ${j+1}</small><b>${title}</b><span>${desc}</span></span><span class="unit-status">${completed?icon('good',19):''}${c?c.best+'%':next===j?'Mulai':icon('book',20)}</span>`,'panel unit '+(completed?'passed':next===j?'current':''));
   }).join('')}</div>
   <p class="jlpt-note">Materi pilihan Kotoba untuk latihan mandiri. Pembagian level dan nilai latihan bersifat perkiraan. <a href="https://www.jlpt.jp/e/about/levelsummary.html" target="_blank" rel="noopener noreferrer">Panduan resmi JLPT</a> · <a href="/sumber.txt" target="_blank" rel="noopener">Sumber dan lisensi</a></p>`;
 }
 function chapter(i){
  const [title,desc,glyph,content,topic,u]=chapters[i];
  const c=p.chapters[i],num=i%8,code=pathOf(i);
  const ids=u?u.indices:i===4?[0,1,2,3,4,5,6,7,8,14]:i===5?[9,10,11,12,13,15]:[];
  const known=u?words.filter(w=>w.unit===topic&&p.records[w.id]?.status==='known').length:0;
  dialog(code.toUpperCase()+' · Bab '+(num+1)+' · '+title,`<div class="unit-dialog">
   ${u?'':jp(glyph,'unit-glyph')}<p>${content}</p>
   ${i===5?'<p>'+r.annotated('スマホはノートパソコンより軽いです。')+'<br>Sumaho wa nōto pasokon yori karui desu.<br>Ponsel pintar lebih ringan daripada laptop.</p>':''}
   ${i===3?'<p>'+r.annotated('これは何ですか。')+'<br>Kore wa nan desu ka.<br>Ini apa?</p>':''}
   ${u?`<div class="unit-practice">${action('study:'+topic,icon('cards',18)+'Latih 50 kata','subtle')}${action('arrange:'+topic,icon('puzzle',18)+'Susun kalimat','subtle')}</div>
   <small>${known} dari 50 kata sudah hafal</small><h3>Pola tata bahasa</h3>`:''}
   ${ids.map(j=>action('train:lesson:'+j,`${jp(grammar[j][0])}<span>${grammar[j][1]}</span>${p.notes[j]?icon('good',17):''}`,'line-link')).join('')}
   ${u?`<div class="reader"><div><h3>Bacaan pendek</h3>${p.audio?action('play:'+u.passage,icon('sound',18),'iconbtn','Dengarkan bacaan'):''}</div>
    <p lang="ja">${r.annotated(u.passage)}</p>${r.hint()}<details><summary>Lihat terjemahan</summary><p>${u.tr}</p></details></div>`:''}
   ${!u&&num!==7&&i!==4?action(i<2?'train:material:'+i:'study:'+topic,icon('book',17)+(i<2?'Lihat tabel huruf':'Latih kosakata'),'textbtn'):''}
   <p class="device">${c?'Nilai terbaik '+c.best+'% · ':''}${num===7?20:10} soal · Lulus minimal 80%</p>
   ${action('train:exam:'+i,(c?'Ulangi tes':'Mulai tes bab'),'primary')}</div>`);
 }
 function library(){
  const ids=lessonIndices(track);
  return `${hero('Tata bahasa',ids.filter(i=>p.notes[i]).length+' dari '+ids.length+' pola '+tracks[track].toUpperCase()+' dipelajari',action('train:grammar',icon('quiz',18)+'Kuis tata bahasa','textbtn'))}
   ${levelTabs(true)}
   <label class="search pattern-search">${icon('search',20)}<input id="gsearch" type="search" placeholder="Cari pola, fungsi, atau contoh" aria-label="Cari pola tata bahasa" value="${esc(query)}"></label>
   <details class="key-guide"><summary>Cara membaca rumus</summary><p>N berarti kata benda, V kata kerja, Aい dan Aな kata sifat. Vます berarti akar sebelum ます, misalnya 食べ dari 食べます. V辞書 adalah bentuk kamus, sedangkan Vて, Vた, dan Vない menunjukkan bentuk sambung, lampau, dan negatif.</p></details>
   <div id="grammar-list">${matches()}</div>`;
 }
 function matches(){
  const q=normalize(query);
  const ids=lessonIndices(track).filter(i=>!q||grammar[i].slice(0,7).some(x=>normalize(x).includes(q)));
  if(!ids.length)return '<p class="blank">Pola tidak ditemukan. Coba kata kunci atau level lain.</p>';
  return `<div class="grammar-grid">${ids.map(i=>{const g=grammar[i];return action('train:lesson:'+i,`<span class="unit-glyph" lang="ja">${g[0]}</span><span><b>${g[1]}</b><small>${g[2]}</small></span>${p.notes[i]?icon('good',18):''}`,'panel')}).join('')}</div>`;
 }
 function lesson(){
  const g=grammar[part],ids=lessonIndices(track),next=ids[(ids.indexOf(part)+1)%ids.length];
  const parent=chapters.findIndex(ch=>ch[5]?.indices.includes(part));
  return `${hero(g[1],'',action('nav:tata-bahasa','Semua pola','textbtn'))}
   <section class="panel lesson"><h2>${g[2]}</h2><p>${g[3]}</p>
   <div class="formula">${part<58?r.annotated(g[4]):r.annotated(g[4],g[7].indexOf('＿'),g[7].indexOf('＿')+g[9].split(' ')[0].length)}${p.audio?action('play:'+g[4],icon('sound',20),'iconbtn','Dengarkan contoh'):''}<small>${g[5]}</small><div>${g[6]}</div>${r.hint()}</div>
   <h3>Lengkapi kalimat</h3>${body(state.pola)}
   <div class="result-ctas">${action('train:lesson:'+next,'Pola berikutnya','subtle')}${action('train:grammar','Kuis tata bahasa','primary')}</div>
   ${parent<0?'':action('train:chapter:'+parent,icon('book',18)+'Kembali ke bab '+(parent%8+1)+' · '+pathOf(parent).toUpperCase(),'textbtn unit-return')}</section>`;
 }
 function settings(k,s){
  if(!['ketik','menyimak'].includes(k))return '';
  const choices=k==='ketik'?[['reading','Ketik bacaan'],['meaning','Terjemahkan']]:[['meaning','Pilih arti'],['jp','Pilih kata Jepang']];
  const select=(name,label,values,value)=>`<label class="selectwrap"><select id="${name}" aria-label="${label}">${values.map(([id,text])=>`<option value="${id}" ${id===value?'selected':''}>${text}</option>`).join('')}</select>${icon('down',16)}</label>`;
  const source=k==='menyimak'?`<div class="source-choice">${[['pack','Audio Kotoba'],['device','Suara perangkat']].map(([name,title])=>action('train:'+name,title,'','',`aria-pressed="${(name==='pack')===pack}"`)).join('')}</div>`:'';
  const cats=k==='menyimak'&&pack?recordedGroups:groups;
  return `${source}<div class="train-select">${select('style-choice','Jenis soal',choices,config[k])}${select('study-group','Kategori latihan',cats.map(g=>[g.id,g.name]),s.cat)}</div>`;
 }
 function choose(q){
  return `<div class="answers">${q.options.map((option,i)=>{
   const result=q.done?(option===q.answer?'correct':q.pick===i?'wrong':''):'';
   return action('train:pick:'+i,`<span class="letter">${'ABCD'[i]}</span>${jp(option)}${result?icon(result==='correct'?'check':'close',17):''}`,'answer '+result,'',q.done||page==='menyimak'&&!q.heard?'disabled':'');
  }).join('')}</div>`;
 }
 function question(q){
  if(page==='menyimak')return `<div class="listen-box"><h2>${q.reverse?'Kata apa yang kamu dengar?':'Apa arti kata yang kamu dengar?'}</h2>
  ${action('train:play',icon('sound',30)+'Putar suara','primary')}${action('train:slow',icon('rotate',16)+'Putar perlahan','textbtn')}
  <p class="audio-hint" role="status"></p></div>`;
  if(isExam(page)&&!q.prompt.includes('＿')&&q.prompt.length>35&&q.prompt.includes('。'))return `<div class="reading-question"><small>Pemahaman bacaan</small><p lang="ja">${jp(q.prompt)}</p><h2>${q.sub}</h2></div>`;
  const task=page==='ketik'?q.reverse?'Tulis dalam bahasa Jepang':'Ketik cara bacanya':q.sub;
  return `<div class="question"><h2>${task}</h2><div class="prompt">${jp(q.prompt)}</div></div>`;
 }
 function body(s){
  const q=s.items[s.i];
  const typing=page==='ketik';
  const w=q.w;
  const data=w?`${jp(w.jp)} · ${jp(w.kana)} · ${w.rom}<div>${w.meaning}</div>`:`${jp(q.answer)}<div>${q.tip}</div>`;
  return `${question(q)}${typing?`<form id="typing"><input required autocorrect="off" spellcheck="false" autocomplete="off" autocapitalize="none" type="text" name="input" id="typed" maxlength="85" placeholder="${q.reverse?'Romaji, kana, atau kanji':'Romaji atau kana'}" aria-label="Jawabanmu" ${q.done?'disabled':''} value="${esc(q.input||'')}"/>
   ${!q.done?`<div class="session-bottom">${action('train:skip','Belum tahu','textbtn')}<button class="primary">Periksa</button></div>`:''}</form>`:choose(q)}
  ${q.done?`<div class="feedback ${q.ok?'correct':'wrong'}" role="status"><div><b>${q.ok?'Benar!':'Belum tepat.'}</b> ${data}
   ${w&&p.audio?action('audio:'+w.id,icon('sound',18)+'Dengarkan','textbtn'):''}
   </div>${page==='pola'?'':action('train:next',s.i===s.items.length-1?'Lihat hasil':'Lanjut','primary')}</div>`:''}`;
 }
 function results(s){
  const missing=s.items.filter(q=>!q.ok);
  const percent=Math.round(100*s.score/s.items.length),test=isExam(page);
  return `<section class="panel results">${shiba}<h2>${test?percent>=80?'Bab lulus!':'Coba lagi, ya!':missing.length?'Sesi selesai!':'Semuanya benar!'}</h2>
  <p>${s.score} dari ${s.items.length} benar · ${percent}% ${test?' · Target 80%':''}</p>
  ${missing.length?`<div class="missed"><h3>Tinjau jawaban</h3>${missing.map(q=>`<div>${q.w?`${jp(q.w.jp)} (${q.w.rom}) · ${q.w.meaning}`:jp(q.prompt)+' · '+jp(q.answer)+`<small>${q.tip}</small>`}</div>`).join('')}</div>`:''}
  <div class="result-ctas">${test?action('nav:'+pathOf(part),'Jalur '+pathOf(part).toUpperCase(),'subtle'):missing.length?action('train:retry','Ulangi yang salah','subtle'):''}
  ${test&&percent>=80&&part%8<7?action('train:chapter:'+(part+1),'Bab berikutnya','primary'):action('train:restart',test?'Ulangi tes':'Latihan lagi','primary')}</div></section>`;
 }
 function session(k){
  const s=state[k],n=s.items.length,q=s.items[s.i];
  const title=isExam(k)?chapters[part][0]:titles[k];
  const sub=isExam(k)?`${pathOf(part).toUpperCase()} · Bab ${part%8+1} · Lulus minimal 80%`:k==='ulasan'?`${due(p).length} kata perlu diulang`:k==='latihan'?tracks[track].toUpperCase():'';
  const top=hero(title,sub,action('train:restart',icon('rotate',18)+'Mulai ulang','shuffle'));
  if(!n){
   const date=nextDue(p);
   return top+`<section class="panel blank">${shiba}<h2>Ulasan hari ini selesai</h2><p>${date?'Ulasan berikutnya pada '+new Date(date+'T12:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})+'.':'Nilai kartu atau kerjakan kuis untuk menjadwalkan kata pertamamu.'}</p>${action('study:all','Latih kartu kata','primary')}</section>`;
  }
  return top+settings(k,s)+(q?`<section class="panel session"><div class="session-top"><span>Soal ${s.i+1} / ${n}</span>${bar(s.i+Number(!!q.done),n)}<span>${s.score} benar</span></div>${body(s)}</section>`:results(s));
 }
 function view(k){
  page=k;
  if(tracks.includes(k))selectTrack(tracks.indexOf(k));
  if(isExam(k)){selectTrack(tracks.indexOf(k.slice(4)));part=state[k]?.part??track*8}
  if(k==='latihan'){part=state[k]?.part??lessonIndices(track)[0];selectTrack(lessonTrack(part))}
  if(k==='pola'){part=state.pola?.part??part;selectTrack(lessonTrack(part))}
  if(k==='pola')part=Math.min(part,grammar.length-1);
  if(k==='pola'&&(!state.pola||state.pola.part!==part))state.pola={part,i:0,score:0,items:[drillGrammar(part)]};
  if(!tracks.includes(k)&&!['pola','tata-bahasa'].includes(k)&&(!state[k]||k==='ulasan'&&!state[k].items.length&&due(p).length))begin(k);
  return `<div class="layout training"><div class="workspace">${tracks.includes(k)?path():k==='tata-bahasa'?library():k==='pola'?lesson():session(k)}${links()}</div>${sidebar()}</div>`;
 }
 function submit(index,input){
  const s=state[page],q=s.items[s.i];if(!q||q.done||page==='menyimak'&&!q.heard)return;
  q.pick=index;q.input=input;q.done=true;
  q.ok=page==='ketik'?accepts(q.w,input,q.reverse):q.options[index]===q.answer;
  if(q.ok)s.score++;
  const cp=checkpoint(page,s,config[page],pack);
  if(q.w)record(q.w.id,q.ok,kindFor[page],cp);
  else{
   if(page==='pola')send({type:'lesson',id:part});
   send({type:'resume',kind:isExam(page)?pathOf(part):'grammar',ok:q.ok,part,...(page==='pola'?{}:{checkpoint:cp})});
  }
  if(isExam(page)&&s.i===s.items.length-1)send({type:'exam',id:part,score:Math.round(s.score*100/s.items.length)});
  render();
  const feedback=document.querySelector('.training .feedback');
  feedback.querySelector('.primary')?.focus({preventScroll:true});
  if(feedback.getBoundingClientRect().bottom>innerHeight)feedback.scrollIntoView({block:'end'});
 }
 function audio(el,slow){
  const q=state.menyimak.items[state.menyimak.i];
  const hint=document.querySelector('.audio-hint');
  hint.textContent='Menyiapkan suara…';
  const hooks={start:()=>{
   q.heard=true;hint.textContent=slow?'Tempo lambat':'Tempo normal';
   if(!q.done&&hint.isConnected)document.querySelectorAll('.training .answer').forEach(b=>b.disabled=false);
  },error:()=>{hint.textContent=pack?'Rekaman belum termuat. Periksa koneksi dan putar lagi.':'Suara Jepang belum tersedia. Pilih Audio Kotoba untuk memakai rekaman.'}};
  if(pack)playClip(q.w.id,el,{...hooks,rate:slow?.72:1});
  else speak(q.w.spoken||q.w.kana,el,{...hooks,rate:slow?.55:.86});
 }
 function reset(missed){
  begin(page,null,missed);render();window.scrollTo(0,0);
 }
 function handle(v,n,el){
  const s=state[page];
  switch(v){
   case 'continue':resume();break;
   case 'device':case 'pack':if(pack!==(v==='pack')){stopPlayback();window.speechSynthesis?.cancel();pack=v==='pack';reset()}break;
   case 'material':{
    if(n<2){ref.showGroup(n?'katakana':'hiragana',0);go('kana')}
    break;
   }
   case 'level':selectTrack(n);render();break;
   case 'kanji':
    ref.showGroup('kanji',levelTopic(n));go('kanji');break;
   case 'table':ref.showGroup('kanji',n);go('kanji');break;
   case 'chapter':chapter(n);break;
   case 'lesson':navigate('pola',n);break;
   case 'grammar':navigate('latihan',lessonIndices(track)[0]);break;
   case 'exam':navigate('tes-'+pathOf(n),n);break;
   case 'pick':submit(n);break;
   case 'skip':submit(-1,'');break;
   case 'next':if(s.items[s.i]?.done){
     stopPlayback();s.i++;render();window.scrollTo(0,0);document.querySelector('#typed')?.focus({preventScroll:true});
    }break;
   case 'play':case 'slow':audio(el,v==='slow');break;
   case 'restart':reset();break;
   case 'retry':reset(s.items.filter(q=>!q.ok));break;
  }
 }
 document.addEventListener('input',e=>{if(e.target.id==='gsearch'){query=e.target.value;document.querySelector('#grammar-list').innerHTML=matches()}});
 document.addEventListener('submit',e=>{
  if(e.target.id!=='typing')return;
  e.preventDefault();const typed=new FormData(e.target).get('input')?.trim();
  if(typed)submit(-1,typed);
 });
 document.addEventListener('change',e=>{
  if(!['study-group','style-choice'].includes(e.target.id))return;
  if(e.target.id==='style-choice')config[page]=e.target.value;
  begin(page,document.querySelector('#study-group').value);render();
 });
 function revisit(k){
  if(kindFor[k]&&state[k]&&state[k].i>=state[k].items.length)begin(k);
 }
 return {view,handle,links,continueLabel,revisit,currentTrack};
}
export {training,pages,practiceSet,accepts};
