import {words} from './material.js';
import {hiragana,romanize} from './readings.js';
const synonyms={ノートパソコン:'laptop notebook komputer jinjing',パソコン:'komputer pc',スマホ:'hp ponsel pintar smartphone handphone hape gawai',携帯電話:'hp handphone ponsel telepon genggam hape',携帯:'hp telepon seluler',冷蔵庫:'kulkas lemari es',車:'mobil kendaraan',トイレ:'wc kamar kecil toilet',学校:'sekolah',食べる:'makan memakan menyantap',選ぶ:'pilih memilih',比べる:'banding membandingkan',見る:'lihat melihat menonton',買う:'beli membeli',飲む:'minum meminum',勉強する:'belajar',行く:'pergi',働く:'kerja bekerja',書く:'tulis menulis',話す:'bicara berbicara',読む:'baca membaca',聞く:'dengar mendengar bertanya',帰る:'pulang',こんにちは:'halo hai selamat siang',ありがとう:'terima kasih makasih',鞄:'tas',辞書:'kamus',お金:'uang',水:'air putih',先生:'guru pengajar',大学:'kampus universitas',椅子:'kursi',友達:'teman kawan',部屋:'kamar ruangan',家:'rumah',消しゴム:'penghapus karet penghapus'};
const clean=s=>hiragana(String(s).normalize('NFKC').toLowerCase()).normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[ .’'\-·]/g,'');
// Compact separators allow exact, prefix, and substring lookup without allocating per-keypress arrays.
const indexed=new Map(),rows=[];
let building=false;
function entry(w){
 const prior=indexed.get(w);
 if(prior)return prior;
 const aliases=synonyms[w.jp]||'';
 const variants=[w.jp,w.kana,w.rom];
 if(/[āōūēī]/.test(w.rom)||w.spoken||w.kana.includes('を'))variants.push(romanize(w.kana,false));
 if(w.more)for(const [k] of w.more)variants.push(k,romanize(k),romanize(k,false));
 const meanings=(w.meaning+(w.more?','+w.more.map(x=>x[1]).join(','):'')+(aliases?','+aliases:'')).toLowerCase();
 const id='|'+meanings.replace(/[(),/]/g,'|').replace(/[ .’'·-]/g,'')+'|';
 const ja='|'+clean(variants.join('|'))+'|';
 const parts=' '+meanings.replace(/[^a-z0-9]+/g,' ')+' ';
 const row={w,ja,id,parts,alias:aliases?' '+aliases+' ':''};
 indexed.set(w,row);
 return row;
}
function batch(){
 const stop=Math.min(rows.length+320,words.length);
 for(let i=rows.length;i<stop;i++)rows.push(entry(words[i]));
 if(rows.length<words.length)setTimeout(batch,0);
 else building=false;
}
export function prepare(){
 if(building||rows.length===words.length)return;
 building=true;batch();
}
export function lookup(query,direction='auto',pool=words){
 const q=clean(query.trim()).replaceAll('|','');
 if(!q)return pool;
 const buckets=Array.from({length:7},()=>[]),prefix='|'+q,exact=prefix+'|',part=' '+q+' ';
 const useJP=direction!=='id',useID=direction!=='jp'&&!/[ぁ-ゖ一-龯]/.test(q);
 if(!useJP&&!useID)return [];
 const all=pool===words;
 if(all)while(rows.length<words.length)rows.push(entry(words[rows.length]));
 for(let i=0;i<pool.length;i++){
  const {w,ja,id,parts,alias}=all?rows[i]:entry(pool[i]);
  let n=7;
  if(useJP&&ja.includes(q))n=ja.includes(exact)?0:ja.includes(prefix)?3:5;
  if(n&&useID&&id.includes(q)){
   if(id.startsWith(exact)||alias.includes(part))n=0;
   else if(id.includes(exact))n=1;
   else if(parts.includes(part))n=2;
   else if(n>4&&id.includes(prefix))n=4;
   else if(q.length>2&&n>6)n=6;
  }
  if(n<7)buckets[n].push(w);
 }
 return buckets.flat();
}
