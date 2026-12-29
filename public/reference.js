import {words} from './material.js';
import {kanjiGroups,acceptsTopic,levelOptions} from './kanji-index.js';
import {hiragana,blocks,sounds,romanize} from './readings.js';

const symbols=kanjiGroups.flatMap((g,topic)=>g.items.map(item=>({...item,topic})));
const byWord=new Map(words.map(w=>[w.jp,w]));
const tips={
 'し':'Bunyinya seperti “shi”, dengan gesekan lembut di belakang gigi.',
 'つ':'Mulai dengan bunyi t lalu s, disambung u pendek.',
 'ち':'Bunyinya mendekati “ci” dalam bahasa Indonesia.',
 'ふ':'Hembuskan udara di antara kedua bibir tanpa menggigit bibir bawah.',
 'は':'Baca ha di dalam kata. Sebagai partikel topik, は dibaca wa.',
 'へ':'Baca he di dalam kata. Sebagai partikel arah, へ dibaca e.',
 'を':'Huruf ini lazim ditulis wo dalam tabel, tetapi dibaca o sebagai partikel objek.',
 'ん':'Nasal satu ketukan. Bunyinya bisa mendekati m sebelum b, m, atau p.',
 'ぢ':'Biasanya dibaca ji, sama seperti じ. Ejaannya mengikuti asal kata.',
 'づ':'Biasanya dibaca zu, sama seperti ず. Keduanya ditulis berbeda.',
 'あ':'Seperti a dalam “aku”. Pertahankan satu ketukan.',
 'い':'Seperti i dalam “ikan”.','う':'Seperti u pendek dengan bibir lebih rileks.','え':'Mirip e dalam “meja”.','お':'Mirip o dalam “toko”.'
};
const examples={
 'ふぃ':['フィルム','ふぃるむ','firumu','Film kamera'],
 'を':['本を読む','ほんをよむ','hon o yomu','Membaca buku'],
 'ぢ':['鼻血','はなぢ','hanaji','Mimisan'],'づ':['続く','つづく','tsuzuku','Berlanjut'],
 'ん':['パン','ぱん','pan','Roti'],'ぬ':['犬','いぬ','inu','Anjing'],
 'にゃ':['にゃんこ','にゃんこ','nyanko','Kucing (akrab)'],'にゅ':['牛乳','ぎゅうにゅう','gyūnyū','Susu sapi'],
 'にょ':['にょきにょき','にょきにょき','nyokinyoki','Tumbuh menjulang'],
 'ひゃ':['百','ひゃく','hyaku','Seratus'],'ひゅ':['ヒューマン','ひゅーまん','hyūman','Manusia'],
 'みゃ':['脈','みゃく','myaku','Denyut nadi'],'みゅ':['ミュージック','みゅーじっく','myūjikku','Musik'],
 'みょ':['名字','みょうじ','myōji','Nama keluarga'],'りゃ':['略','りゃく','ryaku','Singkatan'],
 'ぎゃ':['逆','ぎゃく','gyaku','Kebalikan'],'ぎょ':['金魚','きんぎょ','kingyo','Ikan mas koki'],
 'びゃ':['三百','さんびゃく','sanbyaku','Tiga ratus'],'びゅ':['ビュー','びゅー','byū','Pemandangan'],
 'ぴゃ':['六百','ろっぴゃく','roppyaku','Enam ratus'],'ぴゅ':['ピュア','ぴゅあ','pyua','Murni'],
 'ぴょ':['発表','はっぴょう','happyō','Presentasi'],
 'うぃ':['ウィンドウ','うぃんどう','windō','Jendela aplikasi'],'うぇ':['ウェブ','うぇぶ','webu','Web'],
 'うぉ':['ウォーター','うぉーたー','wōtā','Air'],'いぇ':['イェス','いぇす','yesu','Ya'],
 'でぃ':['ディスク','でぃすく','disuku','Cakram'],'てぃ':['ティー','てぃー','tī','Teh'],
 'とぅ':['トゥモロー','とぅもろー','tumorō','Besok (serapan Inggris)'],'どぅ':['ドゥーム','どぅーむ','dūmu','Malapetaka (serapan Inggris)'],
 'しぇ':['シェフ','しぇふ','shefu','Koki'],'ちぇ':['チェック','ちぇっく','chekku','Pemeriksaan'],
 'つぁ':['ピッツァ','ぴっつぁ','pittsa','Piza'],'ゔぁ':['ヴァイオリン','ゔぁいおりん','vaiorin','Biola'],
 'ゔぃ':['ヴィラ','ゔぃら','vira','Vila'],'ゔぇ':['ヴェール','ゔぇーる','vēru','Kerudung'],
 'ゔぉ':['ヴォーカル','ゔぉーかる','vōkaru','Vokal']
};
function sampleKana(h){
 const exact=examples[h];
 const found=words.filter(w=>w.kana.includes(h))
 .filter(w=>[...w.kana.matchAll(new RegExp(h+'(?![ぁぃぅぇぉゃゅょ])','g'))].length>0)
 .sort((a,b)=>(b.kana.startsWith(h)-a.kana.startsWith(h))||a.kana.length-b.kana.length);
 if(exact){
   const [jp,kana,rom,meaning]=exact;
   return [byWord.get(jp)||{jp,kana,rom,meaning},...found.filter(w=>w.jp!==jp)].slice(0,2);
 }
 return found.slice(0,2);
}
function reading(r){return r.replace('.','')}
function latin(r){return romanize(reading(r))}
function normalize(q){return hiragana(q.toLowerCase().normalize('NFKC')).replace(/[āīūēō]/g,c=>({ā:'a',ī:'i',ū:'u',ē:'e',ō:'o'})[c]).replace(/[\s.·'-]/g,'')}
let lookup;
const compounds=new Map();
function prepareLookup(){
 if(lookup)return;
 lookup=symbols.map(k=>{
 const word=byWord.get(k.example);
 const reads=[...k.on,...k.kun];
 return [k.char,k.meaning,...reads,...reads.map(latin),...reads.map(r=>romanize(reading(r),false)),...(word?[word.jp,word.kana,word.rom,word.meaning]:[])].map(normalize);
});
for(const word of words){
 for(const key of [word.jp,word.kana,word.meaning,word.rom,romanize(word.kana,false)]){
   const norm=normalize(key);
   if(norm.length<2)continue;
   if(!compounds.has(norm))compounds.set(norm,new Set());
   for(const ch of word.jp)compounds.get(norm).add(ch);
 }
}
}
function findKanji(q='',topic=-1){
 if(q)prepareLookup();
 const needle=normalize(q);
 return symbols.filter((k,i)=>acceptsTopic(k,topic)&&(!needle||compounds.get(needle)?.has(k.char)||lookup[i].some(v=>v.includes(needle))));
}
function referenceUI({icon,action,iconBtn,jp,esc,modal,dialog,speak,p,save,render,detail}){
 let script=0,block=0,selected=0,search='',topic=-1,number=0;
 const audioToggle=()=>action('ref:audio',icon('sound',19)+`Suara<span class="switch ${p.audio?'on':''}"></span>`,'shuffle','Suara opsional',`role="switch" aria-checked="${p.audio}"`);
 const soundButton=(kana,label='Dengarkan')=>p.audio?iconBtn('play:'+kana,'sound',label,'pronounce'):'';
 const wordPart=w=>`<div class="miniword">${action(w.id?'detail:'+w.id:'play:'+w.kana,`<b>${jp(w.jp)}</b><small>${jp(w.kana)} · ${w.rom}</small><span>${w.meaning}</span>`,'mini-open','',!w.id?'disabled':'')}${soundButton(w.kana,'Dengarkan '+w.jp)}</div>`;
 function currentKana(){
  const a=sounds[selected],samples=sampleKana(a.h);
  return `<div class="kana-body"><div class="kana-hero">
   <div>${jp(a.h,'hira')}${jp(a.k,'kata')}</div>
   <div><b>${a.r}</b>${soundButton(a.h==='を'?'お':a.h,'Dengarkan bunyi '+a.r)}</div>
  </div>
  <div class="kana-details">${tips[a.h]?`<p>${tips[a.h]}</p>`:''}
  ${samples.length?`<h3>Contoh bacaan</h3>${samples.map(wordPart).join('')}`:`<p>${blocks[block].desc}</p>`}</div></div>`;
 }
 function kanaView(){
  const g=blocks[block],headers=block<2?['a','i','u','e','o']:block===2?['ya','yu','yo']:[];
  const matrix=g.cells.map(row=>`<tr>${row.map(a=>!a?'<td class="gap"></td>':`<td>${action('glyph:'+a.i,`<span>${script!==2?jp(a.h,'hira'):''}${script!==1?jp(a.k,'kata'):''}</span><small>${a.r}</small>`,'glyph','',`aria-pressed="${a.i===selected}"`)}</td>`).join('')}</tr>`).join('');
  return `<div class="page-title ref-title"><h1>Hiragana & Katakana</h1>
   <div class="drill-launch">${action('drill:hiragana:'+block,icon('quiz',18)+'Kuis Hiragana','subtle')}${action('drill:katakana:'+block,icon('quiz',18)+'Kuis Katakana','subtle')}</div>${audioToggle()}</div>
   <div class="layout kana-layout"><section class="workspace">
   <div class="modes kana-modes">${['Keduanya','Hiragana','Katakana'].map((n,i)=>action('script:'+i,n,'mode '+(script===i?'active':''),'',`aria-pressed="${script===i}"`)).join('')}</div>
   <div class="panel kana-panel">
   <div class="tabs">${blocks.map((g,i)=>action('block:'+i,g.title,'','',`aria-pressed="${block===i}"`)).join('')}</div>
   <div class="kana-meta"><span>${g.cells.flat().filter(Boolean).length} bunyi</span><span class="color-key">${script!==2?'<b class="hira">あ Hiragana</b>':''}${script!==1?'<b class="kata">ア Katakana</b>':''}</span></div>
   <p class="read-tip">${g.desc} Ketuk huruf untuk melihat contoh.</p>
   <table class="syllables ${block>1?'combo':''}" aria-label="Tabel ${g.title}">${headers.length?`<thead><tr>${headers.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead>`:''}<tbody>${matrix}</tbody></table>
   </div></section>
   <aside class="kana-aside"><section class="panel selected-kana">${currentKana()}</section>
   <section class="panel notes"><h2>Tips membaca</h2>
   <p><b>っ / ッ kecil</b> menyisipkan jeda satu ketukan sebelum konsonan berikutnya. Contohnya ${jp('きって')} (kitte).</p>
   <p><b>ー</b> memperpanjang vokal. Baca ${jp('ノート')} sebagai nōto. Garis di atas ō menandakan bunyi panjang.</p>
   <p>Sebagai partikel, <b>は・へ・を</b> dibaca <b>wa, e, o</b>.</p></section></aside></div>`;
 }
 const displayRead=r=>r.includes('.')?`${r.split('.')[0]}<span class="okuri">${r.split('.')[1]}</span>`:r;
 const readingLines=(reads,audio=false)=>reads.length?reads.map(r=>`<span class="reading-line"><span class="jp" lang="ja">${displayRead(r)}</span><small>${latin(r)}</small>${audio?soundButton(reading(r),'Dengarkan '+reading(r)):''}</span>`).join(''):'<span class="empty-read">—</span>';
 function kanjiView(){
  return `<div class="page-title ref-title"><h1>Tabel kanji</h1>
   <div class="drill-launch">${action('drill:kanji:'+topic,icon('quiz',18)+'Kuis Kanji','subtle')}</div>${audioToggle()}</div>
   <div class="panel kanji-guide"><div><h2>${symbols.length} entri kanji</h2><p>Termasuk varian aksara dan 235 kanji nama di luar lima level. Ketuk untuk melihat detail.</p></div>
    <div class="explain"><b class="kata">On’yomi</b><span>Bacaan asal Tionghoa, sering muncul dalam kata gabungan.</span></div>
    <div class="explain"><b class="hira">Kun’yomi</b><span>Bacaan asli Jepang. Bagian abu-abu ditulis dengan hiragana setelah kanji.</span></div></div>
   <div class="level-tabs vocabulary-levels kanji-levels" role="group" aria-label="Kanji per level">${[[-1,'Semua'],...levelOptions].map(([id,name])=>action('ktab:'+id,name.split(' · ')[0],'','', 'aria-pressed="'+(topic===id)+'"')).join('')}</div>
   <section class="kanji-tools"><label class="search">${icon('search',20)}<input id="ksearch" type="search" aria-label="Cari kanji" placeholder="Cari kanji, cara baca, atau arti" value="${esc(search)}"></label>
   <label class="selectwrap"><select aria-label="Topik kanji" id="topic"><option value="-1">Semua topik</option>${levelOptions.map(([id,name])=>`<option value="${id}" ${id===topic?'selected':''}>${name}</option>`).join('')}${kanjiGroups.map((g,i)=>`<option value="${i}" ${i===topic?'selected':''}>${g.topic}</option>`).join('')}</select>${icon('down',18)}</label></section>
   <section id="kanji-list">${kanjiRows()}</section>`;
 }
 function kanjiRows(){
  const results=findKanji(search,topic),total=results.length;
  if(!total)return `<div class="blank panel"><h2>Kanji tidak ditemukan</h2><p>Coba satu karakter atau kata lain.</p>${action('ref:clear','Tampilkan semua kanji','subtle')}</div>`;
  const lower=number*20;
  const pageNav=`<div class="page-controls">${iconBtnPage(-1,number===0)}<span>${number+1} / ${Math.ceil(total/20)}</span>${iconBtnPage(1,lower+20>=total)}</div>`;
  return `<div class="listintro"><span>${lower+1}–${Math.min(lower+20,total)} dari ${total} kanji</span>${total>20?pageNav:''}</div><div class="panel kanji-list">
    <div class="krow khead"><span>Kanji & arti</span><span>On’yomi</span><span>Kun’yomi</span><span>Contoh kata</span></div>
    ${results.slice(lower,lower+20).map(k=>{
    const w=byWord.get(k.example);
    return `<div class="krow">${action('character:'+k.char,`${jp(k.char)}<b>${k.meaning}</b>`,'kmain')}
    <div class="on-reading"><b>On’yomi</b>${readingLines(k.on)}</div>
    <div class="kun-reading"><b>Kun’yomi</b>${readingLines(k.kun)}</div>${w?wordPart(w):'<small>Kanji pelengkap untuk nama</small>'}</div>`}).join('')}</div>
    <div class="listintro"><small>Bacaan umum pada contoh kosakata. Tanda — berarti tidak ada bacaan umum yang dicantumkan.</small>${total>20?pageNav:''}</div>`;
 }
 function iconBtnPage(delta,disabled){
  return action('kpage:'+delta,icon(delta<0?'left':'right',17),'iconbtn pagerbtn',delta<0?'Halaman sebelumnya':'Halaman berikutnya',disabled?'disabled':'');
 }
 function showKanji(c){
   const k=symbols.find(row=>row.char===c),example=byWord.get(k.example);
   const more=words.filter(w=>w!==example&&w.jp.includes(c)).sort((a,b)=>a.jp.length-b.jp.length).slice(0,3);
   dialog(k.meaning,`<div class="kbig">${jp(c)}</div><div class="kread"><div class="on-reading"><h3>On’yomi</h3>${readingLines(k.on,true)}</div><div class="kun-reading"><h3>Kun’yomi</h3>${readingLines(k.kun,true)}</div></div><h3>${example?'Contoh kata':'Kanji pelengkap untuk nama'}</h3>${[example,...more].filter(Boolean).map(wordPart).join('')}`);
 }
 function updateKanji(){
  number=0;
  document.querySelector('#kanji-list').innerHTML=kanjiRows();
 }
 document.addEventListener('input',e=>{if(e.target.id==='ksearch'){search=e.target.value;updateKanji()}});
 document.addEventListener('change',e=>{if(e.target.id==='topic'){topic=+e.target.value;number=0;render()}});
 function handle(cmd,v,el){
  if(cmd==='ktab'){topic=+v;number=0;search='';render();return}
  if(cmd==='ref'&&v==='audio'){
   p.audio=!p.audio;if(!p.audio)window.speechSynthesis?.cancel();save();render();
  }
  if(cmd==='ref'&&v==='clear'){topic=-1;number=0;search='';render()}
  if(cmd==='script'){script=+v;render()}
  if(cmd==='block'){block=+v;selected=blocks[block].cells[0][0].i;render()}
  if(cmd==='glyph'){
    selected=+v;
    document.querySelectorAll('.glyph').forEach(button=>button.setAttribute('aria-pressed',button===el?'true':'false'));
    document.querySelector('.selected-kana').innerHTML=currentKana();
    if(matchMedia('(max-width:840px)').matches)dialog('Cara baca',currentKana());
  }
  if(cmd==='play'&&p.audio)speak(v,el);
  if(cmd==='character')showKanji(v);
  if(cmd==='kpage'){number+=+v;document.querySelector('#kanji-list').innerHTML=kanjiRows();document.querySelector('.kanji-tools').scrollIntoView({block:'start'})}
 }
 function showGroup(kind,group){
  if(kind==='kanji'){
   topic=group;number=0;search='';
  }else{
   script=kind==='hiragana'?1:2;
   block=Math.max(0,group);
   selected=blocks[block].cells[0][0].i;
  }
 }
 return {handle,kanaView,kanjiView,showGroup};
}
export {referenceUI,normalize,findKanji,symbols,sampleKana};
