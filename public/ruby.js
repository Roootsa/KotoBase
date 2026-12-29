import {words} from './material.js';
import {hiragana,romanize} from './readings.js';
import {verbGroups} from './verb-groups.js';
const hasHan=/[一-龯々]/;
export function ruby(word,kana){
 if(!kana||!hasHan.test(word)||hasHan.test(kana))return word;
 let start=0,end=word.length,last=kana.length;
 while(start<end&&hiragana(word[start])===kana[start])start++;
 while(end>start&&last>start&&hiragana(word[end-1])===kana[last-1]){end--;last--}
 if(start===last)return word;
 return word.slice(0,start)+'<ruby>'+word.slice(start,end)+'<rt>'+kana.slice(start,last)+'</rt></ruby>'+word.slice(end);
}
let data,gloss,byJp,promise;
export async function prepareRuby(){
 if(!promise)promise=Promise.all([import('./furidata.js'),import('./glossary.js')]).then(([a,b])=>{
  data=a.furidata;gloss=b.tokenGloss;byJp=new Map(words.map(w=>[w.jp,w]));
 }).catch(e=>{promise=null;throw e});
 return promise;
}
export function rubyUI({action,icon,dialog,modal,esc,listen,bookmark,pronunciation,toast,p}){
 let enabled=true;
 try{enabled=localStorage.getItem('kotoba.ruby')!=='off'}catch{}
 const sync=()=>{
  document.documentElement.classList.toggle('furigana-off',!enabled);
  document.querySelectorAll('[data-act="furigana"]').forEach(b=>{b.setAttribute('aria-pressed',String(enabled));b.querySelector('.switch').classList.toggle('on',enabled)});
 };
 sync();
 const toggle=()=>{enabled=!enabled;sync();try{localStorage.setItem('kotoba.ruby',enabled?'on':'off')}catch{}};
 const control=()=>action('furigana','Furigana <span class="switch '+(enabled?'on':'')+'"></span>','shuffle rubyswitch','Tampilkan furigana','aria-pressed="'+enabled+'"');
 function paint(el){
  const s=el.dataset.text,tokens=data[s];
  if(!tokens)return;
  const from=+el.dataset.markstart,to=+el.dataset.markend;
  let offset=0;
  el.innerHTML=tokens.map(([text,kana,base],i)=>{
   const pos=offset;offset+=text.length;
   if(!/[ぁ-ゖァ-ヺ一-龯]/.test(text))return esc(text);
   const html=ruby(esc(text),kana);
   const mark=offset>from&&pos<to;
   return action('term:'+i,mark?'<mark>'+html+'</mark>':html,'token','Lihat arti '+esc(text));
  }).join('');
 }
 const annotated=(s,from=-1,to=-1)=>{
  const attr='data-text="'+esc(s)+'" data-markstart="'+from+'" data-markend="'+to+'"';
  return '<span class="jp rubyline" lang="ja" '+attr+'>'+esc(s)+'</span>';
 };
 function hydrate(root=document){
  const nodes=root.querySelectorAll('.rubyline:not([data-loaded])');
  if(!nodes.length)return;
  const run=()=>nodes.forEach(el=>{if(el.isConnected){paint(el);el.dataset.loaded=1}});
  if(data)run();else prepareRuby().then(run).catch(()=>toast('Bacaan belum termuat. Coba lagi saat terhubung.'));
 }
 const hint=()=>'<div class="ruby-tools"><small>Ketuk kata untuk melihat arti</small>'+control()+'</div>';
 function select(el,i){
  const s=el.closest('.rubyline')?.dataset.text;
  const t=data?.[s]?.[i];if(!t)return;
  const [piece,sound,base]=t;
  const reading=({は:'わ',へ:'え',を:'お'})[piece]||sound||piece;
  const w=byJp.get(base||piece)||(!gloss[base]&&byJp.get(piece));
  const label=gloss[piece]||w?.meaning||gloss[base]||'Lihat dalam konteks kalimat.';
  const content='<div class="detail word-popup"><div class="word-title">'+ruby(piece,sound)+(p.audio?action('play:'+reading,icon('sound',18),'iconbtn','Dengarkan kata'):'')+'</div><p>'+reading+' · '+romanize(reading)+'</p><h2>'+label+'</h2>'+
   (w?'<div class="lex-info"><b>'+w.jp+' · '+w.level.toUpperCase()+'</b>'+pronunciation(w,true)+(piece!==w.jp?'<p>'+w.meaning+'</p>':'')+'</div><div class="word-actions">'+bookmark(w)+(verbGroups[w.jp]?action('verb:'+w.id,'Konjugasi','subtle'):'')+action('practice:'+w.id,'Buka kartu','primary')+'</div>':'')+'</div>';
  if(modal.open){
   let el=modal.querySelector('.inline-meaning');
   if(!el){el=document.createElement('div');el.className='inline-meaning';modal.append(el)}
   el.innerHTML=action('hide-gloss',icon('close'),'iconbtn','Tutup arti')+content;el.scrollIntoView({block:'nearest'});
  }else dialog('Kamus dalam kalimat',content);
 }
 return {hydrate,annotated,control,hint,toggle,select};
}

