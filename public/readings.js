
const hiragana=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCodePoint(c.codePointAt(0)-96));
const katakana=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCodePoint(c.codePointAt(0)+96));
const blocks=[
 {title:'Dasar',desc:'Baca satu kolom dari atas ke bawah untuk mengikuti vokal yang sama.',rows:[
 'あいうえお a i u e o','かきくけこ ka ki ku ke ko','さしすせそ sa shi su se so','たちつてと ta chi tsu te to','なにぬねの na ni nu ne no','はひふへほ ha hi fu he ho','まみむめも ma mi mu me mo','や-ゆ-よ ya - yu - yo','らりるれろ ra ri ru re ro','わ---を wa - - - o','ん---- n - - - -'
 ]},
 {title:'Tanda suara',desc:'Dua garis kecil (゛) mengubah bunyi dasar. Lingkaran kecil (゜) mengubah baris h menjadi p.',rows:[
 'がぎぐげご ga gi gu ge go','ざじずぜぞ za ji zu ze zo','だぢづでど da ji zu de do','ばびぶべぼ ba bi bu be bo','ぱぴぷぺぽ pa pi pu pe po'
 ]},
 {title:'Gabungan',desc:'Gabungkan bunyi berakhiran i dengan ゃ, ゅ, atau ょ kecil. Baca sebagai satu ketukan.',rows:[
 'き kya kyu kyo','し sha shu sho','ち cha chu cho','に nya nyu nyo','ひ hya hyu hyo','み mya myu myo','り rya ryu ryo','ぎ gya gyu gyo','じ ja ju jo','び bya byu byo','ぴ pya pyu pyo'
 ]},
 {title:'Kata serapan',desc:'Gabungan ini sering muncul dalam katakana untuk menulis kata serapan. Bentuk hiragana di sini membantu membaca bunyinya.',rows:[
 'ふぁ ふぃ ふぇ ふぉ fa fi fe fo','うぃ うぇ うぉ いぇ wi we wo ye','てぃ でぃ とぅ どぅ ti di tu du','しぇ じぇ ちぇ つぁ she je che tsa','ゔぁ ゔぃ ゔぇ ゔぉ va vi ve vo'
 ]}
];
const soundMap={},sounds=[];
blocks.forEach((group,b)=>{
 group.cells=group.rows.map(s=>{
   const [head,...rest]=s.split(' ');
   const forms=b===2?[...'ゃゅょ'].map(c=>head+c):b===3?[head,...rest.splice(0,3)]:[...head];
   return forms.map((h,i)=>{
    if(h==='-')return null;
    const r=rest[i];
    const cell={h,k:katakana(h),r,i:sounds.length};
    soundMap[h]=r;sounds.push(cell);return cell;
   });
 });
});
Object.assign(soundMap,{'ぢゃ':'ja','ぢゅ':'ju','ぢょ':'jo','ゔ':'vu','つぃ':'tsi','つぇ':'tse','つぉ':'tso','てゅ':'tyu','でゅ':'dyu','ふゅ':'fyu'});
const marks={a:'ā',i:'ī',u:'ū',e:'ē',o:'ō'};
function romanize(raw,contract=true){
 const s=hiragana(raw);
 if(['おもう','まよう','かよう','ひろう'].includes(s))contract=false;
 let out='',double=false;
 for(let i=0;i<s.length;i++){
   const c=s[i];
   if(c==='っ'){double=true;continue}
   if(c==='ー'){if(!contract){out+=out.at(-1);continue}out=out.slice(0,-1)+(marks[out.at(-1)]||out.at(-1));continue}
   const pair=s.slice(i,i+2);
   let r;
   if(pair.length===2&&soundMap[pair]){r=soundMap[pair];i++}
   else r=soundMap[c]||c;
   if(c==='ん'&&/[あいうえおやゆよ]/.test(s[i+1]))r="n'";
   if(double){out+=r.startsWith('ch')?'t':r[0];double=false}
   if(contract&&((c==='う'&&/[ou]$/.test(out))||(c==='お'&&out.endsWith('o')))){
     out=out.slice(0,-1)+marks[out.at(-1)];
   }else out+=r;
 }
 return out;
}
export {hiragana,katakana,blocks,sounds,romanize};
