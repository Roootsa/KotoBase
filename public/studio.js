import {forms,groupLabel,explanation,table} from './verbs.js';
import {verbGroups} from './verb-groups.js';
import {lookup} from './search.js';
import {list,day} from './learning.js';
import {tracks} from './levels.js';
import {scenes,particles,byId,courseTypes,todayPlan,dailyRound,examSet,placementLevel,answerRound,particleQuiz,verbQuiz,dialogue,scores,restoreLevel} from './practice7.js';
import {ruby} from './ruby.js';
export function studio({p,action,icon,iconBtn,jp,esc,bar,shiba,go,render,record,send,dialog,speak,ref,toast,r,account,modal,getPage,offline,track}){
 const {annotated:line,control,hint}=r;
 const btn=(cmd,s,cls='subtle',attrs='')=>action('lab:'+cmd,s,cls,'',attrs);
 const nav=(dest,s,cls='subtle')=>action('nav:'+dest,s,cls);
 const size=n=>n.toLocaleString('id-ID');
 const verbs=list(p,'verb');
 let current=verbs.find(w=>w.jp==='食べる'),filter='all',form='mix',needle='',topic='all',mockLevel,rounds={},active,waiting=false;
 const names={studio:'Latihan',...courseTypes,offline:'Belajar offline'};
 const level=()=>restoreLevel(p,track());
 const jump=()=>nav('studio',icon('grid',17)+'Semua latihan','textbtn');
 const hero=(title,action=jump())=>'<div class="page-title"><h1>'+title+'</h1>'+action+'</div>';
 const levelBtns=(name,level,all=false)=>'<div class="level-tabs vocabulary-levels" aria-label="Pilih level">'+(all?['all',...tracks]:tracks).map(k=>btn(name+':'+k,k==='all'?'Semua':k.toUpperCase(),'','aria-pressed="'+(level===k)+'"')).join('')+'</div>';
 const pronounce=(text)=>iconBtn('play:'+text,'sound','Dengarkan kalimat');
 const stat=k=>{let a=p.extra?.[k];return a?.total?a.right+' dari '+a.total+' benar':''};
 const setPlan=lv=>send({type:'plan',level:lv});
 const draw=()=>{render();window.scrollTo(0,0)};
 const tile=(dest,ic,title,desc)=>nav(dest,'<span class="lab-icon">'+icon(ic,23)+'</span><span><b>'+title+'</b><small>'+desc+'</small></span>','panel lab-tile');
 const timeText=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 const adapt=(plan)=>plan.target.length?plan.review+' ulasan dan '+(plan.target.length-plan.review)+' kata baru':plan.hard.length?plan.hard.length+' kata sulit untuk diulang':'Target hari ini tercapai';
 function hub(){
  const plan=todayPlan(p,level());
  return hero('Ruang latihan',control())+'<section class="path-cover program"><span>Jadwal adaptif · '+level().toUpperCase()+'</span><h2>'+adapt(plan)+'</h2><p>Rekomendasi berikutnya · '+courseTypes[plan.skill]+'</p>'+nav('harian','Lihat jadwal','primary')+'</section><h2 class="lab-sub">Pilih latihan</h2><div class="lab-grid">'+
  tile('ubah','rotate','Konjugasi',size(verbs.length)+' kata dan frasa kerja')+tile('partikel','puzzle','Partikel','Pilih は, が, を dan lainnya')+tile('dialog','chat','Percakapan','7 situasi sehari-hari')+
  tile('penempatan','target','Tes penempatan',p.placement?'Rekomendasi · '+p.placement.level.toUpperCase():'Temukan level awalmu')+
  tile('simulasi','pencil','Simulasi JLPT','Ujian ringkas dengan waktu')+tile('offline','cloud','Belajar offline','Unduh materi dan pasang aplikasi')+
  '</div><h2 class="lab-sub">Latihan lainnya</h2><div class="lab-grid more-lab">'+[['vocab','search','Kamus dua arah'],['kalimat','puzzle','Susun kalimat'],['menyimak','sound','Menyimak'],['ketik','keyboard','Kuis ketik'],['tata-bahasa','book','Tata bahasa'],['ulasan','cards','Ulasan terjadwal']].map(([dest,ic,title])=>tile(dest,ic,title,'')).join('')+'</div>';
 }
 function planPage(){
  const lv=level(),plan=todayPlan(p,lv),n=(p.days[day()]||[]).length;
  return hero('Jadwal adaptif')+levelBtns('level',lv)+'<section class="panel slab"><div class="lab-split"><h2>'+n+' / '+p.goal+' kata hari ini</h2>'+action('goal','Ubah target','textbtn')+'</div>'+bar(n,p.goal)+'<p>'+adapt(plan)+'. Ulasan yang jatuh tempo dari semua level didahulukan. Kata baru diambil dari '+lv.toUpperCase()+'.</p><div class="chips">'+(plan.target.length?plan.target:plan.hard).slice(0,6).map(w=>action('detail:'+w.id,jp(w.jp),'chip')).join('')+'</div>'+btn('begin',plan.target.length?'Latih '+Math.min(plan.target.length,10)+' kata':plan.hard.length?'Ulangi kata sulit':'Latihan tambahan','primary')+'</section>'+
  '<section class="panel slab"><h2>Fokus hari ini</h2><p>'+(p.extra?.[plan.skill]&&Object.keys(p.extra[plan.skill].miss).length?'Ada kesalahan yang perlu diperbaiki.':'Variasi latihan harian untuk memperkuat ingatan.')+'</p>'+nav(plan.skill,'Latih '+courseTypes[plan.skill].toLowerCase())+'</section>'+
  '<section class="panel slab"><h2>Ulasan enam hari ke depan</h2><p>Jumlah berubah setiap kali kamu menilai kartu atau menjawab kuis.</p><div class="schedule">'+plan.next.map(({date,n})=>'<div><small>'+new Date(date+'T12:00:00').toLocaleDateString('id-ID',{weekday:'short',day:'numeric'})+'</small><b>'+n+'</b> kata</div>').join('')+'</div></section>';
 }
 function verbHits(){
  const matches=lookup(needle,'auto',verbs.filter(w=>filter==='all'||w.level===filter));
  if(!matches.length)return '<p>Tidak ada hasil. Coba bentuk kamus atau level lain.</p>';
  return matches.slice(0,8).map(w=>btn('select:'+w.id,w.jp+' · '+w.meaning.split(',')[0],'chip','aria-pressed="'+(w===current)+'"')).join('');
 }
 function conjugation(){
  const rows=table(current);
  return hero('Konjugasi')+'<label class="search full">'+icon('search')+'<input id="verb-find" aria-label="Cari kata kerja" type="search" placeholder="Cari makan, taberu, 食べる…" value="'+esc(needle)+'"></label>'+levelBtns('verb-level',filter,true)+'<div id="verb-hits" class="chips">'+verbHits()+'</div>'+
  '<section class="panel slab"><div class="lab-split"><div><small>'+current.level.toUpperCase()+' · '+groupLabel(verbGroups[current.jp])+'</small><h2 class="verb-title">'+current.jp+' '+iconBtn('audio:'+current.id,'sound','Dengarkan kata')+'</h2><p>'+current.kana+' · '+current.rom+' · '+current.meaning+'</p></div>'+btn('begin:one','Latih kata ini','primary')+'</div><p class="ex-rule">'+explanation(current)+'</p><div class="verb-list">'+rows.map(x=>'<div><div><b>'+x.label+'</b><small>'+x.meaning+'</small></div><div lang="ja">'+ruby(x.jp,x.kana)+(p.rom?'<small>'+x.rom+'</small>':'')+'</div>'+pronounce(x.kana)+'</div>').join('')+'</div><p class="device">Bentuk di atas menunjukkan perubahan tata bahasa. Pemakaiannya bergantung pada makna kata dan konteks.</p></section>';
 }
 function partConfig(){
  const kinds=[...new Set(particles.map(a=>a[0]))];
  const sample=particles.find(x=>x[0]===topic);
  return hero('Latihan partikel')+'<section class="panel slab"><h2>Pilih partikel</h2><p>Latih satu fungsi atau campur semuanya. Soal yang pernah salah muncul lebih dulu.</p><div class="chips particle-filters">'+['all',...kinds].map(k=>btn('topic:'+k,k==='all'?'Campuran':k,'chip','aria-pressed="'+(topic===k)+'"')).join('')+'</div><div class="ex-rule">'+(sample?sample[1]+' · '+sample[6]:'は untuk topik, が untuk subjek, を untuk objek langsung. Bandingkan に untuk lokasi keberadaan dengan で untuk tempat kegiatan.')+'</div>'+btn('begin','Mulai '+Math.min(10,particles.filter(x=>topic==='all'||x[0]===topic).length)+' soal','primary')+'</section>';
 }
 function sceneList(){
  return hero('Percakapan')+'<p class="lab-intro">Pilih respons yang sesuai dengan tujuanmu. Setiap dialog memiliki tiga giliran dan pembahasan.</p><div class="lab-grid scene-grid">'+scenes.map(([name,who,role,ic,lv],i)=>btn('begin:'+i,'<span class="lab-icon">'+icon(ic,20)+'</span><span><b>'+name+'</b><small>'+lv.toUpperCase()+' · '+role+(p.extra?.dialog?.recent?.[i+'-2']?' · Pernah dicoba':'')+'</small></span>','panel lab-tile')).join('')+'</div>';
 }
 function testEntry(placement){
  const lv=mockLevel||level();
  return hero(placement?'Tes penempatan':'Simulasi JLPT')+(placement?'':levelBtns('mock',lv))+'<section class="panel slab"><h2>'+(placement?'Mulai dari level yang sesuai':'Simulasi '+lv.toUpperCase()+' · 15 menit')+'</h2><p>'+(placement?'20 soal dari N5 hingga N1. Setiap level memiliki empat soal yang menguji bacaan kanji, kosakata, tata bahasa, dan pemahaman teks.':'18 soal dalam satu sesi. Ada 3 soal bacaan kanji, 4 kosakata, 5 tata bahasa, 3 pemahaman teks, dan 3 menyimak.')+'</p><p>'+(placement?'Kotoba menyarankan level pertama dengan kurang dari tiga jawaban benar. Kamu tetap bebas memilih level.':'Waktu tetap berjalan ketika kamu berpindah menu. Jika suara Jepang tidak tersedia, gunakan transkrip. Hasilnya ditandai terpisah.')+'</p><p class="device">Latihan ringkas buatan Kotoba. Skor adalah persentase benar dan tidak menentukan kelulusan resmi JLPT. Pembahasan tersedia setelah selesai.</p>'+
   (placement&&p.placement?'<p>Rekomendasi terakhir · '+p.placement.level.toUpperCase()+'</p>':!placement&&p.mocks?.[lv]?'<p>Skor terbaik · '+p.mocks[lv].best+'% dari '+p.mocks[lv].tries+' percobaan</p>':'')+
   btn('begin',waiting?'Menyiapkan soal…':placement?'Mulai tes':'Mulai simulasi','primary',waiting?'disabled':'')+'</section>';
 }
 const speaker=(s)=>'<div class="spoken">'+line(s)+pronounce(s)+'</div>';
 function question(s){
  const q=s.items[s.i],answered=q.pick!=null,testing=s.test,scene=s.key==='dialog',canSelect=!q.listen||q.heard||q.transcript;
  const heading=scene?scenes[s.scene][0]:s.key==='simulasi'?'Simulasi '+s.level.toUpperCase():names[s.key];
  const opt=(text,i)=>btn('answer:'+i,'<span class="letter">'+('ABCD'[i])+'</span>'+jp(text)+(!testing&&answered&&text===q.answer?icon('good',18):''),'answer '+(answered?(testing?text===q.pick?'chosen7':'':text===q.answer?'correct':text===q.pick?'wrong':''):''),(!canSelect||answered&&!testing)?'disabled':'');
  let prompt=testing?jp(q.prompt):scene?speaker(q.prompt):s.key==='partikel'?line(q.prompt):jp(q.prompt);
  if(q.listen)prompt=btn('play',icon('sound')+(q.heard?'Putar lagi':'Putar audio'),'primary')+(q.transcript?'<p>'+jp(q.prompt)+'</p>':btn('transcript','Gunakan transkrip','textbtn'))+(q.error?'<small>Suara Jepang belum tersedia. Kamu bisa memakai transkrip.</small>':'');
  const next=btn('next',s.i===s.items.length-1?'Lihat hasil':'Lanjut','primary',!answered?'disabled':'');
  const transcript=scene?s.items.slice(0,s.i).map(x=>'<div class="chat-log"><small>'+x.title+'</small>'+speaker(x.prompt)+'<div class="own"><small>Kamu · Contoh respons</small>'+speaker(x.answer)+'</div></div>').join(''):'';
  return hero(heading,btn('quit','Akhiri sesi','textbtn'))+'<section class="panel session seven-quiz"><div class="session-top"><span>'+(s.i+1)+' / '+s.items.length+'</span>'+bar(s.i+Number(answered),s.items.length)+'<b id="lab-time">'+(s.until?timeText(remaining(s)):q.level?.toUpperCase()||q.kind)+'</b></div>'+transcript+
   '<div class="lab-task '+(scene?'bubble':'')+'">'+(scene?'<small>'+q.title+' · '+q.who+'</small>':testing?'<small>'+q.kind+'</small>':'')+'<div class="lab-prompt '+(q.prompt.length>25?'passage':'')+'">'+prompt+'</div>'+(scene?'<details><summary>Arti ucapan</summary>'+q.tr+'</details>':'')+'<h2>'+q.task+'</h2>'+(q.hint?'<p>'+q.hint+'</p>':'')+'</div>'+
   (scene||s.key==='partikel'?hint():'')+'<div class="answers '+(scene?'dialogue-options':'')+'">'+q.options.map(opt).join('')+'</div>'+
   (testing?'<div class="session-bottom">'+btn('back','Sebelumnya','subtle',s.i?'':'disabled')+next+'</div>':answered?'<div class="feedback '+(q.ok?'correct':'wrong')+'" role="status"><div><b>'+(q.ok?'Benar!':'Belum tepat.')+'</b> '+(scene?speaker(q.answer)+'<p>'+q.reply+'</p>':q.complete?speaker(q.complete):'<p>'+q.answer+' '+(q.reading||'')+'</p>')+'<p>'+q.tip+'</p></div>'+next+'</div>':'')+'</section>';
 }
 function results(s){
  const total=s.items.length,correct=s.items.filter(q=>q.ok).length,miss=s.items.filter(q=>!q.ok);
  const placement=s.key==='penempatan';
  return hero('Hasil latihan')+'<section class="panel slab"><div class="lab-split"><div><small>'+names[s.key]+(s.expired?' · Waktu habis':'')+'</small><h2 class="verb-title">'+correct+' / '+total+' benar</h2></div>'+shiba+'</div>'+bar(correct,total)+
   (placement?'<p>Rekomendasi belajar · <b>'+s.rec.toUpperCase()+'</b></p><div class="chips">'+tracks.map(t=>'<span class="chip">'+t.toUpperCase()+' · '+s.items.filter(q=>q.level===t&&q.ok).length+'/4</span>').join('')+'</div>':'')+
   (s.test?'<p>Skor latihan '+Math.round(correct*100/total)+'%. '+(s.items.some(q=>q.transcript)?'Soal dengan transkrip dihitung sebagai pemahaman teks.':'')+'</p>'+Object.entries(scores(s.items)).map(([k,x])=>'<div class="lab-split"><span>'+k+'</span><b>'+x.correct+' / '+x.total+'</b></div>').join(''):'')+
   '<div class="result-ctas">'+(placement?btn('use:'+s.rec,'Belajar di '+s.rec.toUpperCase(),'primary'):s.key==='harian'?btn('reset','Perbarui jadwal','primary'):btn('again','Coba lagi','primary'))+(miss.length&&!s.test&&s.key!=='dialog'?btn('retry','Ulangi yang salah'):'')+btn('reset',s.key==='dialog'?'Pilih situasi':'Kembali','subtle')+'</div></section><section class="panel slab"><h2>Pembahasan</h2>'+s.items.map((q,i)=>'<details class="explain7" '+(!q.ok?'open':'')+'><summary><b class="'+(q.ok?'known':'hard')+'">'+(i+1)+'. '+(q.ok?'Benar':q.pick?'Keliru':'Belum dijawab')+'</b> · '+q.task+'</summary>'+speaker(q.complete||q.prompt)+'<p>Jawabanmu · '+(q.pick||'–')+'</p><p>Jawaban tepat · '+q.answer+(q.reply?' · '+q.reply:'')+'</p><p>'+q.tip+'</p></details>').join('')+'</section>';
 }
 function side(k){
  return '<aside class="studio-aside">'+account.overview()+'<section class="panel slab"><h2>'+(k==='ubah'?'Kuis perubahan bentuk':'Latihanmu')+'</h2>'+
   (k==='ubah'?'<p>Ambil kata acak dari level yang dipilih.</p><label class="selectwrap"><select id="verb-form" aria-label="Pilih bentuk">'+[['mix','Campuran'],...forms.slice(1).map(([t],i)=>[String(i+1),t])].map(([i,t])=>'<option value="'+i+'" '+(i===form?'selected':'')+'>'+t+'</option>').join('')+'</select>'+icon('down',16)+'</label>'+btn('begin:random','Mulai kuis','primary'):
   ['harian','ubah','partikel','dialog','penempatan','simulasi'].map(id=>nav(id,'<span>'+courseTypes[id]+'</span><small>'+(stat(id)||'Mulai')+'</small>','statline')).join(''))+'</section></aside>';
 }
 function view(k){
  active=k;
  let s=rounds[k];
  if(s?.until&&!s.done&&remaining(s)<=0)finish(s,true,false);
  const content=s?s.done?results(s):question(s):k==='studio'?hub():k==='harian'?planPage():k==='ubah'?conjugation():k==='partikel'?partConfig():k==='dialog'?sceneList():k==='offline'?offline.view():testEntry(k==='penempatan');
  return '<div class="layout studio"><div class="workspace">'+content+'</div>'+side(s?'':k)+'</div>';
 }
 const remaining=s=>Math.max(0,Math.ceil((s.until-Date.now())/1000));
 setInterval(()=>{
  const s=rounds.simulasi;
  if(!s?.until||s.done)return;
  const n=remaining(s);
  if(!n)finish(s,true,getPage()===s.key);
  else if(getPage()===s.key&&document.getElementById('lab-time'))document.getElementById('lab-time').textContent=timeText(n);
 },1000);
 async function begin(k,arg){
  if(waiting)return;
  let items,lv=mockLevel||level(),test=['penempatan','simulasi'].includes(k);
  if(test){
   waiting=true;render();
   try{
    const course=await import('./course.js');
    items=k==='penempatan'?tracks.flatMap((_,i)=>examSet(i,true,course)):examSet(tracks.indexOf(lv),false,course);
   }catch{toast('Soal belum termuat. Periksa koneksi lalu coba lagi.');return}
   finally{waiting=false;render()}
   if(getPage()!==k)return;
  }else if(k==='ubah')items=verbQuiz(p,arg==='one'?current:null,arg==='one'?'mix':form,filter);
  else if(k==='partikel')items=particleQuiz(p,topic);
  else if(k==='dialog')items=dialogue(+arg);
  else items=dailyRound(p,level());
  if(!items.length){toast('Coba bentuk atau level lain.');return}
  rounds[k]={key:k,items,i:0,arg,scene:+arg,test,level:lv,until:k==='simulasi'?Date.now()+900000:0};draw();
 }
 function saveAnswer(s,q){
  if(q.saved)return;q.saved=true;
  if(q.word)record(q.word,q.ok,'review');
  send({type:'practice7',kind:s.key,id:q.id,ok:!!q.ok,word:!!q.word});
 }
 function finish(s,expired=false,paint=true){
  if(s.done)return;
  s.done=true;s.expired=expired;
  if(getPage()===s.key){window.speechSynthesis?.cancel();if(modal.open)modal.close()}
  if(s.test){
   for(const q of s.items){q.ok=q.pick===q.answer;if(q.pick)saveAnswer(s,q)}
   const score=Math.round(s.items.filter(q=>q.ok).length*100/s.items.length);
   if(s.key==='penempatan')s.rec=placementLevel(s.items);
   send({type:'result7',kind:s.key,score,level:s.rec||s.level});
  }
  if(paint)draw();
 }
 function openVerb(w){
  if(!verbGroups[w.jp])return;
  current=w;filter='all';needle='';delete rounds.ubah;go('ubah');
 }
 function handle(v,key,el){
  const k=getPage(),s=rounds[k],q=s?.items[s.i];
  if(s?.until&&!s.done&&remaining(s)===0)return finish(s,true);
  switch(v){
   case 'level':setPlan(key);render();break;
   case 'mock':mockLevel=key;render();break;
   case 'topic':topic=key;render();break;
   case 'verb-level':filter=key;needle='';current=verbs.find(w=>filter==='all'||w.level===filter);render();break;
   case 'select':current=byId[key];render();break;
   case 'begin':begin(k,key);break;
   case 'answer':
    if(s.test&&q.pick!=null)delete q.pick;
    if(answerRound(s,+key)){if(!s.test)saveAnswer(s,q);render();const fb=document.querySelector('.seven-quiz .feedback');if(fb&&fb.getBoundingClientRect().bottom>innerHeight)fb.scrollIntoView({block:'nearest'})}break;
   case 'next':
    if(q?.pick==null||s.done)return;
    if(s.i===s.items.length-1)return finish(s);
    s.i++;draw();document.querySelector('.bubble')?.scrollIntoView({block:'nearest'});break;
   case 'back':if(s.i>0){s.i--;draw()}break;
   case 'transcript':q.transcript=true;render();break;
   case 'play':speak(q.prompt,el,{rate:.88,start(){q.heard=true;if(getPage()===k&&q===s.items[s.i])render()},error(){q.error=true;if(getPage()===k&&q===s.items[s.i])render()}});break;
   case 'retry':s.items=s.items.filter(x=>!x.ok).map(({pick,ok,saved,...x})=>x);s.i=0;s.done=false;draw();break;
   case 'again':begin(k,s.arg);break;
   case 'quit':dialog('Akhiri sesi?', '<p>Jawaban latihan yang sudah dinilai tetap tersimpan. Tes yang belum selesai tidak diberi skor.</p><div class="result-ctas">'+action('close','Lanjutkan','subtle')+btn('reset','Akhiri sesi','primary')+'</div>');break;
   case 'reset':window.speechSynthesis?.cancel();modal.close();delete rounds[k];draw();break;
   case 'use':setPlan(key);delete rounds[k];go('harian');break;
  }
 }
 document.addEventListener('input',e=>{if(e.target.id==='verb-find'){needle=e.target.value;document.querySelector('#verb-hits').innerHTML=verbHits()}});
 document.addEventListener('change',e=>{if(e.target.id==='verb-form')form=e.target.value});
 return {view,handle,openVerb};
}

