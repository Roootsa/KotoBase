'use client'
import {useEffect} from 'react'
export default function Kotoba(){
 useEffect(()=>{
   if(document.querySelector('script[data-kotoba]'))return
   const js=document.createElement('script')
   js.type='module'
   js.src='/v7/start-ac79741886.js'
   js.dataset.kotoba='7'
   js.onerror=()=>{document.getElementById('warning')!.textContent='Gagal memuat Kotoba. Periksa koneksi lalu muat ulang halaman.'}
   document.body.appendChild(js)
 },[])
 return <>
  <header><div className="wrap topbar" id="header"><div className="brand"><img src="/assets/fuji.svg" alt=""/>Kotoba</div></div></header>
  <div id="warning" className="wrap" role="status"/>
  <main id="main" className="wrap"><div className="blank"><img className="shiba" src="/assets/shiba.webp" alt=""/>Menyiapkan latihan…</div></main>
  <dialog id="modal" aria-labelledby="dialog-title"/>
  <div id="toast" role="status" aria-live="polite"/>
  <noscript>Aktifkan JavaScript untuk mulai berlatih di Kotoba.</noscript>
 </>
}
