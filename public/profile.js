import {level,awards,passed} from './progress.js';

function profile({store,p,action,icon,bar,dialog,toast,render}){
 const signPath=()=>`/signin-with-chatgpt?return_to=${encodeURIComponent('/'+location.hash)}`;
 const login=()=>`<a class="primary sign-in" href="${signPath()}" target="_top">Masuk dengan ChatGPT</a>`;
 const text=()=>{
  const {signed,offline,busy,waiting}=store.status();
  if(offline)return signed?'Menunggu koneksi':'Periksa koneksi';
  return signed?waiting?'Menyimpan…':busy?'Menyinkronkan…':'Tersinkron':'Masuk untuk sinkronisasi';
 };
 const syncButton=()=>window.kotobaFile?'<small>Progres lokal di browser ini</small>':action('account:show',icon('cloud',18)+`<span class="cloud-text">${text()}</span>`,'sync-link');
 function overview(){
  return `<div class="panel overview"><div class="xp-line">${icon('trophy',23)}<strong>Level ${level(p)}</strong><b>${p.xp} XP</b></div>
   ${bar(p.xp%100,100)}
   <small>${100-p.xp%100} XP lagi ke level ${level(p)+1}</small>${syncButton()}</div>`;
 }
 function badgePanel(){
  return `<section class="panel badges"><div class="page-title"><h2>Pencapaian</h2><span>${Object.keys(p.badges).length} / ${awards.length}</span></div>
   <div class="badge-grid">${awards.map(([key,name,desc,ic])=>`<div class="badge ${p.badges[key]?'earned':''}"><span>${icon(ic,23)}</span><div><b>${name}</b><small>${desc}</small>${p.badges[key]?'<small>Diraih</small>':''}</div></div>`).join('')}</div>
   <p class="device">Setiap 100 XP menaikkan satu level. Jawaban benar bernilai 5 XP, ulasan benar 8 XP, dan lulus bab pertama kali 30 XP.</p></section>`;
 }
 function cloud(){
  const {signed,importable,waiting,offline}=store.status();
  dialog('Sinkronisasi progres',`<div class="cloud-dlg">
   <p>${signed?'Kartu terakhir, jadwal ulasan, hasil latihan, XP, dan pencapaian mengikuti akun ChatGPT kamu. Masuk dengan akun yang sama di HP dan laptop.':'Kamu belajar sebagai tamu. Masuk dengan akun ChatGPT yang sama di HP dan laptop untuk menyinkronkan progres.'}</p>
   ${signed?`<div class="sync-row">${icon('cloud',20)}<b class="cloud-text">${text()}</b>${action('account:refresh',icon('rotate',18)+'Sinkronkan','textbtn')}</div>
   ${importable?`<div class="merge-box"><h3>Progres tamu ditemukan</h3><p>Gabungkan riwayat belajar dari browser ini ke akun yang sedang digunakan. Progres tamu akan berpindah ke akunmu.</p>${action('account:merge','Gabungkan progres','primary')}</div>`:''}
   ${waiting?'<small>Biarkan halaman terbuka sampai status berubah menjadi Tersinkron.</small>':''}
   <a class="textbtn sign-out" target="_top" href="/signout-with-chatgpt?return_to=%2F">Keluar dari akun</a>`:
   `${offline?action('account:check','Cek koneksi lagi','subtle'):login()}<small>Setelah masuk, pilih Gabungkan progres untuk membawa riwayat dari browser ini.</small>`}
   </div>`);
  status();
 }
 function handle(a){
  if(a==='show')cloud();
  if(a==='merge'){store.merge();cloud();toast('Progres digabungkan')}
  if(a==='check')location.reload();
  if(a==='refresh')store.sync().then(()=>{if(document.querySelector('.cloud-dlg')&&document.querySelector('#modal').open)cloud()});
 }
 function status(){
  document.querySelectorAll('.cloud-text').forEach(el=>el.textContent=text());
  const a=document.querySelector('.sign-out');if(a&&store.status().waiting){a.removeAttribute('href');a.textContent='Menunggu progres tersimpan'}else if(a){a.href='/signout-with-chatgpt?return_to=%2F';a.textContent='Keluar dari akun'}
 }
 function stats(){
  return `<section class="panel more-stats"><h2>Latihan tambahan</h2>${[['typing','Kuis ketik','ketik'],['listening','Menyimak','menyimak'],['review','Ulasan terjadwal','ulasan'],['grammar','Tata bahasa','tata-bahasa']].map(([k,n,to])=>action('nav:'+to,`${n}<b>${p[k].total?p[k].right+' / '+p[k].total+' benar':'Mulai'}</b>`,'statline')).join('')}${action('nav:n5',`Jalur N5<b>${passed(p)} / 8 lulus</b>`,'statline')}${[1,2,3,4].map(i=>action('nav:n'+(5-i),'Jalur N'+(5-i)+'<b>'+passed(p,i)+' / 8 lulus</b>','statline')).join('')}</section>`;
 }
 return {syncButton,overview,badgePanel,handle,status,stats,cloud};
}
export {profile};
