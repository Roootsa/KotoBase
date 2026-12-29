import type { ReactNode } from 'react'
export const metadata = {
 title:'Kotoba · Belajar bahasa Jepang',
 description:'Belajar bahasa Jepang dengan kartu kata, latihan menyimak, kuis ketik, dan jalur belajar N5 hingga N1.',
 icons:{icon:'/assets/fuji.svg'}
}
export default function Layout({children}:{children: ReactNode}){
 return <html lang="id" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{const t=localStorage.getItem('kotoba.theme');document.documentElement.dataset.theme=(t==='dark'||t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light'}catch{}`}}/><meta name="theme-color" content="#f6f8fc"/>
  <link rel="stylesheet" href="/style.css"/>
  <link rel="stylesheet" href="/v4.css"/>
  <link rel="stylesheet" href="/theme.css"/>
  <link rel="stylesheet" href="/jp.css"/>
  <link rel="stylesheet" href="/v7.css"/>
  <link rel="modulepreload" href="/v7/start-ac79741886.js"/>
  <link rel="manifest" href="/manifest.webmanifest"/>
  <link rel="apple-touch-icon" href="/assets/icon192.png"/>
 </head><body>{children}</body></html>
}
