// Anonymous usage counter, run by Cloudflare Pages for /count and /stats only (see _routes.json).
// It keeps one number per day, action, source and language. No IP address, ID, cookie, city or prayer count is read or saved.
// Needs a D1 database bound to the Pages project as DB. Without it the site works as usual and nothing is counted.
const LIVE='qadaa-prayer-tracker.pages.dev',DEV='dev.'+LIVE,TEAM='https://qadaa-prayer-tracker-pages.cloudflareaccess.com';
const EVENTS={
  open:'Opened the site or app',
  goal_done:"Today's goal completed",pray_one:'One prayer logged',pray_all:'+1 of each prayer',day_marked:'Past day added',undo:'Undo',
  counts_set:'Counts set',calc_use:'"Use these counts" in the calculator',city_picked:'City picked',
  signin_start:'Google sign-in started',signin_done:'Google sign-in finished',
  language:'Language changed',theme:'Light or dark changed',
  fast_day:'Fasting day logged',fast_set:'Fasting days set',
  screen_home:'Home tab opened',screen_prayers:'Prayers tab opened',screen_calc:'Calculator opened',screen_past:'Past days opened',screen_fast:'Fasting opened'};
const TABLE='CREATE TABLE IF NOT EXISTS counts (day TEXT NOT NULL, event TEXT NOT NULL, source TEXT NOT NULL, lang TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, event, source, lang)) WITHOUT ROWID';
const cairoDay=(back=0)=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date(Date.now()-back*864e5));
const answer=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}});

async function count(request,env,host){
  if(request.method!=='POST')return answer(405);
  const from=request.headers.get('Origin'); // browsers always send it here; the app has none
  if(from&&from!=='https://'+host&&host!=='localhost')return answer(403);
  if(+request.headers.get('Content-Length')>200)return answer(413);
  let b;try{b=JSON.parse((await request.text()).slice(0,200))}catch{return answer(400)}
  if(!b||!Object.hasOwn(EVENTS,b.event)||!['web','app'].includes(b.source)||!['en','ar'].includes(b.lang))return answer(400);
  if(!env.DB)return answer(204);
  // anything from the dev copy or a test address is kept apart from the real numbers
  const source=host===LIVE?b.source:'test';
  const add=()=>env.DB.prepare('INSERT INTO counts VALUES (?,?,?,?,1) ON CONFLICT DO UPDATE SET n=n+1').bind(cairoDay(),b.event,source,b.lang).run();
  try{await add()}catch(e){
    try{await env.DB.prepare(TABLE).run();await add()}catch(e){console.error('count',e.message);return answer(503)}
  }
  return answer(204);
}

// The page of totals opens on the dev copy only, for someone who passed its Cloudflare Access login.
async function signedIn(request){
  const token=request.headers.get('Cf-Access-Jwt-Assertion')||'',[h,p,s]=token.split('.');if(!s)return false;
  const bytes=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),json=x=>JSON.parse(new TextDecoder().decode(bytes(x)));
  try{
    const head=json(h),body=json(p),now=Date.now()/1000;
    if(head.alg!=='RS256'||body.iss!==TEAM||!(body.exp>now)||body.nbf>now+60)return false;
    const {keys}=await (await fetch(TEAM+'/cdn-cgi/access/certs')).json(),jwk=keys.find(k=>k.kid===head.kid);if(!jwk)return false;
    const alg={name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},key=await crypto.subtle.importKey('jwk',{kty:jwk.kty,n:jwk.n,e:jwk.e},alg,false,['verify']);
    return await crypto.subtle.verify(alg,key,bytes(s),new TextEncoder().encode(h+'.'+p));
  }catch{return false}
}

async function stats(request,env,url){
  const page=(body,status=200)=>new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Usage totals – Qadaa Prayer Tracker</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/fonts/fonts.css"><style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0e1022);--ink:light-dark(#16182c,#eceefa);--mute:light-dark(#5d6078,#a3a7c4);--acc:light-dark(#2338a8,#97a6ff);--line:light-dark(#e3e4ee,#262a48)}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 "IBM Plex Sans Arabic",system-ui,sans-serif}main{max-width:760px;margin:0 auto;padding:28px 16px 60px}
h1{font:700 26px/1.25 Cairo,system-ui,sans-serif;margin:0 0 4px}p{margin:6px 0;color:var(--mute)}a{color:var(--acc)}
nav{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 12px}nav a{padding:8px 14px;border:1px solid var(--line);border-radius:10px;text-decoration:none}nav a[aria-current]{background:var(--acc);color:var(--bg);border-color:var(--acc)}
.t{overflow-x:auto}table{width:100%;border-collapse:collapse}th,td{padding:9px 8px;border-bottom:1px solid var(--line);text-align:right;font-variant-numeric:tabular-nums}th:first-child,td:first-child{text-align:left}thead th{color:var(--mute);font-weight:600;font-size:14px}tbody th{font-weight:400}</style></head><body><main>${body}</main></body></html>`,{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
  if(!env.DB)return page('<h1>Usage totals</h1><p>The database is not connected yet. In Cloudflare, add a D1 binding named DB to this Pages project for Production and Preview, then redeploy.</p>',503);
  const views={all:['Website and app',"source IN ('web','app')"],web:['Website',"source='web'"],app:['App',"source='app'"],test:['Dev copy tests',"source='test'"]};
  const asked=url.searchParams.get('from'),v=Object.hasOwn(views,asked)?asked:'all',where=views[v][1],today=cairoDay(),week=cairoDay(6),month=cairoDay(29);
  const sums='SUM(CASE WHEN day=?1 THEN n ELSE 0 END) a,SUM(CASE WHEN day>=?2 THEN n ELSE 0 END) b,SUM(CASE WHEN day>=?3 THEN n ELSE 0 END) c,SUM(n) d';
  let ev=[],la=[];
  try{const r=await env.DB.batch([env.DB.prepare(`SELECT event k,${sums} FROM counts WHERE ${where} GROUP BY event`).bind(today,week,month),env.DB.prepare(`SELECT lang k,${sums} FROM counts WHERE ${where} AND event='open' GROUP BY lang`).bind(today,week,month)]);ev=r[0].results;la=r[1].results}
  catch(e){if(!/no such table/.test(e.message))throw e}
  const f=n=>(n||0).toLocaleString('en-US'),row=(name,r={})=>`<tr><th scope="row">${name}</th><td>${f(r.a)}</td><td>${f(r.b)}</td><td>${f(r.c)}</td><td>${f(r.d)}</td></tr>`,by=(l,k)=>l.find(x=>x.k===k);
  return page(`<h1>Usage totals</h1><p>How many times each thing happened. These are totals, not numbers of people. Days follow Cairo time.</p>
<nav aria-label="Which totals">${Object.entries(views).map(([k,[n]])=>`<a href="/stats?from=${k}"${k===v?' aria-current="page"':''}>${n}</a>`).join('')}</nav>
<div class="t"><table><thead><tr><th scope="col">Action</th><th scope="col">Today</th><th scope="col">7 days</th><th scope="col">30 days</th><th scope="col">All time</th></tr></thead><tbody>${Object.entries(EVENTS).map(([k,n])=>row(n,by(ev,k))).join('')}${row('Opened in English',by(la,'en'))}${row('Opened in Arabic',by(la,'ar'))}</tbody></table></div>`);
}

export default{async fetch(request,env){
  const url=new URL(request.url),host=url.hostname;
  if(url.pathname==='/count')return count(request,env,host);
  if(url.pathname==='/stats'&&(host===DEV&&await signedIn(request)))return stats(request,env,url);
  return env.ASSETS.fetch(request);
}};
