import {moreGroups,moreWords} from './extra.js';
export const groups = [
  {id:"all", name:"Semua kategori", icon:"grid"},
  {id:"tech", name:"Elektronik", icon:"laptop"},
  {id:"home", name:"Benda di rumah", icon:"house"},
  {id:"school", name:"Alat sekolah", icon:"pencil"},
  {id:"phrase", name:"Ungkapan", icon:"chat"}
];

groups.push(...moreGroups);
const data = {
tech: `laptop|ノートパソコン|のーとぱそこん|nōto pasokon|Laptop|ノートパソコンを使います。|Saya memakai laptop.
phone|携帯電話|けいたいでんわ|keitai denwa|Ponsel|携帯電話はどこですか。|Di mana ponselnya?
smart|スマホ|すまほ|sumaho|Ponsel pintar|スマホで写真を撮ります。|Saya memotret dengan ponsel pintar.
pc|パソコン|ぱそこん|pasokon|Komputer pribadi|パソコンで勉強します。|Saya belajar menggunakan komputer.
tv|テレビ|てれび|terebi|Televisi|毎晩テレビを見ます。|Saya menonton televisi setiap malam.
camera|カメラ|かめら|kamera|Kamera|これは新しいカメラです。|Ini kamera baru.
tab|タブレット|たぶれっと|taburetto|Tablet|タブレットで本を読みます。|Saya membaca buku di tablet.
charger|充電器|じゅうでんき|jūdenki|Pengisi daya|充電器を貸してください。|Tolong pinjamkan pengisi daya.
ear|イヤホン|いやほん|iyahon|Earphone|イヤホンで音楽を聞きます。|Saya mendengarkan musik dengan earphone.
keyboard|キーボード|きーぼーど|kībōdo|Papan ketik|このキーボードは軽いです。|Papan ketik ini ringan.
mouse|マウス|まうす|mausu|Tetikus (mouse)|マウスを買いました。|Saya membeli tetikus.
remote|リモコン|りもこん|rimokon|Remot|リモコンを取ってください。|Tolong ambilkan remot.
battery|電池|でんち|denchi|Baterai|電池を交換します。|Saya mengganti baterai.
printer|プリンター|ぷりんたー|purintā|Pencetak (printer)|プリンターに紙を入れます。|Saya memasukkan kertas ke printer.
speaker|スピーカー|すぴーかー|supīkā|Pengeras suara|このスピーカーは小さいです。|Pengeras suara ini kecil.`,
home: `table|テーブル|てーぶる|tēburu|Meja|テーブルの上に本があります。|Ada buku di atas meja.
chair|椅子|いす|isu|Kursi|椅子に座ります。|Saya duduk di kursi.
clock|時計|とけい|tokei|Jam|時計を見ます。|Saya melihat jam.
mirror|鏡|かがみ|kagami|Cermin|鏡を見ます。|Saya bercermin.
bed|ベッド|べっど|beddo|Tempat tidur|ベッドで寝ます。|Saya tidur di tempat tidur.
fridge|冷蔵庫|れいぞうこ|reizōko|Kulkas|冷蔵庫に水があります。|Ada air di dalam kulkas.
washer|洗濯機|せんたくき|sentakuki|Mesin cuci|洗濯機を使います。|Saya memakai mesin cuci.
ac|エアコン|えあこん|eakon|Pendingin ruangan|エアコンをつけます。|Saya menyalakan AC.
door|ドア|どあ|doa|Pintu|ドアを閉めてください。|Tolong tutup pintunya.
window|窓|まど|mado|Jendela|窓を開けます。|Saya membuka jendela.
key|鍵|かぎ|kagi|Kunci|鍵が見つかりません。|Saya tidak bisa menemukan kunci.
plate|お皿|おさら|osara|Piring|お皿を洗います。|Saya mencuci piring.
cup|コップ|こっぷ|koppu|Gelas|コップに水を入れます。|Saya menuangkan air ke dalam gelas.
spoon|スプーン|すぷーん|supūn|Sendok|スプーンで食べます。|Saya makan dengan sendok.
chop|箸|はし|hashi|Sumpit|箸を使います。|Saya menggunakan sumpit.`,
school: `book|本|ほん|hon|Buku|本を読みます。|Saya membaca buku.
pencil|鉛筆|えんぴつ|enpitsu|Pensil|鉛筆で書きます。|Saya menulis dengan pensil.
pen|ペン|ぺん|pen|Pena|このペンは青いです。|Pena ini biru.
note|ノート|のーと|nōto|Buku catatan|ノートに名前を書きます。|Saya menulis nama di buku catatan.
eraser|消しゴム|けしごむ|keshigomu|Penghapus|消しゴムを貸してください。|Tolong pinjamkan penghapus.
ruler|定規|じょうぎ|jōgi|Penggaris|定規で線を引きます。|Saya menarik garis dengan penggaris.
bag|かばん|かばん|kaban|Tas|かばんに本を入れます。|Saya memasukkan buku ke dalam tas.
paper|紙|かみ|kami|Kertas|紙を一枚ください。|Tolong beri saya selembar kertas.
case|筆箱|ふでばこ|fudebako|Kotak pensil|筆箱を開けます。|Saya membuka kotak pensil.
dictionary|辞書|じしょ|jisho|Kamus|辞書で調べます。|Saya mencarinya di kamus.
textbook|教科書|きょうかしょ|kyōkasho|Buku pelajaran|教科書を開いてください。|Silakan buka buku pelajaran.
scissors|はさみ|はさみ|hasami|Gunting|はさみで紙を切ります。|Saya memotong kertas dengan gunting.
glue|のり|のり|nori|Lem|のりで紙を貼ります。|Saya menempelkan kertas dengan lem.
desk|机|つくえ|tsukue|Meja belajar|机の上にペンがあります。|Ada pena di atas meja belajar.
board|黒板|こくばん|kokuban|Papan tulis hitam|先生が黒板に書きます。|Guru menulis di papan tulis.`,
phrase: `compare|比べます|くらべます|kurabemasu|Membandingkan|二つのカメラを比べます。|Saya membandingkan dua kamera.
compared|比べました|くらべました|kurabemashita|Sudah membandingkan|パソコンと携帯を比べました。|Saya sudah membandingkan komputer dan ponsel.
choose|選びます|えらびます|erabimasu|Memilih|このペンを選びます。|Saya memilih pena ini.
can|選べます|えらべます|erabemasu|Bisa memilih|二つから選べます。|Saya bisa memilih dari dua pilihan.
ifcan|選べるなら|えらべるなら|eraberu nara|Kalau bisa memilih|選べるなら、これにします。|Kalau bisa memilih, saya pilih yang ini.
which|どちらですか|どちらですか|dochira desu ka|Yang mana dari keduanya?|あなたの本はどちらですか。|Yang mana buku milikmu di antara keduanya?
this|これにします|これにします|kore ni shimasu|Saya pilih yang ini|じゃあ、これにします。|Kalau begitu, saya pilih yang ini.
like|好きです|すきです|suki desu|Suka|日本語が好きです。|Saya suka bahasa Jepang.
want|欲しいです|ほしいです|hoshii desu|Ingin punya|新しいかばんが欲しいです。|Saya ingin punya tas baru.
howmuch|いくらですか|いくらですか|ikura desu ka|Berapa harganya?|この本はいくらですか。|Berapa harga buku ini?
give|ください|ください|kudasai|Tolong beri saya|これをください。|Tolong beri saya yang ini.
where|どこですか|どこですか|doko desu ka|Di mana?|トイレはどこですか。|Di mana toilet?
sorry|すみません|すみません|sumimasen|Permisi atau maaf|すみません、駅はどこですか。|Permisi, di mana stasiunnya?
thanks|ありがとうございます|ありがとうございます|arigatō gozaimasu|Terima kasih|どうもありがとうございます。|Terima kasih banyak.
borrow|貸してください|かしてください|kashite kudasai|Tolong pinjamkan|ペンを貸してください。|Tolong pinjamkan pena.`
};
export const words = Object.entries(data).flatMap(([cat,rows])=>rows.split('\n').map(row=>{
  const [id,jp,kana,rom,meaning,ex,translation]=row.split('|');
  return {id,cat,jp,kana,rom,meaning,ex,translation};
}));
words.push(...moreWords);
export const byId=Object.fromEntries(words.map(w=>[w.id,w]));
const extra={
  'と':'to','を':'o','が':'ga','は':'wa','に':'ni','で':'de','か':'ka','から':'kara','なら':'nara',
  '携帯':'keitai','のほうが':'no hō ga','より':'yori','軽いです':'karui desu','大きいです':'ōkii desu','小さいです':'chiisai desu',
  'どちら':'dochira','どちらか':'dochira ka','どちらを':'dochira o','どちらが':'dochira ga',
  'この':'kono','これ':'kore','いちばん':'ichiban','開けます':'akemasu','閉めてください':'shimete kudasai','座ります':'suwarimasu','使います':'tsukaimasu','あります':'arimasu','中に':'naka ni','の上に':'no ue ni','見ます':'mimasu','買います':'kaimasu','書きます':'kakimasu','読みます':'yomimasu','切ります':'kirimasu','新しい':'atarashii','安いです':'yasui desu','便利です':'benri desu','じゃあ':'jā','にします':'ni shimasu','写真を':'shashin o','撮ります':'torimasu', '洗います':'araimasu','高いです':'takai desu', '長いです':'nagai desu'
};
const romaji = {...extra,...Object.fromEntries(words.map(w=>[w.jp,w.rom]))};
// A focus word links every sentence to a review card. The last field allows equivalent token orders.
const rows = `compared|Saya sudah membandingkan laptop dan ponsel.|ノートパソコン と 携帯 を 比べました|Gunakan A と B を di depan kata kerja. 携帯 adalah bentuk singkat dari 携帯電話.|21034
can|Saya bisa memilih antara laptop dan ponsel.|ノートパソコン と 携帯電話 のどちらか を 選べます|A と B のどちらか berarti salah satu dari A dan B. Bentuk kemampuan dari 選びます adalah 選べます.|210345
ifcan|Kalau bisa memilih, saya pilih laptop.|選べるなら ノートパソコン にします|Mulai dengan syarat 選べるなら. Untuk menyatakan keputusan, gunakan benda + にします.
phone|Ponsel lebih ringan daripada laptop.|携帯電話 は ノートパソコン より 軽いです|Dalam pola A は B より, A adalah benda yang lebih ringan.
laptop|Laptop dan ponsel, mana yang lebih mahal?|ノートパソコン と 携帯電話 と どちらが 高いです か|Sebutkan kedua benda dengan と, lalu tanyakan どちらが + sifat + か.|2103456
choose|Antara laptop dan ponsel, mana yang kamu pilih?|ノートパソコン と 携帯電話 と どちらを 選びます か|Tambahkan と setelah masing-masing pilihan. Gunakan どちらを sebelum kata kerja memilih.|2103456
smart|Saya memotret dengan ponsel pintar.|スマホ で 写真を 撮ります|Partikel で menunjukkan alat yang digunakan.
tab|Tablet lebih besar daripada ponsel pintar.|タブレット は スマホ より 大きいです|Letakkan benda yang lebih besar sebelum は dan pembanding sebelum より.
camera|Saya membeli kamera baru.|新しい カメラ を 買います|Letakkan 新しい di depan nama benda. Gunakan を untuk objek yang dibeli.
compare|Saya membandingkan komputer dan tablet.|パソコン と タブレット を 比べます|Pakai と untuk menghubungkan dua benda, lalu を dan kata kerja.|21034
chair|Saya duduk di kursi.|椅子 に 座ります|Tempat duduk diikuti partikel に.
window|Saya membuka jendela.|窓 を 開けます|Letakkan を sesudah benda yang dibuka.
table|Ada buku di atas meja.|テーブル の上に 本 が あります|Mulai dengan lokasinya. の上に berarti di atas.|23014
door|Tolong tutup pintunya.|ドア を 閉めてください|Gunakan を untuk objek dan akhiri dengan bentuk permintaan sopan.
clock|Saya melihat jam.|時計 を 見ます|Dalam bahasa Jepang, kata kerja biasanya di akhir.
plate|Saya mencuci piring.|お皿 を 洗います|Gunakan を setelah benda yang dicuci.
spoon|Saya menggunakan sendok.|スプーン を 使います|Pola benda + を + 使います berarti memakai suatu benda.
pencil|Saya menulis dengan pensil.|鉛筆 で 書きます|Gunakan で sesudah alat untuk menulis.
book|Saya membaca buku.|本 を 読みます|Sebutkan buku dulu, lalu partikel objek dan kata kerja.
pen|Saya memilih pena ini.|この ペン を 選びます|この harus tepat sebelum kata benda. Pilih benda + を + 選びます.
scissors|Saya memotong kertas dengan gunting.|はさみ で 紙 を 切ります|Tandai alat dengan で dan benda yang dipotong dengan を.|23014
ruler|Penggaris lebih panjang daripada pensil.|定規 は 鉛筆 より 長いです|Pembanding diikuti より. Kata sifat diletakkan di akhir.
note|Buku catatan lebih murah daripada kamus.|ノート は 辞書 より 安いです|Benda yang lebih murah disebutkan terlebih dahulu.
eraser|Tolong pinjamkan penghapus.|消しゴム を 貸してください|Tandai barang yang ingin dipinjam dengan を.
like|Saya lebih suka laptop daripada tablet.|タブレット より ノートパソコン のほうが 好きです|Dalam pola A より B のほうが, B lebih disukai.|23014
want|Saya ingin punya tas baru.|新しい かばん が 欲しいです|Sifat baru mendahului kata benda. Sebelum 欲しいです gunakan が.
howmuch|Berapa harga buku ini?|この 本 は いくらですか|Gunakan この sebelum benda dan は untuk menandai topik.
this|Kalau begitu, saya pilih yang ini.|じゃあ これ にします|Mulai dengan じゃあ lalu gunakan これ untuk benda yang dekat.
where|Di mana kuncinya?|鍵 は どこですか|Letakkan topik sebelum は dan kata tanya di akhir.
give|Tolong beri saya yang ini.|これ を ください|Gunakan これ untuk yang ini, lalu を dan ungkapan permintaan.`;
romaji['のどちらか']='no dochira ka';
export const sentences=rows.split('\n').map((line,i)=>{
 const [focus,prompt,order,tip,alt]=line.split('|');
 const tokens = order.split(' ').map(jp=>({jp,rom:romaji[jp]}));
 const valid=[tokens.map(t=>t.jp).join('')];
 if(alt) valid.push([...alt].map(n=>tokens[+n].jp).join(''));
 const categories=[...new Set([byId[focus].cat,...words.filter(w=>tokens.some(t=>t.jp===w.jp)).map(w=>w.cat)])];
 return {id:i, focus, prompt, tokens, tip, valid, categories};
});

