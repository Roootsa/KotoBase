# Kotoba v7

Aplikasi belajar bahasa Jepang untuk penutur bahasa Indonesia. Latihan mencakup 11.024 kartu, kana, kanji, tata bahasa N5–N1, konjugasi, partikel, percakapan, tes penempatan, simulasi JLPT, dan jadwal adaptif.

[Buka situs utama dengan sinkronisasi](https://kotoba-harian.maulana-faiz-4917.chatgpt.site/#studio) · [Kamus dua arah](https://kotoba-harian.maulana-faiz-4917.chatgpt.site/#vocab) · [Catatan audit](docs/audit.txt)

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
