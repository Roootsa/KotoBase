// Start a no-store identity check concurrently with the learning material.
window.kotobaIdentity=navigator.onLine===false?Promise.resolve(null):fetch('/api/progress?who=1',{cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(4500)}).then(r=>r.ok?r.json():null).catch(()=>null);
window.kotobaIdentity=window.kotobaIdentity.then(data=>{if(!data)throw Error('Offline');return data});
window.kotobaIdentity.catch(()=>{});
import('./app.js').catch(e=>{
 document.getElementById('warning').textContent='Materi belum termuat. Periksa koneksi lalu muat ulang halaman.';
 console.error(e);
});
