// Precompute stable card rows, preserve existing sync IDs, and ship exercise modules only on demand.
import {build,rolldown} from 'rolldown';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {words,groups,allGroups,unitGroups,sentences} from '../public/material.js';
import {upperUnits} from '../public/expansion.js';
import {recordings} from '../public/recordings.js';
import {romanize} from '../public/readings.js';
const j=JSON.stringify;
const folder='public/v7';
fs.mkdirSync(folder,{recursive:true});
for(const f of fs.readdirSync(folder))if(/\.js$/.test(f))fs.unlinkSync(folder+'/'+f);
const pos=[...new Set(words.map(w=>w.pos))],extras={};
const rows=words.map((w,i)=>{
 const {jp,kana,rom,cat,id,level,meaning,unit}=w;
 const code=(i>=2000?'v':'w')+[...jp].map(c=>c.codePointAt(0).toString(36)).join('-');
 if(i>=75&&id!==code)throw Error('unexpected stable ID '+id);
 const other={};for(const k of ['more','spoken','ex','translation'])if(w[k])other[k]=w[k];
 if(i<75)other.id=id;
 if(rom!==romanize(kana))other.rom=rom;
 if(Object.keys(other).length)extras[i]=other;
 if([jp,kana,meaning].some(x=>/[|\n]/.test(x)))throw Error(jp);
 return [jp,kana,meaning,level.slice(1),cat===level?'':cat,pos.indexOf(w.pos),unit].join('|');
});
const replacement=`import {romanize} from './readings.js';
export const groups=${j(groups)},unitGroups=${j(unitGroups)},allGroups=[...groups,...unitGroups],sentences=${j(sentences)},byId={};
const extra=${j(extras)},pos=${j(pos)};
export const words=${j(rows.join('\n'))}.split('\\n').map((line,i)=>{
const [jp,kana,meaning,grade,category,p,unit]=line.split('|'),level='n'+grade;
const x=extra[i],id=x?.id||(i>=2000?'v':'w')+[...jp].map(c=>c.codePointAt(0).toString(36)).join('-');
const w={jp,kana,level,meaning,id,cat:category||level,pos:pos[p]||undefined,unit:unit||undefined,...x};
if(!w.rom)Object.defineProperty(w,'rom',{configurable:true,enumerable:true,get(){const value=romanize(kana);Object.defineProperty(this,'rom',{enumerable:true,configurable:true,value});return value}});
byId[id]=w;return w;
});`;
// Verify the compressed representation before shipping. It must preserve IDs and study content.
const unpack=Function('romanize',replacement.replace("import {romanize} from './readings.js';","").replaceAll('export const ','const ')+';return words;');
const unpacked=unpack(romanize);
assert.equal(unpacked.length,words.length);
for(const [i,w] of words.entries()){
 for(const k of ['id','jp','kana','rom','meaning','level','cat','ex','translation','unit','pos','more','spoken'])assert.deepEqual(unpacked[i][k],w[k],w.jp+' '+k);
}
const web={
 input:'public/start.js',platform:'browser',plugins:[{name:'kotoba-words',load(id){
 if(id.endsWith('/public/material.js'))return replacement;
 if(id.endsWith('/public/dictionary.js'))return 'export const upperUnits='+j(upperUnits)+',levels={},supplement=[],otherReadings={};';
 }}],
 output:{dir:folder,format:'esm',minify:true,entryFileNames:'start.js',chunkFileNames:'[name]-[hash].js'}
};
await build(web);
// Some clients may retain the entry module across a deployment. Keep its imports valid.
const files=fs.readdirSync(folder);
for(const earlier of ['app-81V7kgB8.js','app-B-vIQMqV.js','extended-B6f-S5xN.js','extended-Bu2_2_JP.js','player-wtw8sezJ.js','player-CsbrRSDi.js']){
 if(files.includes(earlier))continue;
 const next=files.find(x=>x.startsWith(earlier.split('-')[0]+'-'));
 if(next)fs.writeFileSync(folder+'/'+earlier,'export * from "./'+next+'";\n');
}
const stamp=createHash('sha256').update(fs.readFileSync(folder+'/start.js')).digest('hex').slice(0,10);
const launch='/v7/start-'+stamp+'.js';
fs.copyFileSync(folder+'/start.js','public'+launch);
for(const page of ['app/layout.tsx','app/page.tsx','public/offline.html']){
 let markup=fs.readFileSync(page,'utf8').replace(/\/v7\/start(?:-[a-f0-9]+)?\.js/g,launch);
 fs.writeFileSync(page,markup);
}

