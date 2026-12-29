import {shuffled} from './learning.js';
import {createRound} from './drills.js';
import {fresh} from './progress.js';
import {words} from './material.js';

import {units as originalUnits,extension} from './units.js';
import {makeLessons,upperUnits,tracks,grammarLevel} from './expansion.js';
const units=[...originalUnits,...upperUnits];
const grammar=[
 ['は','Topik kalimat','A は B です','は dibaca wa saat menandai topik. Sebutkan topik dulu, lalu jelaskan siapa atau apa topik itu.','私は学生です。','Watashi wa gakusei desu.','Saya mahasiswa.','これ＿本です。','Ini buku.','は が を で','Yang diminta adalah penanda topik これ.'],
 ['が','Subjek dan keberadaan','A が あります / います','が memperkenalkan subjek, misalnya ketika menyebut sesuatu yang ada. Gunakan います untuk makhluk hidup yang bergerak, あります untuk benda.','猫がいます。','Neko ga imasu.','Ada kucing.','机の上に本＿あります。','Ada buku di atas meja.','が を で の','本 adalah benda yang ada, jadi tandai dengan が.'],
 ['を','Objek tindakan','Benda を kata kerja','Partikel を dibaca o. Letakkan setelah benda yang kamu baca, makan, pilih, atau gunakan.','水を飲みます。','Mizu o nomimasu.','Saya minum air.','本＿読みます。','Saya membaca buku.','を に で の','本 adalah objek dari 読みます.'],
 ['に','Tujuan dan waktu','Tempat に 行きます','に bisa menandai tujuan atau waktu tertentu. Misalnya 七時に berarti pukul tujuh.','学校に行きます。','Gakkō ni ikimasu.','Saya pergi ke sekolah.','七時＿起きます。','Saya bangun pukul tujuh.','に を で の','に menandai waktu spesifik 七時.'],
 ['で','Tempat kegiatan dan alat','Tempat で kegiatan','Gunakan で untuk lokasi terjadinya tindakan atau alat yang dipakai. に menunjukkan tempat keberadaan atau tujuan.','図書館で勉強します。','Toshokan de benkyō shimasu.','Saya belajar di perpustakaan.','ペン＿書きます。','Saya menulis dengan pena.','で を が の','Pena adalah alat yang dipakai untuk menulis.'],
 ['の','Kepemilikan','Pemilik の benda','Letakkan pemilik di depan の dan benda yang dimiliki sesudahnya.','私の携帯電話です。','Watashi no keitai denwa desu.','Ini ponsel saya.','先生＿かばんです。','Ini tas guru.','の で に を','Guru adalah pemilik tas.'],
 ['と','Bersama dan daftar','A と B','と menghubungkan dua kata benda atau menandai teman melakukan sesuatu.','友達と話します。','Tomodachi to hanashimasu.','Saya berbicara dengan teman.','パン＿卵を買います。','Saya membeli roti dan telur.','と に で から','と menghubungkan roti dan telur.'],
 ['も','Juga','A も B です','Gunakan も sebagai pengganti は untuk menambahkan hal serupa.','私も学生です。','Watashi mo gakusei desu.','Saya juga mahasiswa.','これ＿安いです。','Ini juga murah.','も を に で','Kata “juga” ditunjukkan oleh も.'],
 ['か','Pertanyaan sopan','Kalimat sopan + か','Tambahkan か setelah です atau ます untuk mengajukan pertanyaan.','日本語が分かりますか。','Nihongo ga wakarimasu ka.','Apakah kamu mengerti bahasa Jepang?','これは何です＿。','Ini apa?','か を が で','か diletakkan di akhir pertanyaan sopan.'],
 ['ます','Kata kerja sopan','ます / ません / ました','ます untuk kebiasaan atau masa depan, ません untuk bentuk negatif, ました untuk masa lampau, dan ませんでした untuk negatif lampau.','昨日、本を読みました。','Kinō, hon o yomimashita.','Kemarin saya membaca buku.','昨日、パンを食べ＿。','Kemarin saya makan roti.','ました ます ません ませんでした','昨日 berarti kemarin. Gunakan bentuk lampau positif.'],
 ['たい','Keinginan','Akar bentuk ます + たいです','Lepaskan ます, lalu tambahkan たいです. Contohnya 行きます menjadi 行きたいです.','日本に行きたいです。','Nihon ni ikitai desu.','Saya ingin pergi ke Jepang.','水を飲み＿。','Saya ingin minum air.','たいです ました ません ます','飲みたいです menyatakan keinginan minum.'],
 ['より','Perbandingan','A は B より sifat です','A memiliki sifat yang lebih kuat daripada B. Letakkan pembanding tepat sebelum より.','スマホはパソコンより軽いです。','Sumaho wa pasokon yori karui desu.','Ponsel pintar lebih ringan daripada komputer.','バスはタクシー＿安いです。','Bus lebih murah daripada taksi.','より を の が','タクシー adalah pembanding.'],
 ['どちら','Dua pilihan','A と B と どちらが…','Gunakan どちら untuk bertanya mana di antara dua pilihan. Jawab dengan A のほうが… untuk menyatakan preferensi.','ノートパソコンとスマホとどちらが好きですか。','Nōto pasokon to sumaho to dochira ga suki desu ka.','Kamu lebih suka laptop atau ponsel pintar?','お茶と水と＿が好きですか。','Mana yang lebih kamu suka, teh atau air?','どちら いつ どこ だれ','どちら menanyakan satu dari dua pilihan.'],
 ['にする','Menentukan pilihan','Benda にします','Gunakan にします saat mengambil keputusan, misalnya memilih barang atau memesan makanan.','ノートパソコンにします。','Nōto pasokon ni shimasu.','Saya pilih laptop.','コーヒー＿します。','Saya pilih kopi.','に が の へ','にします menyatakan pilihan yang sudah diputuskan.'],
 ['から','Rentang waktu','A から B まで','から menandai awal dan まで menandai akhir waktu atau perjalanan.','九時から五時まで働きます。','Kuji kara goji made hatarakimasu.','Saya bekerja dari pukul sembilan sampai pukul lima.','月曜日から金曜日＿です。','Dari Senin sampai Jumat.','まで から より と','Jumat adalah titik akhir.'],
 ['て','Permintaan sopan','Bentuk て + ください','Tambahkan ください pada kata kerja bentuk て. Contohnya 見る menjadi 見て, dan 書く menjadi 書いて.','ここに名前を書いてください。','Koko ni namae o kaite kudasai.','Tolong tulis nama di sini.','ちょっと待って＿。','Tolong tunggu sebentar.','ください でした ます たいです','待って adalah bentuk て dari 待つ.']
];
const chapters=[
 ['Hiragana','Baca huruf dasar dan kenali bunyinya.','あ','Mulai dengan lima vokal. Baca あ・い・う・え・お sebagai a, i, u, e, o. Coba baca ねこ (neko), artinya kucing.','kana'],
 ['Katakana','Kenali huruf untuk menulis kata serapan.','ア','Perhatikan arah guratan シ (shi) dan ツ (tsu). Dalam ノート (nōto), tanda ー membuat vokal lebih panjang.','kana'],
 ['Angka & waktu','Baca bilangan, jam, dan nama hari.','時','時 menunjukkan jam. 一時 dibaca ichiji, 四時 dibaca yoji, 七時 dibaca shichiji. 月曜日 (getsuyōbi) berarti Senin.','time'],
 ['Benda sehari-hari','Kenali benda di rumah, kelas, dan meja kerja.','本','本 (hon) berarti buku dan 机 (tsukue) berarti meja. Ucapkan これは本です (kore wa hon desu) untuk mengatakan “Ini buku”.','school'],
 ['Partikel dasar','Tentukan topik, objek, tempat, dan waktu.','は','Dalam 私は家で本を読みます, は menandai topik, で menandai lokasi dan を menandai objek. Artinya “Saya membaca buku di rumah”.','grammar'],
 ['Kata kerja & pilihan','Ubah bentuk kata kerja dan bandingkan benda.','選','選ぶ (erabu) berarti memilih. Untuk menyatakan keputusan, gunakan にします. Misalnya スマホにします berarti “Saya pilih ponsel pintar”.','verb'],
 ['Percakapan harian','Pilih respons dan ungkapan yang sesuai.','話','Saat pulang, ucapkan ただいま (tadaima). Orang di rumah menjawab おかえりなさい (okaerinasai). Saat berangkat, gunakan 行ってきます (itte kimasu).','phrase'],
 ['Uji kemampuan N5','Kerjakan 20 soal campuran dari tujuh bab.','合','Kerjakan tanpa membuka tabel. Tinjau setiap jawaban salah dan perhatikan perbedaan antara tempat kegiatan で dan tujuan に. Latihan ringkas ini tidak menghasilkan skor resmi JLPT.','test']
];
const dialogues=[
 ['Salam saat tiba di rumah','ただいま','いただきます','おはようございます','おやすみなさい','Tadaima diucapkan oleh orang yang baru pulang.'],
 ['Balasan untuk ただいま','おかえりなさい','さようなら','こんにちは','行ってきます','Okaerinasai berarti selamat datang kembali.'],
 ['Sebelum mulai makan','いただきます','ごちそうさまでした','おかえりなさい','はじめまして','Itadakimasu diucapkan sebelum makan.'],
 ['Setelah selesai makan','ごちそうさまでした','いただきます','行ってきます','こんにちは','Gochisōsama deshita mengungkapkan terima kasih atas hidangan.'],
 ['Salam di pagi hari','おはようございます','こんばんは','さようなら','おやすみなさい','Ohayō gozaimasu adalah salam pagi sopan.'],
 ['Meminta teman mengulang ucapan','もう一度お願いします','おかえりなさい','いただきます','こんばんは','Mō ichido berarti sekali lagi.'],
 ['Menanyakan harga barang','いくらですか','どこですか','いつですか','だれですか','Ikura menanyakan harga.'],
 ['Menanyakan letak stasiun','駅はどこですか','何時ですか','いくらですか','お元気ですか','Eki wa doko desu ka berarti “Stasiun di mana?”'],
 ['Menanyakan jam sekarang','今、何時ですか','これは何ですか','どなたですか','どちらですか','Ima, nanji desu ka berarti “Sekarang jam berapa?”'],
 ['Berpamitan saat berangkat dari rumah','行ってきます','ただいま','おかえりなさい','おめでとうございます','Itte kimasu diucapkan saat akan pergi dan akan kembali.']
];
function question(prompt,sub,options,tip){
 return {prompt,sub,options:shuffled(options),answer:options[0],tip};
}
function drillGrammar(index){
 const g=grammar[index];
 return question(g[7],g[8],g[9].split(' '),g[10]+' '+g[7].replace('＿',g[9].split(' ')[0]));
}
function exam(i){
 if(i>=8)return extendedExam(i);
 if(i<2)return createRound(fresh(),i?'katakana':'hiragana',{topic:0,direction:'mix'}).items.map(q=>{
  const field=q.reverse?'char':'rom';
  return question(q.reverse?q.item.rom:q.item.char,q.reverse?'Pilih hurufnya.':'Pilih cara bacanya.',[q.item,...q.options.filter(o=>o!==q.item)].map(o=>o[field]),q.item.char+' dibaca '+q.item.rom+'.');
 });
 if(i===2||i===3||i===5){
  const pool=shuffled(words.filter(w=>!w.unit&&(i===2?['time','number']:i===3?['tech','school','home']:['verb']).includes(w.cat)));
  const qs=pool.slice(0,i===5?4:10).map((w,j)=>{
   const choices=[w,...shuffled(pool.filter(x=>x!==w)).slice(0,3)];
   return question(j%2?w.meaning:w.jp,j%2?'Pilih kata dalam bahasa Jepang.':'Apa artinya?',choices.map(o=>j%2?o.jp:o.meaning),`${w.jp} (${w.rom}) · ${w.meaning}`);
  });
  return i===5?shuffled([...qs,...[9,10,11,12,13,15].map(drillGrammar)]):qs;
 }
 if(i===4)return shuffled([0,1,2,3,4,5,6,7,8,14].map(drillGrammar));
 if(i===6)return shuffled(dialogues.map(([prompt,a,b,c,d,tip])=>question(prompt,'Pilih ungkapan yang tepat.',[a,b,c,d],tip)));
 const tests=Array.from({length:7},(_,x)=>exam(x));
 return shuffled(tests.flatMap((t,j)=>t.slice(0,j===0?2:3)));
}
export {grammar,chapters,drillGrammar,exam};
grammar.push(...extension,...makeLessons());
for(const u of units){
 chapters[u.part]=[u.title,u.desc,u.glyph,u.content,u.unit,u];
}
for(const [part,code] of [[15,'N4'],[23,'N3'],[31,'N2'],[39,'N1']]){
 chapters[part]=['Uji kemampuan '+code,'Gabungkan kosakata, tata bahasa, dan bacaan.','合','Kerjakan 20 soal dari tujuh bab '+code+'. Perhatikan perbedaan antara cara baca, makna, dan penggunaan setiap kata. Target latihan Kotoba adalah 80%.','test'];
}
export {tracks};
export const pathOf=i=>tracks[Math.floor(i/8)];
export const lessonTrack=grammarLevel;
export const lessonIndices=i=>grammar.map((_,j)=>j).filter(j=>lessonTrack(j)===i);
function extendedExam(part){
 const each=units.filter(u=>pathOf(u.part)===pathOf(part));
 const final=part%8===7;
 const active=final?shuffled(each):each.filter(u=>u.part===part);
 const qs=[];
 const seen=new Set();
 for(let j=0;j<(final?10:6);j++){
  const u=active[j%active.length];
  const field=['meaning','jp','kana'][j%3];
  const pool=shuffled(words.filter(w=>w.unit===u.unit));
  const w=pool.find(w=>!seen.has(w.jp)&&(field!=='kana'||w.jp!==w.kana));
  seen.add(w.jp);
  const choices=[w[field]];
  for(const x of pool)if(x!==w&&!choices.includes(x[field])&&x.kana!==w.kana&&x.meaning!==w.meaning){
   choices.push(x[field]);if(choices.length===4)break;
  }
  qs.push(question(field==='jp'?w.meaning:w.jp,field==='meaning'?'Apa arti kata ini?':field==='kana'?'Pilih cara bacanya.':'Pilih kata yang sesuai.',choices,w.jp+' · '+w.kana+' ('+w.rom+') · '+w.meaning));
 }
 for(const u of active){
  for(const i of (final?[shuffled(u.indices)[0]]:u.indices))qs.push({...drillGrammar(i),lesson:i});
 }
 const readings=active.slice(0,final?3:1).map(u=>question(u.passage,u.question,u.choices,u.reason));
 return [...shuffled(qs),...readings];
}
