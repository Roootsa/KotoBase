let deferred,installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;document.querySelector('#install7')?.removeAttribute('hidden')});
window.addEventListener('appinstalled',()=>{installed=true;deferred=null;document.querySelector('#install7')?.setAttribute('hidden','')});
export function offlineUI({action,icon,render,toast,getPage}){
 let message='',running=false,ready=false,withSound=false,selected=false;
 const standalone=!!window.kotobaFile;
 const portable='<section class="panel slab"><h2>Simpan berkas HTML</h2><p>Semua materi dan 58 rekaman dalam satu berkas. Buka berkas unduhan di browser yang mendukung HTML lokal. Progresnya tersimpan terpisah dari akun online.</p><a class="primary" href="/Kotoba-v7.html" download="Kotoba-v7.html">Unduh HTML offline</a></section>';
 const available=!standalone&&'serviceWorker' in navigator&&'caches' in window&&window.isSecureContext;
 const notify=()=>{if(getPage()==='offline')render()};
 async function check(){
  if(!available)return;
  try{
   const reg=await navigator.serviceWorker.getRegistration('/');
   if(!reg?.active)return;
   const data=await request(reg.active,'status');
   ready=data.ready;withSound=data.withSound;notify();
  }catch{}
 }
 function request(worker,cmd,sound){
  return new Promise((res,rej)=>{
   const port=new MessageChannel();
   let timer;
   const timeout=()=>{clearTimeout(timer);timer=setTimeout(()=>rej(Error('Waktu unduhan habis. Coba lagi.')),45000)};
   timeout();port.port1.onmessage=({data})=>{
    if(data.total){message='Menyimpan '+data.n+' dari '+data.total+' berkas…';const el=document.querySelector('#offline-note');if(el)el.textContent=message;timeout();return}
    clearTimeout(timer);port.port1.close();
    if(data.error)rej(Object.assign(Error('cache'),{file:data.file}));else res(data);
   };
   worker.postMessage({cmd,sound},[port.port2]);
  });
 }
 function view(){
  if(standalone)return '<section class="panel slab"><h2>Kotoba offline</h2><p>Materi dan 58 rekaman sudah ada di berkas ini. Progresnya hanya tersimpan di browser ini jika penyimpanan berkas lokal diizinkan.</p><a class="primary" href="https://kotoba-harian.maulana-faiz-4917.chatgpt.site/">Buka Kotoba online</a></section>';
  const explain=installed?'Kotoba sudah terbuka sebagai aplikasi.':'Di iPhone, buka situs di Safari, pilih Bagikan, lalu Tambah ke Layar Utama. Di Android atau laptop, pilih Instal aplikasi di menu browser jika tersedia.';
  return '<section class="panel slab"><h2>Materi di perangkat ini</h2><p>Unduh sekali saat terhubung. Kartu, kamus, furigana, latihan, dan jalur N5–N1 bisa dibuka tanpa internet.</p><div class="offline-state">'+icon('cloud',23)+'<b>'+(ready?'Siap offline'+(withSound?' · dengan audio':''):'Belum tersimpan')+'</b></div>'+
   (available?'<label class="setting">Sertakan 58 rekaman Kotoba<input type="checkbox" id="include-audio" '+(selected||withSound?'checked ':'')+(running?'disabled':'')+'/></label><p id="offline-note" role="status">'+message+'</p>'+action('offline:cache',running?'Sedang mengunduh…':ready?'Perbarui unduhan':'Unduh materi','primary','',running?'disabled':''):'<p>Penyimpanan offline tidak tersedia di browser ini. Buka tautan langsung di Safari atau Chrome.</p>')+
   '<p class="device">Suara lain mengikuti dukungan bahasa Jepang perangkat. Saat membuka ulang tanpa koneksi, gunakan mode tamu. Hubungkan kembali, lalu gabungkan progres tamu ke akunmu. Sesi akun yang tetap terbuka akan mengirim perubahan saat kembali online.</p></section>'+portable+
   '<section class="panel slab"><h2>Pasang Kotoba</h2><p>'+explain+'</p>'+action('offline:install','Pasang aplikasi','primary','','id="install7" '+(!deferred||installed?'hidden':''))+'<p class="device">Buka halaman ini dari aplikasi setelah dipasang untuk memastikan materi juga tersimpan di sana.</p></section>';
 }
 async function handle(v){
  if(v==='install'&&deferred){const event=deferred;deferred=null;await event.prompt();await event.userChoice;notify();return}
  if(v!=='cache'||running||!available)return;
  const requested=selected=!!document.querySelector('#include-audio')?.checked;
  running=true;message='Menyiapkan unduhan…';notify();
  try{
   const reg=await navigator.serviceWorker.register('/sw.js?v=7.2',{scope:'/',updateViaCache:'none'});
   const latest=reg.installing||reg.waiting;
   if(latest&&latest.state!=='activated')await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('activation')),20000);
    latest.addEventListener('statechange',()=>{if(['activated','redundant'].includes(latest.state)){clearTimeout(timer);latest.state==='activated'?resolve():reject(Error('activation'))}});
   });
   const active=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Fitur offline belum aktif. Muat ulang halaman lalu coba lagi.')),20000))]);
   const data=await request(active.active,'cache',requested);
   ready=data.ready;withSound=data.withSound;message='Selesai. Buka Kotoba seperti biasa meski tanpa koneksi.';
  }catch(e){
   const path=/^\/[a-zA-Z0-9_./-]+$/.test(e.file)?e.file:null;
   message=(path?'Belum bisa menyimpan '+path+'.':e.message==='cache'?'Sebagian materi belum bisa disimpan.':e.name==='SecurityError'?'Browser membatasi penyimpanan offline pada alamat ini.':e.name==='TypeError'?'Browser belum bisa mendaftarkan layanan offline Kotoba.':'Layanan offline belum aktif di browser ini.')+' Kamu bisa mengunduh berkas HTML di bawah.';
  }
  running=false;notify();if(getPage()!=='offline')toast(message);
 }
 if(available)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!running)check()});
 check();return {view,handle,check};
}
