import {verbGroups} from './verb-groups.js';
import {romanize} from './readings.js';
export const forms=[
 ['Kamus','Bentuk dasar'],['Sopan','Tindakan sekarang atau mendatang'],['Negatif','Tidak melakukan'],['Lampau','Sudah melakukan'],['Bentuk て','Menyambung tindakan atau membuat permintaan'],['Potensial','Bisa melakukan'],['Keinginan','Ingin melakukan'],['Ajakan','Mari melakukan'],['Kausatif','Menyuruh atau membiarkan'],['Pasif','Dikenai tindakan'],['Sopan negatif','Tidak melakukan, ragam sopan'],['Sopan lampau','Sudah melakukan, ragam sopan'],['Negatif lampau','Tidak melakukannya ketika itu'],['Pengandaian','Jika melakukan'],['Perintah','Perintah langsung, gunakan dengan hati-hati'],['Sopan negatif lampau','Tidak melakukannya ketika itu, ragam sopan']
];
const stems={う:'わいえおって',く:'かきけこいて',ぐ:'がぎげごいで',す:'さしせそして',つ:'たちてとって',ぬ:'なにねのんで',ぶ:'ばびべぼんで',む:'まみめもんで',る:'らりれろって'};
export const groupLabel=t=>t==='ichidan'?'II · Ichidan':t==='suru'||t==='kuru'?'III · Tidak beraturan':'I · Godan';
export function table(w){
 const t=verbGroups[w?.jp];
 if(!t)return [];
 function inflect(x){
  let root=x.slice(0,-1),polite,neg,past,te,pot,want,vol,cause,pass,cond,imper;
  if(t==='suru'){
   root=x.slice(0,-2);polite=root+'し';neg=polite+'ない';past=polite+'た';te=polite+'て';pot=root+'できる';want=polite+'たい';vol=polite+'よう';cause=root+'させる';pass=root+'される';cond=root+'すれば';imper=root+'しろ';
  }else if(t==='kuru'){
   const k=x==='来る',ko=k?'来':'こ',ki=k?'来':'き',ku=k?'来':'く';
   polite=ki;neg=ko+'ない';past=ki+'た';te=ki+'て';pot=pass=ko+'られる';want=ki+'たい';vol=ko+'よう';cause=ko+'させる';cond=ku+'れば';imper=ko+'い';
  }else if(t==='ichidan'){
   polite=root;neg=root+'ない';past=root+'た';te=root+'て';pot=pass=root+'られる';want=root+'たい';vol=root+'よう';cause=root+'させる';cond=root+'れば';imper=root+'ろ';
  }else{
   const row=stems[x.at(-1)];
   const a=root+row[0],i=root+row[1],e=root+row[2],o=root+row[3];
   polite=t==='kudasaru'?root+'い':i;neg=t==='aru'?'ない':a+'ない';
   te=root+(t==='iku'?'って':t==='tou'?'うて':row.slice(4));past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た');
   pot=e+'る';want=i+'たい';vol=o+'う';cause=a+'せる';pass=a+'れる';cond=e+'ば';imper=t==='kudasaru'?polite:e;
  }
  return [x,polite+'ます',neg,past,te,pot,want,vol,cause,pass,polite+'ません',polite+'ました',neg.slice(0,-1)+'かった',cond,imper,polite+'ませんでした'];
 }
 const j=inflect(w.jp),k=inflect(w.kana);
 const restricted=['aru','kudasaru'].includes(t)||['できる','出来る','要る','分かる','見える','聞こえる','似合う','わかる','違う','足りる','異なる','似る','いる','掛かる','かかる','過ぎる'].includes(w.jp);
 const limit=[5,6,7,8,9,14];
 return j.flatMap((jp,n)=>{
  if(restricted&&limit.includes(n)&&!(t==='kudasaru'&&n===14&&w.jp!=='おっしゃる'))return [];
  if(n===5&&['気にする','世話をする','目の当たりにする'].includes(w.jp))return [];
  let rom=n===0?w.rom:romanize(k[n]);
  return [{jp,kana:k[n],rom,n,label:forms[n][0],meaning:forms[n][1]}];
 });
}
export function explanation(w){
 const t=verbGroups[w.jp];
 if(t==='suru')return 'Ganti する dengan します, しない, atau した. Untuk kemampuan, する berubah menjadi できる.';
 if(t==='kuru')return '来 berganti bacaan. 来ます dibaca きます, 来ない dibaca こない, dan 来れば dibaca くれば.';
 if(t==='ichidan')return 'Buang る terakhir, lalu tambahkan ます, ない, た, atau て. Potensial dan pasif sama-sama memakai られる. Maknanya mengikuti konteks.';
 if(t==='iku')return 'Pengecualian untuk 行く. Bentuk て dan lampau memakai って dan った.';
 if(t==='tou')return 'Khusus kata ini, う dipertahankan sebelum て dan た.';
 if(t==='kudasaru')return 'Pada ragam hormat ini, る berubah menjadi い sebelum ます.';
 if(t==='aru')return 'Bentuk negatif biasa dari ある adalah ない. Bentuk negatif sopannya ありません.';
 return 'Bunyi akhir '+w.kana.at(-1)+' menjadi '+stems[w.kana.at(-1)][1]+' sebelum ます dan '+stems[w.kana.at(-1)][0]+' sebelum ない. Untuk bentuk て, ganti akhiran dengan '+stems[w.kana.at(-1)].slice(4)+'.';
}
