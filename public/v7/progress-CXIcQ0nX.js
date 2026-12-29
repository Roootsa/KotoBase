const e=/* @__PURE__ */ new Set(/* @__PURE__ */ `laptop.phone.smart.tv.camera.tab.charger.ear.keyboard.mouse.remote.battery.table.chair.clock.mirror.fridge.washer.ac.door.window.key.spoon.pencil.pen.note.eraser.ruler.bag.case.dictionary.textbook.scissors.desk.board.w9jo-u7j.w9je-9kb-9ji-9l6.wi67-gl4.wg8q-s6j.whm1-9kn-9l5.wmd8-9jh-uzp.wmd8-9jh-uoq.w9m3-9nw-9oc.w9mp-9nn-9oc-9n3-9o3.wirl-itv.w9nt-9oc-9nl-9o3.w9ja-9k9-9lf.wu73-9kp-9l7.wu7m-9kw.wpcu-9jj.wkc8-9jj.wrch-9jt.wl7t-9jj.wsjc-9km.wlas-9kp-9l7.wlfe-9kx-9l7.wjnn-tpg-9jt-9l7.wg1x-ttn-9jt-9l7`.split(`.`)),t=e=>e.replace(/[ァ-ヶ]/g,e=>String.fromCodePoint(e.codePointAt(0)-96)),n=e=>e.replace(/[ぁ-ゖ]/g,e=>String.fromCodePoint(e.codePointAt(0)+96)),r=[{title:`Dasar`,desc:`Baca satu kolom dari atas ke bawah untuk mengikuti vokal yang sama.`,rows:[`あいうえお a i u e o`,`かきくけこ ka ki ku ke ko`,`さしすせそ sa shi su se so`,`たちつてと ta chi tsu te to`,`なにぬねの na ni nu ne no`,`はひふへほ ha hi fu he ho`,`まみむめも ma mi mu me mo`,`や-ゆ-よ ya - yu - yo`,`らりるれろ ra ri ru re ro`,`わ---を wa - - - o`,`ん---- n - - - -`]},{title:`Tanda suara`,desc:`Dua garis kecil (゛) mengubah bunyi dasar. Lingkaran kecil (゜) mengubah baris h menjadi p.`,rows:[`がぎぐげご ga gi gu ge go`,`ざじずぜぞ za ji zu ze zo`,`だぢづでど da ji zu de do`,`ばびぶべぼ ba bi bu be bo`,`ぱぴぷぺぽ pa pi pu pe po`]},{title:`Gabungan`,desc:`Gabungkan bunyi berakhiran i dengan ゃ, ゅ, atau ょ kecil. Baca sebagai satu ketukan.`,rows:[`き kya kyu kyo`,`し sha shu sho`,`ち cha chu cho`,`に nya nyu nyo`,`ひ hya hyu hyo`,`み mya myu myo`,`り rya ryu ryo`,`ぎ gya gyu gyo`,`じ ja ju jo`,`び bya byu byo`,`ぴ pya pyu pyo`]},{title:`Kata serapan`,desc:`Gabungan ini sering muncul dalam katakana untuk menulis kata serapan. Bentuk hiragana di sini membantu membaca bunyinya.`,rows:[`ふぁ ふぃ ふぇ ふぉ fa fi fe fo`,`うぃ うぇ うぉ いぇ wi we wo ye`,`てぃ でぃ とぅ どぅ ti di tu du`,`しぇ じぇ ちぇ つぁ she je che tsa`,`ゔぁ ゔぃ ゔぇ ゔぉ va vi ve vo`]}],i={},a=[];r.forEach((e,t)=>{e.cells=e.rows.map(e=>{let[r,...o]=e.split(` `);return(t===2?[...`ゃゅょ`].map(e=>r+e):t===3?[r,...o.splice(0,3)]:[...r]).map((e,t)=>{if(e===`-`)return null;let r=o[t],s={h:e,k:n(e),r,i:a.length};return i[e]=r,a.push(s),s})})}),Object.assign(i,{ぢゃ:`ja`,ぢゅ:`ju`,ぢょ:`jo`,ゔ:`vu`,つぃ:`tsi`,つぇ:`tse`,つぉ:`tso`,てゅ:`tyu`,でゅ:`dyu`,ふゅ:`fyu`});const o={a:`ā`,i:`ī`,u:`ū`,e:`ē`,o:`ō`};function s(e,n=!0){let r=t(e);[`おもう`,`まよう`,`かよう`,`ひろう`].includes(r)&&(n=!1);let a=``,s=!1;for(let e=0;e<r.length;e++){let t=r[e];if(t===`っ`){s=!0;continue}if(t===`ー`){if(!n){a+=a.at(-1);continue}a=a.slice(0,-1)+(o[a.at(-1)]||a.at(-1));continue}let c=r.slice(e,e+2),l;c.length===2&&i[c]?(l=i[c],e++):l=i[t]||t,t===`ん`&&/[あいうえおやゆよ]/.test(r[e+1])&&(l=`n'`),s&&=(a+=l.startsWith(`ch`)?`t`:l[0],!1),n&&(t===`う`&&/[ou]$/.test(a)||t===`お`&&a.endsWith(`o`))?a=a.slice(0,-1)+o[a.at(-1)]:a+=l}return a}const c=[{id:`all`,name:`Semua kategori`,icon:`grid`},{id:`tech`,name:`Elektronik`,icon:`laptop`},{id:`home`,name:`Benda di rumah`,icon:`house`},{id:`school`,name:`Alat sekolah`,icon:`pencil`},{id:`phrase`,name:`Ungkapan`,icon:`chat`},{id:`online`,name:`Internet & aplikasi`,icon:`laptop`},{id:`kitchen`,name:`Dapur & peralatan`,icon:`house`},{id:`study`,name:`Belajar & bahasa`,icon:`book`},{id:`food`,name:`Makanan`,icon:`house`},{id:`produce`,name:`Buah & bahan masak`,icon:`house`},{id:`drinks`,name:`Minuman`,icon:`house`},{id:`people`,name:`Keluarga & orang`,icon:`chat`},{id:`jobs`,name:`Profesi`,icon:`book`},{id:`body`,name:`Tubuh`,icon:`good`},{id:`city`,name:`Tempat di kota`,icon:`house`},{id:`travel`,name:`Perjalanan`,icon:`flag`},{id:`nature`,name:`Alam & cuaca`,icon:`target`},{id:`animals`,name:`Hewan`,icon:`smile`},{id:`clothes`,name:`Pakaian & aksesori`,icon:`mark`},{id:`fun`,name:`Hobi & olahraga`,icon:`smile`},{id:`time`,name:`Hari & waktu`,icon:`target`},{id:`number`,name:`Angka & hitungan`,icon:`grid`},{id:`verb`,name:`Kata kerja`,icon:`pencil`},{id:`adj`,name:`Kata sifat`,icon:`smile`},{id:`n5`,name:`Kosakata N5`,icon:`path`},{id:`n4`,name:`Kosakata N4`,icon:`path`},{id:`n3`,name:`Kosakata N3`,icon:`path`},{id:`n2`,name:`Kosakata N2`,icon:`path`},{id:`n1`,name:`Kosakata N1`,icon:`path`}],l=[{id:`n4a`,name:`N4 · Belanja dan izin`,icon:`path`},{id:`n4b`,name:`N4 · Naik kereta`,icon:`path`},{id:`n4c`,name:`N4 · Kelas dan tempat kerja`,icon:`path`},{id:`n4d`,name:`N4 · Kesehatan dan perasaan`,icon:`path`},{id:`n4e`,name:`N4 · Tindakan dan bantuan`,icon:`path`},{id:`n4f`,name:`N4 · Sifat dan kesan`,icon:`path`},{id:`n4g`,name:`N4 · Waktu dan kebiasaan`,icon:`path`},{id:`n3a`,name:`N3 · Keputusan di tempat kerja`,icon:`path`},{id:`n3b`,name:`N3 · Masyarakat dan berita`,icon:`path`},{id:`n3c`,name:`N3 · Harga, fungsi, dan pilihan`,icon:`path`},{id:`n3d`,name:`N3 · Lingkungan dan sebab akibat`,icon:`path`},{id:`n3e`,name:`N3 · Perubahan dan tindakan`,icon:`path`},{id:`n3f`,name:`N3 · Dugaan dan maksud`,icon:`path`},{id:`n3g`,name:`N3 · Alur dan simpulan`,icon:`path`},{id:`n2a`,name:`N2 · Mengatur layanan`,icon:`path`},{id:`n2b`,name:`N2 · Riset dan bukti`,icon:`path`},{id:`n2c`,name:`N2 · Pendaftaran acara`,icon:`path`},{id:`n2d`,name:`N2 · Memilih perangkat kerja`,icon:`path`},{id:`n2e`,name:`N2 · Risiko dan keputusan`,icon:`path`},{id:`n2f`,name:`N2 · Perubahan di tempat kerja`,icon:`path`},{id:`n2g`,name:`N2 · Menilai pendapat`,icon:`path`},{id:`n1a`,name:`N1 · Kebijakan dan dampak`,icon:`path`},{id:`n1b`,name:`N1 · Bahasa pengumuman resmi`,icon:`path`},{id:`n1c`,name:`N1 · Kerja sama lintas bidang`,icon:`path`},{id:`n1d`,name:`N1 · Membaca sikap penulis`,icon:`path`},{id:`n1e`,name:`N1 · Peristiwa yang berurutan`,icon:`path`},{id:`n1f`,name:`N1 · Menimbang tekanan eksternal`,icon:`path`},{id:`n1g`,name:`N1 · Budaya dan identitas`,icon:`path`}],u=[...c,...l],d=[{id:0,focus:`compared`,prompt:`Saya sudah membandingkan laptop dan ponsel.`,tokens:[{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`と`,rom:`to`},{jp:`携帯`,rom:`keitai`},{jp:`を`,rom:`o`},{jp:`比べました`,rom:`kurabemashita`}],tip:`Gunakan A と B を di depan kata kerja. 携帯 adalah bentuk singkat dari 携帯電話.`,valid:[`ノートパソコンと携帯を比べました`,`携帯とノートパソコンを比べました`],categories:[`phrase`,`tech`,`n5`]},{id:1,focus:`can`,prompt:`Saya bisa memilih antara laptop dan ponsel.`,tokens:[{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`と`,rom:`to`},{jp:`携帯電話`,rom:`keitai denwa`},{jp:`のどちらか`,rom:`no dochira ka`},{jp:`を`,rom:`o`},{jp:`選べます`,rom:`erabemasu`}],tip:`A と B のどちらか berarti salah satu dari A dan B. Bentuk kemampuan dari 選びます adalah 選べます.`,valid:[`ノートパソコンと携帯電話のどちらかを選べます`,`携帯電話とノートパソコンのどちらかを選べます`],categories:[`phrase`,`tech`,`n5`]},{id:2,focus:`ifcan`,prompt:`Kalau bisa memilih, saya pilih laptop.`,tokens:[{jp:`選べるなら`,rom:`eraberu nara`},{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`にします`,rom:`ni shimasu`}],tip:`Mulai dengan syarat 選べるなら. Untuk menyatakan keputusan, gunakan benda + にします.`,valid:[`選べるならノートパソコンにします`],categories:[`phrase`,`tech`,`n5`]},{id:3,focus:`phone`,prompt:`Ponsel lebih ringan daripada laptop.`,tokens:[{jp:`携帯電話`,rom:`keitai denwa`},{jp:`は`,rom:`wa`},{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`より`,rom:`yori`},{jp:`軽いです`,rom:`karui desu`}],tip:`Dalam pola A は B より, A adalah benda yang lebih ringan.`,valid:[`携帯電話はノートパソコンより軽いです`],categories:[`tech`,`n4`]},{id:4,focus:`laptop`,prompt:`Laptop dan ponsel, mana yang lebih mahal?`,tokens:[{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`と`,rom:`to`},{jp:`携帯電話`,rom:`keitai denwa`},{jp:`と`,rom:`to`},{jp:`どちらが`,rom:`dochira ga`},{jp:`高いです`,rom:`takai desu`},{jp:`か`,rom:`ka`}],tip:`Sebutkan kedua benda dengan と, lalu tanyakan どちらが + sifat + か.`,valid:[`ノートパソコンと携帯電話とどちらが高いですか`,`携帯電話とノートパソコンとどちらが高いですか`],categories:[`tech`,`n5`]},{id:5,focus:`choose`,prompt:`Antara laptop dan ponsel, mana yang kamu pilih?`,tokens:[{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`と`,rom:`to`},{jp:`携帯電話`,rom:`keitai denwa`},{jp:`と`,rom:`to`},{jp:`どちらを`,rom:`dochira o`},{jp:`選びます`,rom:`erabimasu`},{jp:`か`,rom:`ka`}],tip:`Tambahkan と setelah masing-masing pilihan. Gunakan どちらを sebelum kata kerja memilih.`,valid:[`ノートパソコンと携帯電話とどちらを選びますか`,`携帯電話とノートパソコンとどちらを選びますか`],categories:[`phrase`,`tech`,`n5`]},{id:6,focus:`smart`,prompt:`Saya memotret dengan ponsel pintar.`,tokens:[{jp:`スマホ`,rom:`sumaho`},{jp:`で`,rom:`de`},{jp:`写真を`,rom:`shashin o`},{jp:`撮ります`,rom:`torimasu`}],tip:`Partikel で menunjukkan alat yang digunakan.`,valid:[`スマホで写真を撮ります`],categories:[`tech`,`n5`]},{id:7,focus:`tab`,prompt:`Tablet lebih besar daripada ponsel pintar.`,tokens:[{jp:`タブレット`,rom:`taburetto`},{jp:`は`,rom:`wa`},{jp:`スマホ`,rom:`sumaho`},{jp:`より`,rom:`yori`},{jp:`大きいです`,rom:`ōkii desu`}],tip:`Letakkan benda yang lebih besar sebelum は dan pembanding sebelum より.`,valid:[`タブレットはスマホより大きいです`],categories:[`tech`,`n5`]},{id:8,focus:`camera`,prompt:`Saya membeli kamera baru.`,tokens:[{jp:`新しい`,rom:`atarashii`},{jp:`カメラ`,rom:`kamera`},{jp:`を`,rom:`o`},{jp:`買います`,rom:`kaimasu`}],tip:`Letakkan 新しい di depan nama benda. Gunakan を untuk objek yang dibeli.`,valid:[`新しいカメラを買います`],categories:[`tech`,`adj`,`n5`]},{id:9,focus:`compare`,prompt:`Saya membandingkan komputer dan tablet.`,tokens:[{jp:`パソコン`,rom:`pasokon`},{jp:`と`,rom:`to`},{jp:`タブレット`,rom:`taburetto`},{jp:`を`,rom:`o`},{jp:`比べます`,rom:`kurabemasu`}],tip:`Pakai と untuk menghubungkan dua benda, lalu を dan kata kerja.`,valid:[`パソコンとタブレットを比べます`,`タブレットとパソコンを比べます`],categories:[`phrase`,`tech`,`n5`]},{id:10,focus:`chair`,prompt:`Saya duduk di kursi.`,tokens:[{jp:`椅子`,rom:`isu`},{jp:`に`,rom:`ni`},{jp:`座ります`,rom:`suwarimasu`}],tip:`Tempat duduk diikuti partikel に.`,valid:[`椅子に座ります`],categories:[`home`,`n5`]},{id:11,focus:`window`,prompt:`Saya membuka jendela.`,tokens:[{jp:`窓`,rom:`mado`},{jp:`を`,rom:`o`},{jp:`開けます`,rom:`akemasu`}],tip:`Letakkan を sesudah benda yang dibuka.`,valid:[`窓を開けます`],categories:[`home`,`n5`]},{id:12,focus:`table`,prompt:`Ada buku di atas meja.`,tokens:[{jp:`テーブル`,rom:`tēburu`},{jp:`の上に`,rom:`no ue ni`},{jp:`本`,rom:`hon`},{jp:`が`,rom:`ga`},{jp:`あります`,rom:`arimasu`}],tip:`Mulai dengan lokasinya. の上に berarti di atas.`,valid:[`テーブルの上に本があります`,`本がテーブルの上にあります`],categories:[`home`,`school`,`n5`]},{id:13,focus:`door`,prompt:`Tolong tutup pintunya.`,tokens:[{jp:`ドア`,rom:`doa`},{jp:`を`,rom:`o`},{jp:`閉めてください`,rom:`shimete kudasai`}],tip:`Gunakan を untuk objek dan akhiri dengan bentuk permintaan sopan.`,valid:[`ドアを閉めてください`],categories:[`home`,`n5`]},{id:14,focus:`clock`,prompt:`Saya melihat jam.`,tokens:[{jp:`時計`,rom:`tokei`},{jp:`を`,rom:`o`},{jp:`見ます`,rom:`mimasu`}],tip:`Dalam bahasa Jepang, kata kerja biasanya di akhir.`,valid:[`時計を見ます`],categories:[`home`,`n5`]},{id:15,focus:`plate`,prompt:`Saya mencuci piring.`,tokens:[{jp:`お皿`,rom:`osara`},{jp:`を`,rom:`o`},{jp:`洗います`,rom:`araimasu`}],tip:`Gunakan を setelah benda yang dicuci.`,valid:[`お皿を洗います`],categories:[`home`,`n5`]},{id:16,focus:`spoon`,prompt:`Saya menggunakan sendok.`,tokens:[{jp:`スプーン`,rom:`supūn`},{jp:`を`,rom:`o`},{jp:`使います`,rom:`tsukaimasu`}],tip:`Pola benda + を + 使います berarti memakai suatu benda.`,valid:[`スプーンを使います`],categories:[`home`,`n5`]},{id:17,focus:`pencil`,prompt:`Saya menulis dengan pensil.`,tokens:[{jp:`鉛筆`,rom:`enpitsu`},{jp:`で`,rom:`de`},{jp:`書きます`,rom:`kakimasu`}],tip:`Gunakan で sesudah alat untuk menulis.`,valid:[`鉛筆で書きます`],categories:[`school`,`n5`]},{id:18,focus:`book`,prompt:`Saya membaca buku.`,tokens:[{jp:`本`,rom:`hon`},{jp:`を`,rom:`o`},{jp:`読みます`,rom:`yomimasu`}],tip:`Sebutkan buku dulu, lalu partikel objek dan kata kerja.`,valid:[`本を読みます`],categories:[`school`,`n5`]},{id:19,focus:`pen`,prompt:`Saya memilih pena ini.`,tokens:[{jp:`この`,rom:`kono`},{jp:`ペン`,rom:`pen`},{jp:`を`,rom:`o`},{jp:`選びます`,rom:`erabimasu`}],tip:`この harus tepat sebelum kata benda. Pilih benda + を + 選びます.`,valid:[`このペンを選びます`],categories:[`school`,`phrase`,`n5`]},{id:20,focus:`scissors`,prompt:`Saya memotong kertas dengan gunting.`,tokens:[{jp:`はさみ`,rom:`hasami`},{jp:`で`,rom:`de`},{jp:`紙`,rom:`kami`},{jp:`を`,rom:`o`},{jp:`切ります`,rom:`kirimasu`}],tip:`Tandai alat dengan で dan benda yang dipotong dengan を.`,valid:[`はさみで紙を切ります`,`紙をはさみで切ります`],categories:[`school`,`n3`]},{id:21,focus:`ruler`,prompt:`Penggaris lebih panjang daripada pensil.`,tokens:[{jp:`定規`,rom:`jōgi`},{jp:`は`,rom:`wa`},{jp:`鉛筆`,rom:`enpitsu`},{jp:`より`,rom:`yori`},{jp:`長いです`,rom:`nagai desu`}],tip:`Pembanding diikuti より. Kata sifat diletakkan di akhir.`,valid:[`定規は鉛筆より長いです`],categories:[`school`,`n5`]},{id:22,focus:`note`,prompt:`Buku catatan lebih murah daripada kamus.`,tokens:[{jp:`ノート`,rom:`nōto`},{jp:`は`,rom:`wa`},{jp:`辞書`,rom:`jisho`},{jp:`より`,rom:`yori`},{jp:`安いです`,rom:`yasui desu`}],tip:`Benda yang lebih murah disebutkan terlebih dahulu.`,valid:[`ノートは辞書より安いです`],categories:[`school`,`n5`]},{id:23,focus:`eraser`,prompt:`Tolong pinjamkan penghapus.`,tokens:[{jp:`消しゴム`,rom:`keshigomu`},{jp:`を`,rom:`o`},{jp:`貸してください`,rom:`kashite kudasai`}],tip:`Tandai barang yang ingin dipinjam dengan を.`,valid:[`消しゴムを貸してください`],categories:[`school`,`phrase`,`n5`]},{id:24,focus:`like`,prompt:`Saya lebih suka laptop daripada tablet.`,tokens:[{jp:`タブレット`,rom:`taburetto`},{jp:`より`,rom:`yori`},{jp:`ノートパソコン`,rom:`nōto pasokon`},{jp:`のほうが`,rom:`no hō ga`},{jp:`好きです`,rom:`suki desu`}],tip:`Dalam pola A より B のほうが, B lebih disukai.`,valid:[`タブレットよりノートパソコンのほうが好きです`,`ノートパソコンのほうがタブレットより好きです`],categories:[`phrase`,`tech`,`n5`]},{id:25,focus:`want`,prompt:`Saya ingin punya tas baru.`,tokens:[{jp:`新しい`,rom:`atarashii`},{jp:`かばん`,rom:`kaban`},{jp:`が`,rom:`ga`},{jp:`欲しいです`,rom:`hoshii desu`}],tip:`Sifat baru mendahului kata benda. Sebelum 欲しいです gunakan が.`,valid:[`新しいかばんが欲しいです`],categories:[`phrase`,`school`,`adj`,`n5`]},{id:26,focus:`howmuch`,prompt:`Berapa harga buku ini?`,tokens:[{jp:`この`,rom:`kono`},{jp:`本`,rom:`hon`},{jp:`は`,rom:`wa`},{jp:`いくらですか`,rom:`ikura desu ka`}],tip:`Gunakan この sebelum benda dan は untuk menandai topik.`,valid:[`この本はいくらですか`],categories:[`phrase`,`school`,`n5`]},{id:27,focus:`this`,prompt:`Kalau begitu, saya pilih yang ini.`,tokens:[{jp:`じゃあ`,rom:`jā`},{jp:`これ`,rom:`kore`},{jp:`にします`,rom:`ni shimasu`}],tip:`Mulai dengan じゃあ lalu gunakan これ untuk benda yang dekat.`,valid:[`じゃあこれにします`],categories:[`phrase`,`n5`]},{id:28,focus:`where`,prompt:`Di mana kuncinya?`,tokens:[{jp:`鍵`,rom:`kagi`},{jp:`は`,rom:`wa`},{jp:`どこですか`,rom:`doko desu ka`}],tip:`Letakkan topik sebelum は dan kata tanya di akhir.`,valid:[`鍵はどこですか`],categories:[`phrase`,`home`,`n5`]},{id:29,focus:`give`,prompt:`Tolong beri saya yang ini.`,tokens:[{jp:`これ`,rom:`kore`},{jp:`を`,rom:`o`},{jp:`ください`,rom:`kudasai`}],tip:`Gunakan これ untuk yang ini, lalu を dan ungkapan permintaan.`,valid:[`これをください`],categories:[`phrase`,`n5`]},{id:30,focus:`wral-i3e`,prompt:`Saya memeriksa pengaturan.`,tokens:[{jp:`設定`,rom:`settei`},{jp:`を`,rom:`o`},{jp:`確認します`,rom:`kakunin shimasu`}],tip:`Letakkan hal yang diperiksa sebelum partikel を.`,valid:[`設定を確認します`],categories:[`online`,`n3`]},{id:31,focus:`wsgq-nol`,prompt:`Saya memeriksa notifikasi.`,tokens:[{jp:`通知`,rom:`tsūchi`},{jp:`を`,rom:`o`},{jp:`確認します`,rom:`kakunin shimasu`}],tip:`Letakkan hal yang diperiksa sebelum partikel を.`,valid:[`通知を確認します`],categories:[`online`,`n3`]},{id:32,focus:`wn5n-fyn`,prompt:`Saya memeriksa gambar digital.`,tokens:[{jp:`画像`,rom:`gazō`},{jp:`を`,rom:`o`},{jp:`確認します`,rom:`kakunin shimasu`}],tip:`Letakkan hal yang diperiksa sebelum partikel を.`,valid:[`画像を確認します`],categories:[`online`,`n3`]},{id:33,focus:`w9nl-9mr-9mj-9oc-9mg`,prompt:`Saya memeriksa pesan.`,tokens:[{jp:`メッセージ`,rom:`messēji`},{jp:`を`,rom:`o`},{jp:`確認します`,rom:`kakunin shimasu`}],tip:`Letakkan hal yang diperiksa sebelum partikel を.`,valid:[`メッセージを確認します`],categories:[`online`,`n3`]},{id:34,focus:`wn5n-ru2`,prompt:`Saya memeriksa kualitas gambar.`,tokens:[{jp:`画質`,rom:`gashitsu`},{jp:`を`,rom:`o`},{jp:`確認します`,rom:`kakunin shimasu`}],tip:`Letakkan hal yang diperiksa sebelum partikel を.`,valid:[`画質を確認します`],categories:[`online`,`n4`]},{id:35,focus:`wt3f`,prompt:`Ada panci di dapur.`,tokens:[{jp:`台所`,rom:`daidokoro`},{jp:`に`,rom:`ni`},{jp:`鍋`,rom:`nabe`},{jp:`が`,rom:`ga`},{jp:`あります`,rom:`arimasu`}],tip:`Mulai dengan tempat + に, lalu benda + が あります.`,valid:[`台所に鍋があります`,`鍋が台所にあります`],categories:[`kitchen`,`n3`]},{id:36,focus:`w9ku-9ka-kfz`,prompt:`Ada talenan di dapur.`,tokens:[{jp:`台所`,rom:`daidokoro`},{jp:`に`,rom:`ni`},{jp:`まな板`,rom:`manaita`},{jp:`が`,rom:`ga`},{jp:`あります`,rom:`arimasu`}],tip:`Mulai dengan tempat + に, lalu benda + が あります.`,valid:[`台所にまな板があります`,`まな板が台所にあります`],categories:[`kitchen`,`n4`]},{id:37,focus:`wged-fep`,prompt:`Ada pisau dapur di dapur.`,tokens:[{jp:`台所`,rom:`daidokoro`},{jp:`に`,rom:`ni`},{jp:`包丁`,rom:`hōchō`},{jp:`が`,rom:`ga`},{jp:`あります`,rom:`arimasu`}],tip:`Mulai dengan tempat + に, lalu benda + が あります.`,valid:[`台所に包丁があります`,`包丁が台所にあります`],categories:[`kitchen`,`n3`]},{id:38,focus:`wm8a-u7j-h2g`,prompt:`Ada penanak nasi di dapur.`,tokens:[{jp:`台所`,rom:`daidokoro`},{jp:`に`,rom:`ni`},{jp:`炊飯器`,rom:`suihanki`},{jp:`が`,rom:`ga`},{jp:`あります`,rom:`arimasu`}],tip:`Mulai dengan tempat + に, lalu benda + が あります.`,valid:[`台所に炊飯器があります`,`炊飯器が台所にあります`],categories:[`kitchen`,`n4`]},{id:39,focus:`w9l0-9jf-9lf`,prompt:`Ada cerek di dapur.`,tokens:[{jp:`台所`,rom:`daidokoro`},{jp:`に`,rom:`ni`},{jp:`やかん`,rom:`yakan`},{jp:`が`,rom:`ga`},{jp:`あります`,rom:`arimasu`}],tip:`Mulai dengan tempat + に, lalu benda + が あります.`,valid:[`台所にやかんがあります`,`やかんが台所にあります`],categories:[`kitchen`,`n4`]},{id:40,focus:`wk4l-kdo-rdq`,prompt:`Saya belajar bahasa Jepang.`,tokens:[{jp:`日本語`,rom:`Nihongo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Letakkan mata pelajaran sebelum を 勉強します.`,valid:[`日本語を勉強します`],categories:[`study`,`n5`]},{id:41,focus:`wpv5-rdq`,prompt:`Saya belajar bahasa Inggris.`,tokens:[{jp:`英語`,rom:`eigo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Letakkan mata pelajaran sebelum を 勉強します.`,valid:[`英語を勉強します`],categories:[`study`,`n5`]},{id:42,focus:`wk1c-i1y`,prompt:`Saya belajar matematika.`,tokens:[{jp:`数学`,rom:`sūgaku`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Letakkan mata pelajaran sebelum を 勉強します.`,valid:[`数学を勉強します`],categories:[`study`,`n4`]},{id:43,focus:`wl84-gky`,prompt:`Saya belajar sejarah.`,tokens:[{jp:`歴史`,rom:`rekishi`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Letakkan mata pelajaran sebelum を 勉強します.`,valid:[`歴史を勉強します`],categories:[`study`,`n4`]},{id:44,focus:`wk1z-lhx`,prompt:`Saya belajar tata bahasa.`,tokens:[{jp:`文法`,rom:`bunpō`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Letakkan mata pelajaran sebelum を 勉強します.`,valid:[`文法を勉強します`],categories:[`study`,`n4`]},{id:45,focus:`wi67-gl4`,prompt:`Saya makan sushi.`,tokens:[{jp:`寿司`,rom:`sushi`},{jp:`を`,rom:`o`},{jp:`食べます`,rom:`tabemasu`}],tip:`Benda yang dimakan ditandai dengan を.`,valid:[`寿司を食べます`],categories:[`food`,`n5`]},{id:46,focus:`w9nt-9oc-9nl-9o3`,prompt:`Saya makan ramen.`,tokens:[{jp:`ラーメン`,rom:`rāmen`},{jp:`を`,rom:`o`},{jp:`食べます`,rom:`tabemasu`}],tip:`Benda yang dimakan ditandai dengan を.`,valid:[`ラーメンを食べます`],categories:[`food`,`n5`]},{id:47,focus:`w9je-9kb-9ji-9l6`,prompt:`Saya makan nasi kepal.`,tokens:[{jp:`おにぎり`,rom:`onigiri`},{jp:`を`,rom:`o`},{jp:`食べます`,rom:`tabemasu`}],tip:`Benda yang dimakan ditandai dengan を.`,valid:[`おにぎりを食べます`],categories:[`food`,`n5`]},{id:48,focus:`w9n5-9o3`,prompt:`Saya makan roti.`,tokens:[{jp:`パン`,rom:`pan`},{jp:`を`,rom:`o`},{jp:`食べます`,rom:`tabemasu`}],tip:`Benda yang dimakan ditandai dengan を.`,valid:[`パンを食べます`],categories:[`food`,`n5`]},{id:49,focus:`w9m9-9oc-9m5`,prompt:`Saya makan kue.`,tokens:[{jp:`ケーキ`,rom:`kēki`},{jp:`を`,rom:`o`},{jp:`食べます`,rom:`tabemasu`}],tip:`Benda yang dimakan ditandai dengan を.`,valid:[`ケーキを食べます`],categories:[`food`,`n5`]},{id:50,focus:`w9l6-9lf-9jo`,prompt:`Saya membeli apel.`,tokens:[{jp:`りんご`,rom:`ringo`},{jp:`を`,rom:`o`},{jp:`買います`,rom:`kaimasu`}],tip:`Letakkan bahan yang dibeli sebelum を.`,valid:[`りんごを買います`],categories:[`produce`,`n5`]},{id:51,focus:`wssu-q1o`,prompt:`Saya membeli sayuran.`,tokens:[{jp:`野菜`,rom:`yasai`},{jp:`を`,rom:`o`},{jp:`買います`,rom:`kaimasu`}],tip:`Letakkan bahan yang dibeli sebelum を.`,valid:[`野菜を買います`],categories:[`produce`,`n5`]},{id:52,focus:`w9n4-9my-9my`,prompt:`Saya membeli pisang.`,tokens:[{jp:`バナナ`,rom:`banana`},{jp:`を`,rom:`o`},{jp:`買います`,rom:`kaimasu`}],tip:`Letakkan bahan yang dibeli sebelum を.`,valid:[`バナナを買います`],categories:[`produce`,`n5`]},{id:53,focus:`whgp`,prompt:`Saya membeli garam.`,tokens:[{jp:`塩`,rom:`shio`},{jp:`を`,rom:`o`},{jp:`買います`,rom:`kaimasu`}],tip:`Letakkan bahan yang dibeli sebelum を.`,valid:[`塩を買います`],categories:[`produce`,`n5`]},{id:54,focus:`wnpe-onq`,prompt:`Saya membeli gula.`,tokens:[{jp:`砂糖`,rom:`satō`},{jp:`を`,rom:`o`},{jp:`買います`,rom:`kaimasu`}],tip:`Letakkan bahan yang dibeli sebelum を.`,valid:[`砂糖を買います`],categories:[`produce`,`n5`]},{id:55,focus:`wldg`,prompt:`Saya ingin minum air.`,tokens:[{jp:`水`,rom:`mizu`},{jp:`を`,rom:`o`},{jp:`飲みたいです`,rom:`nomitai desu`}],tip:`Bentuk たいです menunjukkan keinginan untuk melakukan sesuatu.`,valid:[`水を飲みたいです`],categories:[`drinks`,`n5`]},{id:56,focus:`w9je-px2`,prompt:`Saya ingin minum teh.`,tokens:[{jp:`お茶`,rom:`ocha`},{jp:`を`,rom:`o`},{jp:`飲みたいです`,rom:`nomitai desu`}],tip:`Bentuk たいです menunjukkan keinginan untuk melakukan sesuatu.`,valid:[`お茶を飲みたいです`],categories:[`drinks`,`n5`]},{id:57,focus:`w9mb-9oc-9n6-9oc`,prompt:`Saya ingin minum kopi.`,tokens:[{jp:`コーヒー`,rom:`kōhī`},{jp:`を`,rom:`o`},{jp:`飲みたいです`,rom:`nomitai desu`}],tip:`Bentuk たいです menunjukkan keinginan untuk melakukan sesuatu.`,valid:[`コーヒーを飲みたいです`],categories:[`drinks`,`n5`]},{id:58,focus:`wml7-fhv`,prompt:`Saya ingin minum susu sapi.`,tokens:[{jp:`牛乳`,rom:`gyūnyū`},{jp:`を`,rom:`o`},{jp:`飲みたいです`,rom:`nomitai desu`}],tip:`Bentuk たいです menunjukkan keinginan untuk melakukan sesuatu.`,valid:[`牛乳を飲みたいです`],categories:[`drinks`,`n5`]},{id:59,focus:`w9mg-9np-9oc-9mh`,prompt:`Saya ingin minum jus.`,tokens:[{jp:`ジュース`,rom:`jūsu`},{jp:`を`,rom:`o`},{jp:`飲みたいです`,rom:`nomitai desu`}],tip:`Bentuk たいです menunjukkan keinginan untuk melakukan sesuatu.`,valid:[`ジュースを飲みたいです`],categories:[`drinks`,`n5`]},{id:60,focus:`wi46-k3z`,prompt:`Ini foto keluarga.`,tokens:[{jp:`これ`,rom:`kore`},{jp:`は`,rom:`wa`},{jp:`家族`,rom:`kazoku`},{jp:`の`,rom:`no`},{jp:`写真`,rom:`shashin`},{jp:`です`,rom:`desu`}],tip:`Sebutkan orangnya sebelum の 写真.`,valid:[`これは家族の写真です`],categories:[`people`,`n5`]},{id:61,focus:`wlal`,prompt:`Ini foto ibu saya.`,tokens:[{jp:`これ`,rom:`kore`},{jp:`は`,rom:`wa`},{jp:`母`,rom:`haha`},{jp:`の`,rom:`no`},{jp:`写真`,rom:`shashin`},{jp:`です`,rom:`desu`}],tip:`Sebutkan orangnya sebelum の 写真.`,valid:[`これは母の写真です`],categories:[`people`,`n5`]},{id:62,focus:`wgjv-sic`,prompt:`Ini foto teman.`,tokens:[{jp:`これ`,rom:`kore`},{jp:`は`,rom:`wa`},{jp:`友達`,rom:`tomodachi`},{jp:`の`,rom:`no`},{jp:`写真`,rom:`shashin`},{jp:`です`,rom:`desu`}],tip:`Sebutkan orangnya sebelum の 写真.`,valid:[`これは友達の写真です`],categories:[`people`,`n5`]},{id:63,focus:`wnyu-mk6`,prompt:`Ini foto kakek saya.`,tokens:[{jp:`これ`,rom:`kore`},{jp:`は`,rom:`wa`},{jp:`祖父`,rom:`sofu`},{jp:`の`,rom:`no`},{jp:`写真`,rom:`shashin`},{jp:`です`,rom:`desu`}],tip:`Sebutkan orangnya sebelum の 写真.`,valid:[`これは祖父の写真です`],categories:[`people`,`n4`]},{id:64,focus:`wr6y-gjv`,prompt:`Ini foto sahabat.`,tokens:[{jp:`これ`,rom:`kore`},{jp:`は`,rom:`wa`},{jp:`親友`,rom:`shin'yū`},{jp:`の`,rom:`no`},{jp:`写真`,rom:`shashin`},{jp:`です`,rom:`desu`}],tip:`Sebutkan orangnya sebelum の 写真.`,valid:[`これは親友の写真です`],categories:[`people`,`n4`]},{id:65,focus:`wg20-n4v`,prompt:`Orang itu seorang guru.`,tokens:[{jp:`あの人`,rom:`ano hito`},{jp:`は`,rom:`wa`},{jp:`先生`,rom:`sensei`},{jp:`です`,rom:`desu`}],tip:`Perkenalkan orang dengan は, lalu sebutkan profesinya.`,valid:[`あの人は先生です`],categories:[`jobs`,`n5`]},{id:66,focus:`wk2h-mx2-fju`,prompt:`Orang itu seorang juru masak.`,tokens:[{jp:`あの人`,rom:`ano hito`},{jp:`は`,rom:`wa`},{jp:`料理人`,rom:`ryōrinin`},{jp:`です`,rom:`desu`}],tip:`Perkenalkan orang dengan は, lalu sebutkan profesinya.`,valid:[`あの人は料理人です`],categories:[`jobs`,`n4`]},{id:67,focus:`wgfv-pad`,prompt:`Orang itu seorang dokter.`,tokens:[{jp:`あの人`,rom:`ano hito`},{jp:`は`,rom:`wa`},{jp:`医者`,rom:`isha`},{jp:`です`,rom:`desu`}],tip:`Perkenalkan orang dengan は, lalu sebutkan profesinya.`,valid:[`あの人は医者です`],categories:[`jobs`,`n5`]},{id:68,focus:`wnij-rjr-iln`,prompt:`Orang itu seorang perawat.`,tokens:[{jp:`あの人`,rom:`ano hito`},{jp:`は`,rom:`wa`},{jp:`看護師`,rom:`kangoshi`},{jp:`です`,rom:`desu`}],tip:`Perkenalkan orang dengan は, lalu sebutkan profesinya.`,valid:[`あの人は看護師です`],categories:[`jobs`,`n3`]},{id:69,focus:`wsi3-s82-jez`,prompt:`Orang itu seorang sopir.`,tokens:[{jp:`あの人`,rom:`ano hito`},{jp:`は`,rom:`wa`},{jp:`運転手`,rom:`untenshu`},{jp:`です`,rom:`desu`}],tip:`Perkenalkan orang dengan は, lalu sebutkan profesinya.`,valid:[`あの人は運転手です`],categories:[`jobs`,`n4`]},{id:70,focus:`wu25`,prompt:`Kepala saya sakit.`,tokens:[{jp:`頭`,rom:`atama`},{jp:`が`,rom:`ga`},{jp:`痛いです`,rom:`itai desu`}],tip:`Gunakan が setelah bagian tubuh yang terasa sakit.`,valid:[`頭が痛いです`],categories:[`body`,`n5`]},{id:71,focus:`wgw9`,prompt:`Tenggorokan saya sakit.`,tokens:[{jp:`喉`,rom:`nodo`},{jp:`が`,rom:`ga`},{jp:`痛いです`,rom:`itai desu`}],tip:`Gunakan が setelah bagian tubuh yang terasa sakit.`,valid:[`喉が痛いです`],categories:[`body`,`n4`]},{id:72,focus:`w9je-pkp`,prompt:`Perut saya sakit.`,tokens:[{jp:`お腹`,rom:`onaka`},{jp:`が`,rom:`ga`},{jp:`痛いです`,rom:`itai desu`}],tip:`Gunakan が setelah bagian tubuh yang terasa sakit.`,valid:[`お腹が痛いです`],categories:[`body`,`n5`]},{id:73,focus:`wpkg`,prompt:`Pinggang saya sakit.`,tokens:[{jp:`腰`,rom:`koshi`},{jp:`が`,rom:`ga`},{jp:`痛いです`,rom:`itai desu`}],tip:`Gunakan が setelah bagian tubuh yang terasa sakit.`,valid:[`腰が痛いです`],categories:[`body`,`n5`]},{id:74,focus:`wplp`,prompt:`Lutut saya sakit.`,tokens:[{jp:`膝`,rom:`hiza`},{jp:`が`,rom:`ga`},{jp:`痛いです`,rom:`itai desu`}],tip:`Gunakan が setelah bagian tubuh yang terasa sakit.`,valid:[`膝が痛いです`],categories:[`body`,`n3`]},{id:75,focus:`wi1y-kkh`,prompt:`Saya pergi ke sekolah.`,tokens:[{jp:`学校`,rom:`gakkō`},{jp:`に`,rom:`ni`},{jp:`行きます`,rom:`ikimasu`}],tip:`Tempat tujuan diikuti に sebelum 行きます.`,valid:[`学校に行きます`],categories:[`city`,`n5`]},{id:76,focus:`wh6b-kc8-u94`,prompt:`Saya pergi ke perpustakaan.`,tokens:[{jp:`図書館`,rom:`toshokan`},{jp:`に`,rom:`ni`},{jp:`行きます`,rom:`ikimasu`}],tip:`Tempat tujuan diikuti に sebelum 行きます.`,valid:[`図書館に行きます`],categories:[`city`,`n5`]},{id:77,focus:`wsxs-qx8`,prompt:`Saya pergi ke bank.`,tokens:[{jp:`銀行`,rom:`ginkō`},{jp:`に`,rom:`ni`},{jp:`行きます`,rom:`ikimasu`}],tip:`Tempat tujuan diikuti に sebelum 行きます.`,valid:[`銀行に行きます`],categories:[`city`,`n5`]},{id:78,focus:`wg30-h76`,prompt:`Saya pergi ke taman.`,tokens:[{jp:`公園`,rom:`kōen`},{jp:`に`,rom:`ni`},{jp:`行きます`,rom:`ikimasu`}],tip:`Tempat tujuan diikuti に sebelum 行きます.`,valid:[`公園に行きます`],categories:[`city`,`n5`]},{id:79,focus:`wsmt-fr3-i80`,prompt:`Saya pergi ke kantor pos.`,tokens:[{jp:`郵便局`,rom:`yūbinkyoku`},{jp:`に`,rom:`ni`},{jp:`行きます`,rom:`ikimasu`}],tip:`Tempat tujuan diikuti に sebelum 行きます.`,valid:[`郵便局に行きます`],categories:[`city`,`n5`]},{id:80,focus:`w9n4-9mh`,prompt:`Saya naik bus.`,tokens:[{jp:`バス`,rom:`basu`},{jp:`に`,rom:`ni`},{jp:`乗ります`,rom:`norimasu`}],tip:`Untuk menaiki kendaraan, gunakan に 乗ります.`,valid:[`バスに乗ります`],categories:[`travel`,`n5`]},{id:81,focus:`wttn-s7e`,prompt:`Saya naik kereta listrik.`,tokens:[{jp:`電車`,rom:`densha`},{jp:`に`,rom:`ni`},{jp:`乗ります`,rom:`norimasu`}],tip:`Untuk menaiki kendaraan, gunakan に 乗ります.`,valid:[`電車に乗ります`],categories:[`travel`,`n5`]},{id:82,focus:`wpnu-s82-s7e`,prompt:`Saya naik sepeda.`,tokens:[{jp:`自転車`,rom:`jitensha`},{jp:`に`,rom:`ni`},{jp:`乗ります`,rom:`norimasu`}],tip:`Untuk menaiki kendaraan, gunakan に 乗ります.`,valid:[`自転車に乗ります`],categories:[`travel`,`n5`]},{id:83,focus:`wpq1`,prompt:`Saya naik kapal.`,tokens:[{jp:`船`,rom:`fune`},{jp:`に`,rom:`ni`},{jp:`乗ります`,rom:`norimasu`}],tip:`Untuk menaiki kendaraan, gunakan に 乗ります.`,valid:[`船に乗ります`],categories:[`travel`,`n4`]},{id:84,focus:`wu6z-qx8-l0f`,prompt:`Saya naik pesawat.`,tokens:[{jp:`飛行機`,rom:`hikōki`},{jp:`に`,rom:`ni`},{jp:`乗ります`,rom:`norimasu`}],tip:`Untuk menaiki kendaraan, gunakan に 乗ります.`,valid:[`飛行機に乗ります`],categories:[`travel`,`n5`]},{id:85,focus:`wlmf`,prompt:`Saya bisa melihat laut.`,tokens:[{jp:`海`,rom:`umi`},{jp:`が`,rom:`ga`},{jp:`見えます`,rom:`miemasu`}],tip:`Gunakan が untuk menandai benda yang terlihat.`,valid:[`海が見えます`],categories:[`nature`,`n5`]},{id:86,focus:`wi9d`,prompt:`Saya bisa melihat gunung.`,tokens:[{jp:`山`,rom:`yama`},{jp:`が`,rom:`ga`},{jp:`見えます`,rom:`miemasu`}],tip:`Gunakan が untuk menandai benda yang terlihat.`,valid:[`山が見えます`],categories:[`nature`,`n5`]},{id:87,focus:`wijh`,prompt:`Saya bisa melihat sungai.`,tokens:[{jp:`川`,rom:`kawa`},{jp:`が`,rom:`ga`},{jp:`見えます`,rom:`miemasu`}],tip:`Gunakan が untuk menandai benda yang terlihat.`,valid:[`川が見えます`],categories:[`nature`,`n5`]},{id:88,focus:`wk67`,prompt:`Saya bisa melihat bintang.`,tokens:[{jp:`星`,rom:`hoshi`},{jp:`が`,rom:`ga`},{jp:`見えます`,rom:`miemasu`}],tip:`Gunakan が untuk menandai benda yang terlihat.`,valid:[`星が見えます`],categories:[`nature`,`n4`]},{id:89,focus:`wkco`,prompt:`Saya bisa melihat bulan di langit.`,tokens:[{jp:`月`,rom:`tsuki`},{jp:`が`,rom:`ga`},{jp:`見えます`,rom:`miemasu`}],tip:`Gunakan が untuk menandai benda yang terlihat.`,valid:[`月が見えます`],categories:[`nature`,`n5`]},{id:90,focus:`wmng`,prompt:`Saya menggambar anjing.`,tokens:[{jp:`犬`,rom:`inu`},{jp:`の`,rom:`no`},{jp:`絵`,rom:`e`},{jp:`を`,rom:`o`},{jp:`描きます`,rom:`kakimasu`}],tip:`Susun nama hewan + の 絵, lalu を dan kata kerja.`,valid:[`犬の絵を描きます`],categories:[`animals`,`n5`]},{id:91,focus:`wmqz`,prompt:`Saya menggambar kucing.`,tokens:[{jp:`猫`,rom:`neko`},{jp:`の`,rom:`no`},{jp:`絵`,rom:`e`},{jp:`を`,rom:`o`},{jp:`描きます`,rom:`kakimasu`}],tip:`Susun nama hewan + の 絵, lalu を dan kata kerja.`,valid:[`猫の絵を描きます`],categories:[`animals`,`n5`]},{id:92,focus:`w9ja-9jp-9ji`,prompt:`Saya menggambar kelinci.`,tokens:[{jp:`うさぎ`,rom:`usagi`},{jp:`の`,rom:`no`},{jp:`絵`,rom:`e`},{jp:`を`,rom:`o`},{jp:`描きます`,rom:`kakimasu`}],tip:`Susun nama hewan + の 絵, lalu を dan kata kerja.`,valid:[`うさぎの絵を描きます`],categories:[`animals`,`n4`]},{id:93,focus:`wucs`,prompt:`Saya menggambar kuda.`,tokens:[{jp:`馬`,rom:`uma`},{jp:`の`,rom:`no`},{jp:`絵`,rom:`e`},{jp:`を`,rom:`o`},{jp:`描きます`,rom:`kakimasu`}],tip:`Susun nama hewan + の 絵, lalu を dan kata kerja.`,valid:[`馬の絵を描きます`],categories:[`animals`,`n3`]},{id:94,focus:`wrq9`,prompt:`Saya menggambar gajah.`,tokens:[{jp:`象`,rom:`zō`},{jp:`の`,rom:`no`},{jp:`絵`,rom:`e`},{jp:`を`,rom:`o`},{jp:`描きます`,rom:`kakimasu`}],tip:`Susun nama hewan + の 絵, lalu を dan kata kerja.`,valid:[`象の絵を描きます`],categories:[`animals`,`n4`]},{id:95,focus:`wim5-i1c`,prompt:`Saya sudah membeli topi.`,tokens:[{jp:`帽子`,rom:`bōshi`},{jp:`を`,rom:`o`},{jp:`買いました`,rom:`kaimashita`}],tip:`買いました berarti sudah membeli.`,valid:[`帽子を買いました`],categories:[`clothes`,`n5`]},{id:96,focus:`wtx0`,prompt:`Saya sudah membeli sepatu.`,tokens:[{jp:`靴`,rom:`kutsu`},{jp:`を`,rom:`o`},{jp:`買いました`,rom:`kaimashita`}],tip:`買いました berarti sudah membeli.`,valid:[`靴を買いました`],categories:[`clothes`,`n5`]},{id:97,focus:`w9mj-9oc-9mn-9oc`,prompt:`Saya sudah membeli sweter.`,tokens:[{jp:`セーター`,rom:`sētā`},{jp:`を`,rom:`o`},{jp:`買いました`,rom:`kaimashita`}],tip:`買いました berarti sudah membeli.`,valid:[`セーターを買いました`],categories:[`clothes`,`n5`]},{id:98,focus:`wrs1-ikj`,prompt:`Saya sudah membeli dompet.`,tokens:[{jp:`財布`,rom:`saifu`},{jp:`を`,rom:`o`},{jp:`買いました`,rom:`kaimashita`}],tip:`買いました berarti sudah membeli.`,valid:[`財布を買いました`],categories:[`clothes`,`n5`]},{id:99,focus:`wfx4`,prompt:`Saya sudah membeli payung.`,tokens:[{jp:`傘`,rom:`kasa`},{jp:`を`,rom:`o`},{jp:`買いました`,rom:`kaimashita`}],tip:`買いました berarti sudah membeli.`,valid:[`傘を買いました`],categories:[`clothes`,`n5`]},{id:100,focus:`wre5-kc8`,prompt:`Hobi saya membaca buku.`,tokens:[{jp:`趣味`,rom:`shumi`},{jp:`は`,rom:`wa`},{jp:`読書`,rom:`dokusho`},{jp:`です`,rom:`desu`}],tip:`Mulai dengan 趣味 dan partikel topik は.`,valid:[`趣味は読書です`],categories:[`fun`,`n3`]},{id:101,focus:`wstf-9l6`,prompt:`Hobi saya memancing.`,tokens:[{jp:`趣味`,rom:`shumi`},{jp:`は`,rom:`wa`},{jp:`釣り`,rom:`tsuri`},{jp:`です`,rom:`desu`}],tip:`Mulai dengan 趣味 dan partikel topik は.`,valid:[`趣味は釣りです`],categories:[`fun`,`n3`]},{id:102,focus:`wldg-lir`,prompt:`Hobi saya olahraga renang.`,tokens:[{jp:`趣味`,rom:`shumi`},{jp:`は`,rom:`wa`},{jp:`水泳`,rom:`suiei`},{jp:`です`,rom:`desu`}],tip:`Mulai dengan 趣味 dan partikel topik は.`,valid:[`趣味は水泳です`],categories:[`fun`,`n4`]},{id:103,focus:`wk3p-qx8`,prompt:`Hobi saya bepergian.`,tokens:[{jp:`趣味`,rom:`shumi`},{jp:`は`,rom:`wa`},{jp:`旅行`,rom:`ryokō`},{jp:`です`,rom:`desu`}],tip:`Mulai dengan 趣味 dan partikel topik は.`,valid:[`趣味は旅行です`],categories:[`fun`,`n5`]},{id:104,focus:`wk2h-mx2`,prompt:`Hobi saya kegiatan memasak.`,tokens:[{jp:`趣味`,rom:`shumi`},{jp:`は`,rom:`wa`},{jp:`料理`,rom:`ryōri`},{jp:`です`,rom:`desu`}],tip:`Mulai dengan 趣味 dan partikel topik は.`,valid:[`趣味は料理です`],categories:[`fun`,`n5`]},{id:105,focus:`wlam-k4l`,prompt:`Setiap hari, saya belajar bahasa Jepang.`,tokens:[{jp:`毎日`,rom:`mainichi`},{jp:`日本語`,rom:`Nihongo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Gunakan kata waktu di awal, lalu objek + を.`,valid:[`毎日日本語を勉強します`,`日本語を毎日勉強します`],categories:[`time`,`n5`]},{id:106,focus:`wlam-kd9`,prompt:`Setiap pagi, saya belajar bahasa Jepang.`,tokens:[{jp:`毎朝`,rom:`maiasa`},{jp:`日本語`,rom:`Nihongo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Gunakan kata waktu di awal, lalu objek + を.`,valid:[`毎朝日本語を勉強します`,`日本語を毎朝勉強します`],categories:[`time`,`n5`]},{id:107,focus:`wlam-k89`,prompt:`Setiap malam, saya belajar bahasa Jepang.`,tokens:[{jp:`毎晩`,rom:`maiban`},{jp:`日本語`,rom:`Nihongo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Gunakan kata waktu di awal, lalu objek + を.`,valid:[`毎晩日本語を勉強します`,`日本語を毎晩勉強します`],categories:[`time`,`n5`]},{id:108,focus:`wlam-shd`,prompt:`Setiap minggu, saya belajar bahasa Jepang.`,tokens:[{jp:`毎週`,rom:`maishū`},{jp:`日本語`,rom:`Nihongo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Gunakan kata waktu di awal, lalu objek + を.`,valid:[`毎週日本語を勉強します`,`日本語を毎週勉強します`],categories:[`time`,`n5`]},{id:109,focus:`wlam-kco`,prompt:`Setiap bulan, saya belajar bahasa Jepang.`,tokens:[{jp:`毎月`,rom:`maitsuki`},{jp:`日本語`,rom:`Nihongo`},{jp:`を`,rom:`o`},{jp:`勉強します`,rom:`benkyō shimasu`}],tip:`Gunakan kata waktu di awal, lalu objek + を.`,valid:[`毎月日本語を勉強します`,`日本語を毎月勉強します`],categories:[`time`,`n5`]},{id:110,focus:`wfeo-9k4`,prompt:`Tolong beri saya satu buah apel.`,tokens:[{jp:`りんご`,rom:`ringo`},{jp:`を`,rom:`o`},{jp:`一つ`,rom:`hitotsu`},{jp:`ください`,rom:`kudasai`}],tip:`Kata bilangan dapat diletakkan setelah りんご を.`,valid:[`りんごを一つください`],categories:[`number`,`n5`]},{id:111,focus:`wfik-9k4`,prompt:`Tolong beri saya dua buah apel.`,tokens:[{jp:`りんご`,rom:`ringo`},{jp:`を`,rom:`o`},{jp:`二つ`,rom:`futatsu`},{jp:`ください`,rom:`kudasai`}],tip:`Kata bilangan dapat diletakkan setelah りんご を.`,valid:[`りんごを二つください`],categories:[`number`,`n5`]},{id:112,focus:`wfex-9k4`,prompt:`Tolong beri saya tiga buah apel.`,tokens:[{jp:`りんご`,rom:`ringo`},{jp:`を`,rom:`o`},{jp:`三つ`,rom:`mittsu`},{jp:`ください`,rom:`kudasai`}],tip:`Kata bilangan dapat diletakkan setelah りんご を.`,valid:[`りんごを三つください`],categories:[`number`,`n5`]},{id:113,focus:`wh5n-9k4`,prompt:`Tolong beri saya empat buah apel.`,tokens:[{jp:`りんご`,rom:`ringo`},{jp:`を`,rom:`o`},{jp:`四つ`,rom:`yottsu`},{jp:`ください`,rom:`kudasai`}],tip:`Kata bilangan dapat diletakkan setelah りんご を.`,valid:[`りんごを四つください`],categories:[`number`,`n5`]},{id:114,focus:`wfis-9k4`,prompt:`Tolong beri saya lima buah apel.`,tokens:[{jp:`りんご`,rom:`ringo`},{jp:`を`,rom:`o`},{jp:`五つ`,rom:`itsutsu`},{jp:`ください`,rom:`kudasai`}],tip:`Kata bilangan dapat diletakkan setelah りんご を.`,valid:[`りんごを五つください`],categories:[`number`,`n5`]},{id:115,focus:`wu73-9kp-9l7`,prompt:`Saya suka makan.`,tokens:[{jp:`食べる`,rom:`taberu`},{jp:`こと`,rom:`koto`},{jp:`が`,rom:`ga`},{jp:`好きです`,rom:`suki desu`}],tip:`Bentuk kamus kata kerja + こと menyatakan sebuah kegiatan.`,valid:[`食べることが好きです`],categories:[`verb`,`n5`]},{id:116,focus:`wu7m-9kw`,prompt:`Saya suka minum.`,tokens:[{jp:`飲む`,rom:`nomu`},{jp:`こと`,rom:`koto`},{jp:`が`,rom:`ga`},{jp:`好きです`,rom:`suki desu`}],tip:`Bentuk kamus kata kerja + こと menyatakan sebuah kegiatan.`,valid:[`飲むことが好きです`],categories:[`verb`,`n5`]},{id:117,focus:`wre5-9kw`,prompt:`Saya suka membaca.`,tokens:[{jp:`読む`,rom:`yomu`},{jp:`こと`,rom:`koto`},{jp:`が`,rom:`ga`},{jp:`好きです`,rom:`suki desu`}],tip:`Bentuk kamus kata kerja + こと menyatakan sebuah kegiatan.`,valid:[`読むことが好きです`],categories:[`verb`,`n5`]},{id:118,focus:`wkc8-9jj`,prompt:`Saya suka menulis.`,tokens:[{jp:`書く`,rom:`kaku`},{jp:`こと`,rom:`koto`},{jp:`が`,rom:`ga`},{jp:`好きです`,rom:`suki desu`}],tip:`Bentuk kamus kata kerja + こと menyatakan sebuah kegiatan.`,valid:[`書くことが好きです`],categories:[`verb`,`n5`]},{id:119,focus:`wrxs-9l7`,prompt:`Saya suka berlari.`,tokens:[{jp:`走る`,rom:`hashiru`},{jp:`こと`,rom:`koto`},{jp:`が`,rom:`ga`},{jp:`好きです`,rom:`suki desu`}],tip:`Bentuk kamus kata kerja + こと menyatakan sebuah kegiatan.`,valid:[`走ることが好きです`],categories:[`verb`,`n5`]},{id:120,focus:`wsst-9j8`,prompt:`Tas ini berat.`,tokens:[{jp:`この`,rom:`kono`},{jp:`かばん`,rom:`kaban`},{jp:`は`,rom:`wa`},{jp:`重い`,rom:`omoi`},{jp:`です`,rom:`desu`}],tip:`Sebut benda dengan この, lalu は dan kata sifat.`,valid:[`このかばんは重いです`],categories:[`adj`,`n5`]},{id:121,focus:`ws8t-9j8`,prompt:`Tas ini ringan.`,tokens:[{jp:`この`,rom:`kono`},{jp:`かばん`,rom:`kaban`},{jp:`は`,rom:`wa`},{jp:`軽い`,rom:`karui`},{jp:`です`,rom:`desu`}],tip:`Sebut benda dengan この, lalu は dan kata sifat.`,valid:[`このかばんは軽いです`],categories:[`adj`,`n5`]},{id:122,focus:`whlz-9jh-9j8`,prompt:`Tas ini besar.`,tokens:[{jp:`この`,rom:`kono`},{jp:`かばん`,rom:`kaban`},{jp:`は`,rom:`wa`},{jp:`大きい`,rom:`ōkii`},{jp:`です`,rom:`desu`}],tip:`Sebut benda dengan この, lalu は dan kata sifat.`,valid:[`このかばんは大きいです`],categories:[`adj`,`n5`]},{id:123,focus:`wrxg-9j8`,prompt:`Tas ini merah.`,tokens:[{jp:`この`,rom:`kono`},{jp:`かばん`,rom:`kaban`},{jp:`は`,rom:`wa`},{jp:`赤い`,rom:`akai`},{jp:`です`,rom:`desu`}],tip:`Sebut benda dengan この, lalu は dan kata sifat.`,valid:[`このかばんは赤いです`],categories:[`adj`,`n5`]},{id:124,focus:`wk34-9jr-9j8`,prompt:`Tas ini baru.`,tokens:[{jp:`この`,rom:`kono`},{jp:`かばん`,rom:`kaban`},{jp:`は`,rom:`wa`},{jp:`新しい`,rom:`atarashii`},{jp:`です`,rom:`desu`}],tip:`Sebut benda dengan この, lalu は dan kata sifat.`,valid:[`このかばんは新しいです`],categories:[`adj`,`n5`]},{tokens:[{jp:`現金`,rom:`genkin`},{jp:`で`,rom:`de`},{jp:`払って`,rom:`haratte`},{jp:`もいいですか`,rom:`mo ii desu ka`}],focus:`wmwu-ssx`,prompt:`Bolehkah saya membayar secara tunai?`,tip:`Ubah 払う menjadi 払って, lalu tambahkan もいいですか untuk meminta izin dengan sopan.`,categories:[`n4a`,`n4`],id:125,valid:[`現金で払ってもいいですか`]},{tokens:[{jp:`急行`,rom:`kyūkō`},{jp:`に`,rom:`ni`},{jp:`乗った`,rom:`notta`},{jp:`ことがあります`,rom:`koto ga arimasu`}],focus:`wizp-qx8`,prompt:`Saya pernah naik kereta ekspres.`,tip:`Ceritakan sesuatu yang pernah kamu lakukan tanpa perlu menyebut waktu tertentu. 行く menjadi 行った.`,categories:[`n4b`,`n4`],id:126,valid:[`急行に乗ったことがあります`]},{tokens:[{jp:`会議`,rom:`kaigi`},{jp:`の`,rom:`no`},{jp:`前に`,rom:`mae ni`},{jp:`資料を`,rom:`shiryō o`},{jp:`読んでおきます`,rom:`yonde okimasu`}],focus:`wfmi-rjk`,prompt:`Saya akan membaca materi terlebih dahulu sebelum rapat. Awali dengan rapat.`,tip:`Lakukan sesuatu terlebih dahulu untuk keperluan berikutnya. 読んでおく menjadi 読んでおきます dalam bentuk sopan.`,categories:[`n4c`,`n4`],id:127,valid:[`会議の前に資料を読んでおきます`]},{tokens:[{jp:`体調`,rom:`taichō`},{jp:`が`,rom:`ga`},{jp:`悪い`,rom:`warui`},{jp:`ので`,rom:`node`},{jp:`休みます`,rom:`yasumimasu`}],focus:`wfo3-ren`,prompt:`Saya beristirahat karena kondisi badan saya kurang baik.`,tip:`Jelaskan keadaan yang menyebabkan tindakan berikutnya. Untuk kata benda dan sifat な, gunakan なので.`,categories:[`n4d`,`n4`],id:128,valid:[`体調が悪いので休みます`]},{tokens:[{jp:`明日`,rom:`ashita`},{jp:`までに`,rom:`made ni`},{jp:`申し込ま`,rom:`mōshikoma`},{jp:`なければなりません`,rom:`nakereba narimasen`}],focus:`wn5f-9jr-se4-9kw`,prompt:`Saya harus mendaftar paling lambat besok.`,tip:`Ganti い terakhir pada ない dengan ければなりません. Untuk する, hasilnya しなければなりません.`,categories:[`n4e`,`n4`],id:129,valid:[`明日までに申し込まなければなりません`]},{tokens:[{jp:`この`,rom:`kono`},{jp:`部屋`,rom:`heya`},{jp:`は`,rom:`wa`},{jp:`暗すぎて`,rom:`kurasugite`},{jp:`怖いです`,rom:`kowai desu`}],focus:`wiza-9j8`,prompt:`Kamar ini terlalu gelap sehingga terasa menakutkan.`,tip:`Tambahkan すぎる pada akar ます atau sifat tanpa akhiran い atau な. Nilainya melebihi yang dianggap wajar.`,categories:[`n4f`,`n4`],id:130,valid:[`この部屋は暗すぎて怖いです`]},{tokens:[{jp:`いつも`,rom:`itsumo`},{jp:`洗濯して`,rom:`sentaku shite`},{jp:`から`,rom:`kara`},{jp:`買い物に`,rom:`kaimono ni`},{jp:`行きます`,rom:`ikimasu`}],focus:`w9j8-9k4-9ky`,prompt:`Saya selalu pergi berbelanja setelah mencuci. Awali dengan “selalu”.`,tip:`Tindakan pertama harus selesai sebelum tindakan berikutnya dimulai.`,categories:[`n4g`,`n4`],id:131,valid:[`いつも洗濯してから買い物に行きます`]},{tokens:[{jp:`日程`,rom:`nittei`},{jp:`が`,rom:`ga`},{jp:`決まり`,rom:`kimari`},{jp:`次第`,rom:`shidai`},{jp:`連絡します`,rom:`renraku shimasu`}],focus:`wk4l-o3v`,prompt:`Saya akan menghubungi Anda segera setelah jadwal ditetapkan.`,tip:`Dalam bahasa kerja, tambahkan 次第 pada akar verba untuk menyatakan tindakan yang akan segera menyusul.`,categories:[`n3a`,`n3`],id:132,valid:[`日程が決まり次第連絡します`]},{tokens:[{jp:`ボランティア`,rom:`borantia`},{jp:`として`,rom:`to shite`},{jp:`活動に`,rom:`katsudō ni`},{jp:`参加しました`,rom:`sanka shimashita`}],focus:`w9ng-9nt-9o3-9mu-9lv-9lu`,prompt:`Saya mengikuti kegiatan itu sebagai sukarelawan. Awali dengan peran saya.`,tip:`Perkenalkan kedudukan atau kapasitas seseorang saat bertindak.`,categories:[`n3b`,`n3`],id:133,valid:[`ボランティアとして活動に参加しました`]},{tokens:[{jp:`私`,rom:`watashi`},{jp:`にとって`,rom:`ni totte`},{jp:`価格`,rom:`kakaku`},{jp:`より`,rom:`yori`},{jp:`性能`,rom:`seinō`},{jp:`が`,rom:`ga`},{jp:`大切です`,rom:`taisetsu desu`}],focus:`wizr-ph9`,prompt:`Bagi saya, kinerja lebih penting daripada harga. Awali dengan “bagi saya”.`,tip:`Gunakan untuk menyampaikan penilaian dari sudut pandang orang atau kelompok tertentu.`,categories:[`n3c`,`n3`],id:134,valid:[`私にとって価格より性能が大切です`]},{tokens:[{jp:`停電`,rom:`teiden`},{jp:`の`,rom:`no`},{jp:`せいで`,rom:`sei de`},{jp:`電車が`,rom:`densha ga`},{jp:`止まりました`,rom:`tomarimashita`}],focus:`wfvg-ttn`,prompt:`Gara-gara listrik padam, kereta berhenti.`,tip:`Gunakan untuk mengaitkan masalah dengan penyebabnya. Pola ini bisa terdengar menyalahkan.`,categories:[`n3d`,`n3`],id:135,valid:[`停電のせいで電車が止まりました`]},{tokens:[{jp:`話し合う`,rom:`hanashiau`},{jp:`たびに`,rom:`tabi ni`},{jp:`理解が`,rom:`rikai ga`},{jp:`深まります`,rom:`fukamarimasu`}],focus:`wrch-9jr-glk-9ja`,prompt:`Setiap kali berdiskusi, pemahaman semakin dalam.`,tip:`Nyatakan bahwa setiap kali kejadian pertama berlangsung, kejadian lain selalu mengikutinya.`,categories:[`n3e`,`n3`],id:136,valid:[`話し合うたびに理解が深まります`]},{tokens:[{jp:`この`,rom:`kono`},{jp:`説明は`,rom:`setsumei wa`},{jp:`具体的な`,rom:`gutaiteki na`},{jp:`わけではありません`,rom:`wake de wa arimasen`}],focus:`wg3b-fo3-nes`,prompt:`Belum bisa dibilang bahwa penjelasan ini konkret.`,tip:`Luruskan kesimpulan yang terlalu luas. Bisa juga dipakai untuk menolak alasan yang disangka orang lain.`,categories:[`n3f`,`n3`],id:137,valid:[`この説明は具体的なわけではありません`]},{tokens:[{jp:`難しいです。`,rom:`muzukashii desu`},{jp:`それでも`,rom:`sore demo`},{jp:`私は`,rom:`watashi wa`},{jp:`続けます`,rom:`tsuzukemasu`}],focus:`w9jx-9l8-9k7-9ky`,prompt:`Ini sulit. Meski begitu, saya akan melanjutkannya.`,tip:`Awali kalimat kedua dengan それでも jika tindakan tetap dilakukan meski ada hambatan.`,categories:[`n3g`,`n3`],id:138,valid:[`難しいです。それでも私は続けます`]},{focus:`vixo-9js-9l7`,tokens:[{jp:`人数`,rom:`Ninzuu`},{jp:`に応じて`,rom:`ni oojite`},{jp:`席`,rom:`seki`},{jp:`を`,rom:`o`},{jp:`増やします`,rom:`fuyashimasu`}],prompt:`Kami menambah kursi sesuai jumlah orang.`,categories:[`n2a`,`n2`],tip:`に応じて · Menyesuaikan dengan kebutuhan atau kondisi. 人数に応じて、席を増やします。 Kami akan menambah kursi sesuai jumlah orang.`,id:139,valid:[`人数に応じて席を増やします`]},{focus:`vg7a-kgg`,tokens:[{jp:`回答`,rom:`Kaitou`},{jp:`に基づいて`,rom:`ni motozuite`},{jp:`結果`,rom:`kekka`},{jp:`を`,rom:`o`},{jp:`分析した`,rom:`bunseki shita`}],prompt:`Kami menganalisis hasil berdasarkan jawaban.`,categories:[`n2b`,`n2`],tip:`に基づいて · Berdasarkan bukti atau landasan. 事実に基づいて記事を書いた。 Saya menulis artikel berdasarkan fakta.`,id:140,valid:[`回答に基づいて結果を分析した`]},{focus:`vfij-g99`,tokens:[{jp:`年齢`,rom:`Nenrei`},{jp:`を問わず`,rom:`o towazu`},{jp:`事前に`,rom:`jizen ni`},{jp:`予約してください`,rom:`yoyaku shite kudasai`}],prompt:`Berapa pun usia Anda, silakan pesan terlebih dahulu.`,categories:[`n2c`,`n2`],tip:`に先立って · Sebelum acara utama berlangsung. 開会式に先立って、写真を撮った。 Sebelum upacara pembukaan, kami berfoto.`,id:141,valid:[`年齢を問わず事前に予約してください`]},{focus:`vruk-g2t`,tokens:[{jp:`価格`,rom:`Kakaku`},{jp:`はともかく`,rom:`wa tomokaku`},{jp:`軽い`,rom:`karui`},{jp:`パソコン`,rom:`pasokon`},{jp:`を`,rom:`o`},{jp:`購入したい`,rom:`kounyuu shitai`}],prompt:`Terlepas dari harga, saya ingin membeli komputer ringan.`,categories:[`n2d`,`n2`],tip:`とはいえ · Mengakui fakta sambil membatasi kesimpulan. 春とはいえ、朝はまだ寒い。 Meski sudah musim semi, pagi masih dingin.`,id:142,valid:[`価格はともかく軽いパソコンを購入したい`]},{focus:`vi66-ixo`,tokens:[{jp:`急いで`,rom:`Isoide`},{jp:`対応`,rom:`taiou`},{jp:`せざるを得ない`,rom:`sezaru o enai`}],prompt:`Kami terpaksa segera menangani hal ini.`,categories:[`n2e`,`n2`],tip:`おそれがある · Memperingatkan risiko dalam informasi resmi. 川があふれるおそれがある。 Sungai berisiko meluap.`,id:143,valid:[`急いで対応せざるを得ない`]},{focus:`vi6m-g2t`,tokens:[{jp:`新しい`,rom:`Atarashii`},{jp:`制度`,rom:`seido`},{jp:`を`,rom:`o`},{jp:`導入して以来`,rom:`dounyuu shite irai`},{jp:`ミス`,rom:`misu`},{jp:`が`,rom:`ga`},{jp:`減った`,rom:`hetta`}],prompt:`Sejak sistem baru diterapkan, kesalahan berkurang.`,categories:[`n2f`,`n2`],tip:`一方だ · Perubahan terus menuju satu arah. 物価は上がる一方だ。 Harga barang terus naik.`,id:144,valid:[`新しい制度を導入して以来ミスが減った`]},{focus:`vr63-r8j`,tokens:[{jp:`同じ`,rom:`Onaji`},{jp:`資料`,rom:`shiryou`},{jp:`を`,rom:`o`},{jp:`読んだものの`,rom:`yonda monono`},{jp:`見解`,rom:`kenkai`},{jp:`は`,rom:`wa`},{jp:`異なった`,rom:`kotonatta`}],prompt:`Meski membaca dokumen yang sama, pandangan mereka berbeda.`,categories:[`n2g`,`n2`],tip:`ものの · Mengakui fakta lalu menyampaikan kendala. 買ったものの使い方が分からない。 Sudah saya beli, tetapi saya belum tahu cara memakainya.`,id:145,valid:[`同じ資料を読んだものの見解は異なった`]},{focus:`vjzz-od2`,tokens:[{jp:`現状`,rom:`Genjou`},{jp:`を踏まえて`,rom:`o fumaete`},{jp:`政策`,rom:`seisaku`},{jp:`を`,rom:`o`},{jp:`見直す`,rom:`minaosu`}],prompt:`Meninjau kebijakan dengan mempertimbangkan situasi saat ini.`,categories:[`n1a`,`n1`],tip:`を踏まえて · Mempertimbangkan hasil atau pengalaman terdahulu. 反省点を踏まえて計画を練り直す。 Kami menyusun ulang rencana dengan mempertimbangkan hasil evaluasi.`,id:146,valid:[`現状を踏まえて政策を見直す`]},{focus:`vi5l-kjf`,tokens:[{jp:`本日`,rom:`Honjitsu`},{jp:`をもって`,rom:`o motte`},{jp:`一次`,rom:`ichiji`},{jp:`審査`,rom:`shinsa`},{jp:`を`,rom:`o`},{jp:`終了します`,rom:`shuuryou shimasu`}],prompt:`Seleksi tahap pertama berakhir hari ini.`,categories:[`n1b`,`n1`],tip:`をもって · Menandai batas akhir secara resmi. 本日をもって受付を終了します。 Pendaftaran kami tutup terhitung mulai akhir hari ini.`,id:147,valid:[`本日をもって一次審査を終了します`]},{focus:`vsgz-jsq`,tokens:[{jp:`現場`,rom:`Genba`},{jp:`との`,rom:`to no`},{jp:`連携`,rom:`renkei`},{jp:`あっての`,rom:`atte no`},{jp:`成果`,rom:`seika`},{jp:`だ`,rom:`da`}],prompt:`Hasil ini tercapai berkat kerja sama dengan tim lapangan.`,categories:[`n1c`,`n1`],tip:`あっての · Keberhasilan hanya mungkin berkat suatu landasan. 皆様の支えあっての成功です。 Keberhasilan ini hanya mungkin berkat dukungan Anda semua.`,id:148,valid:[`現場との連携あっての成果だ`]},{focus:`vjco-iyd`,tokens:[{jp:`この`,rom:`Kono`},{jp:`方針`,rom:`houshin`},{jp:`には`,rom:`ni wa`},{jp:`懸念`,rom:`kenen`},{jp:`を禁じ得ない`,rom:`o kinji enai`}],prompt:`Saya tidak bisa menahan kekhawatiran terhadap kebijakan ini.`,categories:[`n1d`,`n1`],tip:`を禁じ得ない · Tidak bisa menahan perasaan yang kuat. その知らせに驚きを禁じ得なかった。 Saya tak bisa menyembunyikan keterkejutan saat mendengar kabar itu.`,id:149,valid:[`この方針には懸念を禁じ得ない`]},{focus:`vlpz-fht`,tokens:[{jp:`混乱`,rom:`Konran`},{jp:`が`,rom:`ga`},{jp:`収まる`,rom:`osamaru`},{jp:`や否や`,rom:`ya inaya`},{jp:`会議`,rom:`kaigi`},{jp:`が`,rom:`ga`},{jp:`再開された`,rom:`saikai sareta`}],prompt:`Begitu kekacauan mereda, rapat dimulai kembali.`,categories:[`n1e`,`n1`],tip:`が早いか · Tindakan kedua terjadi nyaris serentak. ベルが鳴るが早いか生徒が飛び出した。 Begitu bel berbunyi, murid-murid langsung berhamburan keluar.`,id:150,valid:[`混乱が収まるや否や会議が再開された`]},{focus:`vfij-j7v`,tokens:[{jp:`事態`,rom:`Jitai`},{jp:`の`,rom:`no`},{jp:`悪化`,rom:`akka`},{jp:`で`,rom:`de`},{jp:`撤退`,rom:`tettai`},{jp:`を余儀なくされた`,rom:`o yogi naku sareta`}],prompt:`Memburuknya situasi memaksa kami mundur.`,categories:[`n1f`,`n1`],tip:`を余儀なくされる · Terpaksa melakukan sesuatu karena keadaan. 大雨で試合は中止を余儀なくされた。 Pertandingan terpaksa dibatalkan karena hujan deras.`,id:151,valid:[`事態の悪化で撤退を余儀なくされた`]},{focus:`vkdo-ru2`,tokens:[{jp:`変化`,rom:`Henka`},{jp:`を経て`,rom:`o hete`},{jp:`文化`,rom:`bunka`},{jp:`の`,rom:`no`},{jp:`本質`,rom:`honshitsu`},{jp:`が`,rom:`ga`},{jp:`見えてきた`,rom:`miete kita`}],prompt:`Setelah melalui perubahan, inti budaya mulai terlihat.`,categories:[`n1g`,`n1`],tip:`ならでは · Keistimewaan yang khas dan unik. 地元ならではの味を楽しんだ。 Saya menikmati cita rasa khas daerah itu.`,id:152,valid:[`変化を経て文化の本質が見えてきた`]}],f={},ee={0:{ex:`ノートパソコンを使います。`,translation:`Saya memakai laptop.`,id:`laptop`,rom:`nōto pasokon`},1:{ex:`携帯電話はどこですか。`,translation:`Di mana ponselnya?`,id:`phone`,rom:`keitai denwa`},2:{ex:`スマホで写真を撮ります。`,translation:`Saya memotret dengan ponsel pintar.`,id:`smart`},3:{ex:`パソコンで勉強します。`,translation:`Saya belajar menggunakan komputer.`,id:`pc`},4:{ex:`毎晩テレビを見ます。`,translation:`Saya menonton televisi setiap malam.`,id:`tv`},5:{ex:`これは新しいカメラです。`,translation:`Ini kamera baru.`,id:`camera`},6:{ex:`タブレットで本を読みます。`,translation:`Saya membaca buku di tablet.`,id:`tab`},7:{ex:`充電器を貸してください。`,translation:`Tolong pinjamkan pengisi daya.`,id:`charger`},8:{ex:`イヤホンで音楽を聞きます。`,translation:`Saya mendengarkan musik dengan earphone.`,id:`ear`},9:{ex:`このキーボードは軽いです。`,translation:`Papan ketik ini ringan.`,id:`keyboard`},10:{ex:`マウスを買いました。`,translation:`Saya membeli tetikus.`,id:`mouse`},11:{ex:`リモコンを取ってください。`,translation:`Tolong ambilkan remot.`,id:`remote`},12:{ex:`電池を交換します。`,translation:`Saya mengganti baterai.`,id:`battery`},13:{ex:`プリンターに紙を入れます。`,translation:`Saya memasukkan kertas ke printer.`,id:`printer`},14:{ex:`このスピーカーは小さいです。`,translation:`Pengeras suara ini kecil.`,id:`speaker`},15:{ex:`テーブルの上に本があります。`,translation:`Ada buku di atas meja.`,id:`table`},16:{ex:`椅子に座ります。`,translation:`Saya duduk di kursi.`,id:`chair`},17:{ex:`時計を見ます。`,translation:`Saya melihat jam.`,id:`clock`},18:{ex:`鏡を見ます。`,translation:`Saya bercermin.`,id:`mirror`},19:{ex:`ベッドで寝ます。`,translation:`Saya tidur di tempat tidur.`,id:`bed`},20:{ex:`冷蔵庫に水があります。`,translation:`Ada air di dalam kulkas.`,id:`fridge`},21:{ex:`洗濯機を使います。`,translation:`Saya memakai mesin cuci.`,id:`washer`},22:{ex:`エアコンをつけます。`,translation:`Saya menyalakan AC.`,id:`ac`},23:{ex:`ドアを閉めてください。`,translation:`Tolong tutup pintunya.`,id:`door`},24:{ex:`窓を開けます。`,translation:`Saya membuka jendela.`,id:`window`},25:{ex:`鍵が見つかりません。`,translation:`Saya tidak bisa menemukan kunci.`,id:`key`},26:{ex:`お皿を洗います。`,translation:`Saya mencuci piring.`,id:`plate`},27:{ex:`コップに水を入れます。`,translation:`Saya menuangkan air ke dalam gelas.`,id:`cup`},28:{ex:`スプーンで食べます。`,translation:`Saya makan dengan sendok.`,id:`spoon`},29:{ex:`箸を使います。`,translation:`Saya menggunakan sumpit.`,id:`chop`},30:{ex:`本を読みます。`,translation:`Saya membaca buku.`,id:`book`},31:{ex:`鉛筆で書きます。`,translation:`Saya menulis dengan pensil.`,id:`pencil`},32:{ex:`このペンは青いです。`,translation:`Pena ini biru.`,id:`pen`},33:{ex:`ノートに名前を書きます。`,translation:`Saya menulis nama di buku catatan.`,id:`note`},34:{ex:`消しゴムを貸してください。`,translation:`Tolong pinjamkan penghapus.`,id:`eraser`},35:{ex:`定規で線を引きます。`,translation:`Saya menarik garis dengan penggaris.`,id:`ruler`},36:{ex:`かばんに本を入れます。`,translation:`Saya memasukkan buku ke dalam tas.`,id:`bag`},37:{ex:`紙を一枚ください。`,translation:`Tolong beri saya selembar kertas.`,id:`paper`},38:{ex:`筆箱を開けます。`,translation:`Saya membuka kotak pensil.`,id:`case`},39:{ex:`辞書で調べます。`,translation:`Saya mencarinya di kamus.`,id:`dictionary`},40:{ex:`教科書を開いてください。`,translation:`Silakan buka buku pelajaran.`,id:`textbook`},41:{ex:`はさみで紙を切ります。`,translation:`Saya memotong kertas dengan gunting.`,id:`scissors`},42:{ex:`のりで紙を貼ります。`,translation:`Saya menempelkan kertas dengan lem.`,id:`glue`},43:{ex:`机の上にペンがあります。`,translation:`Ada pena di atas meja belajar.`,id:`desk`},44:{ex:`先生が黒板に書きます。`,translation:`Guru menulis di papan tulis.`,id:`board`},45:{ex:`二つのカメラを比べます。`,translation:`Saya membandingkan dua kamera.`,id:`compare`},46:{ex:`パソコンと携帯を比べました。`,translation:`Saya sudah membandingkan komputer dan ponsel.`,id:`compared`},47:{ex:`このペンを選びます。`,translation:`Saya memilih pena ini.`,id:`choose`},48:{ex:`二つから選べます。`,translation:`Saya bisa memilih dari dua pilihan.`,id:`can`},49:{ex:`選べるなら、これにします。`,translation:`Kalau bisa memilih, saya pilih yang ini.`,id:`ifcan`,rom:`eraberu nara`},50:{ex:`あなたの本はどちらですか。`,translation:`Yang mana buku milikmu di antara keduanya?`,id:`which`,rom:`dochira desu ka`},51:{ex:`じゃあ、これにします。`,translation:`Kalau begitu, saya pilih yang ini.`,id:`this`,rom:`kore ni shimasu`},52:{ex:`日本語が好きです。`,translation:`Saya suka bahasa Jepang.`,id:`like`,rom:`suki desu`},53:{ex:`新しいかばんが欲しいです。`,translation:`Saya ingin punya tas baru.`,id:`want`,rom:`hoshii desu`},54:{ex:`この本はいくらですか。`,translation:`Berapa harga buku ini?`,id:`howmuch`,rom:`ikura desu ka`},55:{ex:`これをください。`,translation:`Tolong beri saya yang ini.`,id:`give`},56:{ex:`トイレはどこですか。`,translation:`Di mana toilet?`,id:`where`,rom:`doko desu ka`},57:{ex:`すみません、駅はどこですか。`,translation:`Permisi, di mana stasiunnya?`,id:`sorry`},58:{ex:`どうもありがとうございます。`,translation:`Terima kasih banyak.`,id:`thanks`,rom:`arigatō gozaimasu`},59:{ex:`ペンを貸してください。`,translation:`Tolong pinjamkan pena.`,id:`borrow`,rom:`kashite kudasai`},60:{ex:`パソコンケースに入れました。`,translation:`Saya memasukkannya ke dalam tas laptop.`,id:`w9n5-9ml-9mb-9o3-9m9-9oc-9mh`,rom:`pasokon kēsu`},61:{ex:`画面を見てください。`,translation:`Silakan lihat layar.`,id:`wn5n-twi`},62:{ex:`モニターを使います。`,translation:`Saya menggunakan monitor.`,id:`w9nm-9mz-9mn-9oc`},63:{ex:`マイクを使います。`,translation:`Saya menggunakan mikrofon.`,id:`w9ni-9lw-9m7`},64:{ex:`ヘッドホンを使います。`,translation:`Saya menggunakan headphone.`,id:`w9nc-9mr-9mx-9nf-9o3`},65:{ex:`ケーブルを使います。`,translation:`Saya menggunakan kabel.`,id:`w9m9-9oc-9na-9nv`},66:{ex:`コンセントはどこですか。`,translation:`Di mana stopkontaknya?`,id:`w9mb-9o3-9mj-9o3-9mw`},67:{ex:`プラグを使います。`,translation:`Saya menggunakan steker.`,id:`w9nb-9nt-9m8`},68:{ex:`延長コードを使います。`,translation:`Saya menggunakan kabel sambungan.`,id:`wira-tiv-9mb-9oc-9mx`},69:{ex:`電源を入れます。`,translation:`Saya menyalakan perangkat.`,id:`wttn-lu8`},70:{ex:`スイッチを使います。`,translation:`Saya menggunakan sakelar.`,id:`w9mh-9lw-9mr-9mp`},71:{ex:`このボタンを押してください。`,translation:`Silakan tekan tombol ini.`,id:`w9ng-9mn-9o3`},72:{ex:`ルーターを使います。`,translation:`Saya menggunakan router.`,id:`w9nv-9oc-9mn-9oc`},73:{ex:`モデムを使います。`,translation:`Saya menggunakan modem.`,id:`w9nm-9mv-9nk`},74:{ex:`ゲーム機を使います。`,translation:`Saya menggunakan konsol gim.`,id:`w9ma-9oc-9nk-l0f`},75:{ex:`ラジオを使います。`,translation:`Saya menggunakan radio.`},76:{ex:`ビデオカメラを使います。`,translation:`Saya menggunakan kamera video.`},77:{ex:`プロジェクターを使います。`,translation:`Saya menggunakan proyektor.`},78:{ex:`スキャナーを使います。`,translation:`Saya menggunakan pemindai.`},79:{ex:`メモリーカードを使います。`,translation:`Saya menggunakan kartu memori.`},80:{ex:`電卓を使います。`,translation:`Saya menggunakan kalkulator.`},81:{ex:`イヤホンジャックを使います。`,translation:`Saya menggunakan soket earphone.`,rom:`iyahon jakku`},82:{ex:`デジタル時計を使います。`,translation:`Saya menggunakan jam digital.`},83:{ex:`目覚まし時計を使います。`,translation:`Saya menggunakan jam beker.`},84:{ex:`懐中電灯を使います。`,translation:`Saya menggunakan senter.`},85:{ex:`新しい電球に替えました。`,translation:`Saya menggantinya dengan bola lampu baru.`},86:{ex:`電気を使います。`,translation:`Saya menggunakan listrik.`},87:{ex:`太陽電池を使います。`,translation:`Saya menggunakan sel surya.`,rom:`taiyō denchi`},88:{ex:`アンテナを使います。`,translation:`Saya menggunakan antena.`},89:{ex:`音が聞こえます。`,translation:`Saya mendengar suara.`},90:{ex:`メールを確認します。`,translation:`Saya memeriksa surel.`},91:{ex:`アドレスを確認します。`,translation:`Saya memeriksa alamat surel.`},92:{ex:`パスワードを確認します。`,translation:`Saya memeriksa kata sandi.`},93:{ex:`アカウントを確認します。`,translation:`Saya memeriksa akun.`},94:{ex:`ユーザー名を確認します。`,translation:`Saya memeriksa nama pengguna.`},95:{ex:`設定を確認します。`,translation:`Saya memeriksa pengaturan.`},96:{ex:`通知を確認します。`,translation:`Saya memeriksa notifikasi.`},97:{ex:`画質を確認します。`,translation:`Saya memeriksa kualitas gambar.`},98:{ex:`音量を確認します。`,translation:`Saya memeriksa volume suara.`},99:{ex:`番号を確認します。`,translation:`Saya memeriksa nomor.`},100:{ex:`電話番号を確認します。`,translation:`Saya memeriksa nomor telepon.`,rom:`denwa bangō`},101:{ex:`電波が弱いです。`,translation:`Sinyalnya lemah.`},102:{ex:`接続を確認してください。`,translation:`Tolong periksa koneksinya.`},103:{ex:`速度を確認します。`,translation:`Saya memeriksa kecepatan.`},104:{ex:`容量を確認します。`,translation:`Saya memeriksa kapasitas.`},105:{ex:`履歴を確認します。`,translation:`Saya memeriksa riwayat.`},106:{ex:`情報を確認します。`,translation:`Saya memeriksa informasi.`},107:{ex:`記事を確認します。`,translation:`Saya memeriksa artikel.`},108:{ex:`投稿を確認します。`,translation:`Saya memeriksa unggahan.`},109:{ex:`コメントを確認します。`,translation:`Saya memeriksa komentar.`},110:{ex:`メッセージを確認します。`,translation:`Saya memeriksa pesan.`},111:{ex:`リンクを確認します。`,translation:`Saya memeriksa tautan.`},112:{ex:`画像を確認します。`,translation:`Saya memeriksa gambar digital.`},113:{ex:`動画を確認します。`,translation:`Saya memeriksa video.`},114:{ex:`音声を確認します。`,translation:`Saya memeriksa audio.`},115:{ex:`ファイルを開きます。`,translation:`Saya membuka berkas.`},116:{ex:`フォルダーを開きます。`,translation:`Saya membuka folder.`},117:{ex:`ブラウザーを開きます。`,translation:`Saya membuka peramban.`},118:{ex:`アプリを開きます。`,translation:`Saya membuka aplikasi.`},119:{ex:`ページを開きます。`,translation:`Saya membuka halaman.`},120:{ex:`サイトを開きます。`,translation:`Saya membuka situs web.`},121:{ex:`ブログを開きます。`,translation:`Saya membuka blog.`},122:{ex:`地図を開きます。`,translation:`Saya membuka peta.`},123:{ex:`メニューを開きます。`,translation:`Saya membuka menu.`},124:{ex:`チャットを開きます。`,translation:`Saya membuka obrolan daring.`},125:{ex:`インターネットが必要です。`,translation:`Saya membutuhkan internet.`},126:{ex:`ネットワークが必要です。`,translation:`Saya membutuhkan jaringan.`},127:{ex:`ソフトが必要です。`,translation:`Saya membutuhkan perangkat lunak.`},128:{ex:`データが必要です。`,translation:`Saya membutuhkan data.`},129:{ex:`許可が必要です。`,translation:`Saya membutuhkan izin.`},130:{ex:`登録が必要です。`,translation:`Saya membutuhkan pendaftaran.`},131:{ex:`更新が必要です。`,translation:`Saya membutuhkan pembaruan.`},132:{ex:`検索が必要です。`,translation:`Saya membutuhkan pencarian.`},133:{ex:`翻訳が必要です。`,translation:`Saya membutuhkan terjemahan.`},134:{ex:`保存が必要です。`,translation:`Saya membutuhkan penyimpanan.`},135:{ex:`充電が必要です。`,translation:`Saya membutuhkan pengisian daya.`},136:{ex:`再起動が必要です。`,translation:`Saya membutuhkan mulai ulang perangkat.`},137:{ex:`家に庭があります。`,translation:`Di rumah ada kebun.`},138:{ex:`玄関で靴を脱ぎます。`,translation:`Saya melepas sepatu di pintu masuk rumah.`},139:{ex:`階段を上ります。`,translation:`Saya naik tangga.`},140:{ex:`家に廊下があります。`,translation:`Di rumah ada koridor.`},141:{ex:`家に台所があります。`,translation:`Di rumah ada dapur.`},142:{ex:`家に居間があります。`,translation:`Di rumah ada ruang keluarga.`},143:{ex:`家に寝室があります。`,translation:`Di rumah ada kamar tidur.`},144:{ex:`家に浴室があります。`,translation:`Di rumah ada kamar mandi.`},145:{ex:`家にトイレがあります。`,translation:`Di rumah ada toilet.`},146:{ex:`家に洗面所があります。`,translation:`Di rumah ada ruang cuci muka.`},147:{ex:`家にベランダがあります。`,translation:`Di rumah ada balkon.`},148:{ex:`屋根の上に猫がいます。`,translation:`Ada kucing di atas atap.`},149:{ex:`壁に時計があります。`,translation:`Ada jam di dinding.`},150:{ex:`床を掃除します。`,translation:`Saya membersihkan lantai.`},151:{ex:`この部屋は天井が高いです。`,translation:`Langit-langit kamar ini tinggi.`},152:{ex:`家に畳があります。`,translation:`Di rumah ada tikar tatami.`},153:{ex:`家に押し入れがあります。`,translation:`Di rumah ada lemari dinding.`},154:{ex:`家に家具があります。`,translation:`Di rumah ada perabot.`},155:{ex:`家にソファーがあります。`,translation:`Di rumah ada sofa.`},156:{ex:`家に棚があります。`,translation:`Di rumah ada rak.`},157:{ex:`家に本棚があります。`,translation:`Di rumah ada rak buku.`},158:{ex:`家に引き出しがあります。`,translation:`Di rumah ada laci.`},159:{ex:`たんすに服をしまいます。`,translation:`Saya menyimpan pakaian di lemari.`},160:{ex:`朝、カーテンを開けます。`,translation:`Pagi hari saya membuka tirai.`},161:{ex:`家にじゅうたんがあります。`,translation:`Di rumah ada karpet.`},162:{ex:`家に布団があります。`,translation:`Di rumah ada kasur futon.`},163:{ex:`家に枕があります。`,translation:`Di rumah ada bantal.`},164:{ex:`毛布をもう一枚ください。`,translation:`Tolong beri saya satu selimut lagi.`},165:{ex:`家にシーツがあります。`,translation:`Di rumah ada seprai.`},166:{ex:`家にクッションがあります。`,translation:`Di rumah ada bantal sofa.`},167:{ex:`家にランプがあります。`,translation:`Di rumah ada lampu.`},168:{ex:`家に扇風機があります。`,translation:`Di rumah ada kipas angin.`},169:{ex:`家に掃除機があります。`,translation:`Di rumah ada pengisap debu.`},170:{ex:`家にごみ箱があります。`,translation:`Di rumah ada tempat sampah.`},171:{ex:`家にほうきがあります。`,translation:`Di rumah ada sapu.`},172:{ex:`家にバケツがあります。`,translation:`Di rumah ada ember.`},173:{ex:`家に雑巾があります。`,translation:`Di rumah ada kain lap.`},174:{ex:`家に洗剤があります。`,translation:`Di rumah ada detergen.`},175:{ex:`家に石鹸があります。`,translation:`Di rumah ada sabun.`},176:{ex:`家に歯ブラシがあります。`,translation:`Di rumah ada sikat gigi.`},177:{ex:`家に歯磨き粉があります。`,translation:`Di rumah ada pasta gigi.`},178:{ex:`家にタオルがあります。`,translation:`Di rumah ada handuk.`},179:{ex:`家にシャンプーがあります。`,translation:`Di rumah ada sampo.`},180:{ex:`家にドライヤーがあります。`,translation:`Di rumah ada pengering rambut.`},181:{ex:`家にシャワーがあります。`,translation:`Di rumah ada pancuran mandi.`},182:{ex:`家に蛇口があります。`,translation:`Di rumah ada keran.`},183:{ex:`家に洗面台があります。`,translation:`Di rumah ada wastafel.`},184:{ex:`家にアイロンがあります。`,translation:`Di rumah ada setrika.`},185:{ex:`家にハンガーがあります。`,translation:`Di rumah ada gantungan baju.`},186:{ex:`家にスリッパがあります。`,translation:`Di rumah ada sandal rumah.`},187:{ex:`家に花瓶があります。`,translation:`Di rumah ada vas bunga.`},188:{ex:`家に置物があります。`,translation:`Di rumah ada pajangan.`},189:{ex:`台所に鍋があります。`,translation:`Di dapur ada panci.`},190:{ex:`台所にフライパンがあります。`,translation:`Di dapur ada wajan.`},191:{ex:`台所に包丁があります。`,translation:`Di dapur ada pisau dapur.`},192:{ex:`台所にまな板があります。`,translation:`Di dapur ada talenan.`},193:{ex:`台所にやかんがあります。`,translation:`Di dapur ada cerek.`},194:{ex:`台所に炊飯器があります。`,translation:`Di dapur ada penanak nasi.`},195:{ex:`台所に電子レンジがあります。`,translation:`Di dapur ada microwave.`},196:{ex:`台所にオーブンがあります。`,translation:`Di dapur ada oven.`},197:{ex:`台所にトースターがあります。`,translation:`Di dapur ada pemanggang roti.`},198:{ex:`台所にミキサーがあります。`,translation:`Di dapur ada blender.`},199:{ex:`台所にコンロがあります。`,translation:`Di dapur ada kompor.`},200:{ex:`台所に流し台があります。`,translation:`Di dapur ada bak cuci piring.`},201:{ex:`台所に冷凍庫があります。`,translation:`Di dapur ada lemari pembeku.`},202:{ex:`台所に食器があります。`,translation:`Di dapur ada peralatan makan.`},203:{ex:`台所に食器棚があります。`,translation:`Di dapur ada lemari piring.`},204:{ex:`台所に茶碗があります。`,translation:`Di dapur ada mangkuk nasi.`},205:{ex:`台所にお椀があります。`,translation:`Di dapur ada mangkuk sup.`},206:{ex:`台所に丼があります。`,translation:`Di dapur ada mangkuk besar.`},207:{ex:`台所にフォークがあります。`,translation:`Di dapur ada garpu.`},208:{ex:`台所にナイフがあります。`,translation:`Di dapur ada pisau makan.`},209:{ex:`台所におたまがあります。`,translation:`Di dapur ada sendok sayur.`},210:{ex:`台所にしゃもじがあります。`,translation:`Di dapur ada centong nasi.`},211:{ex:`台所にざるがあります。`,translation:`Di dapur ada saringan.`},212:{ex:`台所にボウルがあります。`,translation:`Di dapur ada mangkuk adonan.`},213:{ex:`台所にふたがあります。`,translation:`Di dapur ada tutup wadah.`},214:{ex:`台所に瓶があります。`,translation:`Di dapur ada botol kaca.`},215:{ex:`台所に缶があります。`,translation:`Di dapur ada kaleng.`},216:{ex:`台所に箱があります。`,translation:`Di dapur ada kotak.`},217:{ex:`台所に容器があります。`,translation:`Di dapur ada wadah.`},218:{ex:`台所に水筒があります。`,translation:`Di dapur ada botol minum.`},219:{ex:`台所にカップがあります。`,translation:`Di dapur ada cangkir.`},220:{ex:`台所にマグカップがあります。`,translation:`Di dapur ada mug.`},221:{ex:`台所に急須があります。`,translation:`Di dapur ada teko teh.`},222:{ex:`台所に湯飲みがあります。`,translation:`Di dapur ada cangkir teh Jepang.`},223:{ex:`台所にストローがあります。`,translation:`Di dapur ada sedotan.`},224:{ex:`台所にエプロンがあります。`,translation:`Di dapur ada celemek.`},225:{ex:`台所にスポンジがあります。`,translation:`Di dapur ada spons.`},226:{ex:`台所にラップがあります。`,translation:`Di dapur ada plastik pembungkus.`},227:{ex:`台所にアルミホイルがあります。`,translation:`Di dapur ada aluminium foil.`},228:{ex:`台所にはかりがあります。`,translation:`Di dapur ada timbangan.`},229:{ex:`台所に弁当箱があります。`,translation:`Di dapur ada kotak bekal.`},230:{ex:`学校でボールペンを使います。`,translation:`Saya memakai pulpen di sekolah.`},231:{ex:`学校で万年筆を使います。`,translation:`Saya memakai pulpen tinta di sekolah.`},232:{ex:`学校でシャープペンシルを使います。`,translation:`Saya memakai pensil mekanis di sekolah.`},233:{ex:`学校で色鉛筆を使います。`,translation:`Saya memakai pensil warna di sekolah.`},234:{ex:`学校で鉛筆削りを使います。`,translation:`Saya memakai rautan pensil di sekolah.`},235:{ex:`学校でマーカーを使います。`,translation:`Saya memakai spidol di sekolah.`},236:{ex:`学校でチョークを使います。`,translation:`Saya memakai kapur tulis di sekolah.`},237:{ex:`学校でホワイトボードを使います。`,translation:`Saya memakai papan tulis putih di sekolah.`},238:{ex:`学校でホッチキスを使います。`,translation:`Saya memakai stapler di sekolah.`},239:{ex:`学校でクリップを使います。`,translation:`Saya memakai klip kertas di sekolah.`},240:{ex:`学校でテープを使います。`,translation:`Saya memakai selotip di sekolah.`},241:{ex:`学校で封筒を使います。`,translation:`Saya memakai amplop di sekolah.`},242:{ex:`学校で絵の具を使います。`,translation:`Saya memakai cat lukis di sekolah.`},243:{ex:`学校で筆を使います。`,translation:`Saya memakai kuas di sekolah.`},244:{ex:`学校で下敷きを使います。`,translation:`Saya memakai alas tulis di sekolah.`},245:{ex:`学校で付箋を使います。`,translation:`Saya memakai kertas tempel di sekolah.`},246:{ex:`学校で手帳を使います。`,translation:`Saya memakai agenda di sekolah.`},247:{ex:`学校でメモを使います。`,translation:`Saya memakai catatan singkat di sekolah.`},248:{ex:`学校で画用紙を使います。`,translation:`Saya memakai kertas gambar di sekolah.`},249:{ex:`学校で折り紙を使います。`,translation:`Saya memakai kertas origami di sekolah.`},250:{ex:`学校でコンパスを使います。`,translation:`Saya memakai jangka di sekolah.`},251:{ex:`学校で分度器を使います。`,translation:`Saya memakai busur derajat di sekolah.`},252:{ex:`友達に手紙を書きます。`,translation:`Saya menulis surat untuk teman.`},253:{ex:`学校でランドセルを使います。`,translation:`Saya memakai tas sekolah Jepang di sekolah.`},254:{ex:`学校で学生証を使います。`,translation:`Saya memakai kartu pelajar di sekolah.`},255:{ex:`学校で名札を使います。`,translation:`Saya memakai tanda nama di sekolah.`},256:{ex:`学校で教材を使います。`,translation:`Saya memakai bahan ajar di sekolah.`},257:{ex:`学校で参考書を使います。`,translation:`Saya memakai buku referensi di sekolah.`},258:{ex:`学校で問題集を使います。`,translation:`Saya memakai buku latihan soal di sekolah.`},259:{ex:`教室で日本語を勉強します。`,translation:`Saya belajar bahasa Jepang di kelas.`},260:{ex:`図書室で本を借ります。`,translation:`Saya meminjam buku di perpustakaan sekolah.`},261:{ex:`体育館でバスケットボールをします。`,translation:`Saya bermain basket di gedung olahraga.`},262:{ex:`校庭でサッカーをします。`,translation:`Saya bermain sepak bola di halaman sekolah.`},263:{ex:`学校でロッカーを使います。`,translation:`Saya memakai loker di sekolah.`},264:{ex:`学校で黒板消しを使います。`,translation:`Saya memakai penghapus papan tulis di sekolah.`},265:{ex:`日本語を勉強しています。`,translation:`Saya sedang belajar bahasa Jepang.`,rom:`Nihongo`},266:{ex:`インドネシア語を勉強しています。`,translation:`Saya sedang belajar bahasa Indonesia.`,rom:`Indoneshiago`},267:{ex:`学校で英語を習いました。`,translation:`Saya belajar bahasa Inggris di sekolah.`},268:{ex:`中国語を勉強しています。`,translation:`Saya sedang belajar bahasa Mandarin.`},269:{ex:`韓国語を勉強しています。`,translation:`Saya sedang belajar bahasa Korea.`},270:{ex:`外国語を勉強しています。`,translation:`Saya sedang belajar bahasa asing.`},271:{ex:`国語を勉強しています。`,translation:`Saya sedang belajar bahasa Jepang sebagai mata pelajaran sekolah.`},272:{ex:`数学を勉強しています。`,translation:`Saya sedang belajar matematika.`},273:{ex:`算数を勉強しています。`,translation:`Saya sedang belajar aritmetika.`},274:{ex:`理科を勉強しています。`,translation:`Saya sedang belajar ilmu alam.`},275:{ex:`科学を勉強しています。`,translation:`Saya sedang belajar sains.`},276:{ex:`物理を勉強しています。`,translation:`Saya sedang belajar fisika.`},277:{ex:`生物学を勉強しています。`,translation:`Saya sedang belajar biologi.`},278:{ex:`歴史を勉強しています。`,translation:`Saya sedang belajar sejarah.`},279:{ex:`地理を勉強しています。`,translation:`Saya sedang belajar geografi.`},280:{ex:`経済学を勉強しています。`,translation:`Saya sedang belajar ilmu ekonomi.`},281:{ex:`文学を勉強しています。`,translation:`Saya sedang belajar sastra.`},282:{ex:`美術を勉強しています。`,translation:`Saya sedang belajar seni rupa.`},283:{ex:`音楽を勉強しています。`,translation:`Saya sedang belajar musik.`},284:{ex:`文法を勉強しています。`,translation:`Saya sedang belajar tata bahasa.`},285:{ex:`漢字を勉強しています。`,translation:`Saya sedang belajar kanji.`},286:{ex:`ひらがなを勉強しています。`,translation:`Saya sedang belajar hiragana.`},287:{ex:`カタカナを勉強しています。`,translation:`Saya sedang belajar katakana.`},288:{ex:`ローマ字を勉強しています。`,translation:`Saya sedang belajar romaji.`},289:{ex:`発音を勉強しています。`,translation:`Saya sedang belajar pelafalan.`},290:{ex:`会話を勉強しています。`,translation:`Saya sedang belajar percakapan.`},291:{ex:`単語を確認しましょう。`,translation:`Mari kita periksa kosakata.`},292:{ex:`この言葉を知っていますか。`,translation:`Apakah kamu tahu kata ini?`},293:{ex:`文字を確認しましょう。`,translation:`Mari kita periksa huruf.`},294:{ex:`意味を確認しましょう。`,translation:`Mari kita periksa arti.`},295:{ex:`読み方を確認しましょう。`,translation:`Mari kita periksa cara baca.`},296:{ex:`書き方を確認しましょう。`,translation:`Mari kita periksa cara menulis.`},297:{ex:`例文を確認しましょう。`,translation:`Mari kita periksa contoh kalimat.`},298:{ex:`文章を確認しましょう。`,translation:`Mari kita periksa teks.`},299:{ex:`作文を確認しましょう。`,translation:`Mari kita periksa karangan.`},300:{ex:`質問を確認しましょう。`,translation:`Mari kita periksa pertanyaan.`},301:{ex:`答えを確認しましょう。`,translation:`Mari kita periksa jawaban.`},302:{ex:`問題を確認しましょう。`,translation:`Mari kita periksa soal.`},303:{ex:`宿題を確認しましょう。`,translation:`Mari kita periksa pekerjaan rumah.`},304:{ex:`予定を確認しましょう。`,translation:`Mari kita periksa rencana.`},305:{ex:`時間割を確認しましょう。`,translation:`Mari kita periksa jadwal pelajaran.`},306:{ex:`成績を確認しましょう。`,translation:`Mari kita periksa nilai akademik.`},307:{ex:`点数を確認しましょう。`,translation:`Mari kita periksa skor.`},308:{ex:`いい経験でした。`,translation:`Itu pengalaman yang bagus.`},309:{ex:`明日は授業があります。`,translation:`Besok ada pelajaran.`},310:{ex:`明日は講義があります。`,translation:`Besok ada kuliah.`},311:{ex:`明日は試験があります。`,translation:`Besok ada ujian.`},312:{ex:`明日はテストがあります。`,translation:`Besok ada tes.`},313:{ex:`明日は練習があります。`,translation:`Besok ada latihan.`},314:{ex:`明日は発表があります。`,translation:`Besok ada presentasi.`},315:{ex:`明日は入学式があります。`,translation:`Besok ada upacara masuk sekolah.`},316:{ex:`明日は卒業式があります。`,translation:`Besok ada upacara kelulusan.`},317:{ex:`明日は遠足があります。`,translation:`Besok ada karyawisata.`},318:{ex:`明日は運動会があります。`,translation:`Besok ada festival olahraga.`},319:{ex:`今日はご飯を食べました。`,translation:`Hari ini saya makan nasi.`},320:{ex:`今日は白米を食べました。`,translation:`Hari ini saya makan nasi putih.`},321:{ex:`今日は玄米を食べました。`,translation:`Hari ini saya makan beras pecah kulit.`},322:{ex:`今日はおにぎりを食べました。`,translation:`Hari ini saya makan nasi kepal.`},323:{ex:`今日はおかゆを食べました。`,translation:`Hari ini saya makan bubur nasi.`},324:{ex:`今日は寿司を食べました。`,translation:`Hari ini saya makan sushi.`},325:{ex:`今日は刺身を食べました。`,translation:`Hari ini saya makan sashimi.`},326:{ex:`今日は天ぷらを食べました。`,translation:`Hari ini saya makan tempura.`},327:{ex:`今日は焼き鳥を食べました。`,translation:`Hari ini saya makan sate ayam Jepang.`},328:{ex:`今日は焼き魚を食べました。`,translation:`Hari ini saya makan ikan panggang.`},329:{ex:`今日は焼き肉を食べました。`,translation:`Hari ini saya makan daging panggang.`},330:{ex:`今日はすき焼きを食べました。`,translation:`Hari ini saya makan sukiyaki.`},331:{ex:`今日はお好み焼きを食べました。`,translation:`Hari ini saya makan okonomiyaki.`},332:{ex:`今日はたこ焼きを食べました。`,translation:`Hari ini saya makan takoyaki.`},333:{ex:`今日はカレーを食べました。`,translation:`Hari ini saya makan kari.`},334:{ex:`今日はチャーハンを食べました。`,translation:`Hari ini saya makan nasi goreng.`},335:{ex:`今日は牛丼を食べました。`,translation:`Hari ini saya makan nasi sapi Jepang.`},336:{ex:`今日は親子丼を食べました。`,translation:`Hari ini saya makan nasi ayam dan telur.`},337:{ex:`今日は弁当を食べました。`,translation:`Hari ini saya makan bekal makan.`},338:{ex:`今日は定食を食べました。`,translation:`Hari ini saya makan paket makanan.`},339:{ex:`今日はラーメンを食べました。`,translation:`Hari ini saya makan ramen.`},340:{ex:`今日はうどんを食べました。`,translation:`Hari ini saya makan mi udon.`},341:{ex:`今日はそばを食べました。`,translation:`Hari ini saya makan mi soba.`},342:{ex:`今日は焼きそばを食べました。`,translation:`Hari ini saya makan mi goreng Jepang.`},343:{ex:`今日はパスタを食べました。`,translation:`Hari ini saya makan pasta.`},344:{ex:`今日はスパゲッティを食べました。`,translation:`Hari ini saya makan spageti.`},345:{ex:`今日はパンを食べました。`,translation:`Hari ini saya makan roti.`},346:{ex:`今日は食パンを食べました。`,translation:`Hari ini saya makan roti tawar.`},347:{ex:`今日はサンドイッチを食べました。`,translation:`Hari ini saya makan roti lapis.`},348:{ex:`今日はハンバーガーを食べました。`,translation:`Hari ini saya makan hamburger.`},349:{ex:`今日はピザを食べました。`,translation:`Hari ini saya makan piza.`},350:{ex:`今日はサラダを食べました。`,translation:`Hari ini saya makan salad.`},351:{ex:`スープはまだ熱いです。`,translation:`Supnya masih panas.`},352:{ex:`朝、味噌汁を飲みます。`,translation:`Saya makan sup miso pada pagi hari.`},353:{ex:`餃子を作ります。`,translation:`Saya membuat pangsit Jepang.`},354:{ex:`今日は唐揚げを食べました。`,translation:`Hari ini saya makan ayam goreng karaage.`},355:{ex:`今日はコロッケを食べました。`,translation:`Hari ini saya makan kroket.`},356:{ex:`今日はオムレツを食べました。`,translation:`Hari ini saya makan omelet.`},357:{ex:`今日は卵焼きを食べました。`,translation:`Hari ini saya makan telur gulung.`},358:{ex:`今日は目玉焼きを食べました。`,translation:`Hari ini saya makan telur mata sapi.`},359:{ex:`今日は肉を食べました。`,translation:`Hari ini saya makan daging.`},360:{ex:`今日は牛肉を食べました。`,translation:`Hari ini saya makan daging sapi.`},361:{ex:`今日は鶏肉を食べました。`,translation:`Hari ini saya makan daging ayam.`},362:{ex:`今日は豚肉を食べました。`,translation:`Hari ini saya makan daging babi.`},363:{ex:`今日は羊肉を食べました。`,translation:`Hari ini saya makan daging domba.`},364:{ex:`今日は魚を食べました。`,translation:`Hari ini saya makan ikan.`},365:{ex:`今日は鮭を食べました。`,translation:`Hari ini saya makan salmon.`},366:{ex:`今日はまぐろを食べました。`,translation:`Hari ini saya makan tuna.`},367:{ex:`今日はえびを食べました。`,translation:`Hari ini saya makan udang.`},368:{ex:`今日はいかを食べました。`,translation:`Hari ini saya makan cumi-cumi.`},369:{ex:`今日はたこを食べました。`,translation:`Hari ini saya makan gurita.`},370:{ex:`今日はかにを食べました。`,translation:`Hari ini saya makan kepiting.`},371:{ex:`海岸で貝を拾いました。`,translation:`Saya memungut kerang di pantai.`},372:{ex:`今日は豆腐を食べました。`,translation:`Hari ini saya makan tahu.`},373:{ex:`今日は納豆を食べました。`,translation:`Hari ini saya makan kedelai fermentasi.`},374:{ex:`今日は卵を食べました。`,translation:`Hari ini saya makan telur.`},375:{ex:`今日はチーズを食べました。`,translation:`Hari ini saya makan keju.`},376:{ex:`今日はソーセージを食べました。`,translation:`Hari ini saya makan sosis.`},377:{ex:`今日はハムを食べました。`,translation:`Hari ini saya makan ham.`},378:{ex:`今日はお菓子を食べました。`,translation:`Hari ini saya makan camilan.`},379:{ex:`今日はケーキを食べました。`,translation:`Hari ini saya makan kue.`},380:{ex:`今日はアイスクリームを食べました。`,translation:`Hari ini saya makan es krim.`},381:{ex:`今日はクッキーを食べました。`,translation:`Hari ini saya makan kukis.`},382:{ex:`今日はチョコレートを食べました。`,translation:`Hari ini saya makan cokelat.`},383:{ex:`今日はプリンを食べました。`,translation:`Hari ini saya makan puding.`},384:{ex:`今日は団子を食べました。`,translation:`Hari ini saya makan kue beras bulat.`},385:{ex:`今日は餅を食べました。`,translation:`Hari ini saya makan mochi.`},386:{ex:`今日はせんべいを食べました。`,translation:`Hari ini saya makan kerupuk beras.`},387:{ex:`今日は飴を食べました。`,translation:`Hari ini saya makan permen.`},388:{ex:`今日はドーナツを食べました。`,translation:`Hari ini saya makan donat.`},389:{ex:`市場で果物を買いました。`,translation:`Saya membeli buah-buahan di pasar.`},390:{ex:`市場でりんごを買いました。`,translation:`Saya membeli apel di pasar.`},391:{ex:`市場でみかんを買いました。`,translation:`Saya membeli jeruk mandarin di pasar.`},392:{ex:`市場でオレンジを買いました。`,translation:`Saya membeli jeruk di pasar.`},393:{ex:`市場でバナナを買いました。`,translation:`Saya membeli pisang di pasar.`},394:{ex:`市場でいちごを買いました。`,translation:`Saya membeli stroberi di pasar.`},395:{ex:`市場でぶどうを買いました。`,translation:`Saya membeli anggur di pasar.`},396:{ex:`市場ですいかを買いました。`,translation:`Saya membeli semangka di pasar.`},397:{ex:`市場でメロンを買いました。`,translation:`Saya membeli melon di pasar.`},398:{ex:`市場で桃を買いました。`,translation:`Saya membeli persik di pasar.`},399:{ex:`市場で梨を買いました。`,translation:`Saya membeli pir di pasar.`},400:{ex:`市場で柿を買いました。`,translation:`Saya membeli kesemek di pasar.`},401:{ex:`市場でレモンを買いました。`,translation:`Saya membeli lemon di pasar.`},402:{ex:`市場でマンゴーを買いました。`,translation:`Saya membeli mangga di pasar.`},403:{ex:`市場でパイナップルを買いました。`,translation:`Saya membeli nanas di pasar.`},404:{ex:`市場でさくらんぼを買いました。`,translation:`Saya membeli ceri di pasar.`},405:{ex:`市場で梅を買いました。`,translation:`Saya membeli plum Jepang di pasar.`},406:{ex:`市場でアボカドを買いました。`,translation:`Saya membeli alpukat di pasar.`},407:{ex:`市場でココナッツを買いました。`,translation:`Saya membeli kelapa di pasar.`},408:{ex:`市場で野菜を買いました。`,translation:`Saya membeli sayuran di pasar.`},409:{ex:`市場で人参を買いました。`,translation:`Saya membeli wortel di pasar.`},410:{ex:`市場で大根を買いました。`,translation:`Saya membeli lobak putih di pasar.`},411:{ex:`市場で玉ねぎを買いました。`,translation:`Saya membeli bawang bombai di pasar.`},412:{ex:`市場でねぎを買いました。`,translation:`Saya membeli daun bawang di pasar.`},413:{ex:`市場でにんにくを買いました。`,translation:`Saya membeli bawang putih di pasar.`},414:{ex:`市場で生姜を買いました。`,translation:`Saya membeli jahe di pasar.`},415:{ex:`市場でじゃがいもを買いました。`,translation:`Saya membeli kentang di pasar.`},416:{ex:`市場でさつまいもを買いました。`,translation:`Saya membeli ubi jalar di pasar.`},417:{ex:`市場できゅうりを買いました。`,translation:`Saya membeli mentimun di pasar.`},418:{ex:`市場でトマトを買いました。`,translation:`Saya membeli tomat di pasar.`},419:{ex:`市場でなすを買いました。`,translation:`Saya membeli terung di pasar.`},420:{ex:`市場でキャベツを買いました。`,translation:`Saya membeli kol di pasar.`},421:{ex:`市場でレタスを買いました。`,translation:`Saya membeli selada di pasar.`},422:{ex:`市場でかぼちゃを買いました。`,translation:`Saya membeli labu di pasar.`},423:{ex:`市場で白菜を買いました。`,translation:`Saya membeli sawi putih di pasar.`},424:{ex:`市場でほうれん草を買いました。`,translation:`Saya membeli bayam di pasar.`},425:{ex:`市場でピーマンを買いました。`,translation:`Saya membeli paprika hijau di pasar.`},426:{ex:`市場でとうもろこしを買いました。`,translation:`Saya membeli jagung di pasar.`},427:{ex:`市場でブロッコリーを買いました。`,translation:`Saya membeli brokoli di pasar.`},428:{ex:`市場でもやしを買いました。`,translation:`Saya membeli taoge di pasar.`},429:{ex:`市場できのこを買いました。`,translation:`Saya membeli jamur di pasar.`},430:{ex:`市場で豆を買いました。`,translation:`Saya membeli kacang di pasar.`},431:{ex:`市場で大豆を買いました。`,translation:`Saya membeli kacang kedelai di pasar.`},432:{ex:`市場で枝豆を買いました。`,translation:`Saya membeli edamame di pasar.`},433:{ex:`市場で海苔を買いました。`,translation:`Saya membeli rumput laut kering di pasar.`},434:{ex:`市場でわかめを買いました。`,translation:`Saya membeli rumput laut wakame di pasar.`},435:{ex:`市場で米を買いました。`,translation:`Saya membeli beras di pasar.`},436:{ex:`市場で小麦粉を買いました。`,translation:`Saya membeli tepung terigu di pasar.`},437:{ex:`市場で砂糖を買いました。`,translation:`Saya membeli gula di pasar.`},438:{ex:`市場で塩を買いました。`,translation:`Saya membeli garam di pasar.`},439:{ex:`市場で胡椒を買いました。`,translation:`Saya membeli merica di pasar.`},440:{ex:`市場で醤油を買いました。`,translation:`Saya membeli kecap asin di pasar.`},441:{ex:`市場で味噌を買いました。`,translation:`Saya membeli pasta miso di pasar.`},442:{ex:`市場で酢を買いました。`,translation:`Saya membeli cuka di pasar.`},443:{ex:`市場で油を買いました。`,translation:`Saya membeli minyak di pasar.`},444:{ex:`市場で唐辛子を買いました。`,translation:`Saya membeli cabai di pasar.`},445:{ex:`市場でごまを買いました。`,translation:`Saya membeli wijen di pasar.`},446:{ex:`市場でバターを買いました。`,translation:`Saya membeli mentega di pasar.`},447:{ex:`市場で蜂蜜を買いました。`,translation:`Saya membeli madu di pasar.`},448:{ex:`市場でジャムを買いました。`,translation:`Saya membeli selai di pasar.`},449:{ex:`市場でソースを買いました。`,translation:`Saya membeli saus di pasar.`},450:{ex:`市場でマヨネーズを買いました。`,translation:`Saya membeli mayones di pasar.`},451:{ex:`市場でケチャップを買いました。`,translation:`Saya membeli saus tomat di pasar.`},452:{ex:`水を飲みたいです。`,translation:`Saya ingin minum air.`},453:{ex:`お湯を飲みたいです。`,translation:`Saya ingin minum air panas.`},454:{ex:`冷水を飲みたいです。`,translation:`Saya ingin minum air dingin.`},455:{ex:`お茶を飲みたいです。`,translation:`Saya ingin minum teh.`},456:{ex:`緑茶を飲みたいです。`,translation:`Saya ingin minum teh hijau.`},457:{ex:`紅茶を飲みたいです。`,translation:`Saya ingin minum teh hitam.`},458:{ex:`抹茶を飲みたいです。`,translation:`Saya ingin minum matcha.`},459:{ex:`麦茶を飲みたいです。`,translation:`Saya ingin minum teh jelai.`},460:{ex:`ウーロン茶を飲みたいです。`,translation:`Saya ingin minum teh oolong.`},461:{ex:`コーヒーを飲みたいです。`,translation:`Saya ingin minum kopi.`},462:{ex:`アイスコーヒーを飲みたいです。`,translation:`Saya ingin minum es kopi.`,rom:`aisu kōhī`},463:{ex:`カフェラテを飲みたいです。`,translation:`Saya ingin minum kopi latte.`},464:{ex:`ココアを飲みたいです。`,translation:`Saya ingin minum minuman kakao.`},465:{ex:`ジュースを飲みたいです。`,translation:`Saya ingin minum jus.`},466:{ex:`オレンジジュースを飲みたいです。`,translation:`Saya ingin minum jus jeruk.`,rom:`orenji jūsu`},467:{ex:`りんごジュースを飲みたいです。`,translation:`Saya ingin minum jus apel.`,rom:`ringo jūsu`},468:{ex:`朝ご飯の時に牛乳を飲みます。`,translation:`Saya minum susu sapi saat sarapan.`},469:{ex:`豆乳を飲みたいです。`,translation:`Saya ingin minum susu kedelai.`},470:{ex:`炭酸水を飲みたいです。`,translation:`Saya ingin minum air berkarbonasi.`},471:{ex:`コーラを飲みたいです。`,translation:`Saya ingin minum minuman kola.`},472:{ex:`レモネードを飲みたいです。`,translation:`Saya ingin minum limun.`},473:{ex:`スムージーを飲みたいです。`,translation:`Saya ingin minum smoothie.`},474:{ex:`スポーツドリンクを飲みたいです。`,translation:`Saya ingin minum minuman olahraga.`},475:{ex:`これは家族の写真です。`,translation:`Ini foto keluarga.`},476:{ex:`これは両親の写真です。`,translation:`Ini foto orang tua.`},477:{ex:`これは父の写真です。`,translation:`Ini foto ayah saya.`},478:{ex:`これは母の写真です。`,translation:`Ini foto ibu saya.`},479:{ex:`これは兄の写真です。`,translation:`Ini foto kakak laki-laki saya.`},480:{ex:`これは姉の写真です。`,translation:`Ini foto kakak perempuan saya.`},481:{ex:`これは弟の写真です。`,translation:`Ini foto adik laki-laki.`},482:{ex:`これは妹の写真です。`,translation:`Ini foto adik perempuan.`},483:{ex:`これは兄弟の写真です。`,translation:`Ini foto saudara kandung.`},484:{ex:`これは姉妹の写真です。`,translation:`Ini foto saudara perempuan.`},485:{ex:`これは祖父の写真です。`,translation:`Ini foto kakek saya.`},486:{ex:`これは祖母の写真です。`,translation:`Ini foto nenek saya.`},487:{ex:`これは祖父母の写真です。`,translation:`Ini foto kakek dan nenek.`},488:{ex:`これは孫の写真です。`,translation:`Ini foto cucu.`},489:{ex:`これはおじの写真です。`,translation:`Ini foto paman.`},490:{ex:`これはおばの写真です。`,translation:`Ini foto bibi.`},491:{ex:`これはいとこの写真です。`,translation:`Ini foto sepupu.`},492:{ex:`これは甥の写真です。`,translation:`Ini foto keponakan laki-laki.`},493:{ex:`これは姪の写真です。`,translation:`Ini foto keponakan perempuan.`},494:{ex:`これは夫の写真です。`,translation:`Ini foto suami saya.`},495:{ex:`これは妻の写真です。`,translation:`Ini foto istri saya.`},496:{ex:`これは息子の写真です。`,translation:`Ini foto anak laki-laki.`},497:{ex:`これは娘の写真です。`,translation:`Ini foto anak perempuan.`},498:{ex:`これは夫婦の写真です。`,translation:`Ini foto pasangan suami istri.`},499:{ex:`これは親戚の写真です。`,translation:`Ini foto kerabat.`},500:{ex:`これは赤ちゃんの写真です。`,translation:`Ini foto bayi.`},501:{ex:`これは子供の写真です。`,translation:`Ini foto anak-anak.`},502:{ex:`これは大人の写真です。`,translation:`Ini foto orang dewasa.`},503:{ex:`これは若者の写真です。`,translation:`Ini foto anak muda.`},504:{ex:`これは男の子の写真です。`,translation:`Ini foto anak lelaki.`},505:{ex:`これは女の子の写真です。`,translation:`Ini foto anak perempuan kecil.`},506:{ex:`これは男性の写真です。`,translation:`Ini foto pria.`},507:{ex:`これは女性の写真です。`,translation:`Ini foto wanita.`},508:{ex:`これは友達の写真です。`,translation:`Ini foto teman.`},509:{ex:`これは親友の写真です。`,translation:`Ini foto sahabat.`},510:{ex:`これは恋人の写真です。`,translation:`Ini foto kekasih.`},511:{ex:`これは彼氏の写真です。`,translation:`Ini foto pacar laki-laki.`},512:{ex:`これは彼女の写真です。`,translation:`Ini fotonya (perempuan).`},513:{ex:`これは近所の人の写真です。`,translation:`Ini foto tetangga.`,rom:`kinjo no hito`},514:{ex:`これは先輩の写真です。`,translation:`Ini foto senior.`},515:{ex:`これは後輩の写真です。`,translation:`Ini foto junior.`},516:{ex:`これは同級生の写真です。`,translation:`Ini foto teman sekelas.`},517:{ex:`これは仲間の写真です。`,translation:`Ini foto rekan.`},518:{ex:`お客さんが来ました。`,translation:`Tamu sudah datang.`},519:{ex:`これは留学生の写真です。`,translation:`Ini foto pelajar asing.`},520:{ex:`これは外国人の写真です。`,translation:`Ini foto orang asing.`},521:{ex:`これは日本人の写真です。`,translation:`Ini foto orang Jepang.`,rom:`Nihonjin`},522:{ex:`これはインドネシア人の写真です。`,translation:`Ini foto orang Indonesia.`,rom:`Indoneshiajin`},523:{more:[[`わたくし`,`Saya (formal)`]],ex:`私はインドネシア人です。`,translation:`Saya orang Indonesia.`},524:{ex:`これはあなたの本ですか。`,translation:`Apakah ini bukumu?`},525:{ex:`これは彼の写真です。`,translation:`Ini fotonya (laki-laki).`},526:{ex:`これは私たちの写真です。`,translation:`Ini foto kami.`},527:{ex:`これはみんなの写真です。`,translation:`Ini foto semua orang.`},528:{ex:`あの人は先生です。`,translation:`Orang itu seorang guru.`},529:{ex:`私は学生です。`,translation:`Saya seorang mahasiswa.`},530:{ex:`あの人は生徒です。`,translation:`Orang itu seorang murid.`},531:{ex:`あの人は大学生です。`,translation:`Orang itu seorang mahasiswa.`},532:{ex:`あの人は高校生です。`,translation:`Orang itu seorang siswa SMA.`},533:{ex:`あの人は中学生です。`,translation:`Orang itu seorang siswa SMP.`},534:{ex:`あの人は小学生です。`,translation:`Orang itu seorang siswa SD.`},535:{ex:`あの人は教授です。`,translation:`Orang itu seorang profesor.`},536:{ex:`あの人は研究者です。`,translation:`Orang itu seorang peneliti.`},537:{ex:`あの人は医者です。`,translation:`Orang itu seorang dokter.`},538:{ex:`あの人は歯医者です。`,translation:`Orang itu seorang dokter gigi.`},539:{ex:`あの人は看護師です。`,translation:`Orang itu seorang perawat.`},540:{ex:`あの人は薬剤師です。`,translation:`Orang itu seorang apoteker.`},541:{ex:`あの人は獣医です。`,translation:`Orang itu seorang dokter hewan.`},542:{ex:`あの人は会社員です。`,translation:`Orang itu seorang karyawan perusahaan.`},543:{ex:`あの人は公務員です。`,translation:`Orang itu seorang pegawai negeri.`},544:{ex:`あの人は社長です。`,translation:`Orang itu seorang presiden direktur.`},545:{ex:`あの人は部長です。`,translation:`Orang itu seorang kepala divisi.`},546:{ex:`あの人は店長です。`,translation:`Orang itu seorang kepala toko.`},547:{ex:`あの人は店員です。`,translation:`Orang itu seorang pegawai toko.`},548:{ex:`あの人は駅員です。`,translation:`Orang itu seorang petugas stasiun.`},549:{ex:`あの人は警察官です。`,translation:`Orang itu seorang polisi.`},550:{ex:`あの人は消防士です。`,translation:`Orang itu seorang pemadam kebakaran.`},551:{ex:`あの人は運転手です。`,translation:`Orang itu seorang sopir.`},552:{ex:`あの人はパイロットです。`,translation:`Orang itu seorang pilot.`},553:{ex:`あの人は船長です。`,translation:`Orang itu seorang kapten kapal.`},554:{ex:`あの人は料理人です。`,translation:`Orang itu seorang juru masak.`},555:{ex:`あの人は美容師です。`,translation:`Orang itu seorang penata rambut.`},556:{ex:`あの人は弁護士です。`,translation:`Orang itu seorang pengacara.`},557:{ex:`あの人は記者です。`,translation:`Orang itu seorang wartawan.`},558:{ex:`あの人は作家です。`,translation:`Orang itu seorang penulis.`},559:{ex:`あの人は漫画家です。`,translation:`Orang itu seorang komikus.`},560:{ex:`あの人は画家です。`,translation:`Orang itu seorang pelukis.`},561:{ex:`あの人は歌手です。`,translation:`Orang itu seorang penyanyi.`},562:{ex:`あの人は俳優です。`,translation:`Orang itu seorang aktor.`},563:{ex:`あの人は選手です。`,translation:`Orang itu seorang atlet.`},564:{ex:`あの人は写真家です。`,translation:`Orang itu seorang fotografer.`},565:{ex:`あの人は音楽家です。`,translation:`Orang itu seorang musisi.`},566:{ex:`あの人は農家です。`,translation:`Orang itu seorang petani.`},567:{ex:`あの人は漁師です。`,translation:`Orang itu seorang nelayan.`},568:{ex:`あの人は大工です。`,translation:`Orang itu seorang tukang kayu.`},569:{ex:`あの人は建築家です。`,translation:`Orang itu seorang arsitek.`},570:{ex:`あの人はエンジニアです。`,translation:`Orang itu seorang insinyur.`},571:{ex:`あの人はプログラマーです。`,translation:`Orang itu seorang pemrogram.`},572:{ex:`あの人はデザイナーです。`,translation:`Orang itu seorang desainer.`},573:{ex:`あの人は通訳です。`,translation:`Orang itu seorang juru bahasa.`},574:{ex:`あの人は翻訳家です。`,translation:`Orang itu seorang penerjemah tulisan.`},575:{ex:`あの人は受付係です。`,translation:`Orang itu seorang resepsionis.`},576:{ex:`あの人は管理人です。`,translation:`Orang itu seorang pengelola gedung.`},577:{ex:`あの人は警備員です。`,translation:`Orang itu seorang petugas keamanan.`},578:{ex:`毎日、体を動かします。`,translation:`Saya berolahraga setiap hari.`},579:{ex:`頭を指してください。`,translation:`Tolong tunjuk bagian kepala.`},580:{ex:`顔を指してください。`,translation:`Tolong tunjuk bagian wajah.`},581:{ex:`髪を切りました。`,translation:`Saya sudah memotong rambut.`},582:{more:[[`がく`,`Jumlah uang, bingkai`]],ex:`額を指してください。`,translation:`Tolong tunjuk bagian dahi.`},583:{ex:`眉毛を指してください。`,translation:`Tolong tunjuk bagian alis.`},584:{ex:`目を閉じてください。`,translation:`Tolong pejamkan mata.`},585:{ex:`まぶたを指してください。`,translation:`Tolong tunjuk bagian kelopak mata.`},586:{ex:`まつげを指してください。`,translation:`Tolong tunjuk bagian bulu mata.`},587:{ex:`耳を指してください。`,translation:`Tolong tunjuk bagian telinga.`},588:{ex:`鼻を指してください。`,translation:`Tolong tunjuk bagian hidung.`},589:{ex:`頬を指してください。`,translation:`Tolong tunjuk bagian pipi.`},590:{ex:`口を開けてください。`,translation:`Tolong buka mulut.`},591:{ex:`唇を指してください。`,translation:`Tolong tunjuk bagian bibir.`},592:{ex:`毎朝、歯を磨きます。`,translation:`Saya menyikat gigi setiap pagi.`},593:{ex:`舌を指してください。`,translation:`Tolong tunjuk bagian lidah.`},594:{ex:`あごを指してください。`,translation:`Tolong tunjuk bagian dagu.`},595:{ex:`首を指してください。`,translation:`Tolong tunjuk bagian leher.`},596:{ex:`喉を指してください。`,translation:`Tolong tunjuk bagian tenggorokan.`},597:{ex:`肩を指してください。`,translation:`Tolong tunjuk bagian bahu.`},598:{ex:`腕を指してください。`,translation:`Tolong tunjuk bagian lengan.`},599:{ex:`肘を指してください。`,translation:`Tolong tunjuk bagian siku.`},600:{more:[[`しゅ`,`Pemain, pelaku (akhiran)`]],ex:`手を指してください。`,translation:`Tolong tunjuk bagian tangan.`},601:{ex:`手首を指してください。`,translation:`Tolong tunjuk bagian pergelangan tangan.`},602:{ex:`手のひらを指してください。`,translation:`Tolong tunjuk bagian telapak tangan.`},603:{ex:`指を指してください。`,translation:`Tolong tunjuk bagian jari.`},604:{ex:`親指を指してください。`,translation:`Tolong tunjuk bagian ibu jari.`},605:{ex:`人差し指を指してください。`,translation:`Tolong tunjuk bagian jari telunjuk.`},606:{ex:`中指を指してください。`,translation:`Tolong tunjuk bagian jari tengah.`},607:{ex:`薬指を指してください。`,translation:`Tolong tunjuk bagian jari manis.`},608:{ex:`小指を指してください。`,translation:`Tolong tunjuk bagian kelingking.`},609:{ex:`爪を指してください。`,translation:`Tolong tunjuk bagian kuku.`},610:{ex:`胸を指してください。`,translation:`Tolong tunjuk bagian dada.`},611:{ex:`お腹を指してください。`,translation:`Tolong tunjuk bagian perut.`},612:{ex:`へそを指してください。`,translation:`Tolong tunjuk bagian pusar.`},613:{ex:`背中を指してください。`,translation:`Tolong tunjuk bagian punggung.`},614:{ex:`腰を指してください。`,translation:`Tolong tunjuk bagian pinggang.`},615:{ex:`足を指してください。`,translation:`Tolong tunjuk bagian kaki.`},616:{ex:`膝を指してください。`,translation:`Tolong tunjuk bagian lutut.`},617:{ex:`足首を指してください。`,translation:`Tolong tunjuk bagian pergelangan kaki.`},618:{ex:`かかとを指してください。`,translation:`Tolong tunjuk bagian tumit.`},619:{ex:`力があります。`,translation:`Saya punya tenaga.`},620:{ex:`皮膚を指してください。`,translation:`Tolong tunjuk bagian kulit.`},621:{ex:`骨について勉強します。`,translation:`Saya belajar tentang tulang.`},622:{ex:`筋肉について勉強します。`,translation:`Saya belajar tentang otot.`},623:{ex:`血について勉強します。`,translation:`Saya belajar tentang darah.`},624:{ex:`脳について勉強します。`,translation:`Saya belajar tentang otak.`},625:{ex:`心臓について勉強します。`,translation:`Saya belajar tentang jantung.`},626:{ex:`肺について勉強します。`,translation:`Saya belajar tentang paru-paru.`},627:{ex:`胃について勉強します。`,translation:`Saya belajar tentang lambung.`},628:{ex:`健康について勉強します。`,translation:`Saya belajar tentang kesehatan.`},629:{ex:`病気について勉強します。`,translation:`Saya belajar tentang penyakit.`},630:{ex:`風邪について勉強します。`,translation:`Saya belajar tentang pilek.`},631:{ex:`熱について勉強します。`,translation:`Saya belajar tentang demam.`},632:{ex:`咳について勉強します。`,translation:`Saya belajar tentang batuk.`},633:{ex:`頭痛について勉強します。`,translation:`Saya belajar tentang sakit kepala.`},634:{ex:`薬について勉強します。`,translation:`Saya belajar tentang obat.`},635:{ex:`怪我について勉強します。`,translation:`Saya belajar tentang cedera.`},636:{ex:`明日、学校に行きます。`,translation:`Besok saya pergi ke sekolah.`},637:{ex:`明日、大学に行きます。`,translation:`Besok saya pergi ke universitas.`},638:{ex:`明日、高校に行きます。`,translation:`Besok saya pergi ke SMA.`},639:{ex:`明日、中学校に行きます。`,translation:`Besok saya pergi ke SMP.`},640:{ex:`明日、小学校に行きます。`,translation:`Besok saya pergi ke SD.`},641:{ex:`明日、幼稚園に行きます。`,translation:`Besok saya pergi ke taman kanak-kanak.`},642:{ex:`明日、図書館に行きます。`,translation:`Besok saya pergi ke perpustakaan.`},643:{ex:`明日、病院に行きます。`,translation:`Besok saya pergi ke rumah sakit.`},644:{ex:`明日、薬局に行きます。`,translation:`Besok saya pergi ke apotek.`},645:{ex:`明日、銀行に行きます。`,translation:`Besok saya pergi ke bank.`},646:{ex:`明日、郵便局に行きます。`,translation:`Besok saya pergi ke kantor pos.`},647:{ex:`明日、警察署に行きます。`,translation:`Besok saya pergi ke kantor polisi.`},648:{ex:`明日、交番に行きます。`,translation:`Besok saya pergi ke pos polisi.`},649:{ex:`明日、消防署に行きます。`,translation:`Besok saya pergi ke kantor pemadam kebakaran.`},650:{ex:`明日、市役所に行きます。`,translation:`Besok saya pergi ke balai kota.`},651:{ex:`明日、会社に行きます。`,translation:`Besok saya pergi ke perusahaan.`},652:{ex:`明日、事務所に行きます。`,translation:`Besok saya pergi ke kantor.`},653:{ex:`明日、工場に行きます。`,translation:`Besok saya pergi ke pabrik.`},654:{ex:`明日、店に行きます。`,translation:`Besok saya pergi ke toko.`},655:{ex:`明日、本屋に行きます。`,translation:`Besok saya pergi ke toko buku.`},656:{ex:`明日、花屋に行きます。`,translation:`Besok saya pergi ke toko bunga.`},657:{ex:`明日、パン屋に行きます。`,translation:`Besok saya pergi ke toko roti.`},658:{ex:`明日、肉屋に行きます。`,translation:`Besok saya pergi ke toko daging.`},659:{ex:`明日、魚屋に行きます。`,translation:`Besok saya pergi ke toko ikan.`},660:{ex:`明日、八百屋に行きます。`,translation:`Besok saya pergi ke toko sayur.`},661:{more:[[`しじょう`,`Pasar ekonomi`]],ex:`明日、市場に行きます。`,translation:`Besok saya pergi ke pasar.`},662:{ex:`明日、スーパーに行きます。`,translation:`Besok saya pergi ke pasar swalayan.`},663:{ex:`明日、コンビニに行きます。`,translation:`Besok saya pergi ke minimarket.`},664:{ex:`明日、デパートに行きます。`,translation:`Besok saya pergi ke toserba.`},665:{ex:`明日、喫茶店に行きます。`,translation:`Besok saya pergi ke kedai kopi.`},666:{ex:`明日、カフェに行きます。`,translation:`Besok saya pergi ke kafe.`},667:{ex:`明日、レストランに行きます。`,translation:`Besok saya pergi ke restoran.`},668:{ex:`明日、食堂に行きます。`,translation:`Besok saya pergi ke kantin.`},669:{ex:`明日、美容院に行きます。`,translation:`Besok saya pergi ke salon.`},670:{ex:`明日、映画館に行きます。`,translation:`Besok saya pergi ke bioskop.`},671:{ex:`明日、劇場に行きます。`,translation:`Besok saya pergi ke teater.`},672:{ex:`明日、博物館に行きます。`,translation:`Besok saya pergi ke museum.`},673:{ex:`明日、美術館に行きます。`,translation:`Besok saya pergi ke museum seni.`},674:{ex:`明日、公園に行きます。`,translation:`Besok saya pergi ke taman.`},675:{ex:`明日、動物園に行きます。`,translation:`Besok saya pergi ke kebun binatang.`},676:{ex:`明日、水族館に行きます。`,translation:`Besok saya pergi ke akuarium umum.`},677:{ex:`明日、遊園地に行きます。`,translation:`Besok saya pergi ke taman hiburan.`},678:{ex:`明日、プールに行きます。`,translation:`Besok saya pergi ke kolam renang.`},679:{ex:`明日、ジムに行きます。`,translation:`Besok saya pergi ke pusat kebugaran.`},680:{ex:`明日、神社に行きます。`,translation:`Besok saya pergi ke kuil Shinto.`},681:{ex:`明日、お寺に行きます。`,translation:`Besok saya pergi ke kuil Buddha.`},682:{ex:`明日、教会に行きます。`,translation:`Besok saya pergi ke gereja.`},683:{ex:`明日、モスクに行きます。`,translation:`Besok saya pergi ke masjid.`},684:{ex:`明日、温泉に行きます。`,translation:`Besok saya pergi ke pemandian air panas.`},685:{ex:`明日、ホテルに行きます。`,translation:`Besok saya pergi ke hotel.`},686:{ex:`明日、旅館に行きます。`,translation:`Besok saya pergi ke penginapan Jepang.`},687:{ex:`明日、寮に行きます。`,translation:`Besok saya pergi ke asrama.`},688:{ex:`明日、アパートに行きます。`,translation:`Besok saya pergi ke apartemen sederhana.`},689:{ex:`来月、東京に行きます。`,translation:`Bulan depan saya pergi ke Tokyo.`},690:{ex:`家に帰ります。`,translation:`Saya pulang ke rumah.`},691:{ex:`明日、部屋に行きます。`,translation:`Besok saya pergi ke kamar.`},692:{ex:`明日、会議室に行きます。`,translation:`Besok saya pergi ke ruang rapat.`},693:{ex:`明日、駅に行きます。`,translation:`Besok saya pergi ke stasiun.`},694:{ex:`明日、空港に行きます。`,translation:`Besok saya pergi ke bandara.`},695:{ex:`明日、港に行きます。`,translation:`Besok saya pergi ke pelabuhan.`},696:{ex:`明日、駐車場に行きます。`,translation:`Besok saya pergi ke tempat parkir.`},697:{ex:`明日、バス停に行きます。`,translation:`Besok saya pergi ke halte bus.`},698:{ex:`車に乗ります。`,translation:`Saya naik mobil.`},699:{ex:`電車に乗ります。`,translation:`Saya naik kereta listrik.`},700:{ex:`列車に乗ります。`,translation:`Saya naik kereta api.`},701:{ex:`地下鉄に乗ります。`,translation:`Saya naik kereta bawah tanah.`},702:{ex:`新幹線に乗ります。`,translation:`Saya naik shinkansen.`},703:{ex:`西に山があります。`,translation:`Ada gunung di barat.`},704:{ex:`南に海があります。`,translation:`Ada laut di selatan.`},705:{ex:`右に曲がります。`,translation:`Saya berbelok ke kanan.`},706:{ex:`バスに乗ります。`,translation:`Saya naik bus.`},707:{ex:`タクシーに乗ります。`,translation:`Saya naik taksi.`},708:{ex:`自転車に乗ります。`,translation:`Saya naik sepeda.`},709:{ex:`バイクに乗ります。`,translation:`Saya naik sepeda motor.`},710:{ex:`飛行機に乗ります。`,translation:`Saya naik pesawat.`},711:{ex:`船に乗ります。`,translation:`Saya naik kapal.`},712:{ex:`フェリーに乗ります。`,translation:`Saya naik kapal feri.`},713:{ex:`ボートに乗ります。`,translation:`Saya naik perahu.`},714:{ex:`ヘリコプターに乗ります。`,translation:`Saya naik helikopter.`},715:{ex:`トラックに乗ります。`,translation:`Saya naik truk.`},716:{ex:`エレベーターに乗ります。`,translation:`Saya naik lift.`},717:{ex:`エスカレーターに乗ります。`,translation:`Saya naik eskalator.`},718:{ex:`道はどこですか。`,translation:`Di mana jalan?`},719:{ex:`道路はどこですか。`,translation:`Di mana jalan raya?`},720:{ex:`高速道路はどこですか。`,translation:`Di mana jalan bebas hambatan?`},721:{ex:`橋はどこですか。`,translation:`Di mana jembatan?`},722:{ex:`交差点はどこですか。`,translation:`Di mana persimpangan?`},723:{ex:`信号はどこですか。`,translation:`Di mana lampu lalu lintas?`},724:{ex:`横断歩道はどこですか。`,translation:`Di mana zebra cross?`},725:{ex:`歩道はどこですか。`,translation:`Di mana trotoar?`},726:{ex:`トンネルはどこですか。`,translation:`Di mana terowongan?`},727:{ex:`入口はどこですか。`,translation:`Di mana pintu masuk?`},728:{ex:`出口はどこですか。`,translation:`Di mana pintu keluar?`},729:{ex:`改札口はどこですか。`,translation:`Di mana gerbang tiket?`},730:{ex:`ホームはどこですか。`,translation:`Di mana peron?`},731:{ex:`乗り場はどこですか。`,translation:`Di mana tempat naik kendaraan?`},732:{ex:`券売機はどこですか。`,translation:`Di mana mesin tiket?`},733:{ex:`窓口はどこですか。`,translation:`Di mana loket?`},734:{ex:`門はどこですか。`,translation:`Di mana gerbang?`},735:{ex:`座席はどこですか。`,translation:`Di mana tempat duduk?`},736:{ex:`非常口はどこですか。`,translation:`Di mana pintu darurat?`},737:{ex:`目的地はどこですか。`,translation:`Di mana tempat tujuan?`},738:{ex:`切符を確認します。`,translation:`Saya memeriksa tiket.`},739:{ex:`左に曲がります。`,translation:`Saya berbelok ke kiri.`},740:{ex:`航空券を確認します。`,translation:`Saya memeriksa tiket pesawat.`},741:{ex:`北に行きます。`,translation:`Saya pergi ke utara.`},742:{ex:`料金を確認します。`,translation:`Saya memeriksa tarif.`},743:{ex:`時刻表を確認します。`,translation:`Saya memeriksa jadwal keberangkatan.`},744:{ex:`ホテルの予約を確認します。`,translation:`Saya memeriksa reservasi hotel.`},745:{ex:`パスポートを確認します。`,translation:`Saya memeriksa paspor.`},746:{ex:`ビザを確認します。`,translation:`Saya memeriksa visa.`},747:{ex:`荷物を確認します。`,translation:`Saya memeriksa barang bawaan.`},748:{ex:`スーツケースを確認します。`,translation:`Saya memeriksa koper.`},749:{ex:`出発を確認します。`,translation:`Saya memeriksa keberangkatan.`},750:{ex:`到着を確認します。`,translation:`Saya memeriksa kedatangan.`},751:{ex:`乗り換えを確認します。`,translation:`Saya memeriksa pergantian kendaraan.`},752:{ex:`住所を確認します。`,translation:`Saya memeriksa alamat rumah.`},753:{more:[[`から`,`Kosong`]],ex:`写真に空が写っています。`,translation:`Di foto terlihat langit.`},754:{ex:`写真に雲が写っています。`,translation:`Di foto terlihat awan.`},755:{ex:`写真に太陽が写っています。`,translation:`Di foto terlihat matahari.`},756:{more:[[`がつ`,`Bulan (nama bulan)`],[`げつ`,`Bulan (kata majemuk)`]],ex:`写真に月が写っています。`,translation:`Di foto terlihat bulan di langit.`},757:{ex:`写真に星が写っています。`,translation:`Di foto terlihat bintang.`},758:{ex:`写真に虹が写っています。`,translation:`Di foto terlihat pelangi.`},759:{ex:`写真に山が写っています。`,translation:`Di foto terlihat gunung.`},760:{ex:`富士山が見えます。`,translation:`Gunung Fuji terlihat.`,rom:`Fuji-san`},761:{ex:`写真に丘が写っています。`,translation:`Di foto terlihat bukit.`},762:{ex:`写真に森が写っています。`,translation:`Di foto terlihat hutan.`},763:{ex:`写真に林が写っています。`,translation:`Di foto terlihat hutan kecil.`},764:{ex:`写真に木が写っています。`,translation:`Di foto terlihat pohon.`},765:{ex:`写真に枝が写っています。`,translation:`Di foto terlihat ranting.`},766:{ex:`写真に葉が写っています。`,translation:`Di foto terlihat daun.`},767:{ex:`写真に花が写っています。`,translation:`Di foto terlihat bunga.`},768:{ex:`写真に桜が写っています。`,translation:`Di foto terlihat bunga sakura.`},769:{ex:`写真に草が写っています。`,translation:`Di foto terlihat rumput.`},770:{ex:`写真に竹が写っています。`,translation:`Di foto terlihat bambu.`},771:{ex:`写真に松が写っています。`,translation:`Di foto terlihat pohon pinus.`},772:{ex:`写真に石が写っています。`,translation:`Di foto terlihat batu.`},773:{ex:`写真に岩が写っています。`,translation:`Di foto terlihat batu besar.`},774:{ex:`写真に砂が写っています。`,translation:`Di foto terlihat pasir.`},775:{ex:`写真に土が写っています。`,translation:`Di foto terlihat tanah.`},776:{ex:`写真に川が写っています。`,translation:`Di foto terlihat sungai.`},777:{ex:`写真に湖が写っています。`,translation:`Di foto terlihat danau.`,rom:`mizuumi`},778:{ex:`写真に池が写っています。`,translation:`Di foto terlihat kolam.`},779:{ex:`写真に滝が写っています。`,translation:`Di foto terlihat air terjun.`},780:{ex:`写真に海が写っています。`,translation:`Di foto terlihat laut.`},781:{ex:`写真に波が写っています。`,translation:`Di foto terlihat ombak.`},782:{ex:`写真に島が写っています。`,translation:`Di foto terlihat pulau.`},783:{ex:`写真に海岸が写っています。`,translation:`Di foto terlihat pantai.`},784:{ex:`写真に砂浜が写っています。`,translation:`Di foto terlihat pantai berpasir.`},785:{ex:`写真に田んぼが写っています。`,translation:`Di foto terlihat sawah.`},786:{ex:`写真に畑が写っています。`,translation:`Di foto terlihat ladang.`},787:{ex:`写真に村が写っています。`,translation:`Di foto terlihat desa.`},788:{more:[[`ちょう`,`Distrik`]],ex:`写真に町が写っています。`,translation:`Di foto terlihat kota kecil.`},789:{ex:`写真に都市が写っています。`,translation:`Di foto terlihat kota besar.`},790:{ex:`雪が降っています。`,translation:`Salju sedang turun.`},791:{ex:`写真に氷が写っています。`,translation:`Di foto terlihat es.`},792:{ex:`写真に霧が写っています。`,translation:`Di foto terlihat kabut.`},793:{ex:`写真に火が写っています。`,translation:`Di foto terlihat api.`},794:{ex:`写真に煙が写っています。`,translation:`Di foto terlihat asap.`},795:{ex:`写真に光が写っています。`,translation:`Di foto terlihat cahaya.`},796:{ex:`写真に影が写っています。`,translation:`Di foto terlihat bayangan.`},797:{ex:`天気について話しました。`,translation:`Kami berbicara tentang cuaca.`},798:{ex:`天気予報について話しました。`,translation:`Kami berbicara tentang prakiraan cuaca.`},799:{ex:`気温について話しました。`,translation:`Kami berbicara tentang suhu udara.`},800:{ex:`季節について話しました。`,translation:`Kami berbicara tentang musim.`},801:{ex:`春について話しました。`,translation:`Kami berbicara tentang musim semi.`},802:{ex:`夏について話しました。`,translation:`Kami berbicara tentang musim panas.`},803:{ex:`秋について話しました。`,translation:`Kami berbicara tentang musim gugur.`},804:{ex:`冬について話しました。`,translation:`Kami berbicara tentang musim dingin.`},805:{ex:`梅雨について話しました。`,translation:`Kami berbicara tentang musim hujan Jepang.`},806:{ex:`雨が降りそうです。`,translation:`Sepertinya akan turun hujan.`},807:{ex:`大雨について話しました。`,translation:`Kami berbicara tentang hujan deras.`},808:{ex:`風が強いです。`,translation:`Anginnya kencang.`},809:{ex:`台風について話しました。`,translation:`Kami berbicara tentang topan.`},810:{ex:`雷について話しました。`,translation:`Kami berbicara tentang petir.`},811:{ex:`嵐について話しました。`,translation:`Kami berbicara tentang badai.`},812:{ex:`地震について話しました。`,translation:`Kami berbicara tentang gempa bumi.`},813:{ex:`地球について話しました。`,translation:`Kami berbicara tentang bumi.`},814:{ex:`自然について話しました。`,translation:`Kami berbicara tentang alam.`},815:{ex:`環境について話しました。`,translation:`Kami berbicara tentang lingkungan.`},816:{ex:`空気について話しました。`,translation:`Kami berbicara tentang udara.`},817:{ex:`動物の絵を描きました。`,translation:`Saya menggambar hewan.`},818:{ex:`犬の絵を描きました。`,translation:`Saya menggambar anjing.`},819:{ex:`子犬の絵を描きました。`,translation:`Saya menggambar anak anjing.`},820:{ex:`猫の絵を描きました。`,translation:`Saya menggambar kucing.`},821:{ex:`子猫の絵を描きました。`,translation:`Saya menggambar anak kucing.`},822:{ex:`うさぎの絵を描きました。`,translation:`Saya menggambar kelinci.`},823:{ex:`ねずみの絵を描きました。`,translation:`Saya menggambar tikus.`},824:{ex:`ハムスターの絵を描きました。`,translation:`Saya menggambar hamster.`},825:{ex:`馬の絵を描きました。`,translation:`Saya menggambar kuda.`},826:{ex:`牛の絵を描きました。`,translation:`Saya menggambar sapi.`},827:{ex:`豚の絵を描きました。`,translation:`Saya menggambar babi.`},828:{ex:`羊の絵を描きました。`,translation:`Saya menggambar domba.`},829:{ex:`やぎの絵を描きました。`,translation:`Saya menggambar kambing.`},830:{ex:`猿の絵を描きました。`,translation:`Saya menggambar monyet.`},831:{ex:`象の絵を描きました。`,translation:`Saya menggambar gajah.`},832:{ex:`虎の絵を描きました。`,translation:`Saya menggambar harimau.`},833:{ex:`ライオンの絵を描きました。`,translation:`Saya menggambar singa.`},834:{ex:`熊の絵を描きました。`,translation:`Saya menggambar beruang.`},835:{ex:`パンダの絵を描きました。`,translation:`Saya menggambar panda.`},836:{ex:`鹿の絵を描きました。`,translation:`Saya menggambar rusa.`},837:{ex:`きつねの絵を描きました。`,translation:`Saya menggambar rubah.`},838:{ex:`狼の絵を描きました。`,translation:`Saya menggambar serigala.`},839:{ex:`りすの絵を描きました。`,translation:`Saya menggambar tupai.`},840:{ex:`きりんの絵を描きました。`,translation:`Saya menggambar jerapah.`},841:{ex:`しまうまの絵を描きました。`,translation:`Saya menggambar zebra.`},842:{ex:`カンガルーの絵を描きました。`,translation:`Saya menggambar kanguru.`},843:{ex:`コアラの絵を描きました。`,translation:`Saya menggambar koala.`},844:{ex:`らくだの絵を描きました。`,translation:`Saya menggambar unta.`},845:{ex:`鳥の絵を描きました。`,translation:`Saya menggambar burung.`},846:{ex:`鶏の絵を描きました。`,translation:`Saya menggambar ayam.`},847:{ex:`ひよこの絵を描きました。`,translation:`Saya menggambar anak ayam.`},848:{ex:`池にあひるがいます。`,translation:`Ada bebek di kolam.`},849:{ex:`鳩の絵を描きました。`,translation:`Saya menggambar merpati.`},850:{ex:`すずめの絵を描きました。`,translation:`Saya menggambar burung gereja.`},851:{ex:`からすの絵を描きました。`,translation:`Saya menggambar gagak.`},852:{ex:`ふくろうの絵を描きました。`,translation:`Saya menggambar burung hantu.`},853:{ex:`ペンギンの絵を描きました。`,translation:`Saya menggambar penguin.`},854:{ex:`鯨の絵を描きました。`,translation:`Saya menggambar paus.`},855:{ex:`イルカの絵を描きました。`,translation:`Saya menggambar lumba-lumba.`},856:{ex:`サメの絵を描きました。`,translation:`Saya menggambar hiu.`},857:{ex:`金魚の絵を描きました。`,translation:`Saya menggambar ikan mas koki.`},858:{ex:`亀の絵を描きました。`,translation:`Saya menggambar kura-kura.`},859:{ex:`蛇の絵を描きました。`,translation:`Saya menggambar ular.`},860:{ex:`わにの絵を描きました。`,translation:`Saya menggambar buaya.`},861:{ex:`とかげの絵を描きました。`,translation:`Saya menggambar kadal.`},862:{ex:`かえるの絵を描きました。`,translation:`Saya menggambar katak.`},863:{ex:`虫の絵を描きました。`,translation:`Saya menggambar serangga.`},864:{ex:`蝶の絵を描きました。`,translation:`Saya menggambar kupu-kupu.`},865:{ex:`蜂の絵を描きました。`,translation:`Saya menggambar lebah.`},866:{ex:`蚊の絵を描きました。`,translation:`Saya menggambar nyamuk.`},867:{ex:`ありの絵を描きました。`,translation:`Saya menggambar semut.`},868:{ex:`とんぼの絵を描きました。`,translation:`Saya menggambar capung.`},869:{ex:`くもの絵を描きました。`,translation:`Saya menggambar laba-laba.`},870:{ex:`せみの絵を描きました。`,translation:`Saya menggambar tonggeret.`},871:{ex:`かたつむりの絵を描きました。`,translation:`Saya menggambar siput.`},872:{ex:`服を買いました。`,translation:`Saya membeli pakaian.`},873:{ex:`洋服を買いました。`,translation:`Saya membeli pakaian gaya Barat.`},874:{ex:`祭りで着物を着ました。`,translation:`Saya mengenakan kimono di festival.`},875:{ex:`浴衣を買いました。`,translation:`Saya membeli yukata.`},876:{ex:`制服を買いました。`,translation:`Saya membeli seragam.`},877:{ex:`上着を買いました。`,translation:`Saya membeli jaket luar.`},878:{ex:`シャツを買いました。`,translation:`Saya membeli kemeja.`},879:{ex:`ワイシャツを買いました。`,translation:`Saya membeli kemeja formal.`},880:{ex:`ブラウスを買いました。`,translation:`Saya membeli blus.`},881:{ex:`セーターを買いました。`,translation:`Saya membeli sweter.`},882:{ex:`カーディガンを買いました。`,translation:`Saya membeli kardigan.`},883:{ex:`ジャケットを買いました。`,translation:`Saya membeli jaket.`},884:{ex:`コートを買いました。`,translation:`Saya membeli mantel.`},885:{ex:`パーカーを買いました。`,translation:`Saya membeli jaket bertudung.`},886:{ex:`スーツを買いました。`,translation:`Saya membeli setelan jas.`},887:{ex:`ワンピースを買いました。`,translation:`Saya membeli gaun terusan.`},888:{ex:`ドレスを買いました。`,translation:`Saya membeli gaun pesta.`},889:{ex:`スカートを買いました。`,translation:`Saya membeli rok.`},890:{ex:`ズボンを買いました。`,translation:`Saya membeli celana panjang.`},891:{ex:`ジーンズを買いました。`,translation:`Saya membeli celana jin.`},892:{ex:`半ズボンを買いました。`,translation:`Saya membeli celana pendek.`},893:{ex:`下着を買いました。`,translation:`Saya membeli pakaian dalam.`},894:{ex:`水着を買いました。`,translation:`Saya membeli baju renang.`},895:{ex:`パジャマを買いました。`,translation:`Saya membeli piyama.`},896:{ex:`靴を買いました。`,translation:`Saya membeli sepatu.`},897:{ex:`靴下を買いました。`,translation:`Saya membeli kaus kaki.`},898:{ex:`スニーカーを買いました。`,translation:`Saya membeli sepatu kets.`},899:{ex:`サンダルを買いました。`,translation:`Saya membeli sandal.`},900:{ex:`ブーツを買いました。`,translation:`Saya membeli sepatu bot.`},901:{ex:`帽子を買いました。`,translation:`Saya membeli topi.`},902:{ex:`手袋を買いました。`,translation:`Saya membeli sarung tangan.`},903:{ex:`マフラーを買いました。`,translation:`Saya membeli syal.`},904:{ex:`ベルトを買いました。`,translation:`Saya membeli ikat pinggang.`},905:{ex:`ネクタイを買いました。`,translation:`Saya membeli dasi.`},906:{ex:`眼鏡を買いました。`,translation:`Saya membeli kacamata.`},907:{ex:`サングラスを買いました。`,translation:`Saya membeli kacamata hitam.`},908:{ex:`指輪を買いました。`,translation:`Saya membeli cincin.`},909:{ex:`ネックレスを買いました。`,translation:`Saya membeli kalung.`},910:{ex:`腕時計を買いました。`,translation:`Saya membeli jam tangan.`},911:{ex:`財布を買いました。`,translation:`Saya membeli dompet.`},912:{ex:`リュックを買いました。`,translation:`Saya membeli ransel.`},913:{ex:`ハンドバッグを買いました。`,translation:`Saya membeli tas tangan.`},914:{ex:`傘を持って行きます。`,translation:`Saya membawa payung.`},915:{ex:`レインコートを買いました。`,translation:`Saya membeli jas hujan.`},916:{ex:`ハンカチを買いました。`,translation:`Saya membeli sapu tangan.`},917:{ex:`マスクを買いました。`,translation:`Saya membeli masker.`},918:{ex:`香水を買いました。`,translation:`Saya membeli parfum.`},919:{ex:`口紅を買いました。`,translation:`Saya membeli lipstik.`},920:{ex:`くしを買いました。`,translation:`Saya membeli sisir.`},921:{ex:`趣味は読書です。`,translation:`Hobi saya membaca buku.`},922:{ex:`趣味は旅行です。`,translation:`Hobi saya bepergian.`},923:{ex:`趣味は散歩です。`,translation:`Hobi saya berjalan santai.`},924:{ex:`趣味は料理です。`,translation:`Hobi saya kegiatan memasak.`},925:{ex:`趣味は釣りです。`,translation:`Hobi saya memancing.`},926:{ex:`趣味は登山です。`,translation:`Hobi saya mendaki gunung.`},927:{ex:`趣味はキャンプです。`,translation:`Hobi saya berkemah.`},928:{ex:`趣味は水泳です。`,translation:`Hobi saya olahraga renang.`},929:{ex:`趣味はサイクリングです。`,translation:`Hobi saya bersepeda.`},930:{ex:`趣味はジョギングです。`,translation:`Hobi saya joging.`},931:{ex:`趣味はダンスです。`,translation:`Hobi saya tarian.`},932:{ex:`趣味はカラオケです。`,translation:`Hobi saya karaoke.`},933:{ex:`趣味は園芸です。`,translation:`Hobi saya berkebun.`},934:{ex:`趣味は手芸です。`,translation:`Hobi saya kerajinan tangan.`},935:{ex:`趣味は書道です。`,translation:`Hobi saya kaligrafi Jepang.`},936:{ex:`趣味は茶道です。`,translation:`Hobi saya upacara minum teh.`},937:{ex:`趣味はゲームです。`,translation:`Hobi saya bermain gim.`},938:{ex:`趣味は将棋です。`,translation:`Hobi saya bermain shogi.`},939:{ex:`趣味はチェスです。`,translation:`Hobi saya bermain catur.`},940:{ex:`趣味は野球です。`,translation:`Hobi saya bisbol.`},941:{ex:`趣味はサッカーです。`,translation:`Hobi saya sepak bola.`},942:{ex:`趣味はテニスです。`,translation:`Hobi saya tenis.`},943:{ex:`趣味はバスケットボールです。`,translation:`Hobi saya bola basket.`},944:{ex:`趣味はバレーボールです。`,translation:`Hobi saya bola voli.`},945:{ex:`趣味は卓球です。`,translation:`Hobi saya tenis meja.`},946:{ex:`趣味はバドミントンです。`,translation:`Hobi saya bulu tangkis.`},947:{ex:`趣味はゴルフです。`,translation:`Hobi saya golf.`},948:{ex:`趣味は柔道です。`,translation:`Hobi saya judo.`},949:{ex:`趣味は空手です。`,translation:`Hobi saya karate.`},950:{ex:`趣味は剣道です。`,translation:`Hobi saya kendo.`},951:{ex:`趣味はスキーです。`,translation:`Hobi saya ski.`},952:{ex:`趣味はヨガです。`,translation:`Hobi saya yoga.`},953:{ex:`スポーツが好きです。`,translation:`Saya suka olahraga.`},954:{ex:`試合が好きです。`,translation:`Saya suka pertandingan.`},955:{ex:`映画が好きです。`,translation:`Saya suka film.`},956:{ex:`アニメが好きです。`,translation:`Saya suka animasi Jepang.`},957:{ex:`漫画が好きです。`,translation:`Saya suka komik Jepang.`},958:{ex:`小説が好きです。`,translation:`Saya suka novel.`},959:{ex:`雑誌が好きです。`,translation:`Saya suka majalah.`},960:{ex:`新聞が好きです。`,translation:`Saya suka koran.`},961:{ex:`物語が好きです。`,translation:`Saya suka cerita.`},962:{ex:`絵が好きです。`,translation:`Saya suka gambar.`},963:{ex:`写真が好きです。`,translation:`Saya suka foto.`},964:{ex:`歌が好きです。`,translation:`Saya suka lagu.`},965:{ex:`楽器が好きです。`,translation:`Saya suka alat musik.`},966:{ex:`ギターが好きです。`,translation:`Saya suka gitar.`},967:{ex:`ピアノが好きです。`,translation:`Saya suka piano.`},968:{ex:`バイオリンが好きです。`,translation:`Saya suka biola.`},969:{ex:`ドラムが好きです。`,translation:`Saya suka drum.`},970:{ex:`コンサートが好きです。`,translation:`Saya suka konser.`},971:{ex:`祭りが好きです。`,translation:`Saya suka festival.`},972:{ex:`花火が好きです。`,translation:`Saya suka kembang api.`},973:{ex:`月曜日は休みです。`,translation:`Saya libur pada hari Senin.`},974:{ex:`火曜日は休みです。`,translation:`Saya libur pada hari Selasa.`},975:{ex:`水曜日は休みです。`,translation:`Saya libur pada hari Rabu.`},976:{ex:`木曜日は休みです。`,translation:`Saya libur pada hari Kamis.`},977:{ex:`金曜日は休みです。`,translation:`Saya libur pada hari Jumat.`},978:{ex:`土曜日は休みです。`,translation:`Saya libur pada hari Sabtu.`},979:{ex:`日曜日は休みです。`,translation:`Saya libur pada hari Minggu.`},980:{more:[[`こんにち`,`Dewasa ini, saat ini`]],ex:`今日、友達に会います。`,translation:`Hari ini, saya akan bertemu teman.`},981:{more:[[`あす`,`Besok`],[`みょうにち`,`Besok (formal)`]],ex:`明日、友達に会います。`,translation:`Besok, saya akan bertemu teman.`},982:{ex:`明後日、友達に会います。`,translation:`Lusa, saya akan bertemu teman.`},983:{ex:`今朝、友達に会いました。`,translation:`Tadi pagi, saya bertemu teman.`},984:{ex:`今晩、友達に会います。`,translation:`Malam ini, saya akan bertemu teman.`},985:{ex:`今夜、友達に会います。`,translation:`Nanti malam, saya akan bertemu teman.`},986:{ex:`今日は何曜日ですか。`,translation:`Hari ini hari apa?`},987:{ex:`今週、友達に会います。`,translation:`Minggu ini, saya akan bertemu teman.`},988:{ex:`来週、友達に会います。`,translation:`Minggu depan, saya akan bertemu teman.`},989:{ex:`再来週、友達に会います。`,translation:`Dua minggu lagi, saya akan bertemu teman.`},990:{ex:`週末、友達に会います。`,translation:`Akhir pekan, saya akan bertemu teman.`},991:{ex:`今月、友達に会います。`,translation:`Bulan ini, saya akan bertemu teman.`},992:{ex:`来月、友達に会います。`,translation:`Bulan depan, saya akan bertemu teman.`},993:{ex:`今年、友達に会います。`,translation:`Tahun ini, saya akan bertemu teman.`},994:{ex:`来年、友達に会います。`,translation:`Tahun depan, saya akan bertemu teman.`},995:{ex:`再来年、友達に会います。`,translation:`Dua tahun lagi, saya akan bertemu teman.`},996:{more:[[`さくじつ`,`Kemarin (formal)`]],ex:`昨日、友達に会いました。`,translation:`Kemarin, saya bertemu teman.`},997:{more:[[`いっさくじつ`,`Dua hari lalu (formal)`]],ex:`一昨日、友達に会いました。`,translation:`Dua hari lalu, saya bertemu teman.`},998:{ex:`昨夜、友達に会いました。`,translation:`Tadi malam, saya bertemu teman.`},999:{ex:`先週、友達に会いました。`,translation:`Minggu lalu, saya bertemu teman.`},1e3:{ex:`先月、友達に会いました。`,translation:`Bulan lalu, saya bertemu teman.`},1001:{ex:`去年、友達に会いました。`,translation:`Tahun lalu, saya bertemu teman.`},1002:{more:[[`いっさくねん`,`Dua tahun lalu (formal)`]],ex:`一昨年、友達に会いました。`,translation:`Dua tahun lalu, saya bertemu teman.`},1003:{ex:`朝に勉強します。`,translation:`Saya belajar pada pagi hari.`},1004:{ex:`昼に勉強します。`,translation:`Saya belajar pada siang hari.`},1005:{ex:`夕方に勉強します。`,translation:`Saya belajar pada sore hari.`},1006:{ex:`夜に勉強します。`,translation:`Saya belajar pada malam hari.`},1007:{ex:`夜中に勉強します。`,translation:`Saya belajar pada tengah malam.`},1008:{ex:`早朝に勉強します。`,translation:`Saya belajar pada dini hari.`},1009:{ex:`午前中に勉強します。`,translation:`Saya belajar pada pagi menjelang siang.`},1010:{ex:`午後に勉強します。`,translation:`Saya belajar setelah tengah hari.`},1011:{ex:`正午に勉強します。`,translation:`Saya belajar pada tengah hari.`},1012:{ex:`平日に勉強します。`,translation:`Saya belajar pada hari kerja.`},1013:{ex:`休日に勉強します。`,translation:`Saya belajar pada hari libur.`},1014:{ex:`毎日、日本語を勉強します。`,translation:`Setiap hari, saya belajar bahasa Jepang.`},1015:{ex:`毎朝、日本語を勉強します。`,translation:`Setiap pagi, saya belajar bahasa Jepang.`},1016:{ex:`毎晩、日本語を勉強します。`,translation:`Setiap malam, saya belajar bahasa Jepang.`},1017:{ex:`毎週、日本語を勉強します。`,translation:`Setiap minggu, saya belajar bahasa Jepang.`},1018:{ex:`毎月、日本語を勉強します。`,translation:`Setiap bulan, saya belajar bahasa Jepang.`},1019:{ex:`一時間、日本語を勉強します。`,translation:`Saya belajar bahasa Jepang selama satu jam.`,rom:`ichi jikan`},1020:{ex:`三十分、日本語を勉強します。`,translation:`Saya belajar bahasa Jepang selama tiga puluh menit.`},1021:{ex:`一日中、日本語を勉強します。`,translation:`Sepanjang hari, saya belajar bahasa Jepang.`},1022:{ex:`一月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Januari.`},1023:{ex:`二月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Februari.`},1024:{ex:`三月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Maret.`},1025:{ex:`四月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan April.`},1026:{ex:`五月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Mei.`},1027:{ex:`六月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Juni.`},1028:{ex:`七月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Juli.`},1029:{ex:`八月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Agustus.`},1030:{ex:`九月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan September.`},1031:{ex:`十月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Oktober.`},1032:{ex:`十一月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan November.`},1033:{ex:`十二月に日本へ行きます。`,translation:`Saya pergi ke Jepang pada bulan Desember.`},1034:{ex:`「零」と書いてください。`,translation:`Tolong tulis angka nol.`},1035:{ex:`「一」と書いてください。`,translation:`Tolong tulis angka satu.`},1036:{ex:`「二」と書いてください。`,translation:`Tolong tulis angka dua.`},1037:{ex:`「三」と書いてください。`,translation:`Tolong tulis angka tiga.`},1038:{more:[[`し`,`Empat, misalnya dalam 四月 (April)`]],ex:`「四」と書いてください。`,translation:`Tolong tulis angka empat.`},1039:{ex:`「五」と書いてください。`,translation:`Tolong tulis angka lima.`},1040:{ex:`「六」と書いてください。`,translation:`Tolong tulis angka enam.`},1041:{more:[[`しち`,`Tujuh, misalnya dalam 七時 (pukul tujuh)`]],ex:`「七」と書いてください。`,translation:`Tolong tulis angka tujuh.`},1042:{ex:`「八」と書いてください。`,translation:`Tolong tulis angka delapan.`},1043:{more:[[`く`,`Sembilan, misalnya dalam 九時 (pukul sembilan)`]],ex:`「九」と書いてください。`,translation:`Tolong tulis angka sembilan.`},1044:{more:[[`とお`,`Sepuluh (hitungan benda)`]],ex:`「十」と書いてください。`,translation:`Tolong tulis angka sepuluh.`},1045:{ex:`「十一」と書いてください。`,translation:`Tolong tulis angka sebelas.`},1046:{ex:`「十二」と書いてください。`,translation:`Tolong tulis angka dua belas.`},1047:{ex:`「二十」と書いてください。`,translation:`Tolong tulis angka dua puluh.`},1048:{ex:`「百」と書いてください。`,translation:`Tolong tulis angka seratus.`},1049:{ex:`「千」と書いてください。`,translation:`Tolong tulis angka seribu.`},1050:{ex:`「一万」と書いてください。`,translation:`Tolong tulis angka sepuluh ribu.`},1051:{ex:`百円です。`,translation:`Harganya seratus yen.`},1052:{ex:`「百万」と書いてください。`,translation:`Tolong tulis angka satu juta.`},1053:{ex:`「一億」と書いてください。`,translation:`Tolong tulis angka seratus juta.`},1054:{ex:`りんごを一つください。`,translation:`Tolong beri saya satu buah apel.`},1055:{ex:`りんごを二つください。`,translation:`Tolong beri saya dua buah apel.`},1056:{ex:`りんごを三つください。`,translation:`Tolong beri saya tiga buah apel.`},1057:{ex:`りんごを四つください。`,translation:`Tolong beri saya empat buah apel.`},1058:{ex:`りんごを五つください。`,translation:`Tolong beri saya lima buah apel.`},1059:{ex:`りんごを六つください。`,translation:`Tolong beri saya enam buah apel.`},1060:{ex:`りんごを七つください。`,translation:`Tolong beri saya tujuh buah apel.`},1061:{ex:`りんごを八つください。`,translation:`Tolong beri saya delapan buah apel.`},1062:{ex:`りんごを九つください。`,translation:`Tolong beri saya sembilan buah apel.`},1063:{ex:`学生が一人います。`,translation:`Ada satu orang mahasiswa.`},1064:{ex:`学生が二人います。`,translation:`Ada dua orang mahasiswa.`},1065:{ex:`学生が三人います。`,translation:`Ada tiga orang mahasiswa.`},1066:{ex:`学生が四人います。`,translation:`Ada empat orang mahasiswa.`},1067:{ex:`学生が五人います。`,translation:`Ada lima orang mahasiswa.`},1068:{ex:`数を教えてください。`,translation:`Tolong beri tahu saya jumlah.`},1069:{ex:`値段を教えてください。`,translation:`Tolong beri tahu saya harga.`},1070:{ex:`金額を教えてください。`,translation:`Tolong beri tahu saya nominal uang.`},1071:{ex:`年齢を教えてください。`,translation:`Tolong beri tahu saya usia.`},1072:{ex:`時間を教えてください。`,translation:`Tolong beri tahu saya waktu.`},1073:{ex:`日付を教えてください。`,translation:`Tolong beri tahu saya tanggal.`},1074:{ex:`朝ご飯を食べます。`,translation:`Saya sarapan.`},1075:{ex:`水を飲みます。`,translation:`Saya minum air.`},1076:{ex:`海を見ます。`,translation:`Saya melihat laut.`},1077:{ex:`音楽を聞きます。`,translation:`Saya mendengarkan musik.`},1078:{ex:`漫画を読みます。`,translation:`Saya membaca komik.`},1079:{ex:`名前を書きます。`,translation:`Saya menulis nama.`},1080:{ex:`日本語で話します。`,translation:`Saya berbicara dalam bahasa Jepang.`},1081:{ex:`ありがとうと言います。`,translation:`Saya mengucapkan terima kasih.`},1082:{more:[[`ゆく`,`Pergi, berjalan (sering dalam tulisan atau lagu)`]],ex:`学校へ行きます。`,translation:`Saya pergi ke sekolah.`},1083:{ex:`友達が来ます。`,translation:`Teman saya datang.`},1084:{ex:`家に帰ります。`,translation:`Saya pulang ke rumah.`},1085:{ex:`駅まで歩きます。`,translation:`Saya berjalan ke stasiun.`},1086:{ex:`公園で走ります。`,translation:`Saya berlari di taman.`},1087:{ex:`六時に起きます。`,translation:`Saya bangun pukul enam.`},1088:{ex:`もう寝ます。`,translation:`Saya mau tidur sekarang.`},1089:{ex:`手を洗います。`,translation:`Saya mencuci tangan.`},1090:{ex:`シャツを着ます。`,translation:`Saya memakai kemeja.`},1091:{ex:`上着を脱ぎます。`,translation:`Saya melepas jaket.`},1092:{ex:`部屋に入ります。`,translation:`Saya masuk kamar.`},1093:{ex:`家を出ます。`,translation:`Saya keluar rumah.`},1094:{ex:`窓を開けます。`,translation:`Saya membuka jendela.`},1095:{ex:`ドアを閉めます。`,translation:`Saya menutup pintu.`},1096:{ex:`カメラを買います。`,translation:`Saya membeli kamera.`},1097:{ex:`車を売ります。`,translation:`Saya menjual mobil.`},1098:{ex:`お金を払います。`,translation:`Saya membayar.`},1099:{ex:`ここで待ちます。`,translation:`Saya menunggu di sini.`},1100:{ex:`先生に会います。`,translation:`Saya menemui guru.`},1101:{ex:`会社で働きます。`,translation:`Saya bekerja di perusahaan.`},1102:{ex:`少し休みます。`,translation:`Saya istirahat sebentar.`},1103:{ex:`友達と遊びます。`,translation:`Saya bermain dengan teman.`},1104:{ex:`ピアノを習います。`,translation:`Saya belajar piano.`},1105:{ex:`英語を教えます。`,translation:`Saya mengajar bahasa Inggris.`},1106:{ex:`漢字を覚えます。`,translation:`Saya menghafal kanji.`},1107:{ex:`時々名前を忘れます。`,translation:`Saya kadang lupa nama.`},1108:{ex:`日本語が少し分かります。`,translation:`Saya sedikit mengerti bahasa Jepang.`},1109:{ex:`本を借ります。`,translation:`Saya meminjam buku.`},1110:{ex:`傘を貸します。`,translation:`Saya meminjamkan payung.`},1111:{ex:`本を返します。`,translation:`Saya mengembalikan buku.`},1112:{ex:`荷物を持ちます。`,translation:`Saya membawa barang.`},1113:{ex:`机に置きます。`,translation:`Saya meletakkannya di meja.`},1114:{ex:`ペンを取ります。`,translation:`Saya mengambil pena.`},1115:{ex:`スマホを使います。`,translation:`Saya menggunakan ponsel pintar.`},1116:{ex:`お弁当を作ります。`,translation:`Saya membuat bekal.`},1117:{ex:`紙を切ります。`,translation:`Saya memotong kertas.`},1118:{ex:`メールを送ります。`,translation:`Saya mengirim surel.`},1119:{ex:`鍵を探します。`,translation:`Saya mencari kunci.`},1120:{ex:`電車に乗ります。`,translation:`Saya naik kereta.`},1121:{ex:`次の駅で降ります。`,translation:`Saya turun di stasiun berikutnya.`},1122:{ex:`ここに立ちます。`,translation:`Saya berdiri di sini.`},1123:{ex:`ここに座ります。`,translation:`Saya duduk di sini.`},1124:{ex:`このかばんは大きいです。`,translation:`Tas ini besar.`},1125:{ex:`このかばんは小さいです。`,translation:`Tas ini kecil.`},1126:{ex:`新しいスマホが欲しいです。`,translation:`Saya ingin punya ponsel pintar baru.`},1127:{ex:`これは古い写真です。`,translation:`Ini foto lama.`},1128:{ex:`この時計は高いです。`,translation:`Jam ini mahal.`},1129:{ex:`このかばんは安いです。`,translation:`Tas ini murah.`},1130:{ex:`このかばんは重いです。`,translation:`Tas ini berat.`},1131:{ex:`このかばんは軽いです。`,translation:`Tas ini ringan.`},1132:{ex:`この猫はかわいいです。`,translation:`Kucing ini lucu.`},1133:{ex:`このかばんは丈夫です。`,translation:`Tas ini awet.`},1134:{ex:`このかばんは便利です。`,translation:`Tas ini praktis.`},1135:{ex:`このかばんは不便です。`,translation:`Tas ini tidak praktis.`},1136:{ex:`赤いかばんを買いました。`,translation:`Saya membeli tas merah.`},1137:{ex:`空が青いです。`,translation:`Langitnya biru.`},1138:{ex:`このかばんは白いです。`,translation:`Tas ini putih.`},1139:{ex:`このかばんは黒いです。`,translation:`Tas ini hitam.`},1140:{ex:`このかばんは黄色いです。`,translation:`Tas ini kuning.`},1141:{ex:`この道は長いです。`,translation:`Jalan ini panjang.`},1142:{ex:`この道は短いです。`,translation:`Jalan ini pendek.`},1143:{ex:`この道は広いです。`,translation:`Jalan ini luas.`},1144:{ex:`この道は狭いです。`,translation:`Jalan ini sempit.`},1145:{ex:`この道は明るいです。`,translation:`Jalan ini terang.`},1146:{ex:`この道は暗いです。`,translation:`Jalan ini gelap.`},1147:{ex:`この道は静かです。`,translation:`Jalan ini tenang.`},1148:{ex:`この道はにぎやかです。`,translation:`Jalan ini ramai.`},1149:{ex:`この道は危ないです。`,translation:`Jalan ini berbahaya.`},1150:{ex:`この料理はおいしいです。`,translation:`Masakan ini enak.`},1151:{ex:`この料理は甘いです。`,translation:`Masakan ini manis.`},1152:{ex:`この料理は辛いです。`,translation:`Masakan ini pedas.`},1153:{ex:`この料理は苦いです。`,translation:`Masakan ini pahit.`},1154:{ex:`この料理は酸っぱいです。`,translation:`Masakan ini asam.`},1155:{ex:`この料理はしょっぱいです。`,translation:`Masakan ini asin.`},1156:{ex:`このお茶は熱いです。`,translation:`Teh ini panas.`},1157:{ex:`この水は冷たいです。`,translation:`Air ini dingin.`},1158:{ex:`今日は暑いです。`,translation:`Hari ini cuacanya panas.`},1159:{ex:`今日は寒いです。`,translation:`Hari ini cuacanya dingin.`},1160:{ex:`今日は涼しいです。`,translation:`Hari ini sejuk.`},1161:{ex:`今日は暖かいです。`,translation:`Hari ini hangat.`},1162:{ex:`今日は忙しいです。`,translation:`Hari ini saya sibuk.`},1163:{ex:`今日は楽しいです。`,translation:`Hari ini menyenangkan.`},1164:{ex:`この問題は難しいです。`,translation:`Soal ini sulit.`},1165:{ex:`この問題は易しいです。`,translation:`Soal ini mudah.`},1166:{ex:`この問題は面白いです。`,translation:`Soal ini menarik.`},1167:{ex:`この問題は簡単です。`,translation:`Soal ini sederhana.`},1168:{ex:`この問題は複雑です。`,translation:`Soal ini rumit.`},1169:{ex:`「おはようございます」と言いました。`,translation:`Saya mengucapkan “Selamat pagi”.`,rom:`ohayō gozaimasu`},1170:{ex:`先生に「こんにちは」と言いました。`,translation:`Saya menyapa guru dengan ucapan “konnichiwa”.`,rom:`konnichiwa`},1171:{ex:`「こんばんは」と言いました。`,translation:`Saya mengucapkan “Selamat malam”.`,rom:`konbanwa`},1172:{ex:`「おやすみなさい」と言いました。`,translation:`Saya mengucapkan “Selamat tidur”.`},1173:{ex:`「さようなら」と言いました。`,translation:`Saya mengucapkan “Selamat tinggal”.`},1174:{ex:`「また明日」と言いました。`,translation:`Saya mengucapkan “Sampai besok”.`,rom:`mata ashita`},1175:{ex:`「じゃあね」と言いました。`,translation:`Saya mengucapkan “Sampai nanti”.`,rom:`jā ne`},1176:{ex:`「はじめまして」と言いました。`,translation:`Saya mengucapkan “Salam kenal”.`},1177:{ex:`「よろしくお願いします」と言いました。`,translation:`Saya mengucapkan “Mohon kerja samanya”.`,rom:`yoroshiku onegai shimasu`},1178:{ex:`「どういたしまして」と言いました。`,translation:`Saya mengucapkan “Sama-sama”.`},1179:{ex:`「ごめんなさい」と言いました。`,translation:`Saya mengucapkan “Maafkan saya”.`},1180:{ex:`「失礼します」と言いました。`,translation:`Saya mengucapkan permisi.`,rom:`shitsurei shimasu`},1181:{ex:`「お疲れ様です」と言いました。`,translation:`Saya mengucapkan “Terima kasih atas kerja kerasnya”.`,rom:`otsukaresama desu`},1182:{ex:`食べる前に「いただきます」と言います。`,translation:`Sebelum makan, kita mengucapkan “itadakimasu”.`},1183:{ex:`「ごちそうさまでした」と言いました。`,translation:`Saya mengucapkan “Terima kasih atas hidangannya”.`,rom:`gochisōsama deshita`},1184:{ex:`「行ってきます」と言いました。`,translation:`Saya mengucapkan “Saya berangkat”.`,rom:`itte kimasu`},1185:{ex:`「行ってらっしゃい」と言いました。`,translation:`Saya mengucapkan “Hati-hati di jalan”.`},1186:{ex:`「ただいま」と言いました。`,translation:`Saya mengucapkan “Saya pulang”.`},1187:{ex:`「おかえりなさい」と言いました。`,translation:`Saya mengucapkan “Selamat datang kembali”.`},1188:{ex:`「いらっしゃいませ」と言いました。`,translation:`Saya mengucapkan “Selamat datang di toko”.`},1189:{ex:`「おめでとうございます」と言いました。`,translation:`Saya mengucapkan “Selamat”.`,rom:`omedetō gozaimasu`},1190:{ex:`「お元気ですか」と言いました。`,translation:`Saya mengucapkan “Apa kabar?”.`,rom:`ogenki desu ka`},1191:{ex:`「元気です」と言いました。`,translation:`Saya mengucapkan “Saya baik-baik saja”.`,rom:`genki desu`},1192:{ex:`「大丈夫です」と言いました。`,translation:`Saya mengucapkan “Tidak apa-apa”.`,rom:`daijōbu desu`},1193:{ex:`「分かりました」と言いました。`,translation:`Saya mengucapkan “Saya mengerti”.`},1194:{ex:`「分かりません」と言いました。`,translation:`Saya mengucapkan “Saya tidak mengerti”.`},1195:{ex:`すみません、もう一度お願いします。`,translation:`Maaf, tolong ulangi sekali lagi.`,rom:`mō ichido onegai shimasu`},1196:{ex:`「ちょっと待ってください」と言いました。`,translation:`Saya mengucapkan “Tolong tunggu sebentar”.`,rom:`chotto matte kudasai`},1197:{ex:`水をお願いします。`,translation:`Saya minta air, tolong.`,rom:`onegai shimasu`},1198:{ex:`「そうです」と言いました。`,translation:`Saya mengucapkan “Benar begitu”.`,rom:`sō desu`},1199:{ex:`そのかばん、いいですね。`,translation:`Tas itu bagus, ya.`,rom:`ii desu ne`},1200:{ex:`毎朝、運動をします。`,translation:`Saya berolahraga setiap pagi.`},1201:{ex:`机の上に本があります。`,translation:`Ada buku di atas meja.`},1202:{ex:`庭に猫がいます。`,translation:`Ada kucing di halaman.`},1203:{ex:`料理ができます。`,translation:`Saya bisa memasak.`},1204:{ex:`先生になりたいです。`,translation:`Saya ingin menjadi guru.`},1205:{ex:`新しいスマホを選びます。`,translation:`Saya memilih ponsel pintar baru.`},1206:{ex:`ノートパソコンと携帯電話を比べます。`,translation:`Saya membandingkan laptop dan ponsel.`},1207:{ex:`明日、旅行の日を決めます。`,translation:`Besok saya menentukan tanggal perjalanan.`},1208:{ex:`答えを考えています。`,translation:`Saya sedang memikirkan jawabannya.`},1209:{ex:`この本は面白いと思います。`,translation:`Menurut saya buku ini menarik.`},1210:{ex:`彼の名前を知っています。`,translation:`Saya tahu namanya.`},1211:{ex:`辞書で意味を調べます。`,translation:`Saya mencari artinya di kamus.`},1212:{ex:`夜、日本語を勉強します。`,translation:`Saya belajar bahasa Jepang pada malam hari.`},1213:{ex:`毎日会話を練習します。`,translation:`Saya berlatih percakapan setiap hari.`},1214:{ex:`授業の後で復習します。`,translation:`Saya mengulang pelajaran setelah kelas.`},1215:{ex:`先生に質問します。`,translation:`Saya bertanya kepada guru.`},1216:{ex:`日本語で答えます。`,translation:`Saya menjawab dalam bahasa Jepang.`},1217:{ex:`使い方を説明します。`,translation:`Saya menjelaskan cara pakainya.`},1218:{ex:`友達に写真を見せます。`,translation:`Saya memperlihatkan foto kepada teman.`},1219:{ex:`家族に予定を伝えます。`,translation:`Saya menyampaikan rencana kepada keluarga.`},1220:{ex:`タクシーを呼びます。`,translation:`Saya memanggil taksi.`},1221:{ex:`水を二つ頼みます。`,translation:`Saya memesan dua gelas air.`},1222:{ex:`母の料理を手伝います。`,translation:`Saya membantu ibu memasak.`},1223:{ex:`友達に花をあげます。`,translation:`Saya memberi bunga kepada teman.`},1224:{ex:`兄に本をもらいました。`,translation:`Saya mendapat buku dari kakak laki-laki.`},1225:{ex:`妹がペンをくれました。`,translation:`Adik perempuan memberi saya pena.`},1226:{ex:`受付で鍵を渡します。`,translation:`Saya menyerahkan kunci di resepsionis.`},1227:{ex:`荷物を受け取りました。`,translation:`Saya sudah menerima paket.`},1228:{ex:`家まで荷物を届けます。`,translation:`Saya mengantarkan paket sampai ke rumah.`},1229:{ex:`今日、手紙が届きました。`,translation:`Suratnya sampai hari ini.`},1230:{ex:`部屋に椅子を運びます。`,translation:`Saya mengangkat kursi ke kamar.`},1231:{ex:`机の上を片付けます。`,translation:`Saya merapikan permukaan meja.`},1232:{ex:`毎朝、部屋を掃除します。`,translation:`Saya membersihkan kamar setiap pagi.`},1233:{ex:`日曜日に洗濯します。`,translation:`Saya mencuci pakaian pada hari Minggu.`},1234:{ex:`外に服を干します。`,translation:`Saya menjemur pakaian di luar.`},1235:{ex:`タオルで手を拭きます。`,translation:`Saya mengelap tangan dengan handuk.`},1236:{ex:`ごみを捨ててください。`,translation:`Tolong buang sampahnya.`},1237:{ex:`道で鍵を拾いました。`,translation:`Saya menemukan dan memungut kunci di jalan.`},1238:{ex:`かばんに本を入れます。`,translation:`Saya memasukkan buku ke tas.`},1239:{ex:`財布からお金を出します。`,translation:`Saya mengeluarkan uang dari dompet.`},1240:{more:[[`ひらく`,`Membuka, mengadakan`]],ex:`ドアが開きました。`,translation:`Pintunya terbuka.`},1241:{ex:`窓が閉まりました。`,translation:`Jendelanya tertutup.`},1242:{ex:`電気をつけます。`,translation:`Saya menyalakan lampu.`},1243:{ex:`テレビを消します。`,translation:`Saya mematikan televisi.`},1244:{ex:`時計が動いています。`,translation:`Jamnya berjalan.`},1245:{ex:`バスが駅で止まります。`,translation:`Bus berhenti di stasiun.`},1246:{ex:`ここに車を止めます。`,translation:`Saya menghentikan mobil di sini.`},1247:{ex:`パソコンが壊れました。`,translation:`Komputernya rusak.`},1248:{ex:`自転車を直します。`,translation:`Saya memperbaiki sepeda.`},1249:{ex:`スマホを充電します。`,translation:`Saya mengisi daya ponsel.`},1250:{ex:`このボタンを押します。`,translation:`Saya menekan tombol ini.`},1251:{ex:`ドアを引いてください。`,translation:`Tolong tarik pintunya.`},1252:{ex:`父に電話します。`,translation:`Saya menelepon ayah.`},1253:{ex:`ホテルの部屋を予約します。`,translation:`Saya memesan kamar hotel.`},1254:{ex:`予約の時間を確認します。`,translation:`Saya memeriksa kembali jam reservasi.`},1255:{ex:`後で連絡します。`,translation:`Saya akan menghubungimu nanti.`},1256:{ex:`写真を撮ってもいいですか。`,translation:`Bolehkah saya mengambil foto?`},1257:{ex:`画面に顔が映っています。`,translation:`Wajah tampak di layar.`},1258:{ex:`ここから山が見えます。`,translation:`Gunung terlihat dari sini.`},1259:{ex:`鳥の声が聞こえます。`,translation:`Suara burung terdengar.`},1260:{ex:`朝、シャワーを浴びます。`,translation:`Saya mandi dengan pancuran pada pagi hari.`},1261:{ex:`寝る前に歯を磨きます。`,translation:`Saya menggosok gigi sebelum tidur.`},1262:{ex:`新しい靴を履きます。`,translation:`Saya memakai sepatu baru.`},1263:{ex:`帽子をかぶります。`,translation:`Saya memakai topi.`},1264:{ex:`部屋で着替えます。`,translation:`Saya berganti pakaian di kamar.`},1265:{ex:`眼鏡を掛けます。`,translation:`Saya memakai kacamata.`},1266:{ex:`週末に料理します。`,translation:`Saya memasak pada akhir pekan.`},1267:{ex:`魚を焼きます。`,translation:`Saya memanggang ikan.`},1268:{ex:`野菜を煮ます。`,translation:`Saya merebus sayuran dengan bumbu.`},1269:{ex:`卵と牛乳を混ぜます。`,translation:`Saya mencampur telur dan susu.`},1270:{ex:`お湯を沸かします。`,translation:`Saya mendidihkan air.`},1271:{ex:`冷蔵庫で水を冷やします。`,translation:`Saya mendinginkan air di kulkas.`},1272:{ex:`スープを温めます。`,translation:`Saya menghangatkan sup.`},1273:{ex:`店の前に並びます。`,translation:`Saya mengantre di depan toko.`},1274:{ex:`机に本を並べます。`,translation:`Saya menata buku berjajar di meja.`},1275:{ex:`橋を渡ります。`,translation:`Saya menyeberangi jembatan.`},1276:{ex:`次の角を右に曲がります。`,translation:`Saya belok kanan di tikungan berikutnya.`},1277:{ex:`毎日この道を通ります。`,translation:`Saya melewati jalan ini setiap hari.`},1278:{ex:`九時に駅に着きます。`,translation:`Saya tiba di stasiun pukul sembilan.`},1279:{ex:`教室に戻ります。`,translation:`Saya kembali ke ruang kelas.`},1280:{ex:`東京で電車を乗り換えます。`,translation:`Saya berganti kereta di Tokyo.`},1281:{ex:`授業に遅れました。`,translation:`Saya terlambat masuk kelas.`},1282:{ex:`駅まで急ぎます。`,translation:`Saya bergegas ke stasiun.`},1283:{ex:`山に登ります。`,translation:`Saya mendaki gunung.`},1284:{ex:`ホテルに泊まります。`,translation:`Saya menginap di hotel.`},1285:{ex:`海で泳ぎます。`,translation:`Saya berenang di laut.`},1286:{ex:`鳥が空を飛んでいます。`,translation:`Burung sedang terbang di langit.`},1287:{ex:`一緒に歌いましょう。`,translation:`Mari bernyanyi bersama.`},1288:{ex:`友達と踊ります。`,translation:`Saya menari bersama teman.`},1289:{ex:`みんなで笑いました。`,translation:`Kami semua tertawa.`},1290:{ex:`赤ちゃんが泣いています。`,translation:`Bayi sedang menangis.`},1291:{ex:`父が怒りました。`,translation:`Ayah marah.`},1292:{ex:`母がとても喜びました。`,translation:`Ibu sangat senang.`},1293:{ex:`お金がなくて困っています。`,translation:`Saya kesulitan karena tidak punya uang.`},1294:{ex:`今日はとても疲れました。`,translation:`Hari ini saya sangat lelah.`},1295:{ex:`練習を始めます。`,translation:`Saya memulai latihan.`},1296:{ex:`九時に授業が始まります。`,translation:`Kelas dimulai pukul sembilan.`},1297:{ex:`五時に仕事が終わります。`,translation:`Pekerjaan selesai pukul lima.`},1298:{ex:`日本語の勉強を続けます。`,translation:`Saya melanjutkan belajar bahasa Jepang.`},1299:{ex:`明日も頑張ります。`,translation:`Besok saya akan berusaha sebaik mungkin lagi.`},1300:{ex:`家賃を払いました。`,translation:`Saya sudah membayar sewa rumah.`},1301:{ex:`電気代を払いました。`,translation:`Saya sudah membayar tagihan listrik.`},1302:{ex:`水道代を払いました。`,translation:`Saya sudah membayar tagihan air.`},1303:{ex:`ガス代を払いました。`,translation:`Saya sudah membayar tagihan gas.`},1304:{ex:`代金を払いました。`,translation:`Saya sudah membayar harga yang harus dibayar.`},1305:{ex:`送料を払いました。`,translation:`Saya sudah membayar ongkos kirim.`},1306:{ex:`会費を払いました。`,translation:`Saya sudah membayar iuran anggota.`},1307:{ex:`入場料を払いました。`,translation:`Saya sudah membayar biaya masuk.`},1308:{ex:`税金を払いました。`,translation:`Saya sudah membayar pajak.`},1309:{ex:`銀行で手数料を払いました。`,translation:`Saya membayar biaya layanan di bank.`},1310:{ex:`お釣りを数えました。`,translation:`Saya menghitung uang kembalian.`},1311:{ex:`レシートをもらいました。`,translation:`Saya mendapat struk belanja.`},1312:{ex:`領収書をお願いします。`,translation:`Saya minta kuitansi.`},1313:{ex:`割引券をもらいました。`,translation:`Saya mendapat kupon diskon.`},1314:{ex:`今日は給料をもらう日です。`,translation:`Hari ini saya menerima gaji.`},1315:{ex:`お小遣いをもらいました。`,translation:`Saya mendapat uang saku.`},1316:{ex:`お土産をもらいました。`,translation:`Saya mendapat oleh-oleh.`},1317:{ex:`卒業のお祝いをもらいました。`,translation:`Saya menerima hadiah kelulusan.`},1318:{ex:`招待状をもらいました。`,translation:`Saya mendapat undangan tertulis.`},1319:{ex:`返事をもらいました。`,translation:`Saya mendapat balasan.`},1320:{ex:`現金を持ってきてください。`,translation:`Tolong bawa uang tunai.`},1321:{ex:`小銭を持ってきてください。`,translation:`Tolong bawa uang receh.`},1322:{ex:`印鑑を持ってきてください。`,translation:`Tolong bawa stempel pribadi.`},1323:{ex:`身分証明書を持ってきてください。`,translation:`Tolong bawa kartu identitas.`,rom:`mibun shōmeisho`},1324:{ex:`通帳を持ってきてください。`,translation:`Tolong bawa buku tabungan.`},1325:{ex:`保険証を持ってきてください。`,translation:`Tolong bawa kartu asuransi.`},1326:{ex:`申込書を持ってきてください。`,translation:`Tolong bawa formulir pendaftaran.`},1327:{ex:`書類を持ってきてください。`,translation:`Tolong bawa dokumen.`},1328:{ex:`伝票を持ってきてください。`,translation:`Tolong bawa slip transaksi.`},1329:{ex:`保証書を持ってきてください。`,translation:`Tolong bawa kartu garansi.`},1330:{ex:`売り場はどこにありますか。`,translation:`Di mana area penjualan?`},1331:{ex:`試着室はどこにありますか。`,translation:`Di mana kamar pas?`},1332:{ex:`レジの前に並びました。`,translation:`Saya mengantre di depan kasir.`},1333:{ex:`案内所はどこにありますか。`,translation:`Di mana pusat informasi?`},1334:{ex:`品物はどこにありますか。`,translation:`Di mana barang dagangan?`},1335:{ex:`商品はどこにありますか。`,translation:`Di mana produk?`},1336:{ex:`贈り物はどこにありますか。`,translation:`Di mana bingkisan?`},1337:{ex:`日用品はどこにありますか。`,translation:`Di mana keperluan sehari-hari?`},1338:{ex:`食料品はどこにありますか。`,translation:`Di mana bahan pangan?`},1339:{ex:`自動販売機はどこにありますか。`,translation:`Di mana mesin penjual otomatis?`},1340:{ex:`会計をお願いします。`,translation:`Saya minta perhitungan tagihan.`},1341:{ex:`包装をお願いします。`,translation:`Saya minta pembungkusan.`},1342:{ex:`配達をお願いします。`,translation:`Saya minta pengantaran.`},1343:{ex:`返品をお願いします。`,translation:`Saya minta pengembalian barang.`},1344:{ex:`交換をお願いします。`,translation:`Saya minta penukaran.`},1345:{ex:`修理をお願いします。`,translation:`Saya minta perbaikan barang.`},1346:{ex:`注文をお願いします。`,translation:`Saya minta pesanan.`},1347:{ex:`ご飯のおかわりをお願いします。`,translation:`Saya minta tambah nasi satu porsi.`},1348:{ex:`学生には割引があります。`,translation:`Ada potongan harga untuk pelajar.`},1349:{ex:`見積もりをお願いします。`,translation:`Saya minta perkiraan biaya.`},1350:{ex:`改札で切符を見せました。`,translation:`Saya menunjukkan tiket di gerbang pemeriksaan.`},1351:{ex:`待合室で待っています。`,translation:`Saya menunggu di ruang tunggu.`},1352:{ex:`広場で待っています。`,translation:`Saya menunggu di alun-alun.`},1353:{ex:`東口で待っています。`,translation:`Saya menunggu di pintu timur.`},1354:{ex:`西口で待っています。`,translation:`Saya menunggu di pintu barat.`},1355:{ex:`南口で待っています。`,translation:`Saya menunggu di pintu selatan.`},1356:{ex:`北口で待っています。`,translation:`Saya menunggu di pintu utara.`},1357:{ex:`終点まで乗りました。`,translation:`Saya naik sampai pemberhentian terakhir.`},1358:{ex:`一番線で待っています。`,translation:`Saya menunggu di jalur nomor satu.`},1359:{ex:`駅前で待っています。`,translation:`Saya menunggu di depan stasiun.`},1360:{ex:`急行に乗りました。`,translation:`Saya naik kereta ekspres.`},1361:{ex:`特急に乗りました。`,translation:`Saya naik kereta ekspres terbatas.`},1362:{ex:`普通列車は各駅に止まります。`,translation:`Kereta lokal berhenti di setiap stasiun.`},1363:{ex:`最終電車に乗りました。`,translation:`Saya naik kereta terakhir.`},1364:{ex:`始発に乗りました。`,translation:`Saya naik kereta pertama.`},1365:{ex:`観光バスに乗りました。`,translation:`Saya naik bus wisata.`},1366:{ex:`夜行バスに乗りました。`,translation:`Saya naik bus malam.`},1367:{ex:`汽車に乗りました。`,translation:`Saya naik kereta uap.`},1368:{ex:`快速に乗りました。`,translation:`Saya naik kereta cepat lokal.`},1369:{ex:`レンタカーに乗りました。`,translation:`Saya naik mobil sewaan.`},1370:{ex:`運賃を確認しました。`,translation:`Saya mengecek tarif perjalanan.`},1371:{ex:`片道で五百円です。`,translation:`Tarif sekali jalan lima ratus yen.`},1372:{ex:`往復で千円です。`,translation:`Tarif pergi pulang seribu yen.`},1373:{ex:`定期券を確認しました。`,translation:`Saya mengecek tiket langganan.`},1374:{ex:`指定席を確認しました。`,translation:`Saya mengecek kursi dengan reservasi.`},1375:{ex:`自由席を確認しました。`,translation:`Saya mengecek kursi bebas.`},1376:{ex:`窓側に座りたいです。`,translation:`Saya ingin duduk di sisi jendela.`},1377:{ex:`通路を確認しました。`,translation:`Saya mengecek lorong untuk lewat.`},1378:{ex:`行き先を確認しました。`,translation:`Saya mengecek arah tujuan.`},1379:{ex:`道順を確認しました。`,translation:`Saya mengecek rute perjalanan.`},1380:{ex:`外国に行ったことがあります。`,translation:`Saya pernah pergi ke negeri asing.`},1381:{ex:`海外に行ったことがあります。`,translation:`Saya pernah pergi ke luar negeri.`},1382:{ex:`田舎に行ったことがあります。`,translation:`Saya pernah pergi ke pedesaan.`},1383:{ex:`都会に行ったことがあります。`,translation:`Saya pernah pergi ke kawasan perkotaan.`},1384:{ex:`海辺に行ったことがあります。`,translation:`Saya pernah pergi ke tepi laut.`},1385:{ex:`島国に行ったことがあります。`,translation:`Saya pernah pergi ke negara kepulauan.`},1386:{ex:`観光地に行ったことがあります。`,translation:`Saya pernah pergi ke tempat wisata.`},1387:{ex:`お城に行ったことがあります。`,translation:`Saya pernah pergi ke istana Jepang.`},1388:{ex:`庭園に行ったことがあります。`,translation:`Saya pernah pergi ke taman lanskap.`},1389:{ex:`大使館に行ったことがあります。`,translation:`Saya pernah pergi ke kedutaan besar.`},1390:{ex:`交通事故に気をつけてください。`,translation:`Berhati-hatilah terhadap kecelakaan lalu lintas.`},1391:{ex:`渋滞で遅れました。`,translation:`Saya terlambat karena macet.`},1392:{ex:`道路の工事が始まりました。`,translation:`Pekerjaan perbaikan jalan sudah dimulai.`},1393:{ex:`電車に忘れ物をしました。`,translation:`Barang saya tertinggal di kereta.`},1394:{ex:`落とし物を届けました。`,translation:`Saya menyerahkan barang temuan.`},1395:{ex:`坂に気をつけてください。`,translation:`Berhati-hatilah terhadap jalan menanjak.`},1396:{ex:`踏切に気をつけてください。`,translation:`Berhati-hatilah terhadap perlintasan kereta api.`},1397:{more:[[`かく`,`Sudut geometris`],[`つの`,`Tanduk`]],ex:`次の角を左に曲がります。`,translation:`Belok kiri di sudut jalan berikutnya.`},1398:{ex:`郵便局は反対側にあります。`,translation:`Kantor pos ada di seberang.`},1399:{ex:`近道を教えてください。`,translation:`Tolong tunjukkan jalan pintas.`},1400:{ex:`会議に少し遅れます。`,translation:`Saya akan sedikit terlambat datang ke rapat.`},1401:{ex:`打ち合わせに参加しました。`,translation:`Saya mengikuti pertemuan koordinasi.`},1402:{ex:`研修に参加しました。`,translation:`Saya mengikuti pelatihan kerja.`},1403:{ex:`説明会に参加しました。`,translation:`Saya mengikuti sesi penjelasan.`},1404:{ex:`見学に参加しました。`,translation:`Saya mengikuti kunjungan belajar.`},1405:{ex:`講座に参加しました。`,translation:`Saya mengikuti kursus.`},1406:{ex:`研究会に参加しました。`,translation:`Saya mengikuti kelompok kajian.`},1407:{ex:`毎日運動をしています。`,translation:`Saya berolahraga setiap hari.`},1408:{ex:`歓迎会に参加しました。`,translation:`Saya mengikuti pesta penyambutan.`},1409:{ex:`送別会に参加しました。`,translation:`Saya mengikuti pesta perpisahan.`},1410:{ex:`毎週レポートを書きます。`,translation:`Saya menulis laporan setiap minggu.`},1411:{ex:`作文用紙を出しました。`,translation:`Saya menyerahkan kertas karangan.`},1412:{ex:`課題を出しました。`,translation:`Saya menyerahkan tugas yang diberikan.`},1413:{ex:`履歴書を出しました。`,translation:`Saya menyerahkan daftar riwayat hidup.`},1414:{ex:`願書を出しました。`,translation:`Saya menyerahkan formulir permohonan.`},1415:{ex:`欠席届を出しました。`,translation:`Saya menyerahkan surat izin tidak hadir.`},1416:{ex:`答案を出しました。`,translation:`Saya menyerahkan lembar jawaban.`},1417:{ex:`資料を出しました。`,translation:`Saya menyerahkan bahan referensi.`},1418:{ex:`原稿を出しました。`,translation:`Saya menyerahkan naskah.`},1419:{ex:`計画書を出しました。`,translation:`Saya menyerahkan dokumen rencana.`},1420:{ex:`予習について話しました。`,translation:`Kami berbicara tentang persiapan sebelum pelajaran.`},1421:{ex:`復習について話しました。`,translation:`Kami berbicara tentang pengulangan pelajaran.`},1422:{ex:`授業料について話しました。`,translation:`Kami berbicara tentang uang sekolah.`},1423:{ex:`留学について話しました。`,translation:`Kami berbicara tentang studi di luar negeri.`},1424:{ex:`入学について話しました。`,translation:`Kami berbicara tentang masuk sekolah.`},1425:{ex:`卒業について話しました。`,translation:`Kami berbicara tentang kelulusan sekolah.`},1426:{ex:`進学について話しました。`,translation:`Kami berbicara tentang melanjutkan pendidikan.`},1427:{ex:`就職について話しました。`,translation:`Kami berbicara tentang mendapatkan pekerjaan.`},1428:{ex:`アルバイトについて話しました。`,translation:`Kami berbicara tentang pekerjaan paruh waktu.`},1429:{ex:`今日は残業がありません。`,translation:`Hari ini tidak ada lembur.`},1430:{ex:`面接は来週です。`,translation:`Wawancara seleksi minggu depan.`},1431:{ex:`出張は来週です。`,translation:`Perjalanan dinas minggu depan.`},1432:{ex:`締め切りは金曜日です。`,translation:`Batas pengumpulannya hari Jumat.`},1433:{ex:`入学試験は来週です。`,translation:`Ujian masuk sekolah minggu depan.`},1434:{ex:`発表会は来週です。`,translation:`Acara presentasi minggu depan.`},1435:{ex:`文化祭は来週です。`,translation:`Festival budaya sekolah minggu depan.`},1436:{ex:`明日の講義は休講です。`,translation:`Kuliah besok ditiadakan.`},1437:{ex:`夏休みは来週です。`,translation:`Liburan musim panas minggu depan.`},1438:{ex:`冬休みは来週です。`,translation:`Liburan musim dingin minggu depan.`},1439:{ex:`遠征は来週です。`,translation:`Lawatan tim minggu depan.`},1440:{ex:`校長があいさつをしました。`,translation:`Kepala sekolah memberi sambutan.`},1441:{ex:`同僚に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada rekan kerja.`},1442:{ex:`課長に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada kepala seksi.`},1443:{ex:`上司に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada atasan.`},1444:{ex:`部下に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada bawahan.`},1445:{ex:`社員に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada pegawai perusahaan.`},1446:{ex:`新人に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada pegawai baru.`},1447:{ex:`担当者に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada penanggung jawab.`},1448:{ex:`講師に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada pengajar kursus.`},1449:{ex:`助手に聞いてみます。`,translation:`Saya akan mencoba bertanya kepada asisten.`},1450:{ex:`腹痛で学校を休みました。`,translation:`Saya tidak masuk sekolah karena sakit perut.`},1451:{ex:`吐き気があります。`,translation:`Saya mengalami rasa mual.`},1452:{ex:`寒気があります。`,translation:`Saya mengalami rasa menggigil.`},1453:{ex:`めまいがあります。`,translation:`Saya mengalami pusing berputar.`},1454:{ex:`痛みがあります。`,translation:`Saya mengalami rasa sakit.`},1455:{ex:`鼻水が出ます。`,translation:`Hidung saya berair.`},1456:{ex:`くしゃみが出ました。`,translation:`Saya bersin.`},1457:{ex:`手にやけどをしました。`,translation:`Tangan saya terkena luka bakar.`},1458:{ex:`足に小さな傷があります。`,translation:`Ada luka kecil di kaki saya.`},1459:{ex:`心配をかけてすみません。`,translation:`Maaf sudah membuatmu khawatir.`},1460:{ex:`休憩が必要です。`,translation:`Saya memerlukan jeda istirahat.`},1461:{ex:`十分な睡眠が必要です。`,translation:`Saya perlu tidur yang cukup.`},1462:{ex:`栄養が必要です。`,translation:`Saya memerlukan gizi.`},1463:{ex:`検査が必要です。`,translation:`Saya memerlukan pemeriksaan.`},1464:{ex:`手術が必要です。`,translation:`Saya memerlukan operasi medis.`},1465:{ex:`入院が必要です。`,translation:`Saya memerlukan rawat inap.`},1466:{ex:`注射が必要です。`,translation:`Saya memerlukan suntikan.`},1467:{ex:`治療が必要です。`,translation:`Saya memerlukan perawatan medis.`},1468:{ex:`体温計が必要です。`,translation:`Saya memerlukan termometer badan.`},1469:{ex:`包帯が必要です。`,translation:`Saya memerlukan perban.`},1470:{ex:`退院について聞きました。`,translation:`Saya bertanya tentang keluar dari rumah sakit.`},1471:{ex:`受付について聞きました。`,translation:`Saya bertanya tentang meja penerimaan.`},1472:{ex:`歯科について聞きました。`,translation:`Saya bertanya tentang poli gigi.`},1473:{ex:`内科について聞きました。`,translation:`Saya bertanya tentang poli penyakit dalam.`},1474:{ex:`診察について聞きました。`,translation:`Saya bertanya tentang pemeriksaan oleh dokter.`},1475:{ex:`病室について聞きました。`,translation:`Saya bertanya tentang kamar pasien.`},1476:{ex:`体調について聞きました。`,translation:`Saya bertanya tentang kondisi tubuh.`},1477:{ex:`体重について聞きました。`,translation:`Saya bertanya tentang berat badan.`},1478:{ex:`身長について聞きました。`,translation:`Saya bertanya tentang tinggi badan.`},1479:{ex:`血圧について聞きました。`,translation:`Saya bertanya tentang tekanan darah.`},1480:{ex:`気持ちを大切にしています。`,translation:`Saya menghargai perasaan.`},1481:{ex:`これは旅行の思い出です。`,translation:`Ini kenangan dari perjalanan saya.`},1482:{ex:`約束を大切にしています。`,translation:`Saya menghargai janji.`},1483:{ex:`習慣を大切にしています。`,translation:`Saya menghargai kebiasaan.`},1484:{ex:`友情を大切にしています。`,translation:`Saya menghargai persahabatan.`},1485:{ex:`この部屋は自由に使えます。`,translation:`Ruangan ini bisa dipakai dengan bebas.`},1486:{ex:`命を大切にしています。`,translation:`Saya menghargai nyawa.`},1487:{ex:`夢を大切にしています。`,translation:`Saya menghargai impian.`},1488:{ex:`笑顔を大切にしています。`,translation:`Saya menghargai wajah tersenyum.`},1489:{ex:`関係を大切にしています。`,translation:`Saya menghargai hubungan.`},1490:{more:[[`こきょう`,`Kampung halaman`]],ex:`故郷を思い出しました。`,translation:`Saya teringat kampung halaman.`},1491:{ex:`子供の頃を思い出しました。`,translation:`Saya teringat masa kecil.`,rom:`kodomo no koro`},1492:{ex:`友達のお見舞いに行きました。`,translation:`Saya pergi menjenguk teman.`},1493:{ex:`結婚式を思い出しました。`,translation:`Saya teringat upacara pernikahan.`},1494:{ex:`お葬式を思い出しました。`,translation:`Saya teringat upacara pemakaman.`},1495:{ex:`再会を思い出しました。`,translation:`Saya teringat pertemuan kembali.`},1496:{ex:`別れを思い出しました。`,translation:`Saya teringat perpisahan.`},1497:{ex:`お礼を思い出しました。`,translation:`Saya teringat ucapan terima kasih.`},1498:{ex:`失敗を思い出しました。`,translation:`Saya teringat kegagalan.`},1499:{ex:`成功を思い出しました。`,translation:`Saya teringat keberhasilan.`},1500:{ex:`謝ることが大切です。`,translation:`Meminta maaf itu penting.`},1501:{ex:`挨拶することが大切です。`,translation:`Memberi salam itu penting.`,rom:`aisatsu suru`},1502:{ex:`相談することが大切です。`,translation:`Berkonsultasi itu penting.`,rom:`sōdan suru`},1503:{ex:`知らせることが大切です。`,translation:`Memberi tahu itu penting.`},1504:{ex:`車に気をつけることが大切です。`,translation:`Penting untuk berhati-hati terhadap mobil.`,rom:`ki o tsukeru`},1505:{ex:`守ることが大切です。`,translation:`Menjaga itu penting.`},1506:{ex:`助けることが大切です。`,translation:`Menolong itu penting.`},1507:{ex:`信じることが大切です。`,translation:`Memercayai itu penting.`},1508:{ex:`準備することが大切です。`,translation:`Mempersiapkan itu penting.`,rom:`junbi suru`},1509:{ex:`バスに間に合うように走りました。`,translation:`Saya berlari agar tidak ketinggalan bus.`,rom:`ma ni au`},1510:{ex:`引っ越すつもりです。`,translation:`Saya berniat pindah rumah.`},1511:{ex:`日本語の学校に通うつもりです。`,translation:`Saya berniat bersekolah di sekolah bahasa Jepang.`},1512:{ex:`日曜日に友達を訪ねるつもりです。`,translation:`Saya berniat mengunjungi teman hari Minggu.`},1513:{ex:`迎えるつもりです。`,translation:`Saya berniat menyambut.`},1514:{ex:`戻すつもりです。`,translation:`Saya berniat mengembalikan ke tempat semula.`},1515:{ex:`取りに行くつもりです。`,translation:`Saya berniat pergi mengambil.`,rom:`tori ni iku`},1516:{ex:`寄るつもりです。`,translation:`Saya berniat mampir.`},1517:{ex:`参加するつもりです。`,translation:`Saya berniat berpartisipasi.`,rom:`sanka suru`},1518:{ex:`申し込むつもりです。`,translation:`Saya berniat mendaftar.`},1519:{ex:`招待するつもりです。`,translation:`Saya berniat mengundang.`,rom:`shōtai suru`},1520:{ex:`出かける前に、連絡してください。`,translation:`Hubungi saya sebelum bepergian keluar.`},1521:{ex:`帰国する前に、連絡してください。`,translation:`Hubungi saya sebelum pulang ke negara asal.`,rom:`kikoku suru`},1522:{ex:`出発する前に、連絡してください。`,translation:`Hubungi saya sebelum berangkat.`,rom:`shuppatsu suru`},1523:{ex:`来年、結婚する予定です。`,translation:`Saya berencana menikah tahun depan.`,rom:`kekkon suru`},1524:{ex:`辞める前に、連絡してください。`,translation:`Hubungi saya sebelum mengundurkan diri.`},1525:{ex:`退院する前に、連絡してください。`,translation:`Hubungi saya sebelum keluar dari perawatan inap.`,rom:`taiin suru`},1526:{ex:`運転する前に、連絡してください。`,translation:`Hubungi saya sebelum mengemudi.`,rom:`unten suru`},1527:{ex:`集まる前に、連絡してください。`,translation:`Hubungi saya sebelum berkumpul.`},1528:{ex:`移る前に、連絡してください。`,translation:`Hubungi saya sebelum berpindah.`},1529:{ex:`発表する前に、連絡してください。`,translation:`Hubungi saya sebelum mempresentasikan.`,rom:`happyō suru`},1530:{ex:`お金を数えるのを忘れました。`,translation:`Saya lupa menghitung uang.`},1531:{ex:`包むのを忘れました。`,translation:`Saya lupa membungkus.`},1532:{ex:`飾るのを忘れました。`,translation:`Saya lupa menghias.`},1533:{ex:`運動するのを忘れました。`,translation:`Saya lupa berolahraga.`,rom:`undō suru`},1534:{ex:`仕事が済むまで待ちます。`,translation:`Saya menunggu sampai pekerjaan selesai.`},1535:{ex:`冷ますのを忘れました。`,translation:`Saya lupa mendinginkan makanan panas.`},1536:{ex:`お湯が沸くまで待ちます。`,translation:`Saya menunggu sampai air mendidih.`},1537:{ex:`部屋が片付くとうれしいです。`,translation:`Saya senang saat kamar jadi rapi.`},1538:{ex:`植えるのを忘れました。`,translation:`Saya lupa menanam.`},1539:{ex:`集めるのを忘れました。`,translation:`Saya lupa mengumpulkan benda.`},1540:{ex:`間違えることがあります。`,translation:`Kadang saya melakukan kekeliruan.`},1541:{ex:`迷うことがあります。`,translation:`Kadang saya tersesat.`},1542:{ex:`寝坊することがあります。`,translation:`Kadang saya bangun kesiangan.`,rom:`nebō suru`},1543:{ex:`落とすことがあります。`,translation:`Kadang saya menjatuhkan.`},1544:{ex:`転ぶことがあります。`,translation:`Kadang saya terjatuh.`},1545:{ex:`驚くことがあります。`,translation:`Kadang saya terkejut.`},1546:{ex:`心配することがあります。`,translation:`Kadang saya merasa khawatir.`,rom:`shinpai suru`},1547:{ex:`思い出すことがあります。`,translation:`Kadang saya mengingat kembali.`},1548:{ex:`遅刻することがあります。`,translation:`Kadang saya datang terlambat.`,rom:`chikoku suru`},1549:{ex:`けんかすることがあります。`,translation:`Kadang saya bertengkar.`,rom:`kenka suru`},1550:{ex:`この部屋はきれいです。`,translation:`Kamar ini bersih dan indah.`},1551:{ex:`この部屋は汚いです。`,translation:`Kamar ini kotor.`},1552:{ex:`この部屋はうるさいです。`,translation:`Kamar ini berisik.`},1553:{ex:`一人で住むのは寂しいです。`,translation:`Tinggal sendiri terasa sepi.`},1554:{ex:`この部屋は蒸し暑いです。`,translation:`Kamar ini panas dan lembap.`},1555:{ex:`木陰の涼しさが好きです。`,translation:`Saya suka kesejukan di bawah naungan pohon.`},1556:{ex:`この部屋は快適です。`,translation:`Kamar ini nyaman.`},1557:{ex:`この部屋は安全です。`,translation:`Kamar ini aman.`},1558:{ex:`試合がなくなって残念です。`,translation:`Sayang sekali pertandingannya dibatalkan.`},1559:{ex:`これは珍しい鳥です。`,translation:`Ini burung langka.`},1560:{ex:`あの人は親切です。`,translation:`Orang itu baik hati.`},1561:{ex:`あの人は優しいです。`,translation:`Orang itu lembut hati.`},1562:{ex:`あの人は厳しいです。`,translation:`Orang itu tegas.`},1563:{ex:`あの人はまじめです。`,translation:`Orang itu bersungguh-sungguh.`},1564:{ex:`あの人は丁寧です。`,translation:`Orang itu sopan dan teliti.`},1565:{ex:`あの人は正直です。`,translation:`Orang itu jujur.`},1566:{ex:`あの人は元気です。`,translation:`Orang itu sehat dan bersemangat.`},1567:{ex:`今日は特別な日です。`,translation:`Hari ini hari yang istimewa.`},1568:{ex:`あの人は若いです。`,translation:`Orang itu muda.`},1569:{ex:`あの人はおとなしいです。`,translation:`Orang itu pendiam.`},1570:{ex:`今日は眠いです。`,translation:`Hari ini saya mengantuk.`},1571:{ex:`今日は恥ずかしいです。`,translation:`Hari ini saya malu.`},1572:{ex:`今日はうれしいです。`,translation:`Hari ini saya gembira.`},1573:{ex:`今日は悲しいです。`,translation:`Hari ini saya sedih.`},1574:{ex:`今日は怖いです。`,translation:`Hari ini saya takut.`},1575:{ex:`弟は一人だと寂しがる。`,translation:`Adik laki-laki saya terlihat kesepian kalau sendiri.`},1576:{ex:`今日は暇です。`,translation:`Hari ini saya senggang.`},1577:{ex:`今日は幸せです。`,translation:`Hari ini saya bahagia.`},1578:{ex:`初めてなので、少し不安です。`,translation:`Saya sedikit cemas karena ini pertama kalinya.`},1579:{ex:`明日の旅行が楽しみです。`,translation:`Saya menantikan perjalanan besok.`},1580:{ex:`このかばんは柔らかいです。`,translation:`Tas ini lunak.`},1581:{ex:`このかばんは硬いです。`,translation:`Tas ini keras.`},1582:{ex:`このかばんは厚いです。`,translation:`Tas ini tebal.`},1583:{ex:`このかばんは薄いです。`,translation:`Tas ini tipis.`},1584:{ex:`このペンは細いです。`,translation:`Pena ini ramping.`},1585:{ex:`このロープは太いです。`,translation:`Tali ini tebal dan besar.`},1586:{ex:`このかばんは丸いです。`,translation:`Tas ini bulat.`},1587:{ex:`このかばんは四角いです。`,translation:`Tas ini berbentuk kotak.`},1588:{ex:`このかばんは美しいです。`,translation:`Tas ini indah.`},1589:{ex:`このかばんは変です。`,translation:`Tas ini aneh.`},1590:{ex:`この写真は大切です。`,translation:`Foto ini berharga.`},1591:{ex:`この問題は大事です。`,translation:`Soal ini penting.`},1592:{ex:`その答えは正しいです。`,translation:`Jawaban itu benar.`},1593:{ex:`この問題はおかしいです。`,translation:`Soal ini janggal.`},1594:{ex:`この問題はつまらないです。`,translation:`Soal ini membosankan.`},1595:{ex:`この問題はすばらしいです。`,translation:`Soal ini luar biasa bagus.`},1596:{ex:`雨がひどいです。`,translation:`Hujannya parah.`},1597:{ex:`この問題はすごいです。`,translation:`Soal ini hebat.`},1598:{ex:`予約が必要です。`,translation:`Reservasi diperlukan.`},1599:{ex:`今日中に終わるのは無理です。`,translation:`Saya tak sanggup menyelesaikannya hari ini.`},1600:{ex:`すぐ行きます。`,translation:`Saya segera pergi.`},1601:{ex:`後で行きます。`,translation:`Saya pergi nanti.`,rom:`ato de`},1602:{ex:`これから勉強します。`,translation:`Mulai sekarang saya akan belajar.`},1603:{ex:`今度行きます。`,translation:`Saya akan pergi lain kali.`},1604:{ex:`必ず行きます。`,translation:`Saya pasti pergi.`},1605:{ex:`たぶん行きます。`,translation:`Saya mungkin pergi.`},1606:{ex:`きっと行きます。`,translation:`Saya pasti (dugaan kuat) pergi.`},1607:{ex:`一緒に行きましょう。`,translation:`Ayo pergi bersama-sama.`,rom:`issho ni`},1608:{ex:`一人で行きます。`,translation:`Saya pergi sendirian.`,rom:`hitori de`},1609:{ex:`先に行きます。`,translation:`Saya pergi lebih dahulu.`,rom:`saki ni`},1610:{ex:`よく公園を散歩します。`,translation:`Saya sering berjalan-jalan di taman.`},1611:{ex:`時々公園を散歩します。`,translation:`Saya kadang-kadang berjalan-jalan di taman.`},1612:{ex:`いつも公園を散歩します。`,translation:`Saya selalu berjalan-jalan di taman.`},1613:{ex:`たまに公園を散歩します。`,translation:`Saya sesekali berjalan-jalan di taman.`},1614:{ex:`日曜日は大抵家にいます。`,translation:`Hari Minggu saya biasanya di rumah.`},1615:{ex:`毎年、家族と旅行します。`,translation:`Setiap tahun saya bepergian bersama keluarga.`},1616:{ex:`最近、よく公園を散歩します。`,translation:`Akhir-akhir ini saya sering berjalan-jalan di taman.`},1617:{ex:`ゆっくり公園を散歩します。`,translation:`Saya pelan-pelan berjalan-jalan di taman.`},1618:{ex:`のんびり公園を散歩します。`,translation:`Saya dengan santai berjalan-jalan di taman.`},1619:{ex:`できるだけ公園を散歩します。`,translation:`Saya sebisa mungkin berjalan-jalan di taman.`},1620:{ex:`たくさん食べました。`,translation:`Saya makan banyak sekali.`},1621:{ex:`少し食べました。`,translation:`Saya makan sedikit.`},1622:{ex:`全部食べました。`,translation:`Saya makan semuanya.`},1623:{ex:`少々お待ちください。`,translation:`Mohon tunggu sebentar.`},1624:{ex:`ケーキをほとんど食べました。`,translation:`Saya makan hampir seluruh kue.`},1625:{ex:`ちょうど三時です。`,translation:`Tepat pukul tiga.`},1626:{ex:`もっと練習したいです。`,translation:`Saya ingin lebih banyak berlatih.`},1627:{ex:`こちらのほうがずっと安いです。`,translation:`Yang ini jauh lebih murah.`},1628:{ex:`もう食べました。`,translation:`Saya sudah makan.`},1629:{ex:`まだ食べています。`,translation:`Saya masih makan.`},1630:{ex:`それから、家に帰りました。`,translation:`Setelah itu saya pulang ke rumah.`},1631:{ex:`やっと、家に帰りました。`,translation:`Akhirnya (setelah usaha) saya pulang ke rumah.`},1632:{ex:`駅で偶然友達に会いました。`,translation:`Saya kebetulan bertemu teman di stasiun.`},1633:{ex:`さっき、家に帰りました。`,translation:`Tadi saya pulang ke rumah.`},1634:{ex:`この間、家に帰りました。`,translation:`Beberapa waktu lalu saya pulang ke rumah.`,rom:`kono aida`},1635:{ex:`途中で、家に帰りました。`,translation:`Di tengah jalan saya pulang ke rumah.`,rom:`tochū de`},1636:{ex:`急に、家に帰りました。`,translation:`Tiba-tiba saya pulang ke rumah.`},1637:{ex:`結局、家に帰りました。`,translation:`Pada akhirnya saya pulang ke rumah.`},1638:{ex:`先日、家に帰りました。`,translation:`Tempo hari saya pulang ke rumah.`},1639:{ex:`靴はそのままにしてください。`,translation:`Biarkan sepatunya seperti itu.`,rom:`sono mama`},1640:{ex:`はっきり話してください。`,translation:`Tolong bicara dengan jelas.`},1641:{ex:`大きな声で話してください。`,translation:`Tolong bicara dengan suara keras.`,rom:`ōkina koe de`},1642:{ex:`小さな声で話してください。`,translation:`Tolong bicara dengan suara pelan.`,rom:`chiisana koe de`},1643:{ex:`静かに話してください。`,translation:`Tolong bicara dengan tenang.`,rom:`shizuka ni`},1644:{ex:`自由に話してください。`,translation:`Tolong bicara dengan bebas.`,rom:`jiyū ni`},1645:{ex:`順番に話してください。`,translation:`Tolong bicara secara bergiliran.`,rom:`junban ni`},1646:{ex:`もう一度話してください。`,translation:`Tolong bicara sekali lagi.`,rom:`mō ichido`},1647:{ex:`なるべく早く来てください。`,translation:`Tolong datang sedini mungkin.`},1648:{ex:`説明をしっかり聞いてください。`,translation:`Tolong dengarkan penjelasan dengan sungguh-sungguh.`},1649:{ex:`ちゃんと話してください。`,translation:`Tolong bicara dengan benar.`},1650:{ex:`契約の条件を読みました。`,translation:`Saya membaca persyaratan kontrak.`},1651:{ex:`契約は来月までです。`,translation:`Kontrak berlaku sampai bulan depan.`},1652:{ex:`期限を一日延ばしました。`,translation:`Batas waktunya diperpanjang satu hari.`},1653:{ex:`日程を確認しました。`,translation:`Saya memeriksa jadwal kegiatan.`},1654:{ex:`内容を確認しました。`,translation:`Saya memeriksa isi.`},1655:{ex:`詳細を確認しました。`,translation:`Saya memeriksa rincian.`},1656:{ex:`手続きを確認しました。`,translation:`Saya memeriksa prosedur.`},1657:{ex:`方法を確認しました。`,translation:`Saya memeriksa metode.`},1658:{ex:`変更を確認しました。`,translation:`Saya memeriksa perubahan rencana.`},1659:{ex:`結果を確認しました。`,translation:`Saya memeriksa hasil.`},1660:{ex:`目的について説明しました。`,translation:`Saya menjelaskan tujuan kegiatan.`},1661:{ex:`理由について説明しました。`,translation:`Saya menjelaskan alasan.`},1662:{ex:`事情について説明しました。`,translation:`Saya menjelaskan latar keadaan.`},1663:{ex:`状況について説明しました。`,translation:`Saya menjelaskan situasi.`},1664:{ex:`方針について説明しました。`,translation:`Saya menjelaskan arah kebijakan.`},1665:{ex:`制度について説明しました。`,translation:`Saya menjelaskan sistem kelembagaan.`},1666:{ex:`計画について説明しました。`,translation:`Saya menjelaskan rencana terperinci.`},1667:{ex:`役割について説明しました。`,translation:`Saya menjelaskan peran.`},1668:{ex:`私が責任を取ります。`,translation:`Saya akan bertanggung jawab.`},1669:{ex:`業務について説明しました。`,translation:`Saya menjelaskan tugas pekerjaan.`},1670:{ex:`協力を求めました。`,translation:`Saya meminta kerja sama.`},1671:{ex:`援助を求めました。`,translation:`Saya meminta bantuan.`},1672:{ex:`指示を求めました。`,translation:`Saya meminta instruksi.`},1673:{ex:`意見を求めました。`,translation:`Saya meminta pendapat.`},1674:{ex:`提案を求めました。`,translation:`Saya meminta usulan.`},1675:{ex:`説明を求めました。`,translation:`Saya meminta penjelasan.`},1676:{ex:`作業が終わったら報告をお願いします。`,translation:`Tolong laporkan setelah pekerjaan selesai.`},1677:{ex:`みんなで結論を出しました。`,translation:`Kami mengambil kesimpulan bersama.`},1678:{ex:`証明を求めました。`,translation:`Saya meminta pembuktian.`},1679:{ex:`サービスの改善を求めました。`,translation:`Kami meminta peningkatan kualitas layanan.`},1680:{ex:`努力が必要です。`,translation:`Kita memerlukan usaha keras.`},1681:{ex:`能力が必要です。`,translation:`Kita memerlukan kemampuan.`},1682:{ex:`資格が必要です。`,translation:`Kita memerlukan kualifikasi.`},1683:{ex:`知識が必要です。`,translation:`Kita memerlukan pengetahuan.`},1684:{ex:`技術が必要です。`,translation:`Kita memerlukan teknologi atau keterampilan.`},1685:{ex:`冷静な判断が必要です。`,translation:`Kita perlu mengambil keputusan dengan tenang.`},1686:{ex:`自信が必要です。`,translation:`Kita memerlukan kepercayaan diri.`},1687:{ex:`勇気が必要です。`,translation:`Kita memerlukan keberanian.`},1688:{ex:`理解が必要です。`,translation:`Kita memerlukan pemahaman.`},1689:{ex:`準備が必要です。`,translation:`Kita memerlukan persiapan.`},1690:{ex:`転職に関する記事を読みました。`,translation:`Saya membaca artikel mengenai pindah pekerjaan.`},1691:{ex:`失業に関する記事を読みました。`,translation:`Saya membaca artikel mengenai kehilangan pekerjaan.`},1692:{ex:`採用に関する記事を読みました。`,translation:`Saya membaca artikel mengenai penerimaan pegawai.`},1693:{ex:`雇用に関する記事を読みました。`,translation:`Saya membaca artikel mengenai perekrutan tenaga kerja.`},1694:{ex:`職場に関する記事を読みました。`,translation:`Saya membaca artikel mengenai tempat kerja.`},1695:{ex:`職業に関する記事を読みました。`,translation:`Saya membaca artikel mengenai profesi.`},1696:{ex:`勤務に関する記事を読みました。`,translation:`Saya membaca artikel mengenai dinas kerja.`},1697:{ex:`退職に関する記事を読みました。`,translation:`Saya membaca artikel mengenai berhenti bekerja.`},1698:{ex:`人間関係に関する記事を読みました。`,translation:`Saya membaca artikel mengenai hubungan antarorang.`,rom:`ningen kankei`},1699:{ex:`経営に関する記事を読みました。`,translation:`Saya membaca artikel mengenai pengelolaan usaha.`},1700:{ex:`社会に興味があります。`,translation:`Saya tertarik pada masyarakat.`},1701:{ex:`文化に興味があります。`,translation:`Saya tertarik pada kebudayaan.`},1702:{ex:`伝統に興味があります。`,translation:`Saya tertarik pada tradisi.`},1703:{ex:`芸術に興味があります。`,translation:`Saya tertarik pada seni.`},1704:{ex:`政治に興味があります。`,translation:`Saya tertarik pada politik.`},1705:{ex:`経済に興味があります。`,translation:`Saya tertarik pada perekonomian.`},1706:{ex:`教育に興味があります。`,translation:`Saya tertarik pada pendidikan.`},1707:{ex:`国際交流に興味があります。`,translation:`Saya tertarik pada pertukaran internasional.`},1708:{ex:`産業に興味があります。`,translation:`Saya tertarik pada industri.`},1709:{ex:`農業に興味があります。`,translation:`Saya tertarik pada pertanian.`},1710:{ex:`法律について調べました。`,translation:`Saya mencari tahu tentang hukum.`},1711:{ex:`政府が新しい計画を発表しました。`,translation:`Pemerintah mengumumkan rencana baru.`},1712:{ex:`来月、市長の選挙があります。`,translation:`Bulan depan ada pemilihan wali kota.`},1713:{ex:`国会について調べました。`,translation:`Saya mencari tahu tentang parlemen nasional.`},1714:{ex:`地方について調べました。`,translation:`Saya mencari tahu tentang daerah.`},1715:{ex:`首都について調べました。`,translation:`Saya mencari tahu tentang ibu kota.`},1716:{ex:`住民について調べました。`,translation:`Saya mencari tahu tentang penduduk setempat.`},1717:{ex:`人口について調べました。`,translation:`Saya mencari tahu tentang jumlah penduduk.`},1718:{ex:`世代について調べました。`,translation:`Saya mencari tahu tentang generasi.`},1719:{ex:`地域について調べました。`,translation:`Saya mencari tahu tentang wilayah.`},1720:{ex:`国籍が話題になりました。`,translation:`Kewarganegaraan menjadi topik pembicaraan.`},1721:{ex:`人種が話題になりました。`,translation:`Ras manusia menjadi topik pembicaraan.`},1722:{ex:`宗教が話題になりました。`,translation:`Agama menjadi topik pembicaraan.`},1723:{ex:`平和が話題になりました。`,translation:`Perdamaian menjadi topik pembicaraan.`},1724:{ex:`戦争が話題になりました。`,translation:`Perang menjadi topik pembicaraan.`},1725:{ex:`差別が話題になりました。`,translation:`Diskriminasi menjadi topik pembicaraan.`},1726:{ex:`平等が話題になりました。`,translation:`Kesetaraan menjadi topik pembicaraan.`},1727:{ex:`権利が話題になりました。`,translation:`Hak menjadi topik pembicaraan.`},1728:{ex:`義務が話題になりました。`,translation:`Kewajiban menjadi topik pembicaraan.`},1729:{ex:`規則が話題になりました。`,translation:`Peraturan menjadi topik pembicaraan.`},1730:{ex:`警察が事件を調べています。`,translation:`Polisi sedang menyelidiki kasus itu.`},1731:{ex:`事故についてのニュースを見ました。`,translation:`Saya menonton berita tentang kecelakaan.`},1732:{ex:`犯罪についてのニュースを見ました。`,translation:`Saya menonton berita tentang kejahatan.`},1733:{ex:`犯人についてのニュースを見ました。`,translation:`Saya menonton berita tentang pelaku kejahatan.`},1734:{ex:`被害についてのニュースを見ました。`,translation:`Saya menonton berita tentang kerugian akibat insiden.`},1735:{ex:`被害者についてのニュースを見ました。`,translation:`Saya menonton berita tentang korban.`},1736:{ex:`裁判についてのニュースを見ました。`,translation:`Saya menonton berita tentang persidangan.`},1737:{ex:`警察についてのニュースを見ました。`,translation:`Saya menonton berita tentang kepolisian.`},1738:{ex:`消防についてのニュースを見ました。`,translation:`Saya menonton berita tentang pemadaman kebakaran.`},1739:{ex:`救助についてのニュースを見ました。`,translation:`Saya menonton berita tentang penyelamatan.`},1740:{ex:`国民について話し合いました。`,translation:`Kami berdiskusi tentang rakyat suatu negara.`},1741:{ex:`市民について話し合いました。`,translation:`Kami berdiskusi tentang warga kota.`},1742:{ex:`団体について話し合いました。`,translation:`Kami berdiskusi tentang perkumpulan.`},1743:{ex:`組織について話し合いました。`,translation:`Kami berdiskusi tentang organisasi.`},1744:{ex:`活動について話し合いました。`,translation:`Kami berdiskusi tentang aktivitas.`},1745:{ex:`ボランティアについて話し合いました。`,translation:`Kami berdiskusi tentang sukarelawan.`},1746:{ex:`図書館に本の寄付をしました。`,translation:`Saya menyumbangkan buku ke perpustakaan.`},1747:{ex:`支援について話し合いました。`,translation:`Kami berdiskusi tentang dukungan.`},1748:{ex:`福祉について話し合いました。`,translation:`Kami berdiskusi tentang kesejahteraan sosial.`},1749:{ex:`医療について話し合いました。`,translation:`Kami berdiskusi tentang layanan kesehatan.`},1750:{ex:`価格を比べてみました。`,translation:`Saya mencoba membandingkan harga jual.`},1751:{ex:`費用を比べてみました。`,translation:`Saya mencoba membandingkan biaya.`},1752:{ex:`品質を比べてみました。`,translation:`Saya mencoba membandingkan kualitas produk.`},1753:{ex:`二台のパソコンの性能を比べました。`,translation:`Saya membandingkan kinerja dua komputer.`},1754:{ex:`機能を比べてみました。`,translation:`Saya mencoba membandingkan fungsi.`},1755:{ex:`種類を比べてみました。`,translation:`Saya mencoba membandingkan jenis.`},1756:{ex:`特徴を比べてみました。`,translation:`Saya mencoba membandingkan ciri khas.`},1757:{ex:`大きさを比べてみました。`,translation:`Saya mencoba membandingkan ukuran.`},1758:{ex:`重さを比べてみました。`,translation:`Saya mencoba membandingkan bobot.`},1759:{ex:`長さを比べてみました。`,translation:`Saya mencoba membandingkan panjang sebagai ukuran.`},1760:{ex:`原因を調べる必要があります。`,translation:`Kita perlu memeriksa penyebab.`},1761:{ex:`台風の影響で電車が止まりました。`,translation:`Kereta berhenti akibat dampak topan.`},1762:{ex:`効果を調べる必要があります。`,translation:`Kita perlu memeriksa efek.`},1763:{ex:`価値を調べる必要があります。`,translation:`Kita perlu memeriksa nilai guna.`},1764:{ex:`可能性を調べる必要があります。`,translation:`Kita perlu memeriksa kemungkinan.`},1765:{ex:`危険性を調べる必要があります。`,translation:`Kita perlu memeriksa potensi bahaya.`},1766:{ex:`違いを調べる必要があります。`,translation:`Kita perlu memeriksa perbedaan.`},1767:{ex:`共通点を調べる必要があります。`,translation:`Kita perlu memeriksa persamaan.`},1768:{ex:`欠点を調べる必要があります。`,translation:`Kita perlu memeriksa kekurangan.`},1769:{ex:`この方法の利点は何ですか。`,translation:`Apa keunggulan metode ini?`},1770:{ex:`平均を計算しました。`,translation:`Saya menghitung rata-rata.`},1771:{ex:`合計を計算しました。`,translation:`Saya menghitung jumlah total.`},1772:{ex:`割合を計算しました。`,translation:`Saya menghitung proporsi.`},1773:{ex:`差を計算しました。`,translation:`Saya menghitung selisih.`},1774:{ex:`面積を計算しました。`,translation:`Saya menghitung luas permukaan.`},1775:{ex:`駅から学校までの距離を測りました。`,translation:`Saya mengukur jarak dari stasiun ke sekolah.`},1776:{ex:`利益を計算しました。`,translation:`Saya menghitung keuntungan.`},1777:{ex:`損失を計算しました。`,translation:`Saya menghitung kerugian finansial.`},1778:{ex:`予算は五万円です。`,translation:`Anggarannya lima puluh ribu yen.`},1779:{ex:`収入を計算しました。`,translation:`Saya menghitung pendapatan.`},1780:{ex:`支出が増えました。`,translation:`Pengeluaran bertambah.`},1781:{ex:`貯金が増えました。`,translation:`Tabungan bertambah.`},1782:{ex:`借金が増えました。`,translation:`Utang bertambah.`},1783:{ex:`売り上げが増えました。`,translation:`Omzet bertambah.`},1784:{ex:`消費が増えました。`,translation:`Konsumsi bertambah.`},1785:{ex:`需要が増えました。`,translation:`Permintaan pasar bertambah.`},1786:{ex:`供給が増えました。`,translation:`Pasokan bertambah.`},1787:{ex:`生産が増えました。`,translation:`Produksi bertambah.`},1788:{ex:`輸出が増えました。`,translation:`Ekspor bertambah.`},1789:{ex:`輸入が増えました。`,translation:`Impor bertambah.`},1790:{ex:`選択について考えました。`,translation:`Saya memikirkan pilihan.`},1791:{ex:`比較について考えました。`,translation:`Saya memikirkan perbandingan.`},1792:{ex:`基準について考えました。`,translation:`Saya memikirkan tolok ukur.`},1793:{ex:`対象について考えました。`,translation:`Saya memikirkan sasaran.`},1794:{ex:`範囲について考えました。`,translation:`Saya memikirkan cakupan.`},1795:{ex:`程度について考えました。`,translation:`Saya memikirkan tingkat.`},1796:{ex:`限界について考えました。`,translation:`Saya memikirkan batas kemampuan.`},1797:{ex:`満足について考えました。`,translation:`Saya memikirkan kepuasan.`},1798:{ex:`不足について考えました。`,translation:`Saya memikirkan kekurangan jumlah.`},1799:{ex:`無駄について考えました。`,translation:`Saya memikirkan pemborosan.`},1800:{ex:`気候についての記事を読みました。`,translation:`Saya membaca artikel tentang iklim.`},1801:{ex:`気圧についての記事を読みました。`,translation:`Saya membaca artikel tentang tekanan udara.`},1802:{ex:`湿度についての記事を読みました。`,translation:`Saya membaca artikel tentang kelembapan.`},1803:{ex:`温度についての記事を読みました。`,translation:`Saya membaca artikel tentang suhu.`},1804:{ex:`大気についての記事を読みました。`,translation:`Saya membaca artikel tentang atmosfer.`},1805:{ex:`海洋についての記事を読みました。`,translation:`Saya membaca artikel tentang samudra.`},1806:{ex:`森林についての記事を読みました。`,translation:`Saya membaca artikel tentang kawasan hutan.`},1807:{ex:`砂漠についての記事を読みました。`,translation:`Saya membaca artikel tentang gurun.`},1808:{ex:`火山についての記事を読みました。`,translation:`Saya membaca artikel tentang gunung berapi.`},1809:{ex:`宇宙についての記事を読みました。`,translation:`Saya membaca artikel tentang antariksa.`},1810:{ex:`災害に備えています。`,translation:`Kami mempersiapkan diri menghadapi bencana.`},1811:{ex:`洪水に備えています。`,translation:`Kami mempersiapkan diri menghadapi banjir.`},1812:{ex:`津波に備えています。`,translation:`Kami mempersiapkan diri menghadapi tsunami.`},1813:{ex:`大雪に備えています。`,translation:`Kami mempersiapkan diri menghadapi salju lebat.`},1814:{ex:`強風に備えています。`,translation:`Kami mempersiapkan diri menghadapi angin kencang.`},1815:{ex:`停電で部屋が暗くなりました。`,translation:`Kamar menjadi gelap karena listrik padam.`},1816:{ex:`火事に備えています。`,translation:`Kami mempersiapkan diri menghadapi kebakaran.`},1817:{ex:`非常事態に備えています。`,translation:`Kami mempersiapkan diri menghadapi keadaan darurat.`},1818:{ex:`断水に備えています。`,translation:`Kami mempersiapkan diri menghadapi terputusnya pasokan air.`},1819:{ex:`余震に備えています。`,translation:`Kami mempersiapkan diri menghadapi gempa susulan.`},1820:{ex:`資源を調査しています。`,translation:`Kami sedang meneliti sumber daya.`},1821:{ex:`石油を調査しています。`,translation:`Kami sedang meneliti minyak bumi.`},1822:{ex:`石炭を調査しています。`,translation:`Kami sedang meneliti batu bara.`},1823:{ex:`天然ガスを調査しています。`,translation:`Kami sedang meneliti gas alam.`},1824:{ex:`電力を調査しています。`,translation:`Kami sedang meneliti daya listrik.`},1825:{ex:`水質を調査しています。`,translation:`Kami sedang meneliti kualitas air.`},1826:{ex:`土壌を調査しています。`,translation:`Kami sedang meneliti tanah sebagai media tumbuh.`},1827:{more:[[`なまもの`,`Makanan mentah`]],ex:`生物を調査しています。`,translation:`Kami sedang meneliti makhluk hidup.`},1828:{ex:`植物を調査しています。`,translation:`Kami sedang meneliti tumbuhan.`},1829:{ex:`野生動物を調査しています。`,translation:`Kami sedang meneliti hewan liar.`},1830:{ex:`川の汚染が問題になっています。`,translation:`Pencemaran sungai menjadi masalah.`},1831:{ex:`公害について学びました。`,translation:`Saya belajar tentang polusi yang merugikan masyarakat.`},1832:{ex:`温暖化について学びました。`,translation:`Saya belajar tentang pemanasan iklim.`},1833:{ex:`保護について学びました。`,translation:`Saya belajar tentang perlindungan.`},1834:{ex:`電気の節約を心がけています。`,translation:`Saya membiasakan diri menghemat listrik.`},1835:{ex:`再利用について学びました。`,translation:`Saya belajar tentang pemakaian kembali.`},1836:{ex:`リサイクルについて学びました。`,translation:`Saya belajar tentang daur ulang.`},1837:{ex:`対策について学びました。`,translation:`Saya belajar tentang langkah penanggulangan.`},1838:{ex:`防災について学びました。`,translation:`Saya belajar tentang mitigasi bencana.`},1839:{ex:`避難について学びました。`,translation:`Saya belajar tentang evakuasi.`},1840:{ex:`景色が変わりました。`,translation:`Pemandangan berubah.`},1841:{ex:`窓から美しい風景が見えます。`,translation:`Panorama indah terlihat dari jendela.`},1842:{ex:`周囲が変わりました。`,translation:`Keadaan sekitar berubah.`},1843:{ex:`様子が変わりました。`,translation:`Keadaan yang terlihat berubah.`},1844:{ex:`方向が変わりました。`,translation:`Arah berubah.`},1845:{ex:`位置が変わりました。`,translation:`Posisi berubah.`},1846:{ex:`散歩すると気分がよくなります。`,translation:`Suasana hati saya membaik setelah berjalan-jalan.`},1847:{ex:`雰囲気が変わりました。`,translation:`Suasana tempat berubah.`},1848:{ex:`予報が変わりました。`,translation:`Prakiraan berubah.`},1849:{ex:`季節の変わり目は風邪をひきやすいです。`,translation:`Saat pergantian musim orang mudah terserang flu.`,rom:`kisetsu no kawarime`},1850:{ex:`計画を立てる必要があります。`,translation:`Kita perlu menyusun rencana.`},1851:{ex:`計画を見直す必要があります。`,translation:`Kita perlu meninjau ulang rencana.`},1852:{ex:`計画を進める必要があります。`,translation:`Kita perlu memajukan rencana.`},1853:{ex:`計画を変える必要があります。`,translation:`Kita perlu mengubah rencana.`},1854:{ex:`計画を実行する必要があります。`,translation:`Kita perlu melaksanakan rencana.`,rom:`jikkō suru`},1855:{ex:`計画を延期する必要があります。`,translation:`Kita perlu menunda rencana.`,rom:`enki suru`},1856:{ex:`大雨なら試合を中止する予定です。`,translation:`Jika hujan lebat, pertandingan akan dibatalkan.`,rom:`chūshi suru`},1857:{ex:`計画を修正する必要があります。`,translation:`Kita perlu merevisi rencana.`,rom:`shūsei suru`},1858:{ex:`計画を完成させる必要があります。`,translation:`Kita perlu menuntaskan rencana.`},1859:{ex:`別の方法を提案するつもりです。`,translation:`Saya berniat mengusulkan cara lain.`,rom:`teian suru`},1860:{ex:`資料をまとめるように言われました。`,translation:`Saya diminta merangkum dokumen.`},1861:{ex:`資料を分けるように言われました。`,translation:`Saya diminta membagi dokumen.`},1862:{ex:`資料を配るように言われました。`,translation:`Saya diminta membagikan dokumen.`},1863:{ex:`資料を残すように言われました。`,translation:`Saya diminta menyisakan dokumen.`},1864:{ex:`資料を整理するように言われました。`,translation:`Saya diminta menata dokumen.`,rom:`seiri suru`},1865:{ex:`明日までに資料を提出する必要があります。`,translation:`Saya perlu menyerahkan dokumen paling lambat besok.`,rom:`teishutsu suru`},1866:{ex:`資料を印刷するように言われました。`,translation:`Saya diminta mencetak dokumen.`,rom:`insatsu suru`},1867:{ex:`資料を追加するように言われました。`,translation:`Saya diminta menambahkan dokumen.`,rom:`tsuika suru`},1868:{ex:`資料を保管するように言われました。`,translation:`Saya diminta menyimpan dengan aman dokumen.`,rom:`hokan suru`},1869:{ex:`資料を作成するように言われました。`,translation:`Saya diminta membuat dokumen dokumen.`,rom:`sakusei suru`},1870:{ex:`相手の意見を認めるのは難しいです。`,translation:`Sulit untuk mengakui pendapat lawan bicara.`},1871:{ex:`相手の意見を受け入れるのは難しいです。`,translation:`Sulit untuk menerima dengan terbuka pendapat lawan bicara.`},1872:{ex:`相手の意見を理解するのは難しいです。`,translation:`Sulit untuk memahami pendapat lawan bicara.`,rom:`rikai suru`},1873:{ex:`相手の意見を尊重するのは難しいです。`,translation:`Sulit untuk menghormati pendapat lawan bicara.`,rom:`sonchō suru`},1874:{ex:`相手の意見を否定するのは難しいです。`,translation:`Sulit untuk menyangkal pendapat lawan bicara.`,rom:`hitei suru`},1875:{ex:`相手の意見を予想するのは難しいです。`,translation:`Sulit untuk memperkirakan pendapat lawan bicara.`,rom:`yosō suru`},1876:{ex:`相手の意見を批判するのは難しいです。`,translation:`Sulit untuk mengkritik pendapat lawan bicara.`,rom:`hihan suru`},1877:{ex:`早口の日本語を聞き取るのは難しいです。`,translation:`Sulit menangkap bahasa Jepang yang diucapkan dengan cepat.`},1878:{ex:`相手の意見を取り入れるのは難しいです。`,translation:`Sulit untuk mengadopsi pendapat lawan bicara.`},1879:{ex:`相手の意見を疑うのは難しいです。`,translation:`Sulit untuk meragukan pendapat lawan bicara.`},1880:{ex:`断ることも大事です。`,translation:`Menolak juga penting.`},1881:{ex:`許すことも大事です。`,translation:`Memaafkan juga penting.`},1882:{ex:`認め合うことも大事です。`,translation:`Saling mengakui juga penting.`},1883:{ex:`譲ることも大事です。`,translation:`Mengalah atau memberi jalan juga penting.`},1884:{ex:`話し合うことも大事です。`,translation:`Berdiskusi juga penting.`},1885:{ex:`気持ちが伝わるとうれしいです。`,translation:`Saya senang bila perasaan saya tersampaikan.`},1886:{ex:`付き合うことも大事です。`,translation:`Bergaul juga penting.`},1887:{ex:`支えることも大事です。`,translation:`Menopang juga penting.`},1888:{ex:`励ますことも大事です。`,translation:`Menyemangati juga penting.`},1889:{ex:`助け合うことも大事です。`,translation:`Saling menolong juga penting.`},1890:{ex:`来年は学生が増えるかもしれません。`,translation:`Tahun depan jumlah mahasiswa mungkin bertambah.`},1891:{ex:`減るかもしれません。`,translation:`Mungkin akan berkurang.`},1892:{ex:`会議の日程が変わるかもしれません。`,translation:`Jadwal rapat mungkin berubah.`},1893:{ex:`広がるかもしれません。`,translation:`Mungkin akan meluas.`},1894:{ex:`深まるかもしれません。`,translation:`Mungkin akan menjadi makin dalam.`},1895:{ex:`伸びるかもしれません。`,translation:`Mungkin akan memanjang.`},1896:{ex:`上がるかもしれません。`,translation:`Mungkin akan naik.`},1897:{ex:`下がるかもしれません。`,translation:`Mungkin akan turun.`},1898:{ex:`進むかもしれません。`,translation:`Mungkin akan maju.`},1899:{ex:`明日も雨が続くかもしれません。`,translation:`Besok hujan mungkin masih berlanjut.`},1900:{ex:`効果的な方法を探しています。`,translation:`Saya mencari cara yang efektif.`},1901:{ex:`具体的な方法を探しています。`,translation:`Saya mencari cara yang konkret.`},1902:{ex:`現実的な方法を探しています。`,translation:`Saya mencari cara yang realistis.`},1903:{ex:`適切な方法を探しています。`,translation:`Saya mencari cara yang tepat sesuai keadaan.`},1904:{ex:`確実な方法を探しています。`,translation:`Saya mencari cara yang pasti berhasil.`},1905:{ex:`可能な方法を探しています。`,translation:`Saya mencari cara yang memungkinkan.`},1906:{ex:`合理的な方法を探しています。`,translation:`Saya mencari cara yang rasional.`},1907:{ex:`新たな方法を探しています。`,translation:`Saya mencari cara yang baru (tahap berikutnya).`},1908:{ex:`独特な方法を探しています。`,translation:`Saya mencari cara yang khas dan unik.`},1909:{ex:`公平な方法を探しています。`,translation:`Saya mencari cara yang adil.`},1910:{ex:`この説明は明確です。`,translation:`Penjelasan ini jelas dan tegas.`},1911:{ex:`この説明は正確です。`,translation:`Penjelasan ini akurat.`},1912:{ex:`この説明は曖昧です。`,translation:`Penjelasan ini samar.`},1913:{ex:`この説明は不十分です。`,translation:`Penjelasan ini kurang memadai.`},1914:{more:[[`じゅっぷん`,`Sepuluh menit`],[`じっぷん`,`Sepuluh menit (varian)`]],ex:`この説明は十分です。`,translation:`Penjelasan ini memadai.`},1915:{ex:`この説明は単純です。`,translation:`Penjelasan ini sederhana dan tidak rumit.`},1916:{ex:`この説明は詳しいです。`,translation:`Penjelasan ini terperinci.`},1917:{ex:`この説明は不自然です。`,translation:`Penjelasan ini tidak alami.`},1918:{ex:`この説明は抽象的です。`,translation:`Penjelasan ini abstrak.`},1919:{ex:`この説明は不思議です。`,translation:`Penjelasan ini mengherankan.`},1920:{ex:`彼は積極的な人です。`,translation:`Dia orang yang proaktif.`},1921:{ex:`彼は消極的な人です。`,translation:`Dia orang yang pasif.`},1922:{ex:`彼は冷静な人です。`,translation:`Dia orang yang tenang dalam bersikap.`},1923:{ex:`彼は慎重な人です。`,translation:`Dia orang yang berhati-hati dalam bertindak.`},1924:{ex:`彼は熱心な人です。`,translation:`Dia orang yang tekun.`},1925:{ex:`彼は素直な人です。`,translation:`Dia orang yang terbuka pada nasihat.`},1926:{ex:`彼は真剣な人です。`,translation:`Dia orang yang serius.`},1927:{ex:`彼は率直な人です。`,translation:`Dia orang yang terus terang.`},1928:{ex:`彼は穏やかな人です。`,translation:`Dia orang yang kalem.`},1929:{ex:`彼は乱暴な人です。`,translation:`Dia orang yang kasar.`},1930:{ex:`悔しいと感じました。`,translation:`Saya merasa kesal karena gagal.`},1931:{ex:`懐かしいと感じました。`,translation:`Saya merasa rindu masa lalu.`},1932:{ex:`うらやましいと感じました。`,translation:`Saya merasa iri.`},1933:{ex:`恐ろしいと感じました。`,translation:`Saya merasa ngeri.`},1934:{ex:`苦しいと感じました。`,translation:`Saya merasa tersiksa.`},1935:{ex:`つらいと感じました。`,translation:`Saya merasa berat secara emosional.`},1936:{ex:`彼は頼もしいと感じました。`,translation:`Saya merasa dia dapat diandalkan.`},1937:{ex:`ありがたいと感じました。`,translation:`Saya merasa bersyukur.`},1938:{ex:`手続きが面倒だと感じました。`,translation:`Saya merasa prosedurnya merepotkan.`},1939:{ex:`情けないと感じました。`,translation:`Saya merasa kecewa pada diri sendiri.`},1940:{ex:`この仕事は厄介です。`,translation:`Pekerjaan ini sulit ditangani.`},1941:{ex:`この二つの色には微妙な違いがあります。`,translation:`Kedua warna ini memiliki perbedaan tipis.`},1942:{ex:`これは貴重な経験です。`,translation:`Ini pengalaman yang sangat berharga.`},1943:{ex:`この仕事は重要です。`,translation:`Pekerjaan ini penting sekali.`},1944:{ex:`この仕事は困難です。`,translation:`Pekerjaan ini sukar.`},1945:{ex:`長い話は退屈です。`,translation:`Cerita panjang membosankan.`},1946:{ex:`この仕事は危険です。`,translation:`Pekerjaan ini penuh bahaya.`},1947:{ex:`今日中に終えるのは不可能です。`,translation:`Mustahil menyelesaikannya hari ini.`},1948:{ex:`この仕事は楽です。`,translation:`Pekerjaan ini tidak melelahkan.`},1949:{ex:`私は料理が得意です。`,translation:`Saya mahir memasak.`},1950:{ex:`電車が止まりました。そのため、遅れました。`,translation:`Kereta berhenti. Karena itu saya terlambat.`},1951:{ex:`道に迷いました。そこで、駅員に聞きました。`,translation:`Saya tersesat. Maka saya bertanya kepada petugas stasiun.`},1952:{ex:`しかし、予定を変更しました。`,translation:`Namun, kami mengubah jadwal.`},1953:{ex:`晴れると思いました。ところが、雨が降りました。`,translation:`Saya kira cuaca akan cerah. Namun, ternyata hujan.`},1954:{ex:`疲れました。それでも歩き続けました。`,translation:`Saya lelah. Meski begitu saya terus berjalan.`},1955:{ex:`それにしても、今日は暑いですね。`,translation:`Meski begitu, hari ini panas sekali, ya.`,rom:`sore ni shite mo`},1956:{ex:`都会は便利な一方で、家賃が高いです。`,translation:`Kota besar praktis, tetapi sewanya mahal.`,rom:`ippō de`},1957:{ex:`その結果、予定を変更しました。`,translation:`Sebagai hasilnya, kami mengubah jadwal.`,rom:`sono kekka`},1958:{ex:`入場は無料です。ただし、予約が必要です。`,translation:`Masuk gratis dengan catatan harus memesan dahulu.`},1959:{ex:`実は、予定を変更しました。`,translation:`Sebenarnya, kami mengubah jadwal.`,rom:`jitsu wa`},1960:{ex:`一気に増えています。`,translation:`Jumlahnya sekaligus meningkat.`},1961:{ex:`徐々に増えています。`,translation:`Jumlahnya berangsur-angsur meningkat.`},1962:{ex:`次第に増えています。`,translation:`Jumlahnya lambat laun meningkat.`},1963:{ex:`日本語がますます好きになりました。`,translation:`Saya semakin suka bahasa Jepang.`},1964:{ex:`だんだん増えています。`,translation:`Jumlahnya sedikit demi sedikit meningkat.`},1965:{ex:`かなり増えています。`,translation:`Jumlahnya cukup banyak meningkat.`},1966:{ex:`大幅に増えています。`,translation:`Jumlahnya secara signifikan meningkat.`,rom:`ōhaba ni`},1967:{ex:`気温がわずかに上がりました。`,translation:`Suhu udara naik sedikit.`},1968:{ex:`確実に増えています。`,translation:`Jumlahnya dengan pasti meningkat.`,rom:`kakujitsu ni`},1969:{ex:`急速に増えています。`,translation:`Jumlahnya dengan cepat meningkat.`,rom:`kyūsoku ni`},1970:{ex:`念のため、時間を確認しましょう。`,translation:`Untuk berjaga-jaga, mari kita cek waktunya.`,rom:`nen no tame`},1971:{ex:`あらかじめ確認してください。`,translation:`Tolong periksa terlebih dahulu.`},1972:{ex:`直接確認してください。`,translation:`Tolong periksa secara langsung.`},1973:{ex:`改めて確認してください。`,translation:`Tolong periksa sekali lagi secara khusus.`},1974:{ex:`もう少し確認してください。`,translation:`Tolong periksa sedikit lagi.`,rom:`mō sukoshi`},1975:{ex:`十分に確認してください。`,translation:`Tolong periksa secara memadai.`,rom:`jūbun ni`},1976:{ex:`高い物が必ずしも良いとは限りません。`,translation:`Barang mahal belum tentu bagus.`},1977:{ex:`できれば確認してください。`,translation:`Tolong periksa kalau bisa.`},1978:{ex:`特に時間を確認してください。`,translation:`Tolong periksa terutama waktunya.`},1979:{ex:`それぞれ確認してください。`,translation:`Tolong periksa masing-masing.`},1980:{ex:`おそらく、彼は来ないでしょう。`,translation:`Kemungkinan besar, dia tidak akan datang.`},1981:{ex:`もしかすると彼は来ないかもしれません。`,translation:`Bisa jadi dia tidak datang.`,rom:`moshika suru to`},1982:{ex:`残念ながら、彼は来ないでしょう。`,translation:`Sayangnya, dia tidak akan datang.`,rom:`zannen nagara`},1983:{ex:`今はむしろ休んだほうがいいです。`,translation:`Sekarang justru lebih baik istirahat.`},1984:{ex:`実際に使ってみました。`,translation:`Saya mencoba menggunakannya sendiri.`,rom:`jissai ni`},1985:{ex:`明日は休みです。つまり、学校はありません。`,translation:`Besok libur. Artinya, tidak ada sekolah.`},1986:{ex:`どうやら道に迷ったようです。`,translation:`Tampaknya kami tersesat.`},1987:{ex:`約束を守るのは当然です。`,translation:`Menepati janji itu sudah sewajarnya.`},1988:{ex:`少なくとも三人は必要です。`,translation:`Setidaknya perlu tiga orang.`},1989:{ex:`万一遅れたら、電話してください。`,translation:`Kalau sampai terlambat, tolong telepon.`},1990:{ex:`ようやく、会議が始まりました。`,translation:`Akhirnya setelah lama menunggu, rapat dimulai.`},1991:{ex:`まもなく、会議が始まりました。`,translation:`Tak lama kemudian, rapat dimulai.`},1992:{ex:`予定通り、会議が始まりました。`,translation:`Sesuai jadwal, rapat dimulai.`,rom:`yotei dōri`},1993:{ex:`突然、会議が始まりました。`,translation:`Secara mendadak, rapat dimulai.`},1994:{ex:`その後、会議が始まりました。`,translation:`Sesudah itu, rapat dimulai.`,rom:`sono go`},1995:{ex:`翌日、会議が始まりました。`,translation:`Keesokan hari, rapat dimulai.`},1996:{ex:`二人は同時に話し始めました。`,translation:`Mereka berdua mulai berbicara bersamaan.`},1997:{ex:`先ほど、会議が始まりました。`,translation:`Baru saja (sopan), rapat dimulai.`},1998:{ex:`再び、会議が始まりました。`,translation:`Kembali lagi, rapat dimulai.`},1999:{ex:`いよいよ明日は試験です。`,translation:`Akhirnya, besok ujian juga.`},2e3:{ex:`台風の接近で電車が止まるおそれがある。主催者は、参加者の安全を考え、会場での開催を取りやめ、オンラインでの対応に切り替えた。`,translation:`Kereta berisiko berhenti karena topan mendekat. Demi keselamatan peserta, panitia membatalkan acara tatap muka dan menggantinya dengan acara daring.`},2001:{ex:`講演会には年齢を問わず参加できる。ただし、入場に際して予約番号を確認するため、事前に申し込んでおく必要がある。`,translation:`Semua umur boleh mengikuti kuliah umum. Namun, karena nomor reservasi diperiksa saat masuk, pendaftaran sebelumnya diperlukan.`},2003:{ex:`今回の分析は、十人の回答に基づいている。数字は傾向を示す一つの手がかりにすぎず、全員の意見だと考えるのは早い。`,translation:`Analisis ini berdasarkan jawaban sepuluh orang. Angka itu sekadar petunjuk kecenderungan. Terlalu dini untuk menganggapnya pendapat semua orang.`},2004:{ex:`持ち運びやすさではスマホが有利だ。とはいえ、出張中も報告書を書く私にとっては、軽さより入力のしやすさが大切だ。そこで、小型のノートパソコンを購入した。`,translation:`Ponsel unggul dari sisi portabilitas. Meski begitu, karena saya menulis laporan saat dinas, kemudahan mengetik lebih penting daripada bobot. Saya pun membeli laptop kecil.`},2005:{ex:`二人の専門家は同じ資料を読んだにもかかわらず、異なる見解を示した。一人は短期の費用を、もう一人は長期の効果を重視したためだ。`,translation:`Meski membaca dokumen yang sama, dua ahli mengemukakan pandangan berbeda. Satu mengutamakan biaya jangka pendek dan yang lain efek jangka panjang.`},2006:{ex:`新しい仕組みを導入して以来、入力の誤りは減りつつある。一方、確認の手順が増え、作業時間は長くなる一方だ。`,translation:`Sejak sistem baru diterapkan, kesalahan input berangsur berkurang. Namun, prosedur pemeriksaan bertambah dan waktu kerja terus memanjang.`},2007:{ex:`開場の合図が鳴るが早いか、人々は一斉に入り口へ向かった。係員が列を整えるそばから新たな列ができ、しばらく混乱が続いた。`,translation:`Begitu tanda pembukaan berbunyi, orang-orang serentak menuju pintu masuk. Setiap kali petugas merapikan antrean, antrean baru terbentuk. Kekacauan berlangsung beberapa saat.`},2008:{ex:`資材の価格が急騰し、工事は中断を余儀なくされた。こうした事態を避けるべく、今後は調達先を一社に限定しない方針だ。`,translation:`Harga bahan melonjak dan pekerjaan konstruksi terpaksa dihentikan sementara. Untuk mencegah situasi serupa, pengadaan selanjutnya tidak akan bergantung pada satu perusahaan.`},2009:{ex:`古い町並みを残すことだけが、地域の文化を守ることではない。暮らしの変化を経ても、住民が工夫を重ね、この土地ならではの技を次の世代に伝える。そこにこそ、継承の本質がある。`,translation:`Menjaga budaya daerah mencakup lebih dari sekadar melestarikan bangunan lama. Meski kehidupan berubah, warga terus mencari cara untuk mewariskan keahlian khas setempat. Di situlah inti pewarisan budaya.`},2010:{ex:`効率化という目的は理解できる。しかし、短い実験で得られた結果を、そのまま全国に当てはめようとする姿勢には、懸念を禁じ得ない。`,translation:`Saya bisa memahami tujuan peningkatan efisiensi. Namun, saya tak bisa menyembunyikan kekhawatiran melihat upaya menerapkan hasil percobaan singkat ke seluruh negeri begitu saja.`},2011:{ex:`技術の進歩と相まって、遠隔地でも専門医の診察が受けられるようになった。とはいえ、診察後の支援は地元の医療機関との連携あってのものだ。`,translation:`Berkat kemajuan teknologi dan faktor pendukung lain, orang di daerah terpencil kini bisa berkonsultasi dengan dokter spesialis. Namun, bantuan lanjutan bergantung pada kerja sama dengan fasilitas medis setempat.`},2012:{ex:`本日午後五時をもって、応募の受け付けを終了いたします。審査の結果は、採否にかかわらず、来月上旬までに応募者全員にお知らせします。`,translation:`Penerimaan lamaran ditutup hari ini pukul lima sore. Semua pelamar akan diberi tahu tentang hasil seleksi paling lambat awal bulan depan, diterima ataupun tidak.`},2013:{ex:`地方の交通政策を考える際、乗客数だけを基準にすれば、利用者の少ない路線は廃止されるだろう。しかし、通院の足を失う人がいるという現実を踏まえて判断する必要がある。`,translation:`Jika jumlah penumpang menjadi satu-satunya kriteria kebijakan transportasi daerah, rute sepi mungkin ditutup. Namun, keputusan juga harus mempertimbangkan warga yang akan kehilangan transportasi ke rumah sakit.`},2015:{more:[[`ついたち`,`Tanggal satu`]]},2074:{more:[[`なにじん`,`Berkebangsaan apa`]]},2101:{more:[[`にっぽん`,`Jepang (bacaan alternatif)`]],ex:`来月、日本へ行きます。`,translation:`Bulan depan saya pergi ke Jepang.`},2107:{more:[[`ご`,`Setelah (akhiran waktu)`]]},2113:{more:[[`かみ`,`Bagian atas, hulu`]]},2115:{more:[[`ちゅう`,`Sedang, dalam masa`]]},2126:{more:[[`こん`,`Kini (awalan)`]]},2149:{ex:`漢字が全然読めません。`,translation:`Saya sama sekali tidak bisa membaca kanji.`},2167:{more:[[`じ`,`Jam (penunjuk waktu)`]]},2168:{more:[[`にん`,`Penghitung orang`]]},2175:{more:[[`ぶん`,`Bagian, jatah`],[`ぷん`,`Menit setelah angka tertentu`]]},2187:{more:[[`しん`,`Hati, inti (kata majemuk)`]]},2308:{spoken:`でわ`,rom:`de wa`},2321:{spoken:`それでわ`,rom:`sore de wa`},2341:{more:[[`な`,`Nama`]]},2362:{more:[[`かん`,`Selama (rentang)`],[`ま`,`Jeda`]]},2366:{more:[[`にち`,`Tanggal, hitungan hari`]]},2368:{more:[[`たび`,`Kali, setiap kali`]]},2371:{ex:`朝は何も食べませんでした。`,translation:`Tadi pagi saya tidak makan apa pun.`},2382:{ex:`昨日は休みでした。`,translation:`Kemarin hari libur.`},2404:{rom:`sasou`},2408:{more:[[`ひょう`,`Tabel`]]},2417:{ex:`好きな物を何でも選んでください。`,translation:`Silakan pilih apa pun yang kamu suka.`},2434:{more:[[`いき`,`Keberangkatan, perjalanan pergi`]],ex:`この電車は東京行きです。`,translation:`Kereta ini menuju Tokyo.`},2461:{ex:`これで授業は終わりです。`,translation:`Sampai di sini pelajarannya selesai.`},2526:{more:[[`なん`,`Apa (sebelum です dan lainnya)`]]},2530:{ex:`学校の帰りにパンを買った。`,translation:`Saya membeli roti saat pulang dari sekolah.`},2537:{more:[[`きん`,`Emas`]]},2540:{rom:`suu`},2542:{ex:`どんな音楽が好きですか。`,translation:`Kamu suka musik seperti apa?`},2546:{ex:`何で遅れたの？`,translation:`Kenapa kamu terlambat?`},2554:{more:[[`かた`,`Orang (hormat), cara`]]},2569:{rom:`yaku ni tatsu`},2593:{ex:`先生に名前を呼ばれました。`,translation:`Nama saya dipanggil oleh guru.`},2599:{ex:`新しい仕事はどうですか。`,translation:`Bagaimana pekerjaan barumu?`},2607:{more:[[`たいせい`,`Situasi umum, arah perkembangan`]]},2622:{rom:`ki ni iru`},2625:{ex:`もう一度説明していただけませんか。`,translation:`Bisakah Anda menjelaskannya sekali lagi?`},2632:{ex:`田中さんは来月結婚するそうです。`,translation:`Katanya Tanaka akan menikah bulan depan.`},2636:{ex:`妹に絵本を読んであげた。`,translation:`Saya membacakan buku bergambar untuk adik perempuan saya.`},2643:{ex:`一緒に行こう。`,translation:`Ayo pergi bersama.`},2669:{ex:`家を出ようとしたとき、電話が鳴った。`,translation:`Saat saya hendak keluar rumah, telepon berdering.`},2671:{ex:`朝ご飯を食べないで出かけた。`,translation:`Saya berangkat tanpa sarapan.`},2672:{ex:`今から昼ご飯を食べるところです。`,translation:`Saya baru mau makan siang.`},2680:{ex:`趣味は写真を撮ることです。`,translation:`Hobi saya memotret.`},2706:{ex:`地震の場合は、階段を使ってください。`,translation:`Jika terjadi gempa, gunakan tangga.`},2707:{ex:`今日は用事があるんです。`,translation:`Soalnya hari ini saya ada urusan.`},2712:{more:[[`ひとけ`,`Tanda keberadaan orang`]]},2755:{ex:`試験の結果が気になる。`,translation:`Hasil ujian terus mengusik pikiran saya.`},2763:{ex:`家ほど落ち着く場所はない。`,translation:`Tidak ada tempat setenang rumah.`},2769:{rom:`ou`},2770:{rom:`ki ni suru`},2786:{more:[[`かく`,`Menggambar`]]},2910:{more:[[`いだく`,`Memendam perasaan`]]},2930:{rom:`sorou`},2949:{ex:`こちらが本日のメニューでございます。`,translation:`Berikut menu untuk hari ini.`},3038:{rom:`you`},3053:{ex:`午後三時以降に来てください。`,translation:`Silakan datang pukul tiga sore atau sesudahnya.`},3067:{ex:`疲れが取れません。`,translation:`Rasa lelah saya belum hilang.`},3069:{ex:`仕事に対する考え方が変わった。`,translation:`Pandangan saya terhadap pekerjaan berubah.`},3219:{ex:`この山は初心者向きだ。`,translation:`Gunung ini cocok bagi pendaki pemula.`},3233:{ex:`試験に合格しますように。`,translation:`Semoga saya lulus ujian.`},3261:{spoken:`またわ`,rom:`mata wa`},3420:{ex:`「無料」は「お金がいらない」という意味だ。`,translation:`Muryō berarti tidak perlu membayar.`},3436:{more:[[`てき`,`Bersifat, sebagai akhiran`]]},3570:{ex:`「延期」というのは、予定を後に延ばすことです。`,translation:`Enki berarti mengundurkan jadwal.`},3594:{more:[[`ふだ`,`Kartu, papan tanda`]]},3625:{ex:`これは会員に限られたサービスです。`,translation:`Layanan ini khusus untuk anggota.`},3643:{ex:`会議は延期になったということです。`,translation:`Menurut kabar, rapat ditunda.`},3736:{more:[[`たいか`,`Ahli terkemuka`]]},3919:{ex:`仕事に対する考え方が変わった。`,translation:`Pandangan saya terhadap pekerjaan berubah.`},3931:{ex:`音楽に合わせて踊った。`,translation:`Kami menari mengikuti irama musik.`},3960:{ex:`事実に基づいて記事を書いた。`,translation:`Saya menulis artikel berdasarkan fakta.`},3969:{rom:`kuu`},3973:{rom:`osou`},3978:{rom:`sukuu`},3980:{ex:`これは本人の署名に相違ない。`,translation:`Ini pasti tanda tangan orang yang bersangkutan.`},3995:{ex:`本日に限り入場は無料です。`,translation:`Khusus hari ini, tiket masuk gratis.`},4020:{ex:`計画に沿って作業を進めよう。`,translation:`Mari kita lanjutkan pekerjaan sesuai rencana.`},4024:{ex:`二度と嘘をつくまいと誓った。`,translation:`Saya bersumpah tidak akan berbohong lagi.`},4025:{ex:`失敗したとしても後悔しない。`,translation:`Sekalipun gagal, saya tidak akan menyesal.`},4046:{ex:`暑い日は冷たい麦茶に限る。`,translation:`Saat panas, teh jelai dingin paling enak.`},4064:{spoken:`あるいわ`,rom:`aruiwa`},4086:{ex:`景気は回復しつつある。`,translation:`Perekonomian berangsur pulih.`},4109:{ex:`人を見た目で判断するべきではない。`,translation:`Kita seharusnya tidak menilai orang dari penampilannya.`},4129:{rom:`oou`},4165:{ex:`油断したばかりに負けた。`,translation:`Kami kalah hanya karena lengah.`},4185:{ex:`天気次第で予定が変わる。`,translation:`Rencana bisa berubah tergantung cuaca.`},4192:{more:[[`つぐ`,`Menuangkan`]]},4238:{rom:`totonou`},4243:{rom:`ou`},4261:{ex:`雨は一時やんだ。`,translation:`Hujan sempat berhenti.`},4263:{more:[[`ふち`,`Tepi`]]},4277:{more:[[`ぎみ`,`Agak terasa, ada gejala (akhiran)`]],ex:`暗い道は気味が悪い。`,translation:`Jalan yang gelap terasa menyeramkan.`},4308:{rom:`yatou`},4373:{rom:`arasou`},4406:{more:[[`しち`,`Gadai`]]},4493:{more:[[`わ`,`Penghitung burung dan kelinci`]]},4501:{rom:`ki o tsukeru`},4638:{ex:`遅刻しようものなら、監督に叱られる。`,translation:`Kalau sampai terlambat, saya pasti dimarahi pelatih.`},4761:{ex:`天候にかかわらず開催します。`,translation:`Acara tetap diadakan apa pun cuacanya.`},4794:{ex:`期待しただけに失望も大きい。`,translation:`Karena harapan saya tinggi, kekecewaan saya pun besar.`},4826:{spoken:`ようわ`,ex:`要は、準備が大切です。`,translation:`Intinya, persiapan itu penting.`,rom:`yō wa`},4878:{ex:`仕事やら家事やらで忙しい。`,translation:`Saya sibuk dengan pekerjaan, urusan rumah, dan lainnya.`},4880:{ex:`月の始めに家賃を払います。`,translation:`Saya membayar sewa pada awal bulan.`},4918:{ex:`この山を越すと海が見えます。`,translation:`Setelah melewati gunung ini, laut akan terlihat.`},5051:{ex:`これは本人の署名に相違ない。`,translation:`Ini pasti tanda tangan orang yang bersangkutan.`},5099:{more:[[`ねんげつ`,`Bulan dan tahun`]]},5148:{rom:`kisou`},5194:{rom:`sou`},5207:{ex:`以上の理由で辞退した次第です。`,translation:`Itulah alasan saya mengundurkan diri.`},5239:{ex:`電車に遅れが出ています。`,translation:`Kereta mengalami keterlambatan.`},5287:{ex:`景気は回復しつつある。`,translation:`Perekonomian berangsur pulih.`},5392:{ex:`上達したいなら毎日読むことだ。`,translation:`Jika ingin mahir, bacalah setiap hari.`},5441:{ex:`本日に限り入場は無料です。`,translation:`Khusus hari ini, tiket masuk gratis.`},5478:{ex:`天候にかかわらず開催します。`,translation:`Acara tetap diadakan apa pun cuacanya.`},5539:{ex:`都会は便利な反面、家賃が高い。`,translation:`Kota besar memang praktis, tetapi sewanya mahal.`},5560:{rom:`yuu`},5589:{more:[[`ふんべつ`,`Pertimbangan, akal sehat`]]},5668:{spoken:`ひいてわ`,rom:`hiite wa`},5750:{ex:`公園で春の催しがあります。`,translation:`Di taman ada acara musim semi.`},5982:{ex:`係員の指示にしたがって、外に出た。`,translation:`Saya keluar mengikuti petunjuk petugas.`},6054:{ex:`事故を契機に規則が変わった。`,translation:`Kecelakaan itu memicu perubahan aturan.`},6055:{ex:`題名からして面白そうだ。`,translation:`Dari judulnya saja sudah tampak menarik.`},6110:{ex:`年の暮れに家族が集まる。`,translation:`Keluarga berkumpul pada akhir tahun.`},6374:{ex:`開会式に先立って、写真を撮った。`,translation:`Sebelum upacara pembukaan, kami berfoto.`},6596:{ex:`日曜日は決まって本を読む。`,translation:`Setiap hari Minggu saya selalu membaca buku.`},6603:{rom:`tou`},6630:{ex:`勝とうと負けようと全力を尽くす。`,translation:`Menang atau kalah, saya akan berusaha sebaik mungkin.`},6639:{ex:`その知らせに驚きを禁じ得なかった。`,translation:`Saya tak bisa menyembunyikan keterkejutan saat mendengar kabar itu.`},6645:{ex:`この結果は勝利にひとしい。`,translation:`Hasil ini praktis sama dengan kemenangan.`},6646:{rom:`seou`},6648:{rom:`tadayou`},6677:{ex:`これが奇跡でなくてなんだろう。`,translation:`Kalau ini bukan keajaiban, lalu apa?`},6688:{ex:`勝とうと負けようと全力を尽くす。`,translation:`Menang atau kalah, saya akan berusaha sebaik mungkin.`},6710:{spoken:`なかにわ`,rom:`naka ni wa`},6717:{ex:`結果はともあれ、挑戦したことが大切だ。`,translation:`Apa pun hasilnya, yang penting kamu sudah mencoba.`},6729:{rom:`tomadou`},6748:{ex:`この橋にまつわる伝説がある。`,translation:`Ada legenda tentang jembatan ini.`},6752:{ex:`彼は自分を天才だと言ってはばからない。`,translation:`Dia tanpa malu-malu menyebut dirinya genius.`},6775:{rom:`furuu`},6786:{spoken:`もしくわ`,rom:`moshikuwa`},6795:{ex:`倒産寸前に至って、社長は動いた。`,translation:`Direktur baru bertindak ketika perusahaan hampir bangkrut.`},6814:{ex:`今回は私の負けです。`,translation:`Kali ini saya yang kalah.`},6865:{more:[[`ばち`,`Hukuman akibat perbuatan`]]},6875:{rom:`yosoou`},6876:{ex:`名誉にかけて約束を守る。`,translation:`Demi kehormatan saya, saya akan menepati janji.`},6928:{ex:`お会いできて光栄の極みです。`,translation:`Sungguh suatu kehormatan dapat bertemu Anda.`},6934:{rom:`yorisou`},6948:{ex:`不利だとみるや彼は逃げた。`,translation:`Begitu menyadari posisinya merugikan, dia kabur.`},7052:{ex:`大胆というか無謀というか、驚いた。`,translation:`Entah berani atau nekat, saya sampai terkejut.`},7195:{ex:`照明が音楽と相まって幻想的な世界を作った。`,translation:`Perpaduan cahaya dan musik menciptakan suasana magis.`},7229:{rom:`tsudou`},7231:{more:[[`おびやかす`,`Mengancam`]]},7416:{rom:`mukuu`},7459:{rom:`kakou`},7579:{spoken:`ならでわ`,rom:`nara de wa`},7616:{ex:`彼女の訴えに耳を傾けた。`,translation:`Saya mendengarkan pengaduannya dengan saksama.`},7625:{ex:`交渉は合意に至った。`,translation:`Perundingan akhirnya mencapai kesepakatan.`},7876:{ex:`この上ない喜びを感じた。`,translation:`Saya merasakan kebahagiaan yang tiada tara.`},7913:{ex:`照明が音楽と相まって幻想的な世界を作った。`,translation:`Perpaduan cahaya dan musik menciptakan suasana magis.`},8050:{rom:`ukeou`},8119:{ex:`彼をおいて適任者はいない。`,translation:`Hanya dia yang cocok untuk tugas ini.`},8227:{ex:`失礼極まる態度だ。`,translation:`Sikapnya sangat tidak sopan.`},8285:{more:[[`めした`,`Orang berkedudukan lebih rendah`]]},8451:{rom:`uruou`},8474:{ex:`今年は例年にもまして暑い。`,translation:`Tahun ini jauh lebih panas daripada biasanya.`},8626:{rom:`madou`},8732:{rom:`sukuu`},8771:{ex:`古い写真は捨てるに忍びない。`,translation:`Saya tidak tega membuang foto lama itu.`},8776:{rom:`yamu o enai`},8913:{rom:`nikayou`},8947:{rom:`tsukurou`},8981:{ex:`大阪公演を皮切りに全国を回る。`,translation:`Tur keliling negeri dimulai dengan pertunjukan di Osaka.`},9032:{ex:`倒産寸前に至って、社長は動いた。`,translation:`Direktur baru bertindak ketika perusahaan hampir bangkrut.`},9161:{rom:`hakusha o kakeru`},9786:{ex:`反省点を踏まえて計画を練り直す。`,translation:`Kami menyusun ulang rencana dengan mempertimbangkan hasil evaluasi.`},10002:{rom:`mayu o hisomeru`},10170:{rom:`kyakkō o abiru`},10314:{rom:`ikou`},10552:{rom:`honemi o oshimazu`},10558:{ex:`その勇気は賞賛に値する。`,translation:`Keberanian itu patut dipuji.`},10564:{spoken:`ついてわ`,rom:`tsuite wa`},10572:{rom:`sore o`},10757:{rom:`nuu`},10834:{rom:`kou`},10910:{spoken:`わ`,rom:`wa`},10912:{spoken:`お`},10915:{spoken:`え`,rom:`e`},10934:{more:[[`いつ`,`Kapan`]]},10936:{ex:`一週間に二回泳ぎます。`,translation:`Saya berenang dua kali seminggu.`},10939:{rom:`gohan o taberu`},10940:{rom:`ofuro ni hairu`},10950:{ex:`子どものとき、よく泳ぎました。`,translation:`Saat kecil saya sering berenang.`},10953:{rom:`mite kudasai`},10954:{rom:`mō hitotsu`},10956:{rom:`ojama shimasu`},10958:{rom:`osewa ni narimasu`},10960:{rom:`odaiji ni`},10961:{rom:`osaki ni shitsurei shimasu`},10962:{rom:`ohisashiburi desu`},10964:{rom:`shōshō omachi kudasai`},10965:{rom:`mōshiwake arimasen`},10966:{rom:`ki o tsukete`},10968:{rom:`dō nasaimashita ka`},10969:{rom:`dochira demo ii`},10971:{rom:`sōdan ni noru`},10978:{rom:`ki ga tsuku`},10979:{ex:`前にもここに来た気がする。`,translation:`Rasanya saya pernah datang ke sini sebelumnya.`,rom:`ki ga suru`},10981:{rom:`sewa o suru`},10982:{rom:`nen no tame`},10999:{rom:`anmoku no ryōkai`},11011:{rom:`kōkyō no fukushi`},11015:{rom:`shishō o kitasu`},11016:{rom:`yogi naku sareru`},11017:{rom:`ma no atari ni suru`},11018:{rom:`sochi o kōjiru`},11019:{rom:`hirui no nai`},11020:{rom:`nentō ni oku`}},p=[null,`Nomina + する`,`Kata benda`,`Kata kerja`,`Kata seru`,`Kata keterangan`,`Kata ganti`,`Penerang kata benda`,`Kata sifat な`,`Ungkapan`,`Kata sifat い`,`Kata sambung`,`Akhiran`,`Awalan`,`Verba berakhiran する`,`Partikel`,`Kata sifat`],m=`ノートパソコン|のーとぱそこん|Laptop|5|tech|0|
携帯電話|けいたいでんわ|Ponsel|4|tech|0|
スマホ|すまほ|Ponsel pintar|5|tech|0|
パソコン|ぱそこん|Komputer pribadi|5|tech|0|
テレビ|てれび|Televisi|5|tech|0|
カメラ|かめら|Kamera|5|tech|0|
タブレット|たぶれっと|Tablet|5|tech|0|
充電器|じゅうでんき|Pengisi daya|5|tech|0|
イヤホン|いやほん|Earphone|5|tech|0|
キーボード|きーぼーど|Papan ketik|3|tech|0|
マウス|まうす|Tetikus (mouse)|5|tech|0|
リモコン|りもこん|Remot|5|tech|0|
電池|でんち|Baterai|3|tech|0|
プリンター|ぷりんたー|Pencetak (printer)|5|tech|0|
スピーカー|すぴーかー|Pengeras suara|3|tech|0|
テーブル|てーぶる|Meja|5|home|0|
椅子|いす|Kursi|5|home|0|
時計|とけい|Jam|5|home|0|
鏡|かがみ|Cermin|4|home|0|
ベッド|べっど|Tempat tidur|5|home|0|
冷蔵庫|れいぞうこ|Kulkas|5|home|0|
洗濯機|せんたくき|Mesin cuci|3|home|0|
エアコン|えあこん|Pendingin ruangan, AC|5|home|0|
ドア|どあ|Pintu|5|home|0|
窓|まど|Jendela|5|home|0|
鍵|かぎ|Kunci|5|home|0|
お皿|おさら|Piring|5|home|0|
コップ|こっぷ|Gelas|5|home|0|
スプーン|すぷーん|Sendok|5|home|0|
箸|はし|Sumpit|5|home|0|
本|ほん|Buku|5|school|0|
鉛筆|えんぴつ|Pensil|5|school|0|
ペン|ぺん|Pena|5|school|0|
ノート|のーと|Buku catatan|5|school|0|
消しゴム|けしごむ|Penghapus|5|school|0|
定規|じょうぎ|Penggaris|5|school|0|
かばん|かばん|Tas|5|school|0|
紙|かみ|Kertas|5|school|0|
筆箱|ふでばこ|Kotak pensil|5|school|0|
辞書|じしょ|Kamus|5|school|0|
教科書|きょうかしょ|Buku pelajaran|4|school|0|
はさみ|はさみ|Gunting|3|school|0|
のり|のり|Lem|3|school|0|
机|つくえ|Meja belajar|5|school|0|
黒板|こくばん|Papan tulis hitam|4|school|0|
比べます|くらべます|Membandingkan|5|phrase|0|
比べました|くらべました|Sudah membandingkan|5|phrase|0|
選びます|えらびます|Memilih|5|phrase|0|
選べます|えらべます|Bisa memilih|5|phrase|0|
選べるなら|えらべるなら|Kalau bisa memilih|5|phrase|0|
どちらですか|どちらですか|Yang mana dari keduanya?|5|phrase|0|
これにします|これにします|Saya pilih yang ini|5|phrase|0|
好きです|すきです|Suka|5|phrase|0|
欲しいです|ほしいです|Ingin punya|5|phrase|0|
いくらですか|いくらですか|Berapa harganya?|5|phrase|0|
ください|ください|Tolong beri saya|5|phrase|0|
どこですか|どこですか|Di mana?|5|phrase|0|
すみません|すみません|Permisi atau maaf|5|phrase|0|
ありがとうございます|ありがとうございます|Terima kasih|5|phrase|0|
貸してください|かしてください|Tolong pinjamkan|5|phrase|0|
パソコンケース|ぱそこんけーす|Tas laptop|4|tech|0|
画面|がめん|Layar|4|tech|0|
モニター|もにたー|Monitor|4|tech|0|
マイク|まいく|Mikrofon|3|tech|0|
ヘッドホン|へっどほん|Headphone|4|tech|0|
ケーブル|けーぶる|Kabel|4|tech|0|
コンセント|こんせんと|Stopkontak|4|tech|0|
プラグ|ぷらぐ|Steker|4|tech|0|
延長コード|えんちょうこーど|Kabel sambungan|4|tech|0|
電源|でんげん|Sumber daya listrik|3|tech|0|
スイッチ|すいっち|Sakelar|5|tech|0|
ボタン|ぼたん|Tombol|5|tech|0|
ルーター|るーたー|Router|4|tech|0|
モデム|もでむ|Modem|4|tech|0|
ゲーム機|げーむき|Konsol gim|4|tech|0|
ラジオ|らじお|Radio|5|tech|0|
ビデオカメラ|びでおかめら|Kamera video|3|tech|0|
プロジェクター|ぷろじぇくたー|Proyektor|4|tech|0|
スキャナー|すきゃなー|Pemindai|4|tech|0|
メモリーカード|めもりーかーど|Kartu memori|4|tech|0|
電卓|でんたく|Kalkulator|3|tech|0|
イヤホンジャック|いやほんじゃっく|Soket earphone|4|tech|0|
デジタル時計|でじたるどけい|Jam digital|4|tech|0|
目覚まし時計|めざましどけい|Jam beker|4|tech|0|
懐中電灯|かいちゅうでんとう|Senter|4|tech|0|
電球|でんきゅう|Bola lampu|3|tech|0|
電気|でんき|Listrik|5|tech|0|
太陽電池|たいようでんち|Sel surya|4|tech|0|
アンテナ|あんてな|Antena|4|tech|0|
音|おと|Suara|4|tech|0|
メール|めーる|Surel|5|online|0|
アドレス|あどれす|Alamat surel|3|online|0|
パスワード|ぱすわーど|Kata sandi|4|online|0|
アカウント|あかうんと|Akun|4|online|0|
ユーザー名|ゆーざーめい|Nama pengguna|4|online|0|
設定|せってい|Pengaturan|3|online|0|
通知|つうち|Notifikasi|3|online|0|
画質|がしつ|Kualitas gambar|4|online|0|
音量|おんりょう|Volume suara|3|online|0|
番号|ばんごう|Nomor|5|online|0|
電話番号|でんわばんごう|Nomor telepon|4|online|0|
電波|でんぱ|Sinyal radio|3|online|0|
接続|せつぞく|Koneksi|3|online|0|
速度|そくど|Kecepatan|3|online|0|
容量|ようりょう|Kapasitas|3|online|0|
履歴|りれき|Riwayat|3|online|0|
情報|じょうほう|Informasi|4|online|0|
記事|きじ|Artikel|3|online|0|
投稿|とうこう|Unggahan|4|online|0|
コメント|こめんと|Komentar|4|online|0|
メッセージ|めっせーじ|Pesan|3|online|0|
リンク|りんく|Tautan|4|online|0|
画像|がぞう|Gambar digital|3|online|0|
動画|どうが|Video|4|online|0|
音声|おんせい|Audio|3|online|0|
ファイル|ふぁいる|Berkas|4|online|0|
フォルダー|ふぉるだー|Folder|4|online|0|
ブラウザー|ぶらうざー|Peramban|4|online|0|
アプリ|あぷり|Aplikasi|4|online|0|
ページ|ぺーじ|Halaman|5|online|0|
サイト|さいと|Situs web|3|online|0|
ブログ|ぶろぐ|Blog|4|online|0|
地図|ちず|Peta|5|online|0|
メニュー|めにゅー|Menu|5|online|0|
チャット|ちゃっと|Obrolan daring|4|online|0|
インターネット|いんたーねっと|Internet|5|online|0|
ネットワーク|ねっとわーく|Jaringan|4|online|0|
ソフト|そふと|Perangkat lunak|4|online|0|
データ|でーた|Data|3|online|0|
許可|きょか|Izin|3|online|0|
登録|とうろく|Pendaftaran|3|online|0|
更新|こうしん|Pembaruan|3|online|0|
検索|けんさく|Pencarian|3|online|0|
翻訳|ほんやく|Terjemahan|4|online|0|
保存|ほぞん|Penyimpanan|3|online|0|
充電|じゅうでん|Pengisian daya|3|online|0|
再起動|さいきどう|Mulai ulang perangkat|4|online|0|
庭|にわ|Kebun|5|home|0|
玄関|げんかん|Area masuk rumah|5|home|0|
階段|かいだん|Tangga|5|home|0|
廊下|ろうか|Koridor|5|home|0|
台所|だいどころ|Dapur|5|home|0|
居間|いま|Ruang keluarga|5|home|0|
寝室|しんしつ|Kamar tidur|5|home|0|
浴室|よくしつ|Kamar mandi|5|home|0|
トイレ|といれ|Toilet|5|home|0|
洗面所|せんめんじょ|Ruang cuci muka|4|home|0|
ベランダ|べらんだ|Balkon|3|home|0|
屋根|やね|Atap|3|home|0|
壁|かべ|Dinding|4|home|0|
床|ゆか|Lantai|4|home|0|
天井|てんじょう|Langit-langit|3|home|0|
畳|たたみ|Tikar tatami|3|home|0|
押し入れ|おしいれ|Lemari dinding|3|home|0|
家具|かぐ|Perabot|5|home|0|
ソファー|そふぁー|Sofa|5|home|0|
棚|たな|Rak|4|home|0|
本棚|ほんだな|Rak buku|5|home|0|
引き出し|ひきだし|Laci|4|home|0|
たんす|たんす|Lemari pakaian|3|home|0|
カーテン|かーてん|Tirai|4|home|0|
じゅうたん|じゅうたん|Karpet|5|home|0|
布団|ふとん|Kasur futon|4|home|0|
枕|まくら|Bantal|3|home|0|
毛布|もうふ|Selimut|3|home|0|
シーツ|しーつ|Seprai|3|home|0|
クッション|くっしょん|Bantal sofa|4|home|0|
ランプ|らんぷ|Lampu|4|home|0|
扇風機|せんぷうき|Kipas angin|4|home|0|
掃除機|そうじき|Pengisap debu|3|home|0|
ごみ箱|ごみばこ|Tempat sampah|4|home|0|
ほうき|ほうき|Sapu|4|home|0|
バケツ|ばけつ|Ember|3|home|0|
雑巾|ぞうきん|Kain lap|3|home|0|
洗剤|せんざい|Detergen|3|home|0|
石鹸|せっけん|Sabun|5|home|0|
歯ブラシ|はぶらし|Sikat gigi|5|home|0|
歯磨き粉|はみがきこ|Pasta gigi|5|home|0|
タオル|たおる|Handuk|5|home|0|
シャンプー|しゃんぷー|Sampo|5|home|0|
ドライヤー|どらいやー|Pengering rambut|4|home|0|
シャワー|しゃわー|Pancuran mandi|5|home|0|
蛇口|じゃぐち|Keran|5|home|0|
洗面台|せんめんだい|Wastafel|4|home|0|
アイロン|あいろん|Setrika|4|home|0|
ハンガー|はんがー|Gantungan baju|4|home|0|
スリッパ|すりっぱ|Sandal rumah|5|home|0|
花瓶|かびん|Vas bunga|5|home|0|
置物|おきもの|Pajangan|5|home|0|
鍋|なべ|Panci|3|kitchen|0|
フライパン|ふらいぱん|Wajan|3|kitchen|0|
包丁|ほうちょう|Pisau dapur|3|kitchen|0|
まな板|まないた|Talenan|4|kitchen|0|
やかん|やかん|Cerek|4|kitchen|0|
炊飯器|すいはんき|Penanak nasi|4|kitchen|0|
電子レンジ|でんしれんじ|Microwave|4|kitchen|0|
オーブン|おーぶん|Oven|4|kitchen|0|
トースター|とーすたー|Pemanggang roti|4|kitchen|0|
ミキサー|みきさー|Blender|4|kitchen|0|
コンロ|こんろ|Kompor|4|kitchen|0|
流し台|ながしだい|Bak cuci piring|4|kitchen|0|
冷凍庫|れいとうこ|Lemari pembeku|4|kitchen|0|
食器|しょっき|Peralatan makan|3|kitchen|0|
食器棚|しょっきだな|Lemari piring|4|kitchen|0|
茶碗|ちゃわん|Mangkuk nasi|5|kitchen|0|
お椀|おわん|Mangkuk sup|4|kitchen|0|
丼|どんぶり|Mangkuk besar|4|kitchen|0|
フォーク|ふぉーく|Garpu|5|kitchen|0|
ナイフ|ないふ|Pisau makan|5|kitchen|0|
おたま|おたま|Sendok sayur|4|kitchen|0|
しゃもじ|しゃもじ|Centong nasi|4|kitchen|0|
ざる|ざる|Saringan|4|kitchen|0|
ボウル|ぼうる|Mangkuk adonan|4|kitchen|0|
ふた|ふた|Tutup wadah|4|kitchen|0|
瓶|びん|Botol kaca|4|kitchen|0|
缶|かん|Kaleng|5|kitchen|0|
箱|はこ|Kotak|5|kitchen|0|
容器|ようき|Wadah|3|kitchen|0|
水筒|すいとう|Botol minum|3|kitchen|0|
カップ|かっぷ|Cangkir|5|kitchen|0|
マグカップ|まぐかっぷ|Mug|4|kitchen|0|
急須|きゅうす|Teko teh|4|kitchen|0|
湯飲み|ゆのみ|Cangkir teh Jepang|4|kitchen|0|
ストロー|すとろー|Sedotan|4|kitchen|0|
エプロン|えぷろん|Celemek|3|kitchen|0|
スポンジ|すぽんじ|Spons|4|kitchen|0|
ラップ|らっぷ|Plastik pembungkus|4|kitchen|0|
アルミホイル|あるみほいる|Aluminium foil|4|kitchen|0|
はかり|はかり|Timbangan|4|kitchen|0|
弁当箱|べんとうばこ|Kotak bekal|4|kitchen|0|
ボールペン|ぼーるぺん|Pulpen|5|school|0|
万年筆|まんねんひつ|Pulpen tinta|5|school|0|
シャープペンシル|しゃーぷぺんしる|Pensil mekanis|5|school|0|
色鉛筆|いろえんぴつ|Pensil warna|3|school|0|
鉛筆削り|えんぴつけずり|Rautan pensil|5|school|0|
マーカー|まーかー|Spidol|5|school|0|
チョーク|ちょーく|Kapur tulis|5|school|0|
ホワイトボード|ほわいとぼーど|Papan tulis putih|5|school|0|
ホッチキス|ほっちきす|Stapler|5|school|0|
クリップ|くりっぷ|Klip kertas|3|school|0|
テープ|てーぷ|Selotip|5|school|0|
封筒|ふうとう|Amplop|5|school|0|
絵の具|えのぐ|Cat lukis|3|school|0|
筆|ふで|Kuas|4|school|0|
下敷き|したじき|Alas tulis|5|school|0|
付箋|ふせん|Kertas tempel|5|school|0|
手帳|てちょう|Agenda|4|school|0|
メモ|めも|Catatan singkat|5|school|0|
画用紙|がようし|Kertas gambar|4|school|0|
折り紙|おりがみ|Kertas origami|4|school|0|
コンパス|こんぱす|Jangka|5|school|0|
分度器|ぶんどき|Busur derajat|5|school|0|
手紙|てがみ|Surat|5|school|0|
ランドセル|らんどせる|Tas sekolah Jepang|5|school|0|
学生証|がくせいしょう|Kartu pelajar|5|school|0|
名札|なふだ|Tanda nama|3|school|0|
教材|きょうざい|Bahan ajar|3|school|0|
参考書|さんこうしょ|Buku referensi|5|school|0|
問題集|もんだいしゅう|Buku latihan soal|5|school|0|
教室|きょうしつ|Ruang kelas|5|school|0|
図書室|としょしつ|Perpustakaan sekolah|5|school|0|
体育館|たいいくかん|Gedung olahraga|4|school|0|
校庭|こうてい|Halaman sekolah|3|school|0|
ロッカー|ろっかー|Loker|3|school|0|
黒板消し|こくばんけし|Penghapus papan tulis|5|school|0|
日本語|にほんご|Bahasa Jepang|5|study|0|
インドネシア語|いんどねしあご|Bahasa Indonesia|4|study|0|
英語|えいご|Bahasa Inggris|5|study|0|
中国語|ちゅうごくご|Bahasa Mandarin|5|study|0|
韓国語|かんこくご|Bahasa Korea|4|study|0|
外国語|がいこくご|Bahasa asing|5|study|0|
国語|こくご|Bahasa nasional, pelajaran bahasa Jepang di Jepang|4|study|0|
数学|すうがく|Matematika|4|study|0|
算数|さんすう|Aritmetika|3|study|0|
理科|りか|Ilmu alam|3|study|0|
科学|かがく|Sains|4|study|0|
物理|ぶつり|Fisika|3|study|0|
生物学|せいぶつがく|Biologi|4|study|0|
歴史|れきし|Sejarah|4|study|0|
地理|ちり|Geografi|4|study|0|
経済学|けいざいがく|Ilmu ekonomi|4|study|0|
文学|ぶんがく|Sastra|4|study|0|
美術|びじゅつ|Seni rupa|4|study|0|
音楽|おんがく|Musik|5|study|0|
文法|ぶんぽう|Tata bahasa|4|study|0|
漢字|かんじ|Kanji|5|study|0|
ひらがな|ひらがな|Hiragana|5|study|0|
カタカナ|かたかな|Katakana|5|study|0|
ローマ字|ろーまじ|Romaji|4|study|0|
発音|はつおん|Pelafalan|4|study|0|
会話|かいわ|Percakapan|4|study|0|
単語|たんご|Kosakata|3|study|0|
言葉|ことば|Kata atau bahasa|5|study|0|
文字|もじ|Huruf|3|study|0|
意味|いみ|Arti|5|study|0|
読み方|よみかた|Cara baca|4|study|0|
書き方|かきかた|Cara menulis|4|study|0|
例文|れいぶん|Contoh kalimat|3|study|0|
文章|ぶんしょう|Teks|5|study|0|
作文|さくぶん|Karangan|5|study|0|
質問|しつもん|Pertanyaan|5|study|0|
答え|こたえ|Jawaban|4|study|0|
問題|もんだい|Soal|5|study|0|
宿題|しゅくだい|Pekerjaan rumah|5|study|0|
予定|よてい|Rencana|4|study|0|
時間割|じかんわり|Jadwal pelajaran|4|study|0|
成績|せいせき|Nilai akademik|3|study|0|
点数|てんすう|Skor|3|study|0|
経験|けいけん|Pengalaman|4|study|0|
授業|じゅぎょう|Pelajaran|5|study|0|
講義|こうぎ|Kuliah|4|study|0|
試験|しけん|Ujian|4|study|0|
テスト|てすと|Tes|5|study|0|
練習|れんしゅう|Latihan|5|study|0|
発表|はっぴょう|Presentasi|3|study|0|
入学式|にゅうがくしき|Upacara masuk sekolah|4|study|0|
卒業式|そつぎょうしき|Upacara kelulusan|4|study|0|
遠足|えんそく|Karyawisata|3|study|0|
運動会|うんどうかい|Festival olahraga|4|study|0|
ご飯|ごはん|Nasi|5|food|0|
白米|はくまい|Nasi putih|5|food|0|
玄米|げんまい|Beras pecah kulit|5|food|0|
おにぎり|おにぎり|Nasi kepal|5|food|0|
おかゆ|おかゆ|Bubur nasi|5|food|0|
寿司|すし|Sushi|5|food|0|
刺身|さしみ|Sashimi|3|food|0|
天ぷら|てんぷら|Tempura|4|food|0|
焼き鳥|やきとり|Sate ayam Jepang|5|food|0|
焼き魚|やきざかな|Ikan panggang|5|food|0|
焼き肉|やきにく|Daging panggang|5|food|0|
すき焼き|すきやき|Sukiyaki|4|food|0|
お好み焼き|おこのみやき|Okonomiyaki|4|food|0|
たこ焼き|たこやき|Takoyaki|5|food|0|
カレー|かれー|Kari|5|food|0|
チャーハン|ちゃーはん|Nasi goreng|4|food|0|
牛丼|ぎゅうどん|Nasi sapi Jepang|5|food|0|
親子丼|おやこどん|Nasi ayam dan telur|5|food|0|
弁当|べんとう|Bekal makan|5|food|0|
定食|ていしょく|Paket makanan|3|food|0|
ラーメン|らーめん|Ramen|5|food|0|
うどん|うどん|Mi udon|5|food|0|
そば|そば|Mi soba|5|food|0|
焼きそば|やきそば|Mi goreng Jepang|3|food|0|
パスタ|ぱすた|Pasta|4|food|0|
スパゲッティ|すぱげってぃ|Spageti|5|food|0|
パン|ぱん|Roti|5|food|0|
食パン|しょくぱん|Roti tawar|5|food|0|
サンドイッチ|さんどいっち|Roti lapis|5|food|0|
ハンバーガー|はんばーがー|Hamburger|5|food|0|
ピザ|ぴざ|Piza|5|food|0|
サラダ|さらだ|Salad|5|food|0|
スープ|すーぷ|Sup|3|food|0|
味噌汁|みそしる|Sup miso|5|food|0|
餃子|ぎょうざ|Pangsit Jepang|5|food|0|
唐揚げ|からあげ|Ayam goreng karaage|5|food|0|
コロッケ|ころっけ|Kroket|4|food|0|
オムレツ|おむれつ|Omelet|5|food|0|
卵焼き|たまごやき|Telur gulung|5|food|0|
目玉焼き|めだまやき|Telur mata sapi|5|food|0|
肉|にく|Daging|5|food|0|
牛肉|ぎゅうにく|Daging sapi|5|food|0|
鶏肉|とりにく|Daging ayam|5|food|0|
豚肉|ぶたにく|Daging babi|5|food|0|
羊肉|ようにく|Daging domba|5|food|0|
魚|さかな|Ikan|5|food|0|
鮭|さけ|Salmon|4|food|0|
まぐろ|まぐろ|Tuna|4|food|0|
えび|えび|Udang|3|food|0|
いか|いか|Cumi-cumi|5|food|0|
たこ|たこ|Gurita|5|food|0|
かに|かに|Kepiting|5|food|0|
貝|かい|Kerang|4|food|0|
豆腐|とうふ|Tahu|4|food|0|
納豆|なっとう|Kedelai fermentasi|4|food|0|
卵|たまご|Telur|5|food|0|
チーズ|ちーず|Keju|5|food|0|
ソーセージ|そーせーじ|Sosis|5|food|0|
ハム|はむ|Ham|4|food|0|
お菓子|おかし|Camilan|5|food|0|
ケーキ|けーき|Kue|5|food|0|
アイスクリーム|あいすくりーむ|Es krim|5|food|0|
クッキー|くっきー|Kukis|5|food|0|
チョコレート|ちょこれーと|Cokelat|5|food|0|
プリン|ぷりん|Puding|5|food|0|
団子|だんご|Kue beras bulat|5|food|0|
餅|もち|Mochi|3|food|0|
せんべい|せんべい|Kerupuk beras|4|food|0|
飴|あめ|Permen|5|food|0|
ドーナツ|どーなつ|Donat|5|food|0|
果物|くだもの|Buah-buahan|5|produce|0|
りんご|りんご|Apel|5|produce|0|
みかん|みかん|Jeruk mandarin|5|produce|0|
オレンジ|おれんじ|Jeruk|3|produce|0|
バナナ|ばなな|Pisang|5|produce|0|
いちご|いちご|Stroberi|5|produce|0|
ぶどう|ぶどう|Anggur|5|produce|0|
すいか|すいか|Semangka|5|produce|0|
メロン|めろん|Melon|5|produce|0|
桃|もも|Persik|4|produce|0|
梨|なし|Pir|4|produce|0|
柿|かき|Kesemek|3|produce|0|
レモン|れもん|Lemon|3|produce|0|
マンゴー|まんごー|Mangga|4|produce|0|
パイナップル|ぱいなっぷる|Nanas|4|produce|0|
さくらんぼ|さくらんぼ|Ceri|4|produce|0|
梅|うめ|Plum Jepang|3|produce|0|
アボカド|あぼかど|Alpukat|4|produce|0|
ココナッツ|ここなっつ|Kelapa|4|produce|0|
野菜|やさい|Sayuran|5|produce|0|
人参|にんじん|Wortel|4|produce|0|
大根|だいこん|Lobak putih|4|produce|0|
玉ねぎ|たまねぎ|Bawang bombai|4|produce|0|
ねぎ|ねぎ|Daun bawang|4|produce|0|
にんにく|にんにく|Bawang putih|4|produce|0|
生姜|しょうが|Jahe|4|produce|0|
じゃがいも|じゃがいも|Kentang|4|produce|0|
さつまいも|さつまいも|Ubi jalar|4|produce|0|
きゅうり|きゅうり|Mentimun|3|produce|0|
トマト|とまと|Tomat|5|produce|0|
なす|なす|Terung|4|produce|0|
キャベツ|きゃべつ|Kol|3|produce|0|
レタス|れたす|Selada|3|produce|0|
かぼちゃ|かぼちゃ|Labu|4|produce|0|
白菜|はくさい|Sawi putih|3|produce|0|
ほうれん草|ほうれんそう|Bayam|4|produce|0|
ピーマン|ぴーまん|Paprika hijau|3|produce|0|
とうもろこし|とうもろこし|Jagung|4|produce|0|
ブロッコリー|ぶろっこりー|Brokoli|4|produce|0|
もやし|もやし|Taoge|4|produce|0|
きのこ|きのこ|Jamur|4|produce|0|
豆|まめ|Kacang|4|produce|0|
大豆|だいず|Kacang kedelai|4|produce|0|
枝豆|えだまめ|Edamame|4|produce|0|
海苔|のり|Rumput laut kering|3|produce|0|
わかめ|わかめ|Rumput laut wakame|4|produce|0|
米|こめ|Beras|5|produce|0|
小麦粉|こむぎこ|Tepung terigu|3|produce|0|
砂糖|さとう|Gula|5|produce|0|
塩|しお|Garam|5|produce|0|
胡椒|こしょう|Merica|4|produce|0|
醤油|しょうゆ|Kecap asin|5|produce|0|
味噌|みそ|Pasta miso|4|produce|0|
酢|す|Cuka|3|produce|0|
油|あぶら|Minyak|3|produce|0|
唐辛子|とうがらし|Cabai|3|produce|0|
ごま|ごま|Wijen|4|produce|0|
バター|ばたー|Mentega|5|produce|0|
蜂蜜|はちみつ|Madu|4|produce|0|
ジャム|じゃむ|Selai|5|produce|0|
ソース|そーす|Saus|5|produce|0|
マヨネーズ|まよねーず|Mayones|4|produce|0|
ケチャップ|けちゃっぷ|Saus tomat|4|produce|0|
水|みず|Air|5|drinks|0|
お湯|おゆ|Air panas|5|drinks|0|
冷水|れいすい|Air dingin|4|drinks|0|
お茶|おちゃ|Teh|5|drinks|0|
緑茶|りょくちゃ|Teh hijau|4|drinks|0|
紅茶|こうちゃ|Teh hitam|5|drinks|0|
抹茶|まっちゃ|Matcha|4|drinks|0|
麦茶|むぎちゃ|Teh jelai|4|drinks|0|
ウーロン茶|うーろんちゃ|Teh oolong|4|drinks|0|
コーヒー|こーひー|Kopi|5|drinks|0|
アイスコーヒー|あいすこーひー|Es kopi|4|drinks|0|
カフェラテ|かふぇらて|Kopi latte|4|drinks|0|
ココア|ここあ|Minuman kakao|4|drinks|0|
ジュース|じゅーす|Jus|5|drinks|0|
オレンジジュース|おれんじじゅーす|Jus jeruk|4|drinks|0|
りんごジュース|りんごじゅーす|Jus apel|4|drinks|0|
牛乳|ぎゅうにゅう|Susu sapi|5|drinks|0|
豆乳|とうにゅう|Susu kedelai|4|drinks|0|
炭酸水|たんさんすい|Air berkarbonasi|4|drinks|0|
コーラ|こーら|Minuman kola|3|drinks|0|
レモネード|れもねーど|Limun|4|drinks|0|
スムージー|すむーじー|Smoothie|4|drinks|0|
スポーツドリンク|すぽーつどりんく|Minuman olahraga|4|drinks|0|
家族|かぞく|Keluarga|5|people|0|
両親|りょうしん|Orang tua|5|people|0|
父|ちち|Ayah saya|5|people|0|
母|はは|Ibu saya|5|people|0|
兄|あに|Kakak laki-laki saya|5|people|0|
姉|あね|Kakak perempuan saya|5|people|0|
弟|おとうと|Adik laki-laki|5|people|0|
妹|いもうと|Adik perempuan|5|people|0|
兄弟|きょうだい|Saudara kandung|5|people|0|
姉妹|しまい|Saudara perempuan|5|people|0|
祖父|そふ|Kakek saya|4|people|0|
祖母|そぼ|Nenek saya|4|people|0|
祖父母|そふぼ|Kakek dan nenek|3|people|0|
孫|まご|Cucu|3|people|0|
おじ|おじ|Paman|5|people|0|
おば|おば|Bibi|5|people|0|
いとこ|いとこ|Sepupu|5|people|0|
甥|おい|Keponakan laki-laki|3|people|0|
姪|めい|Keponakan perempuan|3|people|0|
夫|おっと|Suami saya|4|people|0|
妻|つま|Istri saya|4|people|0|
息子|むすこ|Anak laki-laki|4|people|0|
娘|むすめ|Anak perempuan|4|people|0|
夫婦|ふうふ|Pasangan suami istri|3|people|0|
親戚|しんせき|Kerabat|3|people|0|
赤ちゃん|あかちゃん|Bayi|4|people|0|
子供|こども|Anak-anak|5|people|0|
大人|おとな|Orang dewasa|5|people|0|
若者|わかもの|Anak muda|3|people|0|
男の子|おとこのこ|Anak lelaki|5|people|0|
女の子|おんなのこ|Anak perempuan kecil|5|people|0|
男性|だんせい|Pria|4|people|0|
女性|じょせい|Wanita|4|people|0|
友達|ともだち|Teman|5|people|0|
親友|しんゆう|Sahabat|4|people|0|
恋人|こいびと|Kekasih|4|people|0|
彼氏|かれし|Pacar laki-laki|4|people|0|
彼女|かのじょ|Dia (perempuan), pacar perempuan|4|people|0|
近所の人|きんじょのひと|Tetangga|5|people|0|
先輩|せんぱい|Senior|4|people|0|
後輩|こうはい|Junior|3|people|0|
同級生|どうきゅうせい|Teman sekelas|3|people|0|
仲間|なかま|Rekan|4|people|0|
お客さん|おきゃくさん|Tamu atau pelanggan|5|people|0|
留学生|りゅうがくせい|Pelajar asing|5|people|0|
外国人|がいこくじん|Orang asing|5|people|0|
日本人|にほんじん|Orang Jepang|5|people|0|
インドネシア人|いんどねしあじん|Orang Indonesia|5|people|0|
私|わたし|Saya|5|people|0|
あなた|あなた|Kamu|5|people|0|
彼|かれ|Dia (laki-laki), pacar laki-laki|4|people|0|
私たち|わたしたち|Kami atau kita|5|people|0|
みんな|みんな|Semua orang|5|people|0|
先生|せんせい|Guru|5|jobs|0|
学生|がくせい|Pelajar atau mahasiswa|5|jobs|0|
生徒|せいと|Murid|5|jobs|0|
大学生|だいがくせい|Mahasiswa|5|jobs|0|
高校生|こうこうせい|Siswa SMA|4|jobs|0|
中学生|ちゅうがくせい|Siswa SMP|5|jobs|0|
小学生|しょうがくせい|Siswa SD|5|jobs|0|
教授|きょうじゅ|Profesor|4|jobs|0|
研究者|けんきゅうしゃ|Peneliti|3|jobs|0|
医者|いしゃ|Dokter|5|jobs|0|
歯医者|はいしゃ|Dokter gigi|4|jobs|0|
看護師|かんごし|Perawat|3|jobs|0|
薬剤師|やくざいし|Apoteker|4|jobs|0|
獣医|じゅうい|Dokter hewan|3|jobs|0|
会社員|かいしゃいん|Karyawan perusahaan|5|jobs|0|
公務員|こうむいん|Pegawai negeri|4|jobs|0|
社長|しゃちょう|Presiden direktur|4|jobs|0|
部長|ぶちょう|Kepala divisi|4|jobs|0|
店長|てんちょう|Kepala toko|3|jobs|0|
店員|てんいん|Pegawai toko|4|jobs|0|
駅員|えきいん|Petugas stasiun|5|jobs|0|
警察官|けいさつかん|Polisi|4|jobs|0|
消防士|しょうぼうし|Pemadam kebakaran|4|jobs|0|
運転手|うんてんしゅ|Sopir|4|jobs|0|
パイロット|ぱいろっと|Pilot|4|jobs|0|
船長|せんちょう|Kapten kapal|4|jobs|0|
料理人|りょうりにん|Juru masak|4|jobs|0|
美容師|びようし|Penata rambut|4|jobs|0|
弁護士|べんごし|Pengacara|3|jobs|0|
記者|きしゃ|Wartawan|4|jobs|0|
作家|さっか|Penulis|3|jobs|0|
漫画家|まんがか|Komikus|4|jobs|0|
画家|がか|Pelukis|3|jobs|0|
歌手|かしゅ|Penyanyi|3|jobs|0|
俳優|はいゆう|Aktor|3|jobs|0|
選手|せんしゅ|Atlet|3|jobs|0|
写真家|しゃしんか|Fotografer|4|jobs|0|
音楽家|おんがくか|Musisi|3|jobs|0|
農家|のうか|Petani|3|jobs|0|
漁師|りょうし|Nelayan|3|jobs|0|
大工|だいく|Tukang kayu|3|jobs|0|
建築家|けんちくか|Arsitek|4|jobs|0|
エンジニア|えんじにあ|Insinyur|5|jobs|0|
プログラマー|ぷろぐらまー|Pemrogram|4|jobs|0|
デザイナー|でざいなー|Desainer|4|jobs|0|
通訳|つうやく|Juru bahasa|3|jobs|0|
翻訳家|ほんやくか|Penerjemah tulisan|4|jobs|0|
受付係|うけつけがかり|Resepsionis|4|jobs|0|
管理人|かんりにん|Pengelola gedung|4|jobs|0|
警備員|けいびいん|Petugas keamanan|4|jobs|0|
体|からだ|Tubuh|5|body|0|
頭|あたま|Kepala|5|body|0|
顔|かお|Wajah|5|body|0|
髪|かみ|Rambut|4|body|0|
額|ひたい|Dahi|4|body|0|
眉毛|まゆげ|Alis|4|body|0|
目|め|Mata|5|body|0|
まぶた|まぶた|Kelopak mata|4|body|0|
まつげ|まつげ|Bulu mata|4|body|0|
耳|みみ|Telinga|5|body|0|
鼻|はな|Hidung|5|body|0|
頬|ほお|Pipi|5|body|0|
口|くち|Mulut|5|body|0|
唇|くちびる|Bibir|5|body|0|
歯|は|Gigi|5|body|0|
舌|した|Lidah|3|body|0|
あご|あご|Dagu|4|body|0|
首|くび|Leher|4|body|0|
喉|のど|Tenggorokan|4|body|0|
肩|かた|Bahu|5|body|0|
腕|うで|Lengan|4|body|0|
肘|ひじ|Siku|4|body|0|
手|て|Tangan|5|body|0|
手首|てくび|Pergelangan tangan|4|body|0|
手のひら|てのひら|Telapak tangan|4|body|0|
指|ゆび|Jari|4|body|0|
親指|おやゆび|Ibu jari|3|body|0|
人差し指|ひとさしゆび|Jari telunjuk|3|body|0|
中指|なかゆび|Jari tengah|3|body|0|
薬指|くすりゆび|Jari manis|3|body|0|
小指|こゆび|Kelingking|3|body|0|
爪|つめ|Kuku|4|body|0|
胸|むね|Dada|5|body|0|
お腹|おなか|Perut|5|body|0|
へそ|へそ|Pusar|4|body|0|
背中|せなか|Punggung|4|body|0|
腰|こし|Pinggang|5|body|0|
足|あし|Kaki|5|body|0|
膝|ひざ|Lutut|3|body|0|
足首|あしくび|Pergelangan kaki|4|body|0|
かかと|かかと|Tumit|4|body|0|
力|ちから|Kekuatan|4|body|0|
皮膚|ひふ|Kulit|3|body|0|
骨|ほね|Tulang|3|body|0|
筋肉|きんにく|Otot|3|body|0|
血|ち|Darah|4|body|0|
脳|のう|Otak|3|body|0|
心臓|しんぞう|Jantung|3|body|0|
肺|はい|Paru-paru|4|body|0|
胃|い|Lambung|4|body|0|
健康|けんこう|Kesehatan|3|body|0|
病気|びょうき|Penyakit|5|body|0|
風邪|かぜ|Pilek|5|body|0|
熱|ねつ|Demam|4|body|0|
咳|せき|Batuk|3|body|0|
頭痛|ずつう|Sakit kepala|4|body|0|
薬|くすり|Obat|5|body|0|
怪我|けが|Cedera|4|body|0|
学校|がっこう|Sekolah|5|city|0|
大学|だいがく|Universitas|5|city|0|
高校|こうこう|SMA|5|city|0|
中学校|ちゅうがっこう|SMP|4|city|0|
小学校|しょうがっこう|SD|4|city|0|
幼稚園|ようちえん|Taman kanak-kanak|4|city|0|
図書館|としょかん|Perpustakaan|5|city|0|
病院|びょういん|Rumah sakit|5|city|0|
薬局|やっきょく|Apotek|3|city|0|
銀行|ぎんこう|Bank|5|city|0|
郵便局|ゆうびんきょく|Kantor pos|5|city|0|
警察署|けいさつしょ|Kantor polisi|4|city|0|
交番|こうばん|Pos polisi|5|city|0|
消防署|しょうぼうしょ|Kantor pemadam kebakaran|4|city|0|
市役所|しやくしょ|Balai kota|3|city|0|
会社|かいしゃ|Perusahaan|5|city|0|
事務所|じむしょ|Kantor|4|city|0|
工場|こうじょう|Pabrik|4|city|0|
店|みせ|Toko|5|city|0|
本屋|ほんや|Toko buku|5|city|0|
花屋|はなや|Toko bunga|4|city|0|
パン屋|ぱんや|Toko roti|4|city|0|
肉屋|にくや|Toko daging|4|city|0|
魚屋|さかなや|Toko ikan|4|city|0|
八百屋|やおや|Toko sayur|5|city|0|
市場|いちば|Pasar|3|city|0|
スーパー|すーぱー|Pasar swalayan|5|city|0|
コンビニ|こんびに|Minimarket|5|city|0|
デパート|でぱーと|Toserba|5|city|0|
喫茶店|きっさてん|Kedai kopi|5|city|0|
カフェ|かふぇ|Kafe|3|city|0|
レストラン|れすとらん|Restoran|5|city|0|
食堂|しょくどう|Kantin|5|city|0|
美容院|びよういん|Salon|3|city|0|
映画館|えいがかん|Bioskop|5|city|0|
劇場|げきじょう|Teater|4|city|0|
博物館|はくぶつかん|Museum|3|city|0|
美術館|びじゅつかん|Museum seni|4|city|0|
公園|こうえん|Taman|5|city|0|
動物園|どうぶつえん|Kebun binatang|4|city|0|
水族館|すいぞくかん|Akuarium umum|3|city|0|
遊園地|ゆうえんち|Taman hiburan|3|city|0|
プール|ぷーる|Kolam renang|5|city|0|
ジム|じむ|Pusat kebugaran|4|city|0|
神社|じんじゃ|Kuil Shinto|4|city|0|
お寺|おてら|Kuil Buddha|4|city|0|
教会|きょうかい|Gereja|4|city|0|
モスク|もすく|Masjid|4|city|0|
温泉|おんせん|Pemandian air panas|4|city|0|
ホテル|ほてる|Hotel|5|city|0|
旅館|りょかん|Penginapan Jepang|4|city|0|
寮|りょう|Asrama|3|city|0|
アパート|あぱーと|Apartemen sederhana|5|city|0|
東京|とうきょう|Tokyo|4|city|0|
家|いえ|Rumah|5|city|0|
部屋|へや|Kamar|5|city|0|
会議室|かいぎしつ|Ruang rapat|4|city|0|
駅|えき|Stasiun|5|city|0|
空港|くうこう|Bandara|4|city|0|
港|みなと|Pelabuhan|4|city|0|
駐車場|ちゅうしゃじょう|Tempat parkir|4|city|0|
バス停|ばすてい|Halte bus|5|city|0|
車|くるま|Mobil|5|travel|0|
電車|でんしゃ|Kereta listrik|5|travel|0|
列車|れっしゃ|Kereta api|3|travel|0|
地下鉄|ちかてつ|Kereta bawah tanah|5|travel|0|
新幹線|しんかんせん|Shinkansen|4|travel|0|
西|にし|Barat|5|travel|0|
南|みなみ|Selatan|5|travel|0|
右|みぎ|Kanan|5|travel|0|
バス|ばす|Bus|5|travel|0|
タクシー|たくしー|Taksi|5|travel|0|
自転車|じてんしゃ|Sepeda|5|travel|0|
バイク|ばいく|Sepeda motor|3|travel|0|
飛行機|ひこうき|Pesawat|5|travel|0|
船|ふね|Kapal|4|travel|0|
フェリー|ふぇりー|Kapal feri|4|travel|0|
ボート|ぼーと|Perahu|4|travel|0|
ヘリコプター|へりこぷたー|Helikopter|4|travel|0|
トラック|とらっく|Truk|3|travel|0|
エレベーター|えれべーたー|Lift|5|travel|0|
エスカレーター|えすかれーたー|Eskalator|4|travel|0|
道|みち|Jalan|5|travel|0|
道路|どうろ|Jalan raya|3|travel|0|
高速道路|こうそくどうろ|Jalan bebas hambatan|3|travel|0|
橋|はし|Jembatan|5|travel|0|
交差点|こうさてん|Persimpangan|5|travel|0|
信号|しんごう|Lampu lalu lintas|4|travel|0|
横断歩道|おうだんほどう|Zebra cross|3|travel|0|
歩道|ほどう|Trotoar|3|travel|0|
トンネル|とんねる|Terowongan|4|travel|0|
入口|いりぐち|Pintu masuk|5|travel|0|
出口|でぐち|Pintu keluar|5|travel|0|
改札口|かいさつぐち|Gerbang tiket|3|travel|0|
ホーム|ほーむ|Peron|5|travel|0|
乗り場|のりば|Tempat naik kendaraan|4|travel|0|
券売機|けんばいき|Mesin tiket|4|travel|0|
窓口|まどぐち|Loket|3|travel|0|
門|もん|Gerbang|5|travel|0|
座席|ざせき|Tempat duduk|4|travel|0|
非常口|ひじょうぐち|Pintu darurat|4|travel|0|
目的地|もくてきち|Tempat tujuan|3|travel|0|
切符|きっぷ|Tiket|5|travel|0|
左|ひだり|Kiri|5|travel|0|
航空券|こうくうけん|Tiket pesawat|4|travel|0|
北|きた|Utara|5|travel|0|
料金|りょうきん|Tarif|4|travel|0|
時刻表|じこくひょう|Jadwal keberangkatan|3|travel|0|
予約|よやく|Reservasi|4|travel|0|
パスポート|ぱすぽーと|Paspor|3|travel|0|
ビザ|びざ|Visa|4|travel|0|
荷物|にもつ|Barang bawaan|5|travel|0|
スーツケース|すーつけーす|Koper|4|travel|0|
出発|しゅっぱつ|Keberangkatan|4|travel|0|
到着|とうちゃく|Kedatangan|4|travel|0|
乗り換え|のりかえ|Pergantian kendaraan|3|travel|0|
住所|じゅうしょ|Alamat rumah|4|travel|0|
空|そら|Langit|5|nature|0|
雲|くも|Awan|4|nature|0|
太陽|たいよう|Matahari|3|nature|0|
月|つき|Bulan di langit|5|nature|0|
星|ほし|Bintang|4|nature|0|
虹|にじ|Pelangi|4|nature|0|
山|やま|Gunung|5|nature|0|
富士山|ふじさん|Gunung Fuji|4|nature|0|
丘|おか|Bukit|3|nature|0|
森|もり|Hutan|4|nature|0|
林|はやし|Hutan kecil|4|nature|0|
木|き|Pohon|5|nature|0|
枝|えだ|Ranting|4|nature|0|
葉|は|Daun|4|nature|0|
花|はな|Bunga|5|nature|0|
桜|さくら|Bunga sakura|5|nature|0|
草|くさ|Rumput|4|nature|0|
竹|たけ|Bambu|4|nature|0|
松|まつ|Pohon pinus|4|nature|0|
石|いし|Batu|4|nature|0|
岩|いわ|Batu besar|3|nature|0|
砂|すな|Pasir|4|nature|0|
土|つち|Tanah|5|nature|0|
川|かわ|Sungai|5|nature|0|
湖|みずうみ|Danau|4|nature|0|
池|いけ|Kolam|5|nature|0|
滝|たき|Air terjun|4|nature|0|
海|うみ|Laut|5|nature|0|
波|なみ|Ombak|3|nature|0|
島|しま|Pulau|4|nature|0|
海岸|かいがん|Pantai|4|nature|0|
砂浜|すなはま|Pantai berpasir|4|nature|0|
田んぼ|たんぼ|Sawah|4|nature|0|
畑|はたけ|Ladang|3|nature|0|
村|むら|Desa|5|nature|0|
町|まち|Kota kecil|5|nature|0|
都市|とし|Kota besar|3|nature|0|
雪|ゆき|Salju|5|nature|0|
氷|こおり|Es|3|nature|0|
霧|きり|Kabut|4|nature|0|
火|ひ|Api|5|nature|0|
煙|けむり|Asap|4|nature|0|
光|ひかり|Cahaya|4|nature|0|
影|かげ|Bayangan|3|nature|0|
天気|てんき|Cuaca|5|nature|0|
天気予報|てんきよほう|Prakiraan cuaca|4|nature|0|
気温|きおん|Suhu udara|3|nature|0|
季節|きせつ|Musim|4|nature|0|
春|はる|Musim semi|5|nature|0|
夏|なつ|Musim panas|5|nature|0|
秋|あき|Musim gugur|5|nature|0|
冬|ふゆ|Musim dingin|5|nature|0|
梅雨|つゆ|Musim hujan Jepang|3|nature|0|
雨|あめ|Hujan|5|nature|0|
大雨|おおあめ|Hujan deras|3|nature|0|
風|かぜ|Angin|5|nature|0|
台風|たいふう|Topan|4|nature|0|
雷|かみなり|Petir|4|nature|0|
嵐|あらし|Badai|4|nature|0|
地震|じしん|Gempa bumi|4|nature|0|
地球|ちきゅう|Bumi|3|nature|0|
自然|しぜん|Alam|4|nature|0|
環境|かんきょう|Lingkungan|3|nature|0|
空気|くうき|Udara|4|nature|0|
動物|どうぶつ|Hewan|5|animals|0|
犬|いぬ|Anjing|5|animals|0|
子犬|こいぬ|Anak anjing|4|animals|0|
猫|ねこ|Kucing|5|animals|0|
子猫|こねこ|Anak kucing|4|animals|0|
うさぎ|うさぎ|Kelinci|4|animals|0|
ねずみ|ねずみ|Tikus|4|animals|0|
ハムスター|はむすたー|Hamster|4|animals|0|
馬|うま|Kuda|3|animals|0|
牛|うし|Sapi|4|animals|0|
豚|ぶた|Babi|3|animals|0|
羊|ひつじ|Domba|4|animals|0|
やぎ|やぎ|Kambing|4|animals|0|
猿|さる|Monyet|3|animals|0|
象|ぞう|Gajah|4|animals|0|
虎|とら|Harimau|3|animals|0|
ライオン|らいおん|Singa|3|animals|0|
熊|くま|Beruang|4|animals|0|
パンダ|ぱんだ|Panda|3|animals|0|
鹿|しか|Rusa|4|animals|0|
きつね|きつね|Rubah|4|animals|0|
狼|おおかみ|Serigala|4|animals|0|
りす|りす|Tupai|4|animals|0|
きりん|きりん|Jerapah|4|animals|0|
しまうま|しまうま|Zebra|4|animals|0|
カンガルー|かんがるー|Kanguru|4|animals|0|
コアラ|こあら|Koala|4|animals|0|
らくだ|らくだ|Unta|4|animals|0|
鳥|とり|Burung|5|animals|0|
鶏|にわとり|Ayam|3|animals|0|
ひよこ|ひよこ|Anak ayam|4|animals|0|
あひる|あひる|Bebek|4|animals|0|
鳩|はと|Merpati|4|animals|0|
すずめ|すずめ|Burung gereja|4|animals|0|
からす|からす|Gagak|3|animals|0|
ふくろう|ふくろう|Burung hantu|4|animals|0|
ペンギン|ぺんぎん|Penguin|4|animals|0|
鯨|くじら|Paus|4|animals|0|
イルカ|いるか|Lumba-lumba|4|animals|0|
サメ|さめ|Hiu|4|animals|0|
金魚|きんぎょ|Ikan mas koki|4|animals|0|
亀|かめ|Kura-kura|4|animals|0|
蛇|へび|Ular|4|animals|0|
わに|わに|Buaya|4|animals|0|
とかげ|とかげ|Kadal|4|animals|0|
かえる|かえる|Katak|4|animals|0|
虫|むし|Serangga|4|animals|0|
蝶|ちょう|Kupu-kupu|4|animals|0|
蜂|はち|Lebah|4|animals|0|
蚊|か|Nyamuk|3|animals|0|
あり|あり|Semut|4|animals|0|
とんぼ|とんぼ|Capung|4|animals|0|
くも|くも|Laba-laba|4|animals|0|
せみ|せみ|Tonggeret|4|animals|0|
かたつむり|かたつむり|Siput|4|animals|0|
服|ふく|Pakaian|5|clothes|0|
洋服|ようふく|Pakaian gaya Barat|5|clothes|0|
着物|きもの|Kimono|4|clothes|0|
浴衣|ゆかた|Yukata|3|clothes|0|
制服|せいふく|Seragam|3|clothes|0|
上着|うわぎ|Jaket luar|5|clothes|0|
シャツ|しゃつ|Kemeja|5|clothes|0|
ワイシャツ|わいしゃつ|Kemeja formal|5|clothes|0|
ブラウス|ぶらうす|Blus|4|clothes|0|
セーター|せーたー|Sweter|5|clothes|0|
カーディガン|かーでぃがん|Kardigan|4|clothes|0|
ジャケット|じゃけっと|Jaket|3|clothes|0|
コート|こーと|Mantel|5|clothes|0|
パーカー|ぱーかー|Jaket bertudung|4|clothes|0|
スーツ|すーつ|Setelan jas|5|clothes|0|
ワンピース|わんぴーす|Gaun terusan|3|clothes|0|
ドレス|どれす|Gaun pesta|4|clothes|0|
スカート|すかーと|Rok|5|clothes|0|
ズボン|ずぼん|Celana panjang|5|clothes|0|
ジーンズ|じーんず|Celana jin|3|clothes|0|
半ズボン|はんずぼん|Celana pendek|4|clothes|0|
下着|したぎ|Pakaian dalam|4|clothes|0|
水着|みずぎ|Baju renang|4|clothes|0|
パジャマ|ぱじゃま|Piyama|4|clothes|0|
靴|くつ|Sepatu|5|clothes|0|
靴下|くつした|Kaus kaki|5|clothes|0|
スニーカー|すにーかー|Sepatu kets|4|clothes|0|
サンダル|さんだる|Sandal|4|clothes|0|
ブーツ|ぶーつ|Sepatu bot|4|clothes|0|
帽子|ぼうし|Topi|5|clothes|0|
手袋|てぶくろ|Sarung tangan|4|clothes|0|
マフラー|まふらー|Syal|3|clothes|0|
ベルト|べると|Ikat pinggang|4|clothes|0|
ネクタイ|ねくたい|Dasi|5|clothes|0|
眼鏡|めがね|Kacamata|5|clothes|0|
サングラス|さんぐらす|Kacamata hitam|3|clothes|0|
指輪|ゆびわ|Cincin|4|clothes|0|
ネックレス|ねっくれす|Kalung|5|clothes|0|
腕時計|うでどけい|Jam tangan|4|clothes|0|
財布|さいふ|Dompet|5|clothes|0|
リュック|りゅっく|Ransel|4|clothes|0|
ハンドバッグ|はんどばっぐ|Tas tangan|4|clothes|0|
傘|かさ|Payung|5|clothes|0|
レインコート|れいんこーと|Jas hujan|5|clothes|0|
ハンカチ|はんかち|Sapu tangan|5|clothes|0|
マスク|ますく|Masker|4|clothes|0|
香水|こうすい|Parfum|4|clothes|0|
口紅|くちべに|Lipstik|4|clothes|0|
くし|くし|Sisir|4|clothes|0|
読書|どくしょ|Membaca buku|3|fun|0|
旅行|りょこう|Bepergian|5|fun|0|
散歩|さんぽ|Berjalan santai|5|fun|0|
料理|りょうり|Kegiatan memasak|5|fun|0|
釣り|つり|Memancing|3|fun|0|
登山|とざん|Mendaki gunung|3|fun|0|
キャンプ|きゃんぷ|Berkemah|4|fun|0|
水泳|すいえい|Olahraga renang|4|fun|0|
サイクリング|さいくりんぐ|Bersepeda|4|fun|0|
ジョギング|じょぎんぐ|Joging|5|fun|0|
ダンス|だんす|Tarian|5|fun|0|
カラオケ|からおけ|Karaoke|5|fun|0|
園芸|えんげい|Berkebun|4|fun|0|
手芸|しゅげい|Kerajinan tangan|4|fun|0|
書道|しょどう|Kaligrafi Jepang|4|fun|0|
茶道|さどう|Upacara minum teh|4|fun|0|
ゲーム|げーむ|Bermain gim|5|fun|0|
将棋|しょうぎ|Bermain shogi|3|fun|0|
チェス|ちぇす|Bermain catur|4|fun|0|
野球|やきゅう|Bisbol|4|fun|0|
サッカー|さっかー|Sepak bola|5|fun|0|
テニス|てにす|Tenis|5|fun|0|
バスケットボール|ばすけっとぼーる|Bola basket|5|fun|0|
バレーボール|ばれーぼーる|Bola voli|4|fun|0|
卓球|たっきゅう|Tenis meja|4|fun|0|
バドミントン|ばどみんとん|Bulu tangkis|4|fun|0|
ゴルフ|ごるふ|Golf|3|fun|0|
柔道|じゅうどう|Judo|4|fun|0|
空手|からて|Karate|4|fun|0|
剣道|けんどう|Kendo|4|fun|0|
スキー|すきー|Ski|5|fun|0|
ヨガ|よが|Yoga|4|fun|0|
スポーツ|すぽーつ|Olahraga|5|fun|0|
試合|しあい|Pertandingan|4|fun|0|
映画|えいが|Film|5|fun|0|
アニメ|あにめ|Animasi Jepang|3|fun|0|
漫画|まんが|Komik Jepang|4|fun|0|
小説|しょうせつ|Novel|4|fun|0|
雑誌|ざっし|Majalah|5|fun|0|
新聞|しんぶん|Koran|5|fun|0|
物語|ものがたり|Cerita|4|fun|0|
絵|え|Gambar|5|fun|0|
写真|しゃしん|Foto|5|fun|0|
歌|うた|Lagu|5|fun|0|
楽器|がっき|Alat musik|3|fun|0|
ギター|ぎたー|Gitar|5|fun|0|
ピアノ|ぴあの|Piano|5|fun|0|
バイオリン|ばいおりん|Biola|3|fun|0|
ドラム|どらむ|Drum|4|fun|0|
コンサート|こんさーと|Konser|5|fun|0|
祭り|まつり|Festival|4|fun|0|
花火|はなび|Kembang api|3|fun|0|
月曜日|げつようび|Senin|5|time|0|
火曜日|かようび|Selasa|5|time|0|
水曜日|すいようび|Rabu|5|time|0|
木曜日|もくようび|Kamis|5|time|0|
金曜日|きんようび|Jumat|5|time|0|
土曜日|どようび|Sabtu|5|time|0|
日曜日|にちようび|Minggu|5|time|0|
今日|きょう|Hari ini|5|time|0|
明日|あした|Besok|5|time|0|
明後日|あさって|Lusa|5|time|0|
今朝|けさ|Pagi ini|5|time|0|
今晩|こんばん|Malam ini|5|time|0|
今夜|こんや|Nanti malam|4|time|0|
曜日|ようび|Hari dalam sepekan|5|time|0|
今週|こんしゅう|Minggu ini|5|time|0|
来週|らいしゅう|Minggu depan|5|time|0|
再来週|さらいしゅう|Dua minggu lagi|4|time|0|
週末|しゅうまつ|Akhir pekan|5|time|0|
今月|こんげつ|Bulan ini|5|time|0|
来月|らいげつ|Bulan depan|5|time|0|
今年|ことし|Tahun ini|5|time|0|
来年|らいねん|Tahun depan|5|time|0|
再来年|さらいねん|Dua tahun lagi|5|time|0|
昨日|きのう|Kemarin|5|time|0|
一昨日|おととい|Dua hari lalu|5|time|0|
昨夜|さくや|Tadi malam|5|time|0|
先週|せんしゅう|Minggu lalu|5|time|0|
先月|せんげつ|Bulan lalu|5|time|0|
去年|きょねん|Tahun lalu|5|time|0|
一昨年|おととし|Dua tahun lalu|5|time|0|
朝|あさ|Pagi hari|5|time|0|
昼|ひる|Siang hari|5|time|0|
夕方|ゆうがた|Sore hari|5|time|0|
夜|よる|Malam hari|5|time|0|
夜中|よなか|Tengah malam|5|time|0|
早朝|そうちょう|Dini hari|5|time|0|
午前中|ごぜんちゅう|Pagi menjelang siang|5|time|0|
午後|ごご|Setelah tengah hari|5|time|0|
正午|しょうご|Tengah hari|5|time|0|
平日|へいじつ|Hari kerja|5|time|0|
休日|きゅうじつ|Hari libur|5|time|0|
毎日|まいにち|Setiap hari|5|time|0|
毎朝|まいあさ|Setiap pagi|5|time|0|
毎晩|まいばん|Setiap malam|5|time|0|
毎週|まいしゅう|Setiap minggu|5|time|0|
毎月|まいつき|Setiap bulan|5|time|0|
一時間|いちじかん|Satu jam|5|time|0|
三十分|さんじゅっぷん|Tiga puluh menit|5|time|0|
一日中|いちにちじゅう|Sepanjang hari|5|time|0|
一月|いちがつ|Januari|5|time|0|
二月|にがつ|Februari|5|time|0|
三月|さんがつ|Maret|5|time|0|
四月|しがつ|April|5|time|0|
五月|ごがつ|Mei|5|time|0|
六月|ろくがつ|Juni|5|time|0|
七月|しちがつ|Juli|5|time|0|
八月|はちがつ|Agustus|5|time|0|
九月|くがつ|September|5|time|0|
十月|じゅうがつ|Oktober|5|time|0|
十一月|じゅういちがつ|November|5|time|0|
十二月|じゅうにがつ|Desember|5|time|0|
零|れい|Nol|5|number|0|
一|いち|Satu|5|number|0|
二|に|Dua|5|number|0|
三|さん|Tiga|5|number|0|
四|よん|Empat|5|number|0|
五|ご|Lima|5|number|0|
六|ろく|Enam|5|number|0|
七|なな|Tujuh|5|number|0|
八|はち|Delapan|5|number|0|
九|きゅう|Sembilan|5|number|0|
十|じゅう|Sepuluh|5|number|0|
十一|じゅういち|Sebelas|5|number|0|
十二|じゅうに|Dua belas|5|number|0|
二十|にじゅう|Dua puluh|5|number|0|
百|ひゃく|Seratus|5|number|0|
千|せん|Seribu|5|number|0|
一万|いちまん|Sepuluh ribu|5|number|0|
円|えん|Yen|5|number|0|
百万|ひゃくまん|Satu juta|5|number|0|
一億|いちおく|Seratus juta|5|number|0|
一つ|ひとつ|Satu buah|5|number|0|
二つ|ふたつ|Dua buah|5|number|0|
三つ|みっつ|Tiga buah|5|number|0|
四つ|よっつ|Empat buah|5|number|0|
五つ|いつつ|Lima buah|5|number|0|
六つ|むっつ|Enam buah|5|number|0|
七つ|ななつ|Tujuh buah|5|number|0|
八つ|やっつ|Delapan buah|5|number|0|
九つ|ここのつ|Sembilan buah|5|number|0|
一人|ひとり|Satu orang|5|number|0|
二人|ふたり|Dua orang|5|number|0|
三人|さんにん|Tiga orang|5|number|0|
四人|よにん|Empat orang|5|number|0|
五人|ごにん|Lima orang|5|number|0|
数|かず|Jumlah|5|number|0|
値段|ねだん|Harga|4|number|0|
金額|きんがく|Nominal uang|4|number|0|
年齢|ねんれい|Usia|4|number|0|
時間|じかん|Waktu|5|number|0|
日付|ひづけ|Tanggal|4|number|0|
食べる|たべる|Makan|5|verb|0|
飲む|のむ|Minum|5|verb|0|
見る|みる|Melihat|5|verb|0|
聞く|きく|Mendengarkan|5|verb|0|
読む|よむ|Membaca|5|verb|0|
書く|かく|Menulis|5|verb|0|
話す|はなす|Berbicara|5|verb|0|
言う|いう|Mengatakan|5|verb|0|
行く|いく|Pergi|5|verb|0|
来る|くる|Datang|5|verb|0|
帰る|かえる|Pulang|5|verb|0|
歩く|あるく|Berjalan|5|verb|0|
走る|はしる|Berlari|5|verb|0|
起きる|おきる|Bangun tidur|5|verb|0|
寝る|ねる|Tidur|5|verb|0|
洗う|あらう|Mencuci|5|verb|0|
着る|きる|Mengenakan pakaian|5|verb|0|
脱ぐ|ぬぐ|Melepas pakaian|5|verb|0|
入る|はいる|Masuk|5|verb|0|
出る|でる|Keluar|5|verb|0|
開ける|あける|Membuka|5|verb|0|
閉める|しめる|Menutup|5|verb|0|
買う|かう|Membeli|5|verb|0|
売る|うる|Menjual|5|verb|0|
払う|はらう|Membayar|4|verb|0|
待つ|まつ|Menunggu|5|verb|0|
会う|あう|Bertemu|5|verb|0|
働く|はたらく|Bekerja|5|verb|0|
休む|やすむ|Beristirahat|5|verb|0|
遊ぶ|あそぶ|Bermain|5|verb|0|
習う|ならう|Mempelajari|5|verb|0|
教える|おしえる|Mengajar|5|verb|0|
覚える|おぼえる|Menghafal|5|verb|0|
忘れる|わすれる|Lupa|5|verb|0|
分かる|わかる|Mengerti|5|verb|0|
借りる|かりる|Meminjam|5|verb|0|
貸す|かす|Meminjamkan|5|verb|0|
返す|かえす|Mengembalikan|5|verb|0|
持つ|もつ|Membawa atau memegang|5|verb|0|
置く|おく|Meletakkan|5|verb|0|
取る|とる|Mengambil|5|verb|0|
使う|つかう|Menggunakan|5|verb|0|
作る|つくる|Membuat|5|verb|0|
切る|きる|Memotong|5|verb|0|
送る|おくる|Mengirim|4|verb|0|
探す|さがす|Mencari|4|verb|0|
乗る|のる|Naik kendaraan|5|verb|0|
降りる|おりる|Turun dari kendaraan|5|verb|0|
立つ|たつ|Berdiri|5|verb|0|
座る|すわる|Duduk|5|verb|0|
大きい|おおきい|Besar|5|adj|0|
小さい|ちいさい|Kecil|5|adj|0|
新しい|あたらしい|Baru|5|adj|0|
古い|ふるい|Lama atau tua|5|adj|0|
高い|たかい|Mahal atau tinggi|5|adj|0|
安い|やすい|Murah|5|adj|0|
重い|おもい|Berat|5|adj|0|
軽い|かるい|Ringan|5|adj|0|
かわいい|かわいい|Lucu atau imut|5|adj|0|
丈夫|じょうぶ|Kuat atau awet|5|adj|0|
便利|べんり|Praktis|5|adj|0|
不便|ふべん|Tidak praktis|4|adj|0|
赤い|あかい|Merah|5|adj|0|
青い|あおい|Biru|5|adj|0|
白い|しろい|Putih|5|adj|0|
黒い|くろい|Hitam|5|adj|0|
黄色い|きいろい|Kuning|5|adj|0|
長い|ながい|Panjang|5|adj|0|
短い|みじかい|Pendek|5|adj|0|
広い|ひろい|Luas|5|adj|0|
狭い|せまい|Sempit|5|adj|0|
明るい|あかるい|Terang|5|adj|0|
暗い|くらい|Gelap|5|adj|0|
静か|しずか|Tenang|5|adj|0|
にぎやか|にぎやか|Ramai|5|adj|0|
危ない|あぶない|Berbahaya|5|adj|0|
おいしい|おいしい|Enak|5|adj|0|
甘い|あまい|Manis|5|adj|0|
辛い|からい|Pedas|5|adj|0|
苦い|にがい|Pahit|4|adj|0|
酸っぱい|すっぱい|Asam|3|adj|0|
しょっぱい|しょっぱい|Asin|4|adj|0|
熱い|あつい|Panas saat disentuh|5|adj|0|
冷たい|つめたい|Dingin saat disentuh|5|adj|0|
暑い|あつい|Panas (cuaca)|5|adj|0|
寒い|さむい|Dingin (cuaca)|5|adj|0|
涼しい|すずしい|Sejuk|5|adj|0|
暖かい|あたたかい|Hangat|5|adj|0|
忙しい|いそがしい|Sibuk|5|adj|0|
楽しい|たのしい|Menyenangkan|5|adj|0|
難しい|むずかしい|Sulit|5|adj|0|
易しい|やさしい|Mudah|5|adj|0|
面白い|おもしろい|Menarik|5|adj|0|
簡単|かんたん|Sederhana|4|adj|0|
複雑|ふくざつ|Rumit|4|adj|0|
おはようございます|おはようございます|Selamat pagi|5|phrase|0|
こんにちは|こんにちは|Selamat siang|5|phrase|0|
こんばんは|こんばんは|Selamat malam|5|phrase|0|
おやすみなさい|おやすみなさい|Selamat tidur|5|phrase|0|
さようなら|さようなら|Selamat tinggal|5|phrase|0|
また明日|またあした|Sampai besok|5|phrase|0|
じゃあね|じゃあね|Sampai nanti|5|phrase|0|
はじめまして|はじめまして|Salam kenal|5|phrase|0|
よろしくお願いします|よろしくおねがいします|Mohon kerja samanya|5|phrase|0|
どういたしまして|どういたしまして|Sama-sama|5|phrase|0|
ごめんなさい|ごめんなさい|Maafkan saya|5|phrase|0|
失礼します|しつれいします|Permisi (sopan)|5|phrase|0|
お疲れ様です|おつかれさまです|Terima kasih atas kerja kerasnya|5|phrase|0|
いただきます|いただきます|Ungkapan sebelum makan|5|phrase|0|
ごちそうさまでした|ごちそうさまでした|Terima kasih atas hidangannya|5|phrase|0|
行ってきます|いってきます|Saya berangkat|5|phrase|0|
行ってらっしゃい|いってらっしゃい|Hati-hati di jalan|5|phrase|0|
ただいま|ただいま|Saya pulang|5|phrase|0|
おかえりなさい|おかえりなさい|Selamat datang kembali|5|phrase|0|
いらっしゃいませ|いらっしゃいませ|Selamat datang di toko|5|phrase|0|
おめでとうございます|おめでとうございます|Selamat|5|phrase|0|
お元気ですか|おげんきですか|Apa kabar?|5|phrase|0|
元気です|げんきです|Saya baik-baik saja|5|phrase|0|
大丈夫です|だいじょうぶです|Tidak apa-apa|5|phrase|0|
分かりました|わかりました|Saya mengerti|5|phrase|0|
分かりません|わかりません|Saya tidak mengerti|5|phrase|0|
もう一度お願いします|もういちどおねがいします|Tolong sekali lagi|5|phrase|0|
ちょっと待ってください|ちょっとまってください|Tolong tunggu sebentar|5|phrase|0|
お願いします|おねがいします|Tolong (permintaan)|5|phrase|0|
そうです|そうです|Benar begitu|5|phrase|0|
いいですね|いいですね|Bagus, ya|5|phrase|0|
する|する|Melakukan|5|verb|0|
ある|ある|Ada (benda)|5|verb|0|
いる|いる|Ada (makhluk hidup)|5|verb|0|
できる|できる|Bisa melakukan|5|verb|0|
なる|なる|Menjadi|5|verb|0|
選ぶ|えらぶ|Memilih satu dari beberapa pilihan|4|verb|0|
比べる|くらべる|Membandingkan dua hal|4|verb|0|
決める|きめる|Memutuskan|4|verb|0|
考える|かんがえる|Memikirkan|4|verb|0|
思う|おもう|Berpikir atau berpendapat|4|verb|0|
知る|しる|Mengetahui|5|verb|0|
調べる|しらべる|Mencari informasi|4|verb|0|
勉強する|べんきょうする|Belajar|5|verb|0|
練習する|れんしゅうする|Berlatih|5|verb|0|
復習する|ふくしゅうする|Mengulang pelajaran|5|verb|0|
質問する|しつもんする|Mengajukan pertanyaan|5|verb|0|
答える|こたえる|Menjawab|5|verb|0|
説明する|せつめいする|Menjelaskan|5|verb|0|
見せる|みせる|Memperlihatkan|5|verb|0|
伝える|つたえる|Menyampaikan|4|verb|0|
呼ぶ|よぶ|Memanggil|5|verb|0|
頼む|たのむ|Meminta bantuan atau memesan|5|verb|0|
手伝う|てつだう|Membantu|4|verb|0|
あげる|あげる|Memberi|5|verb|0|
もらう|もらう|Menerima pemberian|4|verb|0|
くれる|くれる|Memberi kepada saya|4|verb|0|
渡す|わたす|Menyerahkan|5|verb|0|
受け取る|うけとる|Menerima barang|3|verb|0|
届ける|とどける|Mengantarkan|4|verb|0|
届く|とどく|Sampai (kiriman)|4|verb|0|
運ぶ|はこぶ|Mengangkut|4|verb|0|
片付ける|かたづける|Merapikan|4|verb|0|
掃除する|そうじする|Membersihkan|5|verb|0|
洗濯する|せんたくする|Mencuci pakaian|5|verb|0|
干す|ほす|Menjemur|3|verb|0|
拭く|ふく|Mengelap|3|verb|0|
捨てる|すてる|Membuang|4|verb|0|
拾う|ひろう|Memungut|4|verb|0|
入れる|いれる|Memasukkan|5|verb|0|
出す|だす|Mengeluarkan|5|verb|0|
開く|あく|Terbuka|5|verb|0|
閉まる|しまる|Tertutup|5|verb|0|
つける|つける|Menyalakan|5|verb|0|
消す|けす|Mematikan atau menghapus|5|verb|0|
動く|うごく|Bergerak|4|verb|0|
止まる|とまる|Berhenti|5|verb|0|
止める|とめる|Menghentikan|4|verb|0|
壊れる|こわれる|Menjadi rusak|4|verb|0|
直す|なおす|Memperbaiki|4|verb|0|
充電する|じゅうでんする|Mengisi daya|5|verb|0|
押す|おす|Menekan atau mendorong|5|verb|0|
引く|ひく|Menarik benda|5|verb|0|
電話する|でんわする|Menelepon|5|verb|0|
予約する|よやくする|Memesan sebelumnya|5|verb|0|
確認する|かくにんする|Memeriksa kembali|5|verb|0|
連絡する|れんらくする|Menghubungi|5|verb|0|
撮る|とる|Memotret|5|verb|0|
映る|うつる|Tampak di layar atau cermin|4|verb|0|
見える|みえる|Terlihat|4|verb|0|
聞こえる|きこえる|Terdengar|4|verb|0|
浴びる|あびる|Mandi dengan pancuran|5|verb|0|
磨く|みがく|Menggosok|5|verb|0|
履く|はく|Mengenakan sepatu atau celana|4|verb|0|
かぶる|かぶる|Mengenakan penutup kepala|5|verb|0|
着替える|きがえる|Berganti pakaian|3|verb|0|
掛ける|かける|Menggantung atau mengenakan kacamata|5|verb|0|
料理する|りょうりする|Memasak|5|verb|0|
焼く|やく|Memanggang|4|verb|0|
煮る|にる|Merebus dengan bumbu|3|verb|0|
混ぜる|まぜる|Mencampur|3|verb|0|
沸かす|わかす|Mendidihkan|4|verb|0|
冷やす|ひやす|Mendinginkan|3|verb|0|
温める|あたためる|Menghangatkan|3|verb|0|
並ぶ|ならぶ|Mengantre|5|verb|0|
並べる|ならべる|Menata berjajar|5|verb|0|
渡る|わたる|Menyeberang|5|verb|0|
曲がる|まがる|Berbelok|5|verb|0|
通る|とおる|Melewati|4|verb|0|
着く|つく|Tiba|5|verb|0|
戻る|もどる|Kembali ke tempat semula|4|verb|0|
乗り換える|のりかえる|Berganti kendaraan|4|verb|0|
遅れる|おくれる|Terlambat|4|verb|0|
急ぐ|いそぐ|Bergegas|4|verb|0|
登る|のぼる|Mendaki|4|verb|0|
泊まる|とまる|Menginap|4|verb|0|
泳ぐ|およぐ|Berenang|5|verb|0|
飛ぶ|とぶ|Terbang|5|verb|0|
歌う|うたう|Bernyanyi|5|verb|0|
踊る|おどる|Menari|4|verb|0|
笑う|わらう|Tertawa|4|verb|0|
泣く|なく|Menangis|4|verb|0|
怒る|おこる|Marah|4|verb|0|
喜ぶ|よろこぶ|Bergembira|4|verb|0|
困る|こまる|Mengalami kesulitan|5|verb|0|
疲れる|つかれる|Merasa lelah|5|verb|0|
始める|はじめる|Memulai|4|verb|0|
始まる|はじまる|Dimulai|5|verb|0|
終わる|おわる|Selesai|5|verb|0|
続ける|つづける|Melanjutkan|4|verb|0|
頑張る|がんばる|Berusaha sebaik mungkin|4|verb|0|
家賃|やちん|Sewa rumah|4||0|n4a
電気代|でんきだい|Tagihan listrik|4||0|n4a
水道代|すいどうだい|Tagihan air|4||0|n4a
ガス代|がすだい|Tagihan gas|4||0|n4a
代金|だいきん|Harga yang harus dibayar|4||0|n4a
送料|そうりょう|Ongkos kirim|4||0|n4a
会費|かいひ|Iuran anggota|4||0|n4a
入場料|にゅうじょうりょう|Biaya masuk|4||0|n4a
税金|ぜいきん|Pajak|4||0|n4a
手数料|てすうりょう|Biaya layanan|4||0|n4a
お釣り|おつり|Uang kembalian|4||0|n4a
レシート|れしーと|Struk belanja|4||0|n4a
領収書|りょうしゅうしょ|Kuitansi|4||0|n4a
割引券|わりびきけん|Kupon diskon|4||0|n4a
給料|きゅうりょう|Gaji|4||0|n4a
お小遣い|おこづかい|Uang saku|4||0|n4a
お土産|おみやげ|Oleh-oleh|4||0|n4a
お祝い|おいわい|Hadiah perayaan|4||0|n4a
招待状|しょうたいじょう|Undangan tertulis|4||0|n4a
返事|へんじ|Balasan|4||0|n4a
現金|げんきん|Uang tunai|4||0|n4a
小銭|こぜに|Uang receh|4||0|n4a
印鑑|いんかん|Stempel pribadi|4||0|n4a
身分証明書|みぶんしょうめいしょ|Kartu identitas|4||0|n4a
通帳|つうちょう|Buku tabungan|4||0|n4a
保険証|ほけんしょう|Kartu asuransi|4||0|n4a
申込書|もうしこみしょ|Formulir pendaftaran|4||0|n4a
書類|しょるい|Dokumen|4||0|n4a
伝票|でんぴょう|Slip transaksi|4||0|n4a
保証書|ほしょうしょ|Kartu garansi|4||0|n4a
売り場|うりば|Area penjualan|4||0|n4a
試着室|しちゃくしつ|Kamar pas|4||0|n4a
レジ|れじ|Kasir (tempat bayar)|4||0|n4a
案内所|あんないじょ|Pusat informasi|4||0|n4a
品物|しなもの|Barang dagangan|4||0|n4a
商品|しょうひん|Produk|4||0|n4a
贈り物|おくりもの|Bingkisan|4||0|n4a
日用品|にちようひん|Keperluan sehari-hari|4||0|n4a
食料品|しょくりょうひん|Bahan pangan|4||0|n4a
自動販売機|じどうはんばいき|Mesin penjual otomatis|4||0|n4a
会計|かいけい|Perhitungan tagihan|4||0|n4a
包装|ほうそう|Pembungkusan|4||0|n4a
配達|はいたつ|Pengantaran|4||0|n4a
返品|へんぴん|Pengembalian barang|4||0|n4a
交換|こうかん|Penukaran|4||0|n4a
修理|しゅうり|Perbaikan barang|4||0|n4a
注文|ちゅうもん|Pesanan|4||0|n4a
おかわり|おかわり|Tambahan satu porsi|4||0|n4a
割引|わりびき|Potongan harga|4||0|n4a
見積もり|みつもり|Perkiraan biaya|4||0|n4a
改札|かいさつ|Gerbang pemeriksaan tiket|4||0|n4b
待合室|まちあいしつ|Ruang tunggu|4||0|n4b
広場|ひろば|Alun-alun|4||0|n4b
東口|ひがしぐち|Pintu timur|4||0|n4b
西口|にしぐち|Pintu barat|4||0|n4b
南口|みなみぐち|Pintu selatan|4||0|n4b
北口|きたぐち|Pintu utara|4||0|n4b
終点|しゅうてん|Pemberhentian terakhir|4||0|n4b
一番線|いちばんせん|Jalur nomor satu|4||0|n4b
駅前|えきまえ|Depan stasiun|4||0|n4b
急行|きゅうこう|Kereta ekspres|4||0|n4b
特急|とっきゅう|Kereta ekspres terbatas|4||0|n4b
普通列車|ふつうれっしゃ|Kereta lokal|4||0|n4b
最終電車|さいしゅうでんしゃ|Kereta terakhir|4||0|n4b
始発|しはつ|Kereta pertama|4||0|n4b
観光バス|かんこうばす|Bus wisata|4||0|n4b
夜行バス|やこうばす|Bus malam|4||0|n4b
汽車|きしゃ|Kereta uap|4||0|n4b
快速|かいそく|Kereta cepat lokal|4||0|n4b
レンタカー|れんたかー|Mobil sewaan|4||0|n4b
運賃|うんちん|Tarif perjalanan|4||0|n4b
片道|かたみち|Sekali jalan|4||0|n4b
往復|おうふく|Pergi pulang|4||0|n4b
定期券|ていきけん|Tiket langganan|4||0|n4b
指定席|していせき|Kursi dengan reservasi|4||0|n4b
自由席|じゆうせき|Kursi bebas|4||0|n4b
窓側|まどがわ|Sisi jendela|4||0|n4b
通路|つうろ|Lorong untuk lewat|4||0|n4b
行き先|いきさき|Arah tujuan|4||0|n4b
道順|みちじゅん|Rute perjalanan|4||0|n4b
外国|がいこく|Negeri asing|4||0|n4b
海外|かいがい|Luar negeri|4||0|n4b
田舎|いなか|Pedesaan|4||0|n4b
都会|とかい|Kawasan perkotaan|4||0|n4b
海辺|うみべ|Tepi laut|4||0|n4b
島国|しまぐに|Negara kepulauan|4||0|n4b
観光地|かんこうち|Tempat wisata|4||0|n4b
お城|おしろ|Istana Jepang|4||0|n4b
庭園|ていえん|Taman lanskap|4||0|n4b
大使館|たいしかん|Kedutaan besar|4||0|n4b
交通事故|こうつうじこ|Kecelakaan lalu lintas|4||0|n4b
渋滞|じゅうたい|Kemacetan|4||0|n4b
工事|こうじ|Pekerjaan konstruksi|4||0|n4b
忘れ物|わすれもの|Barang yang tertinggal|4||0|n4b
落とし物|おとしもの|Barang yang tercecer|4||0|n4b
坂|さか|Jalan menanjak|4||0|n4b
踏切|ふみきり|Perlintasan kereta api|4||0|n4b
角|かど|Sudut jalan|4||0|n4b
反対側|はんたいがわ|Sisi seberang|4||0|n4b
近道|ちかみち|Jalan pintas|4||0|n4b
会議|かいぎ|Rapat|4||0|n4c
打ち合わせ|うちあわせ|Pertemuan koordinasi|4||0|n4c
研修|けんしゅう|Pelatihan kerja|4||0|n4c
説明会|せつめいかい|Sesi penjelasan|4||0|n4c
見学|けんがく|Kunjungan belajar|4||0|n4c
講座|こうざ|Kursus|4||0|n4c
研究会|けんきゅうかい|Kelompok kajian|4||0|n4c
運動|うんどう|Olahraga fisik|4||0|n4c
歓迎会|かんげいかい|Pesta penyambutan|4||0|n4c
送別会|そうべつかい|Pesta perpisahan|4||0|n4c
レポート|れぽーと|Laporan tertulis|4||0|n4c
作文用紙|さくぶんようし|Kertas karangan|4||0|n4c
課題|かだい|Tugas yang diberikan|4||0|n4c
履歴書|りれきしょ|Daftar riwayat hidup|4||0|n4c
願書|がんしょ|Formulir permohonan|4||0|n4c
欠席届|けっせきとどけ|Surat izin tidak hadir|4||0|n4c
答案|とうあん|Lembar jawaban|4||0|n4c
資料|しりょう|Bahan referensi|4||0|n4c
原稿|げんこう|Naskah|4||0|n4c
計画書|けいかくしょ|Dokumen rencana|4||0|n4c
予習|よしゅう|Persiapan sebelum pelajaran|4||0|n4c
復習|ふくしゅう|Pengulangan pelajaran|4||0|n4c
授業料|じゅぎょうりょう|Uang sekolah|4||0|n4c
留学|りゅうがく|Studi di luar negeri|4||0|n4c
入学|にゅうがく|Masuk sekolah|4||0|n4c
卒業|そつぎょう|Kelulusan sekolah|4||0|n4c
進学|しんがく|Melanjutkan pendidikan|4||0|n4c
就職|しゅうしょく|Mendapatkan pekerjaan|4||0|n4c
アルバイト|あるばいと|Pekerjaan paruh waktu|4||0|n4c
残業|ざんぎょう|Kerja lembur|4||0|n4c
面接|めんせつ|Wawancara seleksi|4||0|n4c
出張|しゅっちょう|Perjalanan dinas|4||0|n4c
締め切り|しめきり|Tenggat pengumpulan|4||0|n4c
入学試験|にゅうがくしけん|Ujian masuk sekolah|4||0|n4c
発表会|はっぴょうかい|Acara presentasi|4||0|n4c
文化祭|ぶんかさい|Festival budaya sekolah|4||0|n4c
休講|きゅうこう|Pembatalan kuliah|4||0|n4c
夏休み|なつやすみ|Liburan musim panas|4||0|n4c
冬休み|ふゆやすみ|Liburan musim dingin|4||0|n4c
遠征|えんせい|Lawatan tim|4||0|n4c
校長|こうちょう|Kepala sekolah|4||0|n4c
同僚|どうりょう|Rekan kerja|4||0|n4c
課長|かちょう|Kepala seksi|4||0|n4c
上司|じょうし|Atasan|4||0|n4c
部下|ぶか|Bawahan|4||0|n4c
社員|しゃいん|Pegawai perusahaan|4||0|n4c
新人|しんじん|Pegawai baru|4||0|n4c
担当者|たんとうしゃ|Penanggung jawab|4||0|n4c
講師|こうし|Pengajar kursus|4||0|n4c
助手|じょしゅ|Asisten|4||0|n4c
腹痛|ふくつう|Sakit perut|4||0|n4d
吐き気|はきけ|Rasa mual|4||0|n4d
寒気|さむけ|Rasa menggigil|4||0|n4d
めまい|めまい|Pusing berputar|4||0|n4d
痛み|いたみ|Rasa sakit|4||0|n4d
鼻水|はなみず|Ingus|4||0|n4d
くしゃみ|くしゃみ|Bersin|4||0|n4d
やけど|やけど|Luka bakar|4||0|n4d
傷|きず|Luka|4||0|n4d
心配|しんぱい|Kekhawatiran|4||0|n4d
休憩|きゅうけい|Jeda istirahat|4||0|n4d
睡眠|すいみん|Tidur (waktu istirahat)|4||0|n4d
栄養|えいよう|Gizi|4||0|n4d
検査|けんさ|Pemeriksaan|4||0|n4d
手術|しゅじゅつ|Operasi medis|4||0|n4d
入院|にゅういん|Rawat inap|4||0|n4d
注射|ちゅうしゃ|Suntikan|4||0|n4d
治療|ちりょう|Perawatan medis|4||0|n4d
体温計|たいおんけい|Termometer badan|4||0|n4d
包帯|ほうたい|Perban|4||0|n4d
退院|たいいん|Keluar dari rumah sakit|4||0|n4d
受付|うけつけ|Meja penerimaan|4||0|n4d
歯科|しか|Poli gigi|4||0|n4d
内科|ないか|Poli penyakit dalam|4||0|n4d
診察|しんさつ|Pemeriksaan oleh dokter|4||0|n4d
病室|びょうしつ|Kamar pasien|4||0|n4d
体調|たいちょう|Kondisi tubuh|4||0|n4d
体重|たいじゅう|Berat badan|4||0|n4d
身長|しんちょう|Tinggi badan|4||0|n4d
血圧|けつあつ|Tekanan darah|4||0|n4d
気持ち|きもち|Perasaan|4||0|n4d
思い出|おもいで|Kenangan|4||0|n4d
約束|やくそく|Janji|4||0|n4d
習慣|しゅうかん|Kebiasaan|4||0|n4d
友情|ゆうじょう|Persahabatan|4||0|n4d
自由|じゆう|Kebebasan|4||0|n4d
命|いのち|Nyawa|4||0|n4d
夢|ゆめ|Impian|4||0|n4d
笑顔|えがお|Wajah tersenyum|4||0|n4d
関係|かんけい|Hubungan|4||0|n4d
故郷|ふるさと|Kampung halaman|4||0|n4d
子供の頃|こどものころ|Masa kecil|4||0|n4d
お見舞い|おみまい|Kunjungan menjenguk|4||0|n4d
結婚式|けっこんしき|Upacara pernikahan|4||0|n4d
お葬式|おそうしき|Upacara pemakaman|4||0|n4d
再会|さいかい|Pertemuan kembali|4||0|n4d
別れ|わかれ|Perpisahan|4||0|n4d
お礼|おれい|Ucapan terima kasih|4||0|n4d
失敗|しっぱい|Kegagalan|4||0|n4d
成功|せいこう|Keberhasilan|4||0|n4d
謝る|あやまる|Meminta maaf|4||0|n4e
挨拶する|あいさつする|Memberi salam|4||0|n4e
相談する|そうだんする|Berkonsultasi|4||0|n4e
知らせる|しらせる|Memberi tahu|4||0|n4e
気をつける|きをつける|Berhati-hati|4||0|n4e
守る|まもる|Menjaga|4||0|n4e
助ける|たすける|Menolong|4||0|n4e
信じる|しんじる|Memercayai|4||0|n4e
準備する|じゅんびする|Mempersiapkan|4||0|n4e
間に合う|まにあう|Tiba tepat waktu|4||0|n4e
引っ越す|ひっこす|Pindah rumah|4||0|n4e
通う|かよう|Pergi secara rutin|4||0|n4e
訪ねる|たずねる|Berkunjung|4||0|n4e
迎える|むかえる|Menyambut|4||0|n4e
戻す|もどす|Mengembalikan ke tempat semula|4||0|n4e
取りに行く|とりにいく|Pergi mengambil|4||0|n4e
寄る|よる|Mampir|4||0|n4e
参加する|さんかする|Berpartisipasi|4||0|n4e
申し込む|もうしこむ|Mendaftar|4||0|n4e
招待する|しょうたいする|Mengundang|4||0|n4e
出かける|でかける|Bepergian keluar|4||0|n4e
帰国する|きこくする|Pulang ke negara asal|4||0|n4e
出発する|しゅっぱつする|Berangkat|4||0|n4e
結婚する|けっこんする|Menikah|4||0|n4e
辞める|やめる|Mengundurkan diri|4||0|n4e
退院する|たいいんする|Keluar dari perawatan inap|4||0|n4e
運転する|うんてんする|Mengemudi|4||0|n4e
集まる|あつまる|Berkumpul|4||0|n4e
移る|うつる|Berpindah|4||0|n4e
発表する|はっぴょうする|Mempresentasikan|4||0|n4e
数える|かぞえる|Menghitung jumlah|4||0|n4e
包む|つつむ|Membungkus|4||0|n4e
飾る|かざる|Menghias|4||0|n4e
運動する|うんどうする|Berolahraga|4||0|n4e
済む|すむ|Selesai atau beres|4||0|n4e
冷ます|さます|Mendinginkan makanan panas|4||0|n4e
沸く|わく|Mendidih|4||0|n4e
片付く|かたづく|Menjadi rapi|4||0|n4e
植える|うえる|Menanam|4||0|n4e
集める|あつめる|Mengumpulkan benda|4||0|n4e
間違える|まちがえる|Melakukan kekeliruan|4||0|n4e
迷う|まよう|Tersesat|4||0|n4e
寝坊する|ねぼうする|Bangun kesiangan|4||0|n4e
落とす|おとす|Menjatuhkan|4||0|n4e
転ぶ|ころぶ|Terjatuh|4||0|n4e
驚く|おどろく|Terkejut|4||0|n4e
心配する|しんぱいする|Merasa khawatir|4||0|n4e
思い出す|おもいだす|Mengingat kembali|4||0|n4e
遅刻する|ちこくする|Datang terlambat|4||0|n4e
けんかする|けんかする|Bertengkar|4||0|n4e
きれい|きれい|Bersih dan indah|4||0|n4f
汚い|きたない|Kotor|4||0|n4f
うるさい|うるさい|Berisik|4||0|n4f
寂しい|さびしい|Sepi dan terasa sunyi|4||0|n4f
蒸し暑い|むしあつい|Panas dan lembap|4||0|n4f
涼しさ|すずしさ|Kesejukan|4||0|n4f
快適|かいてき|Nyaman|4||0|n4f
安全|あんぜん|Aman|4||0|n4f
残念|ざんねん|Disayangkan|4||0|n4f
珍しい|めずらしい|Langka|4||0|n4f
親切|しんせつ|Baik hati|4||0|n4f
優しい|やさしい|Lembut hati|4||0|n4f
厳しい|きびしい|Tegas|4||0|n4f
まじめ|まじめ|Bersungguh-sungguh|4||0|n4f
丁寧|ていねい|Sopan dan teliti|4||0|n4f
正直|しょうじき|Jujur|4||0|n4f
元気|げんき|Sehat dan bersemangat|4||0|n4f
特別|とくべつ|Istimewa|4||0|n4f
若い|わかい|Muda|4||0|n4f
おとなしい|おとなしい|Pendiam|4||0|n4f
眠い|ねむい|Mengantuk|4||0|n4f
恥ずかしい|はずかしい|Malu|4||0|n4f
うれしい|うれしい|Gembira|4||0|n4f
悲しい|かなしい|Sedih|4||0|n4f
怖い|こわい|Takut|4||0|n4f
寂しがる|さびしがる|Menunjukkan rasa kesepian|4||0|n4f
暇|ひま|Senggang|4||0|n4f
幸せ|しあわせ|Bahagia|4||0|n4f
不安|ふあん|Cemas|4||0|n4f
楽しみ|たのしみ|Hal yang dinantikan|4||0|n4f
柔らかい|やわらかい|Lunak|4||0|n4f
硬い|かたい|Keras|4||0|n4f
厚い|あつい|Tebal|4||0|n4f
薄い|うすい|Tipis|4||0|n4f
細い|ほそい|Ramping|4||0|n4f
太い|ふとい|Tebal dan besar|4||0|n4f
丸い|まるい|Bulat|4||0|n4f
四角い|しかくい|Berbentuk kotak|4||0|n4f
美しい|うつくしい|Indah|4||0|n4f
変|へん|Aneh|4||0|n4f
大切|たいせつ|Berharga|4||0|n4f
大事|だいじ|Penting|4||0|n4f
正しい|ただしい|Benar|4||0|n4f
おかしい|おかしい|Janggal|4||0|n4f
つまらない|つまらない|Membosankan|4||0|n4f
すばらしい|すばらしい|Luar biasa bagus|4||0|n4f
ひどい|ひどい|Parah|4||0|n4f
すごい|すごい|Hebat|4||0|n4f
必要|ひつよう|Diperlukan|4||0|n4f
無理|むり|Di luar kemampuan|4||0|n4f
すぐ|すぐ|Segera|4||0|n4g
後で|あとで|Nanti|4||0|n4g
これから|これから|Mulai sekarang|4||0|n4g
今度|こんど|Kali ini, lain kali|4||0|n4g
必ず|かならず|Pasti|4||0|n4g
たぶん|たぶん|Mungkin|4||0|n4g
きっと|きっと|Pasti (dugaan kuat)|4||0|n4g
一緒に|いっしょに|Bersama-sama|4||0|n4g
一人で|ひとりで|Sendirian|4||0|n4g
先に|さきに|Lebih dahulu|4||0|n4g
よく|よく|Sering|4||0|n4g
時々|ときどき|Kadang-kadang|4||0|n4g
いつも|いつも|Selalu|4||0|n4g
たまに|たまに|Sesekali|4||0|n4g
大抵|たいてい|Biasanya|4||0|n4g
毎年|まいとし|Setiap tahun|4||0|n4g
最近|さいきん|Akhir-akhir ini|4||0|n4g
ゆっくり|ゆっくり|Pelan-pelan|4||0|n4g
のんびり|のんびり|Dengan santai|4||0|n4g
できるだけ|できるだけ|Sebisa mungkin|4||0|n4g
たくさん|たくさん|Banyak sekali|4||0|n4g
少し|すこし|Sedikit|4||0|n4g
全部|ぜんぶ|Semuanya|4||0|n4g
少々|しょうしょう|Sedikit (sopan)|4||0|n4g
ほとんど|ほとんど|Hampir semuanya|4||0|n4g
ちょうど|ちょうど|Tepat pas|4||0|n4g
もっと|もっと|Lebih banyak|4||0|n4g
ずっと|ずっと|Jauh lebih|4||0|n4g
もう|もう|Sudah|4||0|n4g
まだ|まだ|Masih|4||0|n4g
それから|それから|Setelah itu|4||0|n4g
やっと|やっと|Akhirnya (setelah usaha)|4||0|n4g
偶然|ぐうぜん|Kebetulan|4||0|n4g
さっき|さっき|Tadi|4||0|n4g
この間|このあいだ|Beberapa waktu lalu|4||0|n4g
途中で|とちゅうで|Di tengah jalan|4||0|n4g
急に|きゅうに|Tiba-tiba|4||0|n4g
結局|けっきょく|Pada akhirnya|4||0|n4g
先日|せんじつ|Tempo hari|4||0|n4g
そのまま|そのまま|Langsung tanpa mengubah keadaan|4||0|n4g
はっきり|はっきり|Dengan jelas|4||0|n4g
大きな声で|おおきなこえで|Dengan suara keras|4||0|n4g
小さな声で|ちいさなこえで|Dengan suara pelan|4||0|n4g
静かに|しずかに|Dengan tenang|4||0|n4g
自由に|じゆうに|Dengan bebas|4||0|n4g
順番に|じゅんばんに|Secara bergiliran|4||0|n4g
もう一度|もういちど|Sekali lagi|4||0|n4g
なるべく|なるべく|Sedapat mungkin|4||0|n4g
しっかり|しっかり|Dengan sungguh-sungguh|4||0|n4g
ちゃんと|ちゃんと|Dengan benar|4||0|n4g
条件|じょうけん|Persyaratan|3||0|n3a
契約|けいやく|Kontrak|3||0|n3a
期限|きげん|Batas waktu|3||0|n3a
日程|にってい|Jadwal kegiatan|3||0|n3a
内容|ないよう|Isi|3||0|n3a
詳細|しょうさい|Rincian|3||0|n3a
手続き|てつづき|Prosedur|3||0|n3a
方法|ほうほう|Metode|3||0|n3a
変更|へんこう|Perubahan rencana|3||0|n3a
結果|けっか|Hasil|3||0|n3a
目的|もくてき|Tujuan kegiatan|3||0|n3a
理由|りゆう|Alasan|3||0|n3a
事情|じじょう|Latar keadaan|3||0|n3a
状況|じょうきょう|Situasi|3||0|n3a
方針|ほうしん|Arah kebijakan|3||0|n3a
制度|せいど|Sistem kelembagaan|3||0|n3a
計画|けいかく|Rencana terperinci|3||0|n3a
役割|やくわり|Peran|3||0|n3a
責任|せきにん|Tanggung jawab|3||0|n3a
業務|ぎょうむ|Tugas pekerjaan|3||0|n3a
協力|きょうりょく|Kerja sama|3||0|n3a
援助|えんじょ|Bantuan|3||0|n3a
指示|しじ|Instruksi|3||0|n3a
意見|いけん|Pendapat|3||0|n3a
提案|ていあん|Usulan|3||0|n3a
説明|せつめい|Penjelasan|3||0|n3a
報告|ほうこく|Laporan|3||0|n3a
結論|けつろん|Kesimpulan|3||0|n3a
証明|しょうめい|Pembuktian|3||0|n3a
改善|かいぜん|Perbaikan mutu|3||0|n3a
努力|どりょく|Usaha keras|3||0|n3a
能力|のうりょく|Kemampuan|3||0|n3a
資格|しかく|Kualifikasi|3||0|n3a
知識|ちしき|Pengetahuan|3||0|n3a
技術|ぎじゅつ|Teknologi atau keterampilan|3||0|n3a
判断|はんだん|Pertimbangan keputusan|3||0|n3a
自信|じしん|Kepercayaan diri|3||0|n3a
勇気|ゆうき|Keberanian|3||0|n3a
理解|りかい|Pemahaman|3||0|n3a
準備|じゅんび|Persiapan|3||0|n3a
転職|てんしょく|Pindah pekerjaan|3||0|n3a
失業|しつぎょう|Kehilangan pekerjaan|3||0|n3a
採用|さいよう|Penerimaan pegawai|3||0|n3a
雇用|こよう|Perekrutan tenaga kerja|3||0|n3a
職場|しょくば|Tempat kerja|3||0|n3a
職業|しょくぎょう|Profesi|3||0|n3a
勤務|きんむ|Dinas kerja|3||0|n3a
退職|たいしょく|Berhenti bekerja|3||0|n3a
人間関係|にんげんかんけい|Hubungan antarorang|3||0|n3a
経営|けいえい|Pengelolaan usaha|3||0|n3a
社会|しゃかい|Masyarakat|3||0|n3b
文化|ぶんか|Kebudayaan|3||0|n3b
伝統|でんとう|Tradisi|3||0|n3b
芸術|げいじゅつ|Seni|3||0|n3b
政治|せいじ|Politik|3||0|n3b
経済|けいざい|Perekonomian|3||0|n3b
教育|きょういく|Pendidikan|3||0|n3b
国際交流|こくさいこうりゅう|Pertukaran internasional|3||0|n3b
産業|さんぎょう|Industri|3||0|n3b
農業|のうぎょう|Pertanian|3||0|n3b
法律|ほうりつ|Hukum|3||0|n3b
政府|せいふ|Pemerintah|3||0|n3b
選挙|せんきょ|Pemilihan umum|3||0|n3b
国会|こっかい|Parlemen nasional|3||0|n3b
地方|ちほう|Daerah|3||0|n3b
首都|しゅと|Ibu kota|3||0|n3b
住民|じゅうみん|Penduduk setempat|3||0|n3b
人口|じんこう|Jumlah penduduk|3||0|n3b
世代|せだい|Generasi|3||0|n3b
地域|ちいき|Wilayah|3||0|n3b
国籍|こくせき|Kewarganegaraan|3||0|n3b
人種|じんしゅ|Ras manusia|3||0|n3b
宗教|しゅうきょう|Agama|3||0|n3b
平和|へいわ|Perdamaian|3||0|n3b
戦争|せんそう|Perang|3||0|n3b
差別|さべつ|Diskriminasi|3||0|n3b
平等|びょうどう|Kesetaraan|3||0|n3b
権利|けんり|Hak|3||0|n3b
義務|ぎむ|Kewajiban|3||0|n3b
規則|きそく|Peraturan|3||0|n3b
事件|じけん|Peristiwa kriminal|3||0|n3b
事故|じこ|Kecelakaan|3||0|n3b
犯罪|はんざい|Kejahatan|3||0|n3b
犯人|はんにん|Pelaku kejahatan|3||0|n3b
被害|ひがい|Kerugian akibat insiden|3||0|n3b
被害者|ひがいしゃ|Korban|3||0|n3b
裁判|さいばん|Persidangan|3||0|n3b
警察|けいさつ|Kepolisian|3||0|n3b
消防|しょうぼう|Pemadaman kebakaran|3||0|n3b
救助|きゅうじょ|Penyelamatan|3||0|n3b
国民|こくみん|Rakyat suatu negara|3||0|n3b
市民|しみん|Warga kota|3||0|n3b
団体|だんたい|Perkumpulan|3||0|n3b
組織|そしき|Organisasi|3||0|n3b
活動|かつどう|Aktivitas|3||0|n3b
ボランティア|ぼらんてぃあ|Sukarelawan|3||0|n3b
寄付|きふ|Sumbangan|3||0|n3b
支援|しえん|Dukungan|3||0|n3b
福祉|ふくし|Kesejahteraan sosial|3||0|n3b
医療|いりょう|Layanan kesehatan|3||0|n3b
価格|かかく|Harga jual|3||0|n3c
費用|ひよう|Biaya|3||0|n3c
品質|ひんしつ|Kualitas produk|3||0|n3c
性能|せいのう|Kinerja perangkat|3||0|n3c
機能|きのう|Fungsi|3||0|n3c
種類|しゅるい|Jenis|3||0|n3c
特徴|とくちょう|Ciri khas|3||0|n3c
大きさ|おおきさ|Ukuran|3||0|n3c
重さ|おもさ|Bobot|3||0|n3c
長さ|ながさ|Panjang sebagai ukuran|3||0|n3c
原因|げんいん|Penyebab|3||0|n3c
影響|えいきょう|Pengaruh|3||0|n3c
効果|こうか|Efek|3||0|n3c
価値|かち|Nilai guna|3||0|n3c
可能性|かのうせい|Kemungkinan|3||0|n3c
危険性|きけんせい|Potensi bahaya|3||0|n3c
違い|ちがい|Perbedaan|3||0|n3c
共通点|きょうつうてん|Persamaan|3||0|n3c
欠点|けってん|Kekurangan|3||0|n3c
利点|りてん|Keunggulan|3||0|n3c
平均|へいきん|Rata-rata|3||0|n3c
合計|ごうけい|Jumlah total|3||0|n3c
割合|わりあい|Proporsi|3||0|n3c
差|さ|Selisih|3||0|n3c
面積|めんせき|Luas permukaan|3||0|n3c
距離|きょり|Jarak|3||0|n3c
利益|りえき|Keuntungan|3||0|n3c
損失|そんしつ|Kerugian finansial|3||0|n3c
予算|よさん|Anggaran|3||0|n3c
収入|しゅうにゅう|Pendapatan|3||0|n3c
支出|ししゅつ|Pengeluaran|3||0|n3c
貯金|ちょきん|Tabungan|3||0|n3c
借金|しゃっきん|Utang|3||0|n3c
売り上げ|うりあげ|Omzet|3||0|n3c
消費|しょうひ|Konsumsi|3||0|n3c
需要|じゅよう|Permintaan pasar|3||0|n3c
供給|きょうきゅう|Pasokan|3||0|n3c
生産|せいさん|Produksi|3||0|n3c
輸出|ゆしゅつ|Ekspor|3||0|n3c
輸入|ゆにゅう|Impor|3||0|n3c
選択|せんたく|Pilihan|3||0|n3c
比較|ひかく|Perbandingan|3||0|n3c
基準|きじゅん|Tolok ukur|3||0|n3c
対象|たいしょう|Sasaran|3||0|n3c
範囲|はんい|Cakupan|3||0|n3c
程度|ていど|Tingkat|3||0|n3c
限界|げんかい|Batas kemampuan|3||0|n3c
満足|まんぞく|Kepuasan|3||0|n3c
不足|ふそく|Kekurangan jumlah|3||0|n3c
無駄|むだ|Pemborosan|3||0|n3c
気候|きこう|Iklim|3||0|n3d
気圧|きあつ|Tekanan udara|3||0|n3d
湿度|しつど|Kelembapan|3||0|n3d
温度|おんど|Suhu|3||0|n3d
大気|たいき|Atmosfer|3||0|n3d
海洋|かいよう|Samudra|3||0|n3d
森林|しんりん|Kawasan hutan|3||0|n3d
砂漠|さばく|Gurun|3||0|n3d
火山|かざん|Gunung berapi|3||0|n3d
宇宙|うちゅう|Antariksa|3||0|n3d
災害|さいがい|Bencana|3||0|n3d
洪水|こうずい|Banjir|3||0|n3d
津波|つなみ|Tsunami|3||0|n3d
大雪|おおゆき|Salju lebat|3||0|n3d
強風|きょうふう|Angin kencang|3||0|n3d
停電|ていでん|Pemadaman listrik|3||0|n3d
火事|かじ|Kebakaran|3||0|n3d
非常事態|ひじょうじたい|Keadaan darurat|3||0|n3d
断水|だんすい|Terputusnya pasokan air|3||0|n3d
余震|よしん|Gempa susulan|3||0|n3d
資源|しげん|Sumber daya|3||0|n3d
石油|せきゆ|Minyak bumi|3||0|n3d
石炭|せきたん|Batu bara|3||0|n3d
天然ガス|てんねんがす|Gas alam|3||0|n3d
電力|でんりょく|Daya listrik|3||0|n3d
水質|すいしつ|Kualitas air|3||0|n3d
土壌|どじょう|Tanah sebagai media tumbuh|3||0|n3d
生物|せいぶつ|Makhluk hidup|3||0|n3d
植物|しょくぶつ|Tumbuhan|3||0|n3d
野生動物|やせいどうぶつ|Hewan liar|3||0|n3d
汚染|おせん|Pencemaran|3||0|n3d
公害|こうがい|Polusi yang merugikan masyarakat|3||0|n3d
温暖化|おんだんか|Pemanasan iklim|3||0|n3d
保護|ほご|Perlindungan|3||0|n3d
節約|せつやく|Penghematan|3||0|n3d
再利用|さいりよう|Pemakaian kembali|3||0|n3d
リサイクル|りさいくる|Daur ulang|3||0|n3d
対策|たいさく|Langkah penanggulangan|3||0|n3d
防災|ぼうさい|Mitigasi bencana|3||0|n3d
避難|ひなん|Evakuasi|3||0|n3d
景色|けしき|Pemandangan|3||0|n3d
風景|ふうけい|Panorama|3||0|n3d
周囲|しゅうい|Keadaan sekitar|3||0|n3d
様子|ようす|Keadaan yang terlihat|3||0|n3d
方向|ほうこう|Arah|3||0|n3d
位置|いち|Posisi|3||0|n3d
気分|きぶん|Suasana hati|3||0|n3d
雰囲気|ふんいき|Suasana tempat|3||0|n3d
予報|よほう|Prakiraan|3||0|n3d
季節の変わり目|きせつのかわりめ|Pergantian musim|3||0|n3d
立てる|たてる|Menyusun|3||0|n3e
見直す|みなおす|Meninjau ulang|3||0|n3e
進める|すすめる|Memajukan|3||0|n3e
変える|かえる|Mengubah|3||0|n3e
実行する|じっこうする|Melaksanakan|3||0|n3e
延期する|えんきする|Menunda|3||0|n3e
中止する|ちゅうしする|Menghentikan kegiatan|3||0|n3e
修正する|しゅうせいする|Merevisi|3||0|n3e
完成させる|かんせいさせる|Menuntaskan|3||0|n3e
提案する|ていあんする|Mengusulkan|3||0|n3e
まとめる|まとめる|Merangkum|3||0|n3e
分ける|わける|Membagi|3||0|n3e
配る|くばる|Membagikan|3||0|n3e
残す|のこす|Menyisakan|3||0|n3e
整理する|せいりする|Menata|3||0|n3e
提出する|ていしゅつする|Menyerahkan dokumen|3||0|n3e
印刷する|いんさつする|Mencetak|3||0|n3e
追加する|ついかする|Menambahkan|3||0|n3e
保管する|ほかんする|Menyimpan dengan aman|3||0|n3e
作成する|さくせいする|Membuat dokumen|3||0|n3e
認める|みとめる|Mengakui|3||0|n3e
受け入れる|うけいれる|Menerima dengan terbuka|3||0|n3e
理解する|りかいする|Memahami|3||0|n3e
尊重する|そんちょうする|Menghormati|3||0|n3e
否定する|ひていする|Menyangkal|3||0|n3e
予想する|よそうする|Memperkirakan|3||0|n3e
批判する|ひはんする|Mengkritik|3||0|n3e
聞き取る|ききとる|Menangkap ucapan|3||0|n3e
取り入れる|とりいれる|Mengadopsi|3||0|n3e
疑う|うたがう|Meragukan|3||0|n3e
断る|ことわる|Menolak|3||0|n3e
許す|ゆるす|Memaafkan|3||0|n3e
認め合う|みとめあう|Saling mengakui|3||0|n3e
譲る|ゆずる|Mengalah atau memberi jalan|3||0|n3e
話し合う|はなしあう|Berdiskusi|3||0|n3e
伝わる|つたわる|Tersampaikan|3||0|n3e
付き合う|つきあう|Bergaul|3||0|n3e
支える|ささえる|Menopang|3||0|n3e
励ます|はげます|Menyemangati|3||0|n3e
助け合う|たすけあう|Saling menolong|3||0|n3e
増える|ふえる|Bertambah|3||0|n3e
減る|へる|Berkurang|3||0|n3e
変わる|かわる|Berubah|3||0|n3e
広がる|ひろがる|Meluas|3||0|n3e
深まる|ふかまる|Menjadi makin dalam|3||0|n3e
伸びる|のびる|Memanjang|3||0|n3e
上がる|あがる|Naik|3||0|n3e
下がる|さがる|Turun|3||0|n3e
進む|すすむ|Maju|3||0|n3e
続く|つづく|Berlanjut|3||0|n3e
効果的|こうかてき|Efektif|3||0|n3f
具体的|ぐたいてき|Konkret|3||0|n3f
現実的|げんじつてき|Realistis|3||0|n3f
適切|てきせつ|Tepat sesuai keadaan|3||0|n3f
確実|かくじつ|Pasti berhasil|3||0|n3f
可能|かのう|Memungkinkan|3||0|n3f
合理的|ごうりてき|Rasional|3||0|n3f
新た|あらた|Baru (tahap berikutnya)|3||0|n3f
独特|どくとく|Khas dan unik|3||0|n3f
公平|こうへい|Adil|3||0|n3f
明確|めいかく|Jelas dan tegas|3||0|n3f
正確|せいかく|Akurat|3||0|n3f
曖昧|あいまい|Samar|3||0|n3f
不十分|ふじゅうぶん|Kurang memadai|3||0|n3f
十分|じゅうぶん|Memadai|3||0|n3f
単純|たんじゅん|Sederhana dan tidak rumit|3||0|n3f
詳しい|くわしい|Terperinci|3||0|n3f
不自然|ふしぜん|Tidak alami|3||0|n3f
抽象的|ちゅうしょうてき|Abstrak|3||0|n3f
不思議|ふしぎ|Mengherankan|3||0|n3f
積極的|せっきょくてき|Proaktif|3||0|n3f
消極的|しょうきょくてき|Pasif|3||0|n3f
冷静|れいせい|Tenang dalam bersikap|3||0|n3f
慎重|しんちょう|Berhati-hati dalam bertindak|3||0|n3f
熱心|ねっしん|Tekun|3||0|n3f
素直|すなお|Terbuka pada nasihat|3||0|n3f
真剣|しんけん|Serius|3||0|n3f
率直|そっちょく|Terus terang|3||0|n3f
穏やか|おだやか|Kalem|3||0|n3f
乱暴|らんぼう|Kasar|3||0|n3f
悔しい|くやしい|Kesal karena gagal|3||0|n3f
懐かしい|なつかしい|Rindu masa lalu|3||0|n3f
うらやましい|うらやましい|Iri|3||0|n3f
恐ろしい|おそろしい|Ngeri|3||0|n3f
苦しい|くるしい|Tersiksa|3||0|n3f
つらい|つらい|Berat secara emosional|3||0|n3f
頼もしい|たのもしい|Dapat diandalkan|3||0|n3f
ありがたい|ありがたい|Bersyukur|3||0|n3f
面倒|めんどう|Merepotkan|3||0|n3f
情けない|なさけない|Kecewa pada diri sendiri|3||0|n3f
厄介|やっかい|Sulit ditangani|3||0|n3f
微妙|びみょう|Samar atau sangat tipis|3||0|n3f
貴重|きちょう|Sangat berharga|3||0|n3f
重要|じゅうよう|Penting sekali|3||0|n3f
困難|こんなん|Sukar|3||0|n3f
退屈|たいくつ|Membuat bosan|3||0|n3f
危険|きけん|Penuh bahaya|3||0|n3f
不可能|ふかのう|Mustahil|3||0|n3f
楽|らく|Tidak melelahkan|3||0|n3f
得意|とくい|Mahir|3||0|n3f
そのため|そのため|Oleh karena itu|3||0|n3g
そこで|そこで|Maka dari itu|3||0|n3g
しかし|しかし|Namun|3||0|n3g
ところが|ところが|Namun di luar dugaan|3||0|n3g
それでも|それでも|Meski demikian|3||0|n3g
それにしても|それにしても|Walaupun begitu|3||0|n3g
一方で|いっぽうで|Di sisi lain|3||0|n3g
その結果|そのけっか|Sebagai hasilnya|3||0|n3g
ただし|ただし|Dengan catatan|3||0|n3g
実は|じつは|Sebenarnya|3||0|n3g
一気に|いっきに|Sekaligus|3||0|n3g
徐々に|じょじょに|Berangsur-angsur|3||0|n3g
次第に|しだいに|Lambat laun|3||0|n3g
ますます|ますます|Semakin|3||0|n3g
だんだん|だんだん|Sedikit demi sedikit|3||0|n3g
かなり|かなり|Cukup banyak|3||0|n3g
大幅に|おおはばに|Secara signifikan|3||0|n3g
わずかに|わずかに|Hanya sedikit|3||0|n3g
確実に|かくじつに|Dengan pasti|3||0|n3g
急速に|きゅうそくに|Dengan cepat|3||0|n3g
念のため|ねんのため|Untuk berjaga-jaga|3||0|n3g
あらかじめ|あらかじめ|Terlebih dahulu|3||0|n3g
直接|ちょくせつ|Secara langsung|3||0|n3g
改めて|あらためて|Sekali lagi secara khusus|3||0|n3g
もう少し|もうすこし|Sedikit lagi|3||0|n3g
十分に|じゅうぶんに|Secara memadai|3||0|n3g
必ずしも|かならずしも|Belum tentu|3||0|n3g
できれば|できれば|Kalau bisa|3||0|n3g
特に|とくに|Terutama|3||0|n3g
それぞれ|それぞれ|Masing-masing|3||0|n3g
おそらく|おそらく|Kemungkinan besar|3||0|n3g
もしかすると|もしかすると|Bisa jadi|3||0|n3g
残念ながら|ざんねんながら|Sayangnya|3||0|n3g
むしろ|むしろ|Justru|3||0|n3g
実際に|じっさいに|Secara nyata|3||0|n3g
つまり|つまり|Dengan kata lain|3||0|n3g
どうやら|どうやら|Tampaknya|3||0|n3g
当然|とうぜん|Sudah sewajarnya|3||0|n3g
少なくとも|すくなくとも|Setidaknya|3||0|n3g
万一|まんいち|Jika sampai terjadi|3||0|n3g
ようやく|ようやく|Akhirnya setelah lama menunggu|3||0|n3g
まもなく|まもなく|Tak lama kemudian|3||0|n3g
予定通り|よていどおり|Sesuai jadwal|3||0|n3g
突然|とつぜん|Secara mendadak|3||0|n3g
その後|そのご|Sesudah itu|3||0|n3g
翌日|よくじつ|Keesokan hari|3||0|n3g
同時に|どうじに|Pada saat bersamaan|3||0|n3g
先ほど|さきほど|Baru saja (sopan)|3||0|n3g
再び|ふたたび|Kembali lagi|3||0|n3g
いよいよ|いよいよ|Akhirnya tiba saatnya|3||0|n3g
対応|たいおう|Penanganan, tanggapan|2||1|n2e
事前|じぜん|Sebelumnya, di muka|2||2|n2c
応じる|おうじる|Menanggapi, menyesuaikan|2||3|n2a
分析|ぶんせき|Analisis|2||1|n2b
購入|こうにゅう|Pembelian|2||1|n2d
見解|けんかい|Pandangan, pendapat|2||2|n2g
導入|どうにゅう|Penerapan, pengenalan|2||1|n2f
混乱|こんらん|Kekacauan, kebingungan|1||1|n1e
事態|じたい|Situasi, keadaan|1||2|n1f
本質|ほんしつ|Hakikat, inti|1||2|n1g
懸念|けねん|Kekhawatiran|1||1|n1d
連携|れんけい|Kerja sama, koordinasi|1||1|n1c
審査|しんさ|Penilaian, pemeriksaan|1||1|n1b
政策|せいさく|Kebijakan pemerintah|1||2|n1a
万|まん|Sepuluh ribu|5||2|
一日|いちにち|Satu hari|5||2|
二日|ふつか|Tanggal dua|5||2|
三日|みっか|Tanggal tiga|5||2|
四日|よっか|Tanggal empat|5||2|
五日|いつか|Tanggal lima|5||2|
六日|むいか|Tanggal enam|5||2|
七日|なのか|Tanggal tujuh|5||2|
八日|ようか|Tanggal delapan|5||2|
九日|ここのか|Tanggal sembilan|5||2|
十日|とおか|Tanggal sepuluh|5||2|
二十日|はつか|Tanggal dua puluh|5||2|
はい|はい|Ya|5||4|
うん|うん|Iya (akrab)|5||4|
ええ|ええ|Ya (percakapan)|5||4|
もしもし|もしもし|Halo|5||4|
ありがとう|ありがとう|Terima kasih, makasih|5||4|
どうも|どうも|Terima kasih, sungguh|5||5|
失礼|しつれい|Permisi, maaf|4||1|
おはよう|おはよう|Selamat pagi|5||4|
初めまして|はじめまして|Salam kenal|5||4|
おめでとう|おめでとう|Selamat|5||4|
これ|これ|Ini|5||6|
それ|それ|Itu di dekatmu|5||6|
あれ|あれ|Itu di sana|5||4|
どれ|どれ|Yang mana|5||6|
この|この|Ini (sebelum benda)|5||7|
その|その|Itu dekat lawan bicara (sebelum benda)|5||7|
あの|あの|Itu di sana (sebelum benda)|5||7|
どの|どの|Yang mana (sebelum benda)|5||7|
ここ|ここ|Sini|5||6|
そこ|そこ|Di situ|5||6|
あそこ|あそこ|Di sana|5||6|
どこ|どこ|Mana, di mana|5||6|
こっち|こっち|Sebelah sini|5||6|
そっち|そっち|Sebelah situ|5||6|
あっち|あっち|Sebelah sana|5||6|
どっち|どっち|Yang mana dari dua pilihan|5||6|
こちら|こちら|Ini, sini|5||6|
そちら|そちら|Situ, sana|5||6|
あちら|あちら|Sana, arah sana|5||6|
どちら|どちら|Yang mana (dari dua)|5||6|
こんな|こんな|Seperti ini, begini|5||7|
そんな|そんな|Seperti itu, begitu|4||8|
あんな|あんな|Seperti itu, seperti di sana|4||7|
どんな|どんな|Bagaimana, macam apa|5||8|
ああ|ああ|Ah, oh|5||5|
こう|こう|Jadi, begini|5||5|
そう|そう|Begitu, demikian|5||5|
こういう|こういう|Seperti ini|5||7|
どういう|どういう|Macam apa, bagaimana|5||7|
どれぐらい|どれぐらい|Kira-kira berapa|5||9|
なぜ|なぜ|Mengapa, kenapa|5||5|
どう|どう|Bagaimana|5||5|
どうして|どうして|Mengapa, kenapa|5||5|
いつ|いつ|Kapan|5||6|
いくら|いくら|Berapa|5||2|
いくつ|いくつ|Berapa|5||2|
どなた|どなた|Siapa|5||6|
何日|なんにち|Tanggal berapa, berapa hari|5||2|
何人|なんにん|Berapa orang|5||2|
何年|なんねん|Tahun berapa, berapa tahun|5||2|
何回|なんかい|Berapa kali|5||2|
何度|なんど|Berapa kali, berapa derajat|5||2|
赤|あか|Merah|5||2|
青|あお|Biru|5||2|
白|しろ|Putih|5||2|
黒|くろ|Hitam|5||2|
緑|みどり|Hijau|5||2|
茶色|ちゃいろ|Cokelat|5||8|
茶色い|ちゃいろい|Cokelat|5||10|
親|おや|Orang tua|4||2|
母親|ははおや|Ibu, emak|4||2|
父親|ちちおや|Bapa, bapak|4||2|
奥さん|おくさん|Istri|5||2|
お父さん|おとうさん|Ayah (sapaan)|5||2|
お母さん|おかあさん|Ibu (sapaan)|5||2|
お兄さん|おにいさん|Kakak laki-laki (sapaan)|5||2|
お姉さん|おねえさん|Kakak perempuan (sapaan)|5||2|
おじさん|おじさん|Paman, pria paruh baya|5||2|
おばさん|おばさん|Bibi, wanita paruh baya|5||2|
おじいさん|おじいさん|Kakek, engkong|5||2|
おばあさん|おばあさん|Nenek|5||2|
男|おとこ|Pria, laki-laki|5||2|
女|おんな|Perempuan, wanita|5||2|
お子さん|おこさん|Anak (hormat)|4||2|
大学院|だいがくいん|Sekolah pascasarjana|5||2|
日本|にほん|Jepang|5||2|
中国|ちゅうごく|Tiongkok, Cina|5||2|
東|ひがし|Timur|5||2|
前|まえ|Depan, sebelum|5||2|
横|よこ|Tepi, sebelah|5||2|
隣|となり|Sebelah, tetangga|5||2|
後|あと|Setelah, sesudah|5||2|
後ろ|うしろ|Belakang|5||2|
左手|ひだりて|Tangan kiri|5||2|
右手|みぎて|Tangan kanan|5||2|
左側|ひだりがわ|Sisi kiri|5||2|
右側|みぎがわ|Sisi kanan|5||2|
上|うえ|Atas|5||2|
下|した|Bawah|5||2|
中|なか|Dalam, tengah|5||2|
内|うち|Dalam, di dalam|4||2|
外|そと|Luar, bagian luar|5||2|
おととい|おととい|Dua hari yang lalu|5||2|
あさって|あさって|Lusa|5||2|
ゆうべ|ゆうべ|Tadi malam|5||2|
お昼|おひる|Makan siang|5||2|
晩|ばん|Petang, malam|5||2|
昼休み|ひるやすみ|Istirahat siang|4||2|
午前|ごぜん|Sebelum tengah hari|5||2|
おととし|おととし|Dua tahun lalu|5||2|
今|いま|Sekarang, saat ini|5||2|
そろそろ|そろそろ|Sudah waktunya, sebentar lagi|4||5|
いつか|いつか|Nanti, kelak|5||5|
いつでも|いつでも|Kapan saja|5||5|
もうすぐ|もうすぐ|Segera|4||5|
携帯|けいたい|Ponsel, membawa serta|4||1|
道具|どうぐ|Perkakas, alat|4||2|
だけ|だけ|Saja, hanya|5||9|
より|より|Daripada, dari|5||9|
など|など|Dan sebagainya|5||9|
洗濯|せんたく|Mencuci pakaian|5||1|
低い|ひくい|Rendah|5||10|
強い|つよい|Kuat|5||10|
弱い|よわい|Lemah|5||10|
速い|はやい|Cepat (laju)|5||10|
遅い|おそい|Lambat, pelan|5||10|
近い|ちかい|Dekat|5||10|
遠い|とおい|Jauh|5||10|
安心|あんしん|Ketenangan, kesenangan|4||1|
まずい|まずい|Tidak enak|5||10|
温かい|あたたかい|Hangat saat disentuh|5||10|
ぬるい|ぬるい|Hangat-hangat|5||10|
あまり|あまり|Tidak begitu, tidak terlalu|5||8|
全然|ぜんぜん|Sama sekali (dengan negatif)|4||5|
そして|そして|Dan|5||11|
だから|だから|Jadi|4||11|
でも|でも|Tapi, tetapi|5||11|
また|また|Lagi|5||5|
もし|もし|Jika, seandainya|4||5|
〜やすい|やすい|Mudah untuk dilakukan|4||12|
〜にくい|にくい|Sulit dilakukan|4||12|
〜過ぎ|すぎ|Terlalu, berlebihan|5||12|
〜か月|かげつ|Hitungan bulan|5||12|
〜さん|さん|Sapaan sopan setelah nama|5||12|
〜ちゃん|ちゃん|Panggilan akrab setelah nama|5||12|
〜回|かい|Kali (frekuensi)|5||12|
〜階|かい|Tingkat, lantai|5||12|
〜君|くん|Sapaan akrab untuk junior|5||12|
〜個|こ|Penghitung benda kecil|5||12|
〜頃|ごろ|Sekitar waktu tertentu|5||12|
〜冊|さつ|Buah, eksemplar (penghitung buku)|5||12|
時|とき|Waktu, saat|5||9|
〜人|じん|Orang berkebangsaan tertentu|5||12|
〜達|たち|Penanda jamak orang|5||12|
〜中|じゅう|Sepanjang, seluruh|5||12|
〜杯|はい|Penghitung cangkir, gelas|5||12|
〜番|ばん|Nomor urut|5||12|
〜番目|ばんめ|Ke-… (urutan)|5||12|
〜匹|ひき|Ekor (penghitung hewan kecil)|5||12|
分|ふん|Menit|5||2|
〜本|ほん|Penghitung benda panjang|5||12|
〜枚|まい|Helai, lembar (penghitung benda tipis dan datar)|5||12|
〜様|さま|Sapaan sangat hormat|4||12|
〜家|か|Ahli atau pelaku suatu bidang|5||12|
学|がく|Ilmu, kesarjanaan|5||2|
〜出す|だす|Mulai melakukan sesuatu secara tiba-tiba|5||12|
年生|ねんせい|Siswa tingkat atau kelas tertentu|5||12|
〜方|かた|Cara melakukan|5||12|
〜目|め|Penanda urutan ke-|5||12|
〜屋|や|Toko, kedai|5||12|
〜口|くち|Penghitung bagian atau unit|5||12|
心|こころ|Hati, batin|4||2|
先|さき|Ujung, depan, lebih dahulu|5||2|
組|くみ|Kelompok, grup|4||2|
〜足|そく|Penghitung pasang alas kaki|5||12|
〜的|てき|Bersifat, -is|5||12|
発|はつ|Berangkat dari, bertolak|5||9|
部|ぶ|Divisi|5||2|
歩|ほ|Langkah|5||2|
〜力|りょく|Tenaga, daya|5||12|
〜年|ねん|Tahun|5||12|
ハンバーグ|はんばーぐ|Steik hamburg, daging cincang panggang|5||2|
どうか|どうか|Tolong, mohon|5||5|
びっくり|びっくり|Terkejut, kaget|5||1|
ビデオ|びでお|Video|5||2|
だって|だって|Tapi, habis|4||11|
だめ|だめ|Tidak baik, tidak berguna|5||2|
サービス|さーびす|Layanan, pelayanan|4||1|
チャンス|ちゃんす|Kesempatan|5||2|
デート|でーと|Kencan|5||1|
せい|せい|Kesalahan|5||2|
シーズン|しーずん|Musim|5||2|
クラス|くらす|Kelas|5||2|
頂く|いただく|Menerima dengan rendah hati|4||3|
よろしい|よろしい|Baik, bagus|4||10|
おしゃべり|おしゃべり|Obrolan|5||1|
まま|まま|Tetap, apa adanya|5||2|
まだまだ|まだまだ|Masih, masih jauh|5||5|
グループ|ぐるーぷ|Kelompok, grup|5||2|
ボール|ぼーる|Bola|5||2|
クレジットカード|くれじっとかーど|Kartu kredit|5||2|
へえ|へえ|Oh ya? (heran)|5||4|
プレゼント|ぷれぜんと|Hadiah, kado|5||1|
ビル|びる|Gedung bertingkat|5||2|
コピー|こぴー|Salin|5||1|
サイン|さいん|Paraf, tanda tangan|5||1|
これまで|これまで|Hingga kini, sampai saat ini|5||9|
もちろん|もちろん|Tentu, iya lah|4||5|
やはり|やはり|Ternyata, seperti dugaan|5||5|
やっぱり|やっぱり|Ternyata, seperti yang diduga|5||5|
しゃべる|しゃべる|Bicara, ngomong|4||3|
ごみ|ごみ|Sampah|5||2|
いいえ|いいえ|Tidak|5||4|
いっぱい|いっぱい|Penuh, banyak sekali|5||8|
いや|いや|Tidak, bukan|5||4|
おもちゃ|おもちゃ|Mainan|5||2|
コンピューター|こんぴゅーたー|Komputer|5||2|
しまう|しまう|Menyimpan, selesai melakukan|5||3|
いろいろ|いろいろ|Berlainan, berbagai-bagai|5||8|
アナウンサー|あなうんさー|Penyiar|4||2|
クラブ|くらぶ|Klub (olahraga, kegiatan)|5||2|
ガム|がむ|Permen karet|5||2|
カード|かーど|Kartu|5||2|
おる|おる|Ada, berada (rendah hati)|4||3|
オフィス|おふぃす|Kantor, biro|4||2|
スーパーマーケット|すーぱーまーけっと|Supermarket, pasaraya|5||2|
オートバイ|おーとばい|Sepeda motor|5||2|
ええと|ええと|Anu, sebentar|5||4|
うまい|うまい|Lezat, sedap|5||10|
いらっしゃる|いらっしゃる|Datang, pergi, berada (hormat)|5||3|
いかが|いかが|Bagaimana|5||8|
いい|いい|Baik|5||10|
けれど|けれど|Namun, meskipun|5||11|
えっ|えっ|Hah, apa|5||4|
すっかり|すっかり|Sepenuhnya, sama sekali|4||5|
ですから|ですから|Oleh karena itu, jadi|4||11|
あのう|あのう|Permisi, anu|5||4|
どこか|どこか|Di suatu tempat|5||9|
どんどん|どんどん|Dengan cepat|4||5|
なかなか|なかなか|Cukup, tidak mudah (dengan negatif)|4||5|
なさる|なさる|Melakukan (hormat)|4||3|
ただ|ただ|Hanya, semata-mata|4||2|
つもり|つもり|Niat, rencana|4||2|
チェック|ちぇっく|Pemeriksaan, pengecekan|5||1|
ドライブ|どらいぶ|Berkeliling dengan mobil|4||1|
それで|それで|Jadi, lalu|4||11|
それとも|それとも|Atau|4||11|
それなら|それなら|Kalau begitu|5||11|
それに|それに|Lagi pula|4||11|
やめる|やめる|Berhenti melakukan|5||3|
ううん|ううん|Tidak|5||4|
だけど|だけど|Tetapi, namun|4||11|
おなか|おなか|Perut|5||2|
にこにこ|にこにこ|Tersenyum ceria|5||1|
やる|やる|Melakukan, memberi|5||3|
センチ|せんち|Sentimeter|5||2|
かっこいい|かっこいい|Keren|5||10|
グラム|ぐらむ|Gram|5||2|
あと|あと|Sesudah, sisa|5||2|
アイデア|あいであ|Ide|5||2|
飲み物|のみもの|Minuman|5||2|
酒|さけ|Alkohol, arak|5||2|
食べ物|たべもの|Makanan|5||2|
食事|しょくじ|Makan, bersantap|5||1|
まず|まず|Pertama, mula-mula|4||5|
まっすぐ|まっすぐ|Lurus|5||2|
ミルク|みるく|Susu|5||2|
ため|ため|Demi, untuk|4||2|
ヨーロッパ|よーろっぱ|Eropa|5||2|
メートル|めーとる|Meter|5||2|
よる|よる|Disebabkan oleh, tergantung pada|5||3|
ゼロ|ぜろ|Nol|5||2|
よろしく|よろしく|Mohon bantuannya, salam|5||5|
ストーブ|すとーぶ|Alat pemanas|5||2|
パトカー|ぱとかー|Mobil patroli polisi|5||2|
オープン|おーぷん|Pembukaan|5||1|
チップ|ちっぷ|Tip, uang jasa|5||2|
ずつ|ずつ|Masing-masing, setiap|5||9|
パンツ|ぱんつ|Celana, celana dalam|5||2|
いろんな|いろんな|Berbagai, macam-macam|5||7|
だったら|だったら|Kalau begitu|5||11|
マーケット|まーけっと|Pasar|5||2|
しょうゆ|しょうゆ|Kecap asin Jepang|5||2|
みそ|みそ|Pasta kedelai miso|5||2|
ほか|ほか|Yang lain|5||2|
うち|うち|Rumah, keluarga|5||2|
にんじん|にんじん|Wortel|5||2|
あ|あ|Ah!|5||4|
しまい|しまい|Akhir|5||2|
ポスト|ぽすと|Kotak pos, jabatan|5||2|
テキスト|てきすと|Teks|5||2|
ポスター|ぽすたー|Poster|5||2|
では|では|Kalau begitu, baiklah|5||11|
ホームページ|ほーむぺーじ|Beranda, laman|5||2|
さあ|さあ|Ayo, nah|5||4|
どうぞ|どうぞ|Silakan|5||5|
タバコ|たばこ|Rokok|5||2|
マナー|まなー|Etiket, tata adab|5||2|
ルール|るーる|Peraturan, undang-undang|4||2|
レベル|れべる|Tingkat|5||2|
ロボット|ろぼっと|Robot|5||2|
もしも|もしも|Jika, seandainya|4||5|
チケット|ちけっと|Karcis, tiket|5||2|
ちょっと|ちょっと|Sedikit|5||5|
どうやって|どうやって|Bagaimana|5||9|
それでは|それでは|Kalau begitu, baiklah|5||11|
リボン|りぼん|Pita|5||2|
とても|とても|Sangat|5||5|
そうだ|そうだ|Benar, betul|5||4|
ながら|ながら|Sambil, seraya|5||9|
じゃ|じゃ|Kalau begitu, jadi|5||11|
ない|ない|Tidak ada, tidak punya|5||10|
ねえ|ねえ|Hei, dengar|5||4|
ニュース|にゅーす|Berita, kabar|5||2|
パーティー|ぱーてぃー|Pesta|5||2|
ファクス|ふぁくす|Faksimile|5||1|
ペット|ぺっと|Hewan peliharaan|5||2|
すし|すし|Sushi|5||2|
ある〜|ある|Suatu, seorang tertentu|5||7|
番|ばん|Nomor, urutan|5||2|
見つける|みつける|Menemukan|4||3|
見つかる|みつかる|Ditemukan, ketahuan|4||3|
式|しき|Upacara|4||2|
建てる|たてる|Membangun, mendirikan|4||3|
決して|けっして|Tidak pernah, tidak akan|4||5|
名|めい|Nama, penghitung orang|5||13|
無|む|Kosong, tiada|5||2|
決まる|きまる|Diputuskan, ditetapkan|4||3|
両|りょう|Kedua, sepasang|5||13|
息|いき|Napas|4||2|
腹|はら|Perut|4||2|
肌|はだ|Kulit|4||2|
合う|あう|Cocok, sesuai|4||3|
借り|かり|Hutang, budi|4||2|
場|ば|Tempat|4||2|
生む|うむ|Melahirkan|5||3|
行う|おこなう|Melakukan, melaksanakan|4||3|
細かい|こまかい|Kecil-kecil, terperinci|4||10|
気づく|きづく|Menyadari, memperhatikan|4||3|
形|かたち|Bentuk|4||2|
考え|かんがえ|Pikiran, gagasan|4||2|
大|だい|Besar, ukuran besar|5||2|
大〜|おお|Besar, utama|5||13|
ご〜|ご|Awalan penghormatan|5||13|
固い|かたい|Keras, kaku|5||10|
対|たい|Lawan, melawan (versus)|5||2|
間|あいだ|Jeda, selang|4||2|
君|きみ|Kamu (akrab, biasanya kepada teman atau junior)|4||6|
汚れる|よごれる|Menjadi kotor|4||3|
遠く|とおく|Tempat jauh, kejauhan|5||2|
日|ひ|Hari, matahari|5||9|
育てる|そだてる|Membesarkan, memelihara|4||3|
度|ど|Kali, derajat|5||2|
台|だい|Buah, unit|5||2|
首になる|くびになる|Dipecat|5||9|
何も|なにも|Tidak ada apa pun, sama sekali tidak|5||9|
第〜|だい|Awalan bilangan urutan|5||2|
お願い|おねがい|Permohonan, permintaan|5||2|
残り|のこり|Sisa|4||2|
王|おう|Raja|4||2|
死|し|Kematian|4||2|
愛|あい|Cinta, kasih sayang|4||2|
過ぎる|すぎる|Terlalu, berlebihan|5||3|
回る|まわる|Berputar, berkeliling|5||3|
空く|あく|Menjadi sepi, kosong|5||3|
急|きゅう|Drastis, tiba-tiba|4||8|
休み|やすみ|Libur, cuti|5||2|
久しぶり|ひさしぶり|Lama tidak berjumpa|4||2|
逆|ぎゃく|Bertentangan, berlawanan|4||2|
客|きゃく|Pelanggan|4||2|
係|かかり|Petugas, penanggung jawab|4||2|
起こる|おこる|Terjadi|4||3|
下さい|ください|Tolong berikan|5||9|
気|き|Perasaan, perhatian, semangat|5||2|
慣れる|なれる|Terbiasa, membiasakan diri|4||3|
感じる|かんじる|Merasa, berasa|4||3|
感じ|かんじ|Perasaan, kesan|4||2|
楽しむ|たのしむ|Menikmati|4||3|
閉じる|とじる|Menutup, mengatupkan|4||3|
起こす|おこす|Membangunkan, menyebabkan|4||3|
残る|のこる|Tetap, tinggal|4||3|
周り|まわり|Sekitar, sekeliling|4||2|
文|ぶん|Kalimat|5||2|
品|ひん|Barang, mutu|5||2|
別|べつ|Lain|4||2|
別れる|わかれる|Berpisah, putus hubungan|4||3|
辺り|あたり|Tempat, daerah|4||2|
暮らす|くらす|Hidup|4||3|
誘う|さそう|Mengundang|4||3|
動かす|うごかす|Menggerakkan, memindahkan|4||3|
匂い|におい|Bau, aroma|4||2|
売れる|うれる|Laku, terjual|4||3|
表|おもて|Permukaan, sisi depan|4||2|
付く|つく|Melekat|4||3|
和|わ|Keharmonisan, gaya Jepang|4||2|
流す|ながす|Mengalirkan, menumpahkan|4||3|
亡くなる|なくなる|Meninggal dunia, wafat|4||3|
味|あじ|Rasa|4||2|
触る|さわる|Menyentuh, menyinggung|4||3|
合わせる|あわせる|Menggabungkan, menyesuaikan|4||3|
外す|はずす|Melepaskan, mencopot|4||3|
何でも|なんでも|Apa saja|4||5|
奥|おく|Bagian terdalam, bagian belakang|4||2|
握る|にぎる|Memegang|4||3|
全く|まったく|Benar-benar, sungguh|4||5|
身|み|Diri, tubuh|4||2|
礼|れい|Berterima kasih, terima kasih|4||2|
眠る|ねむる|Tidur|4||3|
無くなる|なくなる|Hilang, habis|4||3|
用|よう|Urusan, keperluan|4||2|
要る|いる|Memerlukan|5||3|
逃げる|にげる|Kabur|4||3|
落ちる|おちる|Jatuh, gugur|4||3|
組む|くむ|Membentuk, memasang|4||3|
流れる|ながれる|Mengalir|4||3|
戦う|たたかう|Bertarung, berperang|4||3|
例|れい|Misal, contoh|4||2|
例えば|たとえば|Misalnya|4||5|
行き|ゆき|Tujuan perjalanan (kereta, bus)|4||2|
当てる|あてる|Mengenai, memukul|4||3|
湯|ゆ|Air panas|4||2|
勝つ|かつ|Menang|4||3|
負ける|まける|Kalah|4||3|
別に|べつに|(tidak) terlalu, (tidak) terutama|4||5|
動き|うごき|Gerakan, pergerakan|4||2|
通す|とおす|Meloloskan, membiarkan lewat|4||3|
深い|ふかい|Dalam, mendalam|4||10|
人々|ひとびと|Orang-orang|4||2|
尋ねる|たずねる|Bertanya|4||3|
愛する|あいする|Mencintai|4||14|
初め|はじめ|Permulaan|4||2|
確か|たしか|Kalau tidak salah, seingat saya|4||8|
子|こ|Anak, kanak|4||2|
市|し|Kota|4||2|
事|こと|Hal, perkara|4||2|
似る|にる|Mirip, menyerupai|4||3|
字|じ|Huruf|4||2|
寺|てら|Kuil Buddha|4||2|
治る|なおる|Sembuh|4||3|
けが|けが|Cedera|4||1|
痛い|いたい|Sakit, terasa nyeri|5||10|
葉っぱ|はっぱ|Daun|4||2|
写す|うつす|Menyalin, memotret|4||3|
取れる|とれる|Keluar, tanggal|4||3|
受ける|うける|Menerima|4||3|
終わり|おわり|Akhir, penghujung|4||2|
生きる|いきる|Hidup|4||3|
死ぬ|しぬ|Mati, meninggal|5||3|
昔|むかし|Dahulu, zaman dahulu|4||2|
直る|なおる|Kembali berfungsi, menjadi baik|4||3|
通り|とおり|Jalan, jalan raya|4||2|
最も|もっとも|Ter-, paling|4||5|
過ごす|すごす|Menghabiskan waktu|4||3|
点|てん|Titik, nilai|4||2|
田|た|Sawah, sawah padi|4||2|
倒れる|たおれる|Tumbang, jatuh pingsan|4||3|
投げる|なげる|Melempar|4||3|
盗む|ぬすむ|Mencuri|4||3|
長|ちょう|Pemimpin, kepala|4||2|
線|せん|Baris, garis|4||2|
全て|すべて|Semuanya|4||2|
袋|ふくろ|Tas|4||2|
足りる|たりる|Cukup, memadai|4||3|
全〜|ぜん|Seluruh|4||13|
当たる|あたる|Mengenai, terkena, tepat sasaran|4||3|
打つ|うつ|Memukul, mengetik|4||3|
代わる|かわる|Menggantikan|4||3|
大きな|おおきな|Besar|5||7|
知らせ|しらせ|Berita, kabar|4||2|
切れる|きれる|Terputus, habis, tajam|4||3|
多く|おおく|Banyak, mewah|4||5|
裏|うら|Belakang|4||2|
ただ今|ただいま|Saat ini, baru saja|4||2|
申す|もうす|Mengatakan, bernama (rendah hati)|4||3|
人|ひと|Orang|5||2|
やり方|やりかた|Cara, metode|4||2|
吹く|ふく|Meniup, bertiup|5||3|
晴れ|はれ|Cuaca cerah|5||2|
晴れる|はれる|Cerah|5||3|
生まれる|うまれる|Lahir|5||3|
声|こえ|Suara|5||2|
席|せき|Tempat duduk|4||2|
くださる|くださる|Memberi kepada saya atau pihak saya (hormat)|4||3|
ぜひ|ぜひ|Sangat ingin, pasti|4||5|
色|いろ|Warna|5||2|
終える|おえる|Menyelesaikan, merampungkan|4||3|
勉強|べんきょう|Belajar|5||1|
週|しゅう|Minggu, pekan|4||2|
住む|すむ|Tinggal|5||3|
初めて|はじめて|Untuk pertama kalinya|5||5|
所|ところ|Tempat|5||2|
小さな|ちいさな|Kecil|5||7|
少ない|すくない|Sedikit|5||10|
消える|きえる|Hilang, menghilang|5||3|
上げる|あげる|Menaikkan, mengangkat|5||3|
早い|はやい|Cepat|5||10|
同じ|おなじ|Sama|5||8|
曇り|くもり|Cuaca berawan|5||2|
曇る|くもる|Berawan, mendung|5||3|
貼る|はる|Menempelkan|5||3|
側|がわ|Tepi, sebelah|5||2|
多い|おおい|Banyak|5||10|
はく|はく|Mengenakan bawahan|5||3|
誰か|だれか|Seseorang|5||6|
弾く|ひく|Memainkan alat musik petik atau tuts|5||3|
誰|だれ|Siapa|5||6|
皆さん|みなさん|Semuanya, hadirin|5||2|
街|まち|Kawasan kota|4||2|
掛かる|かかる|Memerlukan waktu atau biaya|5||3|
何か|なにか|Sesuatu, apa pun|4||9|
何|なに|Apa|5||6|
みそ汁|みそしる|Sup miso|4||2|
悪い|わるい|Buruk, jelek|5||10|
違う|ちがう|Beda, berbeda|5||3|
帰り|かえり|Perjalanan pulang|4||2|
皿|さら|Piring, pinggan|4||2|
地|ち|Tanah|4||2|
次|つぎ|Berikutnya, selanjutnya|5||2|
次に|つぎに|Lalu|4||11|
差す|さす|Memakai payung, membuka payung|5||3|
近く|ちかく|Di dekat, sekitar|5||2|
金|かね|Uang|4||2|
嫌|いや|Tidak suka, tidak enak|5||8|
嫌い|きらい|Tidak suka, benci|5||8|
吸う|すう|Mengisap, menghirup|5||3|
向こう|むこう|Seberang, sisi lain|5||2|
好き|すき|Suka, menyukai|5||8|
降る|ふる|Turun (hujan atau salju)|5||3|
国|くに|Negara, bangsa|5||2|
込む|こむ|Ramai, padat|4||3|
何で|なんで|Mengapa, dengan apa|4||5|
付ける|つける|Memasang, menambahkan|4||3|
良い|よい|Baik|4||10|
半|はん|Setengah|5||2|
涙|なみだ|Air mata|4||2|
欲しい|ほしい|Ingin memiliki|5||10|
物|もの|Benda, barang|5||2|
僕|ぼく|Aku (umumnya digunakan laki-laki)|4||6|
方|ほう|Pihak, sisi|4||2|
話|はなし|Percakapan|5||2|
皆|みな|Semua orang|4||2|
会|かい|Pertemuan|4||2|
年|とし|Tahun|5||2|
背|せ|Punggung|4||2|
濡れる|ぬれる|Basah|4||3|
嘘|うそ|Bohong, kebohongan|4||2|
濃い|こい|Gelap|4||10|
運転|うんてん|Mengemudi, mengoperasikan kendaraan|4||1|
最後|さいご|Terakhir|4||2|
以上|いじょう|Sekurang-kurangnya, sejumlah itu atau lebih|4||2|
無事|ぶじ|Keamanan, keselamatan|4||2|
本物|ほんもの|Barang asli, yang sungguhan|4||2|
貿易|ぼうえき|Perdagangan|4||1|
役に立つ|やくにたつ|Berguna|4||9|
最初|さいしょ|Pertama, perdana|4||2|
以前|いぜん|Dahulu|4||2|
不満|ふまん|Ketidakpuasan, keluhan|4||2|
挨拶|あいさつ|Salam, ucapan|4||1|
秘密|ひみつ|Rahasia, sir|4||8|
以外|いがい|Selain, kecuali|4||2|
以内|いない|Dalam batas, paling lama|4||2|
友人|ゆうじん|Teman, sahabat|4||2|
以下|いか|Tidak lebih dari, berikut ini|4||2|
有名|ゆうめい|Terkenal, terkemuka|5||8|
案内|あんない|Panduan, bimbingan|4||1|
命令|めいれい|Perintah, aba-aba|4||1|
近所|きんじょ|Lingkungan sekitar rumah|4||2|
和食|わしょく|Masakan Jepang|4||2|
冷蔵|れいぞう|Pendinginan, penyimpanan dingin|4||1|
具合|ぐあい|Kondisi, keadaan kesehatan|4||2|
発見|はっけん|Penemuan|4||1|
蕎麦|そば|Mi soba|4||2|
信用|しんよう|Kepercayaan, keyakinan|4||1|
食料|しょくりょう|Makanan, pangan|4||2|
状態|じょうたい|Keadaan|4||2|
少年|しょうねん|Seorang anak laki-laki, seorang pemuda|4||2|
少女|しょうじょ|Anak perempuan, gadis|4||2|
名前|なまえ|Nama|5||2|
自動|じどう|Otomatis|4||2|
自身|じしん|Diri sendiri|4||2|
似合う|にあう|Cocok, pantas|4||3|
絶対|ぜったい|Mutlak, pasti|4||2|
使い方|つかいかた|Cara menggunakan|4||2|
仕事|しごと|Pekerjaan|5||2|
当たり前|あたりまえ|Wajar, biasa|4||8|
電子|でんし|Elektron|4||2|
空き缶|あきかん|Kaleng kosong|4||2|
調子|ちょうし|Bentuk, kondisi|4||2|
昼寝|ひるね|Siesta|4||1|
遅刻|ちこく|Keterlambatan|4||1|
第一|だいいち|Pertama, perdana|4||2|
大勢|おおぜい|Banyak orang, kerumunan|5||2|
体育|たいいく|Pendidikan jasmani|4||2|
他人|たにん|Orang lain|4||2|
相手|あいて|Lawan bicara, pihak lain|4||2|
全体|ぜんたい|Utuh|4||2|
宛先|あてさき|Tujuan, alamat|4||2|
仮名|かな|Kana (aksara Jepang)|4||2|
看護|かんご|Perawatan pasien, keperawatan|4||1|
格好|かっこう|Penampilan, bentuk|4||2|
土産|みやげ|Cendera mata, oleh-oleh|4||2|
着付け|きつけ|Memakaikan kimono, berpakaian|4||2|
立派|りっぱ|Hebat, cemerlang|5||8|
間違い|まちがい|Kesalahan, kekeliruan|4||2|
間違う|まちがう|Salah|4||3|
営業|えいぎょう|Perdagangan, syarikat|4||1|
気に入る|きにいる|Menyukai, berkenan|4||9|
下手|へた|Kurang pandai, tidak mahir|4||8|
遠慮|えんりょ|Sungkan, segan|4||1|
一度|いちど|Sekali, satu kali|4||2|
大好き|だいすき|Sangat suka, sangat menyukai|5||8|
花見|はなみ|Menikmati keindahan bunga, terutama sakura|4||2|
会場|かいじょう|Tempat acara, lokasi|4||2|
帰国|きこく|Pulang ke negara asal|4||1|
接待|せったい|Menjamu tamu atau klien|4||1|
結構|けっこう|Agak, rada-rada|5||2|
結婚|けっこん|Pernikahan, perkawinan|5||1|
週間|しゅうかん|Jangka waktu satu pekan|5||2|
建物|たてもの|Bangunan|5||2|
葉書|はがき|Kartu pos|5||2|
絵本|えほん|Buku bergambar|4||2|
一員|いちいん|Satu anggota, salah satu anggota|4||2|
引っ越し|ひっこし|Pindah rumah|4||1|
機械|きかい|Mesin, sawat|4||2|
誕生|たんじょう|Kelahiran|4||1|
早起き|はやおき|Bangun pagi|4||1|
一番|いちばん|Nomor satu, pertama|5||2|
一緒|いっしょ|Bersama, sama-sama|5||2|
両手|りょうて|Kedua tangan|4||2|
夕食|ゆうしょく|Makan malam|4||2|
希望|きぼう|Harapan|4||1|
半年|はんとし|Setengah tahun, enam bulan|4||2|
南側|みなみがわ|Sisi selatan|4||2|
興味|きょうみ|Minat, ketertarikan|4||2|
最大|さいだい|Terbesar, paling besar|4||2|
普通|ふつう|Normal, biasa|4||2|
掃除|そうじ|Membersihkan, bersih-bersih|5||1|
正月|しょうがつ|Tahun Baru|4||2|
反対|はんたい|Keberatan, penolakan|4||1|
時代|じだい|Zaman|4||2|
入り口|いりぐち|Jalan masuk|5||2|
生活|せいかつ|Kehidupan|4||1|
性格|せいかく|Kepribadian, personalitas|4||2|
風呂|ふろ|Mandi, bak mandi|4||2|
最高|さいこう|Tertinggi, terbaik|4||2|
切手|きって|Prangko, perangko|5||2|
仕方|しかた|Cara, metode|4||2|
日記|にっき|Buku harian, diari|4||2|
相談|そうだん|Konsultasi|4||1|
中心|ちゅうしん|Pusat|4||2|
注意|ちゅうい|Perhatian, kewaspadaan|4||1|
大体|だいたい|Kira-kira, pada umumnya|4||2|
大人しい|おとなしい|Pendiam, penurut|4||10|
電話|でんわ|Telepon, menelepon|5||1|
買い物|かいもの|Belanjaan|5||1|
朝ご飯|あさごはん|Sarapan|4||2|
昼ご飯|ひるごはん|Makan siang|5||2|
大変|たいへん|Berat, sulit|5||8|
専門|せんもん|Bidang, pengkhususan|4||2|
紹介|しょうかい|Pengenalan, introduksi|4||1|
手伝い|てつだい|Bantuan, pertolongan|4||2|
承知|しょうち|Memahami, menyetujui|4||1|
都合|つごう|Keadaan, kenyamanan|4||2|
途中|とちゅう|Di tengah jalan, dalam perjalanan|4||2|
趣味|しゅみ|Kegemaran, hobi|4||2|
晩ご飯|ばんごはん|Makan malam|4||2|
半分|はんぶん|Setengah, separuh|5||2|
中学|ちゅうがく|SMP, sekolah menengah pertama|4||2|
将来|しょうらい|Masa depan|4||2|
現在|げんざい|Masa kini, kini|4||2|
一部|いちぶ|Sebagian, satu bagian|4||2|
一生|いっしょう|Seumur hidup|4||2|
以来|いらい|Sejak, sejak itu|4||2|
研究|けんきゅう|Penelitian, riset|4||1|
一方|いっぽう|Di satu sisi, sementara itu|4||2|
本当|ほんとう|Betul-betul, benar-benar|5||2|
見舞い|みまい|Menjenguk orang sakit, ungkapan simpati|4||2|
自分|じぶん|Diri sendiri|5||2|
緊張|きんちょう|Tekanan, ketegangan|4||1|
疑問|ぎもん|Pertanyaan, tanda tanya|4||2|
期待|きたい|Harapan|4||1|
寝坊|ねぼう|Bangun kesiangan|4||1|
感謝|かんしゃ|Berterima kasih, terima kasih|4||1|
確認|かくにん|Konfirmasi, pemeriksaan|4||1|
菓子|かし|Kue, pastri|4||2|
場所|ばしょ|Tempat|4||2|
過去|かこ|Masa lalu (periode waktu yang telah terjadi)|4||2|
決定|けってい|Keputusan|4||1|
利用|りよう|Pemanfaatan, penggunaan|4||1|
手洗い|てあらい|Cuci tangan, toilet|4||2|
場合|ばあい|Keadaan, hal|4||2|
用事|ようじ|Urusan, keperluan|4||2|
用意|ようい|Persiapan, menyiapkan|4||1|
人間|にんげん|Manusia, orang|4||2|
冗談|じょうだん|Lelucon, lawak|4||2|
郵便|ゆうびん|Pos|4||2|
人気|にんき|Popularitas, kepopuleran|4||2|
世話|せわ|Perawatan, bantuan|4||1|
参加|さんか|Keikutsertaan, partisipasi|4||1|
世界|せかい|Dunia, bumi|4||2|
繰り返す|くりかえす|Mengulang|4||3|
留守|るす|Tidak di rumah, menjaga rumah|4||2|
両方|りょうほう|Keduanya|4||2|
北側|きたがわ|Sisi utara|4||2|
春休み|はるやすみ|Libur musim semi|4||2|
上手|じょうず|Mahir, pintar|5||8|
今回|こんかい|Kali ini|4||2|
連絡|れんらく|Kontak, hubungan|4||1|
行動|こうどう|Aksi, tindakan|4||1|
今後|こんご|Mulai sekarang, ke depannya|4||2|
平仮名|ひらがな|Aksara hiragana|5||2|
片仮名|かたかな|Aksara katakana|5||2|
真面目|まじめ|Serius|4||2|
救急車|きゅうきゅうしゃ|Ambulans, mobil sakit|4||2|
運動場|うんどうじょう|Padang, lapangan|4||2|
朝寝坊|あさねぼう|Bangun kesiangan|4||1|
大丈夫|だいじょうぶ|Tidak apa-apa, baik-baik saja|5||8|
誕生日|たんじょうび|Ulang tahun|5||2|
生年月日|せいねんがっぴ|Tanggal lahir|4||2|
自己紹介|じこしょうかい|Perkenalan diri|4||1|
〜さ|さ|Penanda kadar suatu sifat|3||12|
はず|はず|Seharusnya, pasti|4||2|
向かう|むかう|Menuju|4||3|
得る|える|Mendapat, memperoleh|3||3|
与える|あたえる|Memberikan|3||3|
完全|かんぜん|Lengkap|3||2|
者|もの|Orang|3||2|
なんか|なんか|Semacam, seperti|3||9|
まあ|まあ|Lumayan, cukup|3||4|
まるで|まるで|Seperti, bagaikan|3||5|
〜合う|あう|Saling melakukan|3||12|
俺|おれ|Aku (informal, cenderung maskulin dan lugas)|3||6|
ほら|ほら|Lihat, tuh!|3||4|
なるほど|なるほど|Oh begitu, memang benar|4||5|
しばらく|しばらく|Sebentar|4||5|
とにかく|とにかく|Bagaimanapun, pokoknya|3||5|
敵|てき|Lawan, penentang|3||2|
黙る|だまる|Diam, bungkam|3||3|
目の前|めのまえ|Di depan mata|3||2|
気になる|きになる|Mengganjal di hati, mengkhawatirkan|3||9|
隠す|かくす|Menyembunyikan|3||3|
今まで|いままで|Hingga kini, sampai saat ini|3||5|
〜通り|とおり|Sesuai, sebagaimana|3||12|
触れる|ふれる|Menyentuh, menyinggung|3||3|
全員|ぜんいん|Semua anggota, semuanya|3||2|
意識|いしき|Kesadaran|3||1|
想像|そうぞう|Imajinasi|3||1|
落ち着く|おちつく|Menjadi tenang, menetap|3||3|
現れる|あらわれる|Muncul|3||3|
感情|かんじょう|Emosi|3||2|
せっかく|せっかく|Sudah bersusah payah, kesempatan berharga|3||5|
やってくる|やってくる|Datang, tiba|3||9|
どうしても|どうしても|Bagaimanapun juga, harus|3||5|
追う|おう|Mengejar|3||3|
気にする|きにする|Memikirkan, merisaukan|3||9|
納得|なっとく|Pemahaman, kepuasan|3||1|
人生|じんせい|Kehidupan|3||2|
意外|いがい|Luar biasa, mengejutkan|3||8|
部分|ぶぶん|Bagian|3||2|
あんまり|あんまり|Tidak begitu (dengan negatif)|3||5|
どうせ|どうせ|Toh, bagaimanapun juga|3||5|
向く|むく|Menghadap, cocok|3||3|
移動|いどう|Perpindahan, berpindah tempat|3||1|
奪う|うばう|Merebut, merampas|3||3|
一応|いちおう|Untuk sementara, sekadarnya|3||5|
示す|しめす|Menunjukkan|3||3|
語る|かたる|Berbicara, berpidato|3||3|
感覚|かんかく|Sensasi, indra|3||2|
諦める|あきらめる|Menyerah, merelakan|3||3|
未来|みらい|Masa depan|3||2|
描く|えがく|Menggambar, melukiskan|3||3|
振る|ふる|Melambaikan, mengayunkan|3||3|
連れる|つれる|Mengajak, membawa serta|4||3|
離す|はなす|Melepaskan, melepas|3||3|
無視|むし|Mengabaikan, melalaikan|3||1|
抜ける|ぬける|Keluar, tanggal|3||3|
否定|ひてい|Penolakan, penyangkalan|3||1|
件|けん|Perkara, hal|3||2|
我慢|がまん|Kesabaran|3||1|
変化|へんか|Perubahan, pergantian|3||1|
ついに|ついに|Akhirnya, pada akhirnya|3||5|
願う|ねがう|Berharap, memohon|3||3|
機会|きかい|Kesempatan|4||2|
悩む|なやむ|Khawatir, bingung|3||3|
平気|へいき|Tenang, tidak keberatan|3||8|
集中|しゅうちゅう|Konsentrasi|3||1|
実際|じっさい|Kenyataannya, sebenarnya|3||2|
迷惑|めいわく|Gangguan|3||1|
重ねる|かさねる|Menumpuk, mengulangi|3||3|
数〜|すう|Beberapa|3||13|
扱う|あつかう|Menangani, memperlakukan|3||3|
予想|よそう|Prakiraan, ramalan|3||1|
解決|かいけつ|Solusi|3||1|
超える|こえる|Melebihi|3||3|
非常|ひじょう|Luar biasa, mengagumkan|3||2|
型|かた|Tipe, jenis|3||2|
確かめる|たしかめる|Memastikan, memeriksa|3||3|
抑える|おさえる|Menahan, menekan|3||3|
乗せる|のせる|Menaikkan, memberi tumpangan|3||3|
量|りょう|Kuantitas, jumlah|3||2|
流れ|ながれ|Arus|3||2|
本来|ほんらい|Pada dasarnya, semula|3||2|
結ぶ|むすぶ|Mengikat, menjalin|3||3|
なお|なお|Tetap, masih|3||5|
〜ごと|ごと|Setiap, beserta keseluruhan|3||12|
たった|たった|Hanya, cuma|3||5|
〜代|だい|Era, rentang usia atau biaya|3||12|
時期|じき|Waktu, masa|3||2|
学ぶ|まなぶ|Belajar, mempelajari|3||3|
面|めん|Muka, wajah|3||2|
完成|かんせい|Penyelesaian, penyempurnaan|3||1|
苦労|くろう|Kesulitan, jerih payah|3||1|
関する|かんする|Berkaitan dengan, menyangkut|3||14|
頼る|たよる|Mengandalkan, bergantung pada|3||3|
加える|くわえる|Menambahkan|3||3|
もしかして|もしかして|Mungkin, barangkali|3||5|
はあ|はあ|Ya, oh begitu|3||4|
そっと|そっと|Perlahan, perlahan-lahan|3||1|
構わない|かまわない|Tidak keberatan|3||9|
取り出す|とりだす|Mengeluarkan, membongkar|3||3|
慌てる|あわてる|Panik, gugup|3||3|
相変わらず|あいかわらず|Seperti biasa, masih saja|3||9|
見つめる|みつめる|Menatap lekat|3||3|
噂|うわさ|Gosip|3||1|
叩く|たたく|Menepuk, memukul|3||3|
眺める|ながめる|Memandang, menatap|3||3|
仕方ない|しかたない|Tidak ada jalan lain, apa boleh buat|3||10|
立ち上がる|たちあがる|Bangkit, berdiri|3||3|
もしかしたら|もしかしたら|Mundur, mungkin|3||5|
ちなみに|ちなみに|Ngomong ngomong|3||11|
揺れる|ゆれる|Bergoyang, bergetar|4||3|
普段|ふだん|Biasanya, sehari-hari|3||2|
話しかける|はなしかける|Mengajak bicara, menyapa|3||3|
鳴る|なる|Berbunyi, berdering|4||3|
何とか|なんとか|Entah bagaimana caranya|3||5|
なぜか|なぜか|Entah mengapa|3||5|
タイプ|たいぷ|Bentuk, jenis|3||1|
随分|ずいぶん|Cukup, sangat|3||5|
汗|あせ|Keringat|3||2|
女子|じょし|Anak perempuan, gadis|3||2|
飛び出す|とびだす|Melompat keluar, menyeruak keluar|3||3|
多少|たしょう|Agak|3||2|
城|しろ|Puri, kastil|3||2|
回す|まわす|Memutar, mengedarkan|3||3|
穴|あな|Lubang|3||2|
開始|かいし|Mulai|3||1|
適当|てきとう|Sesuai|3||2|
光る|ひかる|Bercahaya, berkilau|3||3|
伸ばす|のばす|Memanjangkan, merentangkan|3||3|
褒める|ほめる|Memuji, menyanjung|3||3|
怪しい|あやしい|Mencurigakan|3||10|
経つ|たつ|Berlalu (waktu)|3||3|
中身|なかみ|Kandungan|3||2|
苦手|にがて|Kurang mahir, lemah|3||8|
恋|こい|Cinta, kasih|3||2|
囲む|かこむ|Mengelilingi, mengepung|3||3|
嫌う|きらう|Benci, membenci|3||3|
仲良く|なかよく|Dengan akrab, rukun|3||5|
言い方|いいかた|Cara mengatakan, cara berbicara|3||2|
知り合い|しりあい|Kenalan|3||2|
左右|さゆう|Kiri dan kanan|3||1|
引っ張る|ひっぱる|Menarik, tarik|3||3|
広げる|ひろげる|Meluaskan, melebarkan|3||3|
大量|たいりょう|Jumlah besar|3||2|
殴る|なぐる|Memukul, meninju|3||3|
いつの間にか|いつのまにか|Tanpa disadari, tahu-tahu|3||5|
訳|わけ|Alasan, sebab|3||2|
イメージ|いめーじ|Gambaran, bayangan|3||1|
わあ|わあ|Wah, astaga|3||4|
きちんと|きちんと|Sewajarnya, semestinya|3||1|
つかむ|つかむ|Memegang|3||3|
参る|まいる|Pergi atau datang (rendah hati), berziarah|3||3|
旅|たび|Perjalanan|3||2|
踏む|ふむ|Menginjak|3||3|
解く|とく|Memecahkan soal, mengurai simpul|3||3|
人形|にんぎょう|Boneka|3||2|
思いつく|おもいつく|Terpikir, menemukan ide|3||3|
謎|なぞ|Teka-teki|3||2|
吐く|はく|Memuntahkan, muntah|3||3|
見送る|みおくる|Mengantar kepergian, menunda|3||3|
発生|はっせい|Terjadi, peristiwa|3||1|
沈む|しずむ|Tenggelam, terbenam|3||3|
文句|もんく|Rungutan, pengaduan|3||2|
発言|はつげん|Ucapan, pernyataan|3||1|
同様|どうよう|Sama|3||2|
壊す|こわす|Merusak, menghancurkan|3||3|
申し訳ない|もうしわけない|Mohon maaf, menyesal|3||10|
手段|しゅだん|Cara, metode|3||2|
呼吸|こきゅう|Respirasi, pernapasan|3||1|
底|そこ|Bawah|3||2|
ついでに|ついでに|Sekalian, sambil lalu|3||5|
ぶつかる|ぶつかる|Bertabrakan, berbenturan|3||3|
いくつか|いくつか|Beberapa|3||2|
もともと|もともと|Pada mulanya, dari awal|3||5|
抱く|だく|Memeluk, mendekap|3||3|
毒|どく|Racun, bisa|3||2|
男子|だんし|Laki-laki, cowok|3||2|
担当|たんとう|Penanggung jawab, tugas|3||1|
直後|ちょくご|Tepat setelah, segera sesudah|3||2|
応援|おうえん|Menahan, mendukung|3||1|
意志|いし|Kehendak, kemauan|3||2|
印象|いんしょう|Impresi, kesan|3||2|
調査|ちょうさ|Investigasi, penyelidikan|3||1|
使用|しよう|Pemakaian, penggunaan|3||1|
騒ぐ|さわぐ|Ribut, gaduh|3||3|
素敵|すてき|Fantastis|3||8|
あらゆる|あらゆる|Semua, segenap|3||7|
捕まえる|つかまえる|Menangkap|3||3|
捜す|さがす|Mencari yang hilang|3||3|
訓練|くんれん|Latihan|3||1|
越える|こえる|Melewati, menyeberangi|3||3|
偉い|えらい|Hebat, terhormat|3||10|
記録|きろく|Catatan, rekaman|3||1|
表現|ひょうげん|Ungkapan, curahan|3||1|
そろう|そろう|Lengkap, terkumpul|3||3|
預ける|あずける|Menitipkan, menyerahkan|3||3|
この前|このまえ|Tempo hari, baru-baru ini|3||2|
燃える|もえる|Terbakar, menyala|3||3|
土地|とち|Tanah, bumi|3||2|
育つ|そだつ|Membesar, tumbuh|3||3|
姿勢|しせい|Sikap tubuh, sikap|3||2|
感心|かんしん|Penghargaan, hormat|3||1|
香り|かおり|Semerbak, wangi|3||2|
下げる|さげる|Menurunkan|3||3|
防ぐ|ふせぐ|Mencegah, menangkal|3||3|
きつい|きつい|Berat, keras|3||10|
おっしゃる|おっしゃる|Berkata (hormat)|3||3|
メンバー|めんばー|Anggota|3||2|
いくらでも|いくらでも|Sebanyak yang diinginkan, berapa pun|3||5|
おかげ|おかげ|Berkat, jasa|3||2|
埋める|うめる|Mengubur, mengisi|3||3|
固まる|かたまる|Mengeras, mengental|3||3|
派手|はで|Mencolok, meriah|3||2|
本日|ほんじつ|Hari ini|3||2|
小〜|こ|Kecil|3||13|
秒|びょう|Detik, sekon|3||2|
教師|きょうし|Guru, pengajar|3||2|
主人|しゅじん|Suami sendiri, tuan rumah|3||2|
観察|かんさつ|Pengamatan|3||1|
目標|もくひょう|Sasaran, tujuan|3||2|
続き|つづき|Lanjutan, kelanjutan|3||2|
体力|たいりょく|Kekuatan fisik, stamina|3||2|
性|せい|Jenis, jenis kelamin|3||12|
ぶつける|ぶつける|Membenturkan, menabrakkan|3||3|
糸|いと|Benang|3||2|
言い出す|いいだす|Mulai berkata, mengemukakan|3||3|
正解|せいかい|Jawaban benar, jawaban yang tepat|3||1|
そのうえ|そのうえ|Selain itu|3||11|
実力|じつりょく|Kemampuan, kelayakan|3||2|
折れる|おれる|Patah, terlipat|3||3|
作品|さくひん|Karya|3||2|
自慢|じまん|Bercakap, menyia-nyiakan|3||1|
次々|つぎつぎ|Bertubi-tubi|3||5|
破る|やぶる|Merobek, melanggar|3||3|
感動|かんどう|Keterharuan, kekaguman|3||1|
主張|しゅちょう|Pendapat, klaim|3||1|
終了|しゅうりょう|Kesimpulan, konklusi|3||1|
生き物|いきもの|Makhluk hidup|3||2|
仲|なか|Hubungan, pertalian|3||2|
あちこち|あちこち|Sana-sini, di mana-mana|3||6|
浮く|うく|Mengapung|3||3|
最中|さいちゅう|Tengah-tengah, sedang (berlangsung)|3||2|
逃がす|にがす|Melepaskan, membebaskan|3||3|
男女|だんじょ|Pria dan wanita|3||2|
直前|ちょくぜん|Sesaat sebelum, tepat sebelum|3||2|
生える|はえる|Tumbuh (rambut, gigi, tanaman)|3||3|
生|なま|Mentah, segar|3||2|
個人|こじん|Individu, perorangan|3||2|
代表|だいひょう|Wakil|3||1|
最低|さいてい|Terburuk, buruk sekali|3||2|
実家|じっか|Rumah orang tua|3||2|
施設|しせつ|Fasilitas|3||1|
湧く|わく|Memancar, menyembur|3||3|
年間|ねんかん|Selama setahun, per tahun|3||2|
人数|にんずう|Jumlah orang|3||2|
親しい|したしい|Mesra, ramah|3||10|
割れる|われる|Pecah, terbelah|3||3|
生み出す|うみだす|Menciptakan|3||3|
稼ぐ|かせぐ|Mencari nafkah, memperoleh penghasilan|3||3|
重なる|かさなる|Bertumpuk, bertepatan|3||3|
増やす|ふやす|Menambah, memperbanyak|3||3|
鳴らす|ならす|Membunyikan|3||3|
内側|うちがわ|Sisi dalam|3||2|
預かる|あずかる|Menerima titipan, menjaga|3||3|
移す|うつす|Memindahkan, mengoperkan|3||3|
夢中|むちゅう|Asyik, khusyuk|3||2|
登場|とうじょう|Kemunculan, tampil|3||1|
感想|かんそう|Kesan, pendapat|3||2|
各〜|かく|Masing-masing|3||13|
約|やく|Kira-kira, kurang lebih|3||2|
倍|ばい|Kali lipat, dua kali lipat|3||2|
自分自身|じぶんじしん|Diri sendiri|3||2|
実|み|Buah, isi|3||2|
基本|きほん|Dasar, asas|3||2|
一生懸命|いっしょうけんめい|Sekuat tenaga, sungguh-sungguh|3||8|
大声|おおごえ|Suara keras|3||2|
材料|ざいりょう|Bahan|3||2|
昼間|ひるま|Siang, siang hari|3||2|
縛る|しばる|Mengikat|3||3|
上る|のぼる|Naik|5||3|
合図|あいず|Anggai, isyarat|3||1|
実験|じっけん|Percobaan, eksperimen|3||1|
禁止|きんし|Larangan|3||1|
計算|けいさん|Penghitungan|3||1|
尊敬|そんけい|Hormat|3||1|
そっくり|そっくり|Seperti pinang dibelah dua|3||8|
どのよう|どのよう|Bagaimana, seperti apa|3||9|
詰める|つめる|Mengisi, memenuhi|3||3|
理想|りそう|Ideal|3||2|
解ける|とける|Terpecahkan|3||3|
痛む|いたむ|Sakit, nyeri|3||3|
伺う|うかがう|Bertanya atau berkunjung (rendah hati)|3||3|
案外|あんがい|Di luar dugaan, ternyata|3||8|
引き受ける|ひきうける|Menerima tanggung jawab|3||3|
整理|せいり|Susunan, penyusunan|3||1|
日常|にちじょう|Kehidupan sehari-hari|3||2|
浅い|あさい|Cetek, dangkal|3||10|
前後|ぜんご|Sekitar, kira-kira|3||1|
向き合う|むきあう|Menghadapi, bergulat dengan|3||3|
癖|くせ|Kebiasaan (biasanya buruk)|3||2|
複数|ふくすう|Jamak, plural|3||2|
根|ね|Akar|3||2|
酔う|よう|Mabuk|3||3|
挙げる|あげる|Mengemukakan, menyebutkan (contoh)|3||3|
ポイント|ぽいんと|Poin, inti penting|3||2|
これら|これら|Ini semua, hal-hal ini|3||6|
もったいない|もったいない|Sayang (kalau terbuang), mubazir|3||10|
スピード|すぴーど|Kecepatan, kelajuan|3||2|
惜しい|おしい|Sayang, disayangkan|3||10|
割る|わる|Memecahkan, membagi|3||3|
指す|さす|Menunjuk|3||3|
調整|ちょうせい|Penyesuaian, pengaturan|3||1|
実行|じっこう|Pelaksanaan, penggarapan|3||1|
真ん中|まんなか|Pusat|3||2|
飽きる|あきる|Bosan, jemu|3||3|
自宅|じたく|Rumah sendiri|3||2|
乾く|かわく|Kering|3||3|
以降|いこう|Setelah, sejak|3||2|
服装|ふくそう|Pakaian, cara berpakaian|3||2|
上下|じょうげ|Atas dan bawah|3||1|
ぴったり|ぴったり|Pas sekali, tepat|3||1|
アメリカ|あめりか|Amerika Serikat|3||2|
しつこい|しつこい|Mendesak, berkeras|3||10|
かわいそう|かわいそう|Menyedihkan|3||8|
セット|せっと|Set, satu paket|3||1|
はるか|はるか|Jauh|3||8|
叱る|しかる|Memarahi|3||3|
今頃|いまごろ|Sekitar waktu ini, kira-kira sekarang|3||2|
表面|ひょうめん|Permukaan|3||2|
歓迎|かんげい|Sambutan, Selamat Datang|3||1|
家庭|かてい|Keluarga, famili|5||2|
疲れ|つかれ|Kelelahan|3||2|
前回|ぜんかい|Kali lalu, sebelumnya|3||2|
対する|たいする|Terhadap, menghadapi|3||14|
載る|のる|Dimuat, tercantum|3||3|
数字|すうじ|Angka|3||2|
申し上げる|もうしあげる|Menyampaikan (rendah hati)|3||3|
うっかり|うっかり|Tanpa sengaja, lengah|3||1|
キロ|きろ|Kilogram|3||2|
皮|かわ|Kulit|3||2|
期間|きかん|Masa|3||2|
発展|はってん|Perkembangan, pengembangan|3||1|
出会い|であい|Pertemuan|3||2|
重大|じゅうだい|Penting, nyata|3||8|
親子|おやこ|Orang tua dan anak|3||2|
教わる|おそわる|Diajari, belajar dari|3||3|
塗る|ぬる|Mengoleskan, mengecat|3||3|
身につける|みにつける|Menguasai, mempelajari, memperoleh (keterampilan)|3||9|
慰める|なぐさめる|Menghibur, menenangkan|3||3|
作り|つくり|Pembuatan, buatan|3||2|
引き出す|ひきだす|Mengambil, menarik|3||3|
代わり|かわり|Pengganti, ganti|3||2|
案|あん|Usulan, rencana|3||2|
指定|してい|Menetapkan, menyatakan|3||1|
出身|しゅっしん|Asal, berasal dari|3||2|
新鮮|しんせん|Baru, segar|3||2|
指導|しどう|Petunjuk, pendidikan|3||1|
一般的|いっぱんてき|Menyeluruh, umum|3||8|
載せる|のせる|Memuat, menaruh di atas|3||3|
分かれる|わかれる|Terbagi, terpisah|3||3|
表す|あらわす|Mengungkapkan, melambangkan|3||3|
賛成|さんせい|Persetujuan|3||1|
ケース|けーす|Bekas, kotak|3||2|
さまざま|さまざま|Beraneka ragam|3||8|
後半|こうはん|Paruh kedua, babak kedua|3||2|
最終|さいしゅう|Terakhir, final|3||2|
全国|ぜんこく|Seluruh negeri|3||2|
出席|しゅっせき|Kehadiran, menghadiri|3||1|
共通|きょうつう|Sama, bersama|3||1|
改める|あらためる|Memperbaiki, mengubah|3||3|
制限|せいげん|Batasan, pembatasan|3||1|
外出|がいしゅつ|Pergi, keluar|3||1|
減らす|へらす|Mengurangi|3||3|
設ける|もうける|Membentuk, membuka|3||3|
検討|けんとう|Pertimbangan|3||1|
〜向け|むけ|Ditujukan untuk|3||12|
中止|ちゅうし|Penghentian, pembatalan|3||1|
数年|すうねん|Beberapa tahun|3||2|
あたし|あたし|Aku (informal, cenderung feminin)|3||6|
占める|しめる|Menempati, mencakup bagian tertentu|3||3|
なめる|なめる|Menjilat, meremehkan|3||3|
撫でる|なでる|Mengelus|3||3|
身近|みぢか|Dekat, akrab|3||2|
程|ほど|Kadar, sejauh|3||2|
ポケット|ぽけっと|Saku, kocek|5||2|
ノック|のっく|Ketukan|3||1|
チーム|ちーむ|Tim|3||2|
顎|あご|Dagu|3||2|
サイズ|さいず|Ukuran|3||2|
気が付く|きがつく|Menyadari|3||9|
朝食|ちょうしょく|Sarapan|3||2|
回収|かいしゅう|Mengumpulkan kembali, menarik kembali|3||1|
喧嘩|けんか|Pertengkaran, perkelahian|3||1|
室内|しつない|Dalam ruangan|3||2|
後方|こうほう|Belakang|3||2|
動作|どうさ|Pemindahan, gerakan|3||1|
小声|こごえ|Suara pelan, bisikan|3||2|
羨ましい|うらやましい|Cemburu, dengki|3||10|
袖|そで|Lengan baju|3||2|
片方|かたほう|Salah satu (dari pasangan), sebelah|3||2|
互い|たがい|Saling|3||2|
屋上|おくじょう|Atap gedung|3||2|
大会|たいかい|Pertandingan, kompetisi|3||2|
まあまあ|まあまあ|Biasa saja|3||8|
前方|ぜんぽう|Depan, di depan|3||2|
嫌がる|いやがる|Enggan|3||3|
ガラス|がらす|Kaca|3||2|
針|はり|Jarum|3||2|
時刻|じこく|Waktu, jam|3||2|
髪の毛|かみのけ|Rambut|3||2|
滑る|すべる|Meluncur, berseluncur|3||3|
予想外|よそうがい|Tak terduga, di luar dugaan|3||2|
致す|いたす|Melakukan (rendah hati)|3||3|
なぜなら|なぜなら|Karena, sebab|3||11|
デザイン|でざいん|Desain, rancangan|3||1|
冷める|さめる|Menjadi dingin, mendingin|3||3|
腐る|くさる|Membusuk|3||3|
削る|けずる|Mengikis, kikis|3||3|
通り過ぎる|とおりすぎる|Melewati begitu saja|3||3|
憧れる|あこがれる|Mendambakan, mengagumi|3||3|
棒|ぼう|Tongkat, batang|3||2|
早速|さっそく|Cepat, segera|3||5|
再生|さいせい|Pemutaran (video, suara)|3||1|
冷える|ひえる|Menjadi dingin, kedinginan|3||3|
柄|がら|Motif, corak|3||2|
折る|おる|Melipat, mematahkan|3||3|
ファン|ふぁん|Penyuka, penggemar|3||2|
リーダー|りーだー|Ketua, pemimpin|3||2|
エネルギー|えねるぎー|Energi, tenaga|3||2|
治す|なおす|Menyembuhkan, mengobati|3||3|
この辺|このへん|Sekitar sini|3||2|
地味|じみ|Kosong, sederhana|3||2|
こぼす|こぼす|Menumpahkan|3||3|
こぼれる|こぼれる|Tumpah, tercecer|3||3|
倉庫|そうこ|Gudang|3||2|
〜士|し|Ahli atau pemegang profesi|3||12|
プロ|ぷろ|Profesional, karyawan|3||2|
〜書|しょ|Buku, dokumen|3||12|
咲く|さく|Berkembang, mekar|5||3|
策|さく|Rancangan, rencana|3||2|
ずるい|ずるい|Curang, tidak adil|3||10|
患者|かんじゃ|Pasien|3||2|
毛|け|Rambut, bulu|3||2|
怒鳴る|どなる|Membentak, berteriak marah|3||3|
たまる|たまる|Menumpuk, terkumpul|3||3|
グラス|ぐらす|Gelas|3||2|
ちっとも|ちっとも|Sama sekali (tidak), sedikit pun (tidak)|3||5|
早め|はやめ|Lebih awal dari biasanya|3||2|
鳴く|なく|Bersuara (hewan), berkicau|5||3|
餌|えさ|Pakan hewan, umpan|3||2|
上空|じょうくう|Langit, angkasa tinggi|3||2|
作り出す|つくりだす|Membentuk, membuat|3||3|
着替え|きがえ|Ganti pakaian, pakaian ganti|3||1|
飼う|かう|Memelihara (hewan)|3||3|
絞る|しぼる|Memeras, mempersempit|3||3|
当日|とうじつ|Pada hari yang bersangkutan|3||2|
汚す|よごす|Mengotori, menodai|3||3|
押し込む|おしこむ|Menjejalkan, memasukkan paksa|3||3|
誘い|さそい|Ajakan, undangan|3||2|
看板|かんばん|Baliho|3||2|
贈る|おくる|Memberi (hadiah), menghadiahkan|3||3|
億|おく|Seratus juta|3||2|
締める|しめる|Mengencangkan, mengikat|5||3|
ベンチ|べんち|Bangku|3||2|
内緒|ないしょ|Rahasia, diam-diam|3||2|
憧れ|あこがれ|Kekaguman, dambaan|3||2|
切り替える|きりかえる|Mengganti, mengalihkan|3||3|
医師|いし|Dokter|3||2|
列|れつ|Baris|3||2|
あふれる|あふれる|Meluap, penuh dengan|3||3|
〜流|りゅう|Gaya, aliran|3||12|
潰れる|つぶれる|Remuk, hancur|3||3|
昼食|ちゅうしょく|Makan siang|3||2|
にっこり|にっこり|Tersenyum manis|3||1|
ようこそ|ようこそ|Selamat datang|3||5|
大型|おおがた|Besar, berukuran besar|3||2|
帰宅|きたく|Pulang ke rumah|3||1|
同時|どうじ|Waktu yang sama, bersamaan|3||2|
進行|しんこう|Maju, perkembangan|3||1|
曲げる|まげる|Membengkokkan, menekuk|3||3|
マンション|まんしょん|Apartemen, flat|3||2|
あれこれ|あれこれ|Ini itu, macam-macam|3||6|
掘る|ほる|Menggali|3||3|
向き|むき|Arah, cocok untuk|3||2|
話し合い|はなしあい|Perbincangan, perundingan|3||2|
知り合う|しりあう|Berkenalan, saling kenal|3||3|
言い返す|いいかえす|Menjawab balik, membantah|3||3|
蓋|ふた|Tudung, tutup|3||2|
支払う|しはらう|Membayar|3||3|
取り囲む|とりかこむ|Mengepung, mengelilingi|3||3|
決まり|きまり|Peraturan, aturan|3||2|
夕飯|ゆうはん|Makan malam|5||2|
何かと|なにかと|Dalam berbagai hal, macam-macam|3||5|
破れる|やぶれる|Robek, sobek|3||3|
一〜|ひと|Satu kali atau satu bagian|3||13|
方角|ほうがく|Arah mata angin|3||2|
取り込む|とりこむ|Memasukkan, membawa ke dalam|3||3|
合格|ごうかく|Lulus ujian, kelulusan|3||1|
スタート|すたーと|Mulai|3||1|
段|だん|Anak tangga|3||2|
泡|あわ|Busa|3||2|
損|そん|Kerugian, rugi|3||2|
高速|こうそく|Berkecepatan tinggi, cepat|3||8|
紐|ひも|Tali|3||2|
集合|しゅうごう|Berkumpul, berhimpun|3||1|
アドバイス|あどばいす|Advis, nasihat|3||1|
不要|ふよう|Tidak perlu, tidak dibutuhkan|3||2|
止む|やむ|Berhenti, reda|3||3|
優勝|ゆうしょう|Juara, kemenangan kejuaraan|3||1|
凍る|こおる|Membeku|3||3|
招待|しょうたい|Undangan, mengundang|3||1|
非|ひ|Non-, tidak|3||2|
一晩|ひとばん|Satu malam|3||2|
キッチン|きっちん|Dapur|3||2|
ふらふら|ふらふら|Sempoyongan, limbung|3||1|
演奏|えんそう|Memainkan, memainkan musik|3||1|
差し上げる|さしあげる|Memberikan (rendah hati)|3||3|
滞在|たいざい|Menginap, tinggal sementara|3||1|
各地|かくち|Berbagai tempat, seluruh daerah|3||2|
国内|こくない|Dalam negeri|3||2|
順番|じゅんばん|Giliran|3||2|
交流|こうりゅう|Pertukaran|3||1|
向かい合う|むかいあう|Berhadapan|3||3|
放送|ほうそう|Siaran|3||1|
毎回|まいかい|Setiap kali|3||5|
または|または|Atau|3||11|
ピンク|ぴんく|Merah muda, merah jambu|3||2|
太る|ふとる|Menjadi gemuk, naik berat badan|3||3|
箇所|かしょ|Tempat|3||2|
余る|あまる|Sisa, berlebih|3||3|
観客|かんきゃく|Penonton|3||2|
企業|きぎょう|Perusahaan|3||2|
〜製|せい|Buatan, terbuat dari|3||12|
がっかり|がっかり|Kecewa, patah semangat|3||1|
再|さい|Re-, kembali|3||9|
生まれ|うまれ|Kelahiran, asal kelahiran|3||2|
束|たば|Bundel|3||2|
留める|とめる|Mengencangkan, menyematkan|3||3|
機関|きかん|Institusi|3||2|
語|ご|Kata|3||2|
ストレス|すとれす|Stres|3||2|
ヒント|ひんと|Petunjuk, isyarat|3||2|
単位|たんい|Satuan|3||2|
副|ふく|Wakil, pembantu|3||2|
上品|じょうひん|Elok, bergaya|3||8|
一段|いちだん|Satu tingkat, satu anak tangga|3||5|
〜通|つう|Penghitung surat|3||12|
跳ぶ|とぶ|Melompat|3||3|
共|とも|Termasuk, beserta|3||2|
バッグ|ばっぐ|Tas|3||2|
〜寺|じ|Kuil Buddha|3||12|
基礎|きそ|Dasar, fondasi|3||2|
訪問|ほうもん|Kunjungan|3||1|
はめる|はめる|Memakai, mengenakan (cincin, sarung tangan)|3||3|
衣服|いふく|Pakaian|3||2|
番組|ばんぐみ|Acara televisi atau radio|3||2|
翌朝|よくあさ|Keesokan paginya|3||2|
食欲|しょくよく|Nafsu makan, selera|3||2|
持ち帰る|もちかえる|Membawa pulang|3||3|
サボる|さぼる|Membolos, bermalas-malasan|3||3|
タイトル|たいとる|Judul|3||2|
アップ|あっぷ|Mengunggah, unggah|3||1|
マーク|まーく|Tanda, lambang|3||1|
エンジン|えんじん|Mesin, motor|3||2|
区|く|Distrik|3||2|
関心|かんしん|Minat, ketertarikan|3||2|
正|せい|Benar, positif|3||2|
当たり|あたり|Pukulan, kena|3||2|
ワイン|わいん|Anggur|3||2|
コース|こーす|Kursus, program studi|3||2|
測る|はかる|Mengukur|3||3|
飾り|かざり|Hiasan, perhiasan|3||2|
小型|こがた|Mini|3||2|
区別|くべつ|Membedakan, pembedaan|3||1|
気の毒|きのどく|Kasihan, malang|3||8|
〜頭|とう|Penghitung hewan besar|3||12|
リスト|りすと|Daftar|3||2|
フランス|ふらんす|Prancis, Perancis|3||2|
一流|いちりゅう|Kelas satu, terkemuka|3||2|
吠える|ほえる|Menggonggong|3||3|
図|ず|Diagram|3||2|
記念|きねん|Peringatan|3||1|
原|はら|Bidang, padang|3||2|
言語|げんご|Bahasa, ucapan|3||2|
だらしない|だらしない|Tidak rapi, tidak disiplin|3||10|
汚れ|よごれ|Titik, kotoran|3||2|
待ち合わせ|まちあわせ|Janji bertemu, pertemuan|3||2|
ゴール|ごーる|Gol|3||1|
高価|こうか|Mahal|3||2|
枯れる|かれる|Layu, mati (tanaman)|3||3|
見物|けんぶつ|Melihat-lihat, bertamasya|3||1|
流行|りゅうこう|Mode|3||1|
向かい|むかい|Seberang, depan|3||2|
掻く|かく|Menggaruk|3||3|
ドラマ|どらま|Drama, serial televisi|3||2|
世紀|せいき|Abad, kurun|3||2|
生まれ変わる|うまれかわる|Terlahir kembali, bereinkarnasi|3||3|
写る|うつる|Terpotret, terproyeksi|3||3|
裏側|うらがわ|Belakang|3||2|
正常|せいじょう|Normal|3||2|
学年|がくねん|Tahun, kelas|3||2|
〜所|しょ|Tempat, kantor|3||12|
別々|べつべつ|Terpisah, masing-masing|3||2|
お目にかかる|おめにかかる|Bertemu, menemui|3||9|
回数|かいすう|Frekuensi, jumlah kali|3||2|
工夫|くふう|Akal, upaya kreatif|3||1|
金持ち|かねもち|Orang kaya|3||2|
青空|あおぞら|Langit biru|3||2|
受験|じゅけん|Mengikuti ujian (masuk)|3||1|
プログラム|ぷろぐらむ|Program|3||1|
くさい|くさい|Berbau tidak sedap|3||10|
研究所|けんきゅうじょ|Lembaga penelitian, laboratorium|3||2|
小鳥|ことり|Burung kecil|3||2|
貧乏|びんぼう|Susah, miskin|3||1|
帯|おび|Ikat pinggang, sabuk|3||2|
伝言|でんごん|Pesan|3||1|
汁|しる|Sup, sop|3||2|
建つ|たつ|Berdiri, didirikan|3||3|
スケジュール|すけじゅーる|Jadwal|3||2|
明ける|あける|Fajar tiba, berakhir|3||3|
最新|さいしん|Terbaru, terkini|3||2|
たいてい|たいてい|Biasanya|3||2|
宣伝|せんでん|Promosi|3||1|
お辞儀|おじぎ|Tunduk|3||1|
走り回る|はしりまわる|Berlari ke sana kemari|3||3|
網|あみ|Jaring|3||2|
不〜|ふ|Tidak, tanpa|3||13|
急ぎ|いそぎ|Terburu-buru, mendesak|3||2|
建設|けんせつ|Pembangunan, konstruksi|3||1|
貧しい|まずしい|Miskin|3||10|
通りかかる|とおりかかる|Kebetulan lewat|3||3|
ストップ|すとっぷ|Berhenti, penghentian|3||1|
ベスト|べすと|Terbaik|3||2|
巻|かん|Jilid, gulungan|3||2|
自動車|じどうしゃ|Mobil, otomobil|5||2|
テーマ|てーま|Topik, tema|3||2|
専門家|せんもんか|Ahli, pakar|3||2|
年寄り|としより|Orang lanjut usia|3||2|
性別|せいべつ|Jenis kelamin, seks|3||2|
各国|かっこく|Setiap negara, berbagai negara|3||2|
あくび|あくび|Kuap|3||2|
申請|しんせい|Permohonan, pengajuan|3||1|
緩い|ゆるい|Longgar, kendur|3||10|
夕日|ゆうひ|Matahari terbenam|3||2|
ドイツ|どいつ|Jerman|3||2|
敬語|けいご|Bahasa hormat, ragam sopan|3||2|
進歩|しんぽ|Kemajuan, perkembangan|3||1|
痩せる|やせる|Menjadi kurus, kurus|3||3|
二十歳|はたち|Dua puluh tahun|5||2|
感激|かんげき|Keharuan, kesan mendalam|3||1|
留守番|るすばん|Menjaga rumah|3||1|
繰り返し|くりかえし|Pengulangan, ulangan|3||5|
ガス|がす|Gas|3||2|
経由|けいゆ|Melalui, via|3||1|
襟|えり|Kerah|3||2|
包み|つつみ|Parsel|3||2|
一人一人|ひとりひとり|Masing-masing orang|3||2|
さらさら|さらさら|Halus dan kering, lembut (rambut)|3||1|
絵画|かいが|Lukisan|3||2|
期|き|Masa, tempoh|3||2|
デザート|でざーと|Disert, pencuci mulut|3||2|
カバー|かばー|Penutup, pelindung|3||1|
覚める|さめる|Terbangun, menjadi sadar|3||3|
政治家|せいじか|Politikus, politisi|3||2|
投げ捨てる|なげすてる|Membuang, menyingkirkan|3||3|
増加|ぞうか|Naik, membesarkan|3||1|
車内|しゃない|Di dalam kendaraan (kereta, bus)|3||2|
コーナー|こーなー|Sudut, penjuru|3||2|
踊り|おどり|Tari|4||2|
〜軒|けん|Penghitung rumah atau toko|4||12|
持ち歩く|もちあるく|Membawa-bawa, membawa ke mana-mana|3||3|
細長い|ほそながい|Panjang dan ramping|3||10|
来〜|らい|Yang akan datang|3||13|
まぶしい|まぶしい|Menyilaukan|3||10|
観光|かんこう|Pelancongan, turisme|3||1|
この頃|このごろ|Belakangan ini, akhir-akhir ini|4||2|
カット|かっと|Potong rambut|3||1|
競争|きょうそう|Persaingan, kompetisi|4||1|
応用|おうよう|Penggunaan, aplikasi|3||1|
祝い|いわい|Pesta, perayaan|3||2|
拝見|はいけん|Melihat (merendahkan diri)|4||1|
募集|ぼしゅう|Rekrutmen, perekrutan|3||1|
学習|がくしゅう|Mempelajari, belajar|3||1|
長時間|ちょうじかん|Waktu yang lama, berjam-jam|3||2|
無料|むりょう|Gratis, cuma-cuma|3||2|
大小|だいしょう|Ukuran|3||2|
召し上がる|めしあがる|Makan atau minum (hormat)|4||3|
採る|とる|Mempekerjakan, merekrut|3||3|
当|とう|Ini, yang bersangkutan|3||2|
アウト|あうと|Keluar, gugur|3||2|
うろうろ|うろうろ|Berkeliaran, mondar-mandir|3||1|
かじる|かじる|Menggigit sedikit, mengerat|3||3|
〜放題|ほうだい|Bebas sesuka hati|3||12|
建築|けんちく|Arsitektur, ilmu bangunan|3||1|
沿い|ぞい|Sepanjang, di sepanjang|3||9|
ぐっすり|ぐっすり|Nyenyak (tidur)|3||5|
どっと|どっと|Serentak (tawa, sorak)|3||5|
少数|しょうすう|Segelintir|3||2|
大部分|だいぶぶん|Sebagian besar, kebanyakan|3||2|
分類|ぶんるい|Klasifikasi|3||1|
的|まと|Sasaran, target|3||2|
清潔|せいけつ|Bersih, higienis|3||2|
北海道|ほっかいどう|Hokkaido|3||2|
恋しい|こいしい|Dirindukan, merindukan|3||10|
盛ん|さかん|Maju pesat, populer|4||8|
参考|さんこう|Rujukan, acuan|3||2|
市内|しない|Dalam kota|3||2|
休める|やすめる|Mengistirahatkan|3||3|
泊める|とめる|Memberi tempat menginap|3||3|
見送り|みおくり|Pengantaran (kepergian)|3||2|
同席|どうせき|Kehadiran bersama, duduk bersama|3||1|
乾燥|かんそう|Pengeringan, kekeringan|3||1|
センター|せんたー|Pusat|3||2|
だるい|だるい|Sedih, lesu|3||10|
コミュニケーション|こみゅにけーしょん|Komunikasi|3||2|
中間|ちゅうかん|Tengah|3||2|
食後|しょくご|Setelah makan|3||2|
印刷|いんさつ|Tulisan, pencetakan|3||1|
主要|しゅよう|Utama|3||8|
注意深い|ちゅういぶかい|Teliti, cermat|3||10|
間隔|かんかく|Lat, selang|3||2|
故障|こしょう|Kerusakan, gangguan mesin|4||1|
感情的|かんじょうてき|Emosional|3||8|
発売|はつばい|Penjualan, perilisan|3||1|
組み立てる|くみたてる|Merakit|3||3|
減少|げんしょう|Penurunan, kejatuhan|3||1|
支払い|しはらい|Pembayaran|3||2|
順|じゅん|Urutan, giliran|3||2|
インタビュー|いんたびゅー|Wawancara|3||1|
混雑|こんざつ|Kepadatan, keramaian|3||1|
〜料|りょう|Biaya, ongkos|3||12|
インド|いんど|India|3||2|
実物|じつぶつ|Barang asli, benda sebenarnya|3||2|
ビジネス|びじねす|Bisnis, usaha|3||2|
県|けん|Prefektur|3||2|
費|ひ|Biaya|3||9|
診断|しんだん|Diagnosis|3||1|
〜末|まつ|Akhir suatu periode|3||12|
経済的|けいざいてき|Jimat, ekonomi|3||8|
ためる|ためる|Menimbun, menabung|3||3|
リビング|りびんぐ|Ruang keluarga|3||2|
国際|こくさい|Internasional, Mancanegara|4||2|
基づく|もとづく|Didasarkan pada, berdasarkan|3||3|
双子|ふたご|Kembar|3||2|
ロープ|ろーぷ|Tali|3||2|
ばら|ばら|Bunga mawar|3||2|
課|か|Pelajaran|3||2|
無し|なし|Tanpa, ketiadaan|3||2|
ご存じ|ごぞんじ|Tahu (hormat)|3||2|
担任|たんにん|Guru wali kelas|3||1|
上級|じょうきゅう|Tingkat atas, tingkat lanjut|3||2|
パーセント|ぱーせんと|Persen|3||2|
革|かわ|Kulit|3||2|
秘書|ひしょ|Sekretaris, katib|3||2|
研究室|けんきゅうしつ|Laboratorium|4||2|
出入り口|でいりぐち|Pintu keluar masuk|3||2|
液|えき|Cairan|3||2|
レシピ|れしぴ|Resep|3||2|
ロビー|ろびー|Dewan, lobi|3||2|
部品|ぶひん|Bagian, ahli|3||2|
ロック|ろっく|Musik rock|3||2|
プリント|ぷりんと|Selebaran, lembar cetak|3||1|
人体|じんたい|Bentuk, rangka|3||2|
返信|へんしん|Reaksi, balasan|3||1|
グラウンド|ぐらうんど|Lapangan, stadion|3||2|
応答|おうとう|Jawaban|3||1|
反〜|はん|Anti, menentang|3||13|
編む|あむ|Rajut, merajut|3||3|
多め|おおめ|Agak banyak, lebih banyak|3||2|
連絡先|れんらくさき|Kontak, alamat atau nomor yang dapat dihubungi|3||2|
ゴム|ごむ|Karet|3||2|
迷子|まいご|Anak hilang, orang tersesat|3||2|
塾|じゅく|Bimbel|3||2|
山道|やまみち|Jalan gunung|3||2|
可|か|Boleh, dapat diterima|3||2|
正門|せいもん|Gerbang utama|3||2|
花束|はなたば|Buket|3||2|
お宅|おたく|Rumah atau keluarga Anda (sopan), Anda|4||2|
ばらばら|ばらばら|Terpisah-pisah|3||9|
名刺|めいし|Kartu nama|3||2|
持ち物|もちもの|Barang milik, barang bawaan|3||2|
ストーリー|すとーりー|Cerita, kisah|3||2|
一人暮らし|ひとりぐらし|Hidup sendiri|3||2|
沸騰|ふっとう|Mendidih, pendidihan|3||1|
クリーム|くりーむ|Krim, rum|3||2|
洗濯物|せんたくもの|Cucian|3||2|
掲示板|けいじばん|Papan pengumuman|3||2|
入力|にゅうりょく|Masukan|3||1|
送信|そうしん|Pengiriman pesan atau data|3||1|
西洋|せいよう|Barat, West|4||2|
昨年|さくねん|Tahun lalu|3||2|
芝生|しばふ|Halaman rumput, rumput|3||2|
どきどき|どきどき|Berdebar-debar|3||1|
ごちそう|ごちそう|Hidangan istimewa|3||1|
ぶらぶら|ぶらぶら|Berjalan-jalan santai, berkeliaran|3||1|
主婦|しゅふ|Ibu rumah tangga, suri rumah|3||2|
ランチ|らんち|Makan siang|3||2|
アナウンス|あなうんす|Pengumuman, deklarasi|3||1|
学期|がっき|Semester|3||2|
ご覧になる|ごらんになる|Melihat, menyaksikan|3||9|
おしゃれ|おしゃれ|Bergaya, segak|3||1|
家庭教師|かていきょうし|Pelatih, pengasuh|3||2|
人工|じんこう|Buatan, tiruan|3||2|
未〜|み|Belum|3||13|
ミリ|みり|Milimeter|3||2|
サークル|さーくる|Kumpulan, kelompok|3||2|
出勤|しゅっきん|Berangkat kerja, masuk kerja|3||1|
退学|たいがく|Putus sekolah, drop out|3||1|
論文|ろんぶん|Makalah ilmiah, tesis|3||2|
申し訳|もうしわけ|Permintaan maaf, alasan|3||2|
レンズ|れんず|Lensa, kanta|3||2|
おかず|おかず|Lauk-pauk|3||2|
ペットボトル|ぺっとぼとる|Botol plastik|3||2|
持参|じさん|Membawa serta|3||1|
好物|こうぶつ|Makanan kesukaan|3||2|
録音|ろくおん|Rekaman|3||1|
ハンドル|はんどる|Setir, kemudi|3||2|
サラリーマン|さらりーまん|Karyawan kantoran, pegawai bergaji|3||2|
広告|こうこく|Iklan, reklame|3||1|
トレーニング|とれーにんぐ|Latihan|3||1|
花壇|かだん|Hamparan bunga, petak bunga|3||2|
商店|しょうてん|Toko, kedai|3||2|
愛用|あいよう|Favorit, biasa dipakai|3||1|
役所|やくしょ|Kantor pemerintah|3||2|
キャンセル|きゃんせる|Pembatalan|3||1|
無効|むこう|Batal|3||2|
ファッション|ふぁっしょん|Mode|3||2|
アクセス|あくせす|Akses|3||1|
骨折|こっせつ|Patah tulang|3||1|
乾かす|かわかす|Mengeringkan|3||3|
線路|せんろ|Rel, rel kereta|3||2|
調味料|ちょうみりょう|Bumbu|3||2|
欠席|けっせき|Ketidakhadiran|3||1|
名字|みょうじ|Nama keluarga|3||2|
延ばす|のばす|Memperpanjang, menunda|3||3|
支給|しきゅう|Pemberian, pembayaran tunjangan|3||1|
インク|いんく|Tinta|3||2|
鉄道|てつどう|Jalur kereta api, perkeretaapian|3||2|
清掃|せいそう|Pencucian, pembersihan|3||1|
新入生|しんにゅうせい|Murid baru, mahasiswa baru|3||2|
ダイエット|だいえっと|Diet|3||1|
イタリア|いたりあ|Itali, Italia|3||2|
満点|まんてん|Nilai penuh, nilai sempurna|3||2|
開店|かいてん|Pembukaan toko (hari itu)|3||1|
一位|いちい|Peringkat pertama, juara satu|3||2|
用紙|ようし|Formulir, borang|3||2|
換える|かえる|Menukar|3||3|
それだけ|それだけ|Sebanyak itu, hanya itu|3||5|
芸術家|げいじゅつか|Seniman, artis|3||2|
ブレーキ|ぶれーき|Rem|3||2|
乗り物|のりもの|Kendaraan|4||2|
製品|せいひん|Hasil, pengeluaran|3||2|
最上|さいじょう|Paling atas, tertinggi|3||2|
回り|まわり|Pusingan, putaran|3||2|
くたびれる|くたびれる|Lelah, capek|3||3|
ドル|どる|Dolar|3||2|
受かる|うかる|Lulus|3||3|
新型|しんがた|Tipe baru, model baru|3||2|
札|さつ|Uang kertas|3||2|
一回り|ひとまわり|Pusingan, bulatan|3||1|
サンプル|さんぷる|Contoh, sampel|3||2|
芝|しば|Rumput, tanah berumput|3||2|
面倒臭い|めんどうくさい|Merepotkan|3||10|
医学|いがく|Kedokteran|4||2|
取り消す|とりけす|Membatalkan, menarik kembali|3||3|
水道|すいどう|Air ledeng, saluran air|4||2|
低|てい|Rendah|3||9|
市長|しちょう|Wali kota|3||2|
不規則|ふきそく|Tidak teratur|3||2|
オーバー|おーばー|Berlebihan, dibesar-besarkan|4||1|
チャレンジ|ちゃれんじ|Tantangan|3||1|
アルバム|あるばむ|Album|3||2|
追い抜く|おいぬく|Menyalip, melampaui|3||3|
応募|おうぼ|Melamar, mendaftar untuk seleksi|3||1|
ロケット|ろけっと|Roket|3||2|
飲食店|いんしょくてん|Restoran, rumah makan|3||2|
衣類|いるい|Pakaian|3||2|
かき混ぜる|かきまぜる|Mengaduk, mencampur|3||3|
生活費|せいかつひ|Biaya hidup|3||2|
通学|つうがく|Pergi ke sekolah, berangkat sekolah|3||1|
見本|みほん|Contoh, sampel|3||2|
返却|へんきゃく|Kembali, pemulihan|3||1|
屋外|おくがい|Luar|3||2|
木の葉|このは|Daun|3||2|
コイン|こいん|Keping, kepingan|3||2|
オーダー|おーだー|Pesanan|3||1|
あちらこちら|あちらこちら|Di sana-sini|3||8|
閉店|へいてん|Tutup toko|3||1|
言い直す|いいなおす|Mengucapkan kembali, meralat ucapan|3||3|
会員|かいいん|Anggota|3||2|
火災|かさい|Kebakaran|3||2|
記入|きにゅう|Pengisian, pencatatan|3||1|
食品|しょくひん|Makanan, pangan|3||2|
停車|ていしゃ|Berhenti (kendaraan)|3||1|
司会|しかい|Pembawa acara|3||1|
クラスメート|くらすめーと|Teman sekelas|3||2|
オフ|おふ|Mati (sakelar)|3||2|
タイヤ|たいや|Ban|3||2|
ボトル|ぼとる|Botol|3||2|
一泊|いっぱく|Menginap satu malam|3||1|
スマート|すまーと|Langsing, ramping|3||8|
東側|ひがしがわ|Sisi timur|3||2|
レッスン|れっすん|Pelajaran|3||2|
カーブ|かーぶ|Lengkungan, lengkok|3||1|
待ち合わせる|まちあわせる|Janjian bertemu, bertemu di tempat yang dijanjikan|3||3|
木の実|このみ|Kacang|3||2|
免許|めんきょ|Lisensi|3||1|
延期|えんき|Penundaan|3||1|
一部分|いちぶぶん|Sebagian, satu bagian|3||2|
パンフレット|ぱんふれっと|Brosur|3||2|
暗記|あんき|Menghafal|3||1|
銀座|ぎんざ|Ginza (kawasan Tokyo)|3||2|
定期|ていき|Berkala, reguler|3||2|
愛着|あいちゃく|Sayang, kasih sayang|3||2|
作り直す|つくりなおす|Membuat ulang, membangun kembali|3||3|
府|ふ|Prefektur|3||2|
ステーキ|すてーき|Bistik, steik|4||2|
ドリンク|どりんく|Minuman|3||2|
そのほか|そのほか|Selebihnya|3||9|
観|かん|Pandangan tentang, cara pandang|3||2|
科目|かもく|Mata pelajaran, mata kuliah|3||2|
〜泊|はく|Hitungan malam menginap|3||12|
カメラマン|かめらまん|Kamerawan, kameramen|3||2|
引っ掛ける|ひっかける|Menyangkutkan, menggait|3||3|
電灯|でんとう|Lampu|4||2|
湿気|しっけ|Kelembapan|3||2|
通行|つうこう|Lalu lintas, melintas|3||1|
交通|こうつう|Lalu lintas|4||2|
おいて|おいて|Di, pada|3||9|
込み|こみ|Termasuk …, sudah termasuk|3||2|
翌年|よくねん|Tahun berikutnya|3||2|
〜ら|ら|Penanda jamak (orang)|3||12|
からから|からから|Kering, haus|3||5|
冷凍|れいとう|Pembekuan, pendinginan|3||1|
日時|にちじ|Tanggal dan waktu|3||2|
アジア|あじあ|Asia|4||2|
あっちこっち|あっちこっち|Ke sana kemari|3||8|
試食|ししょく|Mencicipi makanan|3||1|
首相|しゅしょう|Perdana menteri|3||2|
取っ手|とって|Pegangan|3||2|
クイズ|くいず|Kuis|3||2|
車椅子|くるまいす|Kursi roda|3||2|
快晴|かいせい|Cerah|3||2|
縮小|しゅくしょう|Pengecilan, pengurangan skala|3||1|
中級|ちゅうきゅう|Tingkat menengah|3||2|
券|けん|Karcis, tiket|3||2|
プラスチック|ぷらすちっく|Plastik|3||2|
カロリー|かろりー|Kalori|3||2|
支店|してん|Cabang, kantor cabang|3||2|
ぐらぐら|ぐらぐら|Bergoyang tidak stabil|3||1|
体操|たいそう|Senam, gimnastik|3||1|
点く|つく|Menyala|4||3|
〜帳|ちょう|Buku catatan|3||12|
炒める|いためる|Menumis|3||3|
父母|ふぼ|Ayah dan ibu, orang tua|3||2|
入社|にゅうしゃ|Masuk perusahaan, mulai bekerja di perusahaan|3||1|
原料|げんりょう|Bahan baku|3||2|
空き地|あきち|Tanah kosong, lahan kosong|3||2|
おいでになる|おいでになる|Datang, pergi, berada (hormat)|4||3|
介護|かいご|Perawatan lansia, pengasuhan|3||1|
申し込み|もうしこみ|Pendaftaran, pengajuan permohonan|3||2|
とんとん|とんとん|Seimbang, impas|3||5|
洋|よう|Asing, Barat|3||2|
点ける|つける|Menyalakan|3||3|
スタンド|すたんど|Tribun|3||2|
目覚まし|めざまし|Jam weker|3||2|
ペンキ|ぺんき|Cat|3||2|
ガソリン|がそりん|Bensin|4||2|
割り|わり|Rasio, perbandingan|3||2|
実習|じっしゅう|Praktik lapangan, pelatihan langsung|3||1|
車道|しゃどう|Jalan|3||2|
短気|たんき|Kemarahan, kekesalan|3||2|
館内|かんない|Di dalam gedung (perpustakaan, museum, bioskop)|3||2|
厳禁|げんきん|Larangan, pencegahan|3||1|
受け取り|うけとり|Sambutan, penerima|3||2|
チェンジ|ちぇんじ|Perubahan, penukaran|3||1|
横断|おうだん|Lintasan, menyeberang|3||1|
工業|こうぎょう|Industri|4||2|
公共|こうきょう|Umum|3||2|
早退|そうたい|Pulang lebih awal|3||1|
暖房|だんぼう|Pemanas ruangan|4||1|
外食|がいしょく|Makan di luar|3||1|
アンケート|あんけーと|Angket, kuesioner|3||2|
かゆい|かゆい|Gatal|3||10|
空席|くうせき|Kursi kosong|3||2|
ぺらぺら|ぺらぺら|Fasih berbicara|3||1|
町内|ちょうない|Lingkungan, kawasan permukiman|3||2|
半々|はんはん|Separuh-separuh, sama rata|3||2|
注|ちゅう|Catatan, nota|3||2|
振り込む|ふりこむ|Mentransfer uang, menyetor ke rekening|3||3|
ホスト|ほすと|Pembawa acara, tuan rumah|3||2|
ぺこぺこ|ぺこぺこ|Sangat lapar|3||1|
不動産|ふどうさん|Lahan yasan, real estat|3||2|
降り出す|ふりだす|Mulai turun (hujan, salju)|3||3|
四季|しき|Empat musim|3||2|
降り続く|ふりつづく|Terus turun (hujan, salju)|3||3|
ろうそく|ろうそく|Lilin|3||2|
ルーム|るーむ|Bilik, kamar|3||2|
美容|びよう|Kecantikan, perawatan kecantikan|3||2|
飲食|いんしょく|Makanan dan minuman|3||1|
大家|おおや|Pemilik rumah sewa atau kos|3||2|
フロント|ふろんと|Resepsionis, meja depan|3||2|
煮物|にもの|Hidangan yang dimasak dengan kuah berbumbu|3||2|
結集|けっしゅう|Berkumpul, menghimpun kekuatan|3||1|
講演|こうえん|Ceramah, kuliah umum|3||1|
中古|ちゅうこ|Bekas|3||2|
書き直す|かきなおす|Menulis ulang|3||3|
問い合わせ|といあわせ|Pertanyaan, permintaan informasi|3||2|
スピーチ|すぴーち|Pidato, sambutan|3||2|
学科|がっか|Mata pelajaran, mata kuliah|3||2|
初級|しょきゅう|Tingkat pemula, tingkat dasar|3||2|
マラソン|まらそん|Maraton|3||2|
ブラシ|ぶらし|Sikat, berus|3||2|
洒落|しゃれ|Bergurau, jenaka|3||2|
ふるさと|ふるさと|Kampung halaman|3||2|
レンジ|れんじ|Oven gelombang mikro|3||2|
クラシック|くらしっく|Musik klasik|3||8|
掃く|はく|Menyapu|3||3|
通勤|つうきん|Pulang-pergi kerja|3||1|
ラッシュ|らっしゅ|Jam sibuk|3||1|
新聞紙|しんぶんし|Kertas koran|3||2|
キロメートル|きろめーとる|Kilometer|3||2|
ガイド|がいど|Pramuwisata, pemandu wisata|3||1|
アレルギー|あれるぎー|Alergi|3||2|
売り切れる|うりきれる|Habis terjual|3||3|
けち|けち|Pelit|3||2|
ファスナー|ふぁすなー|Ritsleting|3||2|
呼びかける|よびかける|Mengimbau, menyerukan|3||3|
実用|じつよう|Kegunaan praktis|3||2|
空き家|あきや|Rumah kosong|3||2|
翌〜|よく|Periode berikutnya|3||13|
入試|にゅうし|Ujian masuk|3||2|
国立|こくりつ|Nasional, negeri|3||2|
用品|ようひん|Alat, peralatan|3||2|
満員|まんいん|Penuh sesak, tiket habis|3||2|
中旬|ちゅうじゅん|Pertengahan bulan (tanggal 11–20)|3||2|
カタログ|かたろぐ|Katalog|3||2|
受け入れ|うけいれ|Penerimaan|3||2|
クリーニング|くりーにんぐ|Pencucian, pembersihan|3||2|
時給|じきゅう|Upah per jam, gaji per jam|3||2|
連休|れんきゅう|Libur beruntun|3||2|
やった|やった|Hore|3||4|
ユーモア|ゆーもあ|Humor, kelakar|3||2|
〜おき|おき|Setiap selang waktu|3||12|
飲料|いんりょう|Minuman|3||2|
ショッピング|しょっぴんぐ|Belanja|3||1|
学部|がくぶ|Fakultas|3||2|
御覧|ごらん|Melihat (hormat)|3||2|
和菓子|わがし|Kue tradisional Jepang|3||2|
物価|ぶっか|Tingkat harga barang|3||2|
現れ|あらわれ|Wujud, tanda kemunculan|3||2|
学歴|がくれき|Riwayat pendidikan|3||2|
氏名|しめい|Nama lengkap|3||2|
セール|せーる|Penjualan, obral|3||2|
がらがら|がらがら|Sepi, kosong melompong|3||1|
日帰り|ひがえり|Perjalanan pulang-pergi sehari|3||2|
番地|ばんち|Nomor rumah, nomor lot|3||2|
ビタミン|びたみん|Vitamin|3||2|
グラフ|ぐらふ|Grafik|3||2|
来日|らいにち|Kedatangan ke Jepang|3||1|
来店|らいてん|Kedatangan ke toko|3||1|
新入|しんにゅう|Pendatang baru, anggota baru|3||2|
筆者|ひっしゃ|Penulis, pengarang|3||2|
月末|げつまつ|Akhir bulan|3||2|
応接|おうせつ|Penerimaan tamu|3||1|
洋食|ようしょく|Makanan Barat|3||2|
歯磨き|はみがき|Menyikat gigi|3||1|
虫歯|むしば|Karies|3||2|
展覧会|てんらんかい|Pameran|4||2|
禁煙|きんえん|Berhenti merokok|3||1|
売り切れ|うりきれ|Habis terjual|3||2|
ずきずき|ずきずき|Nyeri berdenyut|3||1|
登り|のぼり|Pendakian, arah naik|3||2|
ジャズ|じゃず|Jaz|3||2|
プレーヤー|ぷれーやー|Pemain, alat pemutar|3||2|
メールアドレス|めーるあどれす|Alamat email|3||2|
奨学金|しょうがくきん|Beasiswa, dana siswa|3||2|
ちかちか|ちかちか|Berkedip-kedip|3||1|
掲示|けいじ|Pengumuman yang dipasang|3||1|
罹る|かかる|Terjangkit penyakit|3||3|
ゆでる|ゆでる|Merebus|3||3|
有料|ゆうりょう|Berbayar|3||2|
消費者|しょうひしゃ|Konsumen|3||2|
お年玉|おとしだま|Uang hadiah Tahun Baru|3||2|
定員|ていいん|Kuota, jumlah yang ditetapkan|3||2|
文房具|ぶんぼうぐ|Alat tulis, alat tulis kantor|3||2|
バレエ|ばれえ|Balet|3||2|
建て直す|たてなおす|Membangun kembali, memulihkan|3||3|
実際的|じっさいてき|Praktis, realistis|3||8|
洋菓子|ようがし|Kue gaya Barat|3||2|
山登り|やまのぼり|Mendaki gunung|3||2|
持ち運び|もちはこび|Membawa, pengangkutan|3||2|
おむつ|おむつ|Popok, lampin|3||2|
ラケット|らけっと|Raket|3||2|
ガイドブック|がいどぶっく|Panduan, buku panduan|3||2|
ドレッシング|どれっしんぐ|Saus salad, dressing|3||2|
グランド|ぐらんど|Lapangan olahraga (varian グラウンド)|3||13|
大都会|だいとかい|Kota metropolitan|3||2|
チェックイン|ちぇっくいん|Lapor masuk, check-in|3||1|
しゃっくり|しゃっくり|Cegukan|3||1|
塩辛い|しおからい|Asin|3||10|
朝刊|ちょうかん|Koran pagi, edisi pagi|3||2|
交通機関|こうつうきかん|Sarana transportasi|3||2|
暗証番号|あんしょうばんごう|Pin|3||2|
銀行員|ぎんこういん|Pegawai bank|3||2|
カウンセラー|かうんせらー|Konselor|3||2|
時差|じさ|Perbedaan waktu|3||2|
聞き取り|ききとり|Pemahaman menyimak, mendengarkan|3||2|
開場|かいじょう|Pembukaan pintu (tempat acara)|3||1|
交通費|こうつうひ|Ongkos transportasi|3||2|
両替|りょうがえ|Penukaran uang|3||1|
郵送|ゆうそう|Mengirim, kirim|3||1|
出国|しゅっこく|Keberangkatan ke luar negeri|3||1|
鳥類|ちょうるい|Burung|3||2|
車庫|しゃこ|Garasi|3||2|
球場|きゅうじょう|Stadion bisbol, lapangan bola|3||2|
記念品|きねんひん|Cendera mata, oleh-oleh|3||2|
ハイキング|はいきんぐ|Mendaki ringan, hiking|3||2|
駐車|ちゅうしゃ|Memarkir|3||1|
歩行者|ほこうしゃ|Pejalan kaki|3||2|
牡蠣|かき|Tiram|3||2|
左利き|ひだりきき|Kidal|3||2|
中華料理|ちゅうかりょうり|Makanan Tiongkok, makanan Tionghoa|3||2|
定休日|ていきゅうび|Hari libur tetap|3||2|
かび|かび|Jamur pada permukaan|3||2|
最多|さいた|Terbanyak|3||2|
ビジネスマン|びじねすまん|Pengusaha, usahawan|3||2|
換気扇|かんきせん|Kipas ventilasi|3||2|
右折|うせつ|Belok kanan|3||1|
それほど|それほど|Sebegitu, sampai segitu|4||5|
閉館|へいかん|Penutupan (perpustakaan, museum, bioskop)|3||1|
左折|させつ|Belok kiri|3||1|
キログラム|きろぐらむ|Kilogram|3||2|
件名|けんめい|Tajuk, judul|3||2|
コマーシャル|こまーしゃる|Iklan|3||2|
判子|はんこ|Stempel nama|3||2|
絵葉書|えはがき|Kartu pos bergambar|3||2|
振り込み|ふりこみ|Transfer uang|3||2|
上場|じょうじょう|Pencatatan saham di bursa, go public|3||1|
聞き上手|ききじょうず|Pendengar yang baik|3||2|
不用|ふよう|Tidak diperlukan|3||8|
機長|きちょう|Kapten pesawat|3||2|
ガソリンスタンド|がそりんすたんど|Stasiun bensin, pom bensin|4||2|
洋式|ようしき|Gaya Barat|3||2|
オリエンテーション|おりえんてーしょん|Kedudukan, orientasi|3||2|
主|おも|Utama, pokok|3||8|
特長|とくちょう|Kekuatan, kelebihan|3||2|
持ち帰り|もちかえり|Bawa pulang, makanan bungkus|3||2|
ブック|ぶっく|Buku, kitab|3||2|
くわえる|くわえる|Menggigit, mengulum|3||3|
院生|いんせい|Mahasiswa pascasarjana|3||2|
少しも|すこしも|Sedikit pun (dengan bentuk negatif)|3||5|
御無沙汰|ごぶさた|Lama tidak berkabar|3||1|
だぶだぶ|だぶだぶ|Longgar, kedodoran|3||1|
ラジカセ|らじかせ|Radio pemutar kaset|3||2|
ホームステイ|ほーむすてい|Homestay, tinggal bersama keluarga angkat|3||2|
ヒーター|ひーたー|Pemanas|3||2|
朝市|あさいち|Pasar pagi|3||2|
カセットテープ|かせっとてーぷ|Kaset|3||2|
開館|かいかん|Pembukaan (perpustakaan, museum, dsb.), buka|3||1|
ざあざあ|ざあざあ|Bunyi hujan deras|3||5|
こしょう|こしょう|Merica|3||2|
運休|うんきゅう|Pembatalan layanan, penghentian operasi|3||1|
番線|ばんせん|Nomor peron, nomor jalur|3||2|
生け花|いけばな|Ikebana|3||2|
下記|かき|Berikut ini|3||2|
網棚|あみだな|Rak bagasi di atas kursi|3||2|
引き落とす|ひきおとす|Mendebit otomatis dari rekening|3||3|
とうとう|とうとう|Alhasil, akhirnya|4||5|
各駅停車|かくえきていしゃ|Kereta lokal, kereta yang berhenti di setiap stasiun|3||2|
話し上手|はなしじょうず|Pandai berbicara|3||2|
ホチキス|ほちきす|Stapler|3||2|
インフォメーション|いんふぉめーしょん|Informasi, pusat informasi|3||2|
発券|はっけん|Penerbitan tiket|3||1|
カルチャー|かるちゃー|Budaya|3||2|
休館|きゅうかん|Penutupan (perpustakaan, museum)|3||1|
展覧|てんらん|Pameran|3||1|
ラッシュアワー|らっしゅあわー|Jam sibuk|3||2|
ゼミナール|ぜみなーる|Persidangan, seminar|3||2|
下線|かせん|Garis bawah|3||2|
すると|すると|Lalu, kemudian|4||11|
〜建て|だて|Bertingkat, berlantai|3||12|
ところで|ところで|Ngomong ngomong|3||11|
考え方|かんがえかた|Pola pikir|3||2|
笑わせる|わらわせる|Membuat tertawa|3||3|
聞かせる|きかせる|Memperdengarkan|3||3|
見方|みかた|Cara memandang, pandangan|3||2|
思える|おもえる|Kelihatan, nampak|3||3|
怖がる|こわがる|Takut|3||3|
それなのに|それなのに|Padahal begitu, namun demikian|3||11|
今にも|いまにも|Sebentar lagi, hampir saja|3||5|
済ませる|すませる|Menyelesaikan|3||3|
したがって|したがって|Jadi, alhasil|3||11|
もてる|もてる|Populer, banyak yang suka|3||3|
重ねて|かさねて|Sekali lagi|3||5|
合わせて|あわせて|Menyesuaikan dengan, sekaligus|3||9|
で|で|Di (tempat kegiatan), dengan|5||11|
〜前|まえ|Sebelum, di depan|2||12|
だが|だが|Tetapi, namun|2||11|
寄り|より|Cenderung ke, condong ke|2||9|
姿|すがた|Sosok, penampilan|2||2|
離れる|はなれる|Pergi, meninggalkan|2||3|
存在|そんざい|Eksistensi, adanya|2||1|
元|もと|Asal, sumber|2||2|
勝手|かって|Semaunya sendiri, egois|2||2|n2b
近づく|ちかづく|Mendekat|2||3|n2e
失う|うしなう|Kehilangan|2||3|
求める|もとめる|Meminta, menuntut|2||3|n2a
まさか|まさか|Masa, tidak mungkin|2||5|
お前|おまえ|Kamu (sangat akrab atau kasar)|2||6|n2b
あいつ|あいつ|Orang itu, dia (kasar)|2||6|
しかも|しかも|Lagi pula, terlebih|2||11|
さらに|さらに|Lebih lagi, selanjutnya|2||5|
瞬間|しゅんかん|Saat|2||2|n2f
向ける|むける|Mengarahkan, menghadapkan|2||3|n2b
表情|ひょうじょう|Air muka, ekspresi|2||2|n2e
こいつ|こいつ|Orang ini, anak ini|2||6|
さえ|さえ|Bahkan|2||9|
いきなり|いきなり|Tiba-tiba|2||5|
そもそも|そもそも|Pada dasarnya, sejak awal|2||5|
さて|さて|Nah, baiklah|2||11|
すら|すら|Bahkan|2||9|
一体|いったい|Sebenarnya, gerangan|2||5|n2b
記憶|きおく|Ingatan|2||1|n2b
事実|じじつ|Fakta|2||5|n2b
反応|はんのう|Reaksi|2||1|n2a
彼ら|かれら|Mereka|2||6|
神|かみ|Tuhan, dewa|2||2|
一瞬|いっしゅん|Sesaat, sekejap|2||2|n2b
とりあえず|とりあえず|Dahulu|2||5|
あら|あら|Ups|2||4|
きる|きる|Melakukan hingga tuntas|2||3|n2c
すでに|すでに|Sudah|2||5|
食う|くう|Makan (informal, bisa terdengar kasar)|2||3|
激しい|はげしい|Sangat|2||10|
本気|ほんき|Kesungguhan, keseriusan|2||2|
邪魔|じゃま|Halangan|2||1|
襲う|おそう|Menyerang, menghantam|2||3|
必死|ひっし|Mati-matian, habis-habisan|2||2|n2c
任せる|まかせる|Menyerahkan, memercayakan|2||3|
わざわざ|わざわざ|Khusus|2||5|
さすが|さすが|Memang, sudah kuduga|2||5|
救う|すくう|Menyelamatkan|2||3|
余裕|よゆう|Kelonggaran, keleluasaan|2||2|
本人|ほんにん|Orang yang bersangkutan, diri sendiri|2||2|n2a
その場|そのば|Di tempat itu juga|2||2|n2c
覚悟|かくご|Kesiapan mental, tekad|2||1|
望む|のぞむ|Mau, hendak|2||3|n2a
現実|げんじつ|Realitas, kenyataan|2||2|n2b
助かる|たすかる|Selamat, tertolong|2||3|
出会う|であう|Bertemu|2||3|n2a
避ける|さける|Menghindari, mengelak|2||3|
狙う|ねらう|Mengincar, menargetkan|2||3|
態度|たいど|Kelakuan, sikap|2||2|n2e
自ら|みずから|Sendiri|2||2|n2a
〜風|ふう|Bergaya, bercorak|2||12|
余計|よけい|Tidak perlu, berlebihan|2||8|
立場|たちば|Posisi, kedudukan|2||2|n2c
人物|じんぶつ|Tokoh, sosok|2||2|n2a
限り|かぎり|Batas, selama, sejauh|2||2|
抱える|かかえる|Mendekap, menanggung masalah|2||3|
いずれ|いずれ|Kelak, salah satu|2||6|
そのもの|そのもの|Itu sendiri, benar-benar|2||2|
どれだけ|どれだけ|Berapa banyak, seberapa|2||5|
かつて|かつて|Dahulu, pernah|2||5|
去る|さる|Pergi meninggalkan, berlalu|2||3|
隠れる|かくれる|Bersembunyi|2||3|
輝く|かがやく|Bercahaya, berkilau|2||3|
耐える|たえる|Bertahan, menahan|2||3|
何より|なにより|Lebih dari apa pun|2||2|
目指す|めざす|Menargetkan, bercita-cita|2||3|n2g
訪れる|おとずれる|Mengunjungi, tiba|2||3|
証拠|しょうこ|Bukti|2||2|n2b
迫る|せまる|Mendekat, mendesak|2||3|
明らか|あきらか|Jelas|2||8|n2g
ほぼ|ほぼ|Hampir, nyaris|2||5|
せめて|せめて|Minimal, setidaknya|2||5|
いつまでも|いつまでも|Sentiasa, abadi|2||5|
役|やく|Peranan|2||2|
日々|ひび|Harian|2||2|
常に|つねに|Selalu, sentiasa|2||5|
通じる|つうじる|Dimengerti, nyambung|2||3|n2d
運命|うんめい|Nasib, takdir|2||2|n2d
成長|せいちょう|Perkembangan, pertumbuhan|2||1|n2a
作業|さぎょう|Pekerjaan, proses kerja|2||2|n2a
一切|いっさい|Keseluruhan, semuanya|2||2|n2b
行為|こうい|Tindakan, perlakuan|2||2|n2f
抜く|ぬく|Mencabut, menarik keluar|2||3|
二度と|にどと|Tidak akan pernah lagi|2||5|n2f
後悔|こうかい|Penyesalan|2||1|
相当|そうとう|Cukup besar, setara|2||1|n2c
展開|てんかい|Maju, perkembangan|2||1|n2a
一歩|いっぽ|Satu langkah|2||2|n2b
関わる|かかわる|Terlibat, berurusan|2||3|
当時|とうじ|Pada waktu itu, saat itu|2||2|n2c
〜ぶり|ぶり|Setelah selang waktu tertentu|2||12|
そのうち|そのうち|Tidak lama lagi, suatu saat nanti|2||5|
いわゆる|いわゆる|Yang disebut, apa yang dinamakan|2||7|
際|さい|Masa, peristiwa|2||2|n2c
目立つ|めだつ|Menonjol, mencolok|2||3|n2g
唯一|ゆいいつ|Tunggal|2||2|n2b
保つ|たもつ|Menjaga, mempertahankan|2||3|n2c
視線|しせん|Pandangan, tatapan|2||2|n2g
含める|ふくめる|Memasukkan, meliputi|2||3|
含む|ふくむ|Kandung, mengandung|2||3|
世の中|よのなか|Masyarakat, dunia|2||2|n2d
苦しむ|くるしむ|Tersiksa|2||3|
至る|いたる|Sampai, mencapai|2||3|
訴える|うったえる|Menuntut|2||3|
信頼|しんらい|Kepercayaan|2||1|n2c
限る|かぎる|Membatasi, paling baik dalam pola に限る|2||3|
やつ|やつ|Orang itu, si dia (kasar)|2||2|
やがて|やがて|Tak lama kemudian, akhirnya|2||5|
攻撃|こうげき|Serangan, serbuan|2||1|
浮かべる|うかべる|Mengapungkan, membayangkan|2||3|
扉|とびら|Pintu|2||2|
怒り|いかり|Amarah|2||2|
地面|じめん|Darat|2||2|n2d
浮かぶ|うかぶ|Mengapung, terlintas|2||3|
我々|われわれ|Kita|2||6|
戦い|たたかい|Pertempuran, pertarungan|2||2|
倒す|たおす|Mengalahkan|2||3|
振り返る|ふりかえる|Menoleh, meninjau kembali|2||3|n2g
震える|ふるえる|Gemetar, bergetar|2||3|
全身|ぜんしん|Seluruh tubuh|2||2|n2b
じっと|じっと|Diam tak bergerak|2||1|
いやいや|いやいや|Keberatan, enggan|2||5|
もはや|もはや|Sudah|2||5|
あるいは|あるいは|Atau|2||5|
武器|ぶき|Senjata|2||2|
光景|こうけい|Pemandangan|2||2|
勝負|しょうぶ|Perlawanan, pertandingan|2||1|
巨大|きょだい|Raksasa, sangat besar|2||8|n2d
視界|しかい|Pandangan|2||2|n2g
鋭い|するどい|Tajam|2||10|
恐怖|きょうふ|Takut|2||1|
タイミング|たいみんぐ|Waktu yang tepat, momen|2||2|
わずか|わずか|Segelintir|2||8|
空間|くうかん|Ruang|2||2|n2f
一言|ひとこと|Sepatah kata, beberapa kata|2||2|n2b
巻き込む|まきこむ|Membawa, melibatkan|2||3|n2c
取り戻す|とりもどす|Mendapatkan kembali, memulihkan|2||3|n2e
同士|どうし|Sesama|2||2|n2g
勘違い|かんちがい|Kesalahpahaman|2||1|n2g
我が|わが|Milik saya atau kami (sebelum kata benda)|2||7|
押さえる|おさえる|Menekan, menutup dengan tangan|2||3|
ともかく|ともかく|Bagaimanapun, pokoknya|2||5|
とんでもない|とんでもない|Tidak masuk akal, sama sekali tidak|2||10|
どころか|どころか|Bukannya, malah|2||9|
系|けい|Sistem|2||2|
回復|かいふく|Pemulihan, sembuh|2||1|n2a
試す|ためす|Mencoba|2||3|n2d
見事|みごと|Mengagumkan|2||8|n2b
思考|しこう|Proses berpikir, pemikiran|2||1|n2b
異常|いじょう|Abnormal|2||2|n2g
追いかける|おいかける|Mengejar|2||3|n2a
解放|かいほう|Pengampunan, pembebasan|2||1|n2a
正体|しょうたい|Identitas asli, wujud sebenarnya|2||2|n2c
抵抗|ていこう|Penentangan, resistensi|2||1|
従う|したがう|Mengikut, mematuhi|2||3|
破壊|はかい|Memusnahkan, kehancuran|2||1|
完璧|かんぺき|Kesempurnaan|2||2|n2f
ふざける|ふざける|Bercanda, bermain-main|2||3|
ぼんやり|ぼんやり|Melamun, termenung|2||1|
どうにか|どうにか|Entah bagaimana, dengan susah payah|2||5|
受け止める|うけとめる|Menerima, menanggapi|2||3|n2e
出来事|できごと|Insiden, kejadian|2||2|n2b
自体|じたい|Itu sendiri|2||2|n2a
精神|せいしん|Mental, batin|2||2|
認識|にんしき|Keawasan, keengahan|2||1|n2b
自覚|じかく|Kesadaran diri|2||1|n2a
焦る|あせる|Terburu-buru, gelisah|2||3|
了解|りょうかい|Dimengerti, diterima|2||1|n2f
見た目|みため|Penampilan, tampang|2||2|n2b
見守る|みまもる|Mengawasi, menjaga dari dekat|2||3|n2b
最悪|さいあく|Terburuk|2||2|n2d
この世|このよ|Dunia ini, kehidupan ini|2||2|
時点|じてん|Ketika|2||2|n2f
動揺|どうよう|Keguncangan, kegelisahan|2||1|
飛ばす|とばす|Menerbangkan, melemparkan|2||3|
誤解|ごかい|Kesalahpahaman|2||1|n2f
裏切る|うらぎる|Mengkhianati|2||3|n2d
確信|かくしん|Keyakinan yang kuat|2||1|n2c
話題|わだい|Topik, tema|2||2|n2g
振り向く|ふりむく|Menoleh, berbalik|2||3|n2b
あくまで|あくまで|Sampai akhir, dengan gigih|2||5|
現場|げんば|Tempat kejadian|2||2|n2c
応える|こたえる|Membalas, menyambut|2||3|n2a
予感|よかん|Firasat|2||1|n2a
刺激|しげき|Dorongan, rangsangan|2||1|
満ちる|みちる|Penuh, dipenuhi|2||3|
意思|いし|Niat, kehendak|2||2|n2b
恐れる|おそれる|Takut|2||3|
覆う|おおう|Menutup, tutup|2||3|
傷つける|きずつける|Melukai, mencederai|2||3|
探る|さぐる|Memeriksa, mencari|2||3|
果たす|はたす|Memenuhi, melaksanakan kewajiban|2||3|n2b
依頼|いらい|Minta|2||1|n2c
才能|さいのう|Bakat, talenta|2||2|n2d
飛び込む|とびこむ|Melompat masuk, terjun|2||3|n2c
ほんの|ほんの|Hanya, sedikit saja|2||7|
たっぷり|たっぷり|Banyak, berlimpah|2||1|
わざと|わざと|Sengaja|2||5|
効く|きく|Mujarab, memberi efek|2||3|n2f
崩れる|くずれる|Runtuh, hancur|2||3|
地下|ちか|Bawah tanah|2||2|
整える|ととのえる|Mengatur, menyusun|2||3|n2a
優秀|ゆうしゅう|Cemerlang, ulung|2||8|n2d
責める|せめる|Menyalahkan, mengecam|2||3|
把握|はあく|Pemahaman, penguasaan|2||1|
挟む|はさむ|Menjepit, mengapit|2||3|
漏れる|もれる|Bocor|2||3|
祈る|いのる|Berdoa|2||3|
込める|こめる|Mencurahkan, menaruh (perasaan, tenaga)|2||3|n2c
神様|かみさま|Tuhan, dewa|2||2|
笑い|わらい|Tawa, ketawa|2||2|
真似|まね|Meniru, tiruan|2||1|
地上|ちじょう|Di atas tanah, permukaan bumi|2||2|
味わう|あじわう|Menikmati, mengenyam|2||3|
潰す|つぶす|Menghancurkan, meremukkan|2||3|
幼い|おさない|Rendah, kecil|2||10|
支配|しはい|Kendali, kawalan|2||1|
下りる|おりる|Turun dari tempat tinggi|2||3|
何だか|なんだか|Entah mengapa|2||5|
たまたま|たまたま|Kebetulan|2||5|
だいぶ|だいぶ|Cukup banyak, lumayan|2||5|
〜だらけ|だらけ|Penuh dengan hal negatif|2||12|
助け|たすけ|Bantuan, pertolongan|2||2|
傷つく|きずつく|Terluka, cedera|2||3|
油断|ゆだん|Kelengahan, kurang waspada|2||1|n2b
寄せる|よせる|Mendekatkan, menggeser ke pinggir|2||3|
決意|けつい|Resolusi, tekad|2||1|n2g
強引|ごういん|Memaksa, otoriter|2||8|n2f
刺す|さす|Menusuk, menyengat|2||3|
布|ぬの|Kain|2||2|
評価|ひょうか|Evaluasi|2||1|n2d
違和感|いわかん|Perasaan janggal, rasa tidak nyaman|2||2|n2g
特殊|とくしゅ|Khas, khusus|2||2|
言い訳|いいわけ|Alasan, dalih|2||1|
外れる|はずれる|Terlepas, lepas dari tempatnya|2||3|n2d
いかにも|いかにも|Tampak benar-benar, khas|2||5|
ショック|しょっく|Syok, kejutan|2||8|
巻く|まく|Menggulung, melilit|2||3|
確保|かくほ|Pengamanan, pemastian|2||1|n2c
染まる|そまる|Terwarnai, tercelup|2||3|
奇妙|きみょう|Aneh|2||8|
役目|やくめ|Tugas, fungsi|2||2|
管理|かんり|Pengelolaan|2||1|n2a
要求|ようきゅう|Permintaan, tuntutan|2||1|n2a
次第|しだい|Tergantung, begitu|2||2|
〜次第|しだい|Bergantung pada, segera setelah|2||12|
現状|げんじょう|Keadaan saat ini|2||2|n2a
仮に|かりに|Seandainya, andaikan|2||5|
満たす|みたす|Mengisi, memenuhi|2||3|
促す|うながす|Mendorong, mendesak|2||3|
照らす|てらす|Menyinari, menerangi|2||3|
注ぐ|そそぐ|Menuangkan, menuang|2||3|
幸い|さいわい|Kebetulan, nasib baik|2||2|
目覚める|めざめる|Terbangun, tersadar|2||3|
あえて|あえて|Dengan sengaja, berani|2||5|
ひたすら|ひたすら|Dengan tekun, semata-mata|2||8|
とっくに|とっくに|Sudah|2||5|
共に|ともに|Bersama-sama|2||5|
収まる|おさまる|Muat, masuk ke dalam|2||3|
返る|かえる|Kembali|2||3|n2g
述べる|のべる|Menyatakan, mengemukakan|2||3|
説得|せっとく|Bujukan, bujuk|2||1|n2g
喜び|よろこび|Kebahagiaan, kegembiraan|2||2|
指摘|してき|Menunjukkan kekurangan, menyoroti|2||1|n2g
命じる|めいじる|Memerintah|2||3|
半ば|なかば|Pertengahan|2||5|
舞台|ぶたい|Panggung|2||2|n2e
圧倒的|あっとうてき|Luar biasa, telak|2||8|
招く|まねく|Mengundang|2||3|
内部|ないぶ|Bagian dalam, internal|2||2|
望み|のぞみ|Harapan, keinginan|2||2|n2a
導く|みちびく|Membimbing, mengarahkan|2||3|n2f
放っておく|ほうっておく|Membiarkan, tidak mengusik|2||3|n2a
集団|しゅうだん|Kelompok, grup|2||2|n2c
交渉|こうしょう|Negosiasi, perundingan|2||1|
ほっと|ほっと|Dengan lega, merasa lega jika diikuti する|2||5|
どうにも|どうにも|Sama sekali (tidak), bagaimanapun (tidak)|2||5|
つながる|つながる|Terhubung, tersambung|2||3|
交わす|かわす|Bertukar, saling berbagi|2||3|
積む|つむ|Menumpuk, memuat|2||3|
接する|せっする|Bersentuhan, berbatasan|2||14|n2e
処理|しょり|Perlakuan|2||1|n2a
下ろす|おろす|Menurunkan, menarik uang|2||3|
盛り上がる|もりあがる|Meriah, bersemangat|2||3|
反省|はんせい|Introspeksi|2||1|n2g
世間|せけん|Masyarakat, pandangan umum|2||2|n2f
映像|えいぞう|Video|2||2|
落ち込む|おちこむ|Merasa sedih, murung|2||3|n2c
逃れる|のがれる|Meluputkan, lepas|2||3|
操作|そうさ|Pengendalian, pemakaian|2||1|n2a
達する|たっする|Mencapai, tiba di|2||14|n2g
絡む|からむ|Terkait, terlibat|2||3|n2c
侵入|しんにゅう|Invasi, serbuan|2||1|n2d
段階|だんかい|Fase|2||2|n2f
居場所|いばしょ|Tempat berada, tempat yang membuat nyaman|2||2|n2e
やる気|やるき|Semangat, motivasi|2||2|
単に|たんに|Sendiri, hanya|2||5|n2d
整う|ととのう|Siap, tersedia|2||3|n2a
あっという間|あっというま|Sekejap mata, sesaat saja|2||9|
周辺|しゅうへん|Sekitar, daerah sekeliling|2||2|
異なる|ことなる|Beda, berbeda|2||3|n2g
無意識|むいしき|Ketidaksadaran|2||2|n2b
負う|おう|Menanggung (tanggung jawab, beban)|2||3|
さっぱり|さっぱり|Segar, lega|2||1|
いちいち|いちいち|Satu per satu, setiap hal|2||5|
もたらす|もたらす|Membawa, membuat|2||3|
詰まる|つまる|Penuh, padat|2||3|
意図|いと|Niat|2||1|n2a
見逃す|みのがす|Melewatkan, luput melihat|2||3|n2d
放す|はなす|Melepaskan, membebaskan|2||3|n2a
一斉に|いっせいに|Serentak, serempak|2||5|n2g
加わる|くわわる|Ambil bagian, berpartisipasi|2||3|n2a
強力|きょうりょく|Kuat, bertenaga|2||2|n2d
溶ける|とける|Larut, mencair|2||3|
同情|どうじょう|Simpati|2||1|n2e
連続|れんぞく|Kelanjutan, berturut-turut|2||1|n2c
同意|どうい|Persetujuan|2||1|n2g
狙い|ねらい|Tujuan, maksud|2||2|
常識|じょうしき|Akal sehat|2||2|
実感|じっかん|Perasaan nyata, kesan nyata|2||1|
一時|いちじ|Untuk sementara, pukul satu|2||2|n2f
強化|きょうか|Mengukuhkan, menguatkan|2||1|n2f
縁|えん|Ikatan, hubungan, takdir pertemuan|2||2|
通常|つうじょう|Biasanya|2||2|n2d
正式|せいしき|Resmi|2||2|n2c
力強い|ちからづよい|Kuat, teguh|2||10|n2d
どこまでも|どこまでも|Sampai ke mana pun, sampai akhir|2||9|
いかに|いかに|Bagaimana|2||5|
づらい|づらい|Sulit atau berat untuk dilakukan|2||12|
いったん|いったん|Sekali, untuk sementara|2||5|
単なる|たんなる|Hanya, sekadar|2||7|
好み|このみ|Selera, kesukaan|2||2|
活躍|かつやく|Aktivitas, kiprah|2||1|
手前|てまえ|Sebelah sini, sebelum mencapai|2||2|n2b
注目|ちゅうもく|Perhatian, menyoroti|2||1|
開発|かいはつ|Perkembangan, pengembangan|2||1|n2a
気味|きみ|Perasaan, kesan|2||2|
維持|いじ|Pemeliharaan|2||1|n2f
拍手|はくしゅ|Tepuk tangan|2||1|
今のところ|いまのところ|Untuk saat ini|2||9|
種|たね|Biji|2||2|
散る|ちる|Memencar|2||3|
柱|はしら|Pilar, tiang|2||2|
乱れる|みだれる|Berantakan, kacau|2||3|
一般|いっぱん|Menyeluruh, umum|2||2|n2g
生じる|しょうじる|Muncul, bangkit|2||3|n2e
優先|ゆうせん|Prioritas|2||1|n2d
発揮|はっき|Menunjukkan kemampuan|2||1|n2d
きっかけ|きっかけ|Kesempatan, pemicu|2||2|
くっつく|くっつく|Melekat|2||3|
バランス|ばらんす|Kesetimbangan, keseimbangan|2||2|
〜がち|がち|Cenderung sering|2||12|
危機|きき|Krisis|2||2|n2e
悲しみ|かなしみ|Kesedihan|2||2|
追加|ついか|Penambahan|2||1|n2a
伴う|ともなう|Mengiring, menyertai|2||3|n2a
乗り越える|のりこえる|Mengatasi|2||3|
停止|ていし|Penghentian, berhenti|2||1|n2e
順調|じゅんちょう|Lancar, baik-baik saja|2||8|n2a
優れる|すぐれる|Unggul, menonjol|2||3|
選択肢|せんたくし|Pilihan, opsi|2||2|n2d
一方的|いっぽうてき|Unilateral|2||8|n2f
疑い|うたがい|Keraguan, kecurigaan|2||2|
所属|しょぞく|Berafiliasi, tergabung dalam|2||1|
生命|せいめい|Hidup|2||2|n2e
対処|たいしょ|Menangani, penanganan|2||1|n2e
丸|まる|Lingkaran, bundar|2||2|
雇う|やとう|Mempekerjakan|2||3|
体験|たいけん|Pengalaman|2||1|
除く|のぞく|Mengecualikan, menyingkirkan|2||3|
強烈|きょうれつ|Kuat, hebat|2||8|
愛情|あいじょう|Kasih sayang|2||2|n2e
持ち主|もちぬし|Empunya, pemilik|2||2|n2e
方々|かたがた|Bapak-ibu sekalian, orang-orang|2||2|
魅力|みりょく|Daya tarik, pesona|2||2|n2d
欠ける|かける|Kurang, tidak lengkap|2||3|
成果|せいか|Hasil, pencapaian|2||2|n2f
およそ|およそ|Kira-kira, kurang lebih|2||2|
にもかかわらず|にもかかわらず|Bagaimanapun juga|2||9|n2g
経過|けいか|Berlalunya waktu|2||1|
筋|すじ|Otot|2||2|
出入り|でいり|Keluar masuk|2||1|n2c
豊か|ゆたか|Kaya, makmur|2||8|
特定|とくてい|Mengidentifikasi, menentukan|2||1|n2e
要素|ようそ|Unsur, sebab|2||2|
拒否|きょひ|Penolakan|2||1|
悩み|なやみ|Kekhawatiran, masalah yang mengganggu pikiran|2||2|
提供|ていきょう|Penyediaan|2||1|n2d
生かす|いかす|Memanfaatkan sebaik-baiknya|2||3|n2e
再開|さいかい|Melanjutkan, memulai kembali|2||1|n2e
成立|せいりつ|Pembentukan|2||1|n2g
入り込む|はいりこむ|Masuk ke dalam, menyelinap|2||3|n2c
付近|ふきん|Daerah di dekat suatu tempat|2||2|n2e
不明|ふめい|Tidak diketahui, tidak jelas|2||2|n2e
想定|そうてい|Dugaan, sangkaan|2||1|n2e
決断|けつだん|Keputusan|2||1|n2e
近づける|ちかづける|Mendekatkan|2||3|n2e
一面|いちめん|Halaman depan|2||2|n2g
容易|ようい|Mudah, senang|2||8|
設置|せっち|Pemasangan, pendirian|2||1|n2c
追い出す|おいだす|Mengusir|2||3|
保証|ほしょう|Garansi|2||1|n2f
安定|あんてい|Stabilitas, kestabilan|2||1|n2e
評判|ひょうばん|Reputasi|2||2|n2e
地位|ちい|Kedudukan, taraf|2||2|
用いる|もちいる|Menggunakan|2||3|n2g
一種|いっしゅ|Sejenis, satu macam|2||2|
年上|としうえ|Lebih tua, yang lebih senior|2||2|
個人的|こじんてき|Pribadi|2||8|
憎む|にくむ|Benci, membenci|2||3|
場面|ばめん|Babak, adegan|2||2|n2e
務める|つとめる|Menjabat sebagai, berperan sebagai|2||3|
いざ|いざ|Ketika saatnya tiba, begitu benar-benar|2||4|
かえって|かえって|Sebaliknya, bahkan|2||5|
じっくり|じっくり|Perlahan-lahan|2||5|
勧める|すすめる|Merekomendasikan, menyarankan|2||3|
敷く|しく|Menghamparkan, membentangkan|2||3|
焼ける|やける|Terbakar, matang dipanggang|2||3|
持ち込む|もちこむ|Membawa masuk|2||3|
尽きる|つきる|Habis, kehabisan|2||3|
肝心|かんじん|Penting, mustahak|2||2|
性質|せいしつ|Sifat|2||2|n2d
取り上げる|とりあげる|Mengangkat, membahas (topik)|2||3|n2e
実現|じつげん|Realisasi|2||1|n2f
極めて|きわめて|Sangat, luar biasa|2||5|
経る|へる|Melalui, melewati waktu atau proses|2||3|
対抗|たいこう|Perlawanan, pertandingan|2||1|n2e
一見|いっけん|Sekilas, tampaknya|2||1|n2b
固める|かためる|Mengukuhkan, membekukan|2||3|
記す|しるす|Mencatat, mencatatkan|2||3|
精神的|せいしんてき|Mental|2||8|
逃す|のがす|Melewatkan kesempatan, membiarkan lolos|2||3|
争う|あらそう|Bersaing, berselisih|2||3|
備える|そなえる|Bersiap, mempersiapkan diri|2||3|
負担|ふたん|Beban, tanggungan|2||1|
共有|きょうゆう|Berbagi, memiliki bersama|2||1|
築く|きずく|Membangun, mendirikan|2||3|
規模|きぼ|Skala, ukuran|2||2|
深刻|しんこく|Serius, gawat|2||8|n2e
思い切る|おもいきる|Memutuskan dengan tekad bulat, nekat|2||3|n2e
争い|あらそい|Pertempuran, pertarungan|2||2|
一定|いってい|Tetap, tertentu|2||1|n2e
好む|このむ|Suka|2||3|
本格的|ほんかくてき|Sungguhan, sepenuhnya|2||8|
当初|とうしょ|Permulaan, awal|2||2|
つなぐ|つなぐ|Ikat, sambung|2||3|
こだわる|こだわる|Sangat memperhatikan, bersikeras pada|2||3|
多数|たすう|Mayoritas|2||2|
高める|たかめる|Meningkatkan|2||3|
根拠|こんきょ|Dasar, bukti pendukung|2||2|n2b
議論|ぎろん|Diskusi|2||1|n2g
大胆|だいたん|Berani|2||2|
努める|つとめる|Berusaha sungguh-sungguh|2||3|
拡大|かくだい|Perkembangan, pembesaran|2||1|
働き|はたらき|Kerja, peran, fungsi|2||2|
高まる|たかまる|Meningkat, memuncak|2||3|
地元|じもと|Daerah asal, kampung halaman|2||2|
背景|はいけい|Latar belakang|2||2|
行方|ゆくえ|Keberadaan, arah tujuan|2||2|n2f
前提|ぜんてい|Prasyarat|2||2|n2b
数々|かずかず|Banyak, berbagai|2||5|
解釈|かいしゃく|Ulasan, tafsiran|2||1|n2g
定める|さだめる|Menentukan, memutuskan|2||3|
提出|ていしゅつ|Penyerahan|2||1|n2c
傾向|けいこう|Kecenderungan|2||2|n2b
質|しつ|Kualitas|2||2|
長年|ながねん|Bertahun-tahun|2||2|
一致|いっち|Kesesuaian, kesamaan|2||1|
達成|たっせい|Pencapaian, mencapai tujuan|2||1|
比較的|ひかくてき|Relatif, secara perbandingan|2||5|n2d
役立つ|やくだつ|Berguna|2||3|
歩む|あゆむ|Berjalan, pergi|2||3|
関連|かんれん|Hubungan, pertalian|2||1|
恵まれる|めぐまれる|Diberkahi, dianugerahi|2||3|
非難|ひなん|Kritik, celaan|2||1|
強める|つよめる|Mengukuhkan, menguatkan|2||3|
一時的|いちじてき|Sementara|2||8|n2f
強調|きょうちょう|Penekanan, penegasan|2||1|
幅|はば|Lebar|2||2|
魔法|まほう|Sihir, magi|2||2|
学園|がくえん|Lembaga pendidikan, sekolah|2||2|
老人|ろうじん|Pak tua|2||2|
うなずく|うなずく|Mengangguk|2||3|
恐らく|おそらく|Kemungkinan besar|2||5|
脇|わき|Ketiak|2||2|
つぶやく|つぶやく|Bergumam, mencuit|2||3|
塊|かたまり|Gumpalan, bongkahan|2||2|
立ち止まる|たちどまる|Berhenti melangkah|2||3|
最強|さいきょう|Terkuat|2||2|
人類|じんるい|Umat manusia|2||2|
イベント|いべんと|Acara, event|2||2|
ダメージ|だめーじ|Kerusakan, kerugian|2||2|
ぎゅっと|ぎゅっと|Erat-erat|2||5|
鍛える|きたえる|Melatih, menggembleng|2||3|
脱出|だっしゅつ|Kabur|2||1|
見渡す|みわたす|Memandang ke sekeliling, menyapu pandangan|2||3|
翼|つばさ|Sayap|2||2|
膨らむ|ふくらむ|Mengembang, membengkak|2||3|
出現|しゅつげん|Kemunculan|2||1|
不意|ふい|Mendadak, tiba-tiba|2||2|
吐き出す|はきだす|Memuntahkan, mengembuskan|2||3|
途端|とたん|Begitu, tepat ketika|2||2|
染める|そめる|Mencelup, mewarnai|2||3|
システム|しすてむ|Sistem, struktur|2||2|
生き残る|いきのこる|Bertahan hidup|2||3|
混じる|まじる|Bercampur, tercampur|2||3|
言い切る|いいきる|Menyatakan dengan tegas|2||3|
完了|かんりょう|Keputusan, kesimpulan|2||1|n2f
台詞|せりふ|Dialog, ucapan|2||2|
吸い込む|すいこむ|Menghirup, menyedot|2||3|
返答|へんとう|Balas|2||1|n2g
噛む|かむ|Menggigit, mengunyah|2||3|
手元|てもと|Dekat tangan, di tangan|2||2|
すなわち|すなわち|Yaitu|2||11|
衣装|いしょう|Kostum|2||2|
即座|そくざ|Seketika, langsung|2||2|
回転|かいてん|Putaran, rotasi|2||1|
反論|はんろん|Bidasan, sanggahan|2||1|n2g
暗闇|くらやみ|Gelap, kegelapan|2||2|
真っ白|まっしろ|Putih bersih|2||2|
無理やり|むりやり|Dengan paksa|2||5|
かすか|かすか|Kabur, samar-samar|2||8|
何となく|なんとなく|Entah mengapa, tanpa alasan khusus|2||5|
ミス|みす|Kesalahan, kekeliruan|2||1|
推測|すいそく|Tebakan|2||1|n2b
先端|せんたん|Ujung|2||2|
表示|ひょうじ|Tampilan, menampilkan|2||1|
理屈|りくつ|Mantik|2||2|
素材|そざい|Isi, bahan|2||2|
果たして|はたして|Sungguh, sangat|2||5|
裾|すそ|Ujung bawah pakaian|2||2|
現象|げんしょう|Fenomena|2||2|
いい加減|いいかげん|Lalai, cuai|2||8|
身分|みぶん|Kedudukan, peringkat|2||2|
放課後|ほうかご|Sepulang sekolah|2||2|
たどり着く|たどりつく|Akhirnya tiba, berhasil sampai|2||3|
明かり|あかり|Lampu|2||2|
群れ|むれ|Kawanan|2||2|
塞ぐ|ふさぐ|Menutup|2||3|
鈍い|にぶい|Lamban, tidak peka|2||10|
主人公|しゅじんこう|Protagonis, tokoh utama|2||2|
付き|つき|Dilengkapi dengan, termasuk|2||2|
〜付き|つき|Dilengkapi dengan|2||12|
演技|えんぎ|Akting|2||1|
外見|がいけん|Penampilan, tampang|2||2|n2d
要するに|ようするに|Singkatnya|2||5|
それどころか|それどころか|Bahkan sebaliknya, malah|2||11|
候補|こうほ|Kandidat, calon|2||2|
ゆえに|ゆえに|Oleh karena itu, maka|2||11|
〜ぽい|ぽい|Terkesan, menyerupai (umumnya ditulis っぽい)|2||12|
押し付ける|おしつける|Memaksakan, melimpahkan|2||3|
金属|きんぞく|Logam|2||2|
羽|はね|Bulu, sayap|2||2|
手渡す|てわたす|Menyerahkan langsung|2||3|
会長|かいちょう|Ketua organisasi|2||2|n2a
考え込む|かんがえこむ|Memikirkan, mencemaskan|2||3|
器用|きよう|Terampil, cekatan|2||8|
儀式|ぎしき|Upacara, seremoni|2||2|
校舎|こうしゃ|Gedung sekolah|2||2|
幸福|こうふく|Kebahagiaan|2||2|
気を付ける|きをつける|Berhati-hati|2||9|
商売|しょうばい|Bisnis, perdagangan|2||1|
疲労|ひろう|Kelelahan|2||1|
尻|しり|Pantat, bokong|2||2|
神経|しんけい|Saraf|2||2|
遭遇|そうぐう|Pertemuan|2||1|
見慣れる|みなれる|Terbiasa melihat, sudah akrab|2||3|
素人|しろうと|Amatir|2||2|
数人|すうにん|Beberapa orang|2||2|n2a
手放す|てばなす|Melepaskan, membebaskan|2||3|
見抜く|みぬく|Mengetahui maksud sebenarnya|2||3|
一口|ひとくち|Mencicipi, sesuap|2||2|
理性|りせい|Alasan, sebab|2||2|
加速|かそく|Percepatan|2||1|
そらす|そらす|Mengalihkan, menyelewengkan|2||3|
高|こう|Tinggi|2||9|
利く|きく|Bekerja dengan baik, berfungsi|2||3|
カウンター|かうんたー|Loket|2||2|
めくる|めくる|Membalik (halaman)|2||3|
捕らえる|とらえる|Menangkap, memahami|2||3|
国家|こっか|Negara, bangsa|2||2|
肯定|こうてい|Menegaskan, mengiakan|2||1|
幸運|こううん|Keberuntungan|2||2|
かしこまる|かしこまる|Bersikap hormat, duduk tegak|2||3|
見張る|みはる|Menjaga|2||3|n2d
間近|まぢか|Sudah dekat, tidak lama lagi|2||2|
予測|よそく|Prediksi|2||1|n2b
固定|こてい|Menetapkan, memasang agar tidak bergerak|2||1|
そう言えば|そういえば|Kalau dipikir-pikir|2||9|
造る|つくる|Membuat, membangun|2||3|
トラブル|とらぶる|Kekacauan, gangguan|2||2|
勘|かん|Naluri, intuisi|2||2|
方面|ほうめん|Daerah, bidang|2||2|
興味深い|きょうみぶかい|Menarik|2||10|
撮影|さつえい|Fotografi|2||1|
演じる|えんじる|Memerankan, memainkan peran|2||3|
通用|つうよう|Berlaku, diterima|2||1|
例外|れいがい|Pengecualian|2||2|
透明|とうめい|Tembus pandang, bening|2||2|
何らか|なんらか|Sesuatu, suatu jenis|2||5|
小屋|こや|Gubuk|2||2|
悪意|あくい|Niat buruk|2||2|
構成|こうせい|Struktur|2||1|
鳴き声|なきごえ|Bunyi, kicauan|2||2|
浮かび上がる|うかびあがる|Muncul ke permukaan, mengambang|2||3|
引き取る|ひきとる|Mengambil, menjemput|2||3|
暴力|ぼうりょく|Kekerasan|2||2|
弟子|でし|Murid|2||2|
感じ取る|かんじとる|Menangkap kesan, merasakan|2||3|
通信|つうしん|Telekomunikasi, komunikasi jarak jauh|2||1|n2d
小柄|こがら|Bertubuh kecil, mungil|2||2|
騒がしい|さわがしい|Ramai, ribut|2||10|
板|いた|Papan|2||2|
誇り|ほこり|Kebanggaan, harga diri|2||2|
傾く|かたむく|Miring, condong|2||3|
説教|せっきょう|Khotbah, sermon|2||1|
〜界|かい|Kalangan, dunia|2||12|
臭い|くさい|Busuk, berbau|2||10|
放る|ほうる|Membuang, melemparkan|2||3|
錯覚|さっかく|Ilusi, salah persepsi|2||1|
到達|とうたつ|Mencapai tujuan, pencapaian|2||1|
不快|ふかい|Tidak nyaman, tidak menyenangkan|2||2|
深夜|しんや|Tengah malam|2||2|
歩み寄る|あゆみよる|Berkompromi, saling mengalah|2||3|
大げさ|おおげさ|Berlebihan, dilebih-lebihkan|2||8|
何とも|なんとも|Betul, amat|2||5|
敏感|びんかん|Sensitif, peka|2||8|
付き合い|つきあい|Pergaulan, hubungan|2||2|
専用|せんよう|Penggunaan eksklusif, khusus|2||1|n2g
容姿|ようし|Penampilan fisik|2||2|
やりとり|やりとり|Komunikasi|2||1|
埋まる|うまる|Terkubur, tertimbun|2||3|
再度|さいど|Lagi|2||5|
装置|そうち|Alat, peranti|2||1|n2d
等しい|ひとしい|Sama, serupa|2||10|
ふさわしい|ふさわしい|Sesuai|2||10|
シンプル|しんぷる|Sederhana, tidak rumit|2||8|
モデル|もでる|Model|2||2|
権力|けんりょく|Kekuasaan|2||2|
何にも|なんにも|Tidak ada apa pun (dengan bentuk negatif)|2||5|
思い込む|おもいこむ|Mengira, menganggap|2||3|
高級|こうきゅう|Kelas atas, mewah|2||2|n2d
加減|かげん|Penyesuaian, pembetulan|2||1|
意地悪|いじわる|Jahat, buruk|2||2|
発想|はっそう|Gagasan, cara berpikir|2||1|n2e
鮮やか|あざやか|Cerah, mencolok, mengesankan|2||8|
無限|むげん|Tak terbatas, tanpa batas|2||2|
上昇|じょうしょう|Kenaikan|2||1|
用件|ようけん|Urusan, keperluan|2||2|
現代|げんだい|Zaman sekarang, masa kini|2||2|
見失う|みうしなう|Menghilangkan, kehilangan|2||3|
持ち|もち|Memiliki, pemegang|2||2|n2d
構造|こうぞう|Kerangka|2||2|
任す|まかす|Memercayakan, menyerahkan|2||3|
たちまち|たちまち|Seketika, dalam sekejap|2||5|
有効|ゆうこう|Berlaku, efektif|2||2|
愉快|ゆかい|Gembira, menggembirakan|2||2|
像|ぞう|Patung|2||2|
矛盾|むじゅん|Kontradiksi, pertentangan|2||1|
弱点|じゃくてん|Kelemahan, kekurangan|2||2|
何事|なにごと|Apa gerangan, ada apa|2||2|
職人|しょくにん|Pengrajin, artisan|2||2|
到底|とうてい|Sama sekali tidak mungkin|2||5|
賢い|かしこい|Pintar|2||10|
確定|かくてい|Memutuskan, menetapkan|2||1|n2c
無力|むりょく|Tidak berdaya|2||8|
先頭|せんとう|Paling depan, terdepan|2||2|
運|うん|Keberuntungan|2||2|
トップ|とっぷ|Puncak, atas|2||2|
ステージ|すてーじ|Babak|2||2|
お返し|おかえし|Balasan hadiah|2||2|
外部|がいぶ|Bagian luar|2||2|
体温|たいおん|Suhu tubuh|2||2|
角度|かくど|Sudut|2||2|
弱る|よわる|Melemah|2||3|
うつむく|うつむく|Menunduk, tertunduk|2||3|
いまだに|いまだに|Hingga kini masih|2||5|
豪華|ごうか|Mewah, makmur|2||8|
向こう側|むこうがわ|Seberang, sisi lain|2||2|
本番|ほんばん|Pertunjukan sebenarnya, siaran langsung|2||2|
狩り|かり|Perburuan, pemburuan|2||2|
うっすら|うっすら|Samar-samar, tipis|2||1|
わがまま|わがまま|Egois, semaunya sendiri|2||2|
気楽|きらく|Santai, tanpa beban|2||2|
体内|たいない|Dalam tubuh|2||2|
偉大|いだい|Agung, hebat|2||8|
高度|こうど|Tinggi, lanjutan|2||2|
腰掛ける|こしかける|Duduk|2||3|
兼ねる|かねる|Merangkap, sulit melakukan|2||3|
ぐるぐる|ぐるぐる|Berputar-putar|2||5|
シーン|しーん|Adegan|2||2|
スタイル|すたいる|Gaya, model|2||2|
ふわふわ|ふわふわ|Empuk, lembut mengembang|2||1|
ペース|ぺーす|Langkah, kadar|2||2|
スペース|すぺーす|Tempat, ruang|2||2|
念|ねん|Perasaan, pikiran, perhatian|2||2|
釣る|つる|Memancing|2||3|
監督|かんとく|Sutradara, pelatih, pengawas|2||1|
手間|てま|Waktu dan tenaga, repot|2||2|n2f
有利|ゆうり|Menguntungkan, berfaedah|2||2|n2d
贅沢|ぜいたく|Kemewahan|2||2|
思い浮かべる|おもいうかべる|Membayangkan, mengingat kembali|2||3|
上位|じょうい|Peringkat atas|2||2|
焦り|あせり|Ketidaksabaran, kegelisahan|2||2|
象徴|しょうちょう|Lambang|2||1|
解散|かいさん|Pembubaran|2||1|
職員|しょくいん|Pegawai, pekerja|2||2|
斜め|ななめ|Serong|2||2|
決心|けっしん|Resolusi|2||1|
層|そう|Lapisan, golongan|2||2|
位|くらい|Kedudukan, tempat|2||2|
アピール|あぴーる|Penekanan, menarik perhatian|2||1|
クリア|くりあ|Jelas|2||1|
引き返す|ひきかえす|Berbalik arah, kembali|2||3|
説|せつ|Teori|2||2|
分厚い|ぶあつい|Tebal, rimbun|2||10|
帰還|きかん|Repatriasi|2||1|
いわば|いわば|Boleh dikatakan, bisa dibilang|2||5|
無関係|むかんけい|Tidak berhubungan, tidak ada kaitan|2||8|
踏み出す|ふみだす|Melangkah maju, memulai|2||3|
職|しょく|Kerja, bidang|2||2|
独り言|ひとりごと|Senandika, solilokui|2||2|
陰|かげ|Kegelapan, kesuraman|2||2|
反射|はんしゃ|Pantulan, refleksi|2||1|
追い込む|おいこむ|Menggiring, menghalau|2||3|
使命|しめい|Tugas, misi|2||2|
紫|むらさき|Ungu|2||2|
真っ暗|まっくら|Hitam|2||2|
機嫌|きげん|Suasana hati|2||8|
限定|げんてい|Membatasi, batas|2||1|
一角|いっかく|Sudut, sebagian|2||2|
嗅ぐ|かぐ|Mencium bau, mengendus|2||3|
警告|けいこく|Peringatan|2||1|n2e
憎い|にくい|Menyebalkan, dibenci|2||10|
スタッフ|すたっふ|Pekerja, petugas|2||2|
吸収|きゅうしゅう|Absorpsi|2||1|
衝突|しょうとつ|Tabrakan, benturan|2||1|
混ざる|まざる|Bercampur, tercampur|2||3|
潜る|もぐる|Menyelam|2||3|
打ち明ける|うちあける|Menceritakan, mengadu|2||3|
進化|しんか|Evolusi|2||1|
年下|としした|Lebih muda, junior|2||2|
解消|かいしょう|Menghilangkan, mengatasi|2||1|
お気に入り|おきにいり|Favorit|2||2|
心当たり|こころあたり|Dugaan, bayangan|2||2|
初対面|しょたいめん|Pertemuan pertama|2||2|
水面|すいめん|Permukaan air|2||2|
繊細|せんさい|Peka, halus|2||2|
目当て|めあて|Tujuan, maksud|2||2|
劣る|おとる|Kalah dalam hal tertentu, lebih rendah mutunya|2||3|
振り|ふり|Pura-pura|2||2|
自己|じこ|Sendiri|2||2|
干渉|かんしょう|Campur tangan|2||1|
遭う|あう|Mengalami kejadian buruk|2||3|
カップル|かっぷる|Pasangan, sepasang|2||2|
ライバル|らいばる|Lawan, penentang|2||2|
さっと|さっと|Segera, sekejap mata|2||5|
サポート|さぽーと|Dukungan, bantuan|2||1|
きっぱり|きっぱり|Dengan tegas, secara jelas|2||5|
決着|けっちゃく|Penyelesaian, keputusan akhir|2||1|
効率|こうりつ|Efisiensi|2||2|n2f
不安定|ふあんてい|Labil|2||2|n2e
物騒|ぶっそう|Berbahaya, bahaya|2||2|
理論|りろん|Teori|2||2|
嘆く|なげく|Menyesali, menyesal|2||3|
独立|どくりつ|Kemerdekaan|2||1|
弱々しい|よわよわしい|Lemah, rapuh|2||10|
相性|あいしょう|Kesesuaian, kecocokan|2||2|
欲|よく|Keinginan, nafsu|2||2|
なぞる|なぞる|Menjiplak, menelusuri garis|2||3|
すっきり|すっきり|Lega, segar|2||1|
リアル|りある|Ada, nyata|2||8|
上半身|じょうはんしん|Tubuh bagian atas|2||2|
急速|きゅうそく|Pesat, cepat|2||8|
仕組み|しくみ|Struktur|2||2|n2f
放り出す|ほうりだす|Membuang, melemparkan|2||3|
収穫|しゅうかく|Panen|2||1|
一通り|ひととおり|Secara garis besar, sekadarnya|2||2|
心地|ここち|Merasa, perasaan|2||2|
何げない|なにげない|Sambil lalu, tanpa maksud|2||10|
最低限|さいていげん|Minimum|2||2|
動機|どうき|Motivasi|2||2|
荒れる|あれる|Berombak besar, bergolak|2||3|
末|すえ|Akhir|2||2|
無用|むよう|Tidak perlu, tidak berguna|2||2|
読み取る|よみとる|Memahami, menangkap (maksud)|2||3|
コントロール|こんとろーる|Kendali, pengendalian|2||1|
パワー|ぱわー|Kekuatan, kuasa|2||2|
情|じょう|Perasaan, emosi|2||2|
映す|うつす|Menayangkan|2||3|
かばう|かばう|Mempertahankan, membela|2||3|
企画|きかく|Rancangan, perancangan|2||1|
やり直す|やりなおす|Mengulang, mengulangi|2||3|
呼び止める|よびとめる|Menahan, memanggil|2||3|
何しろ|なにしろ|Bagaimanapun juga|2||5|
取材|しゅざい|Peliputan berita|2||1|
不愉快|ふゆかい|Tidak menyenangkan, menjengkelkan|2||8|
次回|じかい|Lain kali, kali berikutnya|2||2|
極端|きょくたん|Terlalu, ekstrem|2||2|
整備|せいび|Perlindungan, pemeliharaan|2||1|
下半身|かはんしん|Tubuh bagian bawah|2||2|
手入れ|ていれ|Perawatan, pemeliharaan|2||1|n2c
真相|しんそう|Kebenaran, kenyataan|2||2|
乾杯|かんぱい|Bersulang|2||1|
割と|わりと|Agak, sebaliknya|2||5|
知恵|ちえ|Kebijaksanaan|2||2|
急激|きゅうげき|Mendadak, tiba-tiba|2||8|
こする|こする|Menggosok, menggesek|2||3|
爽やか|さわやか|Segar, menyegarkan|2||8|
考慮|こうりょ|Pertimbangan|2||1|
上回る|うわまわる|Melampaui, mengatasi|2||3|
割に|わりに|Relatif, cukup|2||5|
物事|ものごと|Segala hal, segala sesuatu|2||2|
両者|りょうしゃ|Kedua belah pihak, keduanya|2||2|
獲得|かくとく|Akuisisi, pemerolehan|2||1|
人材|じんざい|Orang berbakat, sumber daya manusia|2||2|
運営|うんえい|Pengelolaan, penyelenggaraan|2||1|
憎しみ|にくしみ|Kebencian|2||2|
上等|じょうとう|Cemerlang, unggul|2||2|
駆け抜ける|かけぬける|Berlari melewati, menerobos|2||3|
開催|かいさい|Penyelenggaraan, pelaksanaan|2||1|n2c
巣|す|Sarang|2||2|
センス|せんす|Selera, kepekaan|2||2|
幕|まく|Tabir, langsir|2||2|
恥|はじ|Malu|2||2|
傾ける|かたむける|Mencurahkan, menyimak|2||3|
密着|みっちゃく|Melekat erat, mengikuti dari dekat|2||1|
過程|かてい|Proses|2||2|
案の定|あんのじょう|Seperti yang diduga, benar saja|2||5|
気軽|きがる|Santai, ringan|2||8|
繰り広げる|くりひろげる|Menggelar, melangsungkan|2||3|
宝|たから|Harta|2||2|
深める|ふかめる|Memperdalam|2||3|
中断|ちゅうだん|Penghentian sementara, jeda|2||1|n2e
広まる|ひろまる|Menyebar, meluas|2||3|
思想|しそう|Pemikiran, ideologi|2||2|
一層|いっそう|Lebih lagi, semakin|2||2|
悪化|あっか|Memburuk, kemerosotan|2||1|
前向き|まえむき|Positif, berpandangan ke depan|2||2|n2b
奥様|おくさま|Istri|2||2|
重み|おもみ|Berat, keberatan|2||2|
印|しるし|Tanda|2||2|
レース|れーす|Balapan, lomba|2||2|
うっとり|うっとり|Terpesona, terbuai|2||1|
ぐったり|ぐったり|Lemas, lunglai kelelahan|2||1|
芯|しん|Inti|2||2|
膨大|ぼうだい|Banyak, besar|2||1|
泥棒|どろぼう|Pencuri|2||1|
薄れる|うすれる|Memudar, menipis|2||3|
症状|しょうじょう|Gejala penyakit|2||2|
濡らす|ぬらす|Membasahi, membasahkan|2||3|
かなた|かなた|Seberang sana, di kejauhan|2||6|
飛び散る|とびちる|Berhamburan, terpercik|2||3|
失望|しつぼう|Kekecewaan|2||1|
思い浮かぶ|おもいうかぶ|Terbayang di benak|2||3|
解説|かいせつ|Penjelasan, eksposisi|2||1|n2g
不自由|ふじゆう|Kesulitan|2||1|
対面|たいめん|Bertemu langsung, tatap muka|2||1|
敵う|かなう|Menandingi, menyamai|2||3|
湿る|しめる|Menjadi lembap, basah|2||3|
ホール|ほーる|Aula|2||2|
ゆったり|ゆったり|Santai, longgar|2||1|
枠|わく|Bingkai, rangka|2||2|
図る|はかる|Mengupayakan, merencanakan|2||3|
縦|たて|Vertikal, tinggi|2||2|
的確|てきかく|Tepat sasaran, akurat|2||2|
退治|たいじ|Membasmi, menumpas|2||1|
破片|はへん|Fragmen|2||2|
外側|そとがわ|Sisi luar, bagian luar|2||2|
血液|けつえき|Darah|2||2|
夢見る|ゆめみる|Bermimpi, memimpikan|2||3|
丸める|まるめる|Membulatkan, menggulung|2||3|
障害|しょうがい|Gangguan|2||2|
祝う|いわう|Merayakan|2||3|
心強い|こころづよい|Menenangkan, menenteramkan|2||10|
消耗|しょうもう|Penggunaan, konsumsi|2||1|
割り込む|わりこむ|Menyerobot antrean, menyela|2||3|
総|そう|Total, keseluruhan|2||9|
ささやか|ささやか|Sederhana, kecil|2||8|
充実|じゅうじつ|Kaya isi, memuaskan|2||1|
張り切る|はりきる|Bersemangat, antusias|2||3|n2d
頑丈|がんじょう|Kuat, teguh|2||8|
対立|たいりつ|Antagonisme|2||1|
回答|かいとう|Jawaban|2||1|n2b
他者|たしゃ|Orang lain|2||2|
要は|ようは|Intinya, singkatnya|2||5|
主役|しゅやく|Peran utama, pemeran utama|2||2|
険しい|けわしい|Tajam, curam|2||10|
作成|さくせい|Pembuatan|2||1|n2f
成り立つ|なりたつ|Terdiri dari, tersusun atas|2||3|
溶かす|とかす|Melarutkan, mencairkan|2||3|
通話|つうわ|Panggilan telepon, telepon|2||1|
指名|しめい|Penunjukan seseorang|2||1|
握手|あくしゅ|Jabat tangan|2||1|
練る|ねる|Menyempurnakan (rencana)|2||3|
出来上がる|できあがる|Selesai, jadi|2||3|
ささやく|ささやく|Berbisik, membisiki|2||3|
平凡|へいぼん|Biasa, sederhana|2||2|
了承|りょうしょう|Persetujuan, pemahaman|2||1|
厳重|げんじゅう|Betul-betul, ketat|2||8|
埃|ほこり|Debu|2||2|
寿命|じゅみょう|Hidup|2||2|
前進|ぜんしん|Maju, perkembangan|2||1|
照明|しょうめい|Penerangan, iluminasi|2||1|
販売|はんばい|Penjualan|2||1|
ぱっと|ぱっと|Secara tiba-tiba|2||5|
日頃|ひごろ|Sehari-hari, biasanya|2||2|
たいした〜|たいした|Luar biasa|2||7|
過剰|かじょう|Berlebihan, kelebihan|2||2|
物質|ぶっしつ|Zat|2||2|
形成|けいせい|Pembentukan|2||1|
提示|ていじ|Menunjukkan, mengajukan|2||1|n2b
重力|じゅうりょく|Gravitasi, gaya berat|2||2|
設備|せつび|Peralatan, perlengkapan|2||1|n2f
ずらす|ずらす|Menggeser, mengubah waktu|2||3|
ざっと|ざっと|Sepintas, sekilas|2||5|
域|いき|Tahap, peringkat|2||2|
修正|しゅうせい|Koreksi|2||1|
根性|こんじょう|Tekad, kegigihan|2||2|
仰向け|あおむけ|Telentang, menghadap ke atas|2||2|
引退|いんたい|Pensiun, mengundurkan diri|2||1|
視点|してん|Sudut pandang|2||2|
臨む|のぞむ|Menghadiri|2||3|
手作り|てづくり|Buatan tangan, buatan sendiri|2||2|n2f
大通り|おおどおり|Jalan utama|2||2|n2d
統一|とういつ|Penggabungan, penyatuan|2||1|
控えめ|ひかえめ|Tidak berlebihan, menahan diri|2||8|
主義|しゅぎ|Ajaran, doktrin|2||2|
組み合わせ|くみあわせ|Gabungan, campuran|2||2|
付け加える|つけくわえる|Menambahkan|2||3|
愚痴|ぐち|Keluhan, omelan|2||2|
禁じる|きんじる|Larang, melarang|2||3|
誤る|あやまる|Salah, keliru|2||3|
豊富|ほうふ|Banyak, melimpah|2||2|
ぎりぎり|ぎりぎり|Mepet, di batas akhir|2||2|
恐縮|きょうしゅく|Merasa sungkan, merasa tidak enak|2||1|
側面|そくめん|Aspek, segi|2||2|
家事|かじ|Pekerjaan rumah tangga|2||2|
徹底|てってい|Ketuntasan, kesungguhan|2||1|
始め|はじめ|Permulaan, awal|2||2|
計る|はかる|Mengukur, menghitung waktu|2||3|
率|りつ|Persentase, rasio|2||2|
はまる|はまる|Terjerumus, terperosok|2||3|
陽気|ようき|Gembira, riang|2||2|
商店街|しょうてんがい|Kawasan pertokoan|2||2|
申し出る|もうしでる|Mengajukan, melapor|2||3|n2c
形式|けいしき|Bentuk|2||2|
引き離す|ひきはなす|Memisahkan, meninggalkan jauh|2||3|
従業員|じゅうぎょういん|Pegawai, pekerja|2||2|
詰め込む|つめこむ|Mengisi, berjejal|2||3|
根本的|こんぽんてき|Mendasar, fundamental|2||8|
事業|じぎょう|Usaha, proyek|2||2|
志|こころざし|Semangat, kehendak|2||2|
書物|しょもつ|Buku, kitab|2||2|
惜しむ|おしむ|Menyesali, menyesal|2||3|
取り返す|とりかえす|Mengambil kembali, merebut kembali|2||3|
所有|しょゆう|Kepemilikan|2||1|
反発|はんぱつ|Penentangan, pemberontakan|2||1|
最大限|さいだいげん|Maksimum|2||2|n2d
追及|ついきゅう|Penyelidikan, siasat|2||1|
説得力|せっとくりょく|Daya persuasi, daya meyakinkan|2||2|n2g
不良|ふりょう|Berandal, anak nakal|2||2|
後者|こうしゃ|Yang kedua dari dua hal|2||2|
保護者|ほごしゃ|Wali|2||2|
批判|ひはん|Kritik|2||1|n2g
訂正|ていせい|Koreksi|2||1|
触れ合う|ふれあう|Bersentuhan, berinteraksi|2||3|
納める|おさめる|Membayar, menyetor|2||3|
詩|し|Puisi|2||2|
合間|あいま|Selang waktu, waktu luang|2||2|
活用|かつよう|Pemanfaatan, penggunaan praktis|2||1|
甘やかす|あまやかす|Memanjakan|2||3|
劇|げき|Drama|2||2|
後日|ごじつ|Di kemudian hari, lain hari|2||2|
継続|けいぞく|Kelanjutan, melanjutkan|2||1|
あいにく|あいにく|Sayangnya|2||5|
境遇|きょうぐう|Situasi, keadaan|2||2|
越す|こす|Melewati, melampaui|2||3|
根元|ねもと|Dasar, asas|2||2|
飛び上がる|とびあがる|Melompat, meloncat|2||3|
旗|はた|Bendera|2||2|
目前|もくぜん|Di depan mata, sudah dekat|2||2|
ターゲット|たーげっと|Tujuan, sasaran|2||2|
リズム|りずむ|Ritme|2||2|
皆無|かいむ|Kosong, tiada|2||2|
きらきら|きらきら|Berkilauan|2||1|
価値観|かちかん|Sistem nilai|2||2|n2b
公開|こうかい|Publikasi, membuka untuk umum|2||1|
戦略|せんりゃく|Strategi|2||2|
恐れ|おそれ|Takut|2||2|
出世|しゅっせ|Kenaikan pangkat|2||1|
臆病|おくびょう|Penakut, pengecut|2||2|
最善|さいぜん|Terbaik|2||2|
縮める|ちぢめる|Mempersingkat, menyingkatkan|2||3|
尊重|そんちょう|Hormat|2||1|
とどまる|とどまる|Tetap tinggal, terbatas pada|2||3|
委員|いいん|Anggota komite, panitia|2||2|
つくづく|つくづく|Sungguh-sungguh, benar-benar|2||5|
および|および|Dan juga|2||11|
並み|なみ|Setara, biasa|2||2|
大幅|おおはば|Besar-besaran, drastis|2||2|
貢献|こうけん|Sumbangsih|2||1|
快い|こころよい|Menyenangkan, nyaman|2||10|
もとより|もとより|Tentu saja|2||5|
しわ|しわ|Kedut|2||2|
有無|うむ|Ada atau tidaknya|2||2|
食卓|しょくたく|Meja makan|2||2|
願望|がんぼう|Keinginan, kemauan|2||1|
仮|かり|Sementara|2||2|
手早い|てばやい|Cepat|2||10|n2b
対決|たいけつ|Konfrontasi, pertarungan langsung|2||1|
旅立つ|たびだつ|Berangkat, memulai perjalanan|2||3|
関わり|かかわり|Hubungan, pertalian|2||2|
濁る|にごる|Menjadi keruh|2||3|
存在感|そんざいかん|Kehadiran, pengaruh yang terasa|2||2|
雑談|ざつだん|Obrolan santai|2||1|
ぞっと|ぞっと|Merinding, bergidik|2||1|
コツ|こつ|Kiat, trik|2||2|
得|とく|Faedah, keuntungan|2||2|
体制|たいせい|Sistem, struktur|2||2|
支持|しじ|Penyangga, sokongan|2||1|
取り組む|とりくむ|Mengerjakan dengan sungguh-sungguh|2||3|
欲求|よっきゅう|Hasrat, kehendak|2||1|
違反|いはん|Pelanggaran aturan|2||1|n2g
礼儀|れいぎ|Etiket, tata adab|2||2|
行き来|いきき|Bolak-balik, lalu lintas|2||1|n2f
低下|ていか|Kemerosotan, penurunan|2||1|
重視|じゅうし|Mementingkan, menekankan|2||1|n2g
代理|だいり|Wakil, perwakilan|2||1|
調理|ちょうり|Memasak, masakan|2||1|n2a
入れ替わる|いれかわる|Bertukar tempat, digantikan|2||3|
髪型|かみがた|Gaya rambut|2||2|
にらむ|にらむ|Melotot, menatap tajam|2||3|
核|かく|Inti, nuklir|2||2|
メリット|めりっと|Kebaikan, keuntungan|2||2|
代々|だいだい|Turun-temurun, dari generasi ke generasi|2||2|
気恥ずかしい|きはずかしい|Agak malu|2||10|
山ほど|やまほど|Sangat banyak, setumpuk|2||5|
心境|しんきょう|Suasana hati, kondisi batin|2||2|
取り付ける|とりつける|Memasang, memperoleh persetujuan|2||3|
滑らか|なめらか|Licin, lancar|2||8|
欠かす|かかす|Melewatkan, meninggalkan|2||3|
陸|りく|Darat, daratan|2||2|
決めつける|きめつける|Menghakimi sepihak|2||3|
立ち寄る|たちよる|Mampir|2||3|
学者|がくしゃ|Ilmuwan, cendekiawan|2||2|
幹|みき|Batang|2||2|
対等|たいとう|Setara, sederajat|2||2|
流行る|はやる|Populer, digemari|2||3|
逃亡|とうぼう|Pelarian, kabur|2||1|
向上|こうじょう|Peningkatan mutu, kemajuan|2||1|
反する|はんする|Bertentangan dengan, melawan|2||14|
プレッシャー|ぷれっしゃー|Desakan, tekanan|2||2|
ライト|らいと|Sinar, cahaya|2||2|
鮮明|せんめい|Jelas|2||8|
最適|さいてき|Optimum|2||8|
自嘲|じちょう|Mengejek diri sendiri, merendahkan diri sendiri|2||1|
表紙|ひょうし|Sampul buku|2||2|
しばしば|しばしば|Sering|2||5|
長引く|ながびく|Berlarut-larut, memakan waktu lama|2||3|
根本|こんぽん|Dasar, asas|2||2|
取り除く|とりのぞく|Menyingkirkan, menghilangkan|2||3|
体質|たいしつ|Kondisi bawaan tubuh|2||2|
乏しい|とぼしい|Kekurangan, kikir|2||10|
駆け込む|かけこむ|Berlari masuk|2||3|
専念|せんねん|Memusatkan perhatian sepenuhnya|2||1|
公式|こうしき|Resmi|2||8|
済ます|すます|Menyelesaikan, membereskan|2||3|
客観的|きゃっかんてき|Objektif|2||8|
費やす|ついやす|Menghabiskan waktu, uang atau tenaga|2||3|
開放|かいほう|Membuka untuk umum, membebaskan|2||1|n2a
個性|こせい|Keunikan pribadi, individualitas|2||2|
設計|せっけい|Desain, rancangan|2||1|
用心|ようじん|Langkah pencegahan|2||1|
わくわく|わくわく|Berdebar-debar, bersemangat|2||1|
マイナス|まいなす|Negatif, minus|2||1|
プラス|ぷらす|Positif|2||1|
ちらちら|ちらちら|Melirik berkali-kali, sesekali melirik|2||1|
初期|しょき|Permulaan, asal|2||2|
無縁|むえん|Tidak ada hubungan, tidak berkaitan|2||2|
徹夜|てつや|Begadang semalaman|2||1|
濃厚|のうこう|Pekat, kaya|2||8|
権|けん|Hak, wewenang|2||2|
成し遂げる|なしとげる|Mencapai, berhasil menuntaskan|2||3|
読者|どくしゃ|Pembaca|2||2|
独占|どくせん|Monopoli|2||1|
苦戦|くせん|Pertarungan sengit, perjuangan berat|2||1|
考え事|かんがえごと|Hal yang dipikirkan, pikiran|2||2|n2b
早口|はやくち|Bicara cepat|2||2|
発達|はったつ|Perkembangan, pertumbuhan|2||1|
養う|やしなう|Menafkahi, membina|2||3|
分野|ぶんや|Bidang, negara|2||2|
推薦|すいせん|Rekomendasi, saran|2||1|
無責任|むせきにん|Tidak bertanggung jawab|2||2|
実績|じっせき|Prestasi, rekam jejak|2||2|
悪口|わるくち|Ucapan buruk tentang orang lain|2||2|
特性|とくせい|Sifat|2||2|
補う|おぎなう|Mencukupi, menambah|2||3|
ばっちり|ばっちり|Pas sekali|2||5|
タイム|たいむ|Catatan waktu, rekor waktu|2||2|
正当|せいとう|Sah, dapat dibenarkan|2||8|n2c
務め|つとめ|Tugas, kewajiban|2||2|
慌ただしい|あわただしい|Sibuk, ribut|2||10|
敗れる|やぶれる|Gagal, kalah|2||3|
出場|しゅつじょう|Partisipasi, keikutsertaan|2||1|n2c
大臣|だいじん|Menteri|2||2|
行事|ぎょうじ|Acara, kegiatan|2||2|
果実|かじつ|Buah|2||2|n2b
限りない|かぎりない|Tak terbatas, tak berujung|2||10|
前〜|ぜん|Sebelumnya, mantan|2||13|
相違|そうい|Perbedaan, beda|2||1|
成人|せいじん|Dewasa|2||1|
緩やか|ゆるやか|Landai, lambat|2||8|
憂鬱|ゆううつ|Depresi|2||2|
たどる|たどる|Menelusuri, mengikuti jejak|2||3|
軽々|かるがる|Mudah, senang|2||5|
莫大|ばくだい|Banyak, besar|2||8|
書き込む|かきこむ|Menuliskan, mengisi, mengirim komentar|2||3|n2c
反抗|はんこう|Penentangan, resistensi|2||1|
妥当|だとう|Pantas, wajar|2||1|
〜離れ|ばなれ|Menjauh atau lepas dari|2||12|
見過ごす|みすごす|Melewatkan, membiarkan|2||3|
手応え|てごたえ|Sambutan, balasan|2||2|
制作|せいさく|Pembuatan karya, produksi|2||1|n2f
手当て|てあて|Tunjangan, perawatan|2||1|n2c
実践|じっせん|Penerapan dalam praktik|2||1|
仕上げる|しあげる|Menyelesaikan, memberi sentuhan akhir|2||3|
各自|かくじ|Masing-masing|2||2|
見込み|みこみ|Kemungkinan, kesempatan|2||2|
徒歩|とほ|Jalan kaki|2||2|
組み合わせる|くみあわせる|Membuat, menggabungkan|2||3|
要因|よういん|Faktor utama, penyebab utama|2||2|
かい|かい|(partikel tanya) kah|2||2|
まれ|まれ|Langka|2||8|
プラン|ぷらん|Rencana, rancangan|2||2|
じりじり|じりじり|Pelan-pelan, sedikit demi sedikit|2||1|
スムーズ|すむーず|Lancar, tanpa hambatan|2||8|
浜|はま|Pantai|2||2|
労働|ろうどう|Tenaga kerja, kerja|2||1|
節|ふし|Bagian, ruas|2||2|
居心地|いごこち|Kenyamanan, rasa betah|2||2|
善|ぜん|Baik|2||2|
悔やむ|くやむ|Menyesali, menyesal|2||3|
学問|がくもん|Disiplin ilmu|2||1|
見舞う|みまう|Menjenguk, menengok (orang sakit)|2||3|
先行|せんこう|Mendahului, berjalan lebih dulu|2||1|
近頃|ちかごろ|Akhir-akhir ini|2||2|
同等|どうとう|Setara, sederajat|2||2|
奥深い|おくふかい|Dalam, mendalam|2||10|
呼びかけ|よびかけ|Seruan, imbauan|2||2|
法則|ほうそく|Hukum, kaidah|2||2|
補助|ほじょ|Bantuan, sokongan|2||1|
渋い|しぶい|Keren, berkelas dengan sederhana|2||10|
束ねる|たばねる|Menggabungkan, menyatukan|2||3|
敬意|けいい|Penghargaan, kehormatan|2||2|
プライベート|ぷらいべーと|Pribadi, perseorangan|2||8|
こそこそ|こそこそ|Diam-diam, sembunyi-sembunyi|2||1|
リラックス|りらっくす|Mengendurkan, beristirahat|2||1|
年月|としつき|Tahun dan bulan, perjalanan waktu|2||2|
視察|しさつ|Peninjauan langsung, inspeksi|2||1|
隔てる|へだてる|Memisahkan, membatasi|2||3|
見当|けんとう|Dugaan, ramalan|2||2|
集中力|しゅうちゅうりょく|Konsentrasi|2||2|n2d
休暇|きゅうか|Liburan|2||2|
有力|ゆうりょく|Berpengaruh|2||8|n2d
観測|かんそく|Pengamatan|2||1|n2b
考え直す|かんがえなおす|Memikirkan kembali, mempertimbangkan ulang|2||3|
製造|せいぞう|Produksi|2||1|
窓際|まどぎわ|Dekat jendela, tepi jendela|2||2|
論|ろん|Teori, argumen|2||2|
くっきり|くっきり|Jelas, tegas|2||5|
凝る|こる|Tergila-gila, asyik menekuni|2||3|
害|がい|Kerugian|2||2|
お越し|おこし|Kedatangan, kunjungan|2||2|
生存|せいぞん|Kesintasan, tahan hidup|2||1|
革命|かくめい|Revolusi|2||2|
蓄積|ちくせき|Akumulasi, penumpukan|2||1|
早急|さっきゅう|Mendesak, perlu segera|2||2|
弱|じゃく|Kurang sedikit dari|2||12|
賞|しょう|Imbalan, hadiah|2||2|
荒らす|あらす|Menghamburkan, menghancurkan|2||3|
引き込む|ひきこむ|Menarik ke dalam, memasukkan|2||3|
探し出す|さがしだす|Berhasil menemukan setelah mencari|2||3|
好ましい|このましい|Diinginkan, disukai|2||10|
行列|ぎょうれつ|Antre, antrean|2||1|
公表|こうひょう|Pengumuman resmi, publikasi|2||1|
つながり|つながり|Hubungan, pertalian|2||2|
積み重ねる|つみかさねる|Menumpuk, menimbun|2||3|
定義|ていぎ|Definisi|2||1|
芽生える|めばえる|Bertunas, mulai tumbuh|2||3|
欠く|かく|Kurang, kehilangan|2||3|
計|けい|Kumpulan, jumlah|2||2|
水分|すいぶん|Air, kandungan air|2||2|
心理|しんり|Keadaan batin, psikologi|2||2|
切り取る|きりとる|Memotong, menyingkirkan|2||3|n2e
惑わす|まどわす|Menyamarkan, menyesatkan|2||3|
畳む|たたむ|Melipat|2||3|
延長|えんちょう|Sambungan, lanjutan|2||1|n2a
仮定|かてい|Asumsi, pengandaian|2||1|
衰える|おとろえる|Melemah, merosot|2||3|
作者|さくしゃ|Pengarang|2||2|n2a
原理|げんり|Prinsip|2||2|
取り巻く|とりまく|Mengelilingi, melingkupi|2||3|
成分|せいぶん|Bahan, komposisi|2||2|
焦点|しょうてん|Fokus, titik fokus|2||2|
就く|つく|Menduduki (jabatan), memulai pekerjaan|2||3|
こだわり|こだわり|Keteguhan, obsesi|2||2|
競う|きそう|Bersaing, berlomba|2||3|
恩恵|おんけい|Manfaat, keuntungan|2||2|
入れ替える|いれかえる|Bertukar, menukar|2||3|
打ち消す|うちけす|Menyangkal, meniadakan|2||3|
思いがけない|おもいがけない|Tak terduga|2||9|
規定|きてい|Peraturan, aturan|2||1|
たくましい|たくましい|Tegap, sasa|2||10|
重苦しい|おもくるしい|Menyesakkan, berat|2||10|
謙遜|けんそん|Kerendahan hati, merendah|2||1|
危機感|ききかん|Rasa krisis, rasa bahaya|2||2|n2e
焦げる|こげる|Hangus, gosong|2||3|
頂上|ちょうじょう|Atas|2||2|
著しい|いちじるしい|Penting, nyata|2||10|
定まる|さだまる|Ditetapkan, menjadi tetap|2||3|
看病|かんびょう|Perawatan orang sakit|2||1|
寝不足|ねぶそく|Kurang tidur|2||8|
臨時|りんじ|Sementara, khusus, di luar jadwal|2||2|
延びる|のびる|Diperpanjang, tertunda|2||3|
項目|こうもく|Lema|2||2|
物足りない|ものたりない|Kurang memuaskan, terasa kurang|2||9|
素質|そしつ|Bakat, anugerah|2||2|
溝|みぞ|Parit, celah|2||2|
事柄|ことがら|Perkara, hal|2||2|
言葉遣い|ことばづかい|Tutur kata, cara berbicara|2||2|
克服|こくふく|Mengatasi, menguasai|2||1|
活気|かっき|Semangat, jiwa|2||2|
溶け込む|とけこむ|Berbaur, menyatu|2||3|
年代|ねんだい|Generasi, kelompok usia|2||2|
安易|あんい|Terlalu mudah, kurang pertimbangan|2||8|
確立|かくりつ|Pembangunan, pembentukan|2||1|
充満|じゅうまん|Penuh sesak, kepenuhan|2||1|
娯楽|ごらく|Hiburan|2||2|
適度|てきど|Sederhana, bersahaja|2||2|
読み上げる|よみあげる|Membaca dengan suara lantang|2||3|
取り合う|とりあう|Berebut, memperebutkan|2||3|
弱まる|よわまる|Melemah, mereda|2||3|
改良|かいりょう|Pemulihan, reformasi|2||1|
移行|いこう|Peralihan, transisi|2||1|n2f
空想|くうそう|Imajinasi|2||1|
最小限|さいしょうげん|Minimum|2||2|n2d
簡潔|かんけつ|Ringkas, singkat|2||8|
大手|おおて|Perusahaan besar|2||2|
承認|しょうにん|Pengesahan, persetujuan|2||1|
多大|ただい|Besar, sangat banyak|2||2|
思い通り|おもいどおり|Sesuai keinginan, sesuai harapan|2||8|
追い返す|おいかえす|Mengusir kembali|2||3|
沿う|そう|Menyusuri, mengikuti sepanjang|2||3|
産|さん|Hasil produksi, asal produk|2||2|
ギャップ|ぎゃっぷ|Ruang, jarak|2||2|
アプローチ|あぷろーち|Mendekati, pendekatan|2||1|
早まる|はやまる|Dimajukan, menjadi lebih awal|2||3|
消化|しょうか|Pencernaan|2||1|
無口|むくち|Berat mulut|2||2|
全面的|ぜんめんてき|Menyeluruh, sepenuhnya|2||8|
苦|く|Penderitaan, kesusahan|2||2|
過激|かげき|Ekstrem, radikal|2||8|
実質|じっしつ|Pada dasarnya, secara efektif|2||2|
良好|りょうこう|Baik, bagus|2||2|
意義|いぎ|Arti, makna|2||2|
辞退|じたい|Penolakan, keengganan|2||1|
誠に|まことに|Sungguh, sangat|2||5|
活発|かっぱつ|Bersemangat, riang|2||8|
人柄|ひとがら|Watak, kepribadian|2||2|
視野|しや|Ruang pandang, lapang pandang|2||2|
発明|はつめい|Temuan, penemuan baru|2||1|
反映|はんえい|Cerminan|2||1|
発行|はっこう|Penerbitan|2||1|n2f
そろえる|そろえる|Melengkapi, menyeragamkan|2||3|
蓄える|たくわえる|Menyimpan, menabung|2||3|
見通し|みとおし|Prospek, pandangan ke depan|2||2|n2d
めったに|めったに|Jarang sekali|2||5|
呼び名|よびな|Nama sebutan, julukan|2||2|
洗練|せんれん|Kehalusan, kecanggihan|2||1|
損なう|そこなう|Merusak, merugikan|2||3|
乱れ|みだれ|Kekacauan, gangguan|2||2|
出版|しゅっぱん|Penerbitan|2||1|
総合|そうごう|Sintesis|2||1|
前者|ぜんしゃ|Yang pertama dari dua hal|2||2|n2e
ありのまま|ありのまま|Apa adanya, sebenarnya|2||2|
備わる|そなわる|Dilengkapi dengan, dipasangi|2||3|
共同|きょうどう|Kerja sama, bersama-sama|2||1|
乗客|じょうきゃく|Penumpang, pasasir|2||2|
立ち上げる|たちあげる|Memulai, meluncurkan|2||3|
日課|にっか|Rutinitas harian|2||2|
対話|たいわ|Dialog, percakapan|2||1|
わきまえる|わきまえる|Memahami batas, tahu menempatkan diri|2||3|
メーカー|めーかー|Pabrikan|2||2|
不公平|ふこうへい|Ketidakadilan|2||2|
短期間|たんきかん|Jangka pendek, waktu singkat|2||2|n2g
負|ふ|Negatif, minus|2||2|
生き生き|いきいき|Dengan penuh semangat, segar|2||1|
遅れ|おくれ|Keterlambatan|2||2|
不都合|ふつごう|Kesulitan|2||8|
思う存分|おもうぞんぶん|Sepuas hati, sepuasnya|2||5|
半数|はんすう|Separuh, setengah|2||2|
転じる|てんじる|Beralih, berubah|2||3|
劇的|げきてき|Menarik, dramatik|2||8|
早める|はやめる|Memajukan jadwal, mempercepat|2||3|
心身|しんしん|Jiwa dan raga, mental dan fisik|2||2|
収集|しゅうしゅう|Pengumpulan, koleksi|2||1|
痛める|いためる|Melukai|2||3|
格段|かくだん|Sangat jauh (perbedaan), jauh lebih baik|2||2|
度々|たびたび|Sering, berulang kali|2||5|
沖|おき|Laut lepas, lepas pantai|2||2|
メディア|めでぃあ|Media|2||2|
転換|てんかん|Peralihan, perubahan arah|2||1|
第一歩|だいいっぽ|Permulaan, pembukaan|2||2|
定着|ていちゃく|Menetap, mengakar|2||1|n2c
文書|ぶんしょ|Dokumen|2||2|
格別|かくべつ|Luar biasa, istimewa|2||5|
受け付ける|うけつける|Menerima pendaftaran atau permohonan|2||3|
実施|じっし|Pelaksanaan|2||1|n2f
近年|きんねん|Tahun-tahun belakangan ini, beberapa tahun terakhir|2||2|
当てはまる|あてはまる|Sesuai, berlaku untuk|2||3|
普及|ふきゅう|Penyebaran, penularan|2||1|
柔軟|じゅうなん|Luwes, fleksibel|2||8|
長期|ちょうき|Jangka panjang|2||2|n2g
着|ちゃく|Tiba, sampai|2||9|
省く|はぶく|Menghilangkan bagian yang tidak perlu|2||3|
着実|ちゃくじつ|Tetap, kukuh|2||2|
戦後|せんご|Pascaperang|2||2|
順序|じゅんじょ|Aturan, susunan|2||2|
思いやり|おもいやり|Pertimbangan, timbang rasa|2||2|
悩ます|なやます|Meresahkan, membuat pusing|2||3|
進出|しんしゅつ|Maju, perkembangan|2||1|
実態|じったい|Kenyataan, realitas|2||2|
つなげる|つなげる|Menyambungkan, menghubungkan|2||3|
掲載|けいさい|Memuat, menerbitkan tulisan|2||1|
住宅|じゅうたく|Rumah tinggal, perumahan|2||2|
請求|せいきゅう|Tagihan, permintaan pembayaran|2||1|
望ましい|のぞましい|Diinginkan, sebaiknya|2||10|
妨げる|さまたげる|Menghalangi, menghambat|2||3|
無条件|むじょうけん|Tanpa syarat|2||2|
試み|こころみ|Upaya, usaha|2||2|
ボス|ぼす|Bos|2||2|
不可欠|ふかけつ|Penting, perlu|2||2|
全般|ぜんぱん|Menyeluruh, umum|2||2|
相次ぐ|あいつぐ|Berturut-turut terjadi, silih berganti|2||3|
先立つ|さきだつ|Mengawali, mendahului|2||3|
景気|けいき|Kondisi ekonomi, keadaan bisnis|2||2|
教訓|きょうくん|Pelajaran, hikmah|2||1|
平成|へいせい|Era Heisei (1989–2019)|2||2|
意欲|いよく|Keinginan, hasrat|2||2|
両国|りょうこく|Kedua negara|2||2|
会見|かいけん|Perundingan, temu ramah|2||1|
クリスマス|くりすます|Natal|2||2|
足下|あしもと|Sekitar kaki|2||2|
〜祭|さい|Festival|2||12|
ぬいぐるみ|ぬいぐるみ|Boneka, boneka berisi|2||2|
飛行|ひこう|Penerbangan|2||1|
フロア|ふろあ|Lantai|2||2|
警官|けいかん|Polisi|5||2|
アイス|あいす|Es krim|2||2|
習得|しゅうとく|Memperoleh keterampilan, menguasai|2||1|
真|しん|Kebenaran, kenyataan|2||2|
照れくさい|てれくさい|Malu, canggung|2||10|
江戸|えど|Edo, nama lama Tokyo|2||2|
物資|ぶっし|Barang, perbekalan|2||2|
我が国|わがくに|Negara kita|2||9|
新作|しんさく|Karya baru, produk baru|2||1|n2d
初心者|しょしんしゃ|Pemula|2||2|
個体|こたい|Individu|2||2|
神話|しんわ|Mitos|2||2|
変換|へんかん|Konversi, pengubahan|2||1|
正座|せいざ|Duduk bersimpuh gaya seiza|2||1|
仕様|しよう|Spesifikasi|2||2|
商会|しょうかい|Firma dagang, perusahaan|2||2|
買い取る|かいとる|Memperoleh, membeli|2||3|
脈|みゃく|Pulsa, nadi|2||2|
転校|てんこう|Pindah sekolah|2||1|
きょろきょろ|きょろきょろ|Melirik ke sana kemari|2||1|
木製|もくせい|Kayu|2||2|
ぼろぼろ|ぼろぼろ|Compang-camping|2||9|
車両|しゃりょう|Kendaraan|2||2|
封|ふう|Segel|2||2|
張り詰める|はりつめる|Menegang, menjadi tegang|2||3|
勧誘|かんゆう|Memujuk, meyakinkan|2||1|
収納|しゅうのう|Menyimpan, ruang penyimpanan|2||1|
かわいらしい|かわいらしい|Menggemaskan|2||10|
〜羽|わ|Penghitung burung dan kelinci|2||12|
ガード|がーど|Pengawal, garda|2||1|
相対|そうたい|Relatif, berhadapan|2||1|
創造|そうぞう|Penciptaan|2||1|
勝者|しょうしゃ|Pemenang|2||2|
飛び立つ|とびたつ|Lepas landas, terbang pergi|2||3|
声色|こわいろ|Nada, intonasi|2||2|
分解|ぶんかい|Dekomposisi|2||1|
早足|はやあし|Langkah cepat|2||2|
シリーズ|しりーず|Seri|2||2|
オリジナル|おりじなる|Asli|2||8|
自我|じが|Ego, jati diri|2||2|
数値|すうち|Nilai numerik, angka|2||2|n2b
酸素|さんそ|Oksigen, zat asam|2||2|
取得|しゅとく|Pemerolehan|2||1|
変形|へんけい|Transformasi|2||1|
すく|すく|Menjadi kosong atau lapar|2||3|
鈍感|どんかん|Tidak peka, lamban|2||2|
この度|このたび|Kali ini, baru-baru ini|2||2|
勝敗|しょうはい|Menang kalah, hasil pertandingan|2||2|
視覚|しかく|Penglihatan, visi|2||2|
組み込む|くみこむ|Memasukkan sebagai bagian, mengintegrasikan|2||3|
別荘|べっそう|Vila|2||2|
アクセサリー|あくせさりー|Aksesori|2||2|
合宿|がっしゅく|Kamp latihan, menginap bersama|2||1|
しかしながら|しかしながら|Namun|2||11|
引き止める|ひきとめる|Menahan, mencegah pergi|2||3|
編集|へんしゅう|Menyunting|2||1|
引き渡す|ひきわたす|Membawa, menyerahkan|2||3|
至急|しきゅう|Cepat, segera|2||2|
極まりない|きわまりない|Sangat, luar biasa|2||10|
ごろごろ|ごろごろ|Berguling-guling|2||5|
哲学|てつがく|Filsafat, falsafah|2||2|
雑草|ざっそう|Rumput liar|2||2|
燃料|ねんりょう|Bahan bakar|2||2|
野生|やせい|Liar, hidup di alam bebas|2||1|
遡る|さかのぼる|Menelusuri ke masa lalu|2||3|
論理|ろんり|Logika, mantik|2||2|
マスコミ|ますこみ|Media massa|2||2|
しっとり|しっとり|Lembap|2||1|
部署|ぶしょ|Bagian, divisi dalam organisasi|2||2|
視力|しりょく|Penglihatan, visi|2||2|
保険|ほけん|Asuransi|2||2|
ぞろぞろ|ぞろぞろ|Berbondong-bondong, beramai-ramai|2||5|
大喜び|おおよろこび|Keseronokan, kegembiraan|2||1|
縮む|ちぢむ|Mengecil, menciut|2||3|
輸送|ゆそう|Transportasi, perhubungan|2||1|
小物|こもの|Pernak-pernik, aksesori|2||2|
競技|きょうぎ|Pertandingan|2||1|
製作|せいさく|Pembuatan, produksi|2||1|n2d
彫刻|ちょうこく|Pahatan, patung|2||1|
寄り道|よりみち|Mampir di tengah jalan|2||1|
よほど|よほど|Sungguh, amat|2||5|
もやもや|もやもや|Kabur, samar-samar|2||1|
ぶるぶる|ぶるぶる|Gemetar, menggigil|2||5|
地帯|ちたい|Zona, kawasan|2||2|
補足|ほそく|Pelengkap, penggenap|2||1|
商業|しょうぎょう|Perdagangan|2||2|
差し入れ|さしいれ|Bingkisan untuk memberi semangat|2||1|
善意|ぜんい|Niat baik|2||2|
一段落|いちだんらく|Selesai satu tahap, mereda sejenak|2||1|n2f
精一杯|せいいっぱい|Sekuat tenaga, sekuat kemampuan|2||2|
奥底|おくそこ|Lubuk, kedalaman|2||2|
賢者|けんじゃ|Orang bijak, bijaksana|2||2|
一理|いちり|Ada benarnya, ada alasan yang masuk akal|2||2|n2f
上達|じょうたつ|Kemajuan dalam keterampilan|2||1|
慣れ|なれ|Kebiasaan, terbiasa|2||2|
行き着く|いきつく|Tiba, sampai di tujuan|2||3|
さみしい|さみしい|Kesepian|2||10|
常連|じょうれん|Pelanggan tetap|2||2|
諸〜|しょ|Berbagai|2||13|
ハードル|はーどる|Halangan, rintangan|2||2|
非常識|ひじょうしき|Tidak masuk akal, kurang akal sehat|2||2|
高み|たかみ|Tempat tinggi, ketinggian|2||2|
気分転換|きぶんてんかん|Penyegaran suasana, ganti suasana|2||2|
議員|ぎいん|Anggota dewan, anggota parlemen|2||2|
おごる|おごる|Mentraktir|2||3|
飼い主|かいぬし|Pemilik hewan peliharaan|2||2|
絡まる|からまる|Terlilit, tersangkut|2||3|
ぶら下げる|ぶらさげる|Menggantungkan|2||3|
立ち並ぶ|たちならぶ|Berjajar|2||3|
昔話|むかしばなし|Dongeng|2||2|
台無し|だいなし|Rusak total, sia-sia|2||2|
待ち伏せ|まちぶせ|Menyergap, mengintai|2||1|
芽|め|Tunas, anakan|2||2|
作法|さほう|Etiket, tata adab|2||2|
鎮める|しずめる|Menenangkan, meredakan|2||3|
編|へん|Penyusunan, penyuntingan|2||2|
続行|ぞっこう|Meneruskan kegiatan|2||1|
演劇|えんげき|Pentas, drama|2||2|
工作|こうさく|Kerajinan tangan, prakarya|2||1|
協会|きょうかい|Perkumpulan|2||2|
誰一人|だれひとり|Seorang pun (dengan negatif)|2||5|n2b
ごちゃごちゃ|ごちゃごちゃ|Berantakan, campur aduk|2||1|
シフト|しふと|Shift kerja, jadwal kerja|2||1|
ざわざわ|ざわざわ|Riuh, gaduh|2||1|
稼ぎ|かせぎ|Penghasilan, pendapatan|2||2|
ゆがみ|ゆがみ|Distorsi, penyimpangan|2||2|
欄|らん|Kolom, kotak isian|2||2|
真似る|まねる|Mencontoh, meniru|2||3|
見分ける|みわける|Membedakan, mengenali|2||3|n2b
善良|ぜんりょう|Baik hati, jujur|2||2|
打ち上げる|うちあげる|Meluncurkan, menembakkan ke udara|2||3|
切れ|きれ|Potong, keping|2||2|
感性|かんせい|Kepekaan|2||2|
中継|ちゅうけい|Siaran langsung, siaran relai|2||1|
拡張|かくちょう|Tambahan, perkembangan|2||1|
損害|そんがい|Kerugian, kecelakaan|2||2|
憤慨|ふんがい|Kemarahan, kekecewaan|2||1|
不完全|ふかんぜん|Inkomplet|2||2|n2e
簡易|かんい|Sederhana, praktis|2||2|
誰しも|だれしも|Siapa pun|2||9|
民族|みんぞく|Etnis, suku bangsa|2||2|
昼過ぎ|ひるすぎ|Selepas tengah hari|2||2|
入場|にゅうじょう|Masuk, memasuki (tempat)|2||1|n2c
抜け落ちる|ぬけおちる|Keluar, tanggal|2||3|
名物|めいぶつ|Produk khas, makanan khas daerah|2||2|
適性|てきせい|Bakat, kecocokan|2||2|
審判|しんぱん|Hakim, juri|2||1|
インパクト|いんぱくと|Dampak, kesan kuat|2||2|
歯車|はぐるま|Roda gigi|2||2|
外観|がいかん|Penampilan, tampang|2||2|
教養|きょうよう|Wawasan, pengetahuan umum|2||2|
段取り|だんどり|Merancang, memprogram|2||2|
遠回り|とおまわり|Jalan memutar|2||1|
連れ|つれ|Bersama, ditemani|2||2|
育成|いくせい|Pembinaan, pemupukan|2||1|
宿泊|しゅくはく|Menginap|2||1|
攻め|せめ|Serangan, serang|2||2|
吸い取る|すいとる|Menyedot, menyerap|2||3|
境界|きょうかい|Batas, perbatasan|2||2|
むかつく|むかつく|Kesal, jengkel|2||3|
続々|ぞくぞく|Satu demi satu, berturut-turut|2||5|
運び|はこび|Kemajuan, tahap|2||2|n2d
用途|ようと|Kegunaan, tujuan penggunaan|2||2|
スクリーン|すくりーん|Layar|2||2|
催促|さいそく|Mendesak, meminta|2||1|
部門|ぶもん|Departemen|2||2|
人前|ひとまえ|Di depan orang, di depan umum|2||2|n2b
日光|にっこう|Sinar matahari|2||2|
礼儀正しい|れいぎただしい|Sopan santun|2||10|
目印|めじるし|Markah tanah, tengaran|2||2|
区切る|くぎる|Memisahkan, membatasi|2||3|
揚げる|あげる|Menggoreng dalam minyak banyak, menaikkan|2||3|
ふんわり|ふんわり|Lembut dan empuk, ringan mengambang|2||5|
幼児|ようじ|Balita|2||2|
遠方|えんぽう|Tempat jauh, kejauhan|2||2|
展示|てんじ|Pertunjukan, pameran|2||1|
片〜|かた|Satu sisi, sebelah|2||13|
空洞|くうどう|Ruang, lubang|2||2|
分裂|ぶんれつ|Pemisahan, perpecahan|2||1|
天候|てんこう|Cuaca, kondisi cuaca|2||2|
上部|じょうぶ|Bagian atas, permukaan|2||2|
出回る|でまわる|Beredar di pasaran, muncul di pasar|2||3|
ごくごく|ごくごく|Benar, sungguh|2||5|
知能|ちのう|Intelek, akal|2||2|
直径|ちょっけい|Diameter|2||2|
浸す|ひたす|Membenamkan, mencelup|2||3|
〜宛て|あて|Ditujukan kepada|2||12|
退場|たいじょう|Keluar (dari ruangan, lapangan)|2||1|
実る|みのる|Berbuah, membuahkan hasil|2||3|
合同|ごうどう|Gabungan, persatuan|2||1|
でたらめ|でたらめ|Sembarangan, omong kosong|2||2|
せっせと|せっせと|Dengan rajin, dengan tekun|2||5|
ベテラン|べてらん|Veteran|2||2|
ひそひそ|ひそひそ|Berbisik-bisik|2||5|
鑑賞|かんしょう|Apresiasi, menikmati (seni)|2||1|
戦法|せんぽう|Taktik|2||2|
考察|こうさつ|Kajian, pembahasan|2||1|n2b
出演|しゅつえん|Tampil dalam acara atau pertunjukan|2||1|n2c
騒々しい|そうぞうしい|Ramai, ribut|2||10|
取りかかる|とりかかる|Mulai mengerjakan|2||3|
ブランド|ぶらんど|Merek|2||2|
創作|そうさく|Penciptaan|2||1|
表れる|あらわれる|Tampak, terwujud|2||3|
麓|ふもと|Dasar, asas|2||2|
器具|きぐ|Peranti|2||2|
退出|たいしゅつ|Meninggalkan ruangan|2||1|
党|とう|Partai politik|2||2|
リクエスト|りくえすと|Permintaan, permohonan|2||1|
言い換える|いいかえる|Memparafrasakan|2||3|
染み込む|しみこむ|Meresap|2||3|
駆け引き|かけひき|Taktik, siasat|2||1|
児|じ|Anak|2||9|
蒸発|じょうはつ|Penguapan, evaporasi|2||1|
質素|しっそ|Sederhana, tidak mewah|2||2|
偏る|かたよる|Condong, miring ke satu sisi|2||3|
情景|じょうけい|Pemandangan|2||2|
抱っこ|だっこ|Gendongan, mendekap|2||1|
順位|じゅんい|Peringkat|2||2|
苦情|くじょう|Keluhan, rungutan|2||2|
社会人|しゃかいじん|Orang dewasa yang bekerja, anggota masyarakat|2||2|n2a
言いつける|いいつける|Menyuruh, mengadukan|2||3|
近しい|ちかしい|Akrab, dekat|2||10|
ティッシュ|てぃっしゅ|Serbet, tisu toilet|2||2|
のろのろ|のろのろ|Lambat, perlahan|2||1|
海上|かいじょう|Di laut, permukaan laut|2||2|
粗末|そまつ|Sederhana, berkualitas rendah|2||2|
民家|みんか|Rumah penduduk|2||2|
居眠り|いねむり|Mengantuk, tertidur sebentar|2||1|
有意義|ゆういぎ|Berguna, berfaedah|2||2|
指図|さしず|Perintah, instruksi|2||1|n2g
しんと|しんと|Hening senyap|2||1|
眺め|ながめ|Pemandangan, panorama|2||2|
効力|こうりょく|Kemanjuran, kemujaraban|2||2|n2f
海水|かいすい|Air asin, air laut|2||2|
腫れる|はれる|Membengkak|2||3|
木材|もくざい|Kayu|2||2|
釣り合う|つりあう|Seimbang, sepadan|2||3|
ショー|しょー|Pertunjukan|2||2|
投票|とうひょう|Pemungutan suara|2||1|
逆効果|ぎゃくこうか|Efek sebaliknya, bumerang|2||2|n2f
反面|はんめん|Di sisi lain, sebaliknya|2||2|
承る|うけたまわる|Menerima pesanan, mendengar (rendah hati)|2||3|
夜間|やかん|Malam|2||2|
極|ごく|Sangat, amat|2||5|
回路|かいろ|Sirkuit, rangkaian|2||2|
和やか|なごやか|Damai, harmonis|2||8|
発散|はっさん|Pelepasan, pancaran|2||1|
息抜き|いきぬき|Beristirahat, istirahat|2||1|
染みる|しみる|Meresap, terasa perih|2||3|
事務|じむ|Pekerjaan kantor, administrasi|2||2|
機械的|きかいてき|Mekanis, tanpa berpikir|2||8|
名門|めいもん|Lembaga ternama, sekolah elite|2||2|
名簿|めいぼ|Daftar nama|2||2|
比例|ひれい|Proporsi, perbandingan|2||1|
作物|さくもつ|Hasil, hasil bumi|2||2|
土台|どだい|Dasar, asas|2||2|
点検|てんけん|Pemeriksaan, inspeksi|2||1|
難|なん|Kesusahan, kesulitan|2||2|
蟻|あり|Semut|2||2|
散らかす|ちらかす|Mengotori, membuat berantakan|2||3|
思い立つ|おもいたつ|Terpikir untuk, memutuskan untuk|2||3|n2g
結う|ゆう|Menyanggul, menata rambut|2||3|
薬品|やくひん|Obat-obatan, bahan kimia|2||2|
ダウン|だうん|Tumbang, kelelahan|2||1|
フリー|ふりー|Bebas|2||8|
文献|ぶんけん|Literatur|2||2|
道端|みちばた|Tepi jalan, pinggir jalan|2||2|
手品|てじな|Sulap|2||2|
保障|ほしょう|Jaminan perlindungan|2||1|
上体|じょうたい|Badan bagian atas|2||2|
明瞭|めいりょう|Nyata, jelas|2||2|
管|くだ|Pipa, tabung|2||2|
どろどろ|どろどろ|Kental, lengket|2||5|
本社|ほんしゃ|Kantor pusat|2||2|
しびれる|しびれる|Kesemutan, mati rasa|2||3|
味わい|あじわい|Rasa, pedar|2||2|
議会|ぎかい|Parlemen, dewan perwakilan|2||2|n2a
好き嫌い|すききらい|Suka dan tidak suka, pilih-pilih|2||2|
客席|きゃくせき|Tempat duduk penonton, tempat duduk penumpang|2||2|
曲線|きょくせん|Kurva|2||2|
垂直|すいちょく|Vertikal, tegak lurus|2||2|
ペンダント|ぺんだんと|Liontin|2||2|
テクニック|てくにっく|Teknik, keterampilan|2||2|
試し|ためし|Percobaan, uji coba|2||2|
志望|しぼう|Hasrat, hendak|2||1|
移住|いじゅう|Hijrah, migrasi|2||1|
断然|だんぜん|Jauh (lebih), jelas|2||5|
個々|ここ|Setiap individu, satu per satu|2||2|
集会|しゅうかい|Pertemuan, rapat|2||1|n2c
主力|しゅりょく|Kekuatan utama, andalan|2||2|
分別|ぶんべつ|Pemilahan, pemisahan menurut jenis|2||1|
今時|いまどき|Sekarang, masa kini|2||5|
涼しい顔|すずしいかお|Wajah tenang tanpa beban|2||9|
ニューヨーク|にゅーよーく|New York|2||2|
分割|ぶんかつ|Divisi|2||1|
増大|ぞうだい|Perkembangan, pembesaran|2||1|
運動神経|うんどうしんけい|Refleks, kemampuan atletik|2||2|
英国|えいこく|Kerajaan Bersatu, Britania Raya|2||2|
紅葉|こうよう|Daun merah musim gugur, momiji|2||1|
差出人|さしだしにん|Pengirim|2||2|
誤り|あやまり|Kesalahan, kekeliruan|2||2|n2f
どうりで|どうりで|Pantas saja|2||5|
アクション|あくしょん|Aksi, tindakan|2||2|
票|ひょう|Suara dalam pemungutan suara|2||2|
食物|しょくもつ|Makanan, pangan|2||2|
栽培|さいばい|Kultivasi, budidaya|2||1|
文庫|ぶんこ|Buku saku|2||2|
予選|よせん|Babak penyisihan, kualifikasi|2||2|
マニュアル|まにゅある|Panduan|2||2|
身の回り|みのまわり|Barang-barang pribadi, keperluan sehari-hari|2||2|
刻み込む|きざみこむ|Mengukir|2||3|
長距離|ちょうきょり|Jarak jauh|2||2|
直結|ちょっけつ|Hubungan langsung|2||1|
取り寄せる|とりよせる|Memesan, mendatangkan|2||3|
削除|さくじょ|Penghapusan|2||1|
大戦|たいせん|Perang dunia|2||2|
深み|ふかみ|Kedalaman, ketebalan|2||2|
不可|ふか|Tidak boleh, tidak mungkin|2||2|
居酒屋|いざかや|Kedai minum dan makan khas Jepang|2||2|
見回る|みまわる|Mengawal, ronda|2||3|n2b
不調|ふちょう|Kondisi buruk, tidak sehat|2||2|
論理的|ろんりてき|Logis, berdasarkan logika|2||8|
根っこ|ねっこ|Akar, pangkal|2||2|
ばったり|ばったり|Bertemu tak terduga|2||5|
機器|きき|Perangkat, peralatan|2||2|
受信|じゅしん|Penerimaan (pesan, siaran)|2||1|
大まか|おおまか|Secara garis besar|2||8|
横取り|よこどり|Pencurian, kecurian|2||1|
突起|とっき|Tersembul, bengkak|2||1|
謙虚|けんきょ|Rendah hati, sederhana|2||8|
剥く|むく|Mengupas|2||3|
グッズ|ぐっず|Merchandise, barang|2||2|
マイペース|まいぺーす|Mengikuti kecepatan sendiri|2||8|
歌詞|かし|Lirik|2||2|
単調|たんちょう|Kesamaan, kebosanan|2||2|
脂肪|しぼう|Lemak|2||2|
道徳|どうとく|Moralitas, sopan santun|2||2|
好感|こうかん|Kesan baik, simpati|2||2|
労働者|ろうどうしゃ|Buruh|2||2|
調節|ちょうせつ|Pengaturan, penyesuaian|2||1|
産物|さんぶつ|Hasil, kelahiran|2||2|
事例|じれい|Contoh, kejadian|2||2|
後ほど|のちほど|Belakang, kemudian|2||5|
回りくどい|まわりくどい|Berbelit-belit, berpusing-pusing|2||10|
騒音|そうおん|Kebisingan, berisik|2||2|
後ろ向き|うしろむき|Menghadap ke belakang|2||2|
短縮|たんしゅく|Mempersingkat, memperpendek|2||1|
積み重なる|つみかさなる|Bertumpuk, menumpuk|2||3|
輝かしい|かがやかしい|Cemerlang, mulia|2||10|
苦難|くなん|Kesusahan, penderitaan|2||2|
決勝|けっしょう|Final|2||2|
当惑|とうわく|Kebingungan, bingung|2||1|
つまずく|つまずく|Tersandung|2||3|
ぐんぐん|ぐんぐん|Dengan pesat, semakin cepat|2||5|
コレクション|これくしょん|Koleksi, kumpulan|2||2|
フルーツ|ふるーつ|Buah|2||2|
キャプテン|きゃぷてん|Kapten|2||2|
コスト|こすと|Biaya, kos|2||2|
自作|じさく|Buatan sendiri, karya sendiri|2||1|n2a
長所|ちょうしょ|Kekuatan, kelebihan|2||2|
白黒|しろくろ|Hitam putih, monokrom|2||2|
循環|じゅんかん|Peredaran|2||1|
概要|がいよう|Ikhtisar, abstrak|2||2|
著者|ちょしゃ|Penulis, pengarang|2||2|
試行錯誤|しこうさくご|Proses coba-coba untuk mencari solusi|2||1|n2f
傷む|いたむ|Rusak, membusuk|2||3|
欠陥|けっかん|Cacat|2||2|
出店|しゅってん|Pembukaan toko baru|2||1|
暦|こよみ|Kalender|2||2|
ひいては|ひいては|Bahkan lebih jauh, pada akhirnya|2||5|
受け身|うけみ|Sikap pasif, bentuk pasif|2||2|
牧場|ぼくじょう|Ladang, ladang ternak|2||2|
かがむ|かがむ|Membungkuk, merunduk|2||3|
別室|べっしつ|Ruangan lain, ruangan terpisah|2||2|
公演|こうえん|Pertunjukan|2||1|
過度|かど|Berlebih-lebihan|2||2|
細部|さいぶ|Rincian, bagian kecil|2||2|
測定|そくてい|Pengukuran|2||1|
勘定|かんじょう|Bon|2||1|
おおむね|おおむね|Pada umumnya, secara garis besar|2||2|
ポット|ぽっと|Teko, poci|2||2|
書店|しょてん|Toko buku|2||2|
若々しい|わかわかしい|Tampak muda|2||10|
手軽|てがる|Mudah, praktis|2||8|
省略|しょうりゃく|Penghilangan bagian, penyingkatan|2||1|
好評|こうひょう|Sambutan baik, ulasan positif|2||8|
依然|いぜん|Masih, tetap seperti semula|2||5|
世界観|せかいかん|Pandangan dunia|2||2|
根気|こんき|Ketetapan, kesungguhan|2||2|
痛ましい|いたましい|Menyedihkan, memilukan|2||10|
木造|もくぞう|Terbuat dari kayu|2||2|
選抜|せんばつ|Pilihan, petik|2||1|
アレンジ|あれんじ|Aransemen|2||1|
着々|ちゃくちゃく|Semakin|2||5|
就寝|しゅうしん|Pergi tidur|2||1|
多額|たがく|Berjumlah besar (uang)|2||8|
声援|せいえん|Dorongan, sokongan|2||1|
全面|ぜんめん|Seluruh permukaan, menyeluruh|2||2|
方式|ほうしき|Metode|2||2|
子育て|こそだて|Mengasuh anak, membesarkan anak|2||1|
使い果たす|つかいはたす|Menghabiskan seluruhnya|2||3|
ぎっしり|ぎっしり|Erat-erat|2||5|
受け持つ|うけもつ|Menangani, bertanggung jawab atas|2||3|
後戻り|あともどり|Mundur, berbalik|2||1|
にじみ出る|にじみでる|Merembes keluar, tampak secara alami|2||3|
近代|きんだい|Zaman modern|2||2|
単身|たんしん|Sendirian, seorang diri|2||2|
差し伸べる|さしのべる|Mengulurkan (tangan), memberi (bantuan)|2||3|
行き過ぎる|いきすぎる|Melewati, melampaui batas|2||3|
コンプレックス|こんぷれっくす|Kompleks, rasa rendah diri|2||2|
少量|しょうりょう|Jumlah kecil, sedikit|2||2|
威張る|いばる|Bersikap sombong, bertingkah angkuh|2||3|
不平|ふへい|Rungutan, pengaduan|2||2|
勤め|つとめ|Pekerjaan, tugas|2||2|
含み|ふくみ|Maksud, makna|2||2|
ぶれる|ぶれる|Goyang, buram (foto, video)|2||3|
省|しょう|Kementerian|2||2|
初夏|しょか|Awal musim panas|2||2|
誌|し|Majalah, jurnal|2||9|
パネル|ぱねる|Panel|2||2|
活力|かつりょく|Tenaga|2||2|
相互|そうご|Timbal balik, saling|2||2|
教員|きょういん|Guru, pengasuh|2||2|
区切り|くぎり|Jeda, tanda baca|2||2|
生まれつき|うまれつき|Sewajarnya|2||2|
追い求める|おいもとめる|Memburu, mengejar-ngejar|2||3|n2a
打ち上げ|うちあげ|Peluncuran (roket), pertunjukan kembang api|2||2|
陸上|りくじょう|Atletik|2||2|
倫理|りんり|Etika, moral|2||2|
コーチ|こーち|Pelatih|2||1|
占う|うらなう|Meramal, menujum|2||3|
国々|くにぐに|Negara-negara|2||2|
昨今|さっこん|Sekarang, masa kini|2||2|
突拍子もない|とっぴょうしもない|Aneh, di luar dugaan|2||9|
受賞|じゅしょう|Meraih penghargaan|2||1|
レール|れーる|Rel, jalur|2||2|
分担|ぶんたん|Pembagian tugas|2||1|
下位|かい|Peringkat rendah, posisi bawah|2||2|
デメリット|でめりっと|Kekurangan, kerugian|2||2|
衛星|えいせい|Satelit|2||2|
児童|じどう|Anak usia sekolah dasar|2||2|
敗者|はいしゃ|Pihak yang kalah|2||2|
高等|こうとう|Tinggi, tingkat lanjut|2||2|
原作|げんさく|Karya asli, sumber asli|2||2|
規律|きりつ|Disiplin|2||2|
略す|りゃくす|Mempersingkat, menyingkatkan|2||3|
ゲスト|げすと|Tamu|2||2|
経費|けいひ|Biaya operasional, pengeluaran|2||2|
行く先|ゆくさき|Tujuan perjalanan|2||2|
水準|すいじゅん|Tingkat, standar|2||2|
湧き出る|わきでる|Memancar keluar, bermunculan|2||3|
催し|もよおし|Acara, kegiatan|2||2|
頂|いただき|Puncak|2||2|
小遣い|こづかい|Uang saku|2||2|
両端|りょうたん|Kedua ujung, kedua sisi|2||2|
うとうと|うとうと|Mengantuk, tertidur sekejap|2||1|
恵み|めぐみ|Karunia, anugerah|2||2|
古風|こふう|Kuno, kolot|2||8|
一抹|いちまつ|Sedikit|2||2|
持続|じぞく|Bertahan, berlangsung terus|2||1|
両立|りょうりつ|Menjalankan dua hal secara bersamaan|2||1|
課する|かする|Membebankan, mengenakan (pajak, tugas)|2||14|
背骨|せぼね|Spina|2||2|
親しむ|したしむ|Menjadi akrab, menikmati (buku, alam)|2||3|
テンポ|てんぽ|Tempo|2||2|
じたばた|じたばた|Meronta-ronta|2||1|
閲覧|えつらん|Membaca, baca|2||1|
お決まり|おきまり|Biasa, rutin|2||2|
主観|しゅかん|Subjektivitas, pendapat pribadi|2||2|
平ら|たいら|Datar, gepeng|2||8|
よそ|よそ|Tempat lain|2||2|
じろじろ|じろじろ|Menatap lekat-lekat|2||5|
読み返す|よみかえす|Membaca ulang|2||3|n2g
追いつく|おいつく|Mengejar, menyusul|2||3|
追い立てる|おいたてる|Menghalau, mengusir|2||3|
取り払う|とりはらう|Menyingkirkan, membongkar|2||3|
得点|とくてん|Skor, perolehan poin|2||1|
選別|せんべつ|Penyortiran, seleksi|2||1|
題|だい|Judul|2||2|
くどい|くどい|Bertele-tele, berbelit-belit|2||10|
社内|しゃない|Dalam perusahaan, internal|2||2|
座標|ざひょう|Koordinat|2||2|
麺|めん|Mi|2||2|
温厚|おんこう|Ramah, lembut|2||8|
アクセル|あくせる|Pedal gas, pedal pemacu|2||2|
不必要|ふひつよう|Tidak perlu|2||8|n2c
かねて|かねて|Dulu|2||5|
噛み合う|かみあう|Saling cocok|2||3|
椀|わん|Mangkuk|2||2|
従事|じゅうじ|Menekuni, bekerja di bidang tertentu|2||1|
楽観的|らっかんてき|Optimis, optimistis|2||8|
鉢|はち|Mangkuk|2||2|
取り替える|とりかえる|Menggantikan, menukarkan|2||3|n2e
走行|そうこう|Berjalan, melaju (kendaraan)|2||1|
フェア|ふぇあ|Pesta, pameran|2||8|
シール|しーる|Stiker, segel|2||2|
試作|しさく|Pembuatan percobaan, prototipe|2||1|n2d
技術者|ぎじゅつしゃ|Insinyur|2||2|
ぱらぱら|ぱらぱら|Rintik-rintik, bertaburan|2||5|
強み|つよみ|Kekuatan, kelebihan|2||2|
段ボール|だんぼーる|Kardus bergelombang|2||2|
日陰|ひかげ|Tempat teduh|2||2|
配布|はいふ|Membagikan, distribusi|2||1|
腸|ちょう|Usus|2||2|
正に|まさに|Tepat, sungguh|2||5|
山頂|さんちょう|Puncak gunung|2||2|
桁|けた|Digit, angka|2||2|
見放す|みはなす|Meninggalkan, membiarkan|2||3|
ショップ|しょっぷ|Toko, kedai|2||2|
批評|ひひょう|Kritik, ulasan|2||1|n2g
知らず知らず|しらずしらず|Tanpa sadar|2||5|
バーベキュー|ばーべきゅー|Barbeku, barbekyu|2||2|
アフリカ|あふりか|Afrika|2||2|
ピアス|ぴあす|Anting tindik|2||2|
なだらか|なだらか|Landai, miring perlahan|2||8|
すらすら|すらすら|Dengan lancar|2||5|
プライバシー|ぷらいばしー|Privasi|2||2|
用語|ようご|Istilah|2||2|
境目|さかいめ|Sempadan, batas|2||2|
大使|たいし|Duta besar, duta|2||2|
旅路|たびじ|Perjalanan, rute perjalanan|2||2|
年末|ねんまつ|Akhir tahun|2||2|
尖る|とがる|Menjadi runcing, meruncing|2||3|
一石二鳥|いっせきにちょう|Sekali mendayung, dua-tiga pulau terlampaui|2||2|n2g
耕す|たがやす|Membajak|2||3|
軟弱|なんじゃく|Lemah, lembek|2||2|
廃止|はいし|Abolisi|2||1|
古典|こてん|Klasik|2||2|
開花|かいか|Berkembang, berbunga|2||1|
締めくくる|しめくくる|Mengakhiri, menutup|2||3|
手本|てほん|Teladan|2||2|
準〜|じゅん|Semi, setingkat di bawah|2||13|
視|し|Menganggap sebagai, memandang sebagai|2||9|
今や|いまや|Sekarang|2||5|
野外|やがい|Luar|2||2|
生態|せいたい|Ekologi|2||2|n2e
売店|ばいてん|Gerai, stan|2||2|
くじ|くじ|Undian|2||2|
年々|ねんねん|Tahunan|2||5|
燭台|しょくだい|Kandil|2||2|
粘土|ねんど|Tanah liat|2||2|
平常心|へいじょうしん|Ketenangan batin|2||2|
蛍光灯|けいこうとう|Lampu fluoresen|2||2|
ロス|ろす|Kehilangan, kerugian|2||1|
ハワイ|はわい|Aloha State, Hawaii|2||2|
減速|げんそく|Perlambatan|2||1|
速める|はやめる|Mempercepat|2||3|
考え出す|かんがえだす|Menyusun, memikirkan|2||3|
ボックス|ぼっくす|Kotak|2||2|
序列|じょれつ|Hierarki|2||2|
帰省|きせい|Pulang kampung|2||1|
長方形|ちょうほうけい|Persegi panjang|2||2|n2f
気後れ|きおくれ|Rasa gentar, minder|2||1|
要点|ようてん|Pokok penting, intisari|2||2|
納まる|おさまる|Tertampung, terselesaikan|2||3|
コンクール|こんくーる|Pertandingan, kompetisi|2||2|
所以|ゆえん|Alasan, sebab|2||2|
分配|ぶんぱい|Pembagian, distribusi|2||1|
いらいら|いらいら|Kesal, jengkel|2||1|
休養|きゅうよう|Rehat, istirahat|2||1|
分量|ぶんりょう|Kuantitas, jumlah|2||2|
役立てる|やくだてる|Memanfaatkan, menggunakan|2||3|
学力|がくりょく|Kemampuan akademik, prestasi belajar|2||2|
ラベル|らべる|Label, etiket|2||2|
メダル|めだる|Medali|2||2|
ミーティング|みーてぃんぐ|Pertemuan|2||2|
売り出す|うりだす|Memasarkan|2||3|
公衆|こうしゅう|Masyarakat umum, publik|2||2|
付属|ふぞく|Afiliasi, pelengkap|2||1|
本文|ほんぶん|Isi utama teks|2||2|
錆|さび|Karat|2||2|
差し引く|さしひく|Mengurangi, memotong|2||3|
主流|しゅりゅう|Arus utama|2||8|
出し入れ|だしいれ|Memasukkan dan mengeluarkan, menyetor dan menarik|2||1|n2c
連結|れんけつ|Koneksi, hubungan|2||1|
開封|かいふう|Membuka segel, membuka surat atau paket|2||1|
オリンピック|おりんぴっく|Olimpiade, Pertandingan Olimpiade|2||2|
見積もる|みつもる|Menaksir, memperkirakan biaya|2||3|
もたもた|もたもた|Lambat, perlahan|2||1|
計測|けいそく|Pengukuran|2||1|
機敏|きびん|Cepat, pantas|2||8|
足腰|あしこし|Kaki dan pinggang|2||2|
プレー|ぷれー|Permainan, aksi bermain|2||1|
悪影響|あくえいきょう|Pengaruh buruk|2||2|n2e
手書き|てがき|Tulisan tangan|2||2|n2c
防犯|ぼうはん|Pencegahan kejahatan|2||2|
やりがい|やりがい|Hal yang bermanfaat dikerjakan, kepuasan kerja|2||2|
遺伝|いでん|Hereditas|2||1|
口座|こうざ|Rekening, akun|2||2|
家内|かない|Istri|2||2|
選出|せんしゅつ|Memilih, melantik|2||1|n2d
議長|ぎちょう|Ketua|2||2|n2a
読み書き|よみかき|Membaca dan menulis|2||2|
ピーク|ぴーく|Puncak, masa tersibuk|2||2|
模型|もけい|Maket, tiruan|2||2|
試着|しちゃく|Mencoba pakaian|2||1|
矯正|きょうせい|Mengubah, membetulkan|2||1|
歩幅|ほはば|Panjang langkah|2||2|
レンタル|れんたる|Sewa, penyewaan|2||1|
下り|くだり|Kereta arah turun|2||2|
売り物|うりもの|Barang dagangan, barang jualan|2||2|
納品|のうひん|Pengiriman barang, penyerahan barang|2||1|
航空|こうくう|Penerbangan|2||2|
開幕|かいまく|Permulaan, awal|2||1|
半減|はんげん|Pengurangan separuh|2||1|
本業|ほんぎょう|Pekerjaan utama|2||2|
全額|ぜんがく|Jumlah penuh, seluruh jumlah|2||2|
歩行|ほこう|Jalan-jalan|2||1|
未満|みまん|Kurang dari, di bawah|2||2|
コンテスト|こんてすと|Pertandingan, kompetisi|2||2|
べたべた|べたべた|Lengket|2||1|
図鑑|ずかん|Buku bergambar, ensiklopedia bergambar|2||2|
〜遣い|づかい|Cara menggunakan|2||12|
題材|だいざい|Subjek, objek|2||2|
ツアー|つあー|Tur|2||2|
密接|みっせつ|Rapat, berdekatan|2||1|
特色|とくしょく|Sifat, ciri|2||2|
引用|いんよう|Kutipan, sitasi|2||1|
ありがち|ありがち|Selalu, sering|2||8|
高齢|こうれい|Orang tua, masa tua|2||2|
びりびり|びりびり|Terasa seperti kesetrum|2||5|
結び|むすび|Simpul, ikatan|2||2|
ブーム|ぶーむ|Tren, lonjakan popularitas|2||2|
相撲|すもう|Sumo|2||2|
甘み|あまみ|Rasa manis|2||2|
ひとりでに|ひとりでに|Dengan sendirinya, otomatis|2||5|
材質|ざいしつ|Bahan, kualitas bahan|2||2|
手数|てすう|Gangguan, kesusahan|2||2|n2b
行き詰まる|いきづまる|Menemui jalan buntu, macet|2||3|
下等|かとう|Rendah, inferior|2||8|
草花|くさばな|Bunga, tanaman berbunga|2||2|
便箋|びんせん|Kertas surat|2||2|
倍増|ばいぞう|Penggandaan|2||1|
フォーム|ふぉーむ|Bentuk, berbentuk|2||2|
〜連れ|づれ|Bersama orang yang dibawa|2||12|
恐れ多い|おそれおおい|Merasa segan, merasa tidak pantas menerima penghormatan|2||10|
芸能|げいのう|Dunia hiburan, seni pertunjukan|2||2|
司書|ししょ|Pustakawan|2||2|
オイル|おいる|Minyak, lisah|2||2|
〜たて|たて|Baru selesai dibuat|2||12|
公正|こうせい|Keadilan|2||2|
効き目|ききめ|Kemanjuran, kemujaraban|2||2|
合わせ|あわせ|Penyatuan, penggabungan|2||2|
カラー|からー|Warna, pewarnaan|2||2|
食費|しょくひ|Biaya makan|2||2|
団結|だんけつ|Gabungan, persatuan|2||1|
早期|そうき|Tahap awal, dini|2||2|
非常時|ひじょうじ|Darurat|2||2|
コック|こっく|Koki|2||2|
発車|はっしゃ|Keberangkatan|2||1|n2e
詫び|わび|Permintaan maaf|2||2|
プロセス|ぷろせす|Cara, proses|2||2|
有力者|ゆうりょくしゃ|Tokoh|2||2|n2d
ビニール|びにーる|Vinil|2||2|
進入|しんにゅう|Memasuki, bergerak masuk|2||1|
落ち葉|おちば|Daun gugur|2||2|
凹凸|おうとつ|Ketidakrataan, permukaan bergelombang|2||2|
症|しょう|Penyakit, gejala|2||9|
韓国|かんこく|Korea Selatan|4||2|
敗|はい|Kegagalan, kekalahan|2||9|
法的|ほうてき|Berkaitan dengan hukum|2||8|
光源|こうげん|Sumber cahaya|2||2|
びっしょり|びっしょり|Basah kuyup|2||5|
気配り|きくばり|Perhatian terhadap orang lain|2||1|
備え付ける|そなえつける|Memasang, menyediakan|2||3|
不具合|ふぐあい|Gangguan fungsi, kerusakan|2||8|
折り畳む|おりたたむ|Melipat hingga ringkas|2||3|
突き詰める|つきつめる|Menyelidiki sampai tuntas|2||3|
問い合わせる|といあわせる|Menanyakan, menghubungi untuk meminta informasi|2||3|n2c
野原|のはら|Bidang, padang|2||2|
年度|ねんど|Tahun|2||2|
内蔵|ないぞう|Built-in, terpasang di dalam|2||1|
談|だん|Perbualan, perbincangan|2||2|
スタンプ|すたんぷ|Stempel, stiker pesan|2||2|
多様|たよう|Beragam, bervariasi|2||2|
多量|たりょう|Jumlah besar|2||2|
使い分ける|つかいわける|Menggunakan sesuai keperluan, membedakan penggunaan|2||3|
タレント|たれんと|Artis, figur televisi|2||2|
ライフ|らいふ|Hidup, takdir|2||2|
似せる|にせる|Mencontoh, meniru|2||3|
衰退|すいたい|Kemunduran, kerusakan|2||1|
安価|あんか|Murah|2||8|
身振り|みぶり|Gerakan, isyarat|2||2|
係員|かかりいん|Petugas, staf yang bertanggung jawab|2||2|
手違い|てちがい|Kesalahan, keterlanjuran|2||2|
こつこつ|こつこつ|Tekun sedikit demi sedikit|2||5|
なぜならば|なぜならば|Sebab, karena|2||11|
見出し|みだし|Judul berita, tajuk|2||2|n2d
大盛り|おおもり|Porsi besar|2||2|
交信|こうしん|Korespondensi, surat-menyurat|2||1|
ばっさり|ばっさり|Memotong sekali tebas|2||5|
チャージ|ちゃーじ|Isi ulang, pengisian saldo|2||1|
貨幣|かへい|Uang, duit|2||2|
市販|しはん|Yang dijual di pasaran, siap pakai|2||1|
盗難|とうなん|Pencurian|2||2|
流行り|はやり|Mode|2||2|
利口|りこう|Bijak, pintar|2||2|
おだてる|おだてる|Menyanjung, membujuk dengan pujian|2||3|
自習|じしゅう|Belajar mandiri, belajar sendiri|2||1|n2a
平面|へいめん|Bidang, permukaan|2||2|
負かす|まかす|Mengalahkan|2||3|
下旬|げじゅん|Akhir bulan (tanggal 21–akhir)|2||2|
ダム|だむ|Bendungan, empang|2||2|
食生活|しょくせいかつ|Pola makan|2||2|
苗|なえ|Bibit, semai|2||2|
ぐらつく|ぐらつく|Bergoyang, bergetar|2||3|
感化|かんか|Pengaruh terhadap sikap atau pikiran|2||1|
自治|じち|Otonomi|2||2|
枚数|まいすう|Jumlah lembar|2||2|
都心|としん|Pusat kota|2||2|
新刊|しんかん|Buku baru, terbitan baru|2||2|
技巧|ぎこう|Kemampuan, keahlian|2||2|
肥える|こえる|Menjadi gemuk|2||3|
町長|ちょうちょう|Kepala pemerintahan kota kecil|2||2|
有害|ゆうがい|Berbahaya, membahayakan|2||8|
ユニーク|ゆにーく|Unik|2||8|
名作|めいさく|Mahakarya|2||2|
尻込み|しりごみ|Ragu-ragu, tertegun-tegun|2||1|
並木|なみき|Pohon pinggir jalan, deretan pohon|2||2|
アルファベット|あるふぁべっと|Abjad, alfabet|2||2|
軽視|けいし|Meremehkan, menganggap enteng|2||1|
大都市|だいとし|Kota besar|2||2|
続出|ぞくしゅつ|Bermunculan satu per satu|2||1|n2c
有限|ゆうげん|Terbatas, terhad|2||8|
半額|はんがく|Setengah harga, separuh jumlah|2||2|
自主|じしゅ|Otonomi, kemandirian|2||2|
旅先|たびさき|Tempat yang dikunjungi saat bepergian|2||2|
欲張り|よくばり|Serakah, tamak|2||2|
出生|しゅっしょう|Kelahiran|2||1|
デジタル|でじたる|Digital|2||2|
移転|いてん|Relokasi|2||1|
換算|かんさん|Konversi ke satuan lain|2||1|
再三|さいさん|Berkali-kali|2||5|
支配人|しはいにん|Manajer|2||2|
貴重品|きちょうひん|Barang berharga|2||2|
まんざら|まんざら|Tidak sepenuhnya (diikuti bentuk negatif)|2||5|
適う|かなう|Sesuai dengan, memenuhi|2||3|
フライ|ふらい|Gorengan (bertepung roti)|2||2|
在学|ざいがく|Sedang bersekolah, terdaftar sebagai pelajar|2||1|
途上|とじょう|Dalam proses (pembangunan)|2||2|
欧米|おうべい|Eropa dan Amerika, Barat|2||2|
土俵|どひょう|Arena sumo|2||2|
重役|じゅうやく|Eksekutif|2||2|
冷房|れいぼう|Pendingin ruangan, AC|2||1|
最寄り|もより|Terdekat|2||2|
密閉|みっぺい|Kedap udara, penutupan rapat|2||1|
多彩|たさい|Berbagai-bagai, pelbagai|2||8|
期日|きじつ|Tenggat, tanggal yang ditentukan|2||2|
実り|みのり|Hasil, keuntungan|2||2|
高温|こうおん|Suhu tinggi|2||2|
道程|どうてい|Jarak perjalanan|2||2|
くたくた|くたくた|Kelelahan, capai sekali|2||5|
名所|めいしょ|Tempat terkenal, tempat wisata|2||2|
採集|さいしゅう|Kumpulan, himpunan|2||1|
抽選|ちゅうせん|Undian, lotre|2||1|
契機|けいき|Kesempatan, momentum|2||2|
題名|だいめい|Judul|2||2|
専務|せんむ|Direktur eksekutif|2||2|
各人|かくじん|Setiap orang, masing-masing|2||2|
海水浴|かいすいよく|Mandi laut, berenang di pantai|2||2|
模範|もはん|Model|2||2|
自問自答|じもんじとう|Bertanya dan menjawab diri sendiri|2||1|
生きがい|いきがい|Tujuan hidup, alasan untuk hidup|2||2|
写し|うつし|Duplikat|2||2|
加熱|かねつ|Menghangatkan, memanaskan|2||1|
作曲|さっきょく|Menggubah musik, komposisi lagu|2||1|
一因|いちいん|Salah satu penyebab, salah satu faktor|2||2|
春先|はるさき|Awal musim semi|2||2|
根強い|ねづよい|Mengakar kuat, tertanam dalam|2||10|
リハーサル|りはーさる|Gladi|2||2|
ダウンロード|だうんろーど|Unduhan, sedot|2||1|
難くない|かたくない|Tidak sulit|2||9|
総数|そうすう|Jumlah total, jumlah keseluruhan|2||2|
冷え込む|ひえこむ|Menjadi sangat dingin|2||3|
ぴかぴか|ぴかぴか|Mengilap|2||1|
相対的|そうたいてき|Relatif|2||8|
ことわざ|ことわざ|Peribahasa|2||2|
同日|どうじつ|Hari yang sama|2||2|
もっとも|もっとも|Namun, meskipun begitu|2||8|
下回る|したまわる|Berada di bawah, kurang dari|2||3|
株式会社|かぶしきがいしゃ|Perseroan terbatas terbuka|2||2|n2c
対比|たいひ|Pertentangan, perbandingan|2||1|
格安|かくやす|Murah, picisan|2||8|
日にち|ひにち|Hari, tanggal|2||2|
育児|いくじ|Pengasuhan anak|2||1|
養成|ようせい|Pembinaan, pemupukan|2||1|
鉄則|てっそく|Aturan baku, kaidah mutlak|2||2|
家計|かけい|Keuangan rumah tangga|2||2|
円満|えんまん|Harmonis, damai|2||2|
裏面|りめん|Belakang|2||2|
キャッチボール|きゃっちぼーる|Main lempar tangkap bola|2||2|
脇道|わきみち|Jalan samping, jalan kecil|2||2|
両面|りょうめん|Kedua sisi, dua sisi|2||2|
目上|めうえ|Ketua, atasan|2||2|
実務|じつむ|Urusan praktis, pekerjaan nyata|2||2|
乗車|じょうしゃ|Naik (kereta, bus, taksi)|2||1|
冊子|さっし|Buku, jilid|2||2|
枠組み|わくぐみ|Susunan, rangka|2||2|
オンライン|おんらいん|Daring, dalam jejaring|2||2|n2e
論争|ろんそう|Kontroversi, perdebatan|2||1|
紙面|しめん|Halaman cetak, ruang di surat kabar|2||2|
貸し借り|かしかり|Pinjam-meminjam, utang piutang|2||1|
活字|かつじ|Cetakan|2||2|
引き換え|ひきかえ|Pertukaran|2||2|
航空機|こうくうき|Pesawat udara|2||2|
不遇|ふぐう|Kecelakaan, kemalangan|2||8|
漬ける|つける|Merendam, mengasinkan|2||3|
目新しい|めあたらしい|Baru, segar|2||10|
灯台|とうだい|Mercusuar, menara api|2||2|
枯れ木|かれき|Pohon mati, pohon layu|2||2|
軽傷|けいしょう|Luka ringan|2||2|
暮れ|くれ|Akhir tahun|2||2|
私語|しご|Pembisikan, bisikan|2||2|
毛糸|けいと|Benang wol|2||2|
再発|さいはつ|Kambuh, terjadi kembali|2||1|n2e
完備|かんび|Kelengkapan, dilengkapi sepenuhnya|2||1|n2f
短期|たんき|Jangka pendek|2||2|n2g
多用|たよう|Penggunaan berlebihan|2||1|
機種|きしゅ|Model, tipe perangkat|2||2|
衰え|おとろえ|Penurunan, kemunduran|2||2|
出し合う|だしあう|Patungan, menyumbang bersama|2||3|n2c
県内|けんない|Di dalam prefektur|2||2|
判|はん|Lambang|2||2|
経理|けいり|Akunting|2||2|
実地|じっち|Praktik langsung, lapangan|2||2|
同郷|どうきょう|Sekampung halaman, daerah asal yang sama|2||2|
時間目|じかんめ|Jam pelajaran ke-|2||9|n2f
なりふり|なりふり|Penampilan, sikap lahiriah|2||2|
シェア|しぇあ|Berbagi, membagikan|2||1|
減点|げんてん|Pengurangan nilai, pengurangan poin|2||1|
細菌|さいきん|Bakteri, kuman|2||2|
主食|しゅしょく|Makanan pokok|2||2|
自然界|しぜんかい|Alam, alami|2||2|
転勤|てんきん|Mutasi kerja|2||1|
人工知能|じんこうちのう|Akal imitasi, kecerdasan buatan|2||2|
旬|しゅん|Musim terbaik, masa puncak|2||2|
典型|てんけい|Contoh khas, tipe ideal|2||2|
普遍的|ふへんてき|Universal, berlaku umum|2||8|
要所|ようしょ|Tempat penting, titik strategis|2||2|
優良|ゆうりょう|Cemerlang, unggul|2||2|
農作業|のうさぎょう|Pekerjaan pertanian|2||2|n2a
憲法|けんぽう|Konstitusi, undang-undang dasar|2||2|
乖離|かいり|Pengasingan, pemisahan|2||1|
入門|にゅうもん|Panduan, buku pedoman|2||1|
有り得る|ありうる|Mungkin terjadi|2||3|
短所|たんしょ|Kekurangan, cacat|2||2|
乗り継ぐ|のりつぐ|Berganti kendaraan untuk melanjutkan perjalanan|2||3|
ニーズ|にーず|Keperluan, kebutuhan|2||2|
欲張る|よくばる|Serakah, tamak|2||3|
どっぷり|どっぷり|Sepenuhnya tenggelam, larut|2||5|
ぐんと|ぐんと|Secara signifikan, jauh lebih|2||5|
創立|そうりつ|Pembangunan, pembentukan|2||1|
回り道|まわりみち|Jalan memutar|2||1|
ふさふさ|ふさふさ|Lebat, tebal (rambut atau bulu)|2||1|
柔軟性|じゅうなんせい|Kelenturan, fleksibilitas|2||2|
タイマー|たいまー|Pengatur waktu, timer|2||2|
周年|しゅうねん|Hari ulang tahun, ulang tahun|2||2|
夜勤|やきん|Dinas malam, shift malam|2||2|
今年度|こんねんど|Tahun ini, tahun anggaran ini|2||2|
強弱|きょうじゃく|Kuat dan lemah, intensitas|2||2|
新設|しんせつ|Pendirian baru|2||1|n2f
刷り込む|すりこむ|Mencetak (pada), menyablon|2||3|
気象|きしょう|Cuaca, hawa|2||2|
ホット|ほっと|Panas, hangat|2||8|
汽笛|きてき|Peluit|2||2|
触れ合い|ふれあい|Interaksi akrab|2||2|
専攻|せんこう|Jurusan|2||1|
新築|しんちく|Bangunan baru, rumah baru|2||1|
オーケストラ|おーけすとら|Orkestra, orkes|2||2|
頭ごなし|あたまごなし|Secara sepihak tanpa mendengar|2||2|
選考|せんこう|Seleksi, penyaringan|2||1|
買い手|かいて|Pembeli|2||2|
勧め|すすめ|Rekomendasi, saran|2||2|
出社|しゅっしゃ|Pergi ke kantor|2||1|
事物|じぶつ|Segala sesuatu, benda dan peristiwa|2||2|
好調|こうちょう|Lancar, bagus|2||2|
じめじめ|じめじめ|Lembap, pengap|2||1|
漫然|まんぜん|Tanpa tujuan, sambil lalu|2||5|
産地|さんち|Daerah penghasil, tempat asal|2||2|
書き残す|かきのこす|Meninggalkan pesan tertulis|2||3|
添付|てんぷ|Lampiran, melampirkan|2||1|
結びつける|むすびつける|Mengaitkan|2||3|
区分|くぶん|Bagian, pemecahan|2||1|
鉢植え|はちうえ|Tanaman pot|2||2|
漬物|つけもの|Acar, sayuran asin|2||2|
年金|ねんきん|Pensiun|2||2|
重点|じゅうてん|Poin penting, penekanan|2||2|
討論|とうろん|Diskusi|2||1|
語学|ごがく|Studi bahasa asing|2||2|
主観的|しゅかんてき|Subjektif|2||8|
梟|ふくろう|Burung hantu|2||2|
ナンセンス|なんせんす|Omong kosong, nonsens|2||8|
涼む|すずむ|Mendinginkan diri, menikmati udara sejuk|2||3|
今一つ|いまひとつ|Masih kurang sedikit|2||5|n2b
乗用車|じょうようしゃ|Otomobil|2||2|
錠剤|じょうざい|Pil, tablet|2||2|
花粉|かふん|Polen, serbuk sari|2||2|
改正|かいせい|Pembetulan, perbaikan|2||1|n2f
ばりばり|ばりばり|Dengan penuh semangat|2||9|
直下|ちょっか|Tepat di bawah|2||1|
検察|けんさつ|Penuntutan, penyidikan|2||1|
うろ覚え|うろおぼえ|Ingatan samar-samar|2||2|
くじ引き|くじびき|Undian|2||1|
感受性|かんじゅせい|Perasaan, kepekaan|2||2|
老化|ろうか|Penuaan|2||1|
初歩|しょほ|Dasar-dasar, tingkat pemula|2||2|
停留所|ていりゅうじょ|Halte bus|2||2|
蓄え|たくわえ|Simpanan, tabungan|2||2|
無地|むじ|Polos|2||2|
届け|とどけ|Pemberitahuan resmi|2||2|
農作物|のうさくぶつ|Hasil pertanian, tanaman pangan|2||2|
宅配|たくはい|Pengantaran ke rumah|2||1|
入会|にゅうかい|Masuk menjadi anggota, bergabung|2||2|n2c
織り込む|おりこむ|Memasukkan, menggabungkan|2||3|
休業|きゅうぎょう|Tutup sementara, libur usaha|2||1|
総量|そうりょう|Jumlah|2||2|
カリキュラム|かりきゅらむ|Kurikulum|2||2|
論点|ろんてん|Pokok persoalan, inti perdebatan|2||2|
目算|もくさん|Perkiraan kasar, taksiran|2||1|
不得手|ふえて|Kelemahan, tidak mahir|2||2|
農園|のうえん|Perkebunan|2||2|
インストール|いんすとーる|Pemasangan, instalasi|2||1|
未経験|みけいけん|Belum berpengalaman|2||8|
無断|むだん|Tanpa izin, tanpa pemberitahuan|2||2|
偏り|かたより|Kecenderungan sepihak, ketimpangan|2||2|
詩的|してき|Puisi, puitis|2||8|
先々|さきざき|Masa depan yang jauh|2||2|
特効薬|とっこうやく|Obat mujarab|2||2|
カレーライス|かれーらいす|Nasi kari|2||2|
開設|かいせつ|Pembukaan atau pendirian fasilitas|2||1|n2c
定年|ていねん|Pensiun wajib|2||2|n2c
厳守|げんしゅ|Ketaatan ketat, mematuhi dengan ketat|2||1|
請求書|せいきゅうしょ|Tagihan, faktur|2||2|n2a
膨らます|ふくらます|Mengembangkan, menggembungkan|2||3|
塩分|えんぶん|Kadar garam|2||2|
弊社|へいしゃ|Perusahaan kami|2||2|
一括|いっかつ|Penggabungan, sekaligus|2||1|
まく|まく|Menabur, menyebarkan|2||3|
入賞|にゅうしょう|Meraih peringkat, memenangi hadiah|2||1|
家電|かでん|Peralatan elektronik rumah tangga|2||2|
語りかける|かたりかける|Mengajak bicara, menyapa|2||3|
逆算|ぎゃくさん|Penghitungan mundur|2||1|
職種|しょくしゅ|Jenis pekerjaan|2||2|
文系|ぶんけい|Bidang humaniora dan sosial|2||2|
アマチュア|あまちゅあ|Amatir|2||2|
政党|せいとう|Partai, partai politik|2||2|
得難い|えがたい|Sulit didapat, langka|2||10|
波風|なみかぜ|Kekacauan, perselisihan|2||2|
念頭|ねんとう|Pikiran, benak|2||2|
ライス|らいす|Beras, nasi|2||2|
〜避け|よけ|Penangkal, pelindung dari|2||12|
気体|きたい|Gas|2||2|
大敵|たいてき|Musuh bebuyutan|2||2|
列挙|れっきょ|Menyebutkan satu per satu|2||1|
養育|よういく|Memelihara, membesarkan|2||1|
理系|りけい|Bidang sains dan teknologi, jurusan IPA|2||2|
すいすい|すいすい|Dengan mudah dan lancar|2||5|
色紙|いろがみ|Kertas berwarna|2||2|
生後|せいご|Setelah lahir|2||2|
不得意|ふとくい|Kelemahan, tidak mahir|2||8|n2g
電動|でんどう|Bertenaga listrik, elektrik|2||2|
辞典|じてん|Kamus|2||2|
インフルエンザ|いんふるえんざ|Influenza, flu|2||2|
野党|やとう|Oposisi|2||2|
取り組み|とりくみ|Usaha, ikhtiar|2||2|
落語|らくご|Rakugo (cerita lucu tradisional)|2||2|
商事|しょうじ|Urusan dagang, perniagaan|2||2|
手振り|てぶり|Gerakan, isyarat|2||2|
喫煙|きつえん|Merokok|2||1|
筆記|ひっき|Pencatatan, menulis|2||1|
放映|ほうえい|Menyiarkan|2||1|
南極|なんきょく|Kutub Selatan|2||2|
コンテンツ|こんてんつ|Konten|2||2|
国産|こくさん|Buatan dalam negeri, produksi lokal|2||2|
他社|たしゃ|Perusahaan lain|2||2|
後光|ごこう|Nimbus|2||2|
評論|ひょうろん|Ulasan|2||1|n2g
寄り掛かる|よりかかる|Bersandar|2||3|
急増|きゅうぞう|Peningkatan tajam|2||1|
安楽|あんらく|Nyaman, tenteram|2||8|
深度|しんど|Kedalaman|2||2|
なぞらえる|なぞらえる|Mengumpamakan, membandingkan|2||3|
自主性|じしゅせい|Kemandirian, otonomi|2||2|
文体|ぶんたい|Gaya bahasa, gaya tulisan|2||2|
ほかほか|ほかほか|Hangat, panas|2||1|
寮生|りょうせい|Penghuni asrama, siswa asrama|2||2|
ぶかぶか|ぶかぶか|Longgar, menggeleber|2||1|
ライトアップ|らいとあっぷ|Penyinaran, iluminasi|2||1|
本校|ほんこう|Sekolah pusat, sekolah induk|2||2|
玄人|くろうと|Ahli, pakar|2||2|
多種多様|たしゅたよう|Berbagai-bagai, keragaman|2||2|
締め切る|しめきる|Menutup pendaftaran atau penerimaan|2||3|
売れ行き|うれゆき|Penjualan, laris tidaknya|2||2|
貼り紙|はりがみ|Pengumuman tertempel|2||2|
公立|こうりつ|Negeri, publik (lembaga milik pemerintah daerah)|2||2|
不ぞろい|ふぞろい|Tidak seragam|2||2|
日当たり|ひあたり|Paparan sinar matahari, tempat cerah|2||2|
総務|そうむ|Urusan umum|2||2|
原材料|げんざいりょう|Bahan baku, bahan-bahan|2||2|
遊び心|あそびごころ|Jiwa bermain, sikap jenaka|2||2|
二酸化炭素|にさんかたんそ|Karbon dioksida|2||2|
高層|こうそう|Bertingkat tinggi|2||2|
体得|たいとく|Kemahiran, keahlian|2||1|
一句|いっく|Satu frasa, satu bait|2||2|
成否|せいひ|Berhasil tidaknya, hasil|2||2|
カルシウム|かるしうむ|Kalsium, zat kapur|2||2|
決断力|けつだんりょく|Ketegasan, kemampuan mengambil keputusan|2||2|
監修|かんしゅう|Supervisi, pengawasan editorial|2||1|
抗体|こうたい|Antibodi|2||2|
トータル|とーたる|Kumpulan, jumlah|2||1|
物差し|ものさし|Penggaris, mistar|2||2|
工学|こうがく|Perekayasaan|2||2|
自社|じしゃ|Perusahaan sendiri|2||2|
寝苦しい|ねぐるしい|Sulit tidur|2||10|
そそっかしい|そそっかしい|Ceroboh, tergesa-gesa|2||10|
楽天的|らくてんてき|Optimistis|2||8|
人工衛星|じんこうえいせい|Satelit, satelit buatan|2||2|
かさかさ|かさかさ|Kering dan kasar|2||1|
碁|ご|Igo, go|2||2|
至って|いたって|Sangat, amat|2||5|
専業主婦|せんぎょうしゅふ|Ibu rumah tangga penuh waktu|2||2|
値上がり|ねあがり|Kenaikan harga|2||1|
囲碁|いご|Igo, go|2||2|
聞き手|ききて|Pendengar|2||2|
立て替える|たてかえる|Menalangi, membayarkan lebih dahulu|2||3|
梱包|こんぽう|Membungkus, bungkus|2||1|
同封|どうふう|Penyertaan dalam amplop|2||1|
夕刊|ゆうかん|Koran sore|2||2|
検診|けんしん|Pemeriksaan kesehatan, skrining|2||1|
結実|けつじつ|Hasil, keuntungan|2||1|n2b
共働き|ともばたらき|Suami istri sama-sama bekerja|2||1|
体外|たいがい|Luar tubuh|2||2|
駐輪場|ちゅうりんじょう|Tempat parkir sepeda|2||2|
仕様がない|しようがない|Apa boleh buat|2||9|
地下水|ちかすい|Air tanah|2||2|
レポーター|れぽーたー|Reporter|2||2|
〜がたい|がたい|Sulit sekali dilakukan|2||12|
何ら|なんら|Sama sekali (tidak), sedikit pun (tidak)|2||5|
支社|ししゃ|Kantor cabang|2||2|
くるむ|くるむ|Membungkus, menyelimuti|2||3|
擦れ違う|すれちがう|Berpapasan|2||3|
就ける|つける|Mengangkat ke suatu jabatan|2||3|
期末|きまつ|Akhir semester, akhir periode|2||2|
低温|ていおん|Suhu rendah|2||2|
〜気味|ぎみ|Agak terasa, ada gejala|2||12|
特売|とくばい|Obral, penjualan khusus|2||1|
ステーション|すてーしょん|Stasiun|2||2|
投函|とうかん|Memasukkan surat ke kotak pos|2||1|
凸凹|でこぼこ|Tidak rata, berbenjol-benjol|2||1|
夏期|かき|Musim panas, periode musim panas|2||2|
フレッシュ|ふれっしゅ|Baru, segar|2||8|
作風|さくふう|Gaya|2||2|
スクール|すくーる|Sekolah|2||2|
写生|しゃせい|Gambaran, lukisan|2||1|
和紙|わし|Wasi, wasyi|2||2|
温暖|おんだん|Panas, hangat|2||2|
もうかる|もうかる|Mendapat untung|2||3|
無重力|むじゅうりょく|Tanpa bobot, gravitasi nol|2||2|
結びつく|むすびつく|Berhubungan, terkait|2||3|
道草|みちくさ|Mampir di jalan, berlama-lama|2||1|
解約|かいやく|Pembatalan kontrak|2||1|
長編|ちょうへん|Karya panjang, novel panjang|2||2|
休眠|きゅうみん|Dormansi|2||1|
町民|ちょうみん|Warga kota|2||2|
ストライキ|すとらいき|Mogok, pemogokan|2||1|
来場|らいじょう|Kedatangan, kehadiran|2||1|n2f
拝啓|はいけい|Dengan hormat (pembuka surat)|2||2|
発送|はっそう|Pengiriman|2||1|
値上げ|ねあげ|Kenaikan harga|2||1|
退社|たいしゃ|Pulang kerja|2||1|
下書き|したがき|Draf, rancangan awal|2||1|
大局|たいきょく|Gambaran besar, situasi keseluruhan|2||2|
被写体|ひしゃたい|Objek foto|2||2|
ついている|ついている|Sedang beruntung|2||9|
探究|たんきゅう|Eksplorasi|2||1|
開会|かいかい|Pembukaan rapat atau acara|2||1|n2a
上記|じょうき|Tersebut di atas, dijelaskan di atas|2||2|
胃腸|いちょう|Lambung dan usus|2||2|
入金|にゅうきん|Setoran, penyetoran uang|2||1|
当社|とうしゃ|Perusahaan ini|2||2|
オルガン|おるがん|Organ|2||2|
花粉症|かふんしょう|Alergi serbuk sari|2||2|
綿毛|わたげ|Bulu|2||2|
発芽|はつが|Perkecambahan, munculnya tunas|2||1|
コラム|こらむ|Kolom|2||2|
中略|ちゅうりゃく|Penghilangan bagian tengah, elipsis|2||1|
折り返し|おりかえし|Berbalik arah, segera membalas|2||2|
社会生活|しゃかいせいかつ|Kehidupan sosial, kehidupan bermasyarakat|2||2|n2e
野鳥|やちょう|Burung liar|2||2|
飛びつく|とびつく|Menerjang, melompat menyambar|2||3|
届け出る|とどけでる|Melapor, memberitahukan secara resmi|2||3|
信号機|しんごうき|Lampu lalu lintas, lampu merah|2||2|n2d
粗悪|そあく|Kasar|2||8|
熟読|じゅくどく|Membaca dengan saksama|2||1|
行きずり|ゆきずり|Sepintas lalu, kebetulan lewat|2||2|
値引き|ねびき|Potongan harga|2||1|
効用|こうよう|Manfaat, kegunaan|2||2|n2g
シグナル|しぐなる|Sinyal, isyarat|2||2|
テニスコート|てにすこーと|Lapangan tenis|2||2|
求人|きゅうじん|Lowongan kerja, perekrutan|2||1|n2a
剥ける|むける|Terkelupas|2||3|
悪天候|あくてんこう|Cuaca buruk|2||2|
残高|ざんだか|Sisa saldo|2||2|
民主|みんしゅ|Demokrasi|2||2|
割高|わりだか|Relatif mahal, lebih mahal|2||8|
名産|めいさん|Produk khas|2||2|
生産者|せいさんしゃ|Produsen, penghasil|2||2|n2e
飲み込み|のみこみ|Tanggapan, akal|2||2|
くみ取る|くみとる|Menangkap maksud|2||3|
内線|ないせん|Ekstensi|2||2|
有人|ゆうじん|Berawak, berpenghuni|2||2|
傷み|いたみ|Kerusakan, memar|2||2|
さびる|さびる|Berkarat|2||3|
ヘアスタイル|へあすたいる|Gaya rambut|2||2|
能率|のうりつ|Efisiensi|2||2|
聞き直す|ききなおす|Bertanya ulang|2||3|
賜る|たまわる|Menerima dari atasan (rendah hati), menganugerahkan|2||3|
受講|じゅこう|Mengikuti kuliah, mengikuti kursus|2||1|
クレヨン|くれよん|Krayon|2||2|
習字|しゅうじ|Kaligrafi, seni khat|2||2|
拡充|かくじゅう|Perluasan, pengembangan|2||1|
レクリエーション|れくりえーしょん|Rekreasi, hiburan|2||2|
大別|たいべつ|Pengelompokan garis besar|2||1|
とやかく|とやかく|Ini itu, macam-macam|2||5|
募金|ぼきん|Penggalangan dana, donasi|2||1|
力づける|ちからづける|Menyokong, mendorong|2||3|
新車|しんしゃ|Mobil baru|2||2|
得手|えて|Kekuatan, kelebihan|2||2|
部数|ぶすう|Jumlah eksemplar, oplah|2||2|
小児科|しょうにか|Pediatri, ilmu kesehatan anak|2||2|
セールス|せーるす|Penjualan|2||2|
針葉樹|しんようじゅ|Konifera, runjung|2||2|
慈善|じぜん|Amal|2||2|
定価|ていか|Harga pas, harga resmi|2||2|
虚栄|きょえい|Angkuh|2||2|
伸び悩む|のびなやむ|Stagnan, kurang berkembang|2||3|
初秋|しょしゅう|Awal musim gugur|2||2|
低気圧|ていきあつ|Tekanan udara rendah|2||2|
市立|しりつ|Didirikan dan dikelola pemerintah kota|2||2|
下がり|さがり|Kemerosotan, penurunan|2||2|
常温|じょうおん|Suhu ruang, suhu normal|2||2|
水っぽい|みずっぽい|Berair|2||10|
数量|すうりょう|Kuantitas, jumlah|2||2|
受診|じゅしん|Berobat ke dokter, periksa ke dokter|2||1|
値下げ|ねさげ|Penurunan harga|2||1|
少子化|しょうしか|Penurunan angka kelahiran|2||2|
送付|そうふ|Pengiriman, mengirimkan|2||1|
読み手|よみて|Pembaca|2||2|
雨天|うてん|Cuaca hujan|2||2|
生計|せいけい|Penghidupan|2||2|
のち|のち|Kemudian, setelah itu|2||2|
省エネ|しょうえね|Penghematan energi|2||2|
乳児|にゅうじ|Bayi, jabang bayi|2||2|
偏食|へんしょく|Pola makan tidak seimbang, pilih-pilih makanan|2||1|
受け手|うけて|Penerima|2||2|
乳製品|にゅうせいひん|Produk susu|2||2|n2d
決まり文句|きまりもんく|Klise|2||2|
錯誤|さくご|Kesalahan, kekeliruan|2||2|
蛍光|けいこう|Fluoresen|2||2|
返金|へんきん|Pengembalian uang, pengembalian dana|2||1|
語り手|かたりて|Pengisah|2||2|
安値|やすね|Harga murah, harga rendah|2||2|
速達|そくたつ|Pos kilat, kiriman ekspres|2||2|
改訂|かいてい|Perubahan, pengubahan|2||1|
ライフスタイル|らいふすたいる|Gaya hidup|2||2|
光合成|こうごうせい|Fotosintesis|2||2|
簡略|かんりゃく|Ringkas, singkat|2||2|
年内|ねんない|Sisa tahun ini, dalam tahun ini|2||2|
酸性|さんせい|Asam, masam|2||2|
読解|どっかい|Pemahaman bacaan|2||1|n2g
好悪|こうお|Suka dan tidak suka|2||2|
再検討|さいけんとう|Mengulas|2||1|
やや|やや|Agak|2||5|
先着|せんちゃく|Tiba lebih dulu, yang datang pertama|2||1|
論戦|ろんせん|Perbahasan, perdebatan|2||1|
電機|でんき|Mesin listrik, peralatan listrik|2||2|n2e
農薬|のうやく|Pestisida, racun hama|2||2|
たとえ|たとえ|Meskipun, sekalipun|2||5|
名器|めいき|Peralatan terkenal|2||2|
主体的|しゅたいてき|Atas inisiatif sendiri|2||8|
確度|かくど|Ketelitian, ketepatan|2||2|n2f
授受|じゅじゅ|Pemberian dan penerimaan, pertukaran|2||1|
迷わす|まよわす|Membingungkan, membuat ragu|2||3|
減量|げんりょう|Penurunan berat badan, diet|2||1|
プレゼンテーション|ぷれぜんてーしょん|Persembahan, penyampaian|2||2|
台数|だいすう|Jumlah unit (kendaraan, mesin)|2||2|
引き合い|ひきあい|Perbandingan, pertanyaan dari calon pembeli|2||2|
売り手|うりて|Penjual|2||2|
参観|さんかん|Kunjungan, peninjauan|2||1|
書名|しょめい|Judul buku|2||2|
時事|じじ|Peristiwa terkini, berita aktual|2||2|
フリーマーケット|ふりーまーけっと|Pasar loak|2||2|
各位|かくい|Hadirin sekalian, Bapak-Ibu sekalian|2||2|
歌謡|かよう|Balada|2||2|
林業|りんぎょう|Kehutanan|2||2|
専業|せんぎょう|Pekerjaan atau usaha khusus|2||2|
賛否|さんぴ|Pro dan kontra|2||2|
アポイントメント|あぽいんとめんと|Janji temu|2||2|
農産物|のうさんぶつ|Hasil pertanian|2||2|
徒競走|ときょうそう|Lomba lari|2||2|
箇条|かじょう|Perkara, hal|2||2|
強火|つよび|Api besar, api kuat|2||2|
やり抜く|やりぬく|Menyelesaikan sampai akhir|2||3|
シンポジウム|しんぽじうむ|Sarasehan|2||2|
たんぱく質|たんぱくしつ|Protein|2||2|
植林|しょくりん|Penanaman hutan, reboisasi|2||1|
自ずから|おのずから|Dengan sendirinya|2||5|
高齢化|こうれいか|Penuaan penduduk|2||1|
粉薬|こなぐすり|Obat bubuk|2||2|
芽生え|めばえ|Putik, tunas|2||2|
法学|ほうがく|Yurisprudensi|2||2|
覚え書き|おぼえがき|Catatan pengingat|2||2|
広葉樹|こうようじゅ|Pohon berdaun lebar|2||2|
自律神経|じりつしんけい|Saraf otonom|2||2|
巣箱|すばこ|Rumah burung, kotak sarang|2||2|
コンドル|こんどる|Kondor|2||2|
節電|せつでん|Penghematan listrik|2||1|
再来月|さらいげつ|Dua bulan lagi|2||2|
名著|めいちょ|Mahakarya|2||2|
話し手|はなして|Penutur|2||2|
通信販売|つうしんはんばい|Belanja pesan lewat surat atau online|2||2|n2d
薄型|うすがた|Tipis, ramping|2||2|
学名|がくめい|Nama ilmiah|2||2|
冊数|さっすう|Jumlah buku|2||2|
込み合う|こみあう|Penuh sesak|2||3|n2c
至言|しげん|Ucapan yang sangat tepat|2||2|
語学力|ごがくりょく|Kemampuan bahasa|2||2|
持て成す|もてなす|Menjamu|2||3|n2f
小売り|こうり|Penjualan eceran|2||1|
歌謡曲|かようきょく|Kayokyoku, lagu pop Jepang era Showa|2||2|
敬具|けいぐ|Hormat saya (penutup surat)|2||2|
セロテープ|せろてーぷ|Selotip|2||2|
乗車券|じょうしゃけん|Tiket perjalanan|2||2|
汗腺|かんせん|Kelenjar keringat|2||2|
出願|しゅつがん|Pengajuan lamaran, pendaftaran ujian|2||1|
衣料|いりょう|Pakaian, persalinan|2||2|
回覧|かいらん|Edaran, sirkulasi dokumen|2||1|
静的|せいてき|Statis|2||8|
大部|たいぶ|Tebal, berjilid banyak|2||8|
打ち水|うちみず|Menyiram air di jalan (untuk mendinginkan)|2||2|
話し言葉|はなしことば|Lisan, percakapan|2||2|
擦れ違い|すれちがい|Kesalahpahaman, berpapasan|2||2|
レトルト食品|れとるとしょくひん|Makanan kemasan siap panaskan|2||2|
それとなく|それとなく|Secara tidak langsung, dengan halus|2||5|
どれほど|どれほど|Seberapa banyak, sebesar apa|2||5|
歳暮|せいぼ|Hadiah akhir tahun|2||2|
良性|りょうせい|Jinak|2||2|
編者|へんじゃ|Pengarang, penyunting|2||2|
不順|ふじゅん|Tidak teratur, tidak menentu|2||2|
工科|こうか|Jurusan teknik|2||2|
エコノミー|えこのみー|Ekonomi|2||2|
それなり|それなり|Sederhana, betul|2||2|
誤読|ごどく|Salah baca|2||1|n2g
百科|ひゃっか|Ensiklopedia, ensiklopedis|2||2|
ショーウインドー|しょーういんどー|Etalase toko|2||2|
黒鉛|こくえん|Grafit|2||2|
電子辞書|でんしじしょ|Kamus elektronik|2||2|
花芽|はなめ|Kuncup bunga|2||2|
米食|べいしょく|Pola makan berbasis nasi|2||2|
見返し|みかえし|Kertas pelapis sampul buku|2||2|n2g
修整|しゅうせい|Perubahan, penyesuaian|2||1|
作意|さくい|Tujuan, rancangan|2||2|
洋紙|ようし|Kertas gaya Barat|2||2|
有史|ゆうし|Masa sejarah, tercatat dalam sejarah|2||2|
貴社|きしゃ|Perusahaan Anda|2||2|
引き続き|ひきつづき|Terus-menerus, berkelanjutan|2||2|
前売り|まえうり|Penjualan tiket di muka, pemesanan|2||2|
書き言葉|かきことば|Bahasa tulis|2||2|
順々|じゅんじゅん|Berendeng, demi|2||5|
書き表す|かきあらわす|Mengungkapkan secara tertulis|2||3|
旧跡|きゅうせき|Situs bersejarah|2||2|
買い上げ|かいあげ|Pembelian|2||2|
めりはり|めりはり|Variasi kuat dan lemah|2||2|
駆られる|かられる|Didorong (oleh perasaan), dikuasai|2||9|
こうして|こうして|Jadi, begini|2||5|
さっさと|さっさと|Segera, sekejap mata|2||5|
一度に|いちどに|Serentak, serempak|2||5|n2f
思わず|おもわず|Tanpa sadar, spontan|2||5|
絶えず|たえず|Terus-menerus|2||5|
〜がる|がる|Menampakkan perasaan|2||12|
〜み|み|Nuansa atau kadar sifat|2||12|
引かれる|ひかれる|Tertarik|2||9|
残らず|のこらず|Semuanya, tanpa kecuali|2||5|
生き方|いきかた|Gaya hidup|2||2|
くだらない|くだらない|Tidak penting, konyol|2||9|
〜ぞろい|ぞろい|Serba lengkap|2||12|
知らず|しらず|Tidak tahu|2||9|
かかりつけ|かかりつけ|Langganan (dokter, klinik)|2||2|
よくも|よくも|Berani-beraninya|2||5|
思い切って|おもいきって|Dengan membulatkan tekad|2||5|
進み|すすみ|Maju, perkembangan|2||2|
相次いで|あいついで|Berturut-turut|2||5|
努めて|つとめて|Sebisanya|2||5|
エコ|えこ|Ramah lingkungan, ekologis|2||2|
かなわない|かなわない|Tak sanggup menandingi|2||9|
そこら|そこら|Sekitar situ|2||6|
たまらない|たまらない|Tak tertahankan, tak tahan|2||9|
決まって|きまって|Selalu, tanpa kecuali|2||5|
腹が立つ|はらがたつ|Marah, naik pitam|2||9|
殺す|ころす|Membunuh|3||3|
おお|おお|Oh!, wah!|1||4|
叫ぶ|さけぶ|Berteriak|3||3|
勢い|いきおい|Momentum, kekuatan|1||2|n1d
思われる|おもわれる|Kelihatan, nampak|1||9|
問う|とう|Bertanya|1||3|n1d
罪|つみ|Dosa|3||2|
及ぶ|およぶ|Mencapai, meluas hingga|1||3|
ふと|ふと|Mendadak, tiba-tiba|1||5|
身体|しんたい|Tubuh, badan|3||2|
連中|れんちゅう|Kumpulan, kelompok|1||2|n1c
告げる|つげる|Memaklumkan, memberitahukan|1||3|
響く|ひびく|Bergema, berdengung|1||3|
気配|けはい|Tanda kehadiran, gelagat|1||2|n1d
背後|はいご|Belakang|1||2|n1b
闇|やみ|Kegelapan|1||2|
作戦|さくせん|Strategi, taktik|1||2|n1g
まとも|まとも|Tepat, jujur|1||2|
超〜|ちょう|Luar biasa, super|1||13|
真実|しんじつ|Kebenaran, kenyataan|1||2|n1a
差し出す|さしだす|Menyodorkan, menyerahkan|1||3|n1b
警戒|けいかい|Kewaspadaan, berjaga-jaga|1||1|
衝撃|しょうげき|Syok, kejutan|1||2|n1e
魂|たましい|Ruh|1||2|
興奮|こうふん|Keseronokan, kegembiraan|3||1|
隙|すき|Celah, sela|1||2|
感触|かんしょく|Rasa, perasaan|1||2|n1d
何物|なにもの|Apa, sesuatu yang bagaimana|1||2|
構える|かまえる|Mendirikan, membuka (rumah, toko)|1||3|n1c
我|われ|Aku, saya|1||2|
真っ赤|まっか|Merah terang, merah sekali|1||2|n1d
沈黙|ちんもく|Diam, kesunyian|1||1|
全力|ぜんりょく|Seluruh tenaga, sekuat tenaga|1||2|n1b
張る|はる|Membentangkan, memasang|1||3|n1d
〜ばる|ばる|Terkesan kaku, bergaya|1||12|
扱い|あつかい|Pengendalian, layanan|1||2|
あっさり|あっさり|Ringan, sederhana, dengan mudah|1||1|
増す|ます|Bertambah, meningkat|3||3|
突っ込む|つっこむ|Memasukkan dengan kuat, menerobos|1||3|n1b
悲鳴|ひめい|Jerit|1||2|n1e
告白|こくはく|Pengakuan, menyatakan cinta|1||1|
驚き|おどろき|Kejutan|3||2|
転がる|ころがる|Menggelinding|1||3|
実に|じつに|Benar-benar|1||5|n1a
察する|さっする|Memahami tanpa diberi tahu, menduga|1||14|n1c
同じく|おなじく|Serupa, demikian|1||5|n1c
片手|かたて|Satu tangan, sebelah tangan|1||2|
勝利|しょうり|Kemenangan|1||1|n1a
背負う|せおう|Menggendong di punggung|1||3|n1f
笑い声|わらいごえ|Tawa, ketawa|1||2|
漂う|ただよう|Melayang, mengapung|1||3|
永遠|えいえん|Abadi, keabadian|1||2|n1c
数日|すうじつ|Beberapa hari|1||2|n1a
絶望|ぜつぼう|Putus asa|1||1|
控える|ひかえる|Menahan diri, mengurangi|1||3|
貫く|つらぬく|Berpegang teguh, menjalankan|1||3|
崩す|くずす|Meruntuhkan, merobohkan|1||3|
隙間|すきま|Celah, retakan|1||2|
甘える|あまえる|Bermanja-manja|1||3|
こっそり|こっそり|Diam-diam, sembunyi-sembunyi|1||5|
やあ|やあ|Hai, salam|1||4|
鉄|てつ|Besi|3||2|
純粋|じゅんすい|Murni, tulus|1||2|
捕まる|つかまる|Tertangkap, ditangkap|3||3|
持ち上げる|もちあげる|Mengangkat|1||3|n1b
暴れる|あばれる|Mengamuk|1||3|
派|は|Aliran, kelompok|1||2|n1c
隅|すみ|Sudut|1||2|
不幸|ふこう|Kesedihan|3||2|
素早い|すばやい|Cepat, pantas|1||10|n1e
堂々|どうどう|Dengan percaya diri|1||5|
監視|かんし|Pemantauan, pengawasan|1||1|
悟る|さとる|Menyadari, memahami|1||3|
恋愛|れんあい|Percintaan, roman|1||1|
刻む|きざむ|Mengiris, mengukir|1||3|
ものすごい|ものすごい|Dahsyat|1||10|
正面|しょうめん|Depan, bagian depan|1||2|n1b
誓う|ちかう|Bersumpah, berjanji|1||3|
伏せる|ふせる|Menelungkupkan, menyembunyikan|1||3|
奇跡|きせき|Mukjizat|1||2|
こなす|こなす|Menyelesaikan, menguasai|1||3|
掲げる|かかげる|Mengangkat tinggi, mengusung|1||3|
乗り込む|のりこむ|Naik, menaiki|1||3|n1a
謝罪|しゃざい|Permintaan maaf|1||1|
接触|せっしょく|Penyentuhan|1||1|n1e
復活|ふっかつ|Pemulihan, pulih|1||1|
せいぜい|せいぜい|Paling banter, paling-paling|1||5|
恨む|うらむ|Mendendam, membenci|1||3|
嫉妬|しっと|Dengki, cemburu|1||1|
逆らう|さからう|Melawan, menentang|2||3|
尽くす|つくす|Mengerahkan sepenuhnya, mengabdi|1||3|
犠牲|ぎせい|Pengorbanan|1||2|
近寄る|ちかよる|Menemui, mendekati|1||3|n1e
放置|ほうち|Membiarkan, kelalaian|1||1|
愚か|おろか|Bebal, bodoh|1||8|
跡|あと|Jejak|1||2|
いっそ|いっそ|Lebih baik, sekalian|1||5|
勘弁|かんべん|Pengampunan, toleransi|1||1|
初|はつ|Pertama, perdana|1||2|
始末|しまつ|Penyelesaian, keputusan|1||1|n1e
陥る|おちいる|Terjerumus, jatuh dalam kondisi buruk|1||3|
引きずる|ひきずる|Menyeret, menarik|1||3|n1a
誇る|ほこる|Membanggakan, bangga akan|1||3|
勝ち|かち|Kemenangan|3||2|
犯す|おかす|Melakukan (kejahatan, kesalahan)|1||3|
施す|ほどこす|Memberikan bantuan, menerapkan tindakan|1||3|n1a
添える|そえる|Menyertakan, melampirkan|1||3|
下す|くだす|Memutuskan, menjatuhkan (putusan)|1||3|n1b
収める|おさめる|Meraih, memperoleh|2||3|
処分|しょぶん|Pembuangan, penghapusan|1||1|
始まり|はじまり|Permulaan|1||2|n1e
持ち出す|もちだす|Membawa keluar, mengangkat topik|1||3|n1b
中には|なかには|Di antaranya, ada yang|1||9|n1f
暮らし|くらし|Hidup, takdir|1||2|n1g
模様|もよう|Motif, corak, keadaan|2||2|
まとまる|まとまる|Disepakati, terselesaikan|2||3|
苦しみ|くるしみ|Kesakitan, penderitaan|1||2|
引き上げる|ひきあげる|Menarik ke atas, menaikkan|1||3|n1a
中でも|なかでも|Terlebih, terlebih-lebih|1||5|n1f
挑戦|ちょうせん|Tantangan|3||1|
大いに|おおいに|Sangat, secara besar-besaran|2||5|
生涯|しょうがい|Seumur hidup|1||2|n1e
抗議|こうぎ|Protes, keberatan|1||1|n1a
余地|よち|Ruang, peluang yang tersisa|1||2|n1a
〜殿|どの|Sapaan resmi dalam surat|1||12|
微笑む|ほほえむ|Tersenyum|2||3|
屋敷|やしき|Rumah, tempat tinggal|1||2|
貴族|きぞく|Aristokrat|1||2|n1g
呆れる|あきれる|Terheran-heran, jengkel|1||3|
青年|せいねん|Masa remaja, anak muda|3||2|
苦笑|くしょう|Senyum pahit, tertawa getir|1||1|
戸惑う|とまどう|Bingung, kebingungan|1||3|
見下ろす|みおろす|Memandang ke bawah, menatap dari atas|1||3|n1b
指先|ゆびさき|Ujung jari|1||2|n1b
今更|いまさら|Sekarang (sudah terlambat), baru sekarang|1||5|n1f
ため息|ためいき|Napas panjang, desah|1||2|
呆然|ぼうぜん|Tertegun, terbengong|1||5|
兵士|へいし|Prajurit, tentara|1||2|
操る|あやつる|Mengendalikan, mengontrol|1||3|
安堵|あんど|Kelegaan|1||1|
親父|おやじ|Bapa, ayah|1||2|
内心|ないしん|Dalam hati, sebenarnya|1||2|
肉体|にくたい|Tubuh, badan|1||2|n1d
振り回す|ふりまわす|Mengayun-ayunkan, membuat orang lain kerepotan|1||3|n1f
遮る|さえぎる|Menghalangi|1||3|
駆け寄る|かけよる|Berlari menghampiri|1||3|
困惑|こんわく|Kebingungan, bingung|1||1|n1f
銀|ぎん|Perak|3||2|
大地|だいち|Darat|1||2|n1a
任務|にんむ|Tugas, misi|1||2|n1c
伝説|でんせつ|Legenda, riwayat|1||2|n1g
不機嫌|ふきげん|Suasana hati buruk, cemberut|1||8|n1c
攻める|せめる|Menyerang, menggempur|2||3|
回避|かいひ|Penghindaran|1||1|n1f
天才|てんさい|Orang jenius, bakat luar biasa|1||2|
無数|むすう|Tak terhitung, tak terbilang|1||2|n1a
駆ける|かける|Berlari kencang, melesat|2||3|
ちらり|ちらり|Sekilas|1||5|
〜越し|ごし|Melalui, melintasi|1||12|
突き出す|つきだす|Menjulurkan, mendorong keluar|1||3|n1b
防御|ぼうぎょ|Pertahanan|1||1|
挑む|いどむ|Menantang, melawan|1||3|
装備|そうび|Peralatan, perlengkapan|1||1|
眉|まゆ|Alis|1||2|
帯びる|おびる|Menyandang, memiliki ciri tertentu|1||3|
気まずい|きまずい|Canggung|1||10|
仕草|しぐさ|Gerak-gerik, tingkah laku|1||2|
合流|ごうりゅう|Bergabung, bertemu di satu titik|1||1|n1e
見合わせる|みあわせる|Saling berpandangan, menunda|1||3|n1e
待機|たいき|Siaga, menunggu|1||1|n1c
跳ねる|はねる|Melompat, lompat|1||3|
暴走|ぼうそう|Bertindak liar, ngebut ugal-ugalan|1||1|
罠|わな|Perangkap, jerat|1||2|
空中|くうちゅう|Udara, di udara|1||2|n1f
叶う|かなう|Terkabul, terwujud|1||3|
陣|じん|Kemah|1||2|
歓声|かんせい|Sorak-sorai, seruan gembira|2||2|
振るう|ふるう|Mengayunkan, mengacungkan|1||3|
崩壊|ほうかい|Roboh, kehancuran|1||1|
立ち去る|たちさる|Pergi meninggalkan tempat|1||3|
背筋|せすじ|Tulang punggung, otot punggung|1||2|
やたら|やたら|Sembarangan, berlebihan|1||5|
宝石|ほうせき|Permata|3||2|
ひとまず|ひとまず|Dahulu|1||5|
見捨てる|みすてる|Menelantarkan|1||3|
踏み込む|ふみこむ|Menerobos masuk, merangsek|1||3|n1b
眼差し|まなざし|Tatapan, pandangan mata|1||2|
拘束|こうそく|Menahan, mengamankan|1||1|
もしくは|もしくは|Atau|1||11|
そこそこ|そこそこ|Lumayan, cukup|1||5|
ぐっと|ぐっと|Banyak|1||5|
ネット|ねっと|Internet|1||2|
ルート|るーと|Rute|1||2|
継ぐ|つぐ|Mewarisi, meneruskan|1||3|n1g
皮肉|ひにく|Sarkasme|1||2|n1d
仮面|かめん|Topeng, masker|1||2|n1b
見据える|みすえる|Menatap tajam, memandang lurus|1||3|
寸前|すんぜん|Tepat sebelum, di ambang|1||2|n1e
裸|はだか|Ketelanjangan|3||2|
接近|せっきん|Mendekati, pendekatan|1||1|n1e
引き寄せる|ひきよせる|Menarik mendekat|1||3|
正義|せいぎ|Keadilan|1||2|
叫び|さけび|Jerit|1||2|
化け物|ばけもの|Monster|1||2|n1d
唱える|となえる|Melafalkan, membaca|1||3|
若干|じゃっかん|Agak, sedikit|1||2|
封印|ふういん|Segel|1||1|
しばし|しばし|Sejenak, sebentar|1||5|
怪物|かいぶつ|Monster|1||2|
淡い|あわい|Pucat, samar, tipis|1||10|
巡る|めぐる|Beredar, mengelilingi|1||3|
しがみつく|しがみつく|Berpegangan erat|1||3|
てっきり|てっきり|Pasti, mengira pasti|1||5|
配置|はいち|Penempatan, pengaturan|1||1|n1d
響き|ひびき|Bunyi|1||2|
本心|ほんしん|Isi hati, perasaan sebenarnya|1||2|n1b
負け|まけ|Kekalahan|1||2|n1f
尻尾|しっぽ|Ekor, buntut|1||2|
警備|けいび|Penjagaan, pengamanan|1||1|
本音|ほんね|Isi hati sebenarnya, maksud sebenarnya|1||2|n1b
一族|いちぞく|Klan|1||2|n1e
危うい|あやうい|Berbahaya, nyaris|1||10|n1f
解除|かいじょ|Pembatalan, pencabutan, pelepasan|1||1|n1d
すぐさま|すぐさま|Segera, seketika|1||5|
商人|しょうにん|Saudagar, pedagang|1||2|n1e
欲望|よくぼう|Keinginan, hasrat|1||2|
ごまかす|ごまかす|Menipu, memperdaya|1||3|
突破|とっぱ|Menerobos, menembusi|1||1|n1f
閉じ込める|とじこめる|Mengurung, mengunci|1||3|n1b
むろん|むろん|Tentu saja|1||5|
仕える|つかえる|Mengabdi, melayani|1||3|
ばか|ばか|Bodoh|1||2|n1e
はしゃぐ|はしゃぐ|Bersorak atau bermain penuh semangat|1||3|
落下|らっか|Jatuh, penurunan|1||1|n1b
叶える|かなえる|Mengabulkan, mewujudkan|1||3|
大半|たいはん|Sebagian besar, kebanyakan|2||2|
引き抜く|ひきぬく|Menarik, mengeluarkan|1||3|
断言|だんげん|Pengakuan, pernyataan|1||1|n1d
液体|えきたい|Cairan|1||2|
捧げる|ささげる|Mempersembahkan, mengabdikan|1||3|
幻|まぼろし|Bayangan, khayalan|1||2|
排除|はいじょ|Penghapusan|1||1|n1e
制御|せいぎょ|Kendali, pengendalian|1||1|n1f
見せつける|みせつける|Memamerkan, mempertontonkan|1||3|
時折|ときおり|Sekali-sekali, sesekali|1||5|n1b
フォロー|ふぉろー|Mengikuti (akun media sosial)|1||1|
きっちり|きっちり|Dengan rapi, persis|1||5|
マスター|ますたー|Kepala, ketua|1||1|
同行|どうこう|Mengiring, menyertai|1||1|n1c
器|うつわ|Wadah, bejana|1||2|
躊躇|ちゅうちょ|Keragu-raguan|1||1|
孤独|こどく|Kesendirian, kesepian|1||2|n1g
散々|さんざん|Parah, habis-habisan|1||8|
心底|しんそこ|Dari lubuk hati, sungguh-sungguh|1||5|
いじめる|いじめる|Mengganggu, menganiaya|1||3|
不審|ふしん|Mencurigakan|1||2|n1b
拒絶|きょぜつ|Penolakan|1||1|
住人|じゅうにん|Penduduk, penghuni|1||2|n1a
捜査|そうさ|Penyelidikan oleh polisi|2||1|
目撃|もくげき|Menyaksikan|1||1|n1d
平然|へいぜん|Tenang, tidak gentar|1||5|
横顔|よこがお|Profil, tampang|1||2|
報酬|ほうしゅう|Bayaran, remunerasi|1||2|
途切れる|とぎれる|Terputus, terhenti|1||3|
本能|ほんのう|Naluri|1||2|n1d
無邪気|むじゃき|Polos, lugu|1||2|
はっと|はっと|Tiba-tiba sadar, terkejut|1||5|
罰|ばつ|Hukuman|1||2|
無意味|むいみ|Sia-sia|1||2|n1d
領域|りょういき|Kawasan|1||2|n1g
忠告|ちゅうこく|Advis, nasihat|1||1|
見当たる|みあたる|Ditemukan, terlihat|1||3|n1d
仰ぐ|あおぐ|Menengadah, mendongak|1||3|
確率|かくりつ|Probabilitas, peluang|1||2|n1d
脳裏|のうり|Benak, pikiran|1||2|
輪|わ|Roda|2||2|
パターン|ぱたーん|Pola|1||2|
装う|よそおう|Berpura-pura|1||3|
名誉|めいよ|Kehormatan, nama baik|1||2|
燃やす|もやす|Membakar, bakar|2||3|
逮捕|たいほ|Penangkapan oleh polisi|3||1|
優雅|ゆうが|Elok, bergaya|1||8|
昇る|のぼる|Terbit, naik|1||3|
誘導|ゆうどう|Panduan|1||1|
衝動|しょうどう|Dorongan, desakan|1||2|n1e
反射的|はんしゃてき|Refleks, spontan|1||8|n1d
攻略|こうりゃく|Strategi, panduan (permainan)|1||1|
さらす|さらす|Memaparkan, membiarkan terpapar|1||3|
傍ら|かたわら|Tepi, sebelah|1||2|
緩む|ゆるむ|Mengendur, mereda|1||3|
盛大|せいだい|Meriah, megah|1||2|
同然|どうぜん|Sama saja dengan, hampir sama|1||8|n1c
修行|しゅぎょう|Disiplin|1||1|n1e
率いる|ひきいる|Membimbing, memimpin|1||3|n1d
心地よい|ここちよい|Nyaman, menyenangkan|1||10|n1c
潜む|ひそむ|Bersembunyi, mengintai|1||3|
好意|こうい|Kegemaran, perasaan|1||2|n1d
横目|よこめ|Lirikan, pandangan sekilas|1||2|n1d
滅ぼす|ほろぼす|Memusnahkan, menghancurkan|1||3|
包み込む|つつみこむ|Membungkus, menyelimuti|1||3|
鼓動|こどう|Detik, debaran|1||1|
取引|とりひき|Transaksi, perdagangan|1||1|n1a
物音|ものおと|Suara, bunyi|1||2|n1d
顔面|がんめん|Muka, wajah|1||2|
敗北|はいぼく|Kekalahan|1||1|
大陸|たいりく|Benua, kontinen|3||2|
目線|めせん|Pandangan mata, arah tatapan|1||2|n1d
叫び声|さけびごえ|Teriakan, jeritan|1||2|
試みる|こころみる|Berupaya, berusaha|1||3|
緩める|ゆるめる|Mengendurkan, melonggarkan|1||3|
伝う|つたう|Menyusuri, mengalir menuruni|1||3|n1g
突入|とつにゅう|Menerobos masuk, menyerbu|1||1|n1e
脅す|おどす|Mengancam, menakut-nakuti|1||3|
食材|しょくざい|Bahan, komposisi|1||2|n1f
何かしら|なにかしら|Sesuatu, entah apa|1||5|
リスク|りすく|Risiko|1||2|
慕う|したう|Merindukan, mengagumi|1||3|
言い放つ|いいはなつ|Melontarkan ucapan dengan tegas|1||3|n1d
差し込む|さしこむ|Menyisipkan, masuk menembus celah|1||3|
手配|てはい|Pengaturan, persiapan|1||1|n1d
砕ける|くだける|Pecah, hancur berkeping-keping|1||3|
振動|しんどう|Vibrasi|1||1|
夜空|よぞら|Langit malam|1||2|
済み|すみ|Sudah selesai, sudah|1||2|
苦笑い|にがわらい|Senyum getir|1||1|
拒む|こばむ|Menolak|1||3|
班|はん|Pasukan, tim|1||2|
押し寄せる|おしよせる|Berdatangan, menyerbu|1||3|
再現|さいげん|Reka ulang, memunculkan kembali|1||1|n1g
出番|でばん|Giliran, jatah tugas|1||2|
光栄|こうえい|Kehormatan|1||2|
ライン|らいん|Baris, garis|1||2|
さほど|さほど|(tidak) begitu, (tidak) terlalu|1||5|
経緯|けいい|Latar belakang, rangkaian kejadian|1||2|n1d
仕業|しわざ|Tindakan, kelakuan|1||2|
生意気|なまいき|Segak, biadab|1||2|n1d
寄り添う|よりそう|Merapat, mendampingi|1||3|
言動|げんどう|Perkataan dan tindakan|1||2|n1d
博士|はかせ|Doktor|3||2|
絶叫|ぜっきょう|Memekik, jerit|1||1|
絆|きずな|Hubungan, pertalian|1||2|
好奇心|こうきしん|Keingintahuan, kepenasaranan|1||2|
振る舞う|ふるまう|Bertingkah, menjamu|1||3|
派遣|はけん|Pengiriman, penugasan sementara|1||1|n1c
すっと|すっと|Segera, sekejap mata|1||1|
観念|かんねん|Konsep|1||2|n1d
判明|はんめい|Kejelasan, terungkap|1||1|n1d
証言|しょうげん|Kesaksian, keterangan|1||1|n1d
人目|ひとめ|Pandangan orang, perhatian publik|1||2|n1e
凝視|ぎょうし|Pandangan, renungan|1||1|
不利|ふり|Tidak menguntungkan, dirugikan|2||2|
気力|きりょく|Kekuatan, semangat|1||2|n1f
探索|たんさく|Pencarian|1||1|
人格|じんかく|Kepribadian, personalitas|1||2|n1e
中途半端|ちゅうとはんぱ|Setengah-setengah, tanggung|1||2|n1f
緊急|きんきゅう|Kecemasan, darurat|1||2|n1f
懸命|けんめい|Gigih, sungguh-sungguh|1||8|
刺さる|ささる|Menancap, tertusuk|2||3|
絶える|たえる|Terhenti, terputus, punah|1||3|
降り注ぐ|ふりそそぐ|Tercurah, menghujani|1||3|
あからさま|あからさま|Terbuka, nyata|1||8|
化粧|けしょう|Riasan, kosmetik|1||1|n1g
意地|いじ|Keras kepala, gengsi|1||2|n1c
切ない|せつない|Pilu, sedih mengharukan|1||10|
敷地|しきち|Tempat, tapak|1||2|n1c
秘める|ひめる|Menyimpan dalam hati, merahasiakan|1||3|
投げ出す|なげだす|Meninggalkan, menyerah|1||3|
飛び降りる|とびおりる|Melompat turun|1||3|
思い返す|おもいかえす|Mengenang kembali|1||3|
同|どう|Sama, tersebut|1||9|n1c
頼り|たより|Kepercayaan, ketergantungan|1||2|
閉ざす|とざす|Menutup, mengakhiri|1||3|
起動|きどう|Penyalaan, booting|1||1|
対峙|たいじ|Berhadapan|1||1|n1f
切り出す|きりだす|Mulai membicarakan, membuka pembicaraan|1||3|
冒険|ぼうけん|Petualangan, avontur|3||1|
披露|ひろう|Pengumuman, penampilan|1||1|
芝居|しばい|Drama|3||1|
放棄|ほうき|Penolakan, pelepasan|1||1|
指揮|しき|Memimpin, memberi komando|2||1|
手がかり|てがかり|Petunjuk|1||2|
尾|お|Ekor, buntut|2||2|
まして|まして|Apalagi, terlebih lagi|1||5|
ぎこちない|ぎこちない|Canggung|1||10|
要請|ようせい|Permintaan resmi|1||1|n1c
受け継ぐ|うけつぐ|Mewarisi, meneruskan|1||3|n1c
撤退|てったい|Mundur|1||1|n1f
退く|しりぞく|Mundur, menyingkir|1||3|n1f
本体|ほんたい|Unit utama, bagian utama|1||2|n1g
配慮|はいりょ|Perhatian, pertimbangan|1||1|n1d
存じる|ぞんじる|Mengetahui, berpendapat (rendah hati)|1||3|
概念|がいねん|Konsep|1||2|
快楽|かいらく|Kenikmatan, kesenangan|1||2|
素振り|そぶり|Sikap|1||2|
初日|しょにち|Hari pertama, hari pembukaan|1||2|
澄む|すむ|Menjadi jernih|2||3|
アイドル|あいどる|Idola|1||2|
うんざり|うんざり|Muak, jemu|1||1|
仕込む|しこむ|Menyetok, menyiapkan bahan|1||3|
拠点|きょてん|Pangkalan, basis|1||2|n1c
無防備|むぼうび|Tanpa pertahanan, tidak waspada|1||8|
滅びる|ほろびる|Binasa, punah|1||3|
道理|どうり|Alasan, sebab|1||2|
後ろ姿|うしろすがた|Penampilan dari belakang, punggung|1||2|n1c
物体|ぶったい|Benda fisik, objek|1||2|
歩み|あゆみ|Perjalanan, riwayat|1||2|n1c
情熱|じょうねつ|Semangat, minat|1||2|n1g
特有|とくゆう|Khas, khusus|1||2|n1g
直撃|ちょくげき|Hantaman langsung|1||1|n1e
眠り|ねむり|Tidur|1||2|
発射|はっしゃ|Peluncuran, penembakan|1||1|n1e
なおさら|なおさら|Terlebih lagi, apalagi|1||5|
瞬時|しゅんじ|Ketika, saat|1||2|n1e
結末|けつまつ|Akhir|1||2|
店主|てんしゅ|Tauke, pekedai|1||2|
浸る|ひたる|Terhanyut dalam, larut dalam|1||3|
ろくに|ろくに|Dengan baik (biasanya diikuti bentuk negatif)|1||5|
悲劇|ひげき|Tragedi|3||2|
いささか|いささか|Agak|1||5|
打ち込む|うちこむ|Menekuni, mencurahkan diri|1||3|
引き起こす|ひきおこす|Menyebabkan|1||3|
片隅|かたすみ|Sudut, pojok|1||2|
ためらう|ためらう|Ragu|1||3|
いかなる|いかなる|Macam apa|1||7|
弾む|はずむ|Bersemangat, menjadi meriah|1||3|
大規模|だいきぼ|Berskala besar|1||8|
華やか|はなやか|Semarak, mewah|1||8|
圧倒|あっとう|Mengatasi, melanda|1||1|n1f
一礼|いちれい|Satu kali membungkuk, salam singkat|1||1|n1e
一家|いっか|Satu keluarga, rumah tangga|1||2|n1e
溺れる|おぼれる|Tenggelam|2||3|
チャイム|ちゃいむ|Bel, lonceng|1||2|
作り上げる|つくりあげる|Membentuk, membuat|1||3|n1g
渦|うず|Pusaran|2||2|
露骨|ろこつ|Terbuka, nyata|1||2|
痙攣|けいれん|Keram, kejang|1||1|
迫力|はくりょく|Kuat, kekuatan|1||2|n1f
些細|ささい|Kecil, remeh|1||8|
体格|たいかく|Perawakan, bentuk tubuh|1||2|n1f
だます|だます|Menipu|1||3|
生地|きじ|Bahan kain, adonan|1||2|n1c
立ち向かう|たちむかう|Menghadapi, melawan|1||3|n1e
仕掛け|しかけ|Cara, mekanisme|1||2|
資金|しきん|Dana|1||2|n1a
崖|がけ|Tebing|1||2|
もむ|もむ|Memicit, mengurut|1||3|
なじむ|なじむ|Menjadi akrab, terbiasa|1||3|
強制|きょうせい|Paksaan|1||1|n1f
果て|はて|Ujung, akhir|1||2|
広大|こうだい|Meluas, luas|1||2|
さりげない|さりげない|Wajar, tidak mencolok|1||10|
未知|みち|Belum diketahui, asing|1||2|
見返す|みかえす|Menatap balik|1||3|
頼りない|たよりない|Tidak bisa diandalkan|1||10|
無謀|むぼう|Sembrono, gila-gilaan|1||2|
浮かれる|うかれる|Bersuka ria, kegirangan|1||3|
赴く|おもむく|Pergi menuju, berangkat ke|1||3|
察知|さっち|Menyadari, mendeteksi|1||1|n1c
揺さぶる|ゆさぶる|Mengguncang, menggoyahkan|1||3|
勤める|つとめる|Bekerja di suatu tempat|5||3|
妨害|ぼうがい|Halangan|1||1|
偽物|にせもの|Palsu|1||2|
真〜|ま|Benar-benar, tepat|1||13|
すかさず|すかさず|Tanpa memberi jeda, seketika|1||5|
圧力|あつりょく|Tekanan|1||2|n1f
揺らぐ|ゆらぐ|Goyah, tidak stabil|1||3|
生き延びる|いきのびる|Bertahan hidup|1||3|n1e
離婚|りこん|Perceraian|3||1|
聞き出す|ききだす|Menggali informasi, mengorek|1||3|
紳士|しんし|Tuan, tuan-tuan|1||2|
突き刺す|つきさす|Menusuk, cucuk|1||3|
現|げん|Sekarang, masa kini|1||9|n1g
入手|にゅうしゅ|Mendapat, memperoleh|1||1|n1e
不器用|ぶきよう|Canggung, kurang terampil|1||8|
頂戴|ちょうだい|Tolong berikan, mohon|1||1|
ずれる|ずれる|Bergeser, meleset|2||3|
くれぐれも|くれぐれも|Sungguh-sungguh, baik-baik|1||5|
以後|いご|Setelah ini, mulai sekarang|1||2|n1c
引き裂く|ひきさく|Merobek, memisahkan dengan paksa|1||3|
不在|ふざい|Ketidakhadiran|1||2|
頻繁|ひんぱん|Selalu, sering|1||2|
独自|どくじ|Asli, tersendiri|1||2|n1g
欲する|ほっする|Menginginkan, menghendaki|1||14|
双方|そうほう|Keduanya|1||2|n1f
大して|たいして|Tidak begitu, tidak terlalu|1||5|
戸惑い|とまどい|Kebingungan, kebimbangan|1||2|
忠実|ちゅうじつ|Teguh, setia|1||2|n1c
引き継ぐ|ひきつぐ|Mengambil alih, mewarisi|1||3|n1g
試練|しれん|Cobaan, ujian|1||2|
防衛|ぼうえい|Pertahanan|1||1|
消え去る|きえさる|Lenyap|1||3|
断つ|たつ|Memutus, menghentikan|1||3|n1f
メイン|めいん|Utama|1||2|
次元|じげん|Matra|1||2|n1c
財産|ざいさん|Harta, milik|3||2|
直感|ちょっかん|Intuisi|1||1|n1d
無造作|むぞうさ|Mudah, sederhana|1||2|n1g
阻む|はばむ|Menghalangi|1||3|
露出|ろしゅつ|Pajanan, paparan|1||1|
追い払う|おいはらう|Mengusir, menghalau|1||3|
演出|えんしゅつ|Penyutradaraan, pementasan|1||1|
裏腹|うらはら|Bertentangan, berlawanan|1||8|
心得る|こころえる|Tahu, mengetahui|1||3|
強大|きょうだい|Kuat, gagah|1||2|
進路|しんろ|Jalur masa depan, pilihan karier|1||2|n1c
唾|つば|Ludah|1||2|
一連|いちれん|Serangkaian, sederet|1||2|n1c
もがく|もがく|Bergulat, bergumul|1||3|
つまむ|つまむ|Menjepit dengan jari|1||3|
担う|になう|Memikul, menanggung|1||3|n1f
我が家|わがや|Rumah kami, keluarga kami|1||2|n1g
執着|しゅうちゃく|Keterikatan, obsesi|1||1|
処置|しょち|Tindakan, penanganan|1||1|
反動|はんどう|Reaksi|1||2|
中年|ちゅうねん|Setengah baya|1||2|n1f
装飾|そうしょく|Hiasan, perhiasan|1||1|
身動き|みうごき|Gerak badan, bergerak|1||1|
折|おり|Keadaan, kesempatan|1||2|
切り捨てる|きりすてる|Meninggalkan, menyingkirkan|1||3|
ざわめき|ざわめき|Suara riuh|1||2|
青春|せいしゅん|Masa remaja, anak muda|1||2|
不穏|ふおん|Membimbangkan|1||2|
投げかける|なげかける|Melemparkan, mengajukan|1||3|
明白|めいはく|Nyata, jelas|1||2|n1g
四方|しほう|Empat penjuru mata angin, segala arah|1||2|n1f
古代|こだい|Purba|1||2|n1g
逆転|ぎゃくてん|Pembalikan keadaan, berbalik unggul|1||1|
ひっそり|ひっそり|Diam-diam|1||1|
権限|けんげん|Wewenang, kewenangan|1||2|n1f
軌道|きどう|Orbit, lintasan|1||2|
構え|かまえ|Keadaan, kedudukan|1||2|n1c
言うまでもない|いうまでもない|Tak perlu dikatakan lagi|1||9|
思い当たる|おもいあたる|Teringat, terpikir|1||3|
衣|ころも|Pakaian, baju|1||2|
感嘆|かんたん|Kekaguman, ketakjuban|1||1|
空っぽ|からっぽ|Kosong, hampa|1||2|
募る|つのる|Bertambah kuat, memuncak|1||3|
みっともない|みっともない|Memalukan, tidak pantas|1||10|
自力|じりき|Kekuatan sendiri, usaha sendiri|1||2|n1f
浴びせる|あびせる|Menghujani (kritik, pertanyaan)|1||3|
交代|こうたい|Pergantian, bergantian|1||1|n1g
富|とみ|Harta, kekayaan|1||2|
強いる|しいる|Memaksa|1||3|
粉|こな|Bubuk, serbuk|1||2|
手助け|てだすけ|Bantuan, pertolongan|1||1|
猛烈|もうれつ|Keras, dahsyat|1||8|
一直線|いっちょくせん|Garis lurus|1||2|n1e
よくよく|よくよく|Benar, sungguh|1||5|
もどかしい|もどかしい|Tidak sabar, gemas|1||10|
寝かせる|ねかせる|Menidurkan|1||3|
重たい|おもたい|Berat|1||10|n1g
傲慢|ごうまん|Angkuh, sombong|1||8|
保管|ほかん|Penyimpanan|1||1|
流れ込む|ながれこむ|Mengalir masuk|1||3|
宿す|やどす|Mengandung, hamil|1||3|
代償|だいしょう|Ganti rugi, pampasan|1||2|n1g
復帰|ふっき|Membalas, kembali|1||1|
未熟|みじゅく|Hijau|1||2|
遠ざける|とおざける|Menjauhkan|1||3|n1c
致命的|ちめいてき|Parah, membawa maut|1||8|
見極める|みきわめる|Memastikan melalui pengamatan saksama|1||3|
言い分|いいぶん|Pendapat, alasan|1||2|
紛れる|まぎれる|Menyusup, membaur|1||3|
他人事|ひとごと|Urusan orang lain|1||2|n1a
妊娠|にんしん|Kehamilan|1||1|
作用|さよう|Pengaruh, cara kerja|1||1|n1g
修復|しゅうふく|Perbaikan, pemulihan|1||1|
ストレート|すとれーと|Langsung|1||8|
地区|ちく|Distrik|1||2|n1c
真正面|ましょうめん|Tepat di depan, persis berhadapan|1||2|
ほほえましい|ほほえましい|Mengundang senyum|1||10|
解き放つ|ときはなつ|Melepaskan, membebaskan|1||3|n1e
ともあれ|ともあれ|Bagaimanapun juga, pokoknya|1||5|
ぴたり|ぴたり|Pas tepat, tiba-tiba berhenti|1||5|
予備|よび|Cadangan, persiapan|1||2|
偽|にせ|Gadungan, palsu|1||2|
いまいち|いまいち|Kurang, kurang memuaskan|1||5|
見下す|みくだす|Hina, menghina|1||3|
偽り|いつわり|Tipu, bohong|1||2|
思い切り|おもいきり|Sepuas hati, sekuat tenaga|1||2|
紡ぐ|つむぐ|Memintal|1||3|
愕然|がくぜん|Terkejut, terperanjat|1||5|
堪能|たんのう|Kepuasan penuh, menikmati sepuasnya|1||1|
逃走|とうそう|Lari, pelarian|1||1|
狂気|きょうき|Kesintingan, kegilaan|1||2|
ややこしい|ややこしい|Rumit, kompleks|1||10|
仲直り|なかなおり|Berbaikan, rujuk|1||1|n1e
面会|めんかい|Pertemuan, kunjungan|1||1|
真意|しんい|Maksud sebenarnya|1||2|n1d
却下|きゃっか|Penolakan permohonan|1||1|n1b
通報|つうほう|Menyampaikan, melaporkan|1||1|
驚かす|おどろかす|Mengejutkan, mengagetkan|1||3|
堅い|かたい|Kokoh, teguh|2||10|
断ち切る|たちきる|Memutus, memutuskan hubungan|1||3|
取り残す|とりのこす|Menyisakan|1||3|n1g
実在|じつざい|Eksistensi, adanya|1||1|n1c
籠|かご|Keranjang|1||2|
幻想|げんそう|Ilusi|1||1|
一筋|ひとすじ|Seutas, sehelai|1||8|n1e
気まぐれ|きまぐれ|Tingkah yang berubah-ubah, keinginan sesaat|1||2|
極める|きわめる|Mencapai puncak, menguasai sepenuhnya|1||3|
息苦しい|いきぐるしい|Melengas|1||10|
ほっとく|ほっとく|Membiarkan, mengabaikan|1||3|
あったかい|あったかい|Hangat (percakapan)|1||10|
天然|てんねん|Alam, alami|3||8|
万全|ばんぜん|Persiapan sempurna, tanpa kekurangan|1||8|
足場|あしば|Perancah|1||2|n1e
文明|ぶんめい|Peradaban|1||2|n1g
誠実|せいじつ|Jujur|1||2|n1c
当人|とうにん|Orang yang bersangkutan|1||2|n1a
まだしも|まだしも|Masih mending, lebih baik|1||5|
立ち直る|たちなおる|Bangkit kembali, pulih|1||3|n1e
信念|しんねん|Kepercayaan, keyakinan|1||2|
風情|ふぜい|Gaya, suasana|1||2|n1g
しきりに|しきりに|Selalu, sering|2||5|
婦人|ふじん|Wanita, perempuan|1||2|n1e
一目|いちもく|Sepintas lalu, selayang pandang|1||1|n1e
功績|こうせき|Jasa, prestasi|1||2|n1c
クール|くーる|Keren|1||8|
察し|さっし|Dugaan, ramalan|1||2|n1c
励む|はげむ|Mengusahakan, berusaha|1||3|
加工|かこう|Pengolahan, pemrosesan|1||1|
ねだる|ねだる|Merengek meminta, meminta-minta|1||3|
交える|まじえる|Mencampurkan, bercampur|1||3|
現地|げんち|Lokasi setempat, tempat kejadian|1||2|n1a
遂げる|とげる|Mencapai, menuntaskan|1||3|
対照的|たいしょうてき|Kontras, bertolak belakang|1||8|
要望|ようぼう|Minta|1||1|n1c
半日|はんにち|Setengah hari|1||2|
日差し|ひざし|Matahari, radiasi matahari|1||2|
歩き回る|あるきまわる|Berjalan berkeliling|1||3|n1c
集う|つどう|Berkumpul|1||3|n1e
見て取る|みてとる|Menangkap maksud dari pengamatan|1||3|
脅かす|おどかす|Menakut-nakuti, mengejutkan|1||3|
キャラクター|きゃらくたー|Tokoh|1||2|
当分|とうぶん|Untuk sementara, untuk beberapa waktu|1||5|
庶民|しょみん|Orang awam, rakyat biasa|1||2|
見透かす|みすかす|Menembus pandang, membaca isi hati|1||3|
平静|へいせい|Kedamaian, ketenangan|1||2|
食い込む|くいこむ|Menggigit ke dalam, menusuk|1||3|
仕入れる|しいれる|Membeli (barang dagangan), menyetok|1||3|
構築|こうちく|Pembangunan, penyusunan|1||1|n1c
無能|むのう|Tidak kompeten, tidak cakap|1||2|
助言|じょげん|Advis, nasihat|1||1|
万人|ばんにん|Semua orang|1||2|
威嚇|いかく|Ancaman, intimidasi|1||1|
言い残す|いいのこす|Meninggalkan pesan, berpesan|1||3|
ピンチ|ぴんち|Situasi genting|1||2|
色気|いろけ|Daya tarik seksual, pesona|1||2|
不正|ふせい|Kecurangan, pelanggaran|2||2|
留まる|とまる|Berhenti, hinggap|1||3|
軽やか|かろやか|Ringan|1||8|
究極|きゅうきょく|Puncak, pamungkas|1||1|
病人|びょうにん|Pasien|1||2|
拍子|ひょうし|Irama, rentak|1||2|
めでたい|めでたい|Menggembirakan, membahagiakan|1||10|
有能|ゆうのう|Sanggup|3||2|
調達|ちょうたつ|Perolehan, pesanan|1||1|n1f
押し殺す|おしころす|Menahan perasaan|1||3|
空腹|くうふく|Lapar|1||8|
振る舞い|ふるまい|Tingkah laku, perilaku|1||2|
細工|さいく|Kemahiran, kerja tangan|1||1|
粒|つぶ|Biji-bijian, butir|1||2|
口実|こうじつ|Alasan, dalih|1||2|
すんなり|すんなり|Mudah, senang|1||1|
落胆|らくたん|Kekecewaan, kemurungan|1||1|
投入|とうにゅう|Penanaman (dana), pengerahan (tenaga)|1||1|
破裂|はれつ|Ledakan, letusan|1||1|
承諾|しょうだく|Persetujuan|1||1|
すさまじい|すさまじい|Dahsyat|1||10|
見せかける|みせかける|Berpura-pura|1||3|
侮る|あなどる|Meremehkan, pandang rendah|1||3|
切り離す|きりはなす|Melepaskan, memisahkan|1||3|
共感|きょうかん|Empati|1||1|
奪い取る|うばいとる|Merebut, merampas|1||3|
漠然|ばくぜん|Samar, tidak jelas|1||5|
ことごとく|ことごとく|Semuanya, seluruhnya|1||5|
懐く|なつく|Menjadi jinak atau dekat|1||3|
放出|ほうしゅつ|Pelepasan|1||1|
丈|たけ|Tinggi|1||2|
出くわす|でくわす|Berjumpa tanpa sengaja|1||3|
心細い|こころぼそい|Cemas dan sendirian, tidak tenang|1||10|
仕切る|しきる|Menyekat, mengatur|1||3|
威厳|いげん|Wibawa, martabat|1||2|
説く|とく|Menjelaskan, menguraikan|2||3|
イギリス|いぎりす|Kerajaan Bersatu, Britania Raya|1||2|
しょっちゅう|しょっちゅう|Terus-menerus|1||5|
ひらひら|ひらひら|Berkibar-kibar, melayang-layang|1||1|
割り切る|わりきる|Memutuskan dengan tegas, bersikap realistis|1||3|
少なからず|すくなからず|Cukup banyak, tidak sedikit|1||5|
失格|しっかく|Diskualifikasi, kehilangan kelayakan|1||1|
連想|れんそう|Asosiasi|2||1|
埋もれる|うもれる|Terkubur, tertimbun|1||3|
進展|しんてん|Maju, perkembangan|1||1|
手際|てぎわ|Keterampilan, kecekatan|1||2|
形状|けいじょう|Bentuk, berbentuk|1||2|
果てる|はてる|Berakhir, habis|1||3|
うろつく|うろつく|Berkeliaran, mondar-mandir|1||3|
動じる|どうじる|Gelisah, goyah|1||3|
流し込む|ながしこむ|Menuangkan ke dalam, menelan (dengan minuman)|1||3|
態勢|たいせい|Pendirian, sikap|1||2|
交互|こうご|Bergantian, silih berganti|1||2|
滑稽|こっけい|Kelakar|1||2|
にじむ|にじむ|Mengalir, meresap|1||3|
責任者|せきにんしゃ|Penanggung jawab, kepala|1||2|n1c
同志|どうし|Kamerad|2||2|
押し出す|おしだす|Mendorong keluar, menyingkirkan|1||3|
頑固|がんこ|Keras kepala|1||8|
業者|ぎょうしゃ|Pelaku usaha, pedagang|1||2|n1a
なだめる|なだめる|Menenangkan, meredakan|1||3|
要する|ようする|Memerlukan, membutuhkan|1||14|
置き去り|おきざり|Meninggalkan, penelantaran|1||2|
おろか|おろか|Apalagi, belum lagi|1||8|
くつろぐ|くつろぐ|Bersantai, beristirahat|1||3|
本題|ほんだい|Pokok bahasan, topik utama|1||2|
表向き|おもてむき|Tampak luar, resmi|1||2|
久しい|ひさしい|Lama, berlanjutan|1||10|
由来|ゆらい|Turunan, berasal|1||1|
不可解|ふかかい|Sulit dipahami, membingungkan|1||2|
怠る|おこたる|Melalaikan, mengabaikan|1||3|
嫌悪|けんお|Kebencian|1||1|
使いこなす|つかいこなす|Menguasai cara menggunakan|1||3|
順に|じゅんに|Berurutan, secara bergiliran|1||5|
うろたえる|うろたえる|Panik, gugup|1||3|
輪郭|りんかく|Garis bentuk|1||2|
負傷|ふしょう|Luka, cedera|1||1|
弄ぶ|もてあそぶ|Mempermainkan, bermain-main dengan|1||3|
感染|かんせん|Infeksi, penularan|1||1|
窮屈|きゅうくつ|Sempit|1||2|
打撃|だげき|Pukulan, tamparan|1||2|
覆す|くつがえす|Membalikkan, membatalkan keputusan|1||3|
透ける|すける|Tembus pandang, kelihatan tembus|1||3|
予言|よげん|Nubuat, nujuman|1||1|
一変|いっぺん|Perubahan total|1||1|
雑|ざつ|Kasar, asal-asalan|1||8|
待ち受ける|まちうける|Menanti, menunggu|1||3|
渋々|しぶしぶ|Keberatan, enggan|1||5|
集まり|あつまり|Kumpulan, persatuan|3||2|
成る|なる|Menjadi, terbentuk|1||3|
そわそわ|そわそわ|Gelisah, tidak tenang|1||1|
大金|たいきん|Uang dalam jumlah besar|1||2|
飢える|うえる|Kelaparan|1||3|
名付ける|なづける|Menamai|1||3|
一環|いっかん|Bagian dari, salah satu mata rantai|1||2|
手順|てじゅん|Cara, proses|1||2|
追放|ついほう|Pengasingan, eksil|1||1|
介入|かいにゅう|Ikut campur, campur tangan|1||1|
突き止める|つきとめる|Menyelidiki hingga menemukan, memastikan|1||3|
やかましい|やかましい|Berisik, gaduh|1||10|
鈍る|にぶる|Menjadi tumpul|1||3|
人員|じんいん|Personel, personil|1||2|n1a
正す|ただす|Membenarkan, memeriksa|1||3|
絶妙|ぜつみょう|Cemerlang|1||8|
積もる|つもる|Menumpuk, tertimbun|3||3|
授ける|さずける|Menyampaikan, memberi|1||3|
遠目|とおめ|Pandangan dari jauh|1||2|
惨め|みじめ|Sedih, muram|1||8|
とことん|とことん|Sampai tuntas, sepenuhnya|1||5|
いたずら|いたずら|Kenakalan, keisengan|3||1|
人手|ひとで|Tenaga kerja|1||2|
呼び寄せる|よびよせる|Memanggil, mendatangkan|1||3|
当事者|とうじしゃ|Pihak yang bersangkutan|1||2|n1a
うなだれる|うなだれる|Menundukkan kepala, tertunduk lesu|1||3|
一転|いってん|Perubahan total, berbalik drastis|1||1|
交際|こうさい|Pacaran, berpacaran|1||1|n1a
昭和|しょうわ|Era Showa (1926–1989)|1||2|
見習う|みならう|Meneladani, meniru|1||3|
尊い|とうとい|Mulia, luhur|1||10|
引き戻す|ひきもどす|Menarik kembali|1||3|
デビュー|でびゅー|Debut|1||1|
悪人|あくにん|Penjahat|1||2|
真摯|しんし|Serius, sungguh-sungguh|1||2|
賛同|さんどう|Dukungan, persetujuan|1||1|
先祖|せんぞ|Leluhur, moyang|1||2|
解析|かいせき|Analisis|1||1|
ひそか|ひそか|Diam-diam|1||8|
無難|ぶなん|Memuaskan, memadai|1||8|
拝む|おがむ|Berdoa, menyembah|1||3|
没頭|ぼっとう|Keasyikan, pembenaman diri|1||1|
据える|すえる|Meletakkan, memasang pada tempatnya|1||3|
必然|ひつぜん|Pasti, tak terelakkan|1||8|
追求|ついきゅう|Pengejaran|1||1|
無念|むねん|Kesedihan, kekecewaan|1||2|
秩序|ちつじょ|Aturan, susunan|1||2|
強|きょう|Lebih sedikit dari, sedikit lebih dari|1||12|
諭す|さとす|Menasihati, memberi pengertian|1||3|
問い詰める|といつめる|Mencecar, mendesak dengan pertanyaan|1||3|
補充|ほじゅう|Penambahan, penggantian|1||1|
大層|たいそう|Sangat, luar biasa|1||5|
断じて|だんじて|Jelas, pasti|1||5|
後回し|あとまわし|Penundaan, mengesampingkan|1||2|n1f
演説|えんぜつ|Pidato|3||1|
抜群|ばつぐん|Cemerlang, ulung|1||2|
抱え込む|かかえこむ|Menanggung, memikul (beban)|1||3|
圧迫|あっぱく|Desakan, tekanan|1||1|
指し示す|さししめす|Menunjuk|1||3|
寝床|ねどこ|Ranjang, tempat tidur|1||2|
豪快|ごうかい|Gagah berani, megah|1||8|
ありとあらゆる|ありとあらゆる|Segala macam, semua yang ada|1||7|
不服|ふふく|Ketidakpuasan, keberatan|1||2|
検証|けんしょう|Verifikasi, pemeriksaan|1||1|
成り行き|なりゆき|Jalannya peristiwa, perkembangan keadaan|1||2|
現時点|げんじてん|Saat ini, titik waktu sekarang|1||2|n1g
身勝手|みがって|Egosentris|1||8|
形態|けいたい|Bentuk, wujud|2||2|
自在|じざい|Bebas, sesuka hati|1||2|
葛藤|かっとう|Pertentangan, perselisihan|1||1|
休息|きゅうそく|Rehat, istirahat|3||1|
苦悩|くのう|Sakit, penderitaan|1||1|
よみがえる|よみがえる|Hidup kembali|1||3|
関節|かんせつ|Sendi|1||2|
失せる|うせる|Hilang, lenyap|1||3|
速やか|すみやか|Cepat, pantas|1||8|
必須|ひっす|Penting, perlu|1||8|
巧み|たくみ|Terampil, lihai|1||8|
前半|ぜんはん|Paruh pertama|1||2|
心情|しんじょう|Isi hati, perasaan|1||2|
乗り切る|のりきる|Mengatasi, menguasai|1||3|
報う|むくう|Membalas jasa, memberikan imbalan|1||3|
死後|しご|Setelah mati|1||2|
往来|おうらい|Lalu lintas, pulang pergi|1||1|
現役|げんえき|Masih aktif, sedang menjabat|1||2|
物語る|ものがたる|Menunjukkan, membuktikan|1||3|
腕前|うでまえ|Keterampilan, kemahiran|1||2|
見受ける|みうける|Terlihat, tampak|1||3|
弱気|よわき|Penakut, lemah semangat|1||2|
絶好|ぜっこう|Sangat baik, ideal|1||2|
リード|りーど|Membimbing, memimpin|1||1|
動向|どうこう|Aliran, kecenderungan|1||2|
直〜|じか|Langsung tanpa perantara|1||2|
知人|ちじん|Kenalan|1||2|
一人前|いちにんまえ|Satu porsi, sudah mandiri|1||2|n1e
権威|けんい|Otoritas, kewenangan|1||2|
孤立|こりつ|Pengasingan, pemisahan|1||1|
報道|ほうどう|Berita|1||1|
反響|はんきょう|Gema|1||1|
意向|いこう|Niat|1||2|n1d
人通り|ひとどおり|Lalu lalang orang|1||2|n1a
支障|ししょう|Halangan|1||2|
思い描く|おもいえがく|Membayangkan, melukiskan dalam benak|1||3|
半端|はんぱ|Pecahan, sisa|1||2|
疑わしい|うたがわしい|Mencurigakan|1||10|
健全|けんぜん|Segar, subur|1||8|
降参|こうさん|Menyerah, mengaku kalah|1||1|
広める|ひろめる|Menyebarkan, menyebarluaskan|3||3|
あっけない|あっけない|Terlalu singkat, mengecewakan|1||10|
遮断|しゃだん|Blokade|1||1|
見合う|みあう|Sepadan, seimbang|1||3|
しなやか|しなやか|Longgar, lemas|1||8|
駆使|くし|Penguasaan penuh, pemanfaatan sepenuhnya|1||1|
来客|らいきゃく|Tamu|1||2|
第三者|だいさんしゃ|Pihak ketiga|1||2|
言い合う|いいあう|Bertengkar, berdebat|1||3|
持ちかける|もちかける|Mengajukan, menawarkan|1||3|
突き放す|つきはなす|Mendorong menjauh, menolak dengan dingin|1||3|
有名人|ゆうめいじん|Pesohor, orang tenar|1||2|
記述|きじゅつ|Deskripsi|1||1|
後ろめたい|うしろめたい|Merasa bersalah, tidak enak hati|1||10|
飛び交う|とびかう|Beterbangan ke sana kemari|1||3|
極力|きょくりょく|Sebisa mungkin, sekuat tenaga|1||5|
立ち入る|たちいる|Memasuki, mencampuri|1||3|
囲う|かこう|Memagari, mengelilingi|1||3|
住居|じゅうきょ|Tempat tinggal, rumah|1||1|
事項|じこう|Perkara, hal|1||2|
断定|だんてい|Kesimpulan tegas, penegasan|1||1|n1f
生々しい|なまなましい|Hidup, grafik|1||10|
所持|しょじ|Kepemilikan, membawa sesuatu|1||1|
恩人|おんじん|Penolong, dermawan|1||2|
連なる|つらなる|Berjajar, berderet|1||3|
律儀|りちぎ|Jujur, teliti dan patuh|1||2|
ポジション|ぽじしょん|Keadaan, kedudukan|1||2|
損ねる|そこねる|Merusak, gagal melakukan|1||3|
岸|きし|Pantai, tepi|2||2|
案じる|あんじる|Mengkhawatirkan, cemas|1||3|
過ち|あやまち|Kesalahan, kekeliruan|1||2|
見入る|みいる|Menatap dengan penuh perhatian|1||3|
見とれる|みとれる|Terpesona memandang, terpukau|1||3|
特権|とっけん|Hak istimewa|1||2|
踏まえる|ふまえる|Berdasarkan, mempertimbangkan|1||3|
記載|きさい|Memasukkan, mencantumkan|1||1|
占領|せんりょう|Pendudukan|1||1|
偽る|いつわる|Memalsukan, memalsu|1||3|
委ねる|ゆだねる|Mempercayakan, menyerahkan|1||3|
晴らす|はらす|Menghilangkan (rasa kesal, curiga)|1||3|
当面|とうめん|Untuk sementara, saat ini|1||1|
詮索|せんさく|Penyelidikan, siasat|1||1|
潔い|いさぎよい|Berjiwa besar, tegas menerima kenyataan|1||10|
食い止める|くいとめる|Menahan, menghentikan|1||3|
持て余す|もてあます|Kewalahan, tidak tahu harus berbuat apa|1||3|
妥協|だきょう|Kompromi|1||1|
影響力|えいきょうりょく|Pengaruh|1||2|
所在|しょざい|Keberadaan|1||2|
強固|きょうこ|Kuat, teguh|1||8|
生死|せいし|Hidup dan mati|1||2|
道のり|みちのり|Jarak, perjalanan|1||2|
迅速|じんそく|Cepat, segera|1||2|
やり過ごす|やりすごす|Membiarkan lewat|1||3|
色とりどり|いろとりどり|Beraneka warna, warna-warni|1||2|
言い張る|いいはる|Bersikeras, tetap mengatakan|1||3|n1d
遂行|すいこう|Pelaksanaan tugas hingga selesai|1||1|
辛抱|しんぼう|Kesabaran|1||1|
旨|むね|Maksud|1||2|
たやすい|たやすい|Mudah, gampang|1||10|
単独|たんどく|Sendiri, secara mandiri|1||2|
店舗|てんぽ|Toko, kedai|1||2|
判定|はんてい|Keputusan, kesimpulan|1||1|
片っ端から|かたっぱしから|Satu per satu, semuanya tanpa kecuali|1||5|
安|やす|Murah|1||13|
閉鎖|へいさ|Penutupan|1||1|
あたかも|あたかも|Seolah-olah, bagaikan|1||5|
育ち|そだち|Perkembangan, pertumbuhan|1||2|
認定|にんてい|Pengakuan, penetapan|1||1|
絶つ|たつ|Memutuskan, menghentikan|1||3|
ベース|べーす|Dasar, basis|1||2|
とどめる|とどめる|Menahan, menyimpan|1||3|
安らか|やすらか|Tenang, aman|1||8|
依存|いそん|Ketergantungan, pergantungan|1||1|
仕返し|しかえし|Dendam, pembalasan|1||1|
業界|ぎょうかい|Industri|1||2|
素朴|そぼく|Sederhana, polos|1||2|
運用|うんよう|Pengelolaan, penerapan|1||1|
古びる|ふるびる|Menjadi tua, tampak usang|1||3|
勇敢|ゆうかん|Berani, gagah|1||2|
面識|めんしき|Kenalan|1||2|
絶大|ぜつだい|Amat besar, luar biasa|1||2|
間際|まぎわ|Menjelang, tepat sebelum|1||2|
子孫|しそん|Keturunan|1||2|
賢明|けんめい|Bijaksana|1||8|
発覚|はっかく|Terungkapnya suatu perkara|1||1|
接点|せってん|Titik temu, titik singgung|1||2|
一様|いちよう|Sama, konsisten|1||2|
思いつき|おもいつき|Ide spontan, gagasan mendadak|1||2|
冴える|さえる|Jernih, cerah|1||3|
必然的|ひつぜんてき|Pasti, semestinya|1||8|
限度|げんど|Batas|1||2|
暮れる|くれる|Menjadi gelap, senja tiba|1||3|
次ぐ|つぐ|Mengikuti|2||3|
無知|むち|Ketidaktahuan|1||2|
同一|どういつ|Sama, serupa|1||2|n1e
念入り|ねんいり|Cermat, teliti|1||8|
強要|きょうよう|Memaksa, mendesak|1||1|
出産|しゅっさん|Parturisi, persalinan|1||1|
強まる|つよまる|Menguat, bertambah kuat|2||3|
郊外|こうがい|Pinggiran kota|1||2|
数回|すうかい|Beberapa kali|1||2|
愛想|あいそ|Keramahan, keramah-tamahan|1||2|
過ぎ去る|すぎさる|Berlalu, lewat|1||3|
解明|かいめい|Mengungkap, menjelaskan hal yang belum jelas|1||1|n1d
会合|かいごう|Pertemuan|2||1|
押し切る|おしきる|Mengatasi, menerobos (penolakan)|1||3|
表明|ひょうめい|Pernyataan, pengumuman|1||1|n1g
名称|めいしょう|Nama|1||2|
弁解|べんかい|Alasan, dalih|1||1|
喜ばしい|よろこばしい|Menggembirakan|1||10|
ステップ|すてっぷ|Langkah|1||1|
投資|とうし|Investasi|1||1|
見通す|みとおす|Memandang jauh, memperkirakan|1||3|
元来|がんらい|Sewajarnya|1||5|
破綻|はたん|Kegagalan, keruntuhan|1||1|n1f
経歴|けいれき|Riwayat hidup, latar belakang|1||2|n1g
打ち切る|うちきる|Mengakhiri, menghentikan|1||3|
糧|かて|Sumber kekuatan, bekal batin|1||2|
金銭|きんせん|Uang, duit|2||2|
色彩|しきさい|Warna|1||2|
要領|ようりょう|Pokok, inti|1||2|
就任|しゅうにん|Pelantikan|1||1|
和らぐ|やわらぐ|Mereda, melunak|1||3|
連日|れんじつ|Berhari-hari, setiap hari|1||2|
乗り出す|のりだす|Mencondongkan badan, mulai bertindak|1||3|
縮まる|ちぢまる|Mengecil, menciut|1||3|
主催|しゅさい|Penyelenggaraan acara|1||1|
無関心|むかんしん|Pengabaian, acuh tak acuh|1||2|
復興|ふっこう|Pemulihan, pulih|1||1|
長生き|ながいき|Umur panjang|1||1|
終始|しゅうし|Dari awal sampai akhir, secara konsisten|1||1|
良心|りょうしん|Hati nurani|1||2|
署名|しょめい|Paraf, tanda tangan|2||1|
立ち会う|たちあう|Hadir menyaksikan, mendampingi|1||3|
待遇|たいぐう|Perlakuan, layanan|1||1|
路上|ろじょう|Di jalan, di jalanan|1||2|
際立つ|きわだつ|Menonjol, mencolok|1||3|
ならでは|ならでは|Khas, hanya dimiliki oleh|1||9|n1g
見なす|みなす|Menganggap|1||3|
設立|せつりつ|Pembangunan, pembentukan|1||1|
催す|もよおす|Menyelenggarakan, mengadakan|1||3|
軸|じく|Poros, aksis|1||2|
撤回|てっかい|Menarik kembali ucapan atau keputusan|1||1|n1f
偏見|へんけん|Prasangka|1||2|
災難|さいなん|Bencana, katastrofe|1||2|
後押し|あとおし|Bantuan, dorongan|1||1|
ありあり|ありあり|Jelas, nyata|1||5|
情勢|じょうせい|Situasi, keadaan|1||2|
軽快|けいかい|Ringan|1||1|
心がける|こころがける|Mengusahakan, berusaha|1||3|
直面|ちょくめん|Menghadapi, berhadapan|1||1|
存続|そんぞく|Kelangsungan, keberlanjutan|1||1|
痛感|つうかん|Merasakan dengan mendalam|1||1|
繁栄|はんえい|Kemajuan, kemewahan|1||1|
言い渡す|いいわたす|Menyampaikan keputusan, menjatuhkan vonis|1||3|
原則|げんそく|Prinsip|1||2|
親しみ|したしみ|Keakraban|1||2|
個別|こべつ|Individual, terpisah|1||2|
厳格|げんかく|Keras, ketat|1||8|
自立|じりつ|Kemandirian, berdiri sendiri|1||1|
防止|ぼうし|Pencegahan|1||1|
不当|ふとう|Tidak adil, tidak patut|1||2|
典型的|てんけいてき|Tipikal|1||8|
規制|きせい|Peraturan, aturan|3||1|
極度|きょくど|Tingkat ekstrem|1||8|
浸透|しんとう|Penetrasi|1||1|
手法|しゅほう|Cara, metode|1||2|
携わる|たずさわる|Terlibat, berkecimpung dalam|1||3|
尽力|じんりょく|Upaya sepenuh tenaga|1||1|
富む|とむ|Berlimpah-limpah|1||3|
営む|いとなむ|Menjalankan, mengendalikan|1||3|
改革|かいかく|Reformasi, pembaruan|1||1|n1f
発信|はっしん|Penyampaian, penyiaran|1||1|
民間|みんかん|Swasta, sipil|1||2|
訴え|うったえ|Gugatan, pengaduan|1||2|
措置|そち|Langkah penanganan, tindakan|1||1|
言及|げんきゅう|Mengutip, menyebutkan|1||1|
実質的|じっしつてき|Betul, substansial|1||8|n1d
従来|じゅうらい|Konvensional, yang sudah ada|1||2|
適用|てきよう|Penerapan|2||1|
ランク|らんく|Kedudukan, peringkat|1||1|
魔物|まもの|Hantu, setan|1||2|
打ち出す|うちだす|Mengemukakan, mengumumkan (kebijakan)|1||3|
合意|ごうい|Kesepakatan, persetujuan|1||1|
冒頭|ぼうとう|Permulaan|1||2|
緩和|かんわ|Pelonggaran, peredaan|1||1|n1a
幅広い|はばひろい|Lebar|1||10|
刑事|けいじ|Detektif|2||2|
観点|かんてん|Sudut pandang|1||2|n1g
ヒロイン|ひろいん|Srikandi|1||2|
里|さと|Desa, kampung|1||2|
屋台|やたい|Kedai kaki lima, gerobak|1||2|
細める|ほそめる|Menyipitkan, mengecilkan|1||3|
探偵|たんてい|Detektif|1||1|
使者|ししゃ|Duta, utusan|1||2|
はじく|はじく|Menolak (air, dll.), menangkis|1||3|
訊ねる|たずねる|Menanyakan|1||3|
転移|てんい|Metastasis, metastase|1||1|
テント|てんと|Tenda, kemah|3||2|
胴体|どうたい|Badan|1||2|
部員|ぶいん|Anggota klub atau divisi|1||2|
耐性|たいせい|Ketahanan, daya tahan|1||2|
感知|かんち|Pengindraan, deteksi|1||1|
推理|すいり|Penalaran, menyimpulkan dari petunjuk|1||1|
邪悪|じゃあく|Jahat, kejahatan|1||8|
ステータス|すてーたす|Status|1||2|
次期|じき|Periode berikutnya, masa jabatan berikutnya|1||2|
足止め|あしどめ|Penahanan, pengurungan|1||1|n1a
気合|きあい|Semangat juang, tekad|1||2|
迂闊|うかつ|Ceroboh, lengah|1||8|
草原|そうげん|Padang rumput|1||2|
遺跡|いせき|Situs peninggalan sejarah|1||2|
補給|ほきゅう|Pasokan, pengisian|1||1|
鑑定|かんてい|Pendapat, pertimbangan|1||1|
太もも|ふともも|Paha|1||2|
為す|なす|Melakukan, mewujudkan|1||3|
シャッター|しゃったー|Rana kamera, pintu gulung|1||2|
コンクリート|こんくりーと|Beton, corcoran|1||2|
校内|こうない|Dalam sekolah, lingkungan sekolah|1||2|
異国|いこく|Negeri asing, luar negeri|1||2|
髭|ひげ|Kumis atau janggut|1||2|
つぼ|つぼ|Titik penting, tempayan|1||2|
化ける|ばける|Berubah wujud, menyamar|1||3|
民衆|みんしゅう|Rakyat, khalayak ramai|1||2|
浮遊|ふゆう|Mengapung, melayang|1||1|
戦慄|せんりつ|Perasaan, menggigil|1||1|
工房|こうぼう|Bengkel, bengkel kerja|1||2|
侍|さむらい|Samurai|1||2|
混沌|こんとん|Kekacauan|1||2|
跳ね上がる|はねあがる|Melonjak, melompat naik|1||3|
基地|きち|Pangkalan, markas|1||2|n1a
女房|にょうぼう|Istri (informal)|1||2|
挿入|そうにゅう|Memasukkan, mencantumkan|1||1|
凶器|きょうき|Senjata pembunuh, senjata berbahaya|1||2|
武士|ぶし|Samurai|1||2|
使い手|つかいて|Pengguna, pemakai|1||2|
集落|しゅうらく|Kampung|1||2|
胴|どう|Badan, tubuh|1||2|
シート|しーと|Tempat, bangku|1||2|
イラスト|いらすと|Ilustrasi|1||2|
せかす|せかす|Mendesak agar cepat|1||3|
正論|せいろん|Argumen yang benar, pendapat yang masuk akal|1||2|
先導|せんどう|Panduan|1||1|
採取|さいしゅ|Pengambilan, pengumpulan|1||1|
書斎|しょさい|Kamar baca|2||2|
同調|どうちょう|Sejalan, menyetujui pendapat|1||1|n1c
宮殿|きゅうでん|Istana|1||2|
階層|かいそう|Kelas|1||2|
ゲート|げーと|Gerbang, pintu masuk|1||2|
ぼうっと|ぼうっと|Termenung|1||1|
仮説|かせつ|Hipotesis|1||2|
よこす|よこす|Mengirim atau memberikan kepada saya|1||3|
真上|まうえ|Tepat di atas|1||2|
おやつ|おやつ|Camilan, kudapan|1||2|
水中|すいちゅう|Di dalam air, bawah air|1||2|
色合い|いろあい|Warna|1||2|
花びら|はなびら|Mahkota bunga|1||2|
裏口|うらぐち|Pintu belakang|1||2|
膨れる|ふくれる|Membengkak|1||3|
女優|じょゆう|Aktris|3||2|
回想|かいそう|Kenangan, kilas balik|1||1|
ライブ|らいぶ|Konser langsung, pertunjukan langsung|1||2|
ぼやく|ぼやく|Mengeluh, menggerutu|1||3|
パンチ|ぱんち|Pukulan|1||1|
おおよそ|おおよそ|Kira-kira, sekitar|1||5|
初恋|はつこい|Cinta pertama|1||2|
生身|なまみ|Manusia hidup, tubuh daging dan darah|1||2|
機体|きたい|Badan|1||2|
粉砕|ふんさい|Memecahkan, menghancurkan|1||1|
捕獲|ほかく|Penangkapan|1||1|
目玉|めだま|Bola mata|1||2|
星空|ほしぞら|Langit berbintang|1||2|
殺到|さっとう|Serbuan, banjir (permintaan)|1||1|
無くす|なくす|Menghilangkan|1||3|
ひんやり|ひんやり|Sejuk dingin, dingin menyegarkan|1||1|
悪党|あくとう|Penjahat|1||2|
対戦|たいせん|Perlawanan, pertandingan|1||1|
不能|ふのう|Mustahil, lengkara|1||2|
いじめ|いじめ|Perundungan, bullying|1||2|
携える|たずさえる|Membawa, mengambil|1||3|
〜まみれ|まみれ|Berlumuran|1||12|
引き締まる|ひきしまる|Menjadi kencang, menjadi kuat|1||3|
融合|ゆうごう|Fusi|1||1|
しょんぼり|しょんぼり|Dengan lesu, murung|1||1|
ぼやける|ぼやける|Menjadi buram, menjadi kabur|1||3|
手持ち|てもち|Yang ada di tangan, persediaan|1||2|
損傷|そんしょう|Kerusakan, cedera|1||1|
拡散|かくさん|Penyebaran, difusi|1||1|
詫びる|わびる|Meminta maaf|1||3|
強度|きょうど|Intensitas, sifat intens|1||2|
無残|むざん|Rendah, buruk|1||2|
端末|たんまつ|Terminal|1||2|
絹|きぬ|Sutra|1||2|
近隣|きんりん|Lingkungan sekitar, tetangga|1||2|
殿|との|Tuan feodal, penguasa pada masa lalu|1||2|
実体|じったい|Hakikat, kewujudan|1||2|
足手まとい|あしでまとい|Halangan, rintangan|1||8|
強者|きょうしゃ|Pihak yang kuat|1||2|
地形|ちけい|Bentuk lahan, bentang alam|1||2|
判別|はんべつ|Membedakan, mengenali|1||1|
細胞|さいぼう|Sel|1||2|
異質|いしつ|Berbeda sifatnya, heterogen|1||8|
飛び回る|とびまわる|Terbang berkeliling|1||3|
世間話|せけんばなし|Gosip|1||2|
村長|そんちょう|Kepala desa|1||2|
伝承|でんしょう|Folklor, cerita rakyat|1||1|n1g
躍る|おどる|Berdebar-debar, bersemangat|1||3|
ちっぽけ|ちっぽけ|Sangat kecil, remeh|1||8|
赤面|せきめん|Tersipu|1||1|
後継者|こうけいしゃ|Penerus|1||2|n1b
前置き|まえおき|Pendahuluan, pembukaan|1||1|
打ち付ける|うちつける|Memukulkan, memakukan|1||3|
隔離|かくり|Pengasingan, pemisahan|1||1|
殻|から|Cangkang|2||2|
むっと|むっと|Merasa kesal seketika|1||5|
ぐいぐい|ぐいぐい|Dengan kuat, mendesak|1||5|
各種|かくしゅ|Berbagai macam, segala jenis|1||2|
空白|くうはく|Kekosongan, celah|1||2|
感慨|かんがい|Perasaan mendalam, haru|1||2|
静けさ|しずけさ|Ketenangan, keamanan|1||2|
丸ごと|まるごと|Secara utuh|1||5|
びくびく|びくびく|Gemetar ketakutan|1||1|
危惧|きぐ|Kebimbangan, kecemasan|1||1|
背丈|せたけ|Tinggi, ketinggian|1||2|
諦め|あきらめ|Kepasrahan, penyerahan diri|1||2|
心外|しんがい|Disesalkan, mengecewakan|1||2|
遺産|いさん|Warisan|1||2|
真夜中|まよなか|Tengah malam|1||2|
生気|せいき|Semangat, jiwa|1||2|
ぽんぽん|ぽんぽん|Perut|1||5|
シナリオ|しなりお|Naskah film, cerita film|1||2|
ずらり|ずらり|Berjajar, berderet|1||5|
生成|せいせい|Penciptaan, rekaan|1||1|
行き交う|ゆきかう|Lalu-lalang, hilir mudik|1||3|n1a
生命力|せいめいりょく|Daya hidup, vitalitas|1||2|
恐れ入る|おそれいる|Merasa tidak enak, mohon maaf|1||3|
切り抜ける|きりぬける|Melewati, mengatasi (kesulitan)|1||3|
締まる|しまる|Menjadi kencang|1||3|
不本意|ふほんい|Keberatan, enggan|1||2|n1d
役員|やくいん|Pejabat|1||2|
大概|たいがい|Pada umumnya, biasanya|1||2|
宿命|しゅくめい|Nasib, takdir|1||2|
家柄|いえがら|Keturunan, turunan|1||2|
陽光|ようこう|Matahari, radiasi matahari|1||2|
部位|ぶい|Bagian (tubuh), area|1||2|
ちらっと|ちらっと|Sekilas, sekelebat|1||5|
がっちり|がっちり|Kekar, kuat|1||1|
同期|どうき|Rekan seangkatan|1||1|
静止|せいし|Diam, berhenti|1||1|
行く手|ゆくて|Jalan di depan, arah yang dituju|1||2|
定か|さだか|Pasti, jelas|1||8|
食糧|しょくりょう|Makanan, habuan|3||2|
おまけ|おまけ|Tambahan|1||1|
分身|ぶんしん|Alter ego, kembaran diri|1||2|
降りかかる|ふりかかる|Menimpa, jatuh mengenai|1||3|
巡回|じゅんかい|Ronda, patroli|1||1|
直視|ちょくし|Menatap langsung, menghadapi|1||1|
朗らか|ほがらか|Gembira, riang|1||8|
口出し|くちだし|Campur tangan, ikut campur|1||1|
先方|せんぽう|Pihak lain, pihak sana|1||2|n1f
さいなむ|さいなむ|Menyiksa batin|1||3|
気がかり|きがかり|Hal yang mengkhawatirkan|1||2|
あさる|あさる|Mengais, mengubek|1||3|
家畜|かちく|Baka, binatang|1||2|
物陰|ものかげ|Tempat tersembunyi, balik bayang-bayang|1||2|
結合|けつごう|Uni, kesatuan|1||1|
ばかばかしい|ばかばかしい|Konyol, tidak masuk akal|1||10|
なにもかも|なにもかも|Segala-galanya|1||9|
機構|きこう|Mekanisme, sistem|1||2|n1c
操縦|そうじゅう|Mengemudikan, mengendalikan|2||1|
侵す|おかす|Melanggar, menyerobot|1||3|
音色|ねいろ|Warna nada, cocok nada|1||2|
喪失|そうしつ|Kehilangan, kerugian|1||1|
資質|ししつ|Bakat, kemampuan bawaan|1||2|
元凶|げんきょう|Biang keladi, penyebab utama|1||2|
士気|しき|Korsa, daya juang|1||2|
手近|てぢか|Rapat, berdekatan|1||2|
くぎ|くぎ|Paku|1||2|
山々|やまやま|Pegunungan, banyak gunung|1||5|
やり遂げる|やりとげる|Berhasil menuntaskan|1||3|
それる|それる|Menyimpang, melenceng|1||3|
大差|たいさ|Perbedaan besar, selisih jauh|1||2|
もたれる|もたれる|Bersandar, bertumpu|1||3|
簡素|かんそ|Sederhana, tanpa hiasan|1||2|
見返り|みかえり|Imbalan, hadiah|1||2|
顕わ|あらわ|Terungkap jelas|1||8|
大国|たいこく|Kekuatan besar|1||2|
踏ん張る|ふんばる|Bertahan|1||3|
馴染み|なじみ|Keakraban, hal yang sudah biasa|1||2|
トーン|とーん|Nada|1||2|
雄|おす|Jantan|1||2|
編成|へんせい|Barisan, susunan|1||1|
従順|じゅうじゅん|Patuh, taat|1||8|
互角|ごかく|Seimbang, sebanding|1||8|
途方もない|とほうもない|Luar biasa, mengagumkan|1||9|
かぶせる|かぶせる|Menutup, meliputi|1||3|
染み|しみ|Noda|1||2|
中枢|ちゅうすう|Dasar, pusat|1||2|
弱み|よわみ|Kelemahan, kekurangan|1||2|
作動|さどう|Berjalan, bergerak|1||1|
引っ掛かる|ひっかかる|Tersangkut, tertipu|1||3|
滅亡|めつぼう|Kehancuran, kematian|1||1|
精鋭|せいえい|Elite|1||2|
満喫|まんきつ|Menikmati sepuasnya|1||1|
斜面|しゃめん|Kecondongan, tebing|1||2|
淵|ふち|Kolam dalam, jurang|1||2|
渇く|かわく|Haus|2||3|
生やす|はやす|Memelihara (kumis, janggut), menumbuhkan|2||3|
大方|おおかた|Biasanya|1||2|
後々|のちのち|Masa depan, kemudian hari|1||2|
大粒|おおつぶ|Butiran besar|1||8|
使い道|つかいみち|Kegunaan, cara memanfaatkan|1||2|
ぐずぐず|ぐずぐず|Berlama-lama, bertele-tele|1||1|
坊や|ぼうや|Nak, anak kecil (sapaan)|1||2|
不用意|ふようい|Ceroboh, tanpa persiapan|1||8|
暗示|あんじ|Petunjuk, wejang|1||1|
自重|じちょう|Menahan diri|1||1|n1g
義父|ぎふ|Ayah mertua, bapak mertua|1||2|
まばら|まばら|Jarang, nipis|1||8|
遺伝子|いでんし|Gen|1||2|
ぺこり|ぺこり|Membungkuk singkat|1||5|
だらだら|だらだら|Malas-malasan, berlarut-larut|1||1|
プロジェクト|ぷろじぇくと|Proyek|1||2|
主任|しゅにん|Kepala, ketua|1||2|
迷路|めいろ|Labirin|1||2|
味見|あじみ|Mencicipi rasa|1||1|
高揚|こうよう|Peningkatan semangat, kegairahan|1||1|
収束|しゅうそく|Mereda, berakhir|1||1|
経路|けいろ|Jalur, laluan|1||2|n1a
満月|まんげつ|Bulan purnama, badar|1||2|
樹木|じゅもく|Pohon|1||2|
ありふれる|ありふれる|Lazim, biasa saja|1||3|
入浴|にゅうよく|Mencuci, memandikan|1||1|
おびえる|おびえる|Merasa takut|1||3|
この上ない|このうえない|Tiada tara, paling tinggi|1||10|
託す|たくす|Menitipkan, mempercayakan|1||3|
杉|すぎ|Sugi, cedar Jepang|1||2|
治まる|おさまる|Mereda, menjadi tenang|1||3|
バンド|ばんど|Grup|1||2|
キャッチ|きゃっち|Memegang, menangkap|1||1|
ペア|ぺあ|Pasangan, pasang|1||2|
恩返し|おんがえし|Balas budi|1||1|
対価|たいか|Ganjaran, imbalan|1||2|n1f
夕焼け|ゆうやけ|Senja|1||2|
質量|しつりょう|Jisim, bongkah|1||2|
内面|ないめん|Sisi dalam, batin|1||2|
外れ|はずれ|Meleset, tidak kena|1||2|
気質|きしつ|Sifat, tabiat|1||2|
味付け|あじつけ|Bumbu, pembumbuan|1||1|
手間取る|てまどる|Memakan waktu lama, tertunda|1||3|
先走る|さきばしる|Bertindak gegabah, mendahului|1||3|
エリート|えりーと|Elite|1||2|
雑用|ざつよう|Pekerjaan serabutan, tugas-tugas kecil|1||2|
和らげる|やわらげる|Meredakan, melunakkan|1||3|
伝達|でんたつ|Penyampaian, pembawaan|1||1|
天地|てんち|Dunia, penciptaan|1||2|
絡み合う|からみあう|Saling berbelit, saling terjalin|1||3|
街灯|がいとう|Lampu jalan|1||2|
行き届く|いきとどく|Teliti, cermat|1||3|
さぞかし|さぞかし|Pastilah, tentunya|1||5|
肝|きも|Inti, poin penting|1||2|
散乱|さんらん|Berserakan, tercecer|1||1|
ノイズ|のいず|Kebisingan, berisik|1||2|
べったり|べったり|Menempel erat, lengket|1||5|
厳密|げんみつ|Ketat, sebenarnya|1||8|
転倒|てんとう|Terjatuh, terguling|1||2|
一周|いっしゅう|Satu putaran penuh|1||1|
精度|せいど|Kebenaran, ketepatan|1||2|
欺く|あざむく|Menipu, mengecoh|1||3|
役職|やくしょく|Jabatan, posisi dalam organisasi|1||2|
家系|かけい|Garis keturunan keluarga|1||2|
相まって|あいまって|Ditambah dengan, bersama-sama dengan|1||9|n1c
坂道|さかみち|Lereng|1||2|
あどけない|あどけない|Polos, lugu seperti anak-anak|1||10|
アスファルト|あすふぁると|Aspal|1||2|
率先|そっせん|Mengambil inisiatif, memimpin|1||1|
惑星|わくせい|Planet|1||2|
事象|じしょう|Peristiwa, kejadian|1||2|
相場|そうば|Harga pasar, kurs|1||2|n1f
近々|ちかぢか|Dalam waktu dekat|1||5|
地道|じみち|Tekun, jujur|1||2|
手分け|てわけ|Pembagian tugas|1||1|
鉱山|こうざん|Tambang|1||2|
技能|ぎのう|Kemampuan, keahlian|1||2|
意味合い|いみあい|Nuansa|1||2|
暴露|ばくろ|Pendedahan, wahyu|1||1|
潜伏|せんぷく|Bersembunyi, masa inkubasi|1||1|
ブラック|ぶらっく|Hitam|1||2|
意気|いき|Semangat, hati|1||2|
異議|いぎ|Keberatan, penolakan|1||2|
見いだす|みいだす|Menemukan, mengenali|1||3|
司る|つかさどる|Menyelenggarakan, menjalankan|1||3|
上陸|じょうりく|Pendaratan|1||1|
杭|くい|Tiang, tonggak|1||2|
正規|せいき|Resmi, reguler|2||2|
勝ち取る|かちとる|Mendapat, memperoleh|1||3|
内装|ないそう|Interior, dekorasi dalam ruangan|1||2|
技量|ぎりょう|Kemahiran, kebolehan|1||2|
粘る|ねばる|Gigih, bertahan|1||3|
打ち解ける|うちとける|Akrab, terbuka|1||3|
保留|ほりゅう|Menangguhkan, menunda keputusan|1||1|
熟練|じゅくれん|Kemahiran, keahlian|1||1|
素顔|すがお|Wajah tanpa riasan|1||2|
連鎖|れんさ|Mata rantai|1||1|
やんわり|やんわり|Perlahan, perlahan-lahan|1||5|
鶴|つる|Bangau, jenjang|1||2|
老いる|おいる|Menua, menjadi lanjut usia|1||3|
翻す|ひるがえす|Terbalik, membalikkan|1||3|
疾走|しっそう|Berlari kencang|1||1|
念じる|ねんじる|Mengharapkan|1||3|
警報|けいほう|Peringatan, teguran|1||2|
分散|ぶんさん|Penyebaran, dispersi|1||1|
区域|くいき|Wilayah, kawasan|1||2|
切実|せつじつ|Mendesak, genting|1||8|
機材|きざい|Alat, peralatan|1||2|n1f
予期|よき|Harapan, pengharapan|2||1|
君臨|くんりん|Memerintah, bertakhta|1||1|
当番|とうばん|Giliran tugas, petugas jaga|1||2|
熱意|ねつい|Semangat, minat|1||2|
診る|みる|Memeriksa (pasien)|3||3|
そそる|そそる|Merangsang, menggairahkan|1||3|
彫る|ほる|Memahat, mengukir|1||3|
癒やす|いやす|Menyembuhkan|1||3|
流通|りゅうつう|Pengagihan, penyaluran|1||1|
労力|ろうりょく|Kesusahan, usaha|1||2|
修業|しゅぎょう|Mempelajari, belajar|1||1|
かき集める|かきあつめる|Mengumpulkan dari berbagai tempat|1||3|
胡散臭い|うさんくさい|Mencurigakan, meragukan|1||10|
心得|こころえ|Pengetahuan, pemahaman|1||2|
該当|がいとう|Kesesuaian, termasuk dalam|1||1|
明治|めいじ|Zaman Meiji|1||2|
親密|しんみつ|Kebiasaan, kemesraan|1||2|
付着|ふちゃく|Mencantumkan, mengikut|1||1|
もめる|もめる|Berselisih, bertengkar|1||3|
弾力|だんりょく|Keanjalan, keluwesan|1||2|
布地|ぬのじ|Kain, bahan kain|1||2|
エピソード|えぴそーど|Episode|1||2|
ジャンル|じゃんる|Genre|1||2|
お互い様|おたがいさま|Sama-sama, saling|1||8|
保持|ほじ|Mempertahankan, menjaga|1||1|
成就|じょうじゅ|Penyempurnaan, pelaksanaan|1||1|
無実|むじつ|Tidak bersalah, tuduhan palsu|1||8|
推察|すいさつ|Dugaan, perkiraan|1||1|
固有|こゆう|Asli, endemis|1||2|
武術|ぶじゅつ|Seni bela diri|1||2|
立候補|りっこうほ|Pencalonan diri, pencalonan|1||1|
神経質|しんけいしつ|Sensitif, gugup|1||2|n1g
金庫|きんこ|Brankas|3||2|
万事|ばんじ|Segala sesuatu, semuanya|1||2|
失恋|しつれん|Patah hati, cinta bertepuk sebelah tangan|1||1|
野心|やしん|Ambisi|1||2|
開拓|かいたく|Perkembangan, pembangunan|1||1|
あやす|あやす|Menenangkan atau menghibur bayi|1||3|
達者|たっしゃ|Mahir, pintar|1||8|
同類|どうるい|Sejenis, komplotan|1||2|
力量|りきりょう|Kebolehan, bakat|1||2|
むなしい|むなしい|Hampa, sia-sia|1||10|
言い回し|いいまわし|Ungkapan, curahan|1||2|
憤り|いきどおり|Kemarahan, kekecewaan|1||2|
来訪|らいほう|Lawatan, kunjungan|1||1|
そぐ|そぐ|Mengikis, melemahkan|1||3|
吟味|ぎんみ|Pemeriksaan teliti, seleksi cermat|1||1|
純|じゅん|Murni, polos|1||8|
変人|へんじん|Orang aneh, eksentrik|1||2|n1a
壮大|そうだい|Megah, berskala besar|1||8|
搭載|とうさい|Pemuatan, pemasangan (perangkat)|1||1|
大昔|おおむかし|Zaman dahulu kala|1||2|
若手|わかて|Orang muda, anggota muda|1||2|
広範囲|こうはんい|Meluas, luas|1||8|
見落とす|みおとす|Luput memperhatikan, tidak menyadari|1||3|
堅苦しい|かたくるしい|Kaku, kaku dan resmi|1||10|
思春期|ししゅんき|Usia pancaroba, pubesens|1||2|
束縛|そくばく|Sekatan, had|1||1|
肩書き|かたがき|Jabatan, gelar|1||2|
パック|ぱっく|Masker wajah|1||1|
〜隻|せき|Penghitung kapal|1||12|
前衛|ぜんえい|Kaum perintis, garda depan|1||2|
腐敗|ふはい|Korupsi, kebusukan|1||1|
散策|さんさく|Berjalan-jalan, bersiar-siar|1||1|
許容|きょよう|Kebenaran, keizinan|1||1|
粘膜|ねんまく|Mukosa|1||2|
映える|はえる|Tampak menarik, tampak indah|2||3|
接客|せっきゃく|Pelayanan pelanggan, melayani tamu|1||1|
負荷|ふか|Beban|1||1|
調和|ちょうわ|Keselarasan|1||1|
不毛|ふもう|Mandul|1||8|
落書き|らくがき|Coretan, grafiti|1||1|
いち早く|いちはやく|Cepat, segera|1||5|
摂取|せっしゅ|Konsumsi|1||1|
力尽きる|ちからつきる|Kehabisan tenaga|1||3|
横暴|おうぼう|Sewenang-wenang, lalim|1||2|
弱者|じゃくしゃ|Orang lemah, kaum lemah|1||2|
運搬|うんぱん|Pemindahan, penukaran|1||1|
かすれる|かすれる|Menjadi kabur, pudar|1||3|
寛大|かんだい|Toleran, lapang dada|1||8|
合成|ごうせい|Sintesis|1||1|
巧妙|こうみょう|Bijak, pintar|1||8|
描写|びょうしゃ|Deskripsi|1||1|
人見知り|ひとみしり|Malu pada orang asing|1||1|
くしゃくしゃ|くしゃくしゃ|Berkerut, berkedut|1||1|
栄える|さかえる|Berkembang, maju|1||3|
程遠い|ほどとおい|Jauh sekali (dari)|1||10|
応対|おうたい|Pelayanan, penanganan tamu|1||1|n1b
障子|しょうじ|Shoji, pintu geser kertas|1||2|
愛でる|めでる|Mengagumi, menyayangi|1||3|
昆虫|こんちゅう|Serangga|1||2|
強いて|しいて|Dengan memaksa, kalau harus|1||5|
へこむ|へこむ|Penyok, patah semangat|1||3|
請け負う|うけおう|Memborong pekerjaan, menyanggupi|1||3|
無心|むしん|Pikiran bebas dari gangguan, meminta sesuatu|1||1|
木陰|こかげ|Keteduhan pohon, bawah pohon|1||2|
生まれ育つ|うまれそだつ|Lahir dan dibesarkan|1||3|
上出来|じょうでき|Hasil yang bagus|1||8|n1b
前面|ぜんめん|Depan, hadapan|1||2|
急遽|きゅうきょ|Secara mendadak|1||5|
気迫|きはく|Semangat, dorongan|1||2|
傑作|けっさく|Mahakarya|1||8|
三角|さんかく|Segitiga|1||8|
群衆|ぐんしゅう|Orang ramai, khalayak ramai|1||2|
収容|しゅうよう|Memegang, menampung|1||1|
局面|きょくめん|Sudut, segi|1||2|
教え子|おしえご|Pelatih, mahasiswa|1||2|
掛け声|かけごえ|Teriakan semangat, seruan|1||2|
勇ましい|いさましい|Berani|1||10|
大木|たいぼく|Pohon besar|1||2|
真夏|まなつ|Puncak musim panas, pertengahan musim panas|1||2|
探知|たんち|Pendeteksian, menemukan|1||1|
資産|しさん|Harta, milik|1||2|
前もって|まえもって|Terlebih dahulu, sebelumnya|2||5|
解答|かいとう|Jawaban, penyelesaian|1||1|
知的|ちてき|Intelektual|1||8|
未成年|みせいねん|Di bawah umur, anak di bawah umur|1||2|
生息|せいそく|Hidup, tinggal|1||1|
嘘つき|うそつき|Pembohong|1||2|
密度|みつど|Densitas, massa jenis|1||2|
客室|きゃくしつ|Ruang tamu|1||2|
塵|ちり|Debu, kotoran kecil|2||2|
河原|かわら|Dataran tepi sungai berbatu|1||2|
しぶとい|しぶとい|Ulet, gigih|1||10|
蛙|かえる|Katak|1||2|
毅然|きぜん|Tegas, teguh|1||5|
育む|はぐくむ|Memelihara, membesarkan|1||3|
聴覚|ちょうかく|Pendengaran|1||2|
見定める|みさだめる|Menetapkan, memeriksa|1||3|
切り開く|きりひらく|Merintis, membuka jalan|1||3|
現す|あらわす|Menampakkan|2||3|
たたえる|たたえる|Memuji, atau menampung banyak air (beda kanji)|1||3|
境内|けいだい|Pelataran kuil, area kuil|1||2|
車体|しゃたい|Karoseri|1||2|
もろい|もろい|Rapuh|1||10|
吸い上げる|すいあげる|Menyedot ke atas, menyerap|1||3|
直線|ちょくせん|Garis lurus|1||2|
見かけ|みかけ|Penampilan luar|1||2|
新規|しんき|Baru, baharu|1||2|
知覚|ちかく|Tanggapan, persepsi|1||1|
絶賛|ぜっさん|Pujian setinggi langit|1||1|
渋る|しぶる|Enggan, berat hati|1||3|
麦|むぎ|Gandum|1||2|
熱中|ねっちゅう|Keasyikan, antusiasme|3||1|
散らし|ちらし|Selebaran|1||2|
近辺|きんぺん|Daerah sekitar|1||2|
突っ走る|つっぱしる|Melaju kencang, bertindak tanpa pikir panjang|1||3|
一片|いっぺん|Kepingan, keping|1||2|
空虚|くうきょ|Kehampaan, kekosongan|1||8|
稼働|かどう|Beroperasi, berfungsi|1||1|
敬う|うやまう|Menghormati, menyanjung|1||3|
しくじる|しくじる|Gagal, melakukan kesalahan|1||3|
和解|わかい|Rekonsiliasi, rujuk|1||1|
一目瞭然|いちもくりょうぜん|Nyata, jelas|1||8|
盆|ぼん|Nampan|1||2|
謳う|うたう|Mengumandangkan, menyatakan|1||3|
端的|たんてき|Singkat dan jelas|1||8|
結成|けっせい|Pembangunan, pembentukan|1||1|
得策|とくさく|Kebijakan yang menguntungkan, langkah bijak|1||2|
自国|じこく|Negara sendiri|1||2|
優位|ゆうい|Keunggulan, posisi unggul|1||2|
配属|はいぞく|Penempatan kerja di suatu bagian|1||1|
適任|てきにん|Cocok, berkualifikasi|1||8|
装い|よそおい|Pakaian|1||2|
軽減|けいげん|Mengurangkan, mengurangi|1||1|
悩ましい|なやましい|Meresahkan, membuat bimbang|1||10|
いざという時|いざというとき|Saat genting|1||9|
ニュアンス|にゅあんす|Nuansa|1||2|
風習|ふうしゅう|Kebiasaan, kelaziman|1||2|
親方|おやかた|Kepala, ketua|1||2|
隣接|りんせつ|Bersebelahan, berbatasan|1||1|
和む|なごむ|Menjadi tenang, merasa nyaman|1||3|
消去|しょうきょ|Memadamkan, menghapuskan|1||1|
高額|こうがく|Mahal|1||2|
不倫|ふりん|Zina|1||8|
さらけ出す|さらけだす|Menunjukkan, membongkar|1||3|
思いやる|おもいやる|Memedulikan perasaan orang lain|1||3|
観戦|かんせん|Menonton pertandingan|1||1|
安静|あんせい|Istirahat total, istirahat|1||8|
新品|しんぴん|Barang baru|1||2|
統合|とうごう|Perpaduan, integrasi|1||1|
戯れる|たわむれる|Bermain-main, bercanda|1||3|
余分|よぶん|Tambahan, ekstra|3||2|
抑制|よくせい|Sekatan, had|1||1|
圧縮|あっしゅく|Penekanan, pemadatan|1||1|
山奥|やまおく|Pedalaman gunung|1||2|
上級生|じょうきゅうせい|Kakak kelas, siswa kelas atas|1||2|
亭主|ていしゅ|Suami|1||2|
推定|すいてい|Mengira, mengajuk|1||1|
有益|ゆうえき|Berguna|1||2|
常時|じょうじ|Selalu, senantiasa|1||2|
半径|はんけい|Radius, jari-jari|1||2|
茫然|ぼうぜん|Tertegun, termangu|1||5|
意気込む|いきごむ|Bersemangat|1||3|
軌跡|きせき|Jejak perjalanan, rekam jejak|1||2|
露|つゆ|Embun|2||2|
報い|むくい|Hasil, ganjaran|1||2|
根こそぎ|ねこそぎ|Sampai ke akar-akarnya, seluruhnya|1||5|
揺るがす|ゆるがす|Mengguncang, menggoyahkan|1||3|
真新しい|まあたらしい|Baru sekali, masih baru|1||10|
もろもろ|もろもろ|Bermacam-macam|1||2|
一戦|いっせん|Kumpulan, permainan|1||1|
炭|すみ|Arang|1||2|
かき回す|かきまわす|Mengaduk-aduk, mengacaukan|1||3|
頻度|ひんど|Frekuensi|1||2|
精密|せいみつ|Presisi, sangat teliti|1||2|
誇張|こちょう|Berlebihan, hiperbol|1||1|
中世|ちゅうせい|Abad Pertengahan|1||2|
保有|ほゆう|Memiliki, menguasai|1||1|
模索|もさく|Mengawai, meraba|1||1|
物置|ものおき|Gudang, ruang penyimpanan|1||2|
濃密|のうみつ|Padat, penuh sesak|1||8|
屋内|おくない|Dalam ruangan|1||2|
重厚|じゅうこう|Berwibawa, megah|1||8|
爆発的|ばくはつてき|Meledak-ledak, melonjak pesat|1||8|n1d
道筋|みちすじ|Rute|1||2|
利害|りがい|Untung rugi, kepentingan|1||2|
蒸気|じょうき|Kukus, uap|1||2|
融通|ゆうずう|Keluwesan, fleksibilitas|1||1|
適応|てきおう|Aklimatisasi|1||1|
思い詰める|おもいつめる|Memikirkan terlalu dalam, terlalu memikirkan|1||3|
組合|くみあい|Serikat pekerja, koperasi|2||2|
取り扱う|とりあつかう|Menangani, memperlakukan|1||3|
繁華街|はんかがい|Kawasan ramai, pusat perbelanjaan|1||2|
災い|わざわい|Bencana, musibah|1||2|
恒例|こうれい|Kebiasaan, kelaziman|1||2|
行く末|ゆくすえ|Masa depan, nasib|1||2|
同化|どうか|Asimilasi|1||1|
千切れる|ちぎれる|Putus terkoyak|1||3|
住まい|すまい|Rumah, tempat tinggal|1||2|
一掃|いっそう|Mengganyang, menyapu|1||1|
代行|だいこう|Mewakili, menjalankan tugas orang lain|1||1|
心遣い|こころづかい|Perhatian, kepedulian|1||2|
機密|きみつ|Rahasia, informasi rahasia|1||2|
ずうずうしい|ずうずうしい|Tidak tahu malu|1||10|
発端|ほったん|Permulaan, awal|1||2|
日焼け|ひやけ|Luka bakar, jemur|1||1|
交易|こうえき|Perdagangan|1||1|
農民|のうみん|Petani|3||2|
際限|さいげん|Batas, akhir|1||2|
整然|せいぜん|Rapi, teratur|1||5|
書庫|しょこ|Perpustakaan, bibliotek|1||2|
破損|はそん|Kerugian, kecelakaan|1||1|
タッチ|たっち|Penyentuhan|1||1|
希少|きしょう|Pelik, jarang|1||2|
やつれる|やつれる|Menjadi kurus dan lesu|1||3|
奮闘|ふんとう|Perjuangan keras, usaha keras|1||1|
話し込む|はなしこむ|Asyik mengobrol|1||3|
忍ぶ|しのぶ|Menahan, menanggung|1||3|
停滞|ていたい|Stagnasi, kemacetan|1||1|
白紙|はくし|Kertas kosong|1||2|
近接|きんせつ|Berdekatan, berhampiran|1||1|n1e
制約|せいやく|Halangan, sempadan|1||1|n1f
細心|さいしん|Cermat, teliti|1||2|
家屋|かおく|Rumah|1||2|
すこぶる|すこぶる|Amat, sangat|1||5|
密集|みっしゅう|Kepadatan, pengelompokan rapat|1||1|
陶器|とうき|Keramik|1||2|
核心|かくしん|Inti|1||2|
複製|ふくせい|Tiruan, replika|1||1|
兆候|ちょうこう|Gejala|1||2|
狩猟|しゅりょう|Perburuan, pemburuan|1||1|
いたたまれない|いたたまれない|Tak tahan berada di situ|1||9|
物件|ぶっけん|Properti, bangunan|1||2|
在庫|ざいこ|Inventaris|1||2|
高々|たかだか|Sederhana, baru|1||5|
発掘|はっくつ|Penggalian, penemuan (bakat)|1||1|
心構え|こころがまえ|Kesiapan mental|1||2|
緊迫|きんぱく|Ketegangan|1||1|
衰弱|すいじゃく|Kelemahan, kemerosotan tubuh|1||1|
極まる|きわまる|Mencapai puncak, sampai batas|1||3|
軽率|けいそつ|Ceroboh|1||2|
私的|してき|Pribadi|1||8|
ゆがむ|ゆがむ|Menjadi bengkok|1||3|
私物|しぶつ|Barang pribadi, milik pribadi|1||2|
小規模|しょうきぼ|Berskala kecil|1||8|
流出|りゅうしゅつ|Limpahan|1||1|
丹念|たんねん|Cermat, teliti|1||8|
熱烈|ねつれつ|Asyik, berapi-api|1||8|
趣|おもむき|Kehalusan, anggun|1||2|
優美|ゆうび|Elok, bergaya|1||2|
波紋|はもん|Riak air|1||2|
どんより|どんより|Mendung, suram|1||1|
根源|こんげん|Sumber|1||2|
飛躍|ひやく|Lompat, loncatan|1||1|
貪欲|どんよく|Rakus, serakah|1||8|
安物|やすもの|Barang murah, barang murahan|1||2|
受け答え|うけこたえ|Menjawab, bersahutan|1||1|
安っぽい|やすっぽい|Murahan|1||10|
名案|めいあん|Ide bagus|1||2|
活性化|かっせいか|Pengaktifan|1||1|n1g
凡人|ぼんじん|Orang biasa, orang awam|1||2|
刈る|かる|Memotong rumput|2||3|
リセット|りせっと|Pengaturan ulang|1||1|
せがむ|せがむ|Merengek meminta, mendesak|1||3|
執筆|しっぴつ|Penulisan, kepenulisan|1||1|
基調|きちょう|Dasar|1||2|n1c
幼少|ようしょう|Masa kanak-kanak, masa anak-anak|1||8|
記号|きごう|Tanda, simbol|1||2|
後世|こうせい|Generasi mendatang, dunia kemudian|1||2|
こがね色|こがねいろ|Warna keemasan|1||2|
口癖|くちぐせ|Ungkapan kebiasaan, kata andalan|1||2|
五感|ごかん|Pancaindra|1||2|
培う|つちかう|Membina, mengusahakan|1||3|
度合い|どあい|Derajat, tingkat|1||2|
発注|はっちゅう|Pemesanan, pesanan|1||1|
坊ちゃん|ぼっちゃん|Putra, putera|1||2|
自己嫌悪|じこけんお|Rasa muak pada diri sendiri|1||2|
配信|はいしん|Distribusi, penyiaran|1||1|
優勢|ゆうせい|Unggul, dominan|1||2|
あやふや|あやふや|Kabur|1||8|
生き抜く|いきぬく|Bertahan hidup hingga akhir|1||3|
海底|かいてい|Dasar laut|1||2|
候補者|こうほしゃ|Kandidat, calon|1||2|
最良|さいりょう|Terbaik, paling ideal|1||2|
張り合う|はりあう|Bersaing, beradu|1||3|
路線|ろせん|Rute|1||2|n1a
投じる|とうじる|Melemparkan, mencurahkan|1||3|
一刻|いっこく|Sesaat, sekejap|1||2|
志願|しがん|Melamar, mendaftar secara sukarela|1||1|
挟まる|はさまる|Terjepit, terselip|1||3|
味覚|みかく|Rasa|1||2|
人事|じんじ|Sumber daya manusia|1||2|n1a
脚本|きゃくほん|Naskah film, cerita film|1||2|
煩わしい|わずらわしい|Menjengkelkan, celaka|1||10|
パフォーマンス|ぱふぉーまんす|Persembahan, pertunjukan|1||2|
センサー|せんさー|Pengindra, sensor|1||2|
無我夢中|むがむちゅう|Larut sepenuhnya|1||2|
目下|もっか|Saat ini, sekarang|1||2|n1b
架空|かくう|Khayalan, dongeng|1||2|
天敵|てんてき|Pemangsa|1||2|
浪費|ろうひ|Pemborosan|1||1|
手探り|てさぐり|Mengawai, meraba|1||2|
安らぐ|やすらぐ|Merasa tenteram, merasa lega|1||3|
年配|ねんぱい|Lanjut usia, berumur|1||2|
確固|かっこ|Benar-benar, tegas|1||5|
探検|たんけん|Eksplorasi|1||1|
急用|きゅうよう|Urusan mendesak|1||2|
芸当|げいとう|Keahlian khusus, aksi terampil|1||2|
タンク|たんく|Tangki, tabung|1||2|
ウイルス|ういるす|Virus, pathik|1||2|
スタジオ|すたじお|Bengkel, studio|1||2|
引き立てる|ひきたてる|Menonjolkan, mempercantik|1||3|
持ち直す|もちなおす|Membaik kembali, pulih|1||3|
そびえる|そびえる|Menjulang|1||3|
水平|すいへい|Mendatar, datar|1||2|
億劫|おっくう|Merepotkan, malas melakukan|1||8|
政権|せいけん|Pemerintahan, kekuasaan politik|1||2|
本意|ほんい|Maksud sebenarnya, niat sejati|1||2|n1d
思い悩む|おもいなやむ|Gundah, risau memikirkan|1||3|
仕切り|しきり|Sekatan, batasan|1||2|
重圧|じゅうあつ|Tekanan berat|1||2|
認知|にんち|Pengakuan, pengenalan|1||1|
人一倍|ひといちばい|Lebih dari orang lain, luar biasa|1||2|n1e
払拭|ふっしょく|Menghapus, menyingkirkan|1||1|
売買|ばいばい|Perdagangan, perniagaan|1||1|
生まれながら|うまれながら|Sewajarnya|1||5|
中立|ちゅうりつ|Netralitas, sikap netral|1||2|
萎縮|いしゅく|Atrofi|1||1|
譲歩|じょうほ|Konsesi, mengalah dalam perundingan|1||1|
統制|とうせい|Peraturan, pengaturan|1||1|
入念|にゅうねん|Teliti|1||2|
のどか|のどか|Tenang, aman|1||8|
平常|へいじょう|Biasa, normal|1||2|
交錯|こうさく|Persilangan, percampuran|1||1|
様相|ようそう|Sudut, segi|1||2|
厳か|おごそか|Khidmat, agung|1||8|
見ず知らず|みずしらず|Luar biasa, asing|1||2|
見立てる|みたてる|Mengibaratkan, menaksir|1||3|
無償|むしょう|Gratis, cuma-cuma|1||2|
ランキング|らんきんぐ|Peringkat|1||2|
スライド|すらいど|Salindia|1||1|
草むら|くさむら|Semak rumput, padang rumput lebat|1||2|
及ぼす|およぼす|Memberikan (pengaruh), menimbulkan, menyebabkan|3||3|
主導|しゅどう|Inisiatif, prakarsa|1||1|
思い入れ|おもいいれ|Keterikatan emosional, perasaan mendalam|1||2|
敬愛|けいあい|Hormat dan kasih sayang|1||1|
安泰|あんたい|Ketenangan, keselamatan|1||8|
冷淡|れいたん|Tenang, dingin|1||2|
愛想笑い|あいそわらい|Senyum basa-basi|1||2|
習性|しゅうせい|Sifat, perangai|1||2|
即刻|そっこく|Segera, saat itu juga|1||5|
バックアップ|ばっくあっぷ|Cadangan, pencadangan|1||1|
おぼろげ|おぼろげ|Kabur, samar-samar|1||8|
社交|しゃこう|Pergaulan, kehidupan sosial|1||2|
騒然|そうぜん|Gaduh, ribut|1||5|
変動|へんどう|Fluktuasi, perubahan|1||1|n1a
人間性|にんげんせい|Kemanusiaan, perikemanusiaan|1||2|
抽出|ちゅうしゅつ|Ekstraksi|1||1|
念願|ねんがん|Harapan yang telah lama diinginkan|1||1|
点滅|てんめつ|Berkedip, menyala-mati|1||1|
至高|しこう|Tertinggi, mahaluhur|1||2|
不慣れ|ふなれ|Belum terbiasa, kurang berpengalaman|1||8|
ひっきりなし|ひっきりなし|Tak henti-hentinya, terus-menerus|1||8|
浜辺|はまべ|Pantai, tepi pantai|1||2|
水槽|すいそう|Akuarium|1||2|
凝縮|ぎょうしゅく|Kondensasi|1||1|
ざっくり|ざっくり|Secara garis besar, kira-kira|1||1|
ボーナス|ぼーなす|Imbalan, bonus|1||2|
幕府|ばくふ|Keshogunan, bakufu|1||2|
自尊心|じそんしん|Angkuh, keangkuhan|1||2|
盗み|ぬすみ|Pencurian|1||2|
夢想|むそう|Mimpi, impian|1||1|
例える|たとえる|Membandingkan, mengumpamakan|1||3|
寛容|かんよう|Toleransi, tenggang rasa|1||1|
廃棄|はいき|Membuang, menyingkirkan|1||1|
ぬるぬる|ぬるぬる|Licin berlendir|1||5|
議題|ぎだい|Acara, agenda|1||2|
尊厳|そんげん|Martabat|1||8|
芸能人|げいのうじん|Penghibur|1||2|
僧侶|そうりょ|Rahib, biksu|1||2|
資材|しざい|Bahan, material|1||2|n1f
したたか|したたか|Benar-benar, teruk|1||8|
劣化|れっか|Penurunan mutu, kemerosotan|1||1|
命がけ|いのちがけ|Mempertaruhkan nyawa, mati-matian|1||8|
補強|ほきょう|Penguatan, pengukuhan|1||1|
根底|こんてい|Dasar, asas|1||2|
控え室|ひかえしつ|Ruang tunggu|1||2|
上の空|うわのそら|Kelalaian|1||8|
ドクター|どくたー|Doktor, Dr|1||2|
ネガティブ|ねがてぃぶ|Negatif, nafi|1||8|
余波|よは|Akibat|1||2|
一身|いっしん|Diri sendiri, seluruh tubuh|1||2|
よだれ|よだれ|Ludah, air liur|1||2|
うっとうしい|うっとうしい|Menjengkelkan, mengganggu|1||10|
管轄|かんかつ|Wewenang, yurisdiksi|1||1|
弱める|よわめる|Melemahkan, melemaskan|2||3|
推奨|すいしょう|Rekomendasi, anjuran|1||1|
既存|きそん|Yang sudah ada, eksisting|1||1|
満載|まんさい|Muatan penuh|1||1|
浅はか|あさはか|Berpikiran dangkal|1||8|
呼び起こす|よびおこす|Membangkitkan, mengingatkan kembali|1||3|
濃度|のうど|Kepekatan|1||2|
一途|いちず|Gigih, sungguh-sungguh|1||2|
顧客|こきゃく|Pelanggan|1||2|
絶滅|ぜつめつ|Kepunahan|3||1|
顕著|けんちょ|Penting, nyata|1||8|
書籍|しょせき|Buku, kitab|1||2|
返済|へんさい|Pelunasan utang, pembayaran kembali|1||1|
石段|いしだん|Tangga batu|1||2|
真偽|しんぎ|Benar atau salah, keaslian|1||2|
上書き|うわがき|Penimpaan (data, berkas)|1||1|n1b
示唆|しさ|Isyarat, petunjuk tidak langsung|1||1|
昇格|しょうかく|Kenaikan status, promosi|1||1|
仰天|ぎょうてん|Keterkejutan besar|1||1|
最速|さいそく|Tercepat|1||2|
重心|じゅうしん|Pusat gravitasi|1||2|
連動|れんどう|Keterkaitan, bekerja bersama|1||1|
三日月|みかづき|Bulan sabit|1||2|n1b
結束|けっそく|Persatuan, kekompakan|1||1|
群れる|むれる|Berkelompok, bergerombol|1||3|
狸|たぬき|Anjing rakun Jepang|1||2|
雌|めす|Betina|1||2|
固執|こしつ|Berkeras mempertahankan pendirian|1||1|
共存|きょうそん|Koeksistensi|1||1|
首尾|しゅび|Awal dan akhir, hasil|1||2|
自制|じせい|Pengendalian diri|1||1|
合唱|がっしょう|Paduan suara, koor|1||1|
行き渡る|ゆきわたる|Tersebar merata, menjangkau seluruh bagian|1||3|
録画|ろくが|Rekaman video|1||1|
備え|そなえ|Penyusunan, persediaan|1||2|
自滅|じめつ|Menghancurkan diri sendiri|1||1|
いとも|いとも|Benar, sungguh|1||5|
並行|へいこう|Berjalan bersamaan, paralel|1||1|
断念|だんねん|Mengurungkan niat, menyerah|1||1|n1d
私立|しりつ|Swasta|1||2|
ほどよい|ほどよい|Pas, secukupnya|1||10|
縛り付ける|しばりつける|Mengikat, menghubungkan|1||3|
荒っぽい|あらっぽい|Kasar, keras|1||10|
気概|きがい|Bersemangat, keberanian|1||2|
一貫|いっかん|Konsisten, konsistensi|1||1|
血縁|けつえん|Kerabat, kekerabatan|1||2|
特集|とくしゅう|Liputan khusus|1||1|
猛|もう|Hebat, sangat|1||9|
モチーフ|もちーふ|Motif, tema|1||2|
無駄遣い|むだづかい|Pemborosan, pemakaian sia-sia|1||1|
大多数|だいたすう|Sebagian besar, mayoritas|1||2|
おびただしい|おびただしい|Sangat banyak|1||10|
脱落|だつらく|Gugur, tertinggal|1||1|
合致|がっち|Kesesuaian, kesamaan|1||1|
取り立てる|とりたてる|Menagih, menonjolkan|1||3|
仲裁|ちゅうさい|Arbitrase|1||1|
基盤|きばん|Asas, infrastruktur|1||2|n1a
芳しい|かんばしい|Baik, menggembirakan|1||10|
備品|びひん|Alat, peralatan|1||2|
お手上げ|おてあげ|Angkat tangan, kehabisan akal|1||2|
隕石|いんせき|Meteorit|1||2|
断片|だんぺん|Fragmen|1||2|
譲渡|じょうと|Pemindahan, penyerahan|1||1|
打開|だかい|Terobosan, jalan keluar|1||1|
末期|まっき|Tahap akhir|1||2|
安否|あんぴ|Keselamatan, kabar keadaan|1||2|
残虐|ざんぎゃく|Kejam, sadis|1||8|
最短|さいたん|Terpendek, tersingkat|1||2|
潤う|うるおう|Menjadi lembap, basah|1||3|
スケール|すけーる|Skala, ukuran|1||2|
みっちり|みっちり|Habis-habisan, dengan tekun|1||5|
ゼリー|ぜりー|Jeli|1||2|
フレーム|ふれーむ|Bingkai, rangka|1||2|
思いもよらない|おもいもよらない|Di luar perkiraan|1||9|
押しやる|おしやる|Mendorong ke samping, menyingkirkan|1||3|
模倣|もほう|Peniruan, taklid|1||1|
理念|りねん|Prinsip dasar, filosofi|1||2|n1d
人並み|ひとなみ|Biasa, umum|1||2|
熱量|ねつりょう|Kalor, jumlah panas|1||2|
異例|いれい|Luar biasa, istimewa|1||2|
飼育|しいく|Pemeliharaan hewan|1||1|
見くびる|みくびる|Meremehkan|1||3|
挫折|ざせつ|Kegagalan, kemunduran|1||1|
個人情報|こじんじょうほう|Informasi pribadi, data pribadi|1||2|n1g
傾斜|けいしゃ|Kemiringan|1||1|
増殖|ぞうしょく|Perkembangbiakan, bertambah banyak|1||1|
シェフ|しぇふ|Koki|1||2|
祖先|そせん|Keturunan, leluhur|1||2|
連載|れんさい|Terbit berseri, cerita bersambung|1||1|
一目惚れ|ひとめぼれ|Cinta pada pandangan pertama|1||1|
店先|みせさき|Depan toko|1||2|
例年|れいねん|Setiap tahun, tiap tahun|1||2|
収拾|しゅうしゅう|Menertibkan, mengatasi kekacauan|1||1|
投影|とうえい|Pancaran, penayangan|1||1|
恥じらう|はじらう|Tersipu malu, malu-malu|1||3|
甚だしい|はなはだしい|Sangat parah, berlebihan|1||10|
汗だく|あせだく|Bersimbah keringat|1||8|
無害|むがい|Tidak berbahaya|1||8|
点在|てんざい|Tersebar, berserakan|1||1|
余力|よりょく|Tenaga cadangan, sisa tenaga|1||2|n1f
寸法|すんぽう|Ukuran|1||2|
歳月|さいげつ|Perjalanan waktu, tahun-tahun|1||2|
施錠|せじょう|Penguncian|1||1|
レーダー|れーだー|Radar|1||2|
レバー|ればー|Tuas, tuas kendali|1||2|
部族|ぶぞく|Suku, suku bangsa|1||2|
酸味|さんみ|Rasa asam, keasaman|1||2|
躍起|やっき|Bersemangat, mati-matian|1||8|
せわしない|せわしない|Sibuk, ribut|1||10|
片側|かたがわ|Satu sisi|1||2|
はばかる|はばかる|Segan, sungkan|1||3|
復旧|ふっきゅう|Pemulihan, perbaikan|1||1|
駆除|くじょ|Pembasmian (hama)|1||1|
真冬|まふゆ|Puncak musim dingin, tengah musim dingin|1||2|
ぞんざい|ぞんざい|Kasar|1||8|
〜がらみ|がらみ|Berkaitan dengan|1||12|
重宝|ちょうほう|Berguna, berfaedah|1||1|
兆し|きざし|Tanda, petunjuk|1||2|
誤差|ごさ|Galat, kesalahan pengukuran|1||2|
置き換える|おきかえる|Mengganti, menyubstitusi|1||3|
復元|ふくげん|Memperbaiki, memulihkan|1||1|
日和|ひより|Cuaca|1||2|
雛|ひな|Anak burung|1||2|
上限|じょうげん|Maksimum|1||2|n1b
揺れ動く|ゆれうごく|Bergoyang, berguncang|1||3|
過言|かごん|Berlebihan, hiperbol|1||2|
意気込み|いきごみ|Tekad penuh semangat|1||2|
色づく|いろづく|Berubah warna, menguning atau memerah|1||3|
工程|こうてい|Proses|1||2|
精巧|せいこう|Halus, cantik|1||2|
誇示|こじ|Memamerkan, membanggakan|1||1|
キープ|きーぷ|Menjaga, mempertahankan|1||1|
昇進|しょうしん|Kenaikan pangkat, promosi|1||1|
劣勢|れっせい|Posisi lemah, keadaan tidak menguntungkan|1||2|
人脈|じんみゃく|Koneksi, jaringan relasi|1||2|
闇雲|やみくも|Membabi buta, asal-asalan|1||8|
突出|とっしゅつ|Tersembul, bengkak|1||1|
有り難い|ありがたい|Patut disyukuri|1||10|
スポット|すぽっと|Tempat, bintik|1||2|
タフ|たふ|Kuat, berat|1||8|
情緒|じょうちょ|Emosi, perasaan|1||2|
逸脱|いつだつ|Penyimpangan, penyelewengan|1||1|
鑑みる|かんがみる|Mempertimbangkan, berkaca pada|1||3|
夜景|やけい|Pemandangan malam|1||2|
出自|しゅつじ|Keturunan, turunan|1||2|
植え付ける|うえつける|Menanam, menanamkan gagasan|1||3|
考案|こうあん|Penciptaan, rekaan|1||1|
第一印象|だいいちいんしょう|Kesan pertama|1||2|
商談|しょうだん|Perundingan bisnis, negosiasi dagang|1||1|
遺憾|いかん|Teruk, menyedihkan|1||2|
ストック|すとっく|Persediaan, stok|1||2|
イコール|いこーる|Sama dengan|1||2|
剥がれる|はがれる|Terkelupas, terlepas|1||3|
推進|すいしん|Menyokong, mendorong|1||1|
熟知|じゅくち|Pengetahuan mendalam|1||1|
起伏|きふく|Naik turun permukaan, bergelombang|1||1|
出没|しゅつぼつ|Kemunculan berulang|1||1|
生半可|なまはんか|Setengah-setengah, dangkal|1||8|
要約|ようやく|Ikhtisar, rekapitulasi|1||1|n1f
ギャラリー|ぎゃらりー|Galeri|1||2|
カラフル|からふる|Semarak, berwarna-warni|1||8|
繁盛|はんじょう|Kemakmuran, usaha yang laris|1||1|
親近感|しんきんかん|Rasa akrab, rasa dekat|1||2|
構想|こうそう|Rencana, gagasan|1||1|
完結|かんけつ|Keputusan, kesimpulan|1||1|
終盤|しゅうばん|Kematian, akhir|1||2|
無名|むめい|Tidak terkenal, tak dikenal|1||2|
打診|だしん|Menjajaki pendapat, menanyakan secara tidak langsung|1||1|
マッチ|まっち|Korek api|1||2|
不信感|ふしんかん|Rasa tidak percaya, kecurigaan|1||2|
発症|はっしょう|Timbulnya penyakit, munculnya gejala|1||1|
標準|ひょうじゅん|Standar|1||2|
ランダム|らんだむ|Acak|1||8|
ゴリラ|ごりら|Gorila|1||2|
差異|さい|Perbedaan|1||2|
罪深い|つみぶかい|Berdosa|1||10|
忘却|ぼうきゃく|Melupakan, lupa|1||1|
くず|くず|Sampah, orang bejat|1||2|
在籍|ざいせき|Terdaftar (sekolah, organisasi), keanggotaan|1||1|
探し回る|さがしまわる|Mencari, mencari-cari|1||3|
雑踏|ざっとう|Keramaian, kerumunan|1||1|
健やか|すこやか|Sehat, segar bugar|1||8|
実況|じっきょう|Siaran langsung, komentar langsung|1||2|
銅|どう|Tembaga|1||2|
負けず嫌い|まけずぎらい|Tidak mau kalah, kompetitif|1||8|
捕らわれる|とらわれる|Terbelenggu, tertawan|1||3|
手立て|てだて|Cara mengatasi masalah|1||2|
崇高|すうこう|Luhur, mulia|1||8|
渇望|かつぼう|Keinginan, idaman|1||1|
住処|すみか|Rumah, tempat tinggal|1||2|
斬新|ざんしん|Baru, segar|1||8|
名人|めいじん|Ahli, pakar|2||2|
パズル|ぱずる|Teka-teki|1||2|
リハビリ|りはびり|Pemulihan, rehabilitasi|1||2|
幾多|いくた|Banyak, berbagai|1||2|
拮抗|きっこう|Persaingan seimbang, kekuatan yang sepadan|1||1|
驚嘆|きょうたん|Kekaguman, ketakjuban|1||1|
うつろ|うつろ|Kosong, tatapan hampa|1||8|
くまなく|くまなく|Semasa, merentangi|1||5|
加入|かにゅう|Ikut serta, masuk|1||1|
繊維|せんい|Serat|1||2|
不確か|ふたしか|Tidak pasti, meragukan|1||8|
圏|けん|Kawasan, lingkup|1||9|
琴|こと|Koto (kecapi Jepang berdawai 13)|2||2|
グレー|ぐれー|Kelabu, abu-abu|1||2|
ゆとり|ゆとり|Kelonggaran, keleluasaan|1||2|
番人|ばんにん|Penjaga, pengawas|1||2|
自主的|じしゅてき|Atas kemauan sendiri, mandiri|1||8|n1d
悲願|ひがん|Cita-cita lama, harapan terdalam|1||2|
下宿|げしゅく|Indekos, pondokan|1||1|
一軒家|いっけんや|Rumah terpisah, rumah tunggal|1||2|
化学|かがく|Kimia|3||2|
尊大|そんだい|Angkuh, sombong|1||8|
戒める|いましめる|Menegur, memperingatkan|1||3|
趣旨|しゅし|Maksud pokok|1||2|
繁殖|はんしょく|Pembiakan|1||1|
見違える|みちがえる|Salah mengenali, tidak mengenali|1||3|
はらはら|はらはら|Cemas menyaksikan sesuatu|1||1|
スパイス|すぱいす|Bumbu|1||2|
ずばり|ずばり|Terus terang dan tepat|1||5|
清い|きよい|Bersih|1||10|
遺物|いぶつ|Artefak|1||2|
推論|すいろん|Inferensi, penalaran|1||1|
自前|じまえ|Biaya sendiri, dengan biaya sendiri|1||2|
大口|おおぐち|Jumlah besar, partai besar|1||2|
懐かしむ|なつかしむ|Merindukan, bernostalgia|1||3|
ぴんと|ぴんと|Seketika tersadar|1||5|
童話|どうわ|Dongeng|1||2|
嗜好|しこう|Kegemaran, kecenderungan|1||1|
スタンス|すたんす|Sikap|1||2|
クレーム|くれーむ|Keluhan, pengaduan|1||2|
うやむや|うやむや|Kabur|1||8|
様式|ようしき|Gaya, model|1||2|
熱する|ねっする|Memanaskan|1||14|
一任|いちにん|Menyerahkan sepenuhnya|1||1|
東西|とうざい|Timur dan barat|1||2|
甚大|じんだい|Sangat besar, parah (kerusakan)|1||8|
不測|ふそく|Tak terduga|1||2|
うねり|うねり|Gelombang, ombak|1||2|
折り合い|おりあい|Kesepakatan melalui kompromi|1||2|
教科|きょうか|Mata pelajaran|1||2|
塗り替える|ぬりかえる|Mengecat ulang|1||3|
海中|かいちゅう|Di dalam laut|1||2|
惑う|まどう|Tersesat, kehilangan arah|1||3|
後味|あとあじ|Rasa yang tertinggal|1||2|
原型|げんけい|Prototipe, purwarupa|1||2|
ありきたり|ありきたり|Biasa, umum|1||2|
水平線|すいへいせん|Kaki langit, cakrawala|1||2|
小麦|こむぎ|Gandum|3||2|
類い|たぐい|Jenis, golongan|1||2|
最先端|さいせんたん|Barisan depan|1||2|
枯渇|こかつ|Kekeringan, kehabisan|1||1|
昇華|しょうか|Sublimasi|1||1|
赤字|あかじ|Defisit|1||2|
偽造|ぎぞう|Pemalsuan|1||1|
知名度|ちめいど|Tingkat ketenaran, popularitas|1||2|
趣向|しゅこう|Rancangan, ide|1||2|
見栄え|みばえ|Penampilan menarik|1||2|
内外|ないがい|Dalam dan luar|1||2|
鮮烈|せんれつ|Mencolok, hidup|1||2|
同伴|どうはん|Pengiring|1||1|
脈絡|みゃくらく|Kaitan logis, koherensi|1||2|
すべすべ|すべすべ|Halus, lembut|1||5|
〜丼|どん|Hidangan nasi dengan lauk dalam mangkuk|1||12|
異動|いどう|Mutasi, pemindahan personel|2||1|
一覧|いちらん|Daftar|1||1|
解雇|かいこ|Pemecatan|1||1|
これ見よがし|これみよがし|Sengaja memamerkan|1||8|
駆けつける|かけつける|Bergegas datang, lari ke tempat|1||3|
図書|としょ|Buku, koleksi buku|2||2|
体系|たいけい|Sistem|1||2|
的外れ|まとはずれ|Meleset, tidak relevan|1||8|
関西|かんさい|Kansai (wilayah Kyoto, Osaka, Kobe)|1||2|
ほぐす|ほぐす|Mengurai, melemaskan|1||3|
缶詰|かんづめ|Makanan kaleng|1||2|
志す|こころざす|Hendak, bermaksud|1||3|
先んじる|さきんじる|Mengawali, mendahului|1||3|
条約|じょうやく|Traktat, perjanjian|1||2|
ひしひし|ひしひし|Terasa sekali, dengan tajam|1||5|
キーワード|きーわーど|Kata kunci|1||2|
論じる|ろんじる|Berbicara, membahas|2||3|
水たまり|みずたまり|Genangan air|1||2|
江戸時代|えどじだい|Zaman Edo|1||2|
言い伝え|いいつたえ|Dongeng, legenda|1||2|
表立つ|おもてだつ|Menjadi terbuka, muncul ke permukaan|1||3|
巷|ちまた|Masyarakat umum, jalanan|1||2|
黒ずむ|くろずむ|Menjadi kehitaman|1||3|
同義|どうぎ|Arti yang sama, sinonim|1||2|
パンク|ぱんく|Ban bocor, ban kempes|1||1|
洗い物|あらいもの|Cucian, peralatan makan yang perlu dicuci|1||2|
営み|いとなみ|Tindakan, kelakuan|1||2|
思いとどまる|おもいとどまる|Mengurungkan niat, membatalkan|1||3|
スポンサー|すぽんさー|Sponsor|1||2|
ずっしり|ずっしり|Berat, terasa berat|1||5|
ジェスチャー|じぇすちゃー|Gerakan, isyarat|1||2|
どん底|どんぞこ|Titik terendah, keadaan terpuruk|1||2|
分け与える|わけあたえる|Membagikan sebagian milik sendiri|1||3|
痛手|いたで|Pukulan berat, kerugian besar|1||2|
張り出す|はりだす|Tersembul, menonjol|1||3|
切らす|きらす|Kehabisan, kekurangan stok|1||3|
かっと|かっと|Tiba-tiba naik darah|1||5|
モチベーション|もちべーしょん|Motivasi|1||2|
ひだ|ひだ|Lipatan, kerut|1||2|
偉業|いぎょう|Prestasi besar, karya agung|1||2|
研究員|けんきゅういん|Peneliti|1||2|
風俗|ふうぞく|Adat istiadat, kebiasaan masyarakat|1||2|
勤勉|きんべん|Ketekunan|1||2|
堅実|けんじつ|Cermat, hati-hati|1||2|
決め手|きめて|Penting, mata|1||2|
寺院|じいん|Kuil Buddha|1||2|
購買|こうばい|Pembelian|1||1|
無闇|むやみ|Sembarangan|1||8|
難解|なんかい|Sulit dipahami, rumit|1||2|
筋書き|すじがき|Plot, alur cerita|1||2|
電柱|でんちゅう|Tiang utilitas, tiang listrik|1||2|
押し通す|おしとおす|Berkeras sampai akhir, memaksakan kehendak|1||3|
排出|はいしゅつ|Mengeluarkan, melepaskan|1||1|
面談|めんだん|Wawancara|1||1|
必至|ひっし|Pasti, semestinya|1||8|
亡者|もうじゃ|Arwah orang mati, orang yang terobsesi|1||2|
希薄|きはく|Tipis, lemah, renggang|1||2|
恐竜|きょうりゅう|Dinosaurus|1||2|
感銘|かんめい|Kesan mendalam, rasa terharu|1||2|
不注意|ふちゅうい|Kelalaian, pengabaian|1||2|
改装|かいそう|Renovasi|1||1|
シンボル|しんぼる|Tanda, lambang|1||2|
とかく|とかく|Cenderung, mudah (berbuat)|1||5|
精通|せいつう|Kemahiran, keahlian|1||1|
善悪|ぜんあく|Baik dan buruk|1||2|
糸口|いとぐち|Petunjuk, wejang|1||2|
下町|したまち|Kawasan kota rakyat, kota bawah (Tokyo timur)|1||2|
語り継ぐ|かたりつぐ|Menuturkan turun-temurun, mewariskan cerita|1||3|
蟹|かに|Kepiting|1||2|
仕入れ|しいれ|Pembelian barang dagangan, pengadaan stok|1||2|
てきぱき|てきぱき|Cekatan, sigap|1||1|
キャリア|きゃりあ|Karier|1||2|
割り振る|わりふる|Memberikan, menugaskan|1||3|
憎らしい|にくらしい|Menjengkelkan, membuat kesal|1||10|
一苦労|ひとくろう|Kesulitan, jerih payah|1||1|
目先|めさき|Di depan mata|1||2|
血肉|けつにく|Darah dan daging|1||2|
仲間入り|なかまいり|Bergabung dengan kelompok|1||1|
由緒|ゆいしょ|Sejarah, histori|1||2|
雀|すずめ|Burung gereja|1||2|
学費|がくひ|Uang kuliah|1||2|
先入観|せんにゅうかん|Prasangka awal|1||2|
駆り立てる|かりたてる|Memaksa, mendorong|1||3|
いじける|いじける|Berkecil hati, menarik diri|1||3|
滞る|とどこおる|Tertunda, macet|1||3|
掬う|すくう|Mencedok|1||3|
質感|しつかん|Tekstur, kesan bahan|1||2|
貸し出す|かしだす|Pinjaman, meminjamkan|1||3|
出費|しゅっぴ|Biaya, belanja|1||1|
行政|ぎょうせい|Administrasi publik|1||2|n1a
享受|きょうじゅ|Menikmati manfaat|1||1|
有数|ゆうすう|Terkemuka, terkenal|1||2|
抜き出す|ぬきだす|Mengambil sebagian, mengekstrak|1||3|
圏内|けんない|Dalam jangkauan, dalam wilayah|1||2|
造形|ぞうけい|Seni rupa, pembentukan karya seni|1||1|
実証|じっしょう|Kepastian, cek|1||1|
星座|せいざ|Konstelasi, rasi bintang|1||2|
緻密|ちみつ|Terperinci|1||8|
書面|しょめん|Dokumen tertulis, tulisan|1||2|n1b
揺るぎない|ゆるぎない|Kokoh, teguh|1||10|
逆手|さかて|Pegangan terbalik|1||2|
逃避|とうひ|Pelarian, pelepasan|1||1|
白色|はくしょく|Putih|1||2|
則る|のっとる|Mengikuti pedoman, berlandaskan|1||3|
メンテナンス|めんてなんす|Perawatan, pemeliharaan|1||2|
買って出る|かってでる|Menawarkan diri|1||9|
割り当てる|わりあてる|Membagi, mengalokasikan|1||3|
盲目|もうもく|Buta, kebutaan|1||2|
不利益|ふりえき|Kerugian, ketidakuntungan|1||8|
こじれる|こじれる|Menjadi rumit|1||3|
満腹|まんぷく|Kenyang|1||1|
貧困|ひんこん|Kemiskinan|1||2|
朗読|ろうどく|Membaca lantang dengan penghayatan|1||1|
業績|ぎょうせき|Prestasi, kinerja|1||2|
成熟|せいじゅく|Matang, kedewasaan|1||1|
はらむ|はらむ|Mengandung, menyimpan potensi|1||3|
まくる|まくる|Melakukan terus-menerus, habis-habisan|1||3|
手頃|てごろ|Terjangkau, sesuai|1||8|
心意気|こころいき|Semangat, tekad|1||2|
懐疑|かいぎ|Waswas, ragu|1||1|
汚名|おめい|Kehinaan, kekejian|1||2|
学業|がくぎょう|Studi, pelajaran sekolah|1||2|
満開|まんかい|Mekar penuh|1||1|
果敢|かかん|Berani, garang|1||8|
忍びない|しのびない|Tidak tega|1||9|
決別|けつべつ|Berpisah, memutus hubungan|1||1|
奇抜|きばつ|Unik, tidak lazim|1||8|
見合い|みあい|Perjodohan, pertemuan calon pasangan|1||1|
赴任|ふにん|Penempatan tugas baru|1||1|
やむを得ない|やむをえない|Tidak bisa dihindari, tidak ada pilihan lain|1||9|
不備|ふび|Kekurangan, cacat|1||2|
時速|じそく|Kecepatan per jam|1||2|
ダブル|だぶる|Ganda, dobel|1||2|
用具|ようぐ|Cara, alat|1||2|
目まぐるしい|めまぐるしい|Berubah sangat cepat|1||10|
細やか|こまやか|Teliti, penuh perhatian|1||8|
悪臭|あくしゅう|Bau busuk|1||2|
垣根|かきね|Pagar|1||2|
一人ぼっち|ひとりぼっち|Keseorangan, kesunyian|1||2|n1e
古めかしい|ふるめかしい|Kolot, lapuk|1||10|
特典|とくてん|Keistimewaan|1||2|
撤去|てっきょ|Pemindahan, pembuangan|1||1|
ノルマ|のるま|Target wajib, kuota|1||2|
パッケージ|ぱっけーじ|Pak, bingkisan|1||1|
退路|たいろ|Jalan mundur, jalan keluar|1||2|
弁償|べんしょう|Ganjaran, imbalan|1||1|
訪れ|おとずれ|Lawatan, kunjungan|1||2|
効能|こうのう|Kemanjuran, kemujaraban|1||2|
朗報|ろうほう|Kabar baik|1||2|
脱|だつ|De-, bebas dari|1||9|
死守|ししゅ|Mempertahankan sampai mati|1||1|
近況|きんきょう|Keadaan terkini, kabar terbaru|1||2|
返上|へんじょう|Mengembalikan, melepaskan hak atau gelar|1||1|
含み笑い|ふくみわらい|Tertawa kecil|1||2|
除去|じょきょ|Penghapusan|1||1|
金具|かなぐ|Perangkat logam, kancing logam|1||2|
羽毛|うもう|Bulu, bulu kapas|1||2|
図面|ずめん|Gambar rancangan, denah|1||2|
踏み切る|ふみきる|Memberanikan diri memutuskan, mengambil langkah|1||3|
定時|ていじ|Waktu tetap, jadwal yang ditentukan|1||2|n1b
資本|しほん|Modal, kapital|1||2|n1b
適正|てきせい|Tepat, sesuai|1||8|
実技|じつぎ|Keterampilan praktik, ujian praktik|1||2|n1c
彩り|いろどり|Warna, pewarnaan|1||2|
相槌|あいづち|Tanggapan singkat pendengar|1||2|
オークション|おーくしょん|Lelang|1||2|
ケア|けあ|Perawatan, kepedulian|1||1|
財政|ざいせい|Keuangan|1||2|n1a
農村|のうそん|Pedesaan|1||2|
要件|ようけん|Wajib, syarat|1||2|
狭まる|せばまる|Menyempit, mengecil|1||3|
抑揚|よくよう|Intonasi|1||2|
地盤|じばん|Dasar, asas|1||2|n1a
がたがた|がたがた|Berguncang dan berderak|1||1|
手薄|てうす|Kekurangan tenaga, kurang dijaga|1||2|
最高潮|さいこうちょう|Puncak, klimaks|1||2|
謳歌|おうか|Menikmati, merayakan|1||1|
霜|しも|Rime|2||2|
スキャンダル|すきゃんだる|Skandal|1||2|
キャップ|きゃっぷ|Tutup, penutup|1||2|
居住|きょじゅう|Tempat tinggal, permukiman|1||1|
とっさ|とっさ|Seketika, mendadak|1||2|
難航|なんこう|Berjalan sulit, menghadapi hambatan|1||1|
体面|たいめん|Kemuliaan, kehormatan|1||2|
平行|へいこう|Paralel, sejajar|1||1|
引き付ける|ひきつける|Menarik perhatian|1||3|
総じて|そうじて|Umum, ramai|1||5|
〜ぐるみ|ぐるみ|Melibatkan keseluruhan|1||12|
ランニング|らんにんぐ|Lari, berlari|1||2|
繭|まゆ|Kepompong|1||2|
逆戻り|ぎゃくもどり|Kemerosotan, kemunduran|1||1|
混合|こんごう|Campuran|1||1|n1e
賄う|まかなう|Menanggung biaya|1||3|
免除|めんじょ|Pembebasan, pelepasan|1||1|
旺盛|おうせい|Penuh semangat, giat, besar (nafsu, rasa ingin tahu)|1||8|
理性的|りせいてき|Rasional|1||8|n1d
砂利|じゃり|Kerikil|1||2|
推移|すいい|Perubahan dari waktu ke waktu|1||1|
直進|ちょくしん|Jalan lurus|1||1|
力仕事|ちからしごと|Pekerjaan fisik berat|1||2|n1f
フラッシュ|ふらっしゅ|Sinar, pancaran|1||2|
弊害|へいがい|Dampak buruk, efek samping|1||2|
勝ち負け|かちまけ|Menang kalah|1||2|
白熱|はくねつ|Memanas, sengit|1||1|
孤高|ここう|Menyendiri, berdiri sendiri dengan bangga|1||2|
高名|こうめい|Terkenal, terkemuka|1||2|
展望|てんぼう|Prospek, pemandangan luas|1||1|
美徳|びとく|Kebajikan|1||2|
いたわる|いたわる|Merawat, memperlakukan dengan lembut|1||3|
未完成|みかんせい|Belum selesai, belum rampung|1||8|
紛失|ふんしつ|Menghilangkan, kehilangan|1||1|
歯ぎしり|はぎしり|Menggertakkan gigi, kertak gigi|1||1|
流暢|りゅうちょう|Fasih, lancar|1||8|
放射|ほうしゃ|Radiasi|1||1|
肥料|ひりょう|Pupuk|1||2|
起源|きげん|Asal-usul|2||2|
咲き誇る|さきほこる|Mekar penuh, bermekaran megah|1||3|
方策|ほうさく|Jalan, tindakan|1||2|n1a
文言|もんごん|Kata-kata, redaksi|1||2|
拭き取る|ふきとる|Menyapu, menghapus|1||3|
売却|ばいきゃく|Penjualan, pelepasan aset|1||1|
しつけ|しつけ|Latihan, pendidikan|1||2|
持ち前|もちまえ|Bawaan, alami|1||2|
土砂|どしゃ|Tanah dan pasir, sedimen|1||2|
町並み|まちなみ|Deretan bangunan, pemandangan kota|1||2|n1g
紛争|ふんそう|Perselisihan, persengketaan|1||1|
七色|なないろ|Tujuh warna, warna pelangi|1||2|
付き物|つきもの|Hal yang selalu menyertai|1||2|
スリル|すりる|Perasaan, menggigil|1||2|
レコード|れこーど|Rekor|1||2|
武家|ぶけ|Samurai|1||2|
会食|かいしょく|Makan bersama, jamuan makan|1||1|
週刊誌|しゅうかんし|Majalah mingguan|1||2|
代役|だいやく|Pengganti, ganti|1||2|
配分|はいぶん|Pembagian, alokasi|1||1|
更生|こうせい|Pemulihan|1||1|
忍耐|にんたい|Kesabaran|1||1|
雄大|ゆうだい|Megah, agung|1||8|
慣らす|ならす|Membiasakan, melatih|2||3|
一概に|いちがいに|Secara umum, pukul rata|1||5|
運行|うんこう|Pengoperasian (bus, kereta), perjalanan|1||1|
店頭|てんとう|Depan toko, etalase|1||2|
堅牢|けんろう|Kokoh dan kuat|1||8|
洋館|ようかん|Rumah bergaya Barat|1||2|
匿名|とくめい|Anonim, anonimitas|1||2|
四角|しかく|Empat persegi, persegi|3||2|
声優|せいゆう|Pengisi suara, aktor suara|1||2|
立ち入り|たちいり|Memasuki suatu tempat|1||2|
馳せる|はせる|Berlari, memacu|1||3|
誓約|せいやく|Sumpah|1||1|
才覚|さいかく|Akal, daya|1||1|
物品|ぶっぴん|Barang, barang-barang|1||2|
度重なる|たびかさなる|Berulang kali, terjadi terus-menerus|1||3|
賞品|しょうひん|Ganjaran, hadiah|3||2|
綿密|めんみつ|Teliti|1||2|
微細|びさい|Halus, seni|1||8|
がらり|がらり|Berubah drastis|1||5|
望遠鏡|ぼうえんきょう|Teleskop, teropong|1||2|
新調|しんちょう|Membuat baru (pakaian), membeli baru|1||1|
奔放|ほんぽう|Bebas, tak terkekang|1||2|
噴火|ふんか|Erupsi|1||1|
おぼしい|おぼしい|Diduga, tampaknya|1||10|
清浄|せいじょう|Suci, bersih|1||2|
適合|てきごう|Kecocokan, kesesuaian|1||1|
容認|ようにん|Menerima, menoleransi|1||1|
搭乗|とうじょう|Naik (pesawat atau kapal), boarding|1||1|
似通う|にかよう|Sangat mirip, serupa|1||3|
融資|ゆうし|Pinjaman|1||1|
掛け合う|かけあう|Berunding, berbincang|1||3|
現存|げんそん|Yang masih ada, masih hidup|1||1|
敬遠|けいえん|Menghindari, menjauhi|1||1|
ユーザー|ゆーざー|Pengguna|1||2|
粗い|あらい|Kasar|1||10|
変革|へんかく|Reformasi, perubahan mendasar|1||1|
まんじゅう|まんじゅう|Kue manju|1||2|
踏み越える|ふみこえる|Melangkahi, melampaui batas|1||3|
挙がる|あがる|Disebutkan, dikemukakan|1||3|
ごつごつ|ごつごつ|Berbonggol, kasar|1||5|
切れ目|きれめ|Celah, renggang|1||2|
実情|じつじょう|Keadaan sebenarnya, kenyataan|1||2|
寡黙|かもく|Berat mulut|1||8|
大人げない|おとなげない|Kekanak-kanakan|1||10|
気まま|きまま|Sesuka hati, bebas|1||2|
発足|ほっそく|Perubahan, pembentukan|1||1|
悲哀|ひあい|Kesedihan|1||2|
軽装|けいそう|Pakaian ringan|1||1|
口数|くちかず|Banyaknya kata yang diucapkan|1||2|
石垣|いしがき|Tembok batu|1||2|
デマ|でま|Kabar bohong, hoaks|1||2|
生理|せいり|Menstruasi, haid|2||2|
逸材|いつざい|Orang berbakat luar biasa|1||2|
追従|ついじゅう|Mengikuti, mengekor|1||1|
難関|なんかん|Rintangan, hambatan berat|1||2|
くじける|くじける|Patah semangat, putus asa|1||3|
媒介|ばいかい|Perantara, mediasi|1||1|
無人島|むじんとう|Pulau tak berpenghuni|1||2|
思索|しさく|Perenungan, pemikiran mendalam|1||1|
凝らす|こらす|Memusatkan, mencurahkan (perhatian, daya upaya)|1||3|
澄ます|すます|Bersikap tenang, pura-pura tak acuh|1||3|
給食|きゅうしょく|Makan siang sekolah|1||1|
繕う|つくろう|Menambal, memperbaiki|1||3|
優劣|ゆうれつ|Keunggulan dan kekalahan, mutu relatif|1||2|
不信|ふしん|Ketidakpercayaan|1||8|
失脚|しっきゃく|Kejatuhan dari jabatan, tumbang|1||1|
ドライバー|どらいばー|Sopir|1||2|
狭める|せばめる|Mempersempit|1||3|
庁|ちょう|Badan atau kantor pemerintahan|1||2|
齢|よわい|Umur, usia|1||2|
子細|しさい|Alasan, keadaan|1||8|
ゆがめる|ゆがめる|Membengkokkan, memutarbalikkan|1||3|
少人数|しょうにんずう|Jumlah orang sedikit, kelompok kecil|1||2|n1a
外科|げか|Bedah, ilmu bedah|1||2|
主演|しゅえん|Membintangi|1||1|
着手|ちゃくしゅ|Permulaan, mulai|1||1|
ビジョン|びじょん|Bayangan, impian|1||2|
上り|のぼり|Pendakian, pemanjatan|1||2|
人権|じんけん|Hak asasi manusia|1||2|
疑似|ぎじ|Semu, pseudo|1||2|
肉食|にくしょく|Makan daging|1||1|
厳粛|げんしゅく|Khidmat, sungguh-sungguh|1||8|
種子|しゅし|Biji, benih|1||2|
推し量る|おしはかる|Menduga, memperkirakan|1||3|
画期的|かっきてき|Terobosan yang membawa perubahan besar|1||8|
当選|とうせん|Terpilih (dalam pemilu)|1||1|
見境|みさかい|Kemampuan membedakan baik dan buruk|1||2|
オアシス|おあしす|Oasis, oase|1||2|
高原|こうげん|Plato, dataran tinggi|1||2|
勝ち抜く|かちぬく|Menang berturut-turut, lolos ke babak berikutnya|1||3|
不祥事|ふしょうじ|Skandal|1||2|
類似|るいじ|Analogi|1||1|
本書|ほんしょ|Buku ini|1||2|n1b
如実|にょじつ|Apa adanya, sesuai kenyataan|1||2|
老い|おい|Orang tua, masa tua|2||2|
領分|りょうぶん|Daerah, kawasan|1||2|
皮切り|かわきり|Permulaan, awal|1||2|
転入|てんにゅう|Pindah masuk|1||1|
老若男女|ろうにゃくなんにょ|Semua orang, tua muda pria wanita|1||2|
周到|しゅうとう|Teliti|1||8|
過信|かしん|Terlalu percaya diri, terlalu mengandalkan|1||1|
取り締まる|とりしまる|Mengawasi, menertibkan|1||3|
噛み付く|かみつく|Menggigit, membentak|1||3|
卓越|たくえつ|Keunggulan, kemenangan|1||1|
年長|ねんちょう|Lebih tua, senior|1||2|
劇団|げきだん|Kelompok teater, rombongan sandiwara|1||2|
絞り込む|しぼりこむ|Mempersempit pilihan, menyaring|1||3|
ぎくしゃく|ぎくしゃく|Canggung, tidak mulus|1||5|
研ぐ|とぐ|Mengasah|1||3|
上映|じょうえい|Pemutaran film, penayangan|1||1|
醍醐味|だいごみ|Keasyikan sejati, daya tarik utama|1||2|
秘訣|ひけつ|Rahasia keberhasilan|1||2|
町人|ちょうにん|Chōnin, pedagang dan warga kota (zaman Edo)|1||2|
工具|こうぐ|Cara, alat|1||2|
ひたむき|ひたむき|Berazam, bersungguh-sungguh|1||8|
立体|りったい|Benda tiga dimensi|1||2|
化石|かせき|Fosil|1||2|
心もとない|こころもとない|Tidak meyakinkan, membuat cemas|1||10|
供える|そなえる|Mempersembahkan sesaji|1||3|
遠隔|えんかく|Jarak jauh, terpencil|1||2|n1c
長続き|ながつづき|Bertahan lama, awet|1||1|
弱音|よわね|Keluhan, rengekan|1||2|
大正|たいしょう|Zaman Taisho (1912–1926)|1||2|
田畑|たはた|Sawah dan ladang|1||2|
ナース|なーす|Perawat, suster|1||2|
歴然|れきぜん|Tampak jelas, nyata|1||5|
水蒸気|すいじょうき|Uap air|1||2|
温和|おんわ|Halus, lembut|1||2|
殊更|ことさら|Terutama, dengan sengaja|1||5|
仕上がり|しあがり|Hasil akhir, penyelesaian|1||2|
人里|ひとざと|Desa, kampung|1||2|
物おじ|ものおじ|Rasa gentar|1||1|
アシスタント|あしすたんと|Pembantu|1||2|
指針|ししん|Panduan, garis panduan|1||2|
最下位|さいかい|Peringkat terakhir, posisi terendah|1||2|
昼夜|ちゅうや|Siang dan malam|1||2|
見向き|みむき|Menoleh, memperhatikan|1||2|
集約|しゅうやく|Penghimpunan, perangkuman|1||1|
節度|せつど|Kesederhanaan|1||2|
手がける|てがける|Menangani, mengerjakan|1||3|
派生|はせい|Turunan|1||1|
先手|せんて|Inisiatif, prakarsa|1||2|
取り決め|とりきめ|Kesepakatan, ketentuan|1||2|
スケッチ|すけっち|Sketsa|1||1|
肉眼|にくがん|Mata telanjang|1||2|
粉末|ふんまつ|Tepung, serbuk|1||2|
斡旋|あっせん|Pengantaraan|1||1|
倒産|とうさん|Bangkrut, kebangkrutan|2||1|
公的|こうてき|Umum, negeri|1||8|
空き|あき|Kekosongan, lowongan|2||2|
性急|せいきゅう|Terburu-buru, tergesa-gesa|1||2|
聴衆|ちょうしゅう|Penonton|1||2|
最高峰|さいこうほう|Puncak tertinggi, gunung tertinggi|1||2|
晴れ渡る|はれわたる|Cerah tanpa awan|1||3|
快諾|かいだく|Persetujuan dengan senang hati|1||1|
立案|りつあん|Rancangan, perancangan|1||1|
跡地|あとち|Bekas lahan, lokasi bekas|1||2|
慣習|かんしゅう|Kebiasaan, kelaziman|1||2|
原動力|げんどうりょく|Daya penggerak, pendorong|1||2|
流れ星|ながれぼし|Bintang jatuh|1||2|
物知り|ものしり|Orang yang berpengetahuan luas|1||2|
部分的|ぶぶんてき|Sebagian, parsial|1||8|
強硬|きょうこう|Keras, garis keras|1||2|
予防|よぼう|Langkah pencegahan|3||1|
激減|げきげん|Penurunan drastis, anjlok|1||1|
流派|りゅうは|Aliran, mazhab|1||2|
おなじみ|おなじみ|Akrab, sudah dikenal|1||2|
学術|がくじゅつ|Ilmu pengetahuan, keilmuan|1||2|
禁物|きんもつ|Larangan, pantang|1||2|
臨機応変|りんきおうへん|Bertindak luwes sesuai keadaan, fleksibel|1||8|
ノウハウ|のうはう|Kemahiran, kepandaian|1||2|
景観|けいかん|Pemandangan, lanskap|1||2|
自ずと|おのずと|Dengan sendirinya, secara alami|1||5|
即時|そくじ|Terus, langsung|1||5|
音響|おんきょう|Suara, bunyi|1||2|
躍動|やくどう|Gerak yang bersemangat, dinamisme|1||1|
当てはめる|あてはめる|Menerapkan, mencocokkan|1||3|
青臭い|あおくさい|Mentah|1||10|
知事|ちじ|Gubernur|3||2|
難点|なんてん|Kelemahan, kekurangan|1||2|
抑圧|よくあつ|Represi|1||1|
書棚|しょだな|Rak buku|1||2|
真心|まごころ|Ketulusan hati|1||2|
財|ざい|Barang-barang|1||2|
美化|びか|Memperindah, mengidealkan|1||1|
本場|ほんば|Tempat asal, sentra terkenal|1||2|
チームワーク|ちーむわーく|Kerja tim|1||2|
残留|ざんりゅう|Tinggal, tersisa|1||1|
重要視|じゅうようし|Menganggap penting|1||1|
釈明|しゃくめい|Keterangan, penjelasan|1||1|
来す|きたす|Menyebabkan|1||3|
近郊|きんこう|Pinggiran kota, daerah sekitar|1||2|
二の次|にのつぎ|Nomor dua, kurang penting|1||2|
小路|こうじ|Gang, lorong|1||2|
障る|さわる|Mengganggu, berdampak buruk|1||3|
口頭|こうとう|Lisan, oral|1||2|
起点|きてん|Pangkal, permulaan|1||2|
均等|きんとう|Sama, sama rata|1||8|
むき出し|むきだし|Telanjang, terdedah|1||8|
世論|よろん|Anggapan, opini publik|1||2|
大役|たいやく|Tugas penting, peran besar|1||2|
円滑|えんかつ|Halus, rata|1||8|
統計|とうけい|Statistik|1||1|
対極|たいきょく|Kebalikan|1||2|
すがすがしい|すがすがしい|Segar menyenangkan|1||10|
排斥|はいせき|Penolakan, penyingkiran|1||1|
供述|きょうじゅつ|Keterangan, kesaksian|1||1|
高慢|こうまん|Angkuh, sombong|1||8|
陳列|ちんれつ|Pertunjukan, pameran|1||1|
格差|かくさ|Ruang, jarak|1||2|
そっちのけ|そっちのけ|Mengabaikan, tidak mempedulikan|1||2|
認証|にんしょう|Autentikasi, verifikasi|1||1|
切り口|きりくち|Bekas potongan, penampang|1||2|
雨雲|あまぐも|Mendung, awan hitam|1||2|
促進|そくしん|Mendorong, mempercepat|1||1|
打撲|だぼく|Memar, pukulan pada tubuh|1||1|
媒体|ばいたい|Media, perantara|1||2|
取り扱い|とりあつかい|Penanganan|1||2|
閉口|へいこう|Kewalahan, kehabisan kata|1||1|
薦める|すすめる|Merekomendasikan|1||3|
めっきり|めっきり|Jelas sekali, sangat nyata|1||5|
もてなし|もてなし|Keramahan menjamu tamu|1||2|
苦境|くきょう|Keadaan sulit|1||2|
中核|ちゅうかく|Dasar, pusat|1||2|
船乗り|ふなのり|Pelayar, pelaut|1||2|
攪乱|かくらん|Gangguan, pengacauan|1||1|
すごむ|すごむ|Mengancam dengan sikap garang|1||3|
使い込む|つかいこむ|Menggelapkan (uang)|1||3|
はかない|はかない|Fana|1||10|
突っ張る|つっぱる|Menegang, mengencang|1||3|
駆け出し|かけだし|Pemula, orang baru|1||2|
風呂敷|ふろしき|Furoshiki, kain pembungkus|1||2|
ばっと|ばっと|Dengan gerakan cepat, tiba-tiba|1||5|
混同|こんどう|Kebingungan, huru-hara|1||1|n1e
薄まる|うすまる|Menjadi encer, melemah|1||3|
出来上がり|できあがり|Penyelesaian, jadi|1||2|n1b
織る|おる|Menenun|2||3|
ナプキン|なぷきん|Serbet|1||2|
フィルター|ふぃるたー|Penapis, tapis|1||2|
イヤリング|いやりんぐ|Subang, anting-anting|1||2|
愚直|ぐちょく|Kejujuran polos, kejujuran lugu|1||8|
報じる|ほうじる|Memberitakan, melaporkan|1||3|
氾濫|はんらん|Banjir|1||1|
老舗|しにせ|Toko lama yang terkenal, toko turun-temurun|1||2|
疎ましい|うとましい|Menjengkelkan, tidak disukai|1||10|
風潮|ふうちょう|Aliran, kecenderungan|1||2|
路面|ろめん|Permukaan jalan|1||2|
還元|かんげん|Pengembalian, restorasi|1||1|
至上|しじょう|Keunggulan tertinggi, supremasi|1||2|
私生活|しせいかつ|Kehidupan pribadi|1||2|
ありよう|ありよう|Keadaan, cara berada|1||2|
献身|けんしん|Dedikasi, bakti|1||1|
原点|げんてん|Origo|1||2|
かたどる|かたどる|Membentuk menyerupai sesuatu|1||3|
怠ける|なまける|Bermalas-malasan|3||3|
被告|ひこく|Terdakwa|1||2|
配給|はいきゅう|Distribusi, penyaluran (film)|1||1|
照合|しょうごう|Pencocokan, verifikasi|1||1|
厚かましい|あつかましい|Tak tahu malu|1||10|
まとめ|まとめ|Kesimpulan, ringkasan|1||2|
人波|ひとなみ|Lautan manusia|1||2|
牛耳る|ぎゅうじる|Mendominasi, mengendalikan|1||3|
順次|じゅんじ|Berurutan, secara bertahap|1||5|
無気力|むきりょく|Kelesuan, keengganan|1||2|
持ち運ぶ|もちはこぶ|Membawa, mengangkat|1||3|
薄める|うすめる|Mengencerkan, menipiskan|1||3|
思慮|しりょ|Pertimbangan, kebijaksanaan|1||1|
ずれ|ずれ|Ruang, jarak|1||2|
つぶる|つぶる|Memejamkan mata|1||3|
省みる|かえりみる|Merenungkan, introspeksi|1||3|
日夜|にちや|Siang dan malam, terus-menerus|1||2|
明快|めいかい|Jelas|1||8|
色素|しきそ|Pigmen, zat warna|1||2|
爬虫類|はちゅうるい|Reptil, binatang melata|1||2|
手厚い|てあつい|Penuh perhatian, sangat baik|1||10|
訴訟|そしょう|Litigasi|1||1|
拍車をかける|はくしゃをかける|Memacu|1||9|
痛烈|つうれつ|Menjengkelkan, tajam|1||8|
源泉|げんせん|Sumber, asal|1||2|
返還|へんかん|Pengembalian, penyerahan kembali|1||1|
個人差|こじんさ|Perbedaan individu|1||2|
リレー|りれー|Lari estafet|1||1|
暖める|あたためる|Menghangatkan|1||3|
短絡|たんらく|Hubungan pendek, korsleting|1||1|
同列|どうれつ|Barisan yang sama|1||2|n1e
充てる|あてる|Mengalokasikan, menggunakan untuk|1||3|
持論|じろん|Pendapat pribadi, teori andalan|1||2|
庭先|にわさき|Halaman depan, pekarangan dekat rumah|1||2|
戦前|せんぜん|Sebelum perang|1||2|
ホワイト|ほわいと|Putih|1||2|
タブー|たぶー|Pemali, pantangan|1||2|
歯止め|はどめ|Memeriksa, pemeriksaan|1||2|
在住|ざいじゅう|Bertempat tinggal|1||1|
受理|じゅり|Penerimaan (dokumen)|1||1|
過失|かしつ|Kesalahan, silap|1||2|
多発|たはつ|Sering terjadi, merebaknya|1||1|
当店|とうてん|Toko kami, toko ini|1||2|
世帯|せたい|Keluarga, rumah tangga|1||2|
渓谷|けいこく|Lembah|1||2|
押し込める|おしこめる|Menjejalkan, mengurung paksa|1||3|
バッジ|ばっじ|Lambang, lencana|1||2|
文芸|ぶんげい|Sastra|1||2|n1g
晩年|ばんねん|Masa tua|1||2|
精力|せいりょく|Kekuatan, semangat|1||2|
めぼしい|めぼしい|Berharga, bermutu|1||10|
思い上がる|おもいあがる|Menjadi sombong, besar kepala|1||3|
スポットライト|すぽっとらいと|Lampu sorot|1||2|
厚手|あつで|Berbahan tebal|1||8|
出荷|しゅっか|Pengiriman|1||1|
語彙|ごい|Kosakata, perbendaharaan kata|1||2|
大輪|たいりん|Bunga besar|1||2|
当座|とうざ|Sekarang, masa kini|1||2|
こまめ|こまめ|Rajin, telaten, sering (melakukan)|1||8|
一方通行|いっぽうつうこう|Jalan satu arah|1||2|n1a
謝礼|しゃれい|Imbalan, hadiah|1||1|
洗浄|せんじょう|Pencucian, pembersihan|1||1|
軒先|のきさき|Ujung atap, depan rumah|1||2|
害虫|がいちゅう|Hama, serangga perusak|1||2|
問いかける|といかける|Bertanya, mengajukan pertanyaan|1||3|
不向き|ふむき|Tidak cocok, tidak sesuai|1||8|
喜劇|きげき|Lawak, humor|1||2|
冷却|れいきゃく|Udara dingin, pendinginan|1||1|
煮詰める|につめる|Mengentalkan dengan merebus|1||3|
代替|だいたい|Pengganti|1||1|
方言|ほうげん|Dialek daerah|1||2|
広報|こうほう|Hubungan masyarakat|1||2|
けなす|けなす|Menjelek-jelekkan, mencela|1||3|
食用|しょくよう|Untuk dimakan, dapat dimakan|1||2|
水辺|みずべ|Tepi air, pinggir perairan|1||2|
観賞|かんしょう|Apresiasi, menikmati pandangan|1||1|
修める|おさめる|Mempelajari, belajar|1||3|
長話|ながばなし|Obrolan panjang|1||1|
売り込む|うりこむ|Menawarkan, menjual|1||3|
贔屓|ひいき|Menyokong, menggemari|1||1|
働き者|はたらきもの|Pekerja keras|1||2|
渡り|わたり|Penyeberangan, lintasan|1||2|
巻物|まきもの|Gulungan|1||2|
押収|おうしゅう|Penyitaan barang bukti|1||1|
小便|しょうべん|Air kemih, air kencing|1||1|
間取り|まどり|Denah ruangan, tata letak ruangan|1||2|
はかどる|はかどる|Maju lancar, berjalan lancar|1||3|
育て上げる|そだてあげる|Memelihara, membesarkan|1||3|
エントリー|えんとりー|Pendaftaran, ikut serta|1||1|
車窓|しゃそう|Jendela kereta|1||2|
寝具|しんぐ|Perlengkapan tidur, kasur dan selimut|1||2|
欠如|けつじょ|Kekurangan, kecacatan|1||1|
仙人|せんにん|Resi|1||2|
曲がりなりにも|まがりなりにも|Meskipun tidak sempurna, bagaimanapun juga|1||5|
失意|しつい|Kesedihan, kepiluan|1||2|
延び延び|のびのび|Terus tertunda|1||8|
伸び伸び|のびのび|Bebas tanpa kekangan|1||5|
巨木|きょぼく|Pohon besar|1||2|
厳選|げんせん|Seleksi ketat|1||1|
付随|ふずい|Menyertai, berkaitan dengan|1||1|
出しゃばる|でしゃばる|Mencampuri urusan orang|1||3|
肌触り|はだざわり|Tekstur saat menyentuh kulit|1||2|
目安|めやす|Piawai, kriteria|1||2|
講じる|こうじる|Menempuh, mengambil (langkah)|1||3|
潤す|うるおす|Melembapkan, membasahi|1||3|
技法|ぎほう|Teknik, metode|1||2|
大がかり|おおがかり|Berskala besar|1||8|
ぼける|ぼける|Buram, kabur|1||3|
リタイア|りたいあ|Pensiun, mengundurkan diri|1||1|
街角|まちかど|Sudut, penjuru|1||2|
発育|はついく|Perkembangan, pertumbuhan|1||1|
不慮|ふりょ|Tak terduga, mendadak|1||2|
並々ならぬ|なみなみならぬ|Luar biasa besarnya|1||7|
練り上げる|ねりあげる|Menguleni, menyempurnakan rencana|1||3|
農場|のうじょう|Ladang, perkebunan|1||2|
時代遅れ|じだいおくれ|Ketinggalan zaman, kuno|1||8|
実権|じっけん|Kekuasaan nyata|1||2|
暗黙|あんもく|Diam-diam, tersirat|1||2|
薄々|うすうす|Kabur, samar-samar|1||5|
ときめき|ときめき|Debaran jantung, rasa berdebar|1||2|
一握り|ひとにぎり|Segenggam|1||2|
潤い|うるおい|Kelembapan|1||2|
かたくな|かたくな|Keras kepala|1||8|
帰結|きけつ|Akibat, konsekuensi|1||1|
キャンバス|きゃんばす|Kanvas lukis|1||2|
値打ち|ねうち|Sah, nilai|1||2|
外装|がいそう|Kemasan luar, bagian luar|1||2|
顔負け|かおまけ|Kalah malu, tersaingi|1||1|
加味|かみ|Mempertimbangkan, menambahkan|1||1|
働かす|はたらかす|Mempekerjakan, menyuruh bekerja|1||3|
ホース|ほーす|Selang|1||2|
混入|こんにゅう|Pencampuran, kontaminasi|1||1|n1e
燕|つばめ|Burung layang-layang|1||2|
誘発|ゆうはつ|Membuat, menyebabkan|1||1|
学長|がくちょう|Presiden, rektor|1||2|
所定|しょてい|Yang ditetapkan, ditentukan|1||2|
老後|ろうご|Masa tua|1||2|
没する|ぼっする|Tenggelam, wafat|1||14|
つぶさに|つぶさに|Secara terperinci, dengan saksama|1||5|
さわさわ|さわさわ|Gemerisik lembut|1||5|
良質|りょうしつ|Berkualitas baik|1||2|
中途|ちゅうと|Setengah jalan, tengah-tengah|1||2|
荷造り|にづくり|Pengemasan barang, berkemas|1||1|
輩出|はいしゅつ|Melahirkan banyak tokoh|1||1|
すごすご|すごすご|Pergi dengan lesu|1||5|
収益|しゅうえき|Faedah, perolehan|1||2|
ひまわり|ひまわり|Bunga matahari|1||2|
蛾|が|Ngengat, gegat|1||2|
まちまち|まちまち|Bermacam-macam, tidak seragam|1||2|
シビア|しびあ|Keras, ketat|1||8|
見識|けんしき|Kebijaksanaan, kepandaian|1||2|
査定|さてい|Taksiran|1||1|n1b
削減|さくげん|Pengurangan, pemangkasan|1||1|
順応|じゅんのう|Aklimatisasi|1||1|
大自然|だいしぜん|Alam raya|1||2|
行程|こうてい|Rute, tahapan perjalanan|1||2|
オーストラリア|おーすとらりあ|Australia|1||2|
ローン|ろーん|Pinjaman|1||2|
他方|たほう|Pihak lain, sisi lain|1||2|
凝り固まる|こりかたまる|Terpaku, terobsesi|1||3|
衛生|えいせい|Kebersihan|1||2|
変容|へんよう|Perubahan wujud, transformasi|1||1|
縞|しま|Belang, loreng|1||2|
すっ飛ばす|すっとばす|Melompati, melewatkan|1||3|
盛り込む|もりこむ|Memasukkan, menggabungkan|1||3|
死滅|しめつ|Kemusnahan, pemadaman|1||1|
発酵|はっこう|Fermentasi, peragian|1||1|
相手取る|あいてどる|Menggugat, melawan|1||3|
熱湯|ねっとう|Air mendidih, air panas|1||2|
彗星|すいせい|Komet|1||2|
触発|しょくはつ|Memicu, mengilhami|1||1|
きっかり|きっかり|Tepat, persis (waktu atau jumlah)|1||5|
スコア|すこあ|Mata, jaringan|1||2|
危ぶむ|あやぶむ|Mengkhawatirkan, meragukan|1||3|
挿絵|さしえ|Gambaran, gambar|1||2|
郷里|きょうり|Kampung halaman|1||2|
原初|げんしょ|Asal-usul|1||2|
ハウス|はうす|Rumah, bangunan|1||2|
にぎわう|にぎわう|Ramai dikunjungi|1||3|
提唱|ていしょう|Mengajukan, mencadangkan|1||1|
侵害|しんがい|Pelanggaran hak|1||1|
振り出し|ふりだし|Permulaan, awal|1||2|
家業|かぎょう|Usaha keluarga|1||2|
開業|かいぎょう|Pembukaan usaha, pembukaan praktik|1||1|
要注意|ようちゅうい|Perlu waspada, perlu perhatian khusus|1||2|
盛況|せいきょう|Sukses besar, ramai dikunjungi|1||2|
合併|がっぺい|Penggabungan|1||1|
下地|したじ|Dasar, asas|1||2|
賃金|ちんぎん|Gaji|1||2|
通例|つうれい|Biasanya|1||5|
ぷりぷり|ぷりぷり|Menggerutu kesal|1||1|
陰影|いんえい|Bayang-bayang, gradasi cahaya|1||2|
長靴|ながぐつ|Sepatu bot|1||2|
投手|とうしゅ|Pelempar (bisbol), pitcher|1||2|
犬歯|けんし|Taring|1||2|
仏像|ぶつぞう|Patung Buddha|1||2|
敗退|はいたい|Tersingkir, kalah dan mundur|1||1|
受注|じゅちゅう|Penerimaan pesanan|1||1|
甲斐性|かいしょう|Kemampuan mencari nafkah, dapat diandalkan|1||2|
帳消し|ちょうけし|Pembatalan, impas|1||2|
従属|じゅうぞく|Subordinasi|1||1|
図形|ずけい|Bentuk, gambar|1||2|
締結|ていけつ|Kesimpulan, pembentukan|1||1|
探求|たんきゅう|Pencarian mendalam|1||1|
里帰り|さとがえり|Pulang ke rumah orang tua|1||1|
コンディション|こんでぃしょん|Kondisi, keadaan|1||2|
熟成|じゅくせい|Pematangan|1||1|
外来|がいらい|Rawat jalan, poliklinik|1||2|
風流|ふうりゅう|Kehalusan, anggun|1||8|
改修|かいしゅう|Memasang, membenarkan|1||1|
流入|りゅうにゅう|Arus masuk, masuknya|1||1|
山岳|さんがく|Gunung|1||2|
同窓会|どうそうかい|Reuni, perkumpulan alumni|1||2|
ミニ|みに|Mini, rok mini|1||2|
はびこる|はびこる|Merajalela, tumbuh tak terkendali|1||3|
規則的|きそくてき|Teratur, sistematik|1||8|
肝要|かんよう|Esensial|1||2|
取り次ぐ|とりつぐ|Menyampaikan, meneruskan (pesan, telepon)|1||3|
雑貨|ざっか|Barang kelontong, barang serba-serbi|1||2|
関わり合う|かかわりあう|Saling terlibat|1||3|
くじく|くじく|Membuat terkilir, mematahkan semangat|1||3|
株価|かぶか|Harga saham|1||2|
頻発|ひんぱつ|Sering terjadi, kemunculan berulang|1||1|
製法|せいほう|Resep|1||2|
リットル|りっとる|Liter|1||2|
館長|かんちょう|Kepala museum, direktur|1||2|
入荷|にゅうか|Kedatangan barang|1||1|
奥行き|おくゆき|Kedalaman, ketebalan|1||2|
廃れる|すたれる|Menjadi usang, ketinggalan zaman|1||3|
何とぞ|なにとぞ|Mohon dengan sangat|1||5|
出品|しゅっぴん|Pameran, penyerahan karya|1||1|
引力|いんりょく|Gravitasi, gaya berat|1||2|
サイクル|さいくる|Siklus|1||2|
羽目|はめ|Situasi sulit, keadaan terpaksa|1||2|
解禁|かいきん|Pencabutan larangan|1||1|n1d
歌舞伎|かぶき|Kabuki|1||2|
定評|ていひょう|Reputasi mapan|1||2|
人家|じんか|Keluarga, rumah|1||2|
コントラスト|こんとらすと|Kontras|1||2|
糖分|とうぶん|Kadar gula, kandungan gula|1||2|
掘り下げる|ほりさげる|Mendalami, menggali lebih dalam|1||3|
潤沢|じゅんたく|Banyak, melacak|1||8|
邁進|まいしん|Maju terus, berusaha keras|1||1|
コンパクト|こんぱくと|Kompak, ringkas|1||8|
寄生虫|きせいちゅう|Parasit|1||2|
欲求不満|よっきゅうふまん|Frustrasi karena keinginan tidak terpenuhi|1||2|
咲き乱れる|さきみだれる|Mekar semarak, bermekaran di mana-mana|1||3|
圧巻|あっかん|Memukau, mengagumkan|1||2|
しょい込む|しょいこむ|Memikul beban|1||3|
農夫|のうふ|Petani, peternak|1||2|
もくもく|もくもく|Mengepul tebal|1||5|
ボクシング|ぼくしんぐ|Tinju|1||2|
首脳|しゅのう|Ketua, pemimpin|1||2|
風雨|ふうう|Angin dan hujan|1||2|
不景気|ふけいき|Kelesuan ekonomi, resesi|1||2|
剥がす|はがす|Mengelupas, mencopot|1||3|
衣食住|いしょくじゅう|Sandang, pangan, dan papan|1||2|
筋違い|すじちがい|Tidak masuk akal, salah sasaran|1||8|
切り立つ|きりたつ|Menjulang curam|1||3|
著作|ちょさく|Karya|1||1|
改築|かいちく|Renovasi bangunan, pembangunan kembali|1||1|
平安|へいあん|Damai, kedamaian|1||8|
やりくり|やりくり|Mengatur akal, mengatur keuangan|1||1|
週刊|しゅうかん|Mingguan|1||2|
併用|へいよう|Penggunaan bersama|1||1|
洋風|ようふう|Gaya Barat|1||2|
見聞|けんぶん|Pengetahuan dari pengalaman|1||1|
自給自足|じきゅうじそく|Swa sembada|1||1|
コンマ|こんま|Koma desimal|1||2|
書き留める|かきとめる|Mencatat, mencatatkan|1||3|
文脈|ぶんみゃく|Konteks|1||2|
伐採|ばっさい|Penebangan pohon|1||1|
擦り切れる|すりきれる|Aus karena gesekan|1||3|
リサーチ|りさーち|Menyelidiki, penyelidikan|1||1|
触り|さわり|Bagian paling menarik, bagian inti|1||2|
なれなれしい|なれなれしい|Terlalu akrab|1||10|
白木|しらき|Kayu polos tanpa cat|1||2|
天体|てんたい|Benda langit|1||2|
飢餓|きが|Kelaparan|1||2|
成り立ち|なりたち|Asal-usul, latar belakang terbentuknya|1||2|
中傷|ちゅうしょう|Defamasi|1||1|
ジャーナリスト|じゃーなりすと|Wartawan, jurnalis|1||2|
ざらざら|ざらざら|Bertekstur kasar|1||1|
史実|しじつ|Fakta sejarah|1||2|
食い違う|くいちがう|Berlainan, berbeda|1||3|
脱却|だっきゃく|Melepaskan diri, keluar dari|1||1|
植木|うえき|Tanaman kebun, pohon taman|1||2|
メロディー|めろでぃー|Melodi|1||2|
製薬|せいやく|Pembuatan obat, farmasi|1||2|
砂塵|さじん|Debu pasir|1||2|
超す|こす|Melampaui, pindah|1||3|
提携|ていけい|Hubungan, perikatan|1||1|
推し進める|おしすすめる|Mendorong kemajuan|1||3|
リストラ|りすとら|Restrukturisasi perusahaan|1||1|
こたつ|こたつ|Meja rendah berpemanas dengan selimut|1||2|
織物|おりもの|Kain, tekstil|1||2|
著書|ちょしょ|Buku karya seseorang|1||2|
必然性|ひつぜんせい|Keperluan, kebutuhan|1||2|
余生|よせい|Sisa hidup|1||2|
助長|じょちょう|Mendorong berkembangnya sesuatu yang buruk|1||1|
規格|きかく|Standar, spesifikasi|1||2|n1b
下り坂|くだりざか|Kemerosotan, keturunan|1||2|
転機|てんき|Titik balik|1||2|
自粛|じしゅく|Pengendalian diri, pembatasan sukarela|1||1|
筋道|すじみち|Logika, alur penalaran|1||2|
高低|こうてい|Tinggi rendah, naik turun|1||1|
風通し|かぜとおし|Ventilasi, pengudaraan|1||2|
買い求める|かいもとめる|Memperoleh, membeli|1||3|
丘陵|きゅうりょう|Bukit|1||2|
不透明|ふとうめい|Tidak jelas, tidak pasti|1||8|
手痛い|ていたい|Berat, telak|1||10|
品位|ひんい|Kehormatan|1||2|
かねがね|かねがね|Pernah, sudah|1||5|
クレーン|くれーん|Derek, katrol|1||2|
焼肉|やきにく|Daging panggang ala Jepang|1||2|
揚げ物|あげもの|Makanan goreng|1||2|
網羅|もうら|Mencakup secara menyeluruh|1||1|
へとへと|へとへと|Letih sekali|1||8|
身になる|みになる|Menempatkan diri pada posisi orang|1||9|
不確定|ふかくてい|Tidak pasti, belum tentu|1||2|
てっぺん|てっぺん|Hujung, kemuncak|1||2|
不登校|ふとうこう|Tidak mau masuk sekolah, membolos sekolah|1||2|
薬剤|やくざい|Obat|1||2|
軒下|のきした|Bawah atap, bawah emper|1||2|
規約|きやく|Peraturan, ketentuan|1||2|
雨水|あまみず|Air hujan|1||2|
天文|てんもん|Astronomi|1||2|
激流|げきりゅう|Arus deras|1||2|
急務|きゅうむ|Keperluan|1||2|
見かける|みかける|Melihat sekilas, kebetulan melihat|3||3|
表彰|ひょうしょう|Penghargaan, pemberian penghargaan|1||1|
最古|さいこ|Tertua, paling kuno|1||2|
うずめる|うずめる|Membenamkan, memenuhi|1||3|
アルファ|あるふぁ|Alfa|1||2|
レイアウト|れいあうと|Tata letak|1||1|
式場|しきじょう|Gedung upacara, tempat pesta pernikahan|1||2|
乗り心地|のりごこち|Kenyamanan berkendara|1||2|n1a
おろそか|おろそか|Lalai, mengabaikan|1||8|
脚色|きゃくしょく|Adaptasi, penggubahan|1||1|
絵柄|えがら|Lukisan, corak|1||2|
包容力|ほうようりょく|Ketahanan, toleransi|1||2|
負債|ふさい|Utang|1||2|
駐在|ちゅうざい|Penempatan, bertugas di (luar negeri)|1||1|
夢にも|ゆめにも|Sama sekali tidak (terbayang)|1||5|
ビッグ|びっぐ|Besar|1||8|
母国|ぼこく|Tanah air|1||2|
摘発|てきはつ|Membongkar, membeberkan|1||1|
資本主義|しほんしゅぎ|Kapitalisme|1||2|n1b
明記|めいき|Pencantuman dengan jelas, penyebutan jelas|1||1|
放射状|ほうしゃじょう|Radial, memancar|1||2|
餌付け|えづけ|Pemberian makan hewan liar|1||1|
自然現象|しぜんげんしょう|Fenomena alam|1||2|n1g
ほどほど|ほどほど|Secukupnya, sedang|1||2|
取りやめる|とりやめる|Membatalkan, menghentikan|1||3|
ヘッドライト|へっどらいと|Lampu depan|1||2|
故意|こい|Kesengajaan|1||2|
混在|こんざい|Bercampur, ada bersama|1||1|
熟考|じゅっこう|Menganggap, memikirkan|1||1|
規範|きはん|Norma|1||2|
原始|げんし|Primitif, purba|1||2|
ブランク|ぶらんく|Tempat, ruang|1||2|
会心|かいしん|Sangat memuaskan, sesuai harapan|1||2|
広々|ひろびろ|Luas, lapang|1||1|
みずみずしい|みずみずしい|Segar, segar bugar|1||10|
品種|ひんしゅ|Varietas, jenis|1||2|
絵描き|えかき|Pelukis|1||2|
並列|へいれつ|Paralel|1||1|
自意識|じいしき|Kesadaran diri|1||2|
人出|ひとで|Keramaian, jumlah orang yang datang|1||2|
弱肉強食|じゃくにくきょうしょく|Hukum rimba|1||2|
委託|いたく|Menyerahkan tugas kepada pihak lain|1||1|
独学|どくがく|Belajar sendiri, otodidak|1||1|
興す|おこす|Membentuk, membuka|1||3|
在宅|ざいたく|Berada di rumah|1||1|
奨励|しょうれい|Pelanjutan, penggalakan|1||1|
補完|ほかん|Melengkapi|1||1|
流布|るふ|Penyebaran, penyaluran|1||1|
指標|しひょう|Indikator, tolok ukur|1||2|
がやがや|がやがや|Riuh, hiruk-pikuk|1||1|
伴奏|ばんそう|Iringan musik|1||1|
組み立て|くみたて|Pemasangan, penggabungan|1||2|
まろやか|まろやか|Lembut, halus|1||8|
団地|だんち|Kompleks apartemen|1||2|
著名|ちょめい|Terkenal, terkemuka|1||2|
宛名|あてな|Nama penerima surat|1||2|
買い占める|かいしめる|Memborong hingga habis|1||3|
休止|きゅうし|Jeda, penghentian|1||1|
焼却|しょうきゃく|Penunuan, insinerator|1||1|
協調|きょうちょう|Kerja sama|1||1|n1c
まとまり|まとまり|Kesatuan, keterpaduan|1||2|
インスタント|いんすたんと|Instan|1||8|
重複|ちょうふく|Duplikasi, tumpang tindih|1||1|
原稿用紙|げんこうようし|Kertas naskah berpetak|1||2|
辞任|じにん|Pengunduran diri|1||1|
志向|しこう|Orientasi, kecenderungan|1||1|
電線|でんせん|Kabel listrik|1||2|
大波|おおなみ|Gelombang, ombak|1||2|
豪傑|ごうけつ|Tokoh perkasa|1||2|
標高|ひょうこう|Ketinggian dari permukaan laut|1||2|
新緑|しんりょく|Hijau segar dedaunan, daun muda|1||2|
給与|きゅうよ|Gaji, upah|1||1|
和歌|わか|Waka, puisi klasik Jepang|1||2|
捻出|ねんしゅつ|Mengupayakan dana atau waktu|1||1|
出来栄え|できばえ|Hasil, mutu pengerjaan|1||2|n1b
低学年|ていがくねん|Kelas rendah (sekolah dasar)|1||2|
コーディネート|こーでぃねーと|Koordinasi|1||1|
ひたひた|ひたひた|Sedikit demi sedikit, berangsur|1||5|
くよくよ|くよくよ|Murung, memikirkan terus-menerus|1||1|
存亡|そんぼう|Hidup matinya, kelangsungan|1||2|
下水|げすい|Air limbah, saluran pembuangan|1||2|
標識|ひょうしき|Tanda, lambang|1||2|
上向き|うわむき|Menghadap ke atas, membaik|1||2|
変調|へんちょう|Kelainan, penyimpangan|1||1|
入れ物|いれもの|Kotak|1||2|
先約|せんやく|Janji sebelumnya, janji yang sudah ada|1||2|n1f
究明|きゅうめい|Penyelidikan menyeluruh untuk mengungkap fakta|1||1|
品ぞろえ|しなぞろえ|Ragam barang dagangan|1||2|
山小屋|やまごや|Pondok gunung|1||2|
青少年|せいしょうねん|Pemuda|1||2|
排水|はいすい|Penyaliran, drainase|1||1|
悪戦苦闘|あくせんくとう|Perjuangan keras, berjuang mati-matian|1||1|
あぐら|あぐら|Duduk bersila|1||2|
激動|げきどう|Pergolakan hebat, perubahan drastis|1||1|
物見|ものみ|Melihat-lihat, pengintaian|1||2|
粘り強い|ねばりづよい|Gigih, tekun|1||10|
極意|ごくい|Rahasia terdalam, inti keahlian|1||2|
付け込む|つけこむ|Memanfaatkan kelemahan|1||3|n1b
抜き打ち|ぬきうち|Pemeriksaan mendadak|1||2|
精算|せいさん|Penghitungan rinci, penyelesaian pembayaran|2||1|
もっぱら|もっぱら|Terutama, semata-mata|1||5|
推理小説|すいりしょうせつ|Misteri|1||2|
めそめそ|めそめそ|Terisak-isak|1||1|
単行本|たんこうぼん|Buku terbitan tersendiri|1||2|
浸水|しんすい|Kebanjiran, terendam air|1||1|
保守的|ほしゅてき|Konservatif|1||8|
朝夕|あさゆう|Pagi dan sore|1||2|
一足飛び|いっそくとび|Melompati beberapa tahap|1||2|
図式|ずしき|Skema|1||2|
見どころ|みどころ|Bagian yang patut dilihat, daya tarik utama|1||2|
発電|はつでん|Pembangkitan listrik|1||1|
尺度|しゃくど|Ukuran, tolok ukur|1||2|
先だって|せんだって|Beberapa waktu lalu, tempo hari|1||2|
粘り|ねばり|Kelengketan, kegigihan|1||2|
腐食|ふしょく|Korosi|1||1|
ありがたみ|ありがたみ|Nilai|1||2|
街頭|がいとう|Jalanan, di jalan|1||2|
逆行|ぎゃっこう|Gerakan mundur, melawan arah|1||1|
不出来|ふでき|Hasil kurang baik|1||8|n1b
我が身|わがみ|Diri sendiri|1||2|
キャンパス|きゃんぱす|Kampus|1||2|
賞味期限|しょうみきげん|Batas waktu terbaik untuk dikonsumsi|1||2|n1b
半生|はんせい|Separuh hidup|1||2|
呆れ果てる|あきれはてる|Benar-benar terheran-heran|1||3|
癌|がん|Kanker|2||2|
喜怒哀楽|きどあいらく|Ragam emosi (senang, marah, sedih, gembira)|1||2|
副業|ふくぎょう|Pekerjaan sampingan|1||2|
貯蓄|ちょちく|Tabungan|1||1|
絹糸|きぬいと|Benang sutra|1||2|
摘出|てきしゅつ|Pengangkatan (operasi), pengambilan|1||1|
細切れ|こまぎれ|Potongan kecil, serpihan|1||2|
占有|せんゆう|Penguasaan, kepemilikan eksklusif|1||1|
善し悪し|よしあし|Baik buruknya|1||2|
漆|うるし|Pernis, lak|1||2|
及び腰|およびごし|Sikap ragu-ragu|1||2|
どっさり|どっさり|Banyak sekali, melimpah|1||5|
副産物|ふくさんぶつ|Produk sampingan|1||2|
ねじ|ねじ|Sekrup|1||2|
送り迎え|おくりむかえ|Antar-jemput|1||1|
鮮度|せんど|Tingkat kesegaran, kesegaran|1||2|
裏打ち|うらうち|Alas, lapik|1||1|
転化|てんか|Perubahan, transformasi|1||1|
金槌|かなづち|Palu|1||2|
度外視|どがいし|Mengabaikan pertimbangan|1||1|
金融|きんゆう|Keuangan|3||2|
習い事|ならいごと|Kursus keterampilan atau hobi|1||2|
上辺|うわべ|Tampak luar|1||2|
親心|おやごころ|Kasih sayang orang tua|1||2|
すくすく|すくすく|Tumbuh dengan cepat dan sehat|1||5|
のこぎり|のこぎり|Gergaji|1||2|
均一|きんいつ|Keseragaman|1||8|
踏み入れる|ふみいれる|Menginjakkan kaki, memasuki|1||3|
励み|はげみ|Dorongan, sokongan|1||2|
樹立|じゅりつ|Pembentukan, pemecahan (rekor)|1||1|
モーター|もーたー|Mesin, motor|1||2|
リーダーシップ|りーだーしっぷ|Kepemimpinan|1||2|
観葉植物|かんようしょくぶつ|Tanaman hias daun|1||2|
巨額|きょがく|Jumlah besar, uang besar|1||8|
祝日|しゅくじつ|Hari libur nasional|1||2|
進呈|しんてい|Mempersembahkan, menghadiahkan|1||1|
河川|かせん|Sungai-sungai|1||2|
似たり寄ったり|にたりよったり|Hampir sama, tidak jauh berbeda|1||2|
ミュージシャン|みゅーじしゃん|Musisi|1||2|
工面|くめん|Upaya mencari uang, pengumpulan dana|1||1|
没入|ぼつにゅう|Keasyikan|1||1|
デフォルト|でふぉると|Bawaan, asali|1||2|
快挙|かいきょ|Prestasi gemilang, pencapaian luar biasa|1||2|
閑静|かんせい|Tenang, diam|1||8|
切望|せつぼう|Keinginan, hasrat|1||1|
条例|じょうれい|Ordonansi|1||2|
山村|さんそん|Desa pegunungan|1||2|
痛切|つうせつ|Mendalam, sangat terasa|1||8|
遊歩道|ゆうほどう|Jalur pejalan kaki, jalan untuk bersantai|1||2|
配列|はいれつ|Susunan, penyusunan|1||1|
耐え抜く|たえぬく|Bertahan sampai akhir|1||3|
根絶|こんぜつ|Pemberantasan hingga tuntas|1||1|
高騰|こうとう|Kenaikan tajam (harga), lonjakan|1||1|
入居|にゅうきょ|Pindah masuk (rumah, apartemen)|1||1|
競合|きょうごう|Pertandingan, persaingan|1||1|
肥大|ひだい|Hipertrofi|1||1|
潤滑油|じゅんかつゆ|Pelumas|1||2|
メカニズム|めかにずむ|Mekanisme|1||2|
会館|かいかん|Gedung pertemuan, balai|1||2|
てこずる|てこずる|Mengalami kesulitan|1||3|
独りよがり|ひとりよがり|Puas diri, merasa benar sendiri|1||8|
暫定|ざんてい|Sementara, tentatif|1||2|
内訳|うちわけ|Rincian, perincian|1||2|
符合|ふごう|Kesesuaian, kecocokan|1||1|
応え|こたえ|Tanggapan, rasa|1||2|
手荷物|てにもつ|Bagasi|1||2|
豊作|ほうさく|Panen melimpah|1||2|
悪循環|あくじゅんかん|Lingkaran masalah yang berulang|1||2|
わしづかみ|わしづかみ|Cengkeraman kuat|1||2|
疑り深い|うたぐりぶかい|Mudah curiga|1||10|
ちりばめる|ちりばめる|Menaburkan sebagai hiasan|1||3|
スランプ|すらんぷ|Masa terpuruk, kemerosotan performa|1||2|
賛美|さんび|Penghargaan, pujian|1||1|
警鐘|けいしょう|Peringatan, alarm|1||2|
堰|せき|Bendung, penghalang aliran air|1||2|
気心|きごころ|Watak, tabiat|1||2|
苦言|くげん|Nasihat pahit, kritik jujur|1||2|
耳慣れる|みみなれる|Terbiasa di telinga, akrab di telinga|1||3|
本筋|ほんすじ|Alur utama, pokok persoalan|1||2|
ひらめき|ひらめき|Kilasan inspirasi, ide yang tiba-tiba muncul|1||2|
編纂|へんさん|Penyusunan buku|1||1|
転向|てんこう|Perubahan, beralih|1||1|
増員|ぞういん|Penambahan personel, penambahan anggota|1||1|
かさむ|かさむ|Menumpuk, membengkak|1||3|
完売|かんばい|Terjual habis|1||1|
補填|ほてん|Menutupi kekurangan dana|1||1|
学説|がくせつ|Teori|1||2|
人件費|じんけんひ|Biaya tenaga kerja, biaya personalia|1||2|
喪|も|Masa berkabung|1||2|
喚起|かんき|Pembangkitan, penggugahan|1||1|
克明|こくめい|Teliti, terperinci|1||8|
植木鉢|うえきばち|Pot bunga|1||2|
医院|いいん|Klinik|2||2|
終息|しゅうそく|Berakhir, mereda sepenuhnya|1||1|
長持ち|ながもち|Tahan lama, awet|1||1|
ジレンマ|じれんま|Kebingungan, dilema|1||2|
単一|たんいつ|Tunggal|1||2|
売れ残る|うれのこる|Tidak laku, tersisa tidak terjual|1||3|
自画自賛|じがじさん|Memuji diri sendiri|1||1|
リストアップ|りすとあっぷ|Pendaftaran, pembuatan daftar|1||1|
生殖|せいしょく|Reproduksi, pembiakan|1||1|
明るみ|あかるみ|Terang-terangan, diketahui publik|1||2|
立ち会い|たちあい|Kehadiran sebagai saksi|1||2|
不平等|ふびょうどう|Ketimpangan|1||8|
滋養|じよう|Makanan, khasiat|1||2|
自然科学|しぜんかがく|Ilmu alam, ilmu pengetahuan alam|1||2|
逃げ腰|にげごし|Sikap ingin menghindar|1||2|
潜水|せんすい|Penyelaman, menyelam|1||1|
変遷|へんせん|Perubahan seiring waktu|1||1|
養分|ようぶん|Makanan, khasiat|1||2|
一新|いっしん|Pemulihan, reformasi|1||2|n1e
着想|ちゃくそう|Ide|1||1|
宝庫|ほうこ|Perbendaharaan|1||2|
見分け|みわけ|Membedakan, pembedaan|1||2|
世俗|せぞく|Dunia fana, masyarakat awam|1||2|
随時|ずいじ|Sewaktu-waktu, setiap saat diperlukan|1||5|
廃業|はいぎょう|Penutupan usaha, gulung tikar|1||1|n1a
発着|はっちゃく|Keberangkatan dan kedatangan|1||1|
俳句|はいく|Haiku|1||2|
しらじら|しらじら|Mulai terang|1||5|
島々|しまじま|Pulau-pulau|1||2|
山林|さんりん|Hutan pegunungan|1||2|
古今|ここん|Dahulu dan sekarang, segala zaman|1||2|
増設|ぞうせつ|Penambahan (fasilitas, perangkat)|1||1|
平屋|ひらや|Rumah satu lantai|1||2|
幹事|かんじ|Koordinator|1||2|
集大成|しゅうたいせい|Puncak pencapaian, kompilasi besar|1||1|
物流|ぶつりゅう|Logistik|1||2|
球状|きゅうじょう|Berbentuk bola|1||2|
取り締まり|とりしまり|Penertiban, penegakan aturan|1||2|
外的|がいてき|Luar|1||8|
立ち返る|たちかえる|Kembali ke titik awal|1||3|
熱帯|ねったい|Daerah tropis|2||2|
自家製|じかせい|Buatan sendiri, buatan rumah|1||2|n1g
汚職|おしょく|Penyuapan, korupsi|1||2|
出題|しゅつだい|Pembuatan soal|1||1|
客層|きゃくそう|Lapisan pelanggan, segmen pengunjung|1||2|
山肌|やまはだ|Permukaan gunung|1||2|
寄与|きよ|Kontribusi, sumbangsih|1||1|
可決|かけつ|Persetujuan atas usul melalui pemungutan suara|1||1|
幼虫|ようちゅう|Jentik|1||2|
がさがさ|がさがさ|Kasar, kering|1||1|
乗り上げる|のりあげる|Naik ke atas (trotoar), kandas|1||3|
カジュアル|かじゅある|Kasual, santai|1||8|
一体全体|いったいぜんたい|Sebenarnya, apa gerangan|1||5|
一次|いちじ|Primer, pertama|1||2|
担い手|にないて|Penanggung jawab, pelaku utama|1||2|
必需品|ひつじゅひん|Barang keperluan, kebutuhan pokok|1||2|
世知辛い|せちがらい|Kerasnya kehidupan|1||10|
株式|かぶしき|Saham|1||2|
深遠|しんえん|Dalam, mendalam|1||2|
不況|ふきょう|Resesi, kemerosotan|1||2|
配送|はいそう|Pengiriman barang|1||1|
薄っぺら|うすっぺら|Tipis, murahan|1||8|
銀杏|いちょう|Pohon ginkgo|1||2|
油絵|あぶらえ|Lukisan cat minyak|1||2|
機関車|きかんしゃ|Lokomotif|1||2|n1c
一辺倒|いっぺんとう|Hanya condong ke satu hal, serba|1||2|
上旬|じょうじゅん|Sepuluh hari pertama bulan, awal bulan|1||2|n1b
水量|すいりょう|Volume air, debit air|1||2|
鶯|うぐいす|Burung pengicau Jepang|1||2|
第一人者|だいいちにんしゃ|Tokoh terkemuka, pakar terdepan|1||2|n1a
もくろむ|もくろむ|Merencanakan diam-diam|1||3|
保温|ほおん|Penahan panas, menjaga kehangatan|1||1|
バブル|ばぶる|Ekonomi gelembung|1||2|
インスピレーション|いんすぴれーしょん|Ilham, inspirasi|1||2|
さじ|さじ|Sendok, sudu|1||2|
底力|そこぢから|Kekuatan terpendam, daya tahan|1||2|
撲滅|ぼくめつ|Pemberantasan|1||1|
アングル|あんぐる|Sudut|1||2|
即する|そくする|Sesuai dengan, berdasarkan|1||14|
直観|ちょっかん|Intuisi|1||1|
別個|べっこ|Lain|1||8|
めど|めど|Prospek, perkiraan (penyelesaian)|1||2|
挙句の果て|あげくのはて|Alhasil|1||9|
対談|たいだん|Dialog, percakapan|1||1|
漁業|ぎょぎょう|Penangkapan ikan|1||2|
同質|どうしつ|Homogen|1||2|
浮き彫り|うきぼり|Tampak jelas, tersorot|1||2|
スライス|すらいす|Potong, kepingan|1||1|
はきはき|はきはき|Dengan jelas dan tegas|1||1|
初頭|しょとう|Awal suatu periode|1||2|
手なずける|てなずける|Menjinakkan|1||3|
編み物|あみもの|Rajutan, kerajinan rajut|1||2|
せこい|せこい|Pelit, berpikiran sempit|1||10|
保全|ほぜん|Pemeliharaan, pengawetan|1||1|
着目|ちゃくもく|Perhatian, fokus|1||1|
雁|がん|Angsa liar|1||2|
力士|りきし|Pesumo|1||2|
養殖|ようしょく|Pembiakan, pemeliharaan|1||1|
誤作動|ごさどう|Gangguan fungsi|1||1|
丹精|たんせい|Kerja keras, jerih payah|1||1|
農耕|のうこう|Pertanian|1||2|
大ざっぱ|おおざっぱ|Secara garis besar|1||8|
練り直す|ねりなおす|Menyusun ulang, merevisi|1||3|
脱退|だったい|Pemisahan|1||1|
落葉|らくよう|Daun gugur|1||1|
留意|りゅうい|Memperhatikan, mengingat dengan saksama|1||1|
救命|きゅうめい|Penyelamatan nyawa|1||2|
焦げ臭い|こげくさい|Berbau hangus|1||10|
視聴|しちょう|Menonton, menyaksikan|1||1|
〜ずくめ|ずくめ|Serba, seluruhnya|1||12|
車中|しゃちゅう|Di dalam kendaraan, di dalam kereta|1||2|
特設|とくせつ|Pendirian khusus|1||1|
防水|ぼうすい|Antiair, tahan air|1||1|
大筋|おおすじ|Ringkasan, sari|1||2|
ほぐれる|ほぐれる|Terurai, terlepas|1||3|
ミュージカル|みゅーじかる|Musikal|1||2|
話半分|はなしはんぶん|Hanya percaya sebagian|1||2|
ひねり出す|ひねりだす|Memeras otak untuk menghasilkan|1||3|
撤廃|てっぱい|Abolisi|1||1|
積極性|せっきょくせい|Sikap proaktif, inisiatif|1||2|
一まとめ|ひとまとめ|Satu kumpulan|1||2|
納期|のうき|Batas waktu pengiriman, tenggat pembayaran|1||2|
共生|きょうせい|Hidup berdampingan|1||1|
漏洩|ろうえい|Kebocoran informasi|1||1|
風土|ふうど|Iklim|1||2|n1g
紫外線|しがいせん|Ultraungu, radiasi ultraviolet|1||2|
えてして|えてして|Sering kali cenderung|1||5|
追究|ついきゅう|Penyelidikan mendalam, pengejaran kebenaran|1||1|
配偶者|はいぐうしゃ|Pasangan, orang tua|1||2|
短編|たんぺん|Cerita pendek, cerpen|1||2|
庭木|にわき|Pohon taman|1||2|
印象づける|いんしょうづける|Meninggalkan kesan|1||3|
エレガント|えれがんと|Elok, bergaya|1||8|
対照|たいしょう|Kontras, perbandingan|2||1|
趨勢|すうせい|Kecenderungan|1||2|
田園|でんえん|Pedesaan, daerah persawahan|1||2|
納入|のうにゅう|Penyerahan barang, penyetoran pembayaran|1||1|
後手|ごて|Kehilangan inisiatif, terlambat bertindak|1||2|
一読|いちどく|Sekali baca|1||1|
起用|きよう|Pengangkatan, penunjukan|1||1|
覆い|おおい|Penutup, pelindung|1||2|
ほどける|ほどける|Terlepas, terurai|1||3|
傷める|いためる|Merusak, mencederai|2||3|
革新|かくしん|Inovasi, reka baru|1||1|
しとやか|しとやか|Molek, lemah lembut|1||8|
貸与|たいよ|Peminjaman|1||1|
ピッチ|ぴっち|Kecepatan, laju|1||2|
郷土|きょうど|Kampung halaman, tanah kelahiran|1||2|
没|ぼつ|Mati, kematian|1||2|
アナログ|あなろぐ|Analog|1||2|
連帯感|れんたいかん|Rasa solidaritas|1||2|
横着|おうちゃく|Kemalasan, keculasan|1||1|
高学年|こうがくねん|Kelas atas sekolah dasar|1||2|
無色|むしょく|Tak berwarna|1||2|
元祖|がんそ|Asli, pelopor|1||2|
後書き|あとがき|Kata penutup, epilog|1||2|n1b
取捨選択|しゅしゃせんたく|Memilah yang perlu diambil atau ditinggalkan|1||1|n1b
転売|てんばい|Penjualan kembali|1||1|
集い|つどい|Pertemuan, perhimpunan|1||2|
取り決める|とりきめる|Menyepakati, menetapkan|1||3|
美意識|びいしき|Rasa estetika, selera keindahan|1||2|
伸縮|しんしゅく|Pemuaian dan penyusutan, elastisitas|1||1|
黒字|くろじ|Surplus, laba|1||2|
朝晩|あさばん|Pagi dan malam|1||2|
紀元前|きげんぜん|Sebelum Masehi (SM)|1||2|
三脚|さんきゃく|Kaki tiga, tripod|1||2|
出馬|しゅつば|Mencalonkan diri (dalam pemilu)|1||1|
受け皿|うけざら|Alas cangkir, piring|1||2|
むしゃくしゃ|むしゃくしゃ|Jengkel tak menentu|1||1|
厳正|げんせい|Adil, keadilan|1||2|
都度|つど|Setiap kali|1||2|
口コミ|くちこみ|Getok tular, dari mulut ke mulut|1||2|
村落|そんらく|Desa, kampung|1||2|
目覚ましい|めざましい|Banyak, hebat|1||10|
血気|けっき|Semangat, minat|1||2|
原価|げんか|Harga pokok, biaya produksi|1||2|
せかせか|せかせか|Tergesa-gesa|1||1|
ベストセラー|べすとせらー|Pelarap, terlaris|1||2|
日替わり|ひがわり|Berganti setiap hari|1||2|
主旨|しゅし|Maksud utama|1||2|
交う|かう|Saling (berpapasan, bersilang)|1||3|
微生物|びせいぶつ|Mikroorganisme|1||2|
哺乳類|ほにゅうるい|Mamalia, hewan menyusui|1||2|
通行止め|つうこうどめ|Penutupan jalan|1||2|n1a
東南|とうなん|Tenggara|1||2|
私事|しじ|Urusan pribadi|1||2|
内陸|ないりく|Daerah pedalaman|1||2|
収支|しゅうし|Pemasukan dan pengeluaran|1||2|
潜在|せんざい|Potensi, keadaan laten|1||1|
波及|はきゅう|Meluas, merembet|1||1|
躍進|やくしん|Kemajuan pesat, lompatan|1||1|
すり減らす|すりへらす|Mengikis, mengaus|1||3|
寄贈|きぞう|Menyumbangkan barang|1||1|
別途|べっと|Terpisah, tersendiri|1||2|
憩い|いこい|Beristirahat, istirahat|1||2|
ターミナル|たーみなる|Terminal|1||2|
発病|はつびょう|Timbulnya penyakit|1||1|
ジャーナリズム|じゃーなりずむ|Jurnalisme, kewartawanan|1||2|
啓蒙|けいもう|Pencerahan, penyuluhan|1||1|
風当たり|かぜあたり|Kritik keras, tekanan dari orang lain|1||2|
複写|ふくしゃ|Salin|1||1|
先取り|さきどり|Menerima lebih dulu|1||1|
レート|れーと|Kurs, tarif|1||2|
仕分け|しわけ|Klasifikasi, penggolongan|1||1|
どける|どける|Memindahkan ke samping|1||3|
濃淡|のうたん|Gradasi gelap-terang, intensitas|1||2|
月刊|げっかん|Terbitan bulanan|1||2|
照会|しょうかい|Penyelidikan, pertanyaan|1||1|
習熟|しゅうじゅく|Kemahiran, keahlian|1||1|
振興|しんこう|Upaya memajukan, pengembangan|2||1|
役柄|やくがら|Peranan|1||2|
ルーズ|るーず|Ceroboh, lalai|1||8|
実話|じつわ|Kisah nyata|1||2|
魚類|ぎょるい|Ikan|1||2|
保守|ほしゅ|Konservatisme|1||1|
プログラミング|ぷろぐらみんぐ|Pemrograman|1||1|
緊密|きんみつ|Erat, dekat|1||2|
異色|いしょく|Luar biasa, hebat|1||2|
雪景色|ゆきげしき|Pemandangan salju|1||2|
誘致|ゆうち|Menarik (investasi/pabrik), mengundang|1||1|
檜|ひのき|Pohon cemara hinoki|1||2|
物産|ぶっさん|Hasil bumi, produk daerah|1||2|
室温|しつおん|Suhu ruangan|1||2|
すすぐ|すすぐ|Membilas, berkumur|1||3|
目次|もくじ|Daftar isi|1||2|
現職|げんしょく|Jabatan saat ini, petahana|1||2|
即断|そくだん|Keputusan seketika|1||1|
めきめき|めきめき|Maju dengan pesat|1||5|
是正|ぜせい|Teguran, pembetulan|1||1|
渡り鳥|わたりどり|Burung migran, burung yang bermigrasi|1||2|
モダン|もだん|Baru, modern|1||8|
生育|せいいく|Perkembangan, pertumbuhan|1||1|
雷雨|らいう|Badai petir, badai guntur|1||2|
充足|じゅうそく|Pemenuhan, kecukupan|1||1|
年賀状|ねんがじょう|Kartu ucapan tahun baru|1||2|
へま|へま|Kesalahan konyol|1||8|
ラグビー|らぐびー|Rugbi|1||2|
英文|えいぶん|Teks bahasa Inggris, kalimat bahasa Inggris|1||2|
株主|かぶぬし|Pemegang saham|1||2|
ほど近い|ほどちかい|Cukup dekat|1||10|
ばね|ばね|Pegas, per|1||2|
ナルシスト|なるしすと|Orang narsistik|1||2|
決裁|けっさい|Kebenaran, keizinan|1||1|
キャビネット|きゃびねっと|Kabinet|1||2|
特産|とくさん|Produk khas daerah|1||2|
内実|ないじつ|Keadaan sebenarnya, kenyataan|1||2|
原文|げんぶん|Teks asli|1||2|
最たる|さいたる|Paling menonjol, terutama|1||7|
先年|せんねん|Beberapa tahun lalu|1||2|
試算|しさん|Perhitungan percobaan, estimasi|1||1|
ヨット|よっと|Kapal pesiar, kapal layar|1||2|
落選|らくせん|Kalah pemilihan, gagal terpilih|1||1|
親元|おやもと|Rumah orang tua|1||2|
羽ばたく|はばたく|Mengepakkan sayap|1||3|
ボーイフレンド|ぼーいふれんど|Kekasih, jejaka|1||2|
孵る|かえる|Menetas|1||3|
誤謬|ごびゅう|Kekeliruan logika|1||2|
岐路|きろ|Persimpangan|1||2|
骨董|こっとう|Barang antik|1||2|
饗宴|きょうえん|Pesta|1||2|
投球|とうきゅう|Lemparan bola, pitching|1||1|
迎合|げいごう|Menjilat, mengikuti kehendak orang|1||1|
おおかみ|おおかみ|Serigala|1||2|
雨上がり|あめあがり|Setelah hujan reda|1||2|
下請け|したうけ|Subkontraktor|1||1|
自戒|じかい|Peringatan terhadap diri sendiri|1||1|
立ち退く|たちのく|Mengosongkan tempat, pindah|1||3|
近海|きんかい|Laut dekat pantai, perairan pantai|1||2|
明示|めいじ|Pernyataan jelas, penjelasan eksplisit|1||1|
定説|ていせつ|Teori mapan, pendapat yang diterima umum|1||2|
勤まる|つとまる|Sanggup menjalankan tugas|1||3|
スローガン|すろーがん|Slogan|1||2|
所蔵|しょぞう|Menyimpan, ada|1||1|
紛糾|ふんきゅう|Perselisihan rumit, perdebatan sengit|1||1|
よそ見|よそみ|Menoleh ke arah lain|1||1|
旧来|きゅうらい|Tradisional, sejak dahulu|1||2|
滑走|かっそう|Meluncur, menyorong|1||1|
臨床|りんしょう|Klinis|1||2|
山里|やまざと|Desa pegunungan|1||2|
明暗|めいあん|Terang dan gelap|1||2|
予断|よだん|Penilaian sebelum fakta lengkap|1||1|
テナント|てなんと|Penyewa|1||2|
それゆえ|それゆえ|Jadi, kemudian|1||11|
底意地|そこいじ|Watak asli, niat tersembunyi|1||2|
小心|しょうしん|Pengecut|1||8|
いわんや|いわんや|Apalagi, terlebih lagi|1||5|
盆踊り|ぼんおどり|Tarian Obon|1||2|
寄る辺|よるべ|Tempat bergantung|1||2|
適量|てきりょう|Takaran yang pas, jumlah secukupnya|1||2|
兼ね合い|かねあい|Keseimbangan antarfaktor|1||2|
名曲|めいきょく|Mahakarya|1||2|
脱税|だつぜい|Pengemplangan pajak, penggelapan pajak|1||1|
踏襲|とうしゅう|Mengikuti, meneruskan (pendahulu)|1||1|
抱負|ほうふ|Keinginan, hasrat|1||2|
光芒|こうぼう|Berkas sinar|1||2|
所得|しょとく|Penghasilan, pendapatan|1||2|
巨匠|きょしょう|Maestro|1||2|
愛読|あいどく|Gemar membaca|1||1|
労苦|ろうく|Kerja keras, jerih payah|1||2|
設問|せつもん|Pertanyaan (soal)|1||1|
差し替える|さしかえる|Bertukar, menukar|1||3|
若年|じゃくねん|Pemuda|1||2|
架け橋|かけはし|Jembatan penghubung|1||2|
放し飼い|はなしがい|Pemeliharaan lepas, pelepasliaran hewan|1||2|
立ち戻る|たちもどる|Kembali, balik|1||3|
過熱|かねつ|Panas berlebih|1||1|
チャーミング|ちゃーみんぐ|Menarik, menawan|1||8|
抜粋|ばっすい|Kutipan pilihan|1||1|
世界遺産|せかいいさん|Situs Warisan Dunia|1||2|
音読|おんどく|Membaca dengan suara keras|1||1|
血行|けっこう|Peredaran, peredaran darah|1||2|
紙くず|かみくず|Sampah kertas, serpihan kertas|1||2|
連帯|れんたい|Kekompakan, kesetiakawanan|1||1|
書き入れる|かきいれる|Menuliskan, mengisi|1||3|
若木|わかぎ|Bibit|1||2|
再考|さいこう|Pertimbangan ulang|1||1|
往年|おうねん|Masa lalu, tahun-tahun silam|1||2|
起業|きぎょう|Merintis usaha, memulai bisnis|1||1|
眉を顰める|まゆをひそめる|Mengernyitkan alis|1||9|
はけ口|はけぐち|Tempat pelampiasan emosi|1||2|
分化|ぶんか|Pengkhususan, spesialisasi|1||1|
活性|かっせい|Keaktifan, aktivitas biologis|1||2|
計上|けいじょう|Pencantuman dalam anggaran|1||1|
散在|さんざい|Tersebar, berserakan di sana-sini|1||1|
後援|こうえん|Sokongan, pendukung|1||1|n1c
虫食い|むしくい|Dimakan ulat, berlubang digerogoti serangga|1||2|
やり通す|やりとおす|Menuntaskan|1||3|
法人|ほうじん|Badan hukum|1||2|
水温|すいおん|Suhu air|1||2|
骨折る|ほねおる|Berusaha keras, bersusah payah|1||3|
産卵|さんらん|Bertelur, pemijahan|1||1|
ぬか喜び|ぬかよろこび|Kegembiraan yang sia-sia|1||1|
乱用|らんよう|Penyalahgunaan|1||1|
固形|こけい|Padatan|1||2|
ねばねば|ねばねば|Lengket, kental|1||1|
すけべ|すけべ|Genit, mesum|1||2|
採算|さいさん|Keuntungan, perhitungan laba rugi|1||2|
古都|こと|Kota kuno, ibu kota lama|1||2|
ピント|ぴんと|Fokus|1||2|
そぎ落とす|そぎおとす|Memangkas bagian berlebih|1||3|
猛暑|もうしょ|Cuaca sangat panas, gelombang panas|1||2|
湿地|しっち|Paya, rawa|1||2|
書き手|かきて|Pengarang, penulis|1||2|
一律|いちりつ|Tetap, sama|1||2|
煩雑|はんざつ|Rumit, kompleks|1||2|
心ない|こころない|Tidak berperasaan|1||10|
交配|こうはい|Perkawinan silang, penyilangan|1||1|
字幕|じまく|Teks, subjudul|1||2|
普遍|ふへん|Universal, umum|1||2|
決算|けっさん|Penutupan buku, laporan keuangan|1||1|
不人気|ふにんき|Tidak populer|1||8|
出土|しゅつど|Penggalian arkeologi|1||1|
積み木|つみき|Balok susun, balok mainan|1||2|
清書|せいしょ|Salinan bersih|1||1|
分業|ぶんぎょう|Pembagian kerja|1||1|
未然|みぜん|Sebelum terjadi|1||2|
着色|ちゃくしょく|Warna, mewarnai|1||1|
遊泳|ゆうえい|Berenang, renang|1||1|
製本|せいほん|Penjilidan buku|1||1|
陶芸|とうげい|Keramik|1||2|
熟慮|じゅくりょ|Pertimbangan matang|1||1|
賞味|しょうみ|Menikmati cita rasa|1||1|
内的|ないてき|Bersifat internal, batiniah|1||8|
寄席|よせ|Gedung pertunjukan hiburan (rakugo dll.)|1||2|
論拠|ろんきょ|Dasar argumen|1||2|
過不足|かふそく|Kelebihan dan kekurangan|1||2|
箇条書き|かじょうがき|Poin-poin, daftar butir|1||2|
書体|しょたい|Jenis huruf, gaya tulisan|1||2|
伸びやか|のびやか|Bebas, santai|1||8|
業種|ぎょうしゅ|Jenis usaha, sektor industri|1||2|
税率|ぜいりつ|Tarif pajak|1||2|
表象|ひょうしょう|Representasi|1||1|
酷評|こくひょう|Celaan, kecaman|1||1|
試行|しこう|Uji|1||1|
ゆりかご|ゆりかご|Buaian|1||2|
増税|ぞうぜい|Kenaikan pajak|1||1|
土器|どき|Tembikar|1||2|
考古学|こうこがく|Arkeologi, ilmu purbakala|1||2|
自説|じせつ|Pendapat sendiri|1||2|
廃棄物|はいきぶつ|Sampah, limbah|1||2|
ソフトウエア|そふとうえあ|Perangkat lunak|1||2|
ハイライト|はいらいと|Sorotan, bagian terbaik|1||2|
小惑星|しょうわくせい|Asteroid, planetoid|1||2|
常勝|じょうしょう|Tak terkalahkan, selalu menang|1||1|
放牧|ほうぼく|Menggembalakan ternak|1||1|
洋画|ようが|Film Barat, lukisan bergaya Barat|1||2|
グローバル|ぐろーばる|Global, mendunia|1||8|
可否|かひ|Boleh tidaknya, layak tidaknya|1||2|
品数|しなかず|Jumlah jenis barang, ragam barang|1||2|
政争|せいそう|Perebutan kekuasaan politik, pertikaian politik|1||2|
山腹|さんぷく|Lereng gunung|1||2|
物真似|ものまね|Peniruan tingkah laku|1||1|
校正|こうせい|Koreksi naskah cetak|1||1|
実生活|じっせいかつ|Kehidupan nyata|1||2|
供与|きょうよ|Memberi, memberikan|1||1|
投書|とうしょ|Surat pembaca|1||1|
ダイビング|だいびんぐ|Penyelaman|1||1|
販路|はんろ|Pasar, saluran penjualan|1||2|
甲虫|こうちゅう|Kumbang|1||2|
全盛|ぜんせい|Masa kejayaan, puncak kemakmuran|1||2|
割り当て|わりあて|Alokasi, jatah|1||2|
修養|しゅうよう|Pembinaan diri|1||1|
有毒|ゆうどく|Beracun|1||8|
裏付ける|うらづける|Membenarkan, mendukung|1||3|
低迷|ていめい|Kelesuan, stagnasi|1||1|
傾聴|けいちょう|Mendengarkan dengan saksama|1||1|
千変万化|せんぺんばんか|Perubahan tak terhitung|1||1|n1g
文化財|ぶんかざい|Benda cagar budaya, warisan budaya|1||2|n1g
回顧|かいこ|Meninjau kembali masa lalu|1||1|
山積|さんせき|Menumpuk, bertumpuk|1||1|
耳目|じもく|Mata dan telinga|1||2|
二者択一|にしゃたくいつ|Memilih salah satu dari dua|1||2|n1b
さもしい|さもしい|Picik, tamak|1||10|
出展|しゅってん|Berpartisipasi dalam pameran|1||1|
リネン|りねん|Linen|1||2|
死語|しご|Bahasa mati|1||2|
県立|けんりつ|Milik prefektur, dikelola prefektur|1||2|
セルフ|せるふ|Swalayan|1||13|
ともすると|ともすると|Bisa jadi, cenderung|1||5|
為替|かわせ|Wesel, kurs mata uang|1||2|
意欲的|いよくてき|Penuh semangat, termotivasi|1||8|n1d
蒸気機関車|じょうききかんしゃ|Lokomotif uap|1||2|n1c
概略|がいりゃく|Ringkasan, sari|1||2|
移り変わり|うつりかわり|Perubahan, penukaran|1||2|
濾過|ろか|Filtrasi|1||1|
賃貸|ちんたい|Penyewaan, menyewakan|1||1|
客観性|きゃっかんせい|Objektivitas|1||2|n1g
税関|ぜいかん|Kantor pabean|1||2|
主体性|しゅたいせい|Kemandirian, inisiatif|1||2|
殺菌|さっきん|Sterilisasi|1||1|
過密|かみつ|Kepadatan berlebih, kepadatan|1||2|
数え上げる|かぞえあげる|Menyebut satu per satu|1||3|
正味|しょうみ|Bersih (berat, jumlah)|1||2|
拾い物|ひろいもの|Kemewahan, keuntungan|1||2|
組み入れる|くみいれる|Memasukkan, menggabungkan|1||3|
終止符|しゅうしふ|Akhir, penutup|1||2|n1b
滑り出し|すべりだし|Permulaan, asal|1||2|
県外|けんがい|Luar prefektur|1||2|
差額|さがく|Selisih, perbedaan harga|1||2|
内在|ないざい|Imanen|1||1|
ひずみ|ひずみ|Ketegangan|1||2|
埋め合わせる|うめあわせる|Menebus, mengimbangi|1||3|
作詞|さくし|Penulisan lirik|1||1|
裏目|うらめ|Hasil sebaliknya dari yang diharapkan|1||2|
軟体動物|なんたいどうぶつ|Moluska|1||2|
夏季|かき|Musim panas|1||2|
寒冷|かんれい|Dingin, sejuk|1||2|
消費税|しょうひぜい|Pajak konsumsi|1||2|
消印|けしいん|Cap pos|1||2|
光熱費|こうねつひ|Biaya listrik dan gas, biaya utilitas|1||2|
師走|しわす|Desember|1||2|
不可分|ふかぶん|Tak terpisahkan|1||8|
かす|かす|Ampas, endapan|1||2|
取り交わす|とりかわす|Saling bertukar dokumen atau janji|1||3|n1a
埋め立てる|うめたてる|Mereklamasi, menimbun|1||3|
骨折り|ほねおり|Jerih payah|1||2|
社会科学|しゃかいかがく|Ilmu pengetahuan sosial, ilmu sosial|1||2|
色眼鏡|いろめがね|Prasangka, kacamata berwarna|1||2|
名詞|めいし|Kata benda, nomina|3||2|
知ったかぶり|しったかぶり|Pura-pura tahu, sok tahu|1||2|
野放図|のほうず|Liar, tak terkendali|1||8|
動的|どうてき|Dinamis|1||8|
後発|こうはつ|Berangkat belakangan, pendatang belakangan|1||1|n1e
通説|つうせつ|Pendapat umum, teori yang diterima|1||2|
たわいない|たわいない|Bodoh, konyol|1||10|
織り成す|おりなす|Mengarang, menjalin|1||3|
場当たり|ばあたり|Asal-asalan|1||2|
ごつん|ごつん|Bunyi benturan keras|1||5|
読み物|よみもの|Bacaan|1||2|
一端|いったん|Keratan, bagian|1||2|
弁論|べんろん|Debat, pidato argumentatif|1||1|
ばらつき|ばらつき|Variasi, ketidakseragaman|1||2|
議事|ぎじ|Sidang, jalannya rapat|1||2|n1a
採択|さいたく|Penerimaan usul secara resmi|1||1|n1b
雑食|ざっしょく|Omnivora, pemakan segala|1||1|
滞納|たいのう|Tunggakan, penundaan pembayaran|1||1|
類型|るいけい|Tipe, kategori|1||2|
民話|みんわ|Cerita rakyat|1||2|
ナノ|なの|Nano-|1||9|
球根|きゅうこん|Umbi lapis|1||2|
凶作|きょうさく|Gagal panen, panen buruk|1||2|
事典|じてん|Ensiklopedia|1||2|
空疎|くうそ|Kosong, tanpa isi|1||8|
田植え|たうえ|Menanam padi|1||2|
債務|さいむ|Utang, kewajiban pembayaran|1||2|
換言|かんげん|Dengan kata lain|1||1|
脚光を浴びる|きゃっこうをあびる|Menjadi sorotan|1||9|
ボンベ|ぼんべ|Tabung gas|1||2|
飼料|しりょう|Pakan ternak|1||2|
随筆|ずいひつ|Esai|1||2|
字体|じたい|Fon|2||2|
サバンナ|さばんな|Padang rumput, sabana|1||2|
レジャー|れじゃー|Masa senggang, senggang|1||2|
カーナビ|かーなび|Navigasi mobil|1||2|
履修|りしゅう|Mengambil mata kuliah, menyelesaikan kursus|1||1|
紀元|きげん|Awal suatu penanggalan|1||2|
既定|きてい|Yang sudah ditetapkan|1||2|
継ぎ足す|つぎたす|Menambahkan sedikit demi sedikit|1||3|
原案|げんあん|Rancangan awal, usul asli|1||2|
素地|そじ|Dasar, fondasi|1||2|
頭打ち|あたまうち|Mencapai puncak, mentok|1||2|
畜産|ちくさん|Beternak, peternakan|1||2|
専心|せんしん|Mencurahkan perhatian sepenuhnya|1||1|
質疑|しつぎ|Tanya jawab, pengajuan pertanyaan|1||1|
大台|おおだい|Angka batas, tonggak (jumlah)|1||2|
しいたけ|しいたけ|Jamur shiitake|1||2|
成虫|せいちゅう|Imago|1||2|
褒めたたえる|ほめたたえる|Memuji setinggi langit|1||3|
からっと|からっと|Kering dan cerah|1||5|
書式|しょしき|Format penulisan, formulir|1||2|
多岐|たき|Beragam, bermacam-macam|1||2|
合理化|ごうりか|Rasionalisasi, sistematisasi|1||1|n1d
エッセンス|えっせんす|Inti sari, ekstrak|1||2|
風物|ふうぶつ|Ciri khas suatu tempat atau musim|1||2|
地質|ちしつ|Kondisi geologi, geologi|1||2|n1g
定職|ていしょく|Pekerjaan tetap|1||2|
ガイドライン|がいどらいん|Panduan, garis panduan|1||2|
史料|しりょう|Bahan sejarah, sumber sejarah|1||2|
意表|いひょう|Kejutan|1||2|
はう|はう|Merangkak|1||3|
襲いかかる|おそいかかる|Menerkam, menyerang tiba-tiba|1||3|
行間|ぎょうかん|Spasi antarbaris, di antara baris|1||2|
原油|げんゆ|Minyak mentah|1||2|
思うに|おもうに|Menurut hemat saya|1||5|
形質|けいしつ|Ciri, sifat organisme|1||2|
指向|しこう|Orientasi, arah|1||1|
月謝|げっしゃ|Uang kursus bulanan|1||2|
嵩張る|かさばる|Memakan tempat|1||3|
牧畜|ぼくちく|Peternakan|1||2|
植生|しょくせい|Pertanaman, vegetasi|1||2|
自筆|じひつ|Tulisan tangan sendiri|1||2|
老木|ろうぼく|Pohon tua|1||2|
裏話|うらばなし|Kisah di balik layar, cerita orang dalam|1||2|
乗り降り|のりおり|Naik dan turun (kendaraan)|1||1|
気運|きうん|Kecenderungan, momentum|1||2|
可視|かし|Keterlihatan, dapat dilihat|1||2|
クーポン|くーぽん|Voucer|1||2|
改定|かいてい|Perubahan, penyesuaian|1||1|n1f
交付|こうふ|Penerbitan, penyerahan|1||1|
原生林|げんせいりん|Hutan primer, hutan perawan|1||2|
時価|じか|Harga, bayaran|1||2|
論証|ろんしょう|Bukti|1||1|
コンタクトレンズ|こんたくとれんず|Lensa kontak|1||2|
頑迷|がんめい|Keras kepala, sulit menerima pandangan lain|1||2|
博学|はくがく|Berpengetahuan luas|1||8|
とりわけ|とりわけ|Lebih-lebih|1||5|
ゆかり|ゆかり|Pertalian, kaitan|1||2|
沽券|こけん|Kehormatan|1||2|
地殻|ちかく|Kerak, kulit bumi|1||2|
型どおり|かたどおり|Sesuai pola biasa|1||8|
大学院生|だいがくいんせい|Mahasiswa pascasarjana|1||2|
シニア|しにあ|Senior, lansia|1||2|
提起|ていき|Pengajuan (masalah), pengangkatan isu|1||1|
セールスマン|せーるすまん|Penjaja, penjual|1||2|
夏至|げし|Titik balik matahari musim panas|1||2|
鋳型|いがた|Cetakan, acuan|1||2|
前略|ぜんりゃく|Pembuka surat singkat|1||1|
ベビーカー|べびーかー|Kereta bayi|1||2|
ないがしろ|ないがしろ|Kelalaian, mengabaikan|1||8|
包括|ほうかつ|Mencakup, merangkum|1||1|
絶版|ぜっぱん|Habis cetak, tidak dicetak lagi|1||2|
不適|ふてき|Tidak cocok, tidak pantas|1||8|
止め|とめ|Penghentian|1||2|
冬至|とうじ|Titik balik matahari musim dingin|1||2|
列島|れっとう|Kepulauan|1||2|
キャッチフレーズ|きゃっちふれーず|Slogan, frasa penarik perhatian|1||2|
零細|れいさい|Berskala sangat kecil|1||8|
保育|ほいく|Pengasuhan anak, penitipan anak|1||1|
月間|げっかん|Bulan|1||2|
行楽|こうらく|Lawatan, pengembaraan|1||2|
製紙|せいし|Pembuatan kertas|1||2|
種まき|たねまき|Menabur benih|1||1|
乳幼児|にゅうようじ|Bayi dan balita|1||2|
独り歩き|ひとりあるき|Berjalan sendiri tanpa kendali|1||1|n1g
どじ|どじ|Kecerobohan|1||8|
就業|しゅうぎょう|Kerja, pekerjaan|1||1|
先述|せんじゅつ|Yang disebut di atas|1||1|
論旨|ろんし|Pokok argumen|1||2|
情報公開|じょうほうこうかい|Keterbukaan informasi|1||2|
開校|かいこう|Pembukaan sekolah|1||1|
啓発|けいはつ|Pencerahan, penyuluhan|1||1|
山並み|やまなみ|Deretan pegunungan|1||2|
一役|ひとやく|Peran, sumbangsih|1||2|
内省|ないせい|Introspeksi|1||1|
欠勤|けっきん|Absen kerja|1||1|
先々週|せんせんしゅう|Dua minggu lalu|1||2|
手始め|てはじめ|Permulaan, awal|1||2|
振幅|しんぷく|Amplitudo|1||2|
概論|がいろん|Pendahuluan, introduksi|1||1|
鵜呑み|うのみ|Menelan mentah-mentah, menerima tanpa berpikir kritis|1||2|
書き取る|かきとる|Menuliskan, mentranskripsikan|1||3|
十人十色|じゅうにんといろ|Setiap orang punya selera atau pendapat berbeda|1||2|
督促|とくそく|Mendesak, meminta|1||1|
転回|てんかい|Perubahan arah, berputar|1||1|
外貨|がいか|Valuta asing|1||2|
来春|らいしゅん|Musim semi tahun depan|1||2|
知り抜く|しりぬく|Mengetahui seluk-beluk|1||3|
大過|たいか|Kesalahan besar|1||2|
世評|せひょう|Reputasi|1||2|
画一的|かくいつてき|Seragam, tanpa variasi|1||8|
対称|たいしょう|Simetris|1||2|
独創|どくそう|Orisinalitas, keaslian|1||1|
年俸|ねんぽう|Gaji tahunan|1||2|
無免許|むめんきょ|Tanpa izin resmi|1||2|
栄冠|えいかん|Kemuliaan, keagungan|1||2|
ディスカッション|でぃすかっしょん|Diskusi, pembahasan|1||1|
調練|ちょうれん|Berlatih, latihan|1||1|
振り向ける|ふりむける|Mengarahkan, mengalokasikan|1||3|
漁場|ぎょじょう|Daerah penangkapan ikan|1||2|
農林|のうりん|Pertanian dan kehutanan|1||2|
器材|きざい|Peralatan dan bahan|1||2|
ばてる|ばてる|Kehabisan tenaga|1||3|
前頭葉|ぜんとうよう|Lobus frontal|1||2|
誌面|しめん|Halaman majalah|1||2|
解かす|とかす|Melarutkan|1||3|
濾す|こす|Menyaring cairan|1||3|
簡便|かんべん|Mudah, senang|1||8|
伸べる|のべる|Membentangkan|1||3|
市議会|しぎかい|Dewan kota|1||2|
積み立てる|つみたてる|Menabung atau menyisihkan secara berkala|1||3|
衝動買い|しょうどうがい|Pembelian impulsif, belanja impulsif|1||1|
偏狭|へんきょう|Sempit, terbatas|1||2|
沈下|ちんか|Penurunan tanah, penyusutan|1||1|
論説|ろんせつ|Tajuk rencana, artikel opini|1||1|
速読|そくどく|Membaca cepat|1||1|
かもめ|かもめ|Burung camar|1||2|
過疎|かそ|Depopulasi|1||2|
根差す|ねざす|Berakar pada|1||3|
深化|しんか|Pendalaman, menjadi lebih mendalam|1||1|
暗然|あんぜん|Suram, putus asa|1||5|
憩う|いこう|Beristirahat|1||3|
退会|たいかい|Keluar dari keanggotaan, berhenti berlangganan|1||1|
割り引く|わりびく|Memberi diskon, mengurangi harga|1||3|
がみがみ|がみがみ|Mengomel terus-menerus|1||5|
社会保障|しゃかいほしょう|Jaminan sosial|1||2|
のけ者|のけもの|Paria|1||2|
用足し|ようたし|Keperluan, urusan (pergi mengurus)|1||2|n1a
修飾|しゅうしょく|Pewatasan makna, hiasan|1||1|
開園|かいえん|Pembukaan taman (kebun binatang, taman kanak-kanak)|1||1|
聞きつける|ききつける|Mendengar kabar, mendengar|1||3|
くみ上げる|くみあげる|Memompa ke atas|1||3|
プラスアルファ|ぷらすあるふぁ|Tambahan, sesuatu yang lebih|1||2|
言語学|げんごがく|Linguistik, ilmu bahasa|1||2|
欠航|けっこう|Pembatalan penerbangan atau pelayaran|1||1|
氷山の一角|ひょうざんのいっかく|Puncak gunung es|1||9|
現住所|げんじゅうしょ|Alamat saat ini|1||2|n1a
マスメディア|ますめでぃあ|Media massa|1||2|
冬山|ふゆやま|Gunung musim dingin|1||2|
しんなり|しんなり|Lemas dan lentur|1||1|
冬枯れ|ふゆがれ|Tanaman layu saat musim dingin|1||2|
暗礁|あんしょう|Hambatan tak terduga, jalan buntu|1||2|
通念|つうねん|Pandangan umum|1||2|
送り先|おくりさき|Alamat tujuan, penerima|1||2|
サラダ油|さらだゆ|Minyak salad, minyak sayur|1||2|
厚生|こうせい|Kesejahteraan, kesehatan masyarakat|1||2|
トピック|とぴっく|Topik, tema|1||2|
両極|りょうきょく|Kedua kutub|1||2|
盲導犬|もうどうけん|Anjing penuntun tunanetra|1||2|
創意|そうい|Gagasan orisinal, kreativitas|1||2|
コンスタント|こんすたんと|Stabil, konsisten|1||8|
南半球|みなみはんきゅう|Belahan bumi selatan|1||2|
人為|じんい|Buatan manusia, perbuatan manusia|1||2|
自任|じにん|Menganggap diri sebagai|1||1|
愛顧|あいこ|Dukungan, langganan|1||2|
老朽|ろうきゅう|Keburukan, kebobrokan|1||1|
十二支|じゅうにし|Dua belas shio|1||2|
助成|じょせい|Bantuan, subsidi|1||1|
新奇|しんき|Baru, segar|1||8|
強迫|きょうはく|Paksaan|1||1|
外来種|がいらいしゅ|Spesies asing, spesies introduksi|1||2|
貧富|ひんぷ|Kaya dan miskin|1||2|
パーソナル|ぱーそなる|Pribadi, personal|1||8|
減税|げんぜい|Pemotongan pajak, pengurangan pajak|1||1|
水墨画|すいぼくが|Lukisan tinta|1||2|
風合い|ふうあい|Tekstur, tenunan|1||2|
誤植|ごしょく|Saltik, kesalahan pengetikkan|1||2|
類人猿|るいじんえん|Kera|1||2|
抽象化|ちゅうしょうか|Abstraksi|1||1|
もっともらしい|もっともらしい|Masuk akal, tampak meyakinkan|1||10|
植え替える|うえかえる|Memindahkan dan menanam kembali|1||3|
添加|てんか|Penambahan bahan|1||1|
遊山|ゆさん|Tamasya, pelesir|1||2|
空論|くうろん|Teori kosong, teori belaka|1||2|
人間ドック|にんげんどっく|Pemeriksaan kesehatan menyeluruh|1||2|
記名|きめい|Penandatanganan, penulisan nama|1||1|
ウエイト|うえいと|Bobot, penekanan|1||2|
絶え間|たえま|Gangguan, jeda|1||2|
日なた|ひなた|Tempat terkena sinar matahari|1||2|
送別|そうべつ|Perpisahan, pelepasan|1||1|
大便|だいべん|Tinja, tai|1||2|
校閲|こうえつ|Penyuntingan naskah|1||1|
就学|しゅうがく|Masuk sekolah, bersekolah|1||1|
表面張力|ひょうめんちょうりょく|Tegangan permukaan|1||2|
継ぎ|つぎ|Tampung, tampal|1||2|
愛護|あいご|Perlindungan penuh kasih, pelestarian|1||1|
黙読|もくどく|Membaca dalam hati|1||1|
酪農|らくのう|Peternakan sapi perah|1||2|
一本調子|いっぽんぢょうし|Membosankan, menjemukan|1||8|n1f
文筆|ぶんぴつ|Tulis, tulisan|1||2|
埋蔵|まいぞう|Kandungan di bawah tanah, deposit|1||1|
再選|さいせん|Pemilihan kembali|1||1|
錬磨|れんま|Pengasahan keterampilan|1||1|
畳み込む|たたみこむ|Melipat ke dalam|1||3|
痩せ衰える|やせおとろえる|Menjadi kurus dan lemah|1||3|
白書|はくしょ|Buku putih|1||2|
平年|へいねん|Tahun biasa (bukan kabisat)|1||2|
座談会|ざだんかい|Simposium|1||2|
棲み分け|すみわけ|Pembagian habitat|1||2|
用量|ようりょう|Dosis, takaran|1||2|
直営|ちょくえい|Pengelolaan langsung|1||1|
サイエンス|さいえんす|Ilmu, ilmu pengetahuan|1||2|
てんてこ舞い|てんてこまい|Kewalahan karena sibuk|1||2|
自発|じはつ|Kespontanan|1||2|
資本金|しほんきん|Modal, kapital|1||2|n1a
円高|えんだか|Yen menguat|1||2|
自主規制|じしゅきせい|Pembatasan diri, swasensor|1||2|
性善説|せいぜんせつ|Pandangan bahwa manusia pada dasarnya baik|1||2|
怒りっぽい|おこりっぽい|Mudah marah|1||10|
返送|へんそう|Pengiriman kembali|1||1|
高気圧|こうきあつ|Tekanan udara tinggi|1||2|
力点|りきてん|Tekanan, tekan|1||2|
付加|ふか|Penambahan|1||2|
屈従|くつじゅう|Ketundukan|1||1|
筋立て|すじだて|Plot, alur cerita|1||2|
読了|どくりょう|Selesai membaca|1||1|
功罪|こうざい|Jasa dan kesalahan|1||2|
概観|がいかん|Ringkasan, sari|1||1|
拙著|せっちょ|Buku saya (rendah hati)|1||2|
横ばい|よこばい|Stagnan, mendatar (harga dsb.)|1||2|
直送|ちょくそう|Pengiriman langsung|1||1|
厳寒|げんかん|Dingin yang menusuk|1||2|
成育|せいいく|Perkembangan, pertumbuhan|1||1|
在職|ざいしょく|Masa menjabat, masih aktif bekerja|1||1|
新説|しんせつ|Teori baru|1||2|
孵す|かえす|Menetaskan telur|1||3|
デフレ|でふれ|Deflasi|1||2|
分明|ぶんめい|Jelas, nyata|1||8|
官公庁|かんこうちょう|Kantor pemerintah, instansi pemerintah|1||2|
びしばし|びしばし|Dengan tegas tanpa toleransi|1||5|
呈示|ていじ|Memperlihatkan, menunjukkan dokumen|1||1|
ずれ込む|ずれこむ|Tertunda, molor|1||3|
急進|きゅうしん|Kemajuan pesat, radikal|1||1|
聴講|ちょうこう|Mengikuti kuliah, mendengarkan kuliah|1||1|
厳冬|げんとう|Puncak musim dingin|1||2|
書評|しょひょう|Resensi buku|1||2|
栄養士|えいようし|Ahli gizi, pakar gizi|1||2|
古〜|ふる|Lama, bekas|1||13|
知名|ちめい|Terkenal|1||2|
季節風|きせつふう|Angin muson|1||2|
飯炊き|めしたき|Menanak nasi|1||2|
コンセンサス|こんせんさす|Konsensus, kesepakatan|1||2|
地域社会|ちいきしゃかい|Masyarakat setempat, komunitas lokal|1||2|n1a
仏閣|ぶっかく|Kuil Buddha|1||2|
外来語|がいらいご|Kata serapan|1||2|
豚カツ|とんかつ|Irisan babi goreng tepung|1||2|
漁獲|ぎょかく|Hasil tangkapan ikan, penangkapan ikan|1||2|
悪玉|あくだま|Penjahat, bangsat|1||2|
マルチタスク|まるちたすく|Mengerjakan beberapa tugas sekaligus|1||2|
漁民|ぎょみん|Nelayan, penjala|1||2|
図表|ずひょう|Diagram|1||2|
両用|りょうよう|Kegunaan ganda, dua fungsi|1||1|
話しぶり|はなしぶり|Cara bicara, gaya bicara|1||2|
理屈っぽい|りくつっぽい|Suka berdebat, bertele-tele|1||10|
原生|げんせい|Primitif, asli|1||2|
恒常|こうじょう|Kemantapan, ketetapan|1||2|
配付|はいふ|Menyebarkan, membagi|1||1|
発話|はつわ|Ujaran, ucapan|1||1|
生起|せいき|Terjadi, peristiwa|1||1|
粒状|りゅうじょう|Berbutir, granular|1||2|
集中豪雨|しゅうちゅうごうう|Hujan lebat lokal|1||2|
筆遣い|ふでづかい|Gaya sapuan kuas, cara menulis|1||2|
エッセー|えっせー|Esai|1||2|
ウエア|うえあ|Pakaian olahraga|1||2|
成員|せいいん|Ahli, anggota|1||2|
生存権|せいぞんけん|Hak untuk hidup|1||2|
隔週|かくしゅう|Setiap dua minggu, selang seminggu|1||2|
厭世|えんせい|Pesimisme tentang dunia|1||2|
新茶|しんちゃ|Teh pertama musim ini, teh baru|1||2|
均質|きんしつ|Homogen|1||2|
国立公園|こくりつこうえん|Taman nasional|1||2|
もも|もも|Paha|1||2|
差し当たり|さしあたり|Untuk sementara ini|1||5|
ぼろくそ|ぼろくそ|Kritik habis-habisan|1||8|
トラベル|とらべる|Perjalanan, wisata|1||2|
取り結ぶ|とりむすぶ|Menjalin hubungan|1||3|
修飾語|しゅうしょくご|Penerang|1||2|
草分け|くさわけ|Perintis, visioner|1||2|
かもしか|かもしか|Kambing hutan|1||2|
訪日|ほうにち|Kunjungan ke Jepang|1||1|
原資|げんし|Modal, kapital|1||2|
黄葉|こうよう|Daun menguning, daun musim gugur|1||1|
名勝|めいしょう|Tempat wisata indah|1||2|
てこ入れ|てこいれ|Upaya memulihkan keadaan|1||1|
メタンガス|めたんがす|Metana|1||2|
修士|しゅうし|Magister, master|1||2|
善玉|ぜんだま|Tokoh baik|1||2|
考究|こうきゅう|Meneliti, menyelidik|1||1|
増収|ぞうしゅう|Kenaikan pendapatan|1||1|
好況|こうきょう|Kondisi ekonomi yang baik|1||2|
習練|しゅうれん|Latihan untuk mengasah keterampilan|1||1|
手跡|しゅせき|Tulisan tangan|1||2|
空洞化|くうどうか|Pengosongan, deindustrialisasi|1||1|
かけ離れる|かけはなれる|Sangat berbeda, jauh dari|1||3|
親近|しんきん|Keakraban, kedekatan|1||1|
くびれる|くびれる|Menyempit di tengah, berpinggang ramping|1||3|
良書|りょうしょ|Buku bagus|1||2|
真っ先|まっさき|Paling depan, yang pertama|1||8|
全き|まったき|Utuh, sempurna|1||7|
利器|りき|Alat yang berguna|1||2|
多角|たかく|Banyak sisi, beragam|1||2|
素読|そどく|Membaca lantang tanpa membahas arti|1||1|
閉校|へいこう|Penutupan sekolah|1||1|
哺乳動物|ほにゅうどうぶつ|Mamalia|1||2|
生鮮|せいせん|Baru, segar|1||8|
充当|じゅうとう|Mengalokasikan, menggunakan untuk|1||1|
害鳥|がいちょう|Burung perusak tanaman|1||2|
福利|ふくり|Kesejahteraan|1||2|
随想|ずいそう|Esai reflektif|1||2|
上意下達|じょういかたつ|Penyampaian perintah dari atasan|1||2|n1b
編著|へんちょ|Karya suntingan dan tulisan sendiri|1||2|
終止|しゅうし|Berakhir, berhenti|1||1|n1b
干からびる|ひからびる|Mengering, mengerut karena kekeringan|1||3|
虫害|ちゅうがい|Kerusakan akibat serangga|1||2|
細分|さいぶん|Pembagian menjadi bagian kecil, subdivisi|1||1|
長ねぎ|ながねぎ|Daun bawang panjang|1||2|
論敵|ろんてき|Lawan debat|1||2|
捨象|しゃしょう|Abstraksi|1||1|
製氷|せいひょう|Pembuatan es|1||1|
タンザニア|たんざにあ|Tanzania|1||2|
自家撞着|じかどうちゃく|Kontradiksi dalam pendapat sendiri|1||1|n1g
姉妹都市|しまいとし|Kota kembar, kota persaudaraan|1||2|
一昔|ひとむかし|Satu masa yang lalu|1||2|
藻類|そうるい|Ganggang, alga|1||2|
色刷り|いろずり|Cetakan berwarna|1||2|
てらう|てらう|Berlagak, memamerkan|1||3|
ウィンドー|うぃんどー|Jendela tampilan|1||2|
作図|さくず|Penggambaran diagram, menggambar bagan|1||1|
降水|こうすい|Curah hujan, presipitasi|1||2|
口やかましい|くちやかましい|Celoteh, banyak mulut|1||10|
生動|せいどう|Gerak penuh kehidupan|1||1|
ムンバイ|むんばい|Mumbai|1||2|
中生代|ちゅうせいだい|Mesozoikum|1||2|
敬老の日|けいろうのひ|Hari Penghormatan Lansia|1||2|
種苗|しゅびょう|Benih dan bibit|1||2|
適える|かなえる|Menyesuaikan agar memenuhi syarat|1||3|
繰り越す|くりこす|Memindahkan ke periode berikutnya, membawa maju|1||3|
休会|きゅうかい|Penangguhan|1||1|
緑陰|りょくいん|Naungan pepohonan hijau|1||2|
叢生|そうせい|Tumbuh berumpun|1||1|
はみ出す|はみだす|Tersembul, menonjol|1||3|
代講|だいこう|Mengajar sebagai pengganti, pengajar pengganti|1||1|
講読|こうどく|Membaca dan menelaah teks|1||1|
学齢|がくれい|Usia sekolah|1||2|
しきたり|しきたり|Kebiasaan, kelaziman|1||2|
やり切れない|やりきれない|Tak tertahankan|1||9|
理容|りよう|Pangkas rambut, tata rambut|1||2|
過当|かとう|Berlebihan, melampaui batas wajar|1||2|
ぽい捨て|ぽいすて|Membuang sampah sembarangan|1||2|
必着|ひっちゃく|Harus tiba paling lambat (pada tanggal tertentu)|1||2|
貴店|きてん|Toko Anda|1||2|
弊店|へいてん|Toko kami|1||2|
なんと|なんと|Betapa, ternyata|1||5|
広さ|ひろさ|Luas, ukuran|1||2|
かわいがる|かわいがる|Menyayangi|1||3|
進んで|すすんで|Secara sukarela|1||5|
ふとした|ふとした|Tak terduga, sepele|1||7|
やられる|やられる|Dikalahkan, terkena dampak|1||3|
思わしくない|おもわしくない|Tidak memuaskan, kurang baik|1||9|
骨身を惜しまず|ほねみをおしまず|Bekerja keras tanpa menghemat tenaga|1||9|
遅くとも|おそくとも|Paling lambat|1||5|
恋する|こいする|Jatuh cinta|1||14|
ねた|ねた|Bahan (cerita, berita)|1||2|
ヒット|ひっと|Hit, sukses besar|1||1|
行い|おこない|Tindakan, kelakuan|1||2|
値する|あたいする|Layak, pantas|1||14|
在り方|ありかた|Keadaan yang semestinya|1||2|
はじける|はじける|Meletus, memantul|1||3|
取り立てて|とりたてて|Secara khusus|1||5|
否めない|いなめない|Tidak dapat disangkal|1||9|
満たない|みたない|Kurang dari|1||9|
ついては|ついては|Sehubungan dengan itu, oleh karena itu|1||11|
出方|でかた|Sikap|1||2|
惜しくも|おしくも|Sayangnya|1||5|
辛くも|からくも|Dengan susah payah|1||5|
手付かず|てつかず|Belum tersentuh, utuh|1||8|
そぐわない|そぐわない|Tidak cocok, tidak sesuai|1||9|
ともすれば|ともすれば|Cenderung, mudah sekali|1||5|
見知らぬ|みしらぬ|Asing, tidak dikenal|1||7|
それを|それを|Itu (sebagai objek), padahal|1||11|
塔|とう|Menara|3||2|
中央|ちゅうおう|Tengah, pusat|4||2|
姓|せい|Nama keluarga|3||2|
州|しゅう|Negara bagian|3||2|
湾|わん|Teluk|3||2|
水滴|すいてき|Tetesan air|2||2|
灰|はい|Abu|3||2|
舟|ふね|Perahu kecil|3||2|
軍隊|ぐんたい|Angkatan bersenjata|2||2|
且つ|かつ|Selain itu, sekaligus|1||2|
丙|へい|Urutan ketiga dalam sistem tradisional|1||2|
乙|おつ|Urutan kedua dalam sistem tradisional|1||2|
亜熱帯|あねったい|Subtropis|1||2|
仁|じん|Kebajikan, kemanusiaan|1||2|
伯爵|はくしゃく|Bangsawan bergelar graf|1||2|
但し|ただし|Namun dengan syarat|2||2|
佐賀|さが|Saga (prefektur)|1||2|
佳作|かさく|Karya terpuji|1||2|
諸侯|しょこう|Para penguasa daerah|1||2|
俊敏|しゅんびん|Tangkas|1||2|
倹約|けんやく|Berhemat|2||2|
儒教|じゅきょう|Konfusianisme|1||2|
冶金|やきん|Metalurgi|1||2|
准教授|じゅんきょうじゅ|Profesor madya|1||2|
刀|かたな|Pedang Jepang|2||2|
刃|は|Mata pisau|2||2|
解剖|かいぼう|Pembedahan, anatomi|1||2|
剛力|ごうりき|Tenaga luar biasa|1||2|
弾劾|だんがい|Pemakzulan|1||2|
勅令|ちょくれい|Dekret kekaisaran|1||2|
勲章|くんしょう|Tanda jasa|1||2|
升|ます|Wadah takar|1||2|
卑しい|いやしい|Hina, rendah|1||2|
卸売|おろしうり|Penjualan grosir|1||2|
厘|りん|Sepersepuluh persen|1||2|
又|また|Lagi, juga|4||2|
叔父|おじ|Paman yang lebih muda dari orang tua|4||2|
叙述|じょじゅつ|Uraian, penuturan|1||2|
吉日|きちじつ|Hari baik|1||2|
皇后|こうごう|Permaisuri|1||2|
官吏|かんり|Pejabat pemerintah|1||2|
呉服|ごふく|Kain untuk kimono|1||2|
子守唄|こもりうた|Lagu pengantar tidur|2||2|
喝采|かっさい|Sorak pujian|1||2|
後継ぎ|あとつぎ|Penerus keluarga|1||2|
嫡嗣|ちゃくし|Pewaris sah keluarga|1||2|
委嘱|いしょく|Pemberian amanat|1||2|
囚人|しゅうじん|Narapidana|1||2|
炭坑|たんこう|Tambang batu bara|1||2|
坪|つぼ|Satuan luas sekitar 3,3 m²|1||2|
堀|ほり|Parit benteng|2||2|
堕落|だらく|Kemerosotan moral|1||2|
堤防|ていぼう|Tanggul|1||2|
塀|へい|Tembok pembatas|2||2|
一塁|いちるい|Base pertama dalam bisbol|1||2|
塑像|そぞう|Patung dari tanah liat|1||2|
貝塚|かいづか|Timbunan kulit kerang purba|1||2|
墓|はか|Makam|2||2|
墜落|ついらく|Jatuh dari ketinggian|1||2|
古墳|こふん|Gundukan makam kuno|1||2|
開墾|かいこん|Pembukaan lahan|1||2|
壱|いち|Angka satu dalam dokumen resmi|1||2|
奈良|なら|Nara|4||2|
奉仕|ほうし|Pelayanan, pengabdian|1||2|
奴隷|どれい|Budak|1||2|
王妃|おうひ|Permaisuri raja|1||2|
妄想|もうそう|Khayalan, delusi|1||2|
姫|ひめ|Putri bangsawan|2||2|
婚姻|こんいん|Perkawinan|1||2|
老婆|ろうば|Wanita lanjut usia|1||2|
婿|むこ|Menantu laki-laki|1||2|
愛媛|えひめ|Ehime (prefektur)|2||2|
嫁|よめ|Pengantin atau menantu perempuan|2||2|
嫡子|ちゃくし|Anak pewaris sah|1||2|
お嬢さん|おじょうさん|Putri seseorang (hormat)|2||2|
孔|あな|Lubang kecil|1||2|
適宜|てきぎ|Sesuai keperluan|1||2|
主宰|しゅさい|Memimpin suatu kegiatan|1||2|
宵|よい|Awal malam|1||2|
大尉|たいい|Kapten militer|1||2|
高尚|こうしょう|Luhur, berkelas|1||2|
尼|あま|Biarawati Buddha|1||2|
尿|にょう|Urine|1||2|
駐屯|ちゅうとん|Penempatan pasukan|1||2|
岬|みさき|Tanjung|2||2|
峠|とうげ|Puncak jalan pegunungan|2||2|
海峡|かいきょう|Selat|2||2|
長崎|ながさき|Nagasaki|3||2|
帆|ほ|Layar kapal|2||2|
帝国|ていこく|Kekaisaran|1||2|
元帥|げんすい|Marsekal|1||2|
幽霊|ゆうれい|Hantu|2||2|
中庸|ちゅうよう|Sikap moderat|1||2|
廉価|れんか|Harga rendah|1||2|
法廷|ほうてい|Ruang sidang|1||2|
弐|に|Dua dalam dokumen resmi|1||2|
弓|ゆみ|Busur panah|2||2|
弔う|とむらう|Mendoakan arwah|1||3|
弥生|やよい|Bulan ketiga kalender lama|1||2|
弦|げん|Senar|1||2|
円弧|えんこ|Busur lingkaran|1||2|
忌む|いむ|Menghindari karena pantangan|1||3|
恭しい|うやうやしい|Penuh hormat|1||2|
悠々|ゆうゆう|Tenang tanpa tergesa|1||2|
喜悦|きえつ|Sukacita|1||2|
追悼|ついとう|Mengenang orang yang wafat|1||2|
怠惰|たいだ|Kemalasan|1||2|
郷愁|きょうしゅう|Kerinduan pada kampung halaman|1||2|
慶事|けいじ|Peristiwa bahagia|1||2|
懇親会|こんしんかい|Acara keakraban|1||2|
懲罰|ちょうばつ|Hukuman disiplin|1||2|
扶養|ふよう|Menanggung nafkah|1||2|
抄録|しょうろく|Abstrak, ringkasan|1||2|
誘拐|ゆうかい|Penculikan|1||2|
拳|こぶし|Kepalan tangan|2||2|
拷問|ごうもん|Penyiksaan|1||2|
掌|てのひら|Telapak tangan|1||2|
搾る|しぼる|Memeras cairan|1||3|
摩擦|まさつ|Gesekan|1||2|
擁護|ようご|Pembelaan|1||2|
模擬試験|もぎしけん|Ujian simulasi|1||2|
北斗七星|ほくとしちせい|Rasi Biduk|1||2|
一斤|いっきん|Satu unit roti tawar Jepang (satu loyang kecil)|1||2|
元旦|がんたん|Pagi tahun baru|2||2|
結晶|けっしょう|Kristal|2||2|
暁|あかつき|Fajar|1||2|
軍曹|ぐんそう|Sersan|1||2|
朕|ちん|Saya (kaisar, historis)|1||2|
朱色|しゅいろ|Merah terang|1||2|
某社|ぼうしゃ|Sebuah perusahaan tertentu|1||2|
柳|やなぎ|Pohon dedalu|2||2|
栓|せん|Sumbat botol|2||2|
桑|くわ|Pohon murbei|1||2|
桟橋|さんばし|Dermaga|1||2|
病棟|びょうとう|Bangsal rumah sakit|2||2|
棺|ひつぎ|Peti mati|1||2|
脊椎|せきつい|Tulang belakang|1||2|
高層ビル|こうそうびる|Gedung bertingkat tinggi|1||2|
楼閣|ろうかく|Menara bertingkat|1||2|
約款|やっかん|Ketentuan perjanjian|1||2|
殉職|じゅんしょく|Gugur dalam tugas|1||2|
沼|ぬま|Rawa|2||2|
分泌|ぶんぴつ|Sekresi|1||2|
浦|うら|Teluk kecil|1||2|
淑女|しゅくじょ|Wanita terhormat|1||2|
漸進|ぜんしん|Kemajuan bertahap|1||2|
新潟|にいがた|Niigata|3||2|
瀬|せ|Bagian sungai yang dangkal|1||2|
暖炉|だんろ|Perapian|2||2|
炎|ほのお|Nyala api|2||2|
子爵|ししゃく|Gelar bangsawan viscount|1||2|
猶予|ゆうよ|Tenggang waktu|1||2|
地獄|じごく|Neraka|1||2|
真珠|しんじゅ|Mutiara|2||2|
瑠璃|るり|Lapis lazuli|1||2|
湖畔|こはん|Tepi danau|1||2|
畝|うね|Guludan tanah|1||2|
免疫|めんえき|Kekebalan tubuh|1||2|
水痘|すいとう|Cacar air|1||2|
下痢|げり|Diare|1||2|
天皇|てんのう|Kaisar Jepang|2||2|
同盟|どうめい|Aliansi|1||2|
親睦|しんぼく|Keakraban|1||2|
瞳|ひとみ|Pupil mata|2||2|
矢|や|Anak panah|2||2|
大砲|たいほう|Meriam|1||2|
硝酸|しょうさん|Asam nitrat|1||2|
硫黄|いおう|Belerang|1||2|
記念碑|きねんひ|Monumen peringatan|1||2|
磁石|じしゃく|Magnet|2||2|
座禅|ざぜん|Meditasi Zen sambil duduk|2||2|
災禍|さいか|Malapetaka|1||2|
租税|そぜい|Pajak negara|1||2|
稲|いね|Padi|2||2|
穀物|こくもつ|Biji-bijian|2||2|
穂|ほ|Bulir padi|1||2|
窃盗|せっとう|Pencurian|1||2|
窒息|ちっそく|Kehabisan napas|1||2|
窯|かま|Tungku pembakaran|1||2|
重篤|じゅうとく|Kondisi kritis|1||2|
累計|るいけい|Jumlah kumulatif|1||2|
紺色|こんいろ|Biru tua|2||2|
綱|つな|Tali tambang|1||2|
縄|なわ|Tali tebal|2||2|
縫う|ぬう|Menjahit|2||3|
罷免|ひめん|Pemberhentian dari jabatan|1||2|
翁|おきな|Pria lanjut usia|1||2|
神聖|しんせい|Suci|2||2|
肖像|しょうぞう|Potret|1||2|
胎児|たいじ|Janin|1||2|
船舶|せんぱく|Kapal laut|1||2|
艇|てい|Perahu kecil|1||2|
軍艦|ぐんかん|Kapal perang|1||2|
艶|つや|Kilau|1||2|
芋|いも|Ubi, umbi|2||2|
茂る|しげる|Tumbuh lebat|2||3|
茎|くき|Batang tanaman|2||2|
菊|きく|Krisan|2||2|
薪|まき|Kayu bakar|1||2|
薫り|かおり|Aroma harum|1||2|
藍色|あいいろ|Nila, biru indigo|1||2|
藩|はん|Wilayah feodal Jepang|1||2|
捕虜|ほりょ|Tawanan perang|1||2|
虞|おそれ|Kekhawatiran akan risiko|1||2|
蚕|かいこ|Ulat sutra|1||2|
野蛮|やばん|Biadab|1||2|
均衡|きんこう|Keseimbangan|1||2|
折衷|せっちゅう|Perpaduan dua gagasan|1||2|
褐色|かっしょく|Warna cokelat tua|2||2|
制覇|せいは|Meraih gelar juara|1||2|
詐欺|さぎ|Penipuan|1||2|
詔|みことのり|Titah kaisar|1||2|
詠む|よむ|Menggubah puisi|1||3|
諮問|しもん|Konsultasi resmi|1||2|
謁見|えっけん|Audiensi resmi|1||2|
謄本|とうほん|Salinan resmi|1||2|
謹む|つつしむ|Bersikap hormat dan hati-hati|1||3|
楽譜|がくふ|Partitur|2||2|
貞節|ていせつ|Kesetiaan pasangan|1||2|
海賊|かいぞく|Bajak laut|2||2|
来賓|らいひん|Tamu kehormatan|1||2|
賠償|ばいしょう|Ganti rugi|1||2|
賦課|ふか|Pengenaan pajak atau beban|1||2|
赦免|しゃめん|Pengampunan hukuman|1||2|
屈辱|くつじょく|Penghinaan|1||2|
更迭|こうてつ|Penggantian pejabat|1||2|
逐一|ちくいち|Satu per satu secara rinci|1||2|
逓減|ていげん|Penurunan bertahap|1||2|
逝去|せいきょ|Wafat (hormat)|1||2|
遵守|じゅんしゅ|Kepatuhan|1||2|
那覇|なは|Naha|2||2|
邦楽|ほうがく|Musik Jepang|1||2|
邸宅|ていたく|Rumah mewah|1||2|
新郎|しんろう|Pengantin pria|2||2|
郡|ぐん|Distrik|2||2|
酌|しゃく|Menuangkan minuman untuk orang|1||2|
醜い|みにくい|Buruk rupa|1||2|
醸造|じょうぞう|Fermentasi minuman|1||2|
採決|さいけつ|Pemungutan suara|1||2|n1b
采配|さいはい|Komando, arahan|1||2|
鈴|すず|Lonceng kecil|2||2|
銃|じゅう|Senjata api|3||2|
鋼鉄|こうてつ|Baja|1||2|
錦|にしき|Kain brokat|1||2|
鎌|かま|Sabit|2||2|
派閥|はばつ|Faksi|1||2|
附属|ふぞく|Afiliasi, bagian tambahan|2||2|
陛下|へいか|Yang Mulia|1||2|
陪審員|ばいしんいん|Anggota juri pengadilan|1||2|n1b
隆盛|りゅうせい|Kemakmuran|1||2|
部隊|ぶたい|Kesatuan pasukan|2||2|
余韻|よいん|Gema atau kesan tersisa|1||2|
頒布|はんぷ|Penyebaran, pembagian|1||2|
駒|こま|Bidak permainan|2||2|
騎士|きし|Kesatria berkuda|1||2|
骨髄|こつずい|Sumsum tulang|1||2|
鬼|おに|Raksasa dalam cerita Jepang|2||2|
美麗|びれい|Indah, elok|2||2|
麻|あさ|Serat rami|2||2|
親孝行|おやこうこう|Bakti kepada orang tua|2||2|
串|くし|Tusuk sate|2||2|
乞う|こう|Memohon|1||3|
僅か|わずか|Hanya sedikit|2||2|
冥福|めいふく|Kedamaian arwah|1||2|
凄い|すごい|Hebat, dahsyat|2||2|
刹那|せつな|Sesaat|1||2|
剝く|むく|Mengupas (varian aksara)|1||2|
勃発|ぼっぱつ|Pecahnya konflik|1||2|
勾配|こうばい|Kemiringan|1||2|
呪い|のろい|Kutukan|1||2|
咽頭|いんとう|Faring|1||2|
比喩|ひゆ|Majas perbandingan|1||2|
埼玉|さいたま|Saitama|3||2|
堆積|たいせき|Pengendapan|1||2|
補塡|ほてん|Pengisian kekurangan|1||2|
妖怪|ようかい|Makhluk gaib Jepang|1||2|
静岡|しずおか|Shizuoka|2||2|
怨み|うらみ|Dendam|1||2|
恣意的|しいてき|Sewenang-wenang|1||2|n1d
憧憬|しょうけい|Kerinduan, kekaguman|1||2|
拉致|らち|Penculikan paksa|1||2|
捉える|とらえる|Menangkap makna|1||3|
進捗|しんちょく|Kemajuan pekerjaan|2||2|
斑点|はんてん|Bintik|1||2|
曽祖父|そうそふ|Buyut laki-laki|1||2|
柵|さく|Pagar pembatas|2||2|
栃木|とちぎ|Tochigi|2||2|
心筋梗塞|しんきんこうそく|Serangan jantung|1||2|
楷書|かいしょ|Gaya tulisan kanji baku|1||2|
名誉毀損|めいよきそん|Pencemaran nama baik|1||2|
汎用|はんよう|Serbaguna|1||2|
肥沃|ひよく|Subur|1||2|
淫乱|いんらん|Cabul|1||2|
煎茶|せんちゃ|Teh hijau sencha|2||2|
牙|きば|Taring|2||2|
玩具|がんぐ|Mainan|2||2|
国璽|こくじ|Stempel negara|1||2|
瓦|かわら|Genting|2||2|
畏敬|いけい|Rasa hormat mendalam|1||2|
近畿|きんき|Wilayah Kinki|2||2|
痕跡|こんせき|Jejak yang tertinggal|1||2|
腫瘍|しゅよう|Tumor|1||2|
洞窟|どうくつ|Gua alami|1||2|
罵る|ののしる|Mencaci maki|1||3|
羞恥心|しゅうちしん|Rasa malu|1||2|
股|また|Selangkangan|2||2|
腎臓|じんぞう|Ginjal|1||2|
お膳|おぜん|Nampan makanan|2||2|
臼|うす|Lesung|1||2|
右舷|うげん|Sisi kanan kapal|1||2|
過酷|かこく|Sangat berat, kejam|1||2|
苛酷|かこく|Kejam, keras|1||2|
茨城|いばらき|Ibaraki|2||2|
軽蔑|けいべつ|Penghinaan, meremehkan|1||2|
隠蔽|いんぺい|Penyembunyian fakta|1||2|
訃報|ふほう|Kabar duka|1||2|
初詣|はつもうで|Kunjungan ke kuil saat tahun baru|1||2|
諧調|かいちょう|Keselarasan nada|1||2|
容貌|ようぼう|Rupa wajah|1||2|
賄賂|わいろ|Suap|1||2|
賭け|かけ|Taruhan|1||2|
失踪|しっそう|Hilang tanpa jejak|1||2|
蹴る|ける|Menendang|2||3|
辛辣|しんらつ|Pedas dan tajam (kritik)|1||2|
焼酎|しょうちゅう|Minuman suling Jepang|2||2|
覚醒|かくせい|Terbangun, sadar kembali|1||2|
釜|かま|Periuk|2||2|
禁錮|きんこ|Kurungan penjara|1||2|
岐阜|ぎふ|Gifu|2||2|
大阪|おおさか|Osaka|4||2|
整頓|せいとん|Penataan rapi|2||2|
頰|ほお|Pipi|2||2|
骸骨|がいこつ|Kerangka tulang|1||2|
𠮟る|しかる|Memarahi (varian aksara)|2||3|
一匹|いっぴき|Seekor hewan kecil|5||2|
二隻|にせき|Dua kapal|2||2|
です|です|Kopula sopan untuk menyatakan identitas|5||9|
は|は|Penanda topik (dibaca wa)|5||15|
が|が|Penanda subjek|5||15|
を|を|Penanda objek langsung|5||15|
か|か|Penanda pertanyaan|5||15|
と|と|Dan, bersama|5||15|
へ|へ|Penanda arah (dibaca e)|5||15|
に|に|Penanda tujuan atau waktu|5||15|
も|も|Juga|5||15|
や|や|Dan lainnya (daftar terbuka)|5||15|
の|の|Penghubung kepemilikan|5||15|
から|から|Dari, karena|5||15|
まで|まで|Sampai|5||15|
よ|よ|Penegasan informasi|5||15|
ね|ね|Meminta persetujuan|5||15|
じゃない|じゃない|Bukan (ragam biasa)|5||9|
あいさつ|あいさつ|Salam, sapaan|5||2|
あびる|あびる|Mandi, terguyur|5||3|
かける|かける|Menggantung, menelepon|5||3|
ほしい|ほしい|Menginginkan sesuatu|5||16|
ごめんください|ごめんください|Permisi saat bertamu|5||9|
すぐに|すぐに|Dengan segera|5||5|
どのくらい|どのくらい|Berapa lama atau seberapa banyak|5||9|
何曜日|なんようび|Hari apa|5||2|
何月|なんがつ|Bulan apa|5||2|
何時|なんじ|Jam berapa|5||2|
一年|いちねん|Satu tahun|5||2|
一週間|いっしゅうかん|Satu pekan|5||2|
一か月|いっかげつ|Satu bulan|5||2|
一年間|いちねんかん|Selama satu tahun|5||2|
ご飯を食べる|ごはんをたべる|Makan nasi|5||9|
お風呂に入る|おふろにはいる|Mandi berendam|5||9|
お手洗い|おてあらい|Kamar kecil (sopan)|5||2|
たまご|たまご|Telur (ejaan kana)|5||2|
朝ごはん|あさごはん|Sarapan pagi|5||2|
ほんとう|ほんとう|Benar, sungguh|5||5|
あぶない|あぶない|Berbahaya, awas|5||16|
おもしろい|おもしろい|Menarik, lucu|5||16|
すき|すき|Suka (ejaan kana)|5||16|
きらい|きらい|Tidak suka (ejaan kana)|5||16|
緑色|みどりいろ|Warna hijau|5||2|
子ども|こども|Anak (varian ejaan)|5||2|
美味しい|おいしい|Enak, lezat|5||16|
出来る|できる|Bisa, selesai dibuat|5||3|
見てください|みてください|Tolong lihat|5||9|
もう一つ|もうひとつ|Satu lagi|5||9|
いってらっしゃい|いってらっしゃい|Hati-hati di jalan|5||9|
お邪魔します|おじゃまします|Permisi saat memasuki rumah orang lain|5||9|
非常に|ひじょうに|Sangat, luar biasa|4||5|
お世話になります|おせわになります|Terima kasih atas bantuan Anda|4||9|
ごちそうさま|ごちそうさま|Terima kasih atas hidangannya|4||9|
お大事に|おだいじに|Semoga lekas sembuh|4||9|
お先に失礼します|おさきにしつれいします|Permisi saya pamit dahulu|4||9|
お久しぶりです|おひさしぶりです|Lama tidak bertemu|4||9|
お待たせしました|おまたせしました|Maaf sudah membuat Anda menunggu|4||9|
少々お待ちください|しょうしょうおまちください|Mohon menunggu sebentar|4||9|
申し訳ありません|もうしわけありません|Saya sungguh minta maaf|4||9|
気をつけて|きをつけて|Hati-hati|4||9|
おかげさまで|おかげさまで|Berkat bantuan Anda|4||9|
どうなさいましたか|どうなさいましたか|Ada apa dengan Anda? (sopan)|4||9|
どちらでもいい|どちらでもいい|Mana pun boleh|4||9|
お帰りなさい|おかえりなさい|Selamat datang kembali|4||9|
相談に乗る|そうだんにのる|Bersedia mendengarkan dan memberi saran|4||9|
事実上|じじつじょう|Dalam praktiknya|3||5|
経営者|けいえいしゃ|Pengelola usaha|3||2|
環境問題|かんきょうもんだい|Masalah lingkungan|3||2|
従って|したがって|Oleh sebab itu|3||11|
恐れ入ります|おそれいります|Mohon maaf, terima kasih (sangat sopan)|3||9|
建前|たてまえ|Sikap yang dinyatakan di depan umum|3||2|
気がつく|きがつく|Menyadari, siuman|3||9|
気がする|きがする|Merasa seolah-olah|3||9|
がっかりする|がっかりする|Merasa kecewa|3||3|
世話をする|せわをする|Mengurus, merawat|3||9|
念の為|ねんのため|Untuk berjaga-jaga|3||9|
慣用句|かんようく|Ungkapan idiomatis|2||2|
持続可能|じぞくかのう|Berkelanjutan|2||16|
実用性|じつようせい|Kegunaan praktis|2||2|
生産性|せいさんせい|Produktivitas|2||2|
価値判断|かちはんだん|Penilaian berdasarkan nilai|2||2|
経済成長|けいざいせいちょう|Pertumbuhan ekonomi|2||2|
市場調査|しじょうちょうさ|Riset pasar|2||2|
見積書|みつもりしょ|Dokumen penawaran harga|2||2|
申請書|しんせいしょ|Formulir permohonan|2||2|
資料請求|しりょうせいきゅう|Permintaan materi informasi|2||2|
費用対効果|ひようたいこうか|Efektivitas biaya|2||2|
意思決定|いしけってい|Pengambilan keputusan|2||2|
労働力|ろうどうりょく|Tenaga kerja|2||2|
報告書|ほうこくしょ|Dokumen laporan|2||2|
対処する|たいしょする|Menangani situasi|2||3|
抜本的|ばっぽんてき|Mendasar dan menyeluruh|1||16|
暗黙の了解|あんもくのりょうかい|Kesepahaman tanpa perlu diucapkan|1||9|
前代未聞|ぜんだいみもん|Belum pernah terdengar sebelumnya|1||2|
自業自得|じごうじとく|Menanggung akibat perbuatan sendiri|1||2|
一進一退|いっしんいったい|Maju mundur silih berganti|1||9|
紆余曲折|うよきょくせつ|Perjalanan yang penuh liku-liku|1||2|
一長一短|いっちょういったん|Kelebihan dan kekurangan masing-masing|1||2|
以心伝心|いしんでんしん|Saling memahami tanpa kata|1||9|
言語道断|ごんごどうだん|Sangat keterlaluan|1||9|
自己矛盾|じこむじゅん|Kontradiksi dalam pemikiran sendiri|1||2|
矛盾点|むじゅんてん|Letak pertentangan|1||2|
因果関係|いんがかんけい|Hubungan sebab akibat|1||2|
既成概念|きせいがいねん|Gagasan yang sudah dianggap baku|1||2|
公共の福祉|こうきょうのふくし|Kesejahteraan umum|1||9|
守秘義務|しゅひぎむ|Kewajiban menjaga kerahasiaan|1||2|
過渡期|かとき|Masa peralihan|1||2|
打開策|だかいさく|Jalan keluar dari kebuntuan|1||2|
支障を来す|ししょうをきたす|Menimbulkan gangguan|1||9|
余儀なくされる|よぎなくされる|Terpaksa melakukan|1||9|
目の当たりにする|まのあたりにする|Menyaksikan secara langsung|1||9|
措置を講じる|そちをこうじる|Mengambil langkah penanganan|1||9|
比類のない|ひるいのない|Tidak ada bandingannya|1||9|
念頭に置く|ねんとうにおく|Mengingat sebagai bahan pertimbangan|1||9|
所詮|しょせん|Pada akhirnya, toh|1||5|
まぎらわしい|まぎらわしい|Mudah tertukar, membingungkan|1||16|
欠かせない|かかせない|Sangat diperlukan|1||9|`.split(`
`).map((e,t)=>{let[n,r,i,a,o,c,l]=e.split(`|`),u=`n`+a,d=ee[t],m=d?.id||(t>=2e3?`v`:`w`)+[...n].map(e=>e.codePointAt(0).toString(36)).join(`-`),h={jp:n,kana:r,level:u,meaning:i,id:m,cat:o||u,pos:p[c]||void 0,unit:l||void 0,...d};return h.rom||Object.defineProperty(h,"rom",{configurable:!0,enumerable:!0,get(){let e=s(r);return Object.defineProperty(this,"rom",{enumerable:!0,configurable:!0,value:e}),e}}),f[m]=h,h}),h=[`n5`,`n4`,`n3`,`n2`,`n1`],g=h.length*8,_={"tes-n2":`Tes bab N2`,"tes-n1":`Tes bab N1`,ketik:`Kuis ketik`,menyimak:`Kuis menyimak`,ulasan:`Ulasan`,latihan:`Kuis tata bahasa`,"tes-n5":`Tes bab N5`,"tes-n4":`Tes bab N4`,"tes-n3":`Tes bab N3`};function v(e,t,n,r){if(!Object.hasOwn(_,e))return null;let i=t.i+1;return i>=t.items.length?null:{k:e,i,part:t.part,style:n,pack:r,cat:t.cat,rows:t.items.map(e=>e.w?[e.w.id,e.reverse,!!e.ok]:[e.prompt,e.sub,e.answer,e.options,e.tip,e.lesson??0,!!e.ok])}}function y(t){if(!t||typeof t.k!=`string`||!Object.hasOwn(_,t.k)||t.k===`ketik`&&![`meaning`,`reading`].includes(t.style)||t.k===`menyimak`&&![`meaning`,`jp`].includes(t.style)||!Array.isArray(t.rows)||t.rows.length>(t.k.startsWith(`tes-`)?20:10)||!Number.isInteger(t.i)||t.i<1||t.i>=t.rows.length||!u.some(e=>e.id===t.cat)||!Number.isInteger(t.part)||t.part<0||t.part>=653||t.k.startsWith(`tes-`)&&t.k!==`tes-`+h[Math.floor(t.part/8)])return null;let n={i:t.i,cat:t.cat,part:t.part,items:[],score:0};for(let r of t.rows){if(!Array.isArray(r))return null;if(t.k.startsWith(`tes-`)||t.k===`latihan`){let[e,t,i,a,o,s,c]=r;if(!Array.isArray(a)||a.length!==4||!a.includes(i)||!Number.isInteger(s)||s<0||s>=653||[e,t,i,o,...a].some(e=>typeof e!=`string`||/[<>]/.test(e)||e.length>500))return null;n.items.push({prompt:e,sub:t,answer:i,options:a,tip:o,lesson:s,ok:!!c})}else{let[i,a,o]=r;if(!Object.hasOwn(f,i)||typeof i!=`string`||t.k===`menyimak`&&t.pack&&!e.has(i))return null;n.items.push({w:f[i],reverse:!!a,ok:!!o})}}for(let e of n.items.slice(0,t.i))e.done=!0,e.ok&&n.score++;return n}const b={食べる:`ichidan`,飲む:`godan`,見る:`ichidan`,聞く:`godan`,読む:`godan`,書く:`godan`,話す:`godan`,言う:`godan`,行く:`iku`,来る:`kuru`,帰る:`godan`,歩く:`godan`,走る:`godan`,起きる:`ichidan`,寝る:`ichidan`,洗う:`godan`,着る:`ichidan`,脱ぐ:`godan`,入る:`godan`,出る:`ichidan`,開ける:`ichidan`,閉める:`ichidan`,買う:`godan`,売る:`godan`,払う:`godan`,待つ:`godan`,会う:`godan`,働く:`godan`,休む:`godan`,遊ぶ:`godan`,習う:`godan`,教える:`ichidan`,覚える:`ichidan`,忘れる:`ichidan`,分かる:`godan`,借りる:`ichidan`,貸す:`godan`,返す:`godan`,持つ:`godan`,置く:`godan`,取る:`godan`,使う:`godan`,作る:`godan`,切る:`godan`,送る:`godan`,探す:`godan`,乗る:`godan`,降りる:`ichidan`,立つ:`godan`,座る:`godan`,する:`suru`,ある:`aru`,いる:`ichidan`,できる:`ichidan`,なる:`godan`,選ぶ:`godan`,比べる:`ichidan`,決める:`ichidan`,考える:`ichidan`,思う:`godan`,知る:`godan`,調べる:`ichidan`,勉強する:`suru`,練習する:`suru`,復習する:`suru`,質問する:`suru`,答える:`ichidan`,説明する:`suru`,見せる:`ichidan`,伝える:`ichidan`,呼ぶ:`godan`,頼む:`godan`,手伝う:`godan`,あげる:`ichidan`,もらう:`godan`,くれる:`ichidan`,渡す:`godan`,受け取る:`godan`,届ける:`ichidan`,届く:`godan`,運ぶ:`godan`,片付ける:`ichidan`,掃除する:`suru`,洗濯する:`suru`,干す:`godan`,拭く:`godan`,捨てる:`ichidan`,拾う:`godan`,入れる:`ichidan`,出す:`godan`,開く:`godan`,閉まる:`godan`,つける:`ichidan`,消す:`godan`,動く:`godan`,止まる:`godan`,止める:`ichidan`,壊れる:`ichidan`,直す:`godan`,充電する:`suru`,押す:`godan`,引く:`godan`,電話する:`suru`,予約する:`suru`,確認する:`suru`,連絡する:`suru`,撮る:`godan`,映る:`godan`,見える:`ichidan`,聞こえる:`ichidan`,浴びる:`ichidan`,磨く:`godan`,履く:`godan`,かぶる:`godan`,着替える:`ichidan`,掛ける:`ichidan`,料理する:`suru`,焼く:`godan`,煮る:`ichidan`,混ぜる:`ichidan`,沸かす:`godan`,冷やす:`godan`,温める:`ichidan`,並ぶ:`godan`,並べる:`ichidan`,渡る:`godan`,曲がる:`godan`,通る:`godan`,着く:`godan`,戻る:`godan`,乗り換える:`ichidan`,遅れる:`ichidan`,急ぐ:`godan`,登る:`godan`,泊まる:`godan`,泳ぐ:`godan`,飛ぶ:`godan`,歌う:`godan`,踊る:`godan`,笑う:`godan`,泣く:`godan`,怒る:`godan`,喜ぶ:`godan`,困る:`godan`,疲れる:`ichidan`,始める:`ichidan`,始まる:`godan`,終わる:`godan`,続ける:`ichidan`,頑張る:`godan`,謝る:`godan`,挨拶する:`suru`,相談する:`suru`,知らせる:`ichidan`,気をつける:`ichidan`,守る:`godan`,助ける:`ichidan`,信じる:`ichidan`,準備する:`suru`,間に合う:`godan`,引っ越す:`godan`,通う:`godan`,訪ねる:`ichidan`,迎える:`ichidan`,戻す:`godan`,取りに行く:`iku`,寄る:`godan`,参加する:`suru`,申し込む:`godan`,招待する:`suru`,出かける:`ichidan`,帰国する:`suru`,出発する:`suru`,結婚する:`suru`,辞める:`ichidan`,退院する:`suru`,運転する:`suru`,集まる:`godan`,移る:`godan`,発表する:`suru`,数える:`ichidan`,包む:`godan`,飾る:`godan`,運動する:`suru`,済む:`godan`,冷ます:`godan`,沸く:`godan`,片付く:`godan`,植える:`ichidan`,集める:`ichidan`,間違える:`ichidan`,迷う:`godan`,寝坊する:`suru`,落とす:`godan`,転ぶ:`godan`,驚く:`godan`,心配する:`suru`,思い出す:`godan`,遅刻する:`suru`,けんかする:`suru`,立てる:`ichidan`,見直す:`godan`,進める:`ichidan`,変える:`ichidan`,実行する:`suru`,延期する:`suru`,中止する:`suru`,修正する:`suru`,完成させる:`ichidan`,提案する:`suru`,まとめる:`ichidan`,分ける:`ichidan`,配る:`godan`,残す:`godan`,整理する:`suru`,提出する:`suru`,印刷する:`suru`,追加する:`suru`,保管する:`suru`,作成する:`suru`,認める:`ichidan`,受け入れる:`ichidan`,理解する:`suru`,尊重する:`suru`,否定する:`suru`,予想する:`suru`,批判する:`suru`,聞き取る:`godan`,取り入れる:`ichidan`,疑う:`godan`,断る:`godan`,許す:`godan`,認め合う:`godan`,譲る:`godan`,話し合う:`godan`,伝わる:`godan`,付き合う:`godan`,支える:`ichidan`,励ます:`godan`,助け合う:`godan`,増える:`ichidan`,減る:`godan`,変わる:`godan`,広がる:`godan`,深まる:`godan`,伸びる:`ichidan`,上がる:`godan`,下がる:`godan`,進む:`godan`,続く:`godan`,応じる:`ichidan`,頂く:`godan`,しゃべる:`godan`,しまう:`godan`,おる:`godan`,いらっしゃる:`kudasaru`,なさる:`kudasaru`,やめる:`ichidan`,やる:`godan`,よる:`godan`,見つける:`ichidan`,見つかる:`godan`,建てる:`ichidan`,決まる:`godan`,合う:`godan`,生む:`godan`,行う:`godan`,気づく:`godan`,汚れる:`ichidan`,育てる:`ichidan`,過ぎる:`ichidan`,回る:`godan`,空く:`godan`,起こる:`godan`,慣れる:`ichidan`,感じる:`ichidan`,楽しむ:`godan`,閉じる:`ichidan`,起こす:`godan`,残る:`godan`,別れる:`ichidan`,暮らす:`godan`,誘う:`godan`,動かす:`godan`,売れる:`ichidan`,付く:`godan`,流す:`godan`,亡くなる:`godan`,触る:`godan`,合わせる:`ichidan`,外す:`godan`,握る:`godan`,眠る:`godan`,無くなる:`godan`,要る:`godan`,逃げる:`ichidan`,落ちる:`ichidan`,組む:`godan`,流れる:`ichidan`,戦う:`godan`,当てる:`ichidan`,勝つ:`godan`,負ける:`ichidan`,通す:`godan`,尋ねる:`ichidan`,似る:`ichidan`,治る:`godan`,写す:`godan`,取れる:`ichidan`,受ける:`ichidan`,生きる:`ichidan`,死ぬ:`godan`,直る:`godan`,過ごす:`godan`,倒れる:`ichidan`,投げる:`ichidan`,盗む:`godan`,足りる:`ichidan`,当たる:`godan`,打つ:`godan`,代わる:`godan`,切れる:`ichidan`,申す:`godan`,吹く:`godan`,晴れる:`ichidan`,生まれる:`ichidan`,くださる:`kudasaru`,終える:`ichidan`,住む:`godan`,消える:`ichidan`,上げる:`ichidan`,曇る:`godan`,貼る:`godan`,はく:`godan`,弾く:`godan`,掛かる:`godan`,違う:`godan`,差す:`godan`,吸う:`godan`,降る:`godan`,込む:`godan`,付ける:`ichidan`,濡れる:`ichidan`,似合う:`godan`,間違う:`godan`,繰り返す:`godan`,向かう:`godan`,得る:`ichidan`,与える:`ichidan`,黙る:`godan`,隠す:`godan`,触れる:`ichidan`,落ち着く:`godan`,現れる:`ichidan`,追う:`godan`,向く:`godan`,奪う:`godan`,示す:`godan`,語る:`godan`,諦める:`ichidan`,描く:`godan`,振る:`godan`,連れる:`ichidan`,離す:`godan`,抜ける:`ichidan`,願う:`godan`,悩む:`godan`,重ねる:`ichidan`,扱う:`godan`,超える:`ichidan`,確かめる:`ichidan`,抑える:`ichidan`,乗せる:`ichidan`,結ぶ:`godan`,学ぶ:`godan`,頼る:`godan`,加える:`ichidan`,取り出す:`godan`,慌てる:`ichidan`,見つめる:`ichidan`,叩く:`godan`,眺める:`ichidan`,立ち上がる:`godan`,揺れる:`ichidan`,話しかける:`ichidan`,鳴る:`godan`,飛び出す:`godan`,回す:`godan`,光る:`godan`,伸ばす:`godan`,褒める:`ichidan`,経つ:`godan`,囲む:`godan`,嫌う:`godan`,引っ張る:`godan`,広げる:`ichidan`,殴る:`godan`,つかむ:`godan`,参る:`godan`,踏む:`godan`,解く:`godan`,思いつく:`godan`,吐く:`godan`,見送る:`godan`,沈む:`godan`,壊す:`godan`,ぶつかる:`godan`,抱く:`godan`,騒ぐ:`godan`,捕まえる:`ichidan`,捜す:`godan`,越える:`ichidan`,そろう:`godan`,預ける:`ichidan`,燃える:`ichidan`,育つ:`godan`,下げる:`ichidan`,防ぐ:`godan`,おっしゃる:`kudasaru`,埋める:`ichidan`,固まる:`godan`,ぶつける:`ichidan`,言い出す:`godan`,折れる:`ichidan`,破る:`godan`,浮く:`godan`,逃がす:`godan`,生える:`ichidan`,湧く:`godan`,割れる:`ichidan`,生み出す:`godan`,稼ぐ:`godan`,重なる:`godan`,増やす:`godan`,鳴らす:`godan`,預かる:`godan`,移す:`godan`,縛る:`godan`,上る:`godan`,詰める:`ichidan`,解ける:`ichidan`,痛む:`godan`,伺う:`godan`,引き受ける:`ichidan`,向き合う:`godan`,酔う:`godan`,挙げる:`ichidan`,割る:`godan`,指す:`godan`,飽きる:`ichidan`,乾く:`godan`,叱る:`godan`,載る:`godan`,申し上げる:`ichidan`,教わる:`godan`,塗る:`godan`,慰める:`ichidan`,引き出す:`godan`,載せる:`ichidan`,分かれる:`ichidan`,表す:`godan`,改める:`ichidan`,減らす:`godan`,設ける:`ichidan`,占める:`ichidan`,なめる:`ichidan`,撫でる:`ichidan`,嫌がる:`godan`,滑る:`godan`,致す:`godan`,冷める:`ichidan`,腐る:`godan`,削る:`godan`,通り過ぎる:`ichidan`,憧れる:`ichidan`,冷える:`ichidan`,折る:`godan`,治す:`godan`,こぼす:`godan`,こぼれる:`ichidan`,咲く:`godan`,怒鳴る:`godan`,たまる:`godan`,鳴く:`godan`,作り出す:`godan`,飼う:`godan`,絞る:`godan`,汚す:`godan`,押し込む:`godan`,贈る:`godan`,締める:`ichidan`,切り替える:`ichidan`,あふれる:`ichidan`,潰れる:`ichidan`,曲げる:`ichidan`,掘る:`godan`,知り合う:`godan`,言い返す:`godan`,支払う:`godan`,取り囲む:`godan`,破れる:`ichidan`,取り込む:`godan`,止む:`godan`,凍る:`godan`,差し上げる:`ichidan`,向かい合う:`godan`,太る:`godan`,余る:`godan`,留める:`ichidan`,跳ぶ:`godan`,はめる:`ichidan`,持ち帰る:`godan`,サボる:`godan`,測る:`godan`,吠える:`ichidan`,枯れる:`ichidan`,掻く:`godan`,生まれ変わる:`godan`,写る:`godan`,建つ:`godan`,明ける:`ichidan`,走り回る:`godan`,通りかかる:`godan`,痩せる:`ichidan`,覚める:`ichidan`,投げ捨てる:`ichidan`,持ち歩く:`godan`,召し上がる:`godan`,採る:`godan`,かじる:`godan`,休める:`ichidan`,泊める:`ichidan`,組み立てる:`ichidan`,ためる:`ichidan`,基づく:`godan`,編む:`godan`,乾かす:`godan`,延ばす:`godan`,換える:`ichidan`,くたびれる:`ichidan`,受かる:`godan`,取り消す:`godan`,追い抜く:`godan`,かき混ぜる:`ichidan`,言い直す:`godan`,待ち合わせる:`ichidan`,作り直す:`godan`,引っ掛ける:`ichidan`,点く:`godan`,炒める:`ichidan`,おいでになる:`godan`,点ける:`ichidan`,振り込む:`godan`,降り出す:`godan`,降り続く:`godan`,書き直す:`godan`,掃く:`godan`,売り切れる:`ichidan`,呼びかける:`ichidan`,罹る:`godan`,ゆでる:`ichidan`,建て直す:`godan`,くわえる:`ichidan`,引き落とす:`godan`,笑わせる:`ichidan`,聞かせる:`ichidan`,思える:`ichidan`,怖がる:`godan`,済ませる:`ichidan`,もてる:`ichidan`,離れる:`ichidan`,近づく:`godan`,失う:`godan`,求める:`ichidan`,向ける:`ichidan`,きる:`godan`,食う:`godan`,襲う:`godan`,任せる:`ichidan`,救う:`godan`,望む:`godan`,助かる:`godan`,出会う:`godan`,避ける:`ichidan`,狙う:`godan`,抱える:`ichidan`,去る:`godan`,隠れる:`ichidan`,輝く:`godan`,耐える:`ichidan`,目指す:`godan`,訪れる:`ichidan`,迫る:`godan`,通じる:`ichidan`,抜く:`godan`,関わる:`godan`,目立つ:`godan`,保つ:`godan`,含める:`ichidan`,含む:`godan`,苦しむ:`godan`,至る:`godan`,訴える:`ichidan`,限る:`godan`,浮かべる:`ichidan`,浮かぶ:`godan`,倒す:`godan`,振り返る:`godan`,震える:`ichidan`,巻き込む:`godan`,取り戻す:`godan`,押さえる:`ichidan`,試す:`godan`,追いかける:`ichidan`,従う:`godan`,ふざける:`ichidan`,受け止める:`ichidan`,焦る:`godan`,見守る:`godan`,飛ばす:`godan`,裏切る:`godan`,振り向く:`godan`,応える:`ichidan`,満ちる:`ichidan`,恐れる:`ichidan`,覆う:`godan`,傷つける:`ichidan`,探る:`godan`,果たす:`godan`,飛び込む:`godan`,効く:`godan`,崩れる:`ichidan`,整える:`ichidan`,責める:`ichidan`,挟む:`godan`,漏れる:`ichidan`,祈る:`godan`,込める:`ichidan`,味わう:`godan`,潰す:`godan`,下りる:`ichidan`,傷つく:`godan`,寄せる:`ichidan`,刺す:`godan`,外れる:`ichidan`,巻く:`godan`,染まる:`godan`,満たす:`godan`,促す:`godan`,照らす:`godan`,注ぐ:`godan`,目覚める:`ichidan`,収まる:`godan`,返る:`godan`,述べる:`ichidan`,命じる:`ichidan`,招く:`godan`,導く:`godan`,放っておく:`godan`,つながる:`godan`,交わす:`godan`,積む:`godan`,下ろす:`godan`,盛り上がる:`godan`,落ち込む:`godan`,逃れる:`ichidan`,絡む:`godan`,整う:`godan`,異なる:`godan`,負う:`godan`,もたらす:`godan`,詰まる:`godan`,見逃す:`godan`,放す:`godan`,加わる:`godan`,溶ける:`ichidan`,散る:`godan`,乱れる:`ichidan`,生じる:`ichidan`,くっつく:`godan`,伴う:`godan`,乗り越える:`ichidan`,優れる:`ichidan`,雇う:`godan`,除く:`godan`,欠ける:`ichidan`,生かす:`godan`,入り込む:`godan`,近づける:`ichidan`,追い出す:`godan`,用いる:`ichidan`,憎む:`godan`,務める:`ichidan`,勧める:`ichidan`,敷く:`godan`,焼ける:`ichidan`,持ち込む:`godan`,尽きる:`ichidan`,取り上げる:`ichidan`,経る:`ichidan`,固める:`ichidan`,記す:`godan`,逃す:`godan`,争う:`godan`,備える:`ichidan`,築く:`godan`,思い切る:`godan`,好む:`godan`,つなぐ:`godan`,こだわる:`godan`,高める:`ichidan`,努める:`ichidan`,高まる:`godan`,定める:`ichidan`,役立つ:`godan`,歩む:`godan`,恵まれる:`ichidan`,強める:`ichidan`,うなずく:`godan`,つぶやく:`godan`,立ち止まる:`godan`,鍛える:`ichidan`,見渡す:`godan`,膨らむ:`godan`,吐き出す:`godan`,染める:`ichidan`,生き残る:`godan`,混じる:`godan`,言い切る:`godan`,吸い込む:`godan`,噛む:`godan`,たどり着く:`godan`,塞ぐ:`godan`,押し付ける:`ichidan`,手渡す:`godan`,考え込む:`godan`,見慣れる:`ichidan`,手放す:`godan`,見抜く:`godan`,そらす:`godan`,利く:`godan`,めくる:`godan`,捕らえる:`ichidan`,かしこまる:`godan`,見張る:`godan`,造る:`godan`,演じる:`ichidan`,浮かび上がる:`godan`,引き取る:`godan`,感じ取る:`godan`,傾く:`godan`,放る:`godan`,歩み寄る:`godan`,埋まる:`godan`,思い込む:`godan`,見失う:`godan`,任す:`godan`,弱る:`godan`,うつむく:`godan`,腰掛ける:`ichidan`,兼ねる:`ichidan`,釣る:`godan`,思い浮かべる:`ichidan`,引き返す:`godan`,踏み出す:`godan`,追い込む:`godan`,嗅ぐ:`godan`,混ざる:`godan`,潜る:`godan`,打ち明ける:`ichidan`,劣る:`godan`,遭う:`godan`,嘆く:`godan`,なぞる:`godan`,放り出す:`godan`,荒れる:`ichidan`,読み取る:`godan`,映す:`godan`,かばう:`godan`,やり直す:`godan`,呼び止める:`ichidan`,こする:`godan`,上回る:`godan`,駆け抜ける:`ichidan`,傾ける:`ichidan`,繰り広げる:`ichidan`,深める:`ichidan`,広まる:`godan`,薄れる:`ichidan`,濡らす:`godan`,飛び散る:`godan`,思い浮かぶ:`godan`,敵う:`godan`,湿る:`godan`,図る:`godan`,夢見る:`ichidan`,丸める:`ichidan`,祝う:`godan`,割り込む:`godan`,張り切る:`godan`,成り立つ:`godan`,溶かす:`godan`,練る:`godan`,出来上がる:`godan`,ささやく:`godan`,ずらす:`godan`,臨む:`godan`,付け加える:`ichidan`,禁じる:`ichidan`,誤る:`godan`,計る:`godan`,はまる:`godan`,申し出る:`ichidan`,引き離す:`godan`,詰め込む:`godan`,惜しむ:`godan`,取り返す:`godan`,触れ合う:`godan`,納める:`ichidan`,甘やかす:`godan`,越す:`godan`,飛び上がる:`godan`,縮める:`ichidan`,とどまる:`godan`,旅立つ:`godan`,濁る:`godan`,取り組む:`godan`,入れ替わる:`godan`,にらむ:`godan`,取り付ける:`ichidan`,欠かす:`godan`,決めつける:`ichidan`,立ち寄る:`godan`,流行る:`godan`,長引く:`godan`,取り除く:`godan`,駆け込む:`godan`,済ます:`godan`,費やす:`godan`,成し遂げる:`ichidan`,養う:`godan`,補う:`godan`,敗れる:`ichidan`,たどる:`godan`,書き込む:`godan`,見過ごす:`godan`,仕上げる:`ichidan`,組み合わせる:`ichidan`,悔やむ:`godan`,見舞う:`godan`,束ねる:`ichidan`,隔てる:`ichidan`,考え直す:`godan`,凝る:`godan`,荒らす:`godan`,引き込む:`godan`,探し出す:`godan`,積み重ねる:`ichidan`,芽生える:`ichidan`,欠く:`godan`,切り取る:`godan`,惑わす:`godan`,畳む:`godan`,衰える:`ichidan`,取り巻く:`godan`,就く:`godan`,競う:`godan`,入れ替える:`ichidan`,打ち消す:`godan`,焦げる:`ichidan`,定まる:`godan`,延びる:`ichidan`,溶け込む:`godan`,読み上げる:`ichidan`,取り合う:`godan`,弱まる:`godan`,追い返す:`godan`,沿う:`godan`,早まる:`godan`,そろえる:`ichidan`,蓄える:`ichidan`,損なう:`godan`,備わる:`godan`,立ち上げる:`ichidan`,わきまえる:`ichidan`,転じる:`ichidan`,早める:`ichidan`,痛める:`ichidan`,受け付ける:`ichidan`,当てはまる:`godan`,省く:`godan`,悩ます:`godan`,つなげる:`ichidan`,妨げる:`ichidan`,相次ぐ:`godan`,先立つ:`godan`,買い取る:`godan`,張り詰める:`ichidan`,飛び立つ:`godan`,すく:`godan`,組み込む:`godan`,引き止める:`ichidan`,引き渡す:`godan`,遡る:`godan`,縮む:`godan`,行き着く:`godan`,おごる:`godan`,絡まる:`godan`,ぶら下げる:`ichidan`,立ち並ぶ:`godan`,鎮める:`ichidan`,真似る:`ichidan`,見分ける:`ichidan`,打ち上げる:`ichidan`,抜け落ちる:`ichidan`,吸い取る:`godan`,むかつく:`godan`,区切る:`godan`,揚げる:`ichidan`,出回る:`godan`,浸す:`godan`,実る:`godan`,取りかかる:`godan`,表れる:`ichidan`,言い換える:`ichidan`,染み込む:`godan`,偏る:`godan`,言いつける:`ichidan`,腫れる:`ichidan`,釣り合う:`godan`,承る:`godan`,染みる:`ichidan`,散らかす:`godan`,思い立つ:`godan`,結う:`godan`,しびれる:`ichidan`,刻み込む:`godan`,取り寄せる:`ichidan`,見回る:`godan`,剥く:`godan`,積み重なる:`godan`,つまずく:`godan`,傷む:`godan`,かがむ:`godan`,使い果たす:`godan`,受け持つ:`godan`,にじみ出る:`ichidan`,差し伸べる:`ichidan`,行き過ぎる:`ichidan`,威張る:`godan`,ぶれる:`ichidan`,追い求める:`ichidan`,占う:`godan`,略す:`godan`,湧き出る:`ichidan`,親しむ:`godan`,読み返す:`godan`,追いつく:`godan`,追い立てる:`ichidan`,取り払う:`godan`,噛み合う:`godan`,取り替える:`ichidan`,見放す:`godan`,尖る:`godan`,耕す:`godan`,締めくくる:`godan`,速める:`ichidan`,考え出す:`godan`,納まる:`godan`,役立てる:`ichidan`,売り出す:`godan`,差し引く:`godan`,見積もる:`godan`,行き詰まる:`godan`,備え付ける:`ichidan`,折り畳む:`godan`,突き詰める:`ichidan`,問い合わせる:`ichidan`,使い分ける:`ichidan`,似せる:`ichidan`,おだてる:`ichidan`,負かす:`godan`,ぐらつく:`godan`,肥える:`ichidan`,適う:`godan`,冷え込む:`godan`,下回る:`godan`,漬ける:`ichidan`,出し合う:`godan`,乗り継ぐ:`godan`,欲張る:`godan`,刷り込む:`godan`,書き残す:`godan`,結びつける:`ichidan`,涼む:`godan`,織り込む:`godan`,膨らます:`godan`,まく:`godan`,語りかける:`ichidan`,寄り掛かる:`godan`,なぞらえる:`ichidan`,締め切る:`godan`,立て替える:`ichidan`,くるむ:`godan`,擦れ違う:`godan`,就ける:`ichidan`,もうかる:`godan`,結びつく:`godan`,飛びつく:`godan`,届け出る:`ichidan`,剥ける:`ichidan`,くみ取る:`godan`,さびる:`ichidan`,聞き直す:`godan`,賜る:`godan`,力づける:`ichidan`,伸び悩む:`godan`,迷わす:`godan`,やり抜く:`godan`,込み合う:`godan`,持て成す:`godan`,書き表す:`godan`,殺す:`godan`,叫ぶ:`godan`,問う:`tou`,及ぶ:`godan`,告げる:`ichidan`,響く:`godan`,差し出す:`godan`,構える:`ichidan`,張る:`godan`,増す:`godan`,突っ込む:`godan`,転がる:`godan`,背負う:`godan`,漂う:`godan`,控える:`ichidan`,貫く:`godan`,崩す:`godan`,甘える:`ichidan`,捕まる:`godan`,持ち上げる:`ichidan`,暴れる:`ichidan`,悟る:`godan`,刻む:`godan`,誓う:`godan`,伏せる:`ichidan`,こなす:`godan`,掲げる:`ichidan`,乗り込む:`godan`,恨む:`godan`,逆らう:`godan`,尽くす:`godan`,近寄る:`godan`,陥る:`godan`,引きずる:`godan`,誇る:`godan`,犯す:`godan`,施す:`godan`,添える:`ichidan`,下す:`godan`,収める:`ichidan`,持ち出す:`godan`,まとまる:`godan`,引き上げる:`ichidan`,微笑む:`godan`,呆れる:`ichidan`,戸惑う:`godan`,見下ろす:`godan`,操る:`godan`,振り回す:`godan`,遮る:`godan`,駆け寄る:`godan`,攻める:`ichidan`,駆ける:`ichidan`,突き出す:`godan`,挑む:`godan`,帯びる:`ichidan`,見合わせる:`ichidan`,跳ねる:`ichidan`,叶う:`godan`,振るう:`godan`,立ち去る:`godan`,見捨てる:`ichidan`,踏み込む:`godan`,継ぐ:`godan`,見据える:`ichidan`,引き寄せる:`ichidan`,唱える:`ichidan`,巡る:`godan`,しがみつく:`godan`,ごまかす:`godan`,閉じ込める:`ichidan`,仕える:`ichidan`,はしゃぐ:`godan`,叶える:`ichidan`,引き抜く:`godan`,捧げる:`ichidan`,見せつける:`ichidan`,いじめる:`ichidan`,途切れる:`ichidan`,見当たる:`godan`,仰ぐ:`godan`,装う:`godan`,燃やす:`godan`,昇る:`godan`,さらす:`godan`,緩む:`godan`,率いる:`ichidan`,潜む:`godan`,滅ぼす:`godan`,包み込む:`godan`,試みる:`ichidan`,緩める:`ichidan`,伝う:`godan`,脅す:`godan`,慕う:`godan`,言い放つ:`godan`,差し込む:`godan`,砕ける:`ichidan`,拒む:`godan`,押し寄せる:`ichidan`,寄り添う:`godan`,振る舞う:`godan`,刺さる:`godan`,絶える:`ichidan`,降り注ぐ:`godan`,秘める:`ichidan`,投げ出す:`godan`,飛び降りる:`ichidan`,思い返す:`godan`,閉ざす:`godan`,切り出す:`godan`,受け継ぐ:`godan`,退く:`godan`,存じる:`ichidan`,澄む:`godan`,仕込む:`godan`,滅びる:`ichidan`,浸る:`godan`,打ち込む:`godan`,引き起こす:`godan`,ためらう:`godan`,弾む:`godan`,溺れる:`ichidan`,作り上げる:`ichidan`,だます:`godan`,立ち向かう:`godan`,もむ:`godan`,なじむ:`godan`,見返す:`godan`,浮かれる:`ichidan`,赴く:`godan`,揺さぶる:`godan`,勤める:`ichidan`,揺らぐ:`godan`,生き延びる:`ichidan`,聞き出す:`godan`,突き刺す:`godan`,ずれる:`ichidan`,引き裂く:`godan`,引き継ぐ:`godan`,消え去る:`godan`,断つ:`godan`,阻む:`godan`,追い払う:`godan`,心得る:`ichidan`,もがく:`godan`,つまむ:`godan`,担う:`godan`,切り捨てる:`ichidan`,投げかける:`ichidan`,思い当たる:`godan`,募る:`godan`,浴びせる:`ichidan`,強いる:`ichidan`,寝かせる:`ichidan`,流れ込む:`godan`,宿す:`godan`,遠ざける:`ichidan`,見極める:`ichidan`,紛れる:`ichidan`,解き放つ:`godan`,見下す:`godan`,紡ぐ:`godan`,驚かす:`godan`,断ち切る:`godan`,取り残す:`godan`,極める:`ichidan`,ほっとく:`godan`,立ち直る:`godan`,励む:`godan`,ねだる:`godan`,交える:`ichidan`,遂げる:`ichidan`,歩き回る:`godan`,集う:`godan`,見て取る:`godan`,脅かす:`godan`,見透かす:`godan`,食い込む:`godan`,仕入れる:`ichidan`,言い残す:`godan`,留まる:`godan`,押し殺す:`godan`,見せかける:`ichidan`,侮る:`godan`,切り離す:`godan`,奪い取る:`godan`,懐く:`godan`,出くわす:`godan`,仕切る:`godan`,説く:`godan`,割り切る:`godan`,埋もれる:`ichidan`,果てる:`ichidan`,うろつく:`godan`,動じる:`ichidan`,流し込む:`godan`,にじむ:`godan`,押し出す:`godan`,なだめる:`ichidan`,くつろぐ:`godan`,怠る:`godan`,使いこなす:`godan`,うろたえる:`ichidan`,弄ぶ:`godan`,覆す:`godan`,透ける:`ichidan`,待ち受ける:`ichidan`,成る:`godan`,飢える:`ichidan`,名付ける:`ichidan`,突き止める:`ichidan`,鈍る:`godan`,正す:`godan`,積もる:`godan`,授ける:`ichidan`,呼び寄せる:`ichidan`,うなだれる:`ichidan`,見習う:`godan`,引き戻す:`godan`,拝む:`godan`,据える:`ichidan`,諭す:`godan`,問い詰める:`ichidan`,抱え込む:`godan`,指し示す:`godan`,よみがえる:`godan`,失せる:`ichidan`,乗り切る:`godan`,報う:`godan`,物語る:`godan`,見受ける:`ichidan`,思い描く:`godan`,広める:`ichidan`,見合う:`godan`,言い合う:`godan`,持ちかける:`ichidan`,突き放す:`godan`,飛び交う:`godan`,立ち入る:`godan`,囲う:`godan`,連なる:`godan`,損ねる:`ichidan`,案じる:`ichidan`,見入る:`godan`,見とれる:`ichidan`,踏まえる:`ichidan`,偽る:`godan`,委ねる:`ichidan`,晴らす:`godan`,食い止める:`ichidan`,持て余す:`godan`,やり過ごす:`godan`,言い張る:`godan`,絶つ:`godan`,とどめる:`ichidan`,古びる:`ichidan`,冴える:`ichidan`,暮れる:`ichidan`,次ぐ:`godan`,強まる:`godan`,過ぎ去る:`godan`,押し切る:`godan`,見通す:`godan`,打ち切る:`godan`,和らぐ:`godan`,乗り出す:`godan`,縮まる:`godan`,立ち会う:`godan`,際立つ:`godan`,見なす:`godan`,催す:`godan`,心がける:`ichidan`,言い渡す:`godan`,携わる:`godan`,富む:`godan`,営む:`godan`,打ち出す:`godan`,細める:`ichidan`,はじく:`godan`,訊ねる:`ichidan`,為す:`godan`,化ける:`ichidan`,跳ね上がる:`godan`,せかす:`godan`,よこす:`godan`,膨れる:`ichidan`,ぼやく:`godan`,無くす:`godan`,携える:`ichidan`,引き締まる:`godan`,ぼやける:`ichidan`,詫びる:`ichidan`,飛び回る:`godan`,躍る:`godan`,打ち付ける:`ichidan`,行き交う:`godan`,恐れ入る:`godan`,切り抜ける:`ichidan`,締まる:`godan`,降りかかる:`godan`,さいなむ:`godan`,あさる:`godan`,侵す:`godan`,やり遂げる:`ichidan`,それる:`ichidan`,もたれる:`ichidan`,踏ん張る:`godan`,かぶせる:`ichidan`,引っ掛かる:`godan`,渇く:`godan`,生やす:`godan`,ありふれる:`ichidan`,おびえる:`ichidan`,託す:`godan`,治まる:`godan`,手間取る:`godan`,先走る:`godan`,和らげる:`ichidan`,絡み合う:`godan`,行き届く:`godan`,欺く:`godan`,見いだす:`godan`,司る:`godan`,勝ち取る:`godan`,粘る:`godan`,打ち解ける:`ichidan`,老いる:`ichidan`,翻す:`godan`,念じる:`ichidan`,診る:`ichidan`,そそる:`godan`,彫る:`godan`,癒やす:`godan`,かき集める:`ichidan`,もめる:`ichidan`,あやす:`godan`,そぐ:`godan`,見落とす:`godan`,映える:`ichidan`,力尽きる:`ichidan`,かすれる:`ichidan`,栄える:`ichidan`,愛でる:`ichidan`,へこむ:`godan`,請け負う:`godan`,生まれ育つ:`godan`,育む:`godan`,見定める:`ichidan`,切り開く:`godan`,現す:`godan`,たたえる:`ichidan`,吸い上げる:`ichidan`,渋る:`godan`,突っ走る:`godan`,敬う:`godan`,しくじる:`godan`,謳う:`godan`,和む:`godan`,さらけ出す:`godan`,思いやる:`godan`,戯れる:`ichidan`,意気込む:`godan`,揺るがす:`godan`,かき回す:`godan`,思い詰める:`ichidan`,取り扱う:`godan`,千切れる:`ichidan`,やつれる:`ichidan`,話し込む:`godan`,忍ぶ:`godan`,極まる:`godan`,ゆがむ:`godan`,刈る:`godan`,せがむ:`godan`,培う:`godan`,生き抜く:`godan`,張り合う:`godan`,投じる:`ichidan`,挟まる:`godan`,安らぐ:`godan`,引き立てる:`ichidan`,持ち直す:`godan`,そびえる:`ichidan`,思い悩む:`godan`,見立てる:`ichidan`,及ぼす:`godan`,例える:`ichidan`,弱める:`ichidan`,呼び起こす:`godan`,群れる:`ichidan`,行き渡る:`godan`,縛り付ける:`ichidan`,取り立てる:`ichidan`,潤う:`godan`,押しやる:`godan`,見くびる:`godan`,恥じらう:`godan`,はばかる:`godan`,置き換える:`ichidan`,揺れ動く:`godan`,色づく:`godan`,鑑みる:`ichidan`,植え付ける:`ichidan`,剥がれる:`ichidan`,探し回る:`godan`,捕らわれる:`ichidan`,戒める:`ichidan`,見違える:`ichidan`,懐かしむ:`godan`,塗り替える:`ichidan`,惑う:`godan`,駆けつける:`ichidan`,ほぐす:`godan`,志す:`godan`,先んじる:`ichidan`,論じる:`ichidan`,表立つ:`godan`,黒ずむ:`godan`,思いとどまる:`godan`,分け与える:`ichidan`,張り出す:`godan`,切らす:`godan`,押し通す:`godan`,語り継ぐ:`godan`,割り振る:`godan`,駆り立てる:`ichidan`,いじける:`ichidan`,滞る:`godan`,掬う:`godan`,貸し出す:`godan`,抜き出す:`godan`,則る:`godan`,割り当てる:`ichidan`,こじれる:`ichidan`,はらむ:`godan`,まくる:`godan`,踏み切る:`godan`,狭まる:`godan`,引き付ける:`ichidan`,賄う:`godan`,いたわる:`godan`,咲き誇る:`godan`,拭き取る:`godan`,慣らす:`godan`,馳せる:`ichidan`,度重なる:`godan`,似通う:`godan`,掛け合う:`godan`,踏み越える:`ichidan`,挙がる:`godan`,くじける:`ichidan`,凝らす:`godan`,澄ます:`godan`,繕う:`godan`,狭める:`ichidan`,ゆがめる:`ichidan`,推し量る:`godan`,勝ち抜く:`godan`,取り締まる:`godan`,噛み付く:`godan`,絞り込む:`godan`,研ぐ:`godan`,供える:`ichidan`,手がける:`ichidan`,晴れ渡る:`godan`,当てはめる:`ichidan`,来す:`godan`,障る:`godan`,薦める:`ichidan`,すごむ:`godan`,使い込む:`godan`,突っ張る:`godan`,薄まる:`godan`,織る:`godan`,報じる:`ichidan`,かたどる:`godan`,怠ける:`ichidan`,牛耳る:`godan`,持ち運ぶ:`godan`,薄める:`ichidan`,つぶる:`godan`,省みる:`ichidan`,暖める:`ichidan`,充てる:`ichidan`,押し込める:`ichidan`,思い上がる:`godan`,問いかける:`ichidan`,煮詰める:`ichidan`,けなす:`godan`,修める:`ichidan`,売り込む:`godan`,はかどる:`godan`,育て上げる:`ichidan`,出しゃばる:`godan`,講じる:`ichidan`,潤す:`godan`,ぼける:`ichidan`,練り上げる:`ichidan`,働かす:`godan`,凝り固まる:`godan`,すっ飛ばす:`godan`,盛り込む:`godan`,相手取る:`godan`,危ぶむ:`godan`,にぎわう:`godan`,はびこる:`godan`,取り次ぐ:`godan`,関わり合う:`godan`,くじく:`godan`,廃れる:`ichidan`,掘り下げる:`ichidan`,咲き乱れる:`ichidan`,しょい込む:`godan`,剥がす:`godan`,切り立つ:`godan`,書き留める:`ichidan`,擦り切れる:`ichidan`,食い違う:`godan`,超す:`godan`,推し進める:`ichidan`,買い求める:`ichidan`,見かける:`ichidan`,うずめる:`ichidan`,取りやめる:`ichidan`,興す:`godan`,買い占める:`ichidan`,付け込む:`godan`,呆れ果てる:`ichidan`,踏み入れる:`ichidan`,耐え抜く:`godan`,てこずる:`godan`,ちりばめる:`ichidan`,耳慣れる:`ichidan`,かさむ:`godan`,売れ残る:`godan`,立ち返る:`godan`,乗り上げる:`ichidan`,もくろむ:`godan`,手なずける:`ichidan`,練り直す:`godan`,ほぐれる:`ichidan`,ひねり出す:`godan`,印象づける:`ichidan`,ほどける:`ichidan`,傷める:`ichidan`,取り決める:`ichidan`,交う:`godan`,すり減らす:`godan`,どける:`ichidan`,すすぐ:`godan`,羽ばたく:`godan`,孵る:`godan`,立ち退く:`godan`,勤まる:`godan`,差し替える:`ichidan`,立ち戻る:`godan`,書き入れる:`ichidan`,やり通す:`godan`,骨折る:`godan`,そぎ落とす:`godan`,裏付ける:`ichidan`,数え上げる:`ichidan`,組み入れる:`ichidan`,埋め合わせる:`ichidan`,取り交わす:`godan`,埋め立てる:`ichidan`,織り成す:`godan`,継ぎ足す:`godan`,褒めたたえる:`ichidan`,はう:`godan`,襲いかかる:`godan`,嵩張る:`godan`,書き取る:`godan`,知り抜く:`godan`,振り向ける:`ichidan`,ばてる:`ichidan`,解かす:`godan`,濾す:`godan`,伸べる:`ichidan`,積み立てる:`ichidan`,根差す:`godan`,憩う:`godan`,割り引く:`godan`,聞きつける:`ichidan`,くみ上げる:`ichidan`,植え替える:`ichidan`,畳み込む:`godan`,痩せ衰える:`ichidan`,孵す:`godan`,ずれ込む:`godan`,取り結ぶ:`godan`,かけ離れる:`ichidan`,くびれる:`ichidan`,干からびる:`ichidan`,てらう:`godan`,適える:`ichidan`,繰り越す:`godan`,はみ出す:`godan`,かわいがる:`godan`,やられる:`ichidan`,はじける:`ichidan`,弔う:`godan`,忌む:`godan`,搾る:`godan`,縫う:`godan`,茂る:`godan`,詠む:`godan`,謹む:`godan`,乞う:`tou`,捉える:`ichidan`,罵る:`godan`,蹴る:`godan`,𠮟る:`godan`,あびる:`ichidan`,かける:`ichidan`,出来る:`ichidan`,がっかりする:`suru`,対処する:`suru`,寂しがる:`godan`,首になる:`godan`,役に立つ:`godan`,気に入る:`godan`,気になる:`godan`,気にする:`suru`,身につける:`ichidan`,気が付く:`godan`,お目にかかる:`godan`,ご覧になる:`godan`,気を付ける:`ichidan`,腹が立つ:`godan`,買って出る:`ichidan`,拍車をかける:`ichidan`,身になる:`godan`,脚光を浴びる:`ichidan`,ご飯を食べる:`ichidan`,お風呂に入る:`godan`,相談に乗る:`godan`,気がつく:`godan`,世話をする:`suru`,支障を来す:`godan`,目の当たりにする:`suru`,措置を講じる:`ichidan`,念頭に置く:`godan`},x=()=>({name:`Pelajar`,goal:10,kana:!0,rom:!0,audio:!0,records:{},days:{},quiz:{right:0,total:0},sentence:{right:0,total:0},category:`all`,last:`laptop`,order:null});function S(e=0,t=/* @__PURE__ */ new Date){let n=new Date(t);return n.setDate(n.getDate()+e),[n.getFullYear(),String(n.getMonth()+1).padStart(2,`0`),String(n.getDate()).padStart(2,`0`)].join(`-`)}function C(e,t=/* @__PURE__ */ new Date){let n=t=>e.days[t]?.length||e.activity?.[t],r=0,i=n(S(0,t))?0:-1;for(;n(S(i--,t));)r++;return r}function w(e,t,n,r=`cards`,i=S()){let a=e.days[i]??=[];a.includes(t)||a.push(t);let o=e.records[t]??={};n!==`seen`&&(o.status=n?`known`:`hard`,n||(o.misses=(o.misses||0)+1),r!==`cards`&&(e[r].total++,n&&e[r].right++))}const T=/* @__PURE__ */ new Map;function E(e,t){return t===`all`?m.slice():[`saved`,`hard`,`known`,`new`].includes(t)?D(e,t):(T.has(t)||T.set(t,D(e,t)),T.get(t).slice())}function D(e,t){let n=t=>e.records[t.id]?.status;return t===`saved`?Object.keys(e.records).filter(t=>e.records[t]?.saved&&Object.hasOwn(f,t)).map(e=>f[e]):t===`known`||t===`hard`?Object.keys(e.records).filter(n=>e.records[n]?.status===t&&Object.hasOwn(f,n)).map(e=>f[e]).sort((t,n)=>(e.records[n.id].misses||0)-(e.records[t.id].misses||0)):t===`new`?m.filter(e=>!n(e)):t===`verb`?m.filter(e=>!!b[e.jp]):/^n[1-5]$/.test(t)?m.filter(e=>e.level===t):m.filter(e=>t===`all`||e.cat===t||e.unit===t)}function O(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function k(e,t){let n=O(E(e,t));if(![`hard`,`known`,`saved`,`new`].includes(t)){let t=t=>({hard:0,known:2})[e.records[t.id]?.status]??1;n.sort((e,n)=>t(e)-t(n))}return n.slice(0,10).map((e,r)=>({word:e,reverse:r%2==1,options:O([e,...N(e,n.length>=4&&t!==`all`?n:m.filter(t=>t.cat===e.cat))])}))}function A(e){return d.filter(t=>e===`all`||t.categories.includes(e)).map(e=>{let t=O(e.tokens.map((e,t)=>t)),n=t.map(t=>e.tokens[t].jp).join(``);return e.valid.includes(n)&&t.push(t.shift()),{...e,bank:t,picked:[],hint:!1}})}function j(e){return e.valid.includes(e.picked.map(t=>e.tokens[t].jp).join(``))}function M(e,t,n=!1){let r=E(e,t);if(n&&Array.isArray(e.order)&&e.order.length){let t=new Set(r.map(e=>e.id)),n=new Set(e.order.filter(e=>t.has(e)));return[...n].map(e=>f[e]).concat(O(r.filter(e=>!n.has(e.id))))}return r}function N(e,t){let n=[e],r=e=>{for(let t of O(e))if(n.some(e=>e.jp===t.jp||e.kana===t.kana||e.meaning.toLowerCase().split(`,`)[0]===t.meaning.toLowerCase().split(`,`)[0])||n.push(t),n.length===4)break};return r(t),n.length<4&&r(m),n.slice(1)}const P={hiragana:/* @__PURE__ */ `あ.い.う.え.お.か.き.く.け.こ.さ.し.す.せ.そ.た.ち.つ.て.と.な.に.ぬ.ね.の.は.ひ.ふ.へ.ほ.ま.み.む.め.も.や.ゆ.よ.ら.り.る.れ.ろ.わ.を.ん.が.ぎ.ぐ.げ.ご.ざ.じ.ず.ぜ.ぞ.だ.ぢ.づ.で.ど.ば.び.ぶ.べ.ぼ.ぱ.ぴ.ぷ.ぺ.ぽ.きゃ.きゅ.きょ.しゃ.しゅ.しょ.ちゃ.ちゅ.ちょ.にゃ.にゅ.にょ.ひゃ.ひゅ.ひょ.みゃ.みゅ.みょ.りゃ.りゅ.りょ.ぎゃ.ぎゅ.ぎょ.じゃ.じゅ.じょ.びゃ.びゅ.びょ.ぴゃ.ぴゅ.ぴょ.ふぁ.ふぃ.ふぇ.ふぉ.うぃ.うぇ.うぉ.いぇ.てぃ.でぃ.とぅ.どぅ.しぇ.じぇ.ちぇ.つぁ.ゔぁ.ゔぃ.ゔぇ.ゔぉ`.split(`.`),katakana:/* @__PURE__ */ `ア.イ.ウ.エ.オ.カ.キ.ク.ケ.コ.サ.シ.ス.セ.ソ.タ.チ.ツ.テ.ト.ナ.ニ.ヌ.ネ.ノ.ハ.ヒ.フ.ヘ.ホ.マ.ミ.ム.メ.モ.ヤ.ユ.ヨ.ラ.リ.ル.レ.ロ.ワ.ヲ.ン.ガ.ギ.グ.ゲ.ゴ.ザ.ジ.ズ.ゼ.ゾ.ダ.ヂ.ヅ.デ.ド.バ.ビ.ブ.ベ.ボ.パ.ピ.プ.ペ.ポ.キャ.キュ.キョ.シャ.シュ.ショ.チャ.チュ.チョ.ニャ.ニュ.ニョ.ヒャ.ヒュ.ヒョ.ミャ.ミュ.ミョ.リャ.リュ.リョ.ギャ.ギュ.ギョ.ジャ.ジュ.ジョ.ビャ.ビュ.ビョ.ピャ.ピュ.ピョ.ファ.フィ.フェ.フォ.ウィ.ウェ.ウォ.イェ.ティ.ディ.トゥ.ドゥ.シェ.ジェ.チェ.ツァ.ヴァ.ヴィ.ヴェ.ヴォ`.split(`.`),kanji:/* @__PURE__ */ `一.二.三.四.五.六.七.八.九.十.百.千.万.億.零.数.円.金.分.半.日.月.火.水.木.土.曜.年.時.間.今.週.毎.朝.昼.夜.夕.午.前.後.人.子.女.男.父.母.兄.姉.弟.妹.友.私.家.族.親.夫.妻.先.生.名.山.川.田.空.天.気.雨.雪.風.花.草.林.森.海.石.星.春.夏.秋.冬.上.下.中.外.右.左.東.西.南.北.国.町.村.道.車.駅.店.門.入.出.学.校.本.語.文.字.漢.英.読.書.聞.話.言.教.室.紙.答.問.試.験.何.行.来.帰.食.飲.見.買.売.休.会.立.座.歩.走.作.使.開.閉.選.比.大.小.高.安.新.古.長.白.黒.赤.青.手.足.目.口.耳.頭.心.体.力.電.携.帯.機.計.画.面.音.楽.写.真.自.転.動.物.料.理.飯.茶.魚.代.貸.借.払.送.返.品.商.注.旅.通.路.運.急.特.発.始.終.乗.降.業.集.研.究.進.卒.課.題.習.予.復.残.部.社.員.同.者.助.別.招.病.院.痛.温.度.重.血.知.思.泣.笑.喜.悲.待.約.束.意.持.覚.忘.条.件.期.限.内.容.変.更.結.果.断.的.由.情.事.状.況.責.任.判.経.済.政.治.法.律.育.民.市.世.平.和.産.農.費.用.質.価.格.値.候.圧.湿.洋.災.害.震.地.停.資.源.然.保.護.対.策.防.避.難.景.方.場.明.京.主.不.強.公.野.以.多.正.界.元.近.考.死.台.広.住.有.少.工.建.止.切.起.着.銀.早.映.医.仕.去.味.歌.悪.図.館.屋.色.服.肉.堂.鳥.勉.里.牛.犬.議.連.合.相.定.回.米.実.関.決.全.表.戦.最.現.調.化.当.首.性.要.制.務.成.取.都.加.受.続.記.初.指.権.支.点.報.活.原.共.得.解.交.向.際.勝.告.反.認.参.利.組.信.在.側.引.求.所.次.昨.論.官.増.係.感.投.示.打.直.両.式.確.必.演.歳.争.談.能.無.位.置.流.疑.過.局.放.常.球.職.与.供.役.構.割.身.付.説.優.収.違.消.神.番.規.術.備.宅.配.警.席.訪.想.声.念.労.例.追.葉.伝.働.形.落.好.退.負.渡.失.差.末.守.若.種.美.命.福.望.非.観.察.段.横.深.申.様.財.港.識.呼.達.良.程.満.敗.突.光.科.積.他.処.太.客.否.師.登.易.速.存.飛.殺.号.単.破.除.完.捕.危.給.苦.迎.園.具.辞.因.馬.愛.富.彼.未.舞.亡.冷.適.婦.寄.込.顔.類.余.王.背.熱.宿.薬.険.頼.船.途.許.抜.便.留.罪.努.精.散.静.婚.浮.絶.幸.押.倒.等.老.曲.庭.徒.勤.遅.居.雑.困.欠.刻.賛.抱.犯.恐.息.遠.戻.願.絵.越.欲.互.似.列.探.逃.遊.迷.夢.君.緒.折.暮.酒.晴.掛.到.寝.暗.盗.吸.陽.御.歯.吹.娘.誤.洗.畑.慣.礼.窓.昔.貧.怒.泳.祖.杯.疲.皆.鳴.腹.煙.眠.怖.頂.箱.晩.寒.髪.忙.才.靴.恥.偶.偉.猫.幾.党.協.総.区.領.県.設.改.府.査.委.軍.団.各.島.革.勢.減.再.税.営.可.補.境.導.副.算.輸.述.線.州.武.象.域.額.欧.担.準.賞.辺.造.被.技.低.移.個.脳.極.含.蔵.量.型.針.専.谷.史.階.管.兵.接.細.効.丸.湾.録.省.旧.橋.岸.周.材.戸.央.券.編.捜.竹.超.並.療.採.競.介.根.販.歴.将.幅.般.貿.講.装.諸.劇.河.航.鉄.児.禁.印.逆.換.久.短.油.暴.輪.占.植.清.倍.均.芸.署.伸.爆.陸.玉.波.延.羽.固.則.乱.普.測.豊.厚.齢.囲.略.承.順.岩.練.軽.了.庁.城.患.層.版.令.角.絡.損.募.裏.仏.績.築.貨.混.昇.池.季.永.著.誌.庫.刊.像.香.坂.底.布.寺.宇.巨.希.触.依.籍.汚.枚.複.郵.仲.栄.札.板.骨.傾.届.巻.燃.跡.包.駐.弱.紹.雇.替.預.焼.簡.章.臓.贈.照.薄.群.秒.奥.詰.双.孝.刺.純.翌.快.片.敬.悩.泉.皮.漁.荒.貯.硬.埋.柱.祭.袋.筆.訓.浴.童.宝.封.胸.砂.塩.賢.腕.兆.床.毛.緑.尊.祝.柔.殿.濃.液.衣.肩.幼.荷.泊.黄.甘.臣.浅.掃.雲.掘.捨.軟.沈.凍.乳.恋.紅.郊.腰.炭.踊.冊.勇.械.菜.珍.卵.湖.喫.干.虫.刷.湯.溶.鉱.涙.匹.孫.鋭.枝.塗.軒.毒.叫.拝.氷.乾.棒.祈.拾.粉.糸.綿.汗.銅.瓶.咲.召.缶.隻.脂.蒸.肌.耕.鈍.泥.隅.灯.辛.磨.麦.姓.筒.鼻.粒.詞.胃.畳.机.膚.濯.塔.沸.灰.菓.帽.枯.涼.舟.貝.符.憎.皿.肯.燥.畜.挟.曇.滴.伺.氏.統.第.派.案.基.提.挙.応.企.検.藤.沢.裁.証.援.施.井.展.態.鮮.視.幹.独.宮.率.衛.張.監.環.審.義.訴.株.姿.閣.韓.衆.評.岡.影.松.撃.佐.核.整.融.製.票.渉.響.阪.推.請.器.士.討.攻.崎.督.授.催.及.憲.離.激.摘.系.批.郎.健.盟.従.修.隊.織.拡.故.振.弁.就.異.献.厳.維.浜.遺.塁.邦.素.遣.抗.模.雄.益.緊.標.宣.昭.廃.江.僚.吉.盛.皇.臨.踏.壊.債.興.儀.創.障.継.筋.狙.闘.葬.司.康.善.逮.迫.惑.崩.紀.聴.脱.級.博.締.救.執.房.撤.削.密.措.志.載.陣.我.為.抑.幕.染.奈.傷.択.秀.徴.弾.償.功.拠.秘.拒.刑.塚.致.繰.尾.描.鈴.盤.項.喪.伴.養.懸.街.契.掲.躍.棄.邸.縮.還.属.慮.枠.恵.露.沖.緩.節.需.射.購.揮.充.貢.鹿.却.端.賃.獲.郡.併.徹.貴.埼.衝.焦.奪.浦.析.譲.称.納.樹.挑.誘.紛.至.宗.促.慎.控.握.宙.俊.銭.渋.銃.操.診.託.撮.誕.侵.括.謝.駆.透.津.壁.稲.仮.裂.敏.是.排.裕.堅.訳.芝.綱.典.賀.扱.顧.看.訟.戒.祉.誉.歓.奏.勧.騒.閥.甲.縄.郷.揺.免.既.薦.隣.華.範.隠.徳.哲.杉.釈.己.妥.威.豪.熊.滞.微.隆.症.暫.忠.倉.肝.喚.沿.妙.唱.索.誠.襲.懇.俳.柄.驚.麻.剤.瀬.趣.陥.斎.貫.仙.慰.序.旬.兼.聖.旨.即.柳.舎.偽.較.覇.詳.抵.脅.茂.犠.旗.距.雅.飾.網.竜.詩.繁.翼.茨.潟.敵.魅.嫌.斉.敷.擁.圏.酸.罰.滅.礎.腐.脚.潮.梅.尽.僕.桜.滑.孤.炎.賠.句.寿.鋼.頑.鎖.彩.摩.励.縦.輝.蓄.軸.巡.稼.瞬.砲.噴.誇.祥.牲.秩.帝.唆.阻.泰.賄.撲.堀.菊.絞.縁.唯.膨.矢.耐.塾.漏.慶.猛.芳.懲.剣.彰.棋.丁.恒.揚.冒.曽.倫.陳.憶.潜.梨.仁.克.岳.概.拘.墓.黙.須.偏.雰.遇.諮.狭.卓.亀.糧.簿.炉.牧.殊.殖.艦.輩.穴.奇.慢.鶴.謀.暖.拍.朗.丈.寛.覆.胞.隔.浄.没.暇.肺.貞.鑑.飼.陰.銘.随.烈.尋.稿.丹.啓.丘.棟.壌.漫.玄.粘.悟.舗.妊.熟.恩.騰.往.豆.遂.狂.栃.岐.陛.緯.培.衰.艇.屈.径.淡.抽.披.廷.錦.准.暑.奨.浸.剰.胆.繊.駒.虚.霊.帳.悔.諭.惨.虐.翻.墜.沼.据.肥.徐.糖.搭.盾.脈.滝.軌.俵.妨.擦.鯨.荘.諾.雷.漂.懐.勘.栽.拐.駄.添.冠.斜.鏡.浪.亜.覧.詐.壇.勲.魔.酬.紫.紋.卸.奮.欄.逸.涯.拓.眼.獄.尚.阜.彫.穏.顕.巧.矛.垣.欺.釣.粧.葛.粛.愚.遭.架.鬼.庶.稚.滋.幻.煮.姫.誓.把.践.呈.疎.仰.剛.疾.征.砕.謡.嫁.謙.后.嘆.菌.鎌.巣.頻.琴.班.棚.潔.酷.宰.廊.寂.伏.碁.俗.漠.邪.晶.墨.鎮.洞.履.劣.那.殴.娠.奉.憂.朴.亭.怪.酔.惜.穫.佳.潤.悼.乏.該.赴.桑.髄.虎.盆.穂.壮.堤.飢.傍.疫.累.痴.搬.癒.寸.郭.尿.凶.吐.宴.賓.虜.陶.鐘.憾.畿.磁.弥.昆.粗.訂.芽.尻.傘.騎.寧.循.忍.怠.如.寮.鉛.珠.凝.苗.獣.哀.跳.匠.垂.蛇.澄.縫.僧.眺.唐.呉.凡.憩.媛.溝.恭.刈.睡.錯.伯.穀.柿.陵.霧.魂.弊.妃.舶.餓.腎.窮.掌.麗.臭.釜.悦.刃.縛.暦.宜.盲.粋.辱.轄.猿.弦.窒.炊.洪.摂.飽.冗.桃.狩.朱.渦.紳.枢.碑.鍛.刀.鼓.裸.猶.塊.旋.弓.幣.膜.扇.脇.腸.槽.鍋.慈.伐.漬.糾.墳.坪.紺.慌.娯.舌.羅.坊.峡.俸.厘.峰.醸.弔.乙.汁.尼.遍.衡.薫.瓦.猟.羊.款.閲.偵.喝.敢.胎.酵.憤.豚.遮.扉.硫.赦.挫.窃.泡.又.慨.紡.恨.肪.扶.戯.忌.濁.奔.斗.迅.肖.鉢.朽.殻.享.藩.沙.媒.鶏.禅.嘱.胴.迭.挿.嵐.椎.絹.陪.剖.譜.悠.淑.帆.暁.傑.笛.奴.誰.錠.拳.遷.拙.侍.尺.峠.篤.渇.俺.叔.雌.堪.叙.酢.吟.逓.痕.袖.甚.妖.闇.崇.漆.岬.癖.愉.捉.礁.屯.姻.賭.擬.塀.唇.睦.閑.幽.曹.詠.卑.侮.鋳.抹.尉.隷.禍.酪.茎.汎.頃.帥.逝.汽.謎.匿.爪.鍵.襟.蛍.寡.痢.庸.坑.藍.賊.搾.臼.畔.唄.孔.呂.拷.嬢.渓.翁.廉.牙.謹.瞳.湧.窯.褒.醜.升.殉.煩.枕.劾.堕.丼.租.桟.惧.婿.慕.罷.矯.某.囚.虹.泌.漸.膳.蚊.厄.藻.嫡.呪.斬.怨.串.嚇.凸.腫.韻.霜.餅.硝.箸.勅.棺.儒.斑.摯.愁.楼.眉.薪.堆.褐.賜.繕.栓.芯.蜜.凹.艶.股.匂.玩.錬.蜂.衷.逐.斥.詔.椅.叱.挨.憧.宵.妄.酌.蚕.餌.頒.肢.謄.脊.嗣.凄.嫉.膝.恣.畝.抄.麺.戴.爽.裾.惰.蛮.旺.冥.壱.瑠.侯.麓.弧.稽.蹴.訃.剥.蓋.畏.喉.附.但.芋.拭.頬.婆.貼.倣.諦.煎.緻.哺.罵.乞.倹.嗅.蔑.繭.且.丙.伎.侶.傲.僅.冶.刹.剝.勃.勾.吏.咽.唾.喩.嘲.塑.塞.塡.填.墾.妬.宛.崖.巾.弄.弐.彙.慄.憬.戚.拉.拶.捗.捻.斤.旦.昧.曖.朕.柵.桁.梗.楷.毀.氾.汰.沃.淫.溺.潰.濫.爵.璃.璧.璽.痘.痩.瘍.瞭.窟.箇.箋.籠.綻.羞.羨.耗.肘.腺.臆.舷.苛.萎.蔽.虞.詣.詮.諧.謁.貌.貪.賂.賦.踪.辣.遜.遡.遵.酎.醒.采.錮.隙.頓.頰.顎.骸.鬱.𠮟.鳩.毅.胡.蝶.斐.暢.杏.雛.彗.叶.冴.嵩.伊.智.弘.彦.阿.李.浩.宏.之.昌.靖.也.旭.磯.聡.曙.萩.栗.嘉.辰.霞.淳.桂.晋.晃.桐.鷹.猪.紘.庄.敦.祐.鵬.亘.笹.綾.稔.楊.駿.亮.椿.圭.蓮.瑞.伍.蘭.秦.茅.輔.郁.楠.玲.翔.肇.亨.嶺.喬.寅.乃.洲.樺.槙.巌.峻.槻.琢.蕉.琉.朋.遼.橘.漱.苑.巽.杜.欣.巴.禎.稜.倭.魁.鴻.於.赳.葵.禄.孟.尭.巳.芹.鳳.馨.慧.彬.匡.欽.嵯.綜.翠.鮎.榛.惣.蔦.隼.渚.稀.芙.皐.惟.佑.耀.黛.渥.惇.脩.甫.嬉.蒼.暉.只.檀.凱.梓.丑.汐.絢.朔.伽.黎.萌.偲.允.蒔.鯉.遥.舜.瑛.彪.卯.綺.茜.凌.皓.洸.毬.緋.鯛.怜.邑.碧.啄.穣.酉.悌.柚.丞.亥.亦.伶.侃.侑.倖.凜.凪.勁.勺.匁.叡.哉.奎.宥.崚.恕.捷.捺.昂.昴.晏.晟.晨.柊.柾.栞.梢.梧.椋.椰.楓.洵.滉.澪.熙.燎.燦.燿.爾.玖.琳.瑚.瑳.瑶.眸.碩.竣.笙.紗.紬.絃.綸.耶.胤.脹.茄.茉.莉.莞.菖.菫.蓉.蕗.衿.袈.裟.詢.誼.諄.諒.迪.銑.錘.鞠.頌.颯.麟.麿`.split(`.`)},F=[1,3,7,14,30,60],I=[`quiz`,`sentence`,`typing`,`listening`,`review`,`grammar`],L=m.map(e=>e.id),R=e=>typeof e==`string`&&Object.hasOwn(f,e),z=e=>u.some(t=>e===t.id)||[`hard`,`known`,`saved`,`new`].includes(e),B=e=>Number.isSafeInteger(e)&&e>0?e:0,V=e=>typeof e==`string`&&/^\d{4}-\d\d-\d\d$/.test(e),H=(e,t)=>S(t,/* @__PURE__ */ new Date(e+`T12:00:00`));function U(){let e={...x(),xp:0,extra:{},mocks:{},activity:{},badges:{},chapters:{},letters:{},notes:{},cursorAt:0};for(let t of I)e[t]??={right:0,total:0};return e}const W=(e,t=S())=>Object.keys(e.records).filter(n=>e.records[n]?.due<=t&&R(n)).map(e=>f[e]).sort((t,n)=>e.records[t.id].due.localeCompare(e.records[n.id].due)),G=e=>Object.values(e.records).map(e=>e.due).filter(Boolean).sort()[0],K=e=>1+Math.floor(e.xp/100),q=(e,t=0)=>Array.from({length:8},(n,r)=>e.chapters[t*8+r]).filter(e=>e?.best>=80).length,J=[[`first`,`Langkah pertama`,`Raih XP pertamamu`,`flag`,e=>e.xp>0],[`ten`,`Pencinta kata`,`Hafal 10 kata`,`book`,e=>Object.values(e.records).filter(e=>e.status===`known`).length>=10],[`listen`,`Telinga tajam`,`Jawab benar 10 soal menyimak`,`sound`,e=>e.listening.right>=10],[`type`,`Jari terampil`,`Ketik 10 jawaban benar`,`keyboard`,e=>e.typing.right>=10],[`recall`,`Daya ingat`,`Jawab benar 10 soal ulasan`,`rotate`,e=>e.review.right>=10],[`chain`,`Konsisten`,`Belajar 3 hari beruntun`,`flame`,(e,t)=>C(e,/* @__PURE__ */ new Date(t+`T12:00:00`))>=3],[`chapter`,`Naik kelas`,`Lulus satu bab N5`,`target`,e=>q(e)>0],[`graduate`,`Penjelajah N5`,`Lulus seluruh 8 bab`,`trophy`,e=>q(e)===8],[`n4pass`,`Penjelajah N4`,`Lulus seluruh 8 bab N4`,`trophy`,e=>q(e,1)===8],[`n2pass`,`Penjelajah N2`,`Lulus seluruh 8 bab N2`,`trophy`,e=>q(e,3)===8],[`n1pass`,`Penjelajah N1`,`Lulus seluruh 8 bab N1`,`trophy`,e=>q(e,4)===8],[`n3pass`,`Penjelajah N3`,`Lulus seluruh 8 bab N3`,`trophy`,e=>q(e,2)===8]];function Y(e,t){for(let[n,,,,r]of J)!e.badges[n]&&r(e,t)&&(e.badges[n]=t)}const X=e=>typeof e==`string`&&/^n[1-5]$/.test(e),Z=[`ubah`,`partikel`,`dialog`,`simulasi`,`penempatan`,`harian`],Q=e=>typeof e==`string`&&/^[a-z0-9-]{1,80}$/.test(e)&&!Object.hasOwn(Object.prototype,e);function te(e,t){e.extra??={},e.mocks??={};for(let n of Z){let r=t.extra?.[n];if(!r)continue;let i=e.extra[n]??={total:0,right:0,miss:{},recent:{}};i.total+=B(r.total),i.right+=Math.min(B(r.total),B(r.right));for(let[e,t]of Object.entries(r.recent||{}))Q(e)&&B(t)>(i.recent[e]||0)&&(i.recent[e]=t,r.miss?.[e]?i.miss[e]=!0:delete i.miss[e])}X(t.planLevel)&&B(t.planAt)>(e.planAt||0)&&(e.planLevel=t.planLevel,e.planAt=t.planAt),X(t.placement?.level)&&B(t.placement.at)>(e.placement?.at||0)&&(e.placement={at:t.placement.at,level:t.placement.level,score:Math.min(100,B(t.placement.score))});for(let[n,r]of Object.entries(t.mocks||{}))if(X(n)&&r){let t=e.mocks[n]??={best:0,tries:0};t.tries+=B(r.tries),t.best=Math.max(t.best,Math.min(100,B(r.best)))}}function $(e,t,n){if(!t||typeof t!=`object`)return;t.checkpointAt>(e.checkpointAt||0)&&y(t.checkpoint)&&(e.checkpointAt=B(t.checkpointAt),e.checkpoint=t.checkpoint),te(e,t);let r=!Object.keys(e.records).length&&!e.xp;for(let[n,r]of Object.entries(t.days||{}))V(n)&&Array.isArray(r)&&(e.days[n]=[.../* @__PURE__ */ new Set([...e.days[n]||[],...r.filter(R)])]);for(let n of Object.keys(t.activity||{}))V(n)&&(e.activity[n]=1);for(let[r,i]of Object.entries(t.records||{})){if(!R(r)||!i)continue;let t=e.records[r]??={};i.saved&&!t.markAt&&(t.saved=!0),[`known`,`hard`].includes(i.status)&&(t.misses=(t.misses||0)+B(i.misses),(!t.status||B(i.at)>B(t.at))&&Object.assign(t,{status:i.status,stage:Math.min(6,B(i.stage)),at:B(i.at),rated:V(i.rated)?i.rated:null,due:V(i.due)?i.due:i.status===`hard`?n:H(n,1)}))}for(let n of I)for(let r of[`right`,`total`])e[n][r]+=B(t[n]?.[r]);for(let n of Object.keys(P)){if(!t.letters?.[n])continue;let r=P[n];for(let i of r){let r=t.letters?.[n]?.[i];if(!r)continue;let a=(e.letters[n]??={})[i]??={right:0,total:0};a.right+=B(r.right),a.total+=B(r.total);for(let e of[`read`,`write`])typeof r[e]==`boolean`&&a[e]===void 0&&(a[e]=r[e])}}for(let[n]of J)V(t.badges?.[n])&&(e.badges[n]=t.badges[n]);for(let n=0;n<g;n++){let r=t.chapters?.[n];if(!r)continue;let i=e.chapters[n]??={best:0,tries:0};i.tries+=B(r.tries),i.best=Math.min(100,Math.max(i.best,B(r.best)))}for(let n of Object.keys(t.notes||{}))/^[0-9]{1,4}$/.test(n)&&+n<653&&(e.notes[n]=!0);e.xp+=B(t.xp),(r||B(t.cursorAt)>e.cursorAt)&&(z(t.category)&&(e.category=t.category),R(t.last)&&(e.last=t.last),e.cursorAt=B(t.cursorAt),Array.isArray(t.order)&&(e.order=t.order.filter(R))),r&&[5,10,15,20,30,60].includes(t.goal)&&(e.goal=t.goal),Y(e,n)}function ne(e,t){let{date:n,at:r,type:i}=t;if(V(n)){switch((i===`study`||i===`resume`)&&Object.hasOwn(t,`checkpoint`)&&r>=(e.checkpointAt||0)&&(e.checkpointAt=r,e.checkpoint=y(t.checkpoint)?t.checkpoint:null),i){case`merge`:return $(e,t.profile,n);case`goal`:[5,10,15,20,30,60].includes(t.value)&&(e.goal=t.value);return;case`plan`:X(t.level)&&r>=(e.planAt||0)&&(e.planLevel=t.level,e.planAt=r);return;case`result7`:if(!X(t.level)||![`penempatan`,`simulasi`].includes(t.kind)||!Number.isInteger(t.score)||t.score<0||t.score>100)return;if(t.kind===`penempatan`)r>=(e.placement?.at||0)&&(e.placement={level:t.level,score:t.score,at:r});else{e.mocks??={};let n=e.mocks[t.level]??={best:0,tries:0};n.tries++,n.best=Math.max(n.best,t.score)}break;case`practice7`:{if(!Z.includes(t.kind)||!Q(t.id)||typeof t.ok!=`boolean`)return;e.extra??={};let n=e.extra[t.kind]??={total:0,right:0,miss:{},recent:{}};n.total++,t.ok&&n.right++,r>=(n.recent[t.id]||0)&&(n.recent[t.id]=r,t.ok?delete n.miss[t.id]:n.miss[t.id]=!0),t.word||(e.xp+=t.ok?5:1);break}case`mark`:{if(!R(t.id))return;let n=e.records[t.id]??={};(n.markAt||0)<=r&&(n.saved=!!t.saved,n.markAt=r);return}case`position`:r>=e.cursorAt&&z(t.cat)&&R(t.id)&&(e.last=t.id,e.category=t.cat,e.cursorAt=r,Array.isArray(t.order)?e.order=(t.indexed?t.order.map(e=>L[e]):t.order).filter(R):t.mix||(e.order=null));return;case`letter`:{if(!Object.hasOwn(P,t.script)||!P[t.script].includes(t.char))return;let n=(e.letters[t.script]??={})[t.char]??={right:0,total:0},i=t.reverse?`write`:`read`;n.total++,t.ok&&n.right++,r>=(n[i+`At`]||0)&&(n[i]=!!t.ok,n[i+`At`]=r),e.xp+=t.ok?5:1;break}case`study`:{if(!R(t.id)||![`cards`,...I].includes(t.mode))return;let i=e.records[t.id]??={},a={...i},o=t.ok===!0,s=t.ok===`seen`;w(e,t.id,s?`seen`:o,t.mode,n),s||(!i.at||r>=i.at?(o?(!i.stage||!i.due||i.due<=n)&&(i.stage=Math.min(F.length,(i.stage||0)+1),i.due=H(n,F[i.stage-1])):(i.stage=0,i.due=n),i.at=r,i.rated=n):i.status=a.status,(t.mode!==`cards`||a.rated!==n)&&(e.xp+=o?t.mode===`review`?8:5:1));break}case`lesson`:if(!Number.isInteger(t.id)||t.id<0||t.id>=653)return;e.notes[t.id]||(e.xp+=5),e.notes[t.id]=!0;break;case`exam`:{if(!Number.isInteger(t.id)||t.id<0||t.id>=g||!Number.isInteger(t.score)||t.score<0||t.score>100)return;let n=e.chapters[t.id]??={best:0,tries:0};e.xp+=t.score>=80&&n.best<80?30:5,n.tries++,n.best=Math.max(n.best,t.score),n.latest=t.score;break}case`resume`:if(![`grammar`,`n5`,`n4`,`n3`,`n2`,`n1`,`typing`,`listening`,`review`].includes(t.kind))return;t.kind===`grammar`&&(e.grammar.total++,t.ok&&e.grammar.right++,e.xp+=t.ok?5:1),(!e.resume||r>=e.resume.at)&&(e.resume={at:r,kind:t.kind,part:B(t.part),id:R(t.id)?t.id:null});break;default:return}e.activity[n]=1,Y(e,n)}}function re(e){let t=U();return $(t,e,S()),t}export{n as A,u as C,m as D,d as E,a as M,e as N,r as O,h as S,c as T,C as _,K as a,y as b,re as c,M as d,j as f,O as g,k as h,U as i,s as j,t as k,A as l,N as m,J as n,G as o,E as p,W as r,q as s,ne as t,S as u,b as v,f as w,_ as x,v as y};