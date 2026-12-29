# Kotoba v7

Aplikasi belajar bahasa Jepang untuk penutur bahasa Indonesia. Latihan mencakup 11.024 kartu, kana, kanji, tata bahasa N5–N1, konjugasi, partikel, percakapan, tes penempatan, simulasi JLPT, dan jadwal adaptif.

[Buka situs utama dengan sinkronisasi](https://kotoba-harian.maulana-faiz-4917.chatgpt.site/#studio) · [Kamus dua arah](https://kotoba-harian.maulana-faiz-4917.chatgpt.site/#vocab) · [Catatan audit](docs/audit.txt)

## Cara memasukkan proyek ke GitHub

1. Ekstrak ZIP dan buka folder yang berisi README.md ini.
2. Masuk ke akun GitHub melalui [GitHub Desktop](https://desktop.github.com/).
3. Pilih **File → New repository**. Isi nama `kotoba-v7`. Pilih lokasi penyimpanan yang berbeda dari folder ekstraksi. Biarkan opsi membuat README baru tidak dicentang. Klik **Create repository**.
4. Buka folder repositori baru lewat **Repository → Show in Explorer**. Dari folder hasil ekstraksi, salin seluruh isinya ke folder repositori baru, termasuk berkas dan folder yang namanya diawali titik. Pastikan `README.md`, `package.json`, `app`, `public`, dan `docs` ada di tingkat teratas. Jangan menyalin ZIP.
5. Kembali ke GitHub Desktop. Periksa daftar perubahan dan isi **Summary** dengan `Tambahkan Kotoba v7`. Klik **Commit to main** atau tombol commit sesuai nama cabang yang ditampilkan.
6. Klik **Publish repository**. Pastikan nama pemilik dan visibilitas sesuai. Centang **Keep this code private** untuk menyimpan kode secara privat, kemudian klik **Publish repository**.
7. Buka repositori di GitHub. Pastikan berkas README dan folder aplikasi terlihat. Untuk revisi selanjutnya, simpan perubahan, lakukan commit, lalu pilih **Push origin**.

## Jika ingin menerbitkan salinan di GitHub Pages

Langkah ini opsional. Menyimpan kode di GitHub tidak mengubah situs utama dan tidak menyinkronkan pembaruan antara kedua proyek.

- Buka **Settings → Pages → Build and deployment** di repositori GitHub.
- Pilih **Deploy from a branch**, pilih cabang `main` atau cabang tujuan, pilih folder `/docs`, lalu **Save**.
- Setelah penerbitan selesai, buka tautan **Visit site** yang ditampilkan GitHub. Di GitHub Free, gunakan repositori publik untuk Pages. Jika ingin kode sumber tetap privat, simpan repositori utama secara privat dan gunakan repositori publik lain yang hanya memuat isi `docs`, dengan sumber `/(root)`. Semua yang diterbitkan di Pages dapat dilihat pengunjung, termasuk kode dan data belajar versi statis.

Versi Pages menjalankan latihan dan menyimpan progres di browser. Progres di alamat ini terpisah dari akun di situs utama. Untuk belajar dengan progres yang sama di HP dan laptop, gunakan situs utama dengan akun yang sama di kedua perangkat.

## Menjalankan secara lokal

Buka `docs/index.html` di browser modern atau jalankan perintah berikut dari akar proyek jika Python terpasang.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Buka [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Untuk menjalankan tes dengan Node.js 24, gunakan `node --test`.

## Struktur dan pemeliharaan

- `app/` dan `worker/` berisi aplikasi Vinext serta layanan progres. `drizzle/` berisi skema awal D1. Data akun pengguna tidak disertakan.
- `public/` berisi data, antarmuka, rekaman, dan modul latihan. `content/` memuat sumber dan proses pembentukan paket.
- `docs/` adalah hasil statis yang siap dibagikan. Untuk mengubah materi, edit sumber dan baca [panduan pembuatan paket](content/README7.md). Setelah dependensi proyek terpasang dan `node content/pack7.mjs` selesai, jalankan `node scripts/github-pages.mjs` untuk memperbarui salinan Pages.
- Identitas proyek hosting telah dilepas dari ekspor ini. Konfigurasi contoh lokal ada di `.openai/hosting.example.json`. Berkas lokal `.openai/hosting.json` diabaikan oleh Git.
- Login dan sinkronisasi memakai identitas yang diverifikasi oleh platform hosting serta database D1. Untuk menjalankan server di luar platform asal, pasang autentikasi server yang tepercaya terlebih dahulu. Jangan mempercayai header identitas yang bisa dikirim langsung oleh pengunjung. Jangan mengunggah token, data progres atau kredensial ke GitHub.

## Sumber dan lisensi

Lihat [sumber dan lisensi data](docs/sumber.txt), [metode audit](docs/audit.txt), [catatan kata](docs/tinjauan-kata.txt), dan lisensi font di folder `docs`. Pertahankan atribusi dan ketentuan berbagi serupa untuk materi berlisensi CC BY-SA 4.0. Level belajar bersifat perkiraan. Skor latihan tidak menentukan kelulusan JLPT.
