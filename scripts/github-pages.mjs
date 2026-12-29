import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url));
const dest = path.join(root,'docs');
const src = path.join(root,'public');
fs.mkdirSync(dest,{recursive:true});
const standalone = fs.readFileSync(path.join(src,'Kotoba-v7.html'),'utf8');
assert(standalone.includes('window.kotobaFile=true'));
assert(!standalone.includes('<script type="module" src='));
const adapted = standalone
 .replaceAll('https://kotoba-harian.maulana-faiz-4917.chatgpt.site/sumber.txt','./sumber.txt')
 .replaceAll('https://kotoba-harian.maulana-faiz-4917.chatgpt.site/tinjauan-kata.txt','./tinjauan-kata.txt')
 .replaceAll('https://kotoba-harian.maulana-faiz-4917.chatgpt.site/audit.txt','./audit.txt')
 .replaceAll('Kotoba offline · Progres berkas ini terpisah dari akun online.', 'Kotoba v7 · Progres tersimpan di browser ini. Untuk sinkronisasi, gunakan situs utama.')
 .replaceAll('Materi dan 58 rekaman sudah ada di berkas ini. Progresnya hanya tersimpan di browser ini jika penyimpanan berkas lokal diizinkan.', 'Gunakan menu Simpan halaman di browser untuk menyimpan versi HTML. Progres edisi ini terpisah dari situs utama. Buka situs utama untuk masuk dan belajar lintas perangkat.')
 .replaceAll('Unduh materi dan pasang aplikasi','Belajar offline dan situs utama');
fs.writeFileSync(path.join(dest, 'index.html'), adapted);
fs.writeFileSync(path.join(dest, '.nojekyll'), '');
for (const name of ['audit.txt','sumber.txt','tinjauan-kata.txt','assets/DM-Sans-OFL.txt','assets/Noto-Sans-JP-OFL.txt']){
 fs.copyFileSync(path.join(src,name),path.join(dest,path.basename(name)));
}
console.log('Edisi statis siap di docs/index.html');