const patterns=[
 ['online','設定 通知 画像 メッセージ 画質','Saya memeriksa %.','% を 確認します','o|kakunin shimasu','Letakkan hal yang diperiksa sebelum partikel を.'],
 ['kitchen','鍋 まな板 包丁 炊飯器 やかん','Ada % di dapur.','台所 に % が あります','daidokoro|ni|ga|arimasu','Mulai dengan tempat + に, lalu benda + が あります.','23014'],
 ['study','日本語 英語 数学 歴史 文法','Saya belajar %.','% を 勉強します','o|benkyō shimasu','Letakkan mata pelajaran sebelum を 勉強します.'],
 ['food','寿司 ラーメン おにぎり パン ケーキ','Saya makan %.','% を 食べます','o|tabemasu','Benda yang dimakan ditandai dengan を.'],
 ['produce','りんご 野菜 バナナ 塩 砂糖','Saya membeli %.','% を 買います','o|kaimasu','Letakkan bahan yang dibeli sebelum を.'],
 ['drinks','水 お茶 コーヒー 牛乳 ジュース','Saya ingin minum %.','% を 飲みたいです','o|nomitai desu','Bentuk たいです menunjukkan keinginan untuk melakukan sesuatu.'],
 ['people','家族 母 友達 祖父 親友','Ini foto %.','これ は % の 写真 です','kore|wa|no|shashin|desu','Sebutkan orangnya sebelum の 写真.'],
 ['jobs','先生 料理人 医者 看護師 運転手','Orang itu seorang %.','あの人 は % です','ano hito|wa|desu','Perkenalkan orang dengan は, lalu sebutkan profesinya.'],
 ['body','頭 喉 お腹 腰 膝','% saya sakit.','% が 痛いです','ga|itai desu','Gunakan が setelah bagian tubuh yang terasa sakit.'],
 ['city','学校 図書館 銀行 公園 郵便局','Saya pergi ke %.','% に 行きます','ni|ikimasu','Tempat tujuan diikuti に sebelum 行きます.'],
 ['travel','バス 電車 自転車 船 飛行機','Saya naik %.','% に 乗ります','ni|norimasu','Untuk menaiki kendaraan, gunakan に 乗ります.'],
 ['nature','海 山 川 星 月','Saya bisa melihat %.','% が 見えます','ga|miemasu','Gunakan が untuk menandai benda yang terlihat.'],
 ['animals','犬 猫 うさぎ 馬 象','Saya menggambar %.','% の 絵 を 描きます','no|e|o|kakimasu','Susun nama hewan + の 絵, lalu を dan kata kerja.'],
 ['clothes','帽子 靴 セーター 財布 傘','Saya sudah membeli %.','% を 買いました','o|kaimashita','買いました berarti sudah membeli.'],
 ['fun','読書 釣り 水泳 旅行 料理','Hobi saya %.','趣味 は % です','shumi|wa|desu','Mulai dengan 趣味 dan partikel topik は.'],
 ['time','毎日 毎朝 毎晩 毎週 毎月','% saya belajar bahasa Jepang.','% 日本語 を 勉強します','Nihongo|o|benkyō shimasu','Gunakan kata waktu di awal, lalu objek + を.','1203'],
 ['number','一つ 二つ 三つ 四つ 五つ','Tolong beri saya % apel.','りんご を % ください','ringo|o|kudasai','Kata bilangan dapat diletakkan setelah りんご を.'],
 ['verb','食べる 飲む 読む 書く 走る','Saya suka %.','% こと が 好きです','koto|ga|suki desu','Bentuk kamus kata kerja + こと menyatakan sebuah kegiatan.'],
 ['adj','重い 軽い 大きい 赤い 新しい','Tas ini %.','この かばん は % です','kono|kaban|wa|desu','Sebut benda dengan この, lalu は dan kata sifat.']
];
for(const [cat,examples,prompt,pattern,r,tip,alt] of patterns){
 for(const word of examples.split(' ')){
   const w=words.find(x=>x.jp===word&&x.cat===cat);
   const readings=r.split('|');
   const tokens=pattern.split(' ').map(part=>part==='%'?{jp:w.jp,rom:w.rom}:{jp:part,rom:readings.shift()});
   const valid=[tokens.map(x=>x.jp).join('')];
   if(alt)valid.push([...alt].map(i=>tokens[+i].jp).join(''));
   const label=cat==='body'?w.meaning:prompt.startsWith('%')?w.meaning+',':w.meaning.toLowerCase().replace(' jepang',' Jepang').replace(' inggris',' Inggris');
   sentences.push({id:sentences.length,focus:w.id,prompt:prompt.replace('%',label),tokens,tip,valid,categories:[cat]});
 }
}
import {units} from './units.js';
for(const u of units){
 const b=u.build;
 sentences.push({...b,id:sentences.length,valid:[b.tokens.map(t=>t.jp).join('')]});
}
// Starter vocabulary is a study selection from the existing thematic decks.
const starter=new Set(`図書室 玄関 帽子 左 交番 寝室 銀行 妻 夫 祖父 祖母 両親 私 あなた 彼 彼女 私たち みんな 友達 家族 父 母 兄 姉 弟 妹 兄弟 子供 大人 男の子 女の子 外国人 日本人 留学生 先生 学生 生徒 大学生 医者 会社員 駅員 人
食べる 飲む 見る 聞く 読む 書く 話す 言う 行く 来る 帰る 歩く 走る 起きる 寝る 洗う 着る 脱ぐ 入る 出る 開ける 閉める 買う 売る 払う 待つ 会う 働く 休む 遊ぶ 習う 教える 覚える 忘れる 分かる 借りる 貸す 返す 持つ 置く 取る 使う 作る 切る 送る 乗る 降りる 立つ 座る する ある いる できる なる 知る 勉強する 見せる 呼ぶ あげる もらう くれる 入れる 出す つける 消す 止まる 泳ぐ 歌う
大きい 小さい 新しい 古い 高い 安い 重い 軽い かわいい 便利 赤い 青い 白い 黒い 黄色い 長い 短い 広い 狭い 明るい 暗い 静か にぎやか 危ない おいしい 甘い 辛い 熱い 冷たい 暑い 寒い 涼しい 暖かい 忙しい 楽しい 難しい 易しい 面白い 簡単
本 鉛筆 ペン ノート 消しゴム かばん 紙 辞書 机 ボールペン 手紙 教室 学校 大学 図書館 病院 銀行 郵便局 会社 店 本屋 デパート 喫茶店 レストラン 食堂 映画館 公園 ホテル アパート 家 部屋 駅 空港
車 電車 地下鉄 西 南 右 バス タクシー 自転車 飛行機 道 入口 出口 切符 左 北 荷物 雨 風 雪 花 空 海 川 木 山 天気 春 夏 秋 冬 犬 猫 鳥 魚 卵 パン 肉 牛肉 鶏肉 豚肉 ご飯 カレー お菓子 果物 野菜 りんご みかん 砂糖 塩 水 お湯 お茶 紅茶 コーヒー 牛乳 ジュース
体 頭 顔 目 耳 鼻 口 歯 手 足 薬 病気 服 シャツ 靴 帽子 眼鏡 財布 傘 靴下 写真 雑誌 新聞 映画 音楽 日本語 英語 漢字 言葉 質問 宿題 授業 試験 練習 旅行 散歩 料理 テレビ カメラ パソコン 時計 椅子 テーブル ベッド 冷蔵庫 窓 ドア 鍵 庭 台所 トイレ
こんにちは こんばんは おはようございます ありがとうございます すみません さようなら いただきます お元気ですか いくらですか お願いします はじめまして ごめんなさい 好きです`.split(/\s+/));
for(const w of words)w.level=w.unit?w.cat:starter.has(w.jp)||['time','number'].includes(w.cat)?'n5':'';
for(const s of sentences)if(byId[s.focus].level==='n5')s.categories.push('n5');
groups.splice(groups.length-2,0,{id:'n5',name:'Kosakata N5',icon:'path'});
export const unitGroups=units.map((u)=>({id:u.unit,name:u.unit.slice(0,2).toUpperCase()+' · '+u.title,icon:'path'}));
export const allGroups=[...groups,...unitGroups];

import {extendWords,upperUnits} from './expansion.js';
extendWords(words,byId,sentences);
for(const id of ['n2','n1']){
 const g={id,name:'Kosakata '+id.toUpperCase(),icon:'path'};
 groups.push(g);allGroups.push(g);
}
for(const u of upperUnits){
 const g={id:u.unit,name:u.unit.slice(0,2).toUpperCase()+' · '+u.title,icon:'path'};
 unitGroups.push(g);allGroups.push(g);
}
import {corrections} from './corrections.js';
for(const w of words)if(Object.hasOwn(corrections,w.jp))Object.assign(w,corrections[w.jp]);
for(const s of sentences){
 if(!byId[s.focus].unit){
  s.categories=s.categories.filter(x=>!/^n[1-5]$/.test(x));
  s.categories.push(byId[s.focus].level);
 }
}