const paths=dir=>fs.readdirSync('public'+dir).map(k=>dir+'/'+k);
const pack=['/offline.html','/manifest.webmanifest','/audit.txt','/tinjauan-kata.txt','/sumber.txt','/style.css','/jp.css','/v4.css','/theme.css','/v7.css',...paths('/v7'),...paths('/assets/jp'),...paths('/assets').filter(f=>!/txt$|jp-.*woff$|\/jp$/.test(f))];
const audio=Array.from(recordings,id=>'/audio/'+id+'.mp3');
const hash=createHash('sha256').update(fs.readFileSync('content/service-worker.js'));
for(const f of [...pack,...audio]){
 const body=fs.readFileSync('public'+f);hash.update(body);
 if(f.startsWith('/v7/'))console.log(f,body.length,gzipSync(body).length);
}
fs.writeFileSync('public/sw.js',fs.readFileSync('content/service-worker.js','utf8').replace('__SHELL__',()=>j(fs.readFileSync('public/offline.html','utf8'))).replace('__BUILD__',hash.digest('hex').slice(0,12)).replace('__PACK__',j(pack)).replace('__AUDIO__',j(audio)));

// One file, no runtime dependency on a web server or shared browsing session.
const app=await rolldown({...web,input:'public/app.js',output:undefined});
const {output}=await app.generate({format:'esm',minify:true,codeSplitting:false});
const source=output[0].code;
assert.equal(output.length,1);
assert.doesNotMatch(source,/\bimport\s*\(/);
const path=f=>'public'+f;
const fmt=f=>f.endsWith('woff')?'font/woff':f.endsWith('svg')?'image/svg+xml':f.endsWith('mp3')?'audio/mpeg':'image/webp';
const inline=f=>'data:'+fmt(f)+';base64,'+fs.readFileSync(path(f)).toString('base64');
const css=['style','jp','v4','theme','v7'].map(name=>fs.readFileSync('public/'+name+'.css','utf8')).join('\n')
 .replace(/url\(['"]?\.?(\/assets\/[^'")]+)['"]?\)/g,(_,p)=>'url("'+inline(p)+'")');
const clips=Object.fromEntries([...recordings].map(id=>[id,inline('/audio/'+id+'.mp3')]));
const code='window.kotobaIdentity=Promise.resolve({guest:true});window.kotobaFile=true;window.kotobaAudio='+j(clips)+';\n'+source
 .replaceAll('./assets/shiba.webp',inline('/assets/shiba.webp')).replaceAll('./assets/fuji.svg',inline('/assets/fuji.svg'))
 .replaceAll('href="/audit.txt"','href="https://kotoba-harian.maulana-faiz-4917.chatgpt.site/audit.txt"')
 .replaceAll('href="/tinjauan-kata.txt"','href="https://kotoba-harian.maulana-faiz-4917.chatgpt.site/tinjauan-kata.txt"')
 .replaceAll('href="/sumber.txt"','href="https://kotoba-harian.maulana-faiz-4917.chatgpt.site/sumber.txt"');
const html=fs.readFileSync('public/offline.html','utf8').replace(/<link [^>]+>/g,'')
 .replace('</head>',()=>'<style>'+css+'</style></head>')
 .replace('<script type="module" src="'+launch+'"></script>',()=>'<script type="module">'+code.replace(/<\/script/gi,'<\\/script')+'</script>');
fs.writeFileSync('public/Kotoba-v7.html',html);
await app.close();
