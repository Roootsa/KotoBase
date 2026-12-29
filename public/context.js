// Each prompt has one requested function. Distractors deliberately exclude valid alternatives.
export const particles=`は|Topik|私＿インドネシア人です。|Saya orang Indonesia.|Penanda topik|を で に|は menandai hal yang dibicarakan dan dibaca wa.
は|Topik|今日＿休みです。|Hari ini libur.|Penanda topik|と を へ|今日 menjadi topik. Partikel は dibaca wa.
が|Subjek|だれ＿来ましたか。|Siapa yang datang?|Subjek kata tanya|は を の|Pertanyaan yang mencari pelaku memakai だれが.
が|Subjek|机の上に本＿あります。|Ada buku di atas meja.|Benda yang ada|を に で|Dalam pola tempat に benda が あります, が menandai benda yang ada.
を|Objek|水＿飲みます。|Saya minum air.|Objek tindakan|が に で|Objek langsung dari 飲みます ditandai を, dibaca o.
を|Objek|新しいパソコン＿買いました。|Saya membeli komputer baru.|Objek pembelian|に で の|Benda yang dibeli diikuti を sebelum 買いました.
に|Waktu dan tempat|朝六時＿起きます。|Saya bangun pukul enam pagi.|Waktu yang spesifik|で を が|Jam tertentu ditandai に. Kata relatif seperti 今日 biasanya tidak memerlukannya.
に|Waktu dan tempat|教室＿学生がいます。|Ada mahasiswa di kelas.|Tempat keberadaan|で を へ|Tempat seseorang berada diikuti に bersama います.
に|Waktu dan tempat|友達＿プレゼントをあげます。|Saya memberi hadiah kepada teman.|Penerima|を で が|Orang yang menerima pemberian ditandai に.
で|Cara dan tempat|図書館＿本を読みます。|Saya membaca buku di perpustakaan.|Tempat kegiatan|に を が|で menandai tempat kegiatan membaca berlangsung.
で|Cara dan tempat|バス＿学校に行きます。|Saya pergi ke sekolah naik bus.|Alat transportasi|を へ が|で menyatakan alat atau cara bepergian.
で|Cara dan tempat|日本語＿話してください。|Tolong berbicara dalam bahasa Jepang.|Bahasa yang dipakai|へ の が|Bahasa sebagai sarana komunikasi memakai で.
へ|Arah|来年、日本＿行きます。|Tahun depan saya pergi ke Jepang.|Arah perjalanan|で が を|へ dibaca e dan menekankan arah. に juga dapat menandai tujuan.
へ|Arah|こちら＿どうぞ。|Silakan ke arah sini.|Mengajak menuju suatu arah|と が を|へ dibaca e. Bentuk lengkapnya こちらへどうぞ.
の|Hubungan|これは私＿本です。|Ini buku saya.|Pemilik|に を で|Pemilik disebut dahulu, lalu の dan benda yang dimiliki.
の|Hubungan|日本語＿先生に聞きます。|Saya bertanya kepada guru bahasa Jepang.|Bidang pengajaran|を が へ|の menghubungkan bidang pelajaran dengan guru.
と|Teman dan daftar|妹＿映画を見ました。|Saya menonton film bersama adik perempuan.|Teman melakukan kegiatan|で が に|と setelah orang menyatakan bersama siapa kegiatan dilakukan.
と|Teman dan daftar|パン＿牛乳を買います。|Saya membeli roti dan susu saja.|Daftar lengkap|で が へ|と menghubungkan semua benda yang disebut dalam daftar tertutup.
も|Tambahan|兄は学生です。私＿学生です。|Kakak saya mahasiswa. Saya juga mahasiswa.|Kesamaan|で を に|も berarti juga dan menggantikan は pada topik kedua.
も|Tambahan|コーヒーが好きです。お茶＿好きです。|Saya suka kopi. Saya juga suka teh.|Tambahan yang serupa|を へ で|も menggantikan が ketika menyatakan hal kedua yang disukai.
から|Titik awal|授業は九時＿十二時までです。|Kelas berlangsung dari pukul sembilan sampai dua belas.|Waktu mulai|で を へ|から menandai awal, sedangkan まで menandai batas akhir.
まで|Batas akhir|駅から大学＿歩きます。|Saya berjalan dari stasiun sampai kampus.|Batas perjalanan|の から が|まで menandai tempat akhir perjalanan.
より|Perbandingan|スマホはノートパソコン＿軽いです。|Ponsel lebih ringan daripada laptop.|Pembanding|で を へ|より mengikuti benda yang menjadi patokan perbandingan.
や|Daftar terbuka|机の上に本＿ペンなどがあります。|Di atas meja ada buku, pena, dan benda lain.|Contoh benda|へ で を|や bersama など memberi contoh tanpa merinci semua benda.
か|Pertanyaan|これは何です＿。|Ini apa?|Akhir pertanyaan sopan|を へ で|か di akhir kalimat sopan mengubahnya menjadi pertanyaan.
ね|Persetujuan|今日は暑いです＿。|Hari ini panas, ya.|Meminta persetujuan|を へ が|ね mengajak lawan bicara menyetujui pengamatan.
よ|Informasi|電車はもう出ました＿。|Keretanya sudah berangkat, lho.|Memberi tahu|へ を の|よ menekankan informasi yang ingin disampaikan kepada lawan bicara.
から|Titik awal|この電車はどこ＿来ましたか。|Kereta ini datang dari mana?|Tempat asal|まで が を|どこから berarti dari mana.
まで|Batas akhir|午後五時＿働きます。|Saya bekerja sampai pukul lima sore.|Waktu berakhir|を が へ|Batas akhir waktu kegiatan dinyatakan dengan まで.
より|Perbandingan|電車はバス＿速いです。|Kereta lebih cepat daripada bus.|Patokan perbandingan|で が へ|A は B より menyatakan perbandingan A terhadap B.`.split('\n').map(s=>s.split('|'));
export const scenes=[
['Memilih laptop atau HP','店員','Pegawai toko','laptop','n4',[
['ノートパソコンとスマホ、どちらがいいですか。','Lebih suka laptop atau ponsel?','Pilih laptop jika boleh memilih.','選べるなら、ノートパソコンにします。','Kalau bisa memilih, saya pilih laptop.','スマホのほうがいいです。','どちらも要りません。','なら menyatakan syarat. にします menyatakan keputusan untuk memilih sesuatu.'],
['どうしてですか。','Kenapa?','Jelaskan bahwa layarnya lebih besar.','スマホより画面が大きいからです。','Karena layarnya lebih besar daripada layar ponsel.','とても重いです。','スマホは便利です。','より menandai pembanding. Akhiran からです menjelaskan alasan.'],
['色は何色がよろしいですか。','Warna apa yang Anda inginkan?','Pilih warna hitam dengan sopan.','黒をお願いします。','Tolong yang hitam.','白にします。','いくらですか。','Gunakan benda + をお願いします untuk meminta pilihan tertentu dengan sopan.']]],
['Makan siang','店員','Pelayan','house','n5',[
['何名様ですか。','Untuk berapa orang?','Katakan untuk dua orang.','二人です。','Dua orang.','二時です。','二つください。','二人 dibaca ふたり. 二つ digunakan untuk menghitung benda.'],
['ご注文はお決まりですか。','Apakah sudah siap memesan?','Pesan satu porsi ramen.','ラーメンを一つください。','Tolong satu porsi ramen.','お会計をお願いします。','ラーメンが好きです。','Letakkan jumlah setelah objek, diikuti ください.'],
['お飲み物はいかがですか。','Bagaimana dengan minuman?','Minta air putih.','お水をお願いします。','Tolong air putih.','お茶にします。','大丈夫です。','お水 adalah bentuk yang lebih sopan untuk air minum.']]],
['Di minimarket','店員','Kasir','house','n5',[
['袋は要りますか。','Perlu kantong?','Tolak dengan sopan.','いいえ、要りません。','Tidak, saya tidak perlu.','はい、お願いします。','二枚ください。','要りません adalah bentuk negatif sopan dari 要る.'],
['お弁当を温めますか。','Bentōnya mau dihangatkan?','Setujui tawaran kasir.','はい、お願いします。','Ya, tolong.','いいえ、結構です。','冷たいです。','はい、お願いします menerima tawaran bantuan.'],
['お支払いはどうしますか。','Bagaimana cara pembayarannya?','Bayar tunai.','現金でお願いします。','Saya bayar tunai.','カードで払います。','いくらですか。','で setelah 現金 menunjukkan cara pembayaran.']]],
['Mencari stasiun','地元の人','Warga setempat','path','n5',[
['どうしましたか。','Ada apa?','Tanyakan letak stasiun.','駅はどこですか。','Stasiun di mana?','駅は何時ですか。','駅から来ました。','Gunakan tempat + はどこですか untuk menanyakan lokasi.'],
['この道をまっすぐ行ってください。','Silakan lurus mengikuti jalan ini.','Tanyakan waktu yang diperlukan untuk berjalan kaki.','歩いて何分かかりますか。','Berapa menit berjalan kaki?','何人いますか。','何時に出ますか。','何分かかりますか menanyakan durasi dalam menit.'],
['十分ぐらいです。','Sekitar sepuluh menit.','Ucapkan terima kasih.','ありがとうございます。','Terima kasih.','おかえりなさい。','いただきます。','ありがとうございます menghargai bantuan orang yang baru ditemui.']]],
['Teman baru','学生','Mahasiswa','chat','n5',[
['はじめまして。田中です。','Salam kenal. Saya Tanaka.','Perkenalkan diri sebagai Ari.','はじめまして。アリです。','Salam kenal. Saya Ari.','おやすみなさい。','いってきます。','はじめまして dipakai pada pertemuan pertama.'],
['どちらから来ましたか。','Dari mana asalmu?','Katakan kamu dari Indonesia.','インドネシアから来ました。','Saya dari Indonesia.','日本へ行きます。','大学で勉強します。','から menunjukkan tempat asal.'],
['趣味は何ですか。','Apa hobimu?','Katakan hobimu membaca buku.','本を読むことです。','Membaca buku.','日本語を勉強します。','本は机の上です。','Bentuk kamus + こと mengubah kegiatan menjadi kata benda.']]],
['Diskusi di kampus','先輩','Kakak tingkat','book','n4',[
['レポートはもう書きましたか。','Sudah menulis laporan?','Jawab bahwa kamu belum menulisnya.','いいえ、まだ書いていません。','Belum, saya belum menulisnya.','はい、書きました。','昨日出しました。','まだ dengan bentuk negatif ていません berarti belum melakukan.'],
['いつまでに出さなければなりませんか。','Harus dikumpulkan paling lambat kapan?','Sampaikan tenggat hari Jumat.','金曜日までに出します。','Saya akan mengumpulkannya paling lambat Jumat.','金曜日から書きます。','月曜日に出します。','までに menetapkan tenggat penyelesaian.'],
['手伝いましょうか。','Mau saya bantu?','Minta bantuan memeriksa kalimat.','文を見ていただけますか。','Bisakah Anda memeriksa kalimat saya?','一人でできます。','もう終わりました。','ていただけますか merupakan bentuk permintaan sopan.']]],
['Wawancara kerja','面接官','Pewawancara','pencil','n3',[
['ご専門は何ですか。','Apa bidang keahlian Anda?','Sebutkan ilmu komputer.','情報科学を専攻しています。','Saya mengambil jurusan ilmu komputer.','日本語が好きです。','東京に住んでいます。','専攻しています menjelaskan bidang studi yang sedang ditekuni.'],
['チームで働いたことがありますか。','Pernah bekerja dalam tim?','Sampaikan pengalaman membuat aplikasi bersama teman.','友人とアプリを作ったことがあります。','Saya pernah membuat aplikasi bersama teman.','アプリを買いました。','一人で勉強しています。','Bentuk た + ことがあります menyatakan pengalaman.'],
['いつから働けますか。','Bisa mulai bekerja kapan?','Katakan mulai bulan depan.','来月から働けます。','Saya bisa mulai bekerja bulan depan.','来月まで働きます。','来週休みます。','働けます menunjukkan kemampuan atau kesanggupan, から menunjukkan awal.']]]];
export const beginnerTexts=[
['図書館は午前九時から午後五時までです。月曜日は休みです。','Kapan perpustakaan tutup seharian?',['Senin','Minggu','Selasa','Sabtu'],'月曜日は休みです berarti hari Senin libur.'],
['明日は八時に駅で会いましょう。朝ご飯は家で食べてください。','Di mana mereka akan bertemu?',['Stasiun','Sekolah','Rumah','Restoran'],'駅で menandai lokasi pertemuan.'],
['この店でパンを二つ買いました。一つは百円でした。','Berapa total harganya?',['200 yen','100 yen','300 yen','400 yen'],'Dua roti masing-masing seharga seratus yen.'],
['私は毎日バスで学校へ行きます。今日は雨なので、父の車で行きます。','Bagaimana ia pergi hari ini?',['Mobil ayah','Bus','Sepeda','Kereta'],'今日は membatasi informasi pada hari ini. Ia naik mobil ayahnya.']];
// Listening for each level. If Japanese synthesis is unavailable, switch explicitly to a text drill.
export const conversations=[
['明日は九時に駅に来てください。','Jam berapa harus tiba?',['09.00','07.00','08.00','10.00'],'九時 berarti pukul sembilan.'],
['赤いかばんをください。青いのは要りません。','Tas warna apa yang diminta?',['Merah','Biru','Hitam','Putih'],'赤い berarti merah.'],
['今日は木曜日です。明日、買い物に行きます。','Kapan ia akan berbelanja?',['Jumat','Kamis','Sabtu','Rabu'],'Hari setelah 木曜日 adalah 金曜日.'],
['学校へ行く前に、郵便局に寄ってください。','Ke mana harus pergi dulu?',['Kantor pos','Sekolah','Bank','Stasiun'],'前に menunjukkan kegiatan yang lebih dahulu.'],
['駅まで歩くと三十分かかりますが、バスなら十分です。','Berapa menit dengan bus?',['10 menit','20 menit','30 menit','40 menit'],'バスなら menunjukkan alternatif naik bus.'],
['雨が降ったら、試合は来週になります。','Apa yang terjadi jika hujan?',['Laga ditunda ke pekan depan','Laga dibatalkan','Laga dimulai lebih awal','Laga pindah tempat'],'たら menyatakan syarat dan hasilnya.'],
['午後の会議は三時からの予定でしたが、一時間早まりました。','Pukul berapa rapat sekarang dimulai?',['14.00','15.00','16.00','17.00'],'一時間早まる berarti satu jam lebih awal.'],
['ご注文の商品は品切れのため、来週の火曜日に発送いたします。','Mengapa barang dikirim pekan depan?',['Stok habis','Toko tutup','Pembeli meminta','Kurir libur'],'品切れ berarti kehabisan persediaan.'],
['急がなくても、次の電車に乗れば間に合いますよ。','Apa saran pembicara?',['Naik kereta berikutnya','Berlari ke stasiun','Memesan taksi','Membatalkan perjalanan'],'次の電車に乗れば cukup untuk tiba tepat waktu.'],
['予算の都合で新しい機器の導入を見送ることになりました。','Keputusan apa yang diambil?',['Menunda pengadaan alat','Menambah anggaran','Membeli alat segera','Menyewa gedung'],'導入を見送る berarti menangguhkan rencana pengadaan.'],
['説明会に参加される方は、事前に資料に目を通しておいてください。','Apa yang harus dilakukan sebelum acara?',['Membaca materi','Membagikan formulir','Menulis ringkasan','Memesan ruangan'],'目を通す berarti membaca atau meninjau.'],
['今回の提案に反対しているわけではありませんが、再検討の余地があると思います。','Bagaimana sikap pembicara?',['Menyarankan peninjauan ulang','Menolak mentah-mentah','Menerima tanpa syarat','Menarik usulan'],'再検討の余地 berarti masih ada ruang untuk meninjau kembali.'],
['効率化を図るあまり、品質をおろそかにしては本末転倒です。','Apa yang diperingatkan?',['Mutu harus tetap dijaga','Produksi harus berhenti','Harga harus dinaikkan','Mutu harus dikurangi'],'本末転倒 memperingatkan bahwa prioritas bisa terbalik.'],
['契約の更新につきましては、先方の回答を待って判断せざるを得ません。','Apa langkah berikutnya?',['Menunggu jawaban pihak lain','Segera membatalkan kontrak','Mencari pemasok baru','Memperpanjang hari ini'],'ざるを得ない menunjukkan suatu keharusan.'],
['この施策は一定の成果を上げたとはいえ、抜本的な解決には程遠いのが実情です。','Apa penilaian pembicara?',['Ada hasil namun solusi mendasar masih jauh','Masalah tuntas','Kebijakan sepenuhnya gagal','Solusi sudah dekat'],'とはいえ membatasi penilaian positif sebelumnya.']];

