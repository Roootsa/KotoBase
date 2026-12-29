const key='kotoba.theme';
const system=matchMedia('(prefers-color-scheme: dark)');
const choices={system:'Sistem',light:'Terang',dark:'Gelap'};
const get=()=>{try{return localStorage.getItem(key)||'system'}catch{return 'system'}};
let pref=get();
const dark=()=>pref==='dark'||pref==='system'&&system.matches;
function apply(){
 document.documentElement.dataset.theme=dark()?'dark':'light';
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark()?'#101929':'#f6f8fc');
}
apply();
export function changeTheme(to=dark()?'light':'dark'){
 if(!Object.hasOwn(choices,to))return;
 pref=to;apply();try{localStorage.setItem(key,pref)}catch{}
}
export function watchTheme(render){
 system.addEventListener?.('change',()=>{if(pref==='system'){apply();render()}});
 window.addEventListener('storage',e=>{if(e.key===key){pref=get();apply();render()}});
}
export function themeButton(action){
 const moon='<path d="M20.8 13.3A9 9 0 1 1 10.7 3.2 7 7 0 0 0 20.8 13.3Z"/>';
 const sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
 return action('theme','<svg viewBox="0 0 24 24" fill="none" width="21" height="21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(dark()?sun:moon)+'</svg>','theme-button',dark()?'Aktifkan mode terang':'Aktifkan mode gelap');
}
export function themePicker(){
 return '<fieldset class="theme-picker"><legend>Tema tampilan</legend><div class="choices">'+Object.entries(choices).map(([key,title])=>'<label><input type="radio" name="theme" value="'+key+'" '+(key===pref?'checked':'')+'><span>'+title+'</span></label>').join('')+'</div></fieldset>';
}
