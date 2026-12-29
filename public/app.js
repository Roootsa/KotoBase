import {playClip,stopPlayback} from './player.js';
import {recordings} from './recordings.js';
import {connect} from './sync.js';
import {level,due,awards} from './progress.js';
import {profile} from './profile.js';
import {lookup,prepare} from './search.js';
import {rubyUI,ruby} from './ruby.js';
import {verbGroups} from './verb-groups.js';
import {offlineUI} from './offline.js';
import {kinds} from './checkpoints.js';
const labPages=['studio','ubah','dialog','partikel','penempatan','simulasi','harian','offline'];
const pages=['n5','n4','n3','n2','n1','tata-bahasa','pola','latihan','ulasan','ketik','menyimak','tes-n1','tes-n2','tes-n3','tes-n4','tes-n5'];
const routes=['kuis-hiragana','kuis-katakana','kuis-kanji'];
import {romanize} from './readings.js';
import {byId,groups,allGroups,words,sentences} from './material.js';
import {day,streak,shuffled,list,questions,builds,deck,evaluate} from './learning.js';
import {icon,avatar} from './icons.js';

import {tracks} from './levels.js';
import {themeButton,changeTheme,themePicker,watchTheme} from './theme.js';
const $ = s=>document.querySelector(s);

const warn=()=>$('#warning').textContent='Penyimpanan browser tidak tersedia. Progres hanya tersimpan selama halaman ini terbuka.';
const store=await connect(warn,window.kotobaIdentity);
const p=store.p,save=store.savePrefs;
function send(e){
 const before=p.xp;
 const badges=Object.keys(p.badges).length;
 store.send(e);
 const added=p.xp-before;
 if(added){
  if(Object.keys(p.badges).length>badges)toast('Pencapaian baru · '+awards.find(a=>a[0]===Object.keys(p.badges).at(-1))[1]+'  +'+added+' XP');
  else if(Math.floor(before/100)!==Math.floor(p.xp/100))toast('Naik ke level '+level(p)+'!');
 }
}
const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const modes={cards:['Kartu kata','cards'],quiz:['Kuis','quiz'],sentence:['Susun kalimat','puzzle']};
const navs={learn:['Belajar','book'],n5:['Jalur JLPT','path'],vocab:['Kamus','search'],kana:['Kana','あ'],kanji:['Kanji','字'],report:['Progres','chart'],studio:['Latihan','grid']};
const labels={...Object.fromEntries(allGroups.map(g=>[g.id,g.name])),hard:'Kata sulit',known:'Sudah hafal',saved:'Tersimpan',new:'Belum dinilai'};
const group=id=>allGroups.find(x=>x.id===id)||groups[0];
const route=()=>[...Object.keys(navs),...routes,...pages,...labPages,'kalimat','kuis','kata-kerja'].find(k=>location.hash==='#'+k)||'learn';
const extraCats=['known','hard','saved','new'];
let page=route(), mode='cards', cat=p.category in labels?p.category:'all', cards=deck(p,cat,true);
if(!cards.length){cat='all';cards=words.slice()}
let index=Math.max(0,cards.indexOf(byId[p.last])), flipped=false, mix=!!p.order, test=null, build=null;
let direction='auto',wordPage=0,filter='all', search='', lastDay=day(), toastTimer;
const modal=$('#modal');
const status=w=>p.records[w.id]?.status;
const marked=w=>!!p.records[w.id]?.saved;
const counter=(a,b)=>`<span class="counter"><b>${a}</b><span>/</span>${b}</span>`;
const action=(cmd,body,cls='',aria='',extra='')=>`<button type="button" class="${cls}" data-act="${cmd}" ${aria?`aria-label="${aria}" title="${aria}"`:''} ${extra}>${body}</button>`;
const iconBtn=(cmd,name,help,cls='',active=false)=>name==='sound'&&!p.audio?'':action(cmd,icon(name,21,active),`iconbtn ${cls} ${active?'filled':''}`,help);
const percentage=(a,b)=>b?Math.round(a*100/b):0;
const dailyCount=()=>p.days[day()]?.length||0;
const bar=(num,den)=>`<div class="meter" role="progressbar" aria-label="Kemajuan" aria-valuemin="0" aria-valuemax="${den}" aria-valuenow="${Math.min(num,den)}"><div style="width:${Math.min(100,percentage(num,den))}%"></div></div>`;
const jp=(s,cls='')=>`<span class="jp ${cls}" lang="ja">${s}</span>`;
const pronunciation=(w,all=false)=>[p.kana||all?jp(w.kana):'',p.rom||all?`<span>${w.rom}</span>`:''].filter(Boolean).join(' <span class="dot">·</span> ');
const bookmark=w=>iconBtn('mark:'+w.id,'mark',marked(w)?'Hapus dari tersimpan':'Simpan kata','bookmark',marked(w));
const listen=w=>iconBtn('audio:'+w.id,'sound','Dengarkan pelafalan','audio');
const shiba=`<img class="shiba" src="./assets/shiba.webp" width="108" height="108" alt=""/>`;
const catIcon=id=>`<span class="caticon ${id}">${icon(group(id).icon,19)}</span>`;
function toast(message){
 clearTimeout(toastTimer);
 $('#toast').textContent=message;$('#toast').classList.add('show');
 toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2700);
}
function go(dest){
 if(dest!==page){stopPlayback();window.speechSynthesis?.cancel()}
 if(modal.open)modal.close();
 if(location.hash!=='#'+dest)history.pushState(null,'','#'+dest);
 page=dest;render();window.scrollTo(0,0);
}
function readLocation(){
 if(modal.open)modal.close();
 page=route();
 if(page==='kata-kerja'){page='vocab';wordPage=0;search='';filter='verb';render()}
 else if(location.hash==='#kalimat'){
   if(cat!=='all')setCards('all');
   changeMode('sentence','all',true);
 }else if(page==='learn'||page==='kuis'){
   const isQuiz=page==='kuis';page='learn';
   changeMode(isQuiz?'quiz':'cards');
 }else render();
}
window.addEventListener('popstate',readLocation);
function updateDay(){
 if(lastDay!==day()){lastDay=day();refreshStats()}
}
window.addEventListener('focus',updateDay);
setInterval(updateDay,30000);
function record(id,result,kind,checkpoint){
 const before=dailyCount();
 send({type:'study',id,ok:result,mode:kind||'cards',...(checkpoint!==undefined?{checkpoint}:{})});
 if(before<p.goal&&dailyCount()>=p.goal)toast('Target harian tercapai! Selamat, '+p.name+'!');
}
const targetTrack=()=>train?.currentTrack()||p.planLevel||(/^n[1-5]/.test(p.category)?p.category.slice(0,2):tracks.findLast((k,i)=>p.chapters[i*8])||'n5');
const resumeLabel=()=>p.checkpoint?action('train:continue',icon('cards',18)+'Lanjutkan · '+kinds[p.checkpoint.k]+' ('+(p.checkpoint.i+1)+'/'+p.checkpoint.rows.length+')','resume-training'):'';
function header(){
 const target=tracks.includes(page)?page:targetTrack();
 const mainTab=labPages.includes(page)?'studio':routes.includes(page)||['ulasan','ketik','menyimak'].includes(page)?'learn':pages.includes(page)?'n5':page;
 $('#header').innerHTML=`<a href="#learn" data-act="nav:learn" class="brand"><img src="./assets/fuji.svg" width="44" height="40" alt=""/>Kotoba</a>
 <nav aria-label="Halaman utama">${Object.entries(navs).map(([key,[label,ic]])=>`<a href="#${key==='n5'?target:key}" data-act="nav:${key==='n5'?target:key}" ${mainTab===key?'aria-current="page"':''}>${['kana','kanji'].includes(key)?jp(ic,'nav-script'):icon(ic,21)}${key==='n5'?'<span class="long-n5">Jalur JLPT</span><span class="short-n5">JLPT</span>':label}</a>`).join('')}</nav>
 <div class="account">${themeButton(action)}${action('streak',icon('flame',24)+streak(p)+' hari','streak','Hari belajar berturut-turut')}<span class="pipe"></span>
 ${action('prefs',avatar+`<span>${esc(p.name)}<small>Lv. ${level(p)} · ${p.xp} XP</small></span>`+icon('down',16),'profile','Pengaturan belajar')}</div>`;
}
function goal(){
 const n=dailyCount(),done=n>=p.goal;
 return `<section class="panel goal">
  <div class="goal-top"><div class="goal-main">
   <h2>Target harian ${action('goal',icon('edit',16),'edit','Ubah target harian')}</h2>
   <div class="daily ${done?'reached':''}"><b>${n}</b><span>/ ${p.goal} kata</span></div>
   ${bar(n,p.goal)}</div>${shiba}</div>
  <div class="goal-links">${['known','hard'].map(k=>action('view:'+k,`<span class="label">${icon(k==='hard'?'flag':'good',20)}${labels[k]}</span><span class="n">${list(p,k).length}${icon('right',16)}</span>`,'statline '+k)).join('')}</div>
 ${resumeLabel()}<div class="goal-actions">${action('nav:harian',icon('target',18)+'Jadwal adaptif','daily-review')}${action('nav:ulasan',icon('rotate',18)+'Ulasan hari ini <b>'+due(p).length+'</b>','daily-review')}${account.syncButton()}</div>
 </section>`;
}
let train,ref,drills,lab,legacyLoad,labLoad;
const account=profile({store,p,action,icon,bar,dialog,toast,render});
const r=rubyUI({action,icon,dialog,modal,esc,listen,bookmark,pronunciation,toast,p});
const offline=offlineUI({action,icon,render,toast,getPage:()=>page});
const context={action,icon,iconBtn,jp,esc,modal,dialog,speak,p,save,render,detail,bar,counter,shiba,record,send,go,wordQuiz,account,toast,r,offline,getPage:()=>page,track:targetTrack,overview:account.overview,currentCategory:()=>allGroups.some(g=>g.id===cat)?cat:'all'};
const needsLegacy=k=>['kana','kanji','report'].includes(k)||pages.includes(k)||routes.includes(k)||(k==='learn'&&mode==='quiz');
function loadLegacy(){return legacyLoad??=import('./extended.js').then(m=>{({ref,train,drills}=m.lessons(context))}).catch(e=>{legacyLoad=null;throw e})}
function loadStudio(){return labLoad??=import('./studio.js').then(m=>{lab=m.studio(context)}).catch(e=>{labLoad=null;throw e})}
function showLoading(promise){
 const target=page;
 $('#main').innerHTML='<div class="blank" role="status">Menyiapkan latihan…</div>';
 promise.then(()=>{if(page===target)render()}).catch(()=>{if(page===target)$('#main').innerHTML='<div class="panel blank">Materi belum termuat. Periksa koneksi lalu coba lagi.'+action('reload-page','Coba lagi','subtle')+'</div>'});
}
function wordQuiz(){
 if(location.hash!=='#kuis')history.pushState(null,'','#kuis');
 page='learn';changeMode('quiz');window.scrollTo(0,0);
}
function categoryList(full=false,forWords=false){
 const picked=forWords?filter:cat;
 const chosen=allGroups.find(g=>g.id===picked);
 const items=full?[...groups.slice(0,1),...groups.slice(-5),...groups.slice(1,-5)]:[...groups.slice(0,4),group('verb')];
 if(!full&&chosen&&!items.includes(chosen))items[4]=chosen;
 return `<section class="panel categories"><h2>Kategori</h2>
 ${items.map(g=>{
 const n=!forWords&&mode==='sentence'?sentences.filter(s=>g.id==='all'||s.categories.includes(g.id)).length:list(p,g.id).length;
 return action(`${forWords?'filter':'cat'}:${g.id}`,`${catIcon(g.id)}<span>${g.name}</span><span class="quantity">${n.toLocaleString('id-ID')}</span>`,'catrow '+(picked===g.id?'chosen':''),'',`aria-pressed="${picked===g.id}"`);
 }).join('')}${full?'':action('cats','Lihat '+(groups.length-1)+' kategori '+icon('grid',16),'all-cats')}</section>`;
}
function refreshStats(){
 header();
 if($('#goal-slot'))$('#goal-slot').innerHTML=goal();
}
function render(){
 if(mode==='cards' && extraCats.includes(cat)){
   const filtered=list(p,cat);
   const inFilter=new Set(filtered);
   if(filtered.length!==cards.length||cards.some(w=>!inFilter.has(w))){
     const prev=cards[index];
     cards=filtered;mix=false;
     if(!cards.includes(prev))flipped=false;
     index=cards.includes(prev)?cards.indexOf(prev):Math.max(0,Math.min(index,cards.length-1));
     remember();
   }
 }
 header();
 if(needsLegacy(page)&&!train)return showLoading(loadLegacy());
 if(labPages.includes(page)&&!lab)return showLoading(loadStudio());
 $('#main').innerHTML=labPages.includes(page)?lab.view(page):page==='learn'?practice():page==='vocab'?vocabulary():page==='kana'?ref.kanaView():page==='kanji'?ref.kanjiView():routes.includes(page)?drills.view(page):pages.includes(page)?train.view(page):report();
 r.hydrate($('#main'));
 if(page==='vocab'&&!search)(window.requestIdleCallback||setTimeout)(prepare);
}
function practice(){
 const title=extraCats.includes(cat)||/^n[1-5]/.test(cat)?labels[cat]:'Latihan hari ini';
 return `<div class="layout"><div class="workspace">
 <div class="page-title"><h1>${title}</h1>
 ${mode==='cards'?action('mix',icon('shuffle',18)+`Acak<span class="switch ${mix?'on':''}"></span>`,'shuffle','Acak kartu',`role="switch" aria-checked="${mix}" ${cards.length<2?'disabled':''}`):action('restart',icon('rotate',19)+'Ulangi','shuffle')}
 </div>
 <div class="quick-resume">${resumeLabel()}</div>
 <div class="modes" aria-label="Mode latihan">${Object.entries(modes).map(([k,[label,ic]])=>action(`mode:${k}`,icon(ic,21)+label,'mode '+(mode===k?'active':''),'',`aria-pressed="${mode===k}"`)).join('')}</div>
 ${mode==='quiz'?drills.tabs():''}
 ${action('cats',icon(group(cat).icon,17)+labels[cat]+icon('down',17),'mobile-cat')}
 <div id="exercise">${mode==='cards'?flashcard():mode==='quiz'?quizView():sentenceView()}</div>
 <div class="study-links hotlinks">${[['ubah','rotate','Konjugasi'],['partikel','puzzle','Partikel'],['dialog','chat','Percakapan'],['studio','grid','Semua latihan']].map(([k,i,n])=>action('nav:'+k,icon(i,19)+n)).join('')}</div>
 <div class="study-links oldlinks">${[['menyimak','sound','Menyimak'],['ketik','keyboard','Ketik'],['tata-bahasa','book','Tata bahasa'],['ulasan','cards','Ulasan']].map(([k,i,n])=>action('nav:'+k,icon(i,19)+n)).join('')}</div>
 </div>
 <aside><div id="goal-slot">${goal()}</div>${categoryList()}</aside></div>`;
}
const conjugate=w=>verbGroups[w.jp]?action('verb:'+w.id,icon('rotate',17)+'Lihat konjugasi','textbtn conjugate'):'';
function wordInfo(w){
 const alt=w.more?.map(([k,m])=>`<div>${jp(k)} · ${romanize(k)} · ${m}</div>`).join('')||'';
 return `<div class="lex-info"><b>${w.level.toUpperCase()} · ${w.pos||labels[w.cat]}</b>${alt?'<span>Bacaan lain</span>'+alt:''}</div>`;
}
function flashcard(){
 if(!cards.length)return empty(cat);
 const w=cards[index];
 const size=w.jp.length>9?'tiny':w.jp.length>7?'long':'';
 return `<div class="flashwrap">
 <section class="scene ${flipped?'back':''}">
  <div class="scene-tools">${listen(w)}${bookmark(w)}</div>
  <button class="flashface" data-act="flip" aria-label="Balik kartu, ${flipped?w.meaning:w.jp}">
   <span class="facebody ${w.rom.length>16||w.kana.length>9?'wide-word':''}" aria-live="polite">
    <span class="tag ${w.cat}">${icon(group(w.cat).icon,17)}${w.level!==w.cat?w.level.toUpperCase()+' · ':''}${labels[w.cat]}</span>
    ${flipped?`<span class="meaning ${w.meaning.length>18?'smaller':''}">${w.meaning}</span>${jp(w.jp,'original')}<span class="backreading">${pronunciation(w,true)}</span>`:
    `${jp(w.jp,'word '+size)}
    ${p.kana?jp(w.kana,'reading'):''}${p.rom?`<span class="romaji">${w.rom}</span>`:''}`}
   </span>
   <span class="flip-prompt">${icon('rotate',19)}Balik kartu</span>
  </button>
 </section>
 <div class="reviewbar">
  ${action('rate:hard',icon('sad',22)+'Masih sulit','rate hard '+(status(w)==='hard'?'rated':''))}
  <div class="pager">${iconBtn('prev','left','Kartu sebelumnya','pagerbtn')}${counter(index+1,cards.length.toLocaleString('id-ID'))}${iconBtn('next','right','Kartu berikutnya','pagerbtn')}</div>
  ${action('rate:known',icon('smile',22)+'Sudah hafal','rate known '+(status(w)==='known'?'rated':''))}
 </div>
 ${flipped?conjugate(w)+(!w.ex?wordInfo(w):`<div class="example"><span>${r.annotated(w.ex)}<span>${w.translation}</span></span>${iconBtn('example:'+w.id,'sound','Dengarkan contoh kalimat')}</div>${r.hint()}`):
 `<div class="shortcuts"><span><kbd>←</kbd><kbd>→</kbd> Pindah kartu</span><span><kbd>Spasi</kbd> Balik kartu</span><span><kbd>S</kbd> Simpan</span></div>`}
 </div>`;
}
const indexById=new Map(words.map((w,i)=>[w.id,i]));
function remember(){
 const order=mix&&(!p.order||cards[index]?.id!==p.order[index])?cards.map(w=>w.id):undefined;
 const indexed=order?.length>1500;
 send({type:'position',cat,id:cards[index]?.id||'laptop',mix,indexed,order:indexed?order.map(id=>indexById.get(id)):order});
}
function setCards(next,at=null){
 cat=next;flipped=false;mix=false;cards=deck(p,next);index=Math.max(0,cards.findIndex(w=>w.id===at));
 remember();
}
function changeMode(next,category=cat,restart=false){
 if(next==='sentence'&&extraCats.includes(category))category='all';
 const changed=category!==cat;
 if(changed)setCards(category);
 else if(next==='cards'&&extraCats.includes(cat))setCards(cat,cards[index]?.id);
 mode=next;
 if(changed||restart){test=null;build=null}
 if(mode==='quiz'&&!test)test={items:questions(p,cat),i:0};
 if(mode==='sentence'&&!build)build={items:builds(cat),i:0};
 render();
}
function step(delta){
 index=(index+delta+cards.length)%cards.length;flipped=false;remember();render();
}
function flip(){
 const el=$('.scene');
 if(!el||!cards.length)return;
 const wasFocused=document.activeElement?.classList.contains('flashface');
 flipped=!flipped;
 record(cards[index].id,'seen');
 refreshStats();
 $('#exercise').innerHTML=flashcard();r.hydrate($('#exercise'));
 if(wasFocused)$('.flashface').focus({preventScroll:true});
 $('.flashface').animate?.([{opacity:.28,transform:'scaleX(.94)'},{opacity:1,transform:'scaleX(1)'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:200});
}
function rate(known){
 const w=cards[index];
 record(w.id,known,'cards');
 if(extraCats.includes(cat)&&!list(p,cat).includes(w)){
    cards.splice(index,1); if(index===cards.length)index=0;
    flipped=false;remember();render();
 }else step(1);
}
function empty(key){
 return `<div class="panel blank">${shiba}<h2>${key==='hard'?'Tidak ada kata sulit':key==='saved'?'Belum ada kata tersimpan':'Belum ada kartu di sini'}</h2><p>${key==='hard'?'Kata yang ditandai sulit atau dijawab salah akan muncul di sini.':key==='saved'?'Ketuk ikon penanda pada kartu untuk menyimpannya.':'Coba berlatih dengan semua kategori.'}</p>${action('study:all','Mulai belajar','primary')}</div>`;
}


function sessionTop(s){
 return `<div class="session-top"><span>${mode==='quiz'?'Soal':'Kalimat'} ${counter(s.i+1,s.items.length)}</span>${bar(s.i+(s.items[s.i].done?1:0),s.items.length)}</div>`;
}
function nextButton(s){
 return action('advance',s.i+1===s.items.length?'Lihat hasil':'Lanjut','primary');
}
function results(s){
 const wrong=s.items.filter(q=>!q.correct);
 const count=s.items.length-wrong.length;
 const target=x=>x.word||byId[x.focus];
 const remaining=wrong.filter(x=>status(target(x))==='hard');
 return `<div class="panel results">${shiba}<h2>${wrong.length?'Latihan selesai!':'Semuanya benar!'}</h2>
 <p>Kamu menjawab <b>${count} dari ${s.items.length}</b> soal dengan benar.</p>
 ${wrong.length?`<div class="missed"><h3>Tinjau jawaban</h3>${wrong.map(x=>`<div>${jp(x.word?.jp||x.valid[0])}<span>${x.word?.meaning||x.prompt}</span></div>`).join('')}</div>`:''}
 <div class="result-ctas">${remaining.length?action('study:hard','Latih kata sulit','subtle'):''}${action('restart','Latihan lagi','primary')}</div></div>`;
}
function quizView(){
 if(!test?.items.length)return empty(cat);
 const q=test.items[test.i];
 if(!q)return results(test);
 const w=q.word;
 return `<section class="panel session">
 ${sessionTop(test)}
 <div class="question"><h2>${q.reverse?'Bagaimana bahasa Jepangnya?':'Apa arti kata ini?'}</h2>
 <div class="prompt">${q.reverse?w.meaning:jp(w.jp)} ${q.reverse?'':listen(w)}</div>
 ${!q.reverse?`<div class="subread">${pronunciation(w)}</div>`:''}</div>
 <div class="answers">${q.options.map((o,i)=>{
 const result=q.done?(o===w?'correct':q.selected===i?'wrong':''):'';
 return action('option:'+i,`<span class="letter">${'ABCD'[i]}</span><span>${q.reverse?`${jp(o.jp)}${p.rom?`<small>${o.rom}</small>`:''}`:o.meaning}</span>${result?icon(result==='correct'?'check':'close'):''}`,'answer '+result,'',q.done?'disabled':'');
 }).join('')}</div>
 ${q.done?`<div class="feedback ${q.correct?'correct':'wrong'}" role="status"><div><b>${q.correct?'Benar!':'Belum tepat. Kata ini masuk ke Kata sulit.'}</b><div>${jp(w.jp)} (${w.rom}) · ${w.meaning}</div></div>${nextButton(test)}</div>`:''}
 </section>`;
}
function sentenceView(){
 const s=build.items[build.i];
 if(!s)return results(build);
 const tile=(i,picked=false)=>{
  const t=s.tokens[i],off=!picked&&s.picked.includes(i);
  return action((picked?'remove:':'add:')+i,`${jp(t.jp)}${p.rom?`<small>${t.rom}</small>`:''}`,`tile ${off?'used':''}`,'',s.done||off?'disabled':'');
 };
 return `<section class="panel session builder">
 ${sessionTop(build)}
 <div class="challenge"><h2>Susun dalam bahasa Jepang</h2><p>${s.prompt}</p></div>
 <div class="tiles tray ${s.done?s.correct?'correct':'wrong':''}">${s.picked.length?s.picked.map(i=>tile(i,true)).join(''):'<span>Pilih potongan kata di bawah.</span>'}</div>
 ${s.done?`<div class="solution" role="status"><b class="${s.correct?'goodtext':'badtext'}">${s.correct?'Benar!':'Belum tepat. Contoh jawaban yang benar'}</b>
 <div>${r.annotated(s.correct?s.picked.map(i=>s.tokens[i].jp).join(''):s.valid[0])}${iconBtn('hearSentence','sound','Dengarkan kalimat')}</div>
 <small>${(s.correct?s.picked.map(i=>s.tokens[i]):s.tokens).map(t=>t.rom).join(' ')}</small>
 <p>${s.tip}</p>${r.hint()}</div><div class="session-bottom"><span>${s.correct?'':'Masuk Kata sulit · '+byId[s.focus].jp}</span>${nextButton(build)}</div>`:
 `<div class="buildertools">${action('hint',icon('bulb',17)+(s.hint?'Tutup petunjuk':'Petunjuk'),'textbtn')}${action('clear',icon('undo',17)+'Kosongkan','textbtn','',''+(s.picked.length?'':'disabled'))}</div>
 ${s.hint?`<div class="tip">${s.tip}</div>`:''}
 <div class="tiles pool">${s.bank.map(i=>tile(i)).join('')}</div>
 <div class="session-bottom"><span>Ketuk kata untuk memindahkannya.</span>${action('submit','Periksa jawaban','primary','',s.picked.length===s.tokens.length?'':'disabled')}</div>`}
 </section>`;
}
function submitAnswer(i){
 const isTest=mode==='quiz';
 const s=isTest?test:build;
 const current=s.items[s.i];
 if(!current||current.done)return;
 if(!isTest&&current.picked.length!==current.tokens.length)return;
 current.done=true;current.selected=i;
 current.correct=isTest?current.options[i]===current.word:evaluate(current);
 record(isTest?current.word.id:current.focus,current.correct,mode);
 render();
}
function matches(){return lookup(search,direction,filter==='all'?words:list(p,filter))}
function wordRows(){
 const found=matches();
 const pageSize=30,count=Math.ceil(found.length/pageSize);
 wordPage=Math.max(0,Math.min(wordPage,count-1));
 const lower=wordPage*pageSize;
 const pager=count>1?`<div class="page-controls">${action('words:-1',icon('left',17),'iconbtn pagerbtn','Halaman sebelumnya',!wordPage?'disabled':'')}<span>${wordPage+1} / ${count}</span>${action('words:1',icon('right',17),'iconbtn pagerbtn','Halaman berikutnya',wordPage+1>=count?'disabled':'')}</div>`:'';
 if(!found.length)return search?`<div class="blank panel"><h2>Kata tidak ditemukan</h2><p>Coba penulisan lain atau pilih kategori lain.</p>${action('clearsearch','Hapus pencarian','subtle')}</div>`:empty(filter);
 return `<div class="listintro"><b>${found.length.toLocaleString('id-ID')} kata</b>${pager}${!search?action('study:'+filter,icon('cards',18)+'Latih kartu','textbtn'):''}</div><div class="wordlist panel">${found.slice(lower,lower+pageSize).map(w=>`<div class="wordrow">
 ${action('detail:'+w.id,`${catIcon(w.cat)}<span>${jp(ruby(w.jp,w.kana))}<small>${pronunciation(w,true)}</small></span><span>${w.meaning}</span>`,'worddetail')}
 <div class="wordtools">${status(w)?`<span class="${status(w)}" title="${labels[status(w)]}" aria-label="${labels[status(w)]}">${icon(status(w)==='hard'?'flag':'good',18)}</span>`:''}${listen(w)}${bookmark(w)}</div>
 </div>`).join('')}</div>${pager?`<div class="bottom-nav">${pager}</div>`:''}`;
}
function vocabulary(){
 return `<div class="page-title"><h1>Kamus dua arah</h1>${r.control()}</div>
 <div class="dict-search"><label class="search">${icon('search',21)}<input type="search" placeholder="${direction==='id'?'Cari laptop, makan, ponsel…':direction==='jp'?'Cari 食べる, たべる, taberu…':'Cari makan, 食べる, atau taberu…'}" value="${esc(search)}" aria-label="Cari kosakata" id="find"/></label><label class="selectwrap"><select id="direction" aria-label="Arah pencarian">${[['auto','Otomatis'],['id','Indonesia ke Jepang'],['jp','Jepang ke Indonesia']].map(([v,n])=>`<option value="${v}" ${direction===v?'selected':''}>${n}</option>`).join('')}</select>${icon('down',16)}</label></div>
 <div class="level-tabs vocabulary-levels" role="group" aria-label="Kosakata per level">${['all',...tracks].map(k=>action('filter:'+k,k==='all'?'Semua':k.toUpperCase(),'','','aria-pressed="'+(filter===k)+'"')).join('')}</div>
 <div class="filters">${action('vocabCats',icon('grid',17)+(groups.some(g=>g.id===filter)?labels[filter]:'Kategori')+icon('down',16),'subtle '+(groups.some(g=>g.id===filter)?'selected':''))}${['saved','hard','known','new'].map(k=>action('filter:'+k,(k==='saved'?icon('mark',17):'')+labels[k],'subtle '+(filter===k?'selected':''),'',`aria-pressed="${filter===k}"`)).join('')}</div>
 <section id="allwords">${wordRows()}</section>`;
}
function report(){
 const known=list(p,'known').length,hard=list(p,'hard').length;
 const accuracy=(key)=>{let {right,total}=p[key];return `<div><b>${total?percentage(right,total)+'%':'–'}</b><span>${key==='quiz'?'Kuis':'Susun kalimat'} · ${right}/${total} benar</span></div>`};
 const dates=Array.from({length:7},(_,i)=>{const dt=new Date();dt.setDate(dt.getDate()-6+i);const n=p.days[day(0,dt)]?.length||0;return {label:dt.toLocaleDateString('id-ID',{weekday:'short'}),n}});
 const max=Math.max(p.goal,...dates.map(x=>x.n));
 return `<div class="layout"><div class="workspace"><div class="page-title"><h1>Progres belajar</h1></div>
 <section class="panel summary"><h2>Penguasaan kosakata</h2>
 <div class="legend">${[['known',known],['hard',hard],['new',words.length-known-hard]].map(([k,v])=>action('view:'+k,`<b>${v}</b><span>${labels[k]}</span>`,k)).join('')}</div>
 <div class="stack"><div style="width:${known/words.length*100}%"></div><div style="width:${hard/words.length*100}%"></div></div>
 <div class="accuracy">${accuracy('quiz')}${accuracy('sentence')}</div></section>
 ${account.stats()}<section class="panel more-stats"><h2>Ruang latihan</h2>${[['ubah','Konjugasi'],['partikel','Partikel'],['dialog','Percakapan'],['harian','Jadwal adaptif'],['penempatan','Tes penempatan'],['simulasi','Simulasi JLPT']].map(([k,n])=>{const a=p.extra?.[k];return action('nav:'+k,n+'<b>'+(a?.total?a.right+' / '+a.total+' benar':'Mulai')+'</b>','statline')}).join('')}${p.placement?'<p>Rekomendasi · '+p.placement.level.toUpperCase()+'</p>':''}</section>
 ${drills.summary()}
 ${account.badgePanel()}
 <section class="panel activity"><h2>Kata yang dilatih</h2><p>7 hari terakhir</p><div class="week">${dates.map(({label,n},i)=>`<div class="weekday ${i===6?'today':''}"><div><b>${n}</b><div style="height:${percentage(n,max)}%"></div></div>${label}</div>`).join('')}</div></section>
 <p class="device">Target harian menghitung setiap kata satu kali per hari. Kuis huruf dan pelajaran juga menambah hari aktif.</p>
 </div>
 <aside>${account.overview()}<div id="goal-slot">${goal()}</div><section class="panel review"><h2>${icon('flag',20)}Kata sulit</h2>
 ${hard?`${list(p,'hard').slice(0,4).map(w=>action('detail:'+w.id,jp(w.jp)+`<small>${w.meaning}</small>`,'quickword')).join('')}${action('study:hard','Latih '+hard+' kata sulit','primary')}`:
 `<p>Kata yang kamu tandai sulit atau jawab salah akan muncul di sini.</p>${action('nav:learn','Mulai latihan','subtle')}`}</section></aside></div>`;
}


function dialog(title,content){
 modal.innerHTML=`<div class="modal-title"><h2 id="dialog-title">${title}</h2>${iconBtn('close','close','Tutup')}</div>${content}`;
 modal.scrollTop=0;
 if(!modal.open)modal.showModal();r.hydrate(modal);
}
function detail(w){
 dialog(labels[w.cat],`<div class="detail"><div class="word-title">${jp(w.jp)}${listen(w)}${bookmark(w)}</div>
 <div class="subread">${pronunciation(w,true)}</div><h2>${w.meaning}</h2>
 ${conjugate(w)}${wordInfo(w)}${w.ex?`<div class="exblock">${r.annotated(w.ex)}${iconBtn('example:'+w.id,'sound','Dengarkan contoh kalimat')}<p>${w.translation}</p>${r.hint()}</div>`:''}
 <div class="detailrate">${action('evaluate:'+w.id+':hard',icon('sad')+'Masih sulit','rate hard '+(status(w)==='hard'?'rated':''))}${action('evaluate:'+w.id+':known',icon('smile')+'Sudah hafal','rate known '+(status(w)==='known'?'rated':''))}</div>
 ${action('practice:'+w.id,'Buka kartu','primary')}</div>`);
}
function settings(){
 dialog('Pengaturan belajar',`${account.syncButton()}<form id="settings">${themePicker()}<div class="setting">Bacaan di atas kanji${r.control()}</div>${action('nav:offline',icon('cloud')+'Unduh materi dan pasang aplikasi','savedlink')}<label>Nama panggilan<input type="text" name="name" maxlength="16" required value="${esc(p.name)}"/></label>
 <label class="setting">Tampilkan tombol suara<input type="checkbox" name="audio" ${p.audio?'checked':''}/></label>
 <label class="setting">Tampilkan hiragana<input type="checkbox" name="kana" ${p.kana?'checked':''}/></label>
 <label class="setting">Tampilkan romaji<input type="checkbox" name="rom" ${p.rom?'checked':''}/></label>
 ${action('view:saved',icon('mark')+'Kata tersimpan ('+list(p,'saved').length+')'+icon('right'),'savedlink')}
 <p class="device">Nama dan preferensi tampilan disimpan di browser ini. Audio menggunakan rekaman Kotoba atau suara Jepang di perangkatmu.</p>
 <p class="device"><a class="textbtn" href="/audit.txt" target="_blank" rel="noopener">Audit kosakata v7</a> · <a class="textbtn" href="/tinjauan-kata.txt" target="_blank" rel="noopener">Catatan per kata</a> · <a class="textbtn" href="/sumber.txt" target="_blank" rel="noopener">Sumber materi</a></p><button class="primary">Simpan pengaturan</button></form>`);
}
function setTarget(){
 dialog('Target harian',`<form id="target"><p>Berapa kata yang ingin kamu latih setiap hari?</p><div class="choices">${[5,10,15,20,30,60].map(n=>`<label><input type="radio" name="goal" value="${n}" ${p.goal===n?'checked':''}/><span>${n} kata</span></label>`).join('')}</div>
 <p class="device">Membalik kartu, menilai kata, atau menjawab soal akan menambah progres. Kata yang sama hanya dihitung sekali per hari.</p>
 <button class="primary">Simpan target</button></form>`);
}
modal.addEventListener('submit',e=>{
 e.preventDefault();const f=new FormData(e.target);
 if(e.target.id==='settings'){changeTheme(f.get('theme'));p.name=f.get('name').trim()||'Pelajar';p.kana=f.has('kana');p.rom=f.has('rom');p.audio=f.has('audio');if(!p.audio){stopPlayback();synth?.cancel()}}
 else send({type:'goal',value:Number(f.get('goal'))});
 save();modal.close();render();toast('Perubahan disimpan');
});
modal.addEventListener('click',e=>{if(e.target===modal){
 const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();
}});
const synth=window.speechSynthesis;
synth?.getVoices();
let utterance;
function speak(text,el,listenMode){
 if(!p.audio&&!listenMode)return;
 const fallback=()=>{
  el.classList.remove('playing');
  if(listenMode){listenMode.error();return}
  const msg='Suara Jepang belum tersedia di browser ini. Coba aktifkan suara Jepang di pengaturan perangkat.';
  if(modal.open){if(!$('.audio-msg'))modal.insertAdjacentHTML('beforeend',`<p class="device audio-msg">${msg}</p>`)}
  else toast(msg);
 };
 if(!synth||!window.SpeechSynthesisUtterance){fallback();return}
 const voices=synth.getVoices();
 const voice=voices.find(v=>v.lang.toLowerCase().startsWith('ja'));
 if(voices.length&&!voice){fallback();return}
 synth.cancel();
 utterance=new SpeechSynthesisUtterance(text);
 if(voice)utterance.voice=voice;
 utterance.lang='ja-JP';utterance.rate=listenMode?.rate||.85;
 const current=utterance;
 let started=false;
 if(listenMode)setTimeout(()=>{if(current===utterance&&!started&&el.isConnected)fallback()},4500);
 utterance.onstart=()=>{started=true;el.classList.add('playing');listenMode?.start()};
 utterance.onend=()=>el.classList.remove('playing');
 utterance.onerror=e=>{el.classList.remove('playing');if(!['canceled','interrupted'].includes(e.error))fallback()};
 try{synth.speak(utterance)}catch{fallback()}
}
let searchFrame;
document.addEventListener('change',e=>{if(e.target.id==='direction'){direction=e.target.value;wordPage=0;render();$('#find').focus()}});
document.addEventListener('input',e=>{
 if(e.target.id==='find'){wordPage=0;search=e.target.value;cancelAnimationFrame(searchFrame);searchFrame=requestAnimationFrame(()=>{if($('#allwords'))$('#allwords').innerHTML=wordRows()})}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');
 if(!el||el.disabled)return;
 if(el.tagName==='A'&&(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey))return;
 e.preventDefault();
 const [cmd,v,key]=el.dataset.act.split(':');
 const s=build?.items[build.i];
 const i=+v;
 switch(cmd){
 case 'reload-page':location.reload();break;
 case 'lab':lab.handle(v,key,el);break;
 case 'offline':offline.handle(v);break;
 case 'verb':loadStudio().then(()=>lab.openVerb(byId[v])).catch(()=>toast('Konjugasi belum termuat.'));break;
 case 'furigana':r.toggle();break;
 case 'term':r.select(el,i);break;
 case 'hide-gloss':modal.querySelector('.inline-meaning')?.remove();break;
 case 'play':speak(v,el);break;
 case 'train':loadLegacy().then(()=>train.handle(v,+key,el)).catch(()=>toast('Latihan belum termuat.'));break;
 case 'account':account.handle(v);break;
 case 'drill':drills.handle(v,key);break;
 case 'nav':
  if(v==='kalimat'){changeMode('sentence','all',true);go('learn');break}
  train?.revisit(v);
  if(v==='learn'&&page!=='learn')mode='cards';
  if(v==='vocab'){wordPage=0;filter='all';search='';direction='auto'}
  go(v);break;
 case 'goal':setTarget();break;
 case 'close':modal.close();break;
 case 'theme':changeTheme();header();document.querySelector('[data-act=theme]')?.focus({preventScroll:true});break;
 case 'prefs':settings();break;
 case 'streak':dialog('Hari belajar beruntun',`<div class="streakinfo">${icon('flame',42)}<h2>${streak(p)} hari</h2><p>Berlatihlah setiap hari untuk menjaga rangkaian belajarmu.</p>${action('nav:report','Lihat progres','primary')}</div>`);break;
 case 'view':wordPage=0;filter=v;search='';go('vocab');break;
 case 'filter':
  if(modal.open)modal.close();
  filter=v;wordPage=0;render();break;
 case 'words':wordPage+=i;$('#allwords').innerHTML=wordRows();window.scrollTo(0,0);break;
 case 'vocabCats':dialog('Kategori kosakata',categoryList(true,true));break;
 case 'clearsearch':wordPage=0;search='';render();$('#find').focus();break;
 case 'detail':detail(byId[v]);break;
 case 'evaluate':record(v,key==='known','cards');modal.close();render();break;
 case 'mark':{
   send({type:'mark',id:v,saved:!p.records[v]?.saved});const r=p.records[v];
   if(modal.open)detail(byId[v]);
   if(page==='vocab')$('#allwords').innerHTML=wordRows();
   else if(page==='learn'&&cat==='saved')render();
   else if(!modal.open)el.outerHTML=bookmark(byId[v]);
   if(!modal.open)toast(r.saved?'Ditambahkan ke kata tersimpan':'Dihapus dari kata tersimpan');
   break;
 }
 case 'arrange':
  setCards(v);mode='sentence';test=null;build={items:builds(v),i:0};go('learn');break;
 case 'practice':case 'study':
  setCards(cmd==='study'?v:(list(p,filter).includes(byId[v])?filter:byId[v].cat),cmd==='study'?null:v);
  mode='cards';test=null;build=null;go('learn');break;
 case 'mode':
  if(v!==mode){
    if(location.hash==='#kalimat'||location.hash==='#kuis'||v==='quiz')history.replaceState(null,'',v==='quiz'?'#kuis':'#learn');
    changeMode(v);
  }
  break;
 case 'restart':changeMode(mode,cat,true);break;
 case 'cat':
  if(modal.open)modal.close();
  if(cat!==v){changeMode(mode,v,true);window.scrollTo(0,0)}
  break;
 case 'cats':dialog('Pilih kategori',categoryList(true));break;
 case 'audio':if(recordings.has(v)&&p.audio){playClip(v,el,{error:()=>speak(byId[v].kana,el)});break} speak(['こんにちは','こんばんは'].includes(byId[v].jp)?byId[v].jp:byId[v].spoken||byId[v].kana,el);break;
 case 'example':speak(byId[v].ex,el);break;
 case 'hearSentence':speak(s.correct?s.picked.map(i=>s.tokens[i].jp).join(''):s.valid[0],el);break;
 case 'mix':{
  const current=cards[index];mix=!mix;
  if(mix){cards=shuffled(cards);if(cards[0]===current)cards.push(cards.shift());index=0}
  else{cards=deck(p,cat);index=Math.max(0,cards.indexOf(current))}
  flipped=false;remember();render();break;
 }
 case 'flip':flip();break;
 case 'prev':step(-1);break;
 case 'next':step(1);break;
 case 'rate':rate(v==='known');break;
 case 'option':submitAnswer(i);break;
 case 'advance':{
  const a=mode==='quiz'?test:build;
  if(a.items[a.i]?.done)a.i++;
  render();if($('#exercise').getBoundingClientRect().top<0)window.scrollTo(0,0);break;
 }
 case 'hint':s.hint=!s.hint;render();break;
 case 'clear':s.picked=[];render();break;
 case 'add':if(!s.done&&!s.picked.includes(i))s.picked.push(i);render();break;
 case 'remove':s.picked=s.picked.filter(n=>n!==i);render();break;
 case 'submit':submitAnswer();break;
 default:ref?.handle(cmd,v,el);
 }
});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||modal.open||page!=='learn'||mode!=='cards'||!cards.length||e.repeat)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
 if(e.code==='Space'&&!e.target.closest('a,button,input')){e.preventDefault();flip()}
 if(e.key.toLowerCase()==='s')$('.scene .bookmark')?.click();
});
let touchStart;
document.addEventListener('touchstart',e=>{
 touchStart=e.touches.length===1&&e.target.closest('.flashface')?e.touches[0]:null;
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!touchStart||!e.changedTouches.length)return;
 const dx=e.changedTouches[0].clientX-touchStart.clientX;
 const dy=e.changedTouches[0].clientY-touchStart.clientY;
 touchStart=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)&&cards.length>1)step(dx<0?1:-1);
},{passive:true});
function receive(){
 if(page==='learn'&&mode==='cards'&&!flipped){
  cat=Object.hasOwn(labels,p.category)?p.category:'all';
  cards=deck(p,cat,true);mix=!!p.order;
  index=Math.max(0,cards.indexOf(byId[p.last]));
 }
 if(!document.activeElement?.matches('input,select,textarea')&&!modal.open)render();else refreshStats();
}
watchTheme(header);
store.listen(receive,account.status);
readLocation();
if(store.status().importable)account.cloud();
if(window.kotobaFile&&!$('#warning').textContent)$('#warning').textContent='Kotoba offline · Progres berkas ini terpisah dari akun online.';
else if(store.status().offline&&!store.status().signed)$('#warning').textContent='Offline · Belajar sebagai tamu. Gabungkan progres setelah masuk kembali.';
