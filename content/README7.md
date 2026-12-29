# Kotoba v7

Untuk memperbarui situs, ubah modul sumber di public, lalu jalankan perintah berikut dari akar proyek sebelum membangun situs.

1. Jalankan `node content/pack7.mjs` untuk membentuk ulang public/v7, public/Kotoba-v7.html serta public/sw.js. Langkah ini memeriksa kesesuaian setiap kolom kartu dan ID sinkronisasi.
2. Jalankan `node --test tests/*.mjs` untuk memeriksa materi, latihan, mode offline dan progres.
3. Sertakan hasil pembentukan ulang public/v7 dan public/sw.js pada rilis.

Sumber service worker ada di content/service-worker.js. Daftar unduhan hanya berisi materi publik. Jika menambahkan karakter Jepang di luar cakupan font yang tersedia, jalankan `python content/fonts7.py` dengan fontTools dan Noto Sans CJK sebelum langkah pertama.

Koreksi kartu ada di public/corrections.js. Sesuaikan laporan public/audit.txt dan public/tinjauan-kata.txt saat memperbarui data. Hindari mengubah ID atau urutan kartu. Untuk contoh kalimat baru, perbarui juga token bacaan di public/furidata.js dan glosarium di public/glossary.js. Simpan lisensi dan keterangan sumber di public/sumber.txt.
