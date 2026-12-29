
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const types=['study','mark','goal','position','letter','exam','merge','resume','lesson','plan','practice7','result7'];
const eventId=/^[a-f0-9-]{36}$/;
async function handleProgress(req,db){
 const user=req.headers.get('oai-authenticated-user-id');
 const url=new URL(req.url);
 if(!user)return json({guest:true},req.method==='GET'&&url.searchParams.has('who')?200:401);
 const cursor=Number(url.searchParams.get('after')||'0');
 if(!Number.isSafeInteger(cursor)||cursor<0)return json({error:'cursor'},400);
 // Only the Sites request identity is used as the owner. The client key
 // prevents a pending offline batch from crossing an account change.
 const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(user)))).map(b=>b.toString(16).padStart(2,'0')).join('');
 if(req.method==='POST'){
  if(!req.headers.get('content-type')?.startsWith('application/json')||
    !['same-origin','none',null].includes(req.headers.get('sec-fetch-site')))return json({error:'origin'},403);
  if(req.headers.get('x-kotoba-account')!==key)return json({error:'account'},409);
  if(Number(req.headers.get('content-length'))>1500000)return json({error:'size'},413);
  const input=await req.text();
  if(input.length>1400000)return json({error:'size'},413);
  let items;
  try{items=JSON.parse(input)}catch{return json({error:'json'},400)}
  if(!Array.isArray(items)||!items.length||items.length>40||items.some(e=>!e||!eventId.test(e.uid)||!types.includes(e.type)||!Number.isSafeInteger(e.at)||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||JSON.stringify(e).length>(e.type==='merge'?1280000:65000)))return json({error:'event'},400);
  await db.batch(items.map(e=>db.prepare('INSERT OR IGNORE INTO learning_events(owner,event_id,payload) VALUES (?,?,?)').bind(user,e.uid,JSON.stringify(e))));
 }else if(req.method!=='GET')return json({error:'method'},405);
 if(url.searchParams.has('who'))return json({key});
 const {results}=await db.prepare('SELECT seq,payload FROM learning_events WHERE owner=? AND seq>? ORDER BY seq LIMIT 200').bind(user,cursor).all();
 return json({key,events:results.map(row=>JSON.parse(row.payload)),cursor:results.at(-1)?.seq??cursor,more:results.length===200});
}
export {handleProgress};
