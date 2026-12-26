// Anonymous usage counter, run by Cloudflare Pages for /count and /stats only (see _routes.json).
// It keeps one number per day, action, source and language. No IP address, ID, cookie, city or prayer count is read or saved.
// Needs a D1 database bound to the Pages project as DB. Without it the site works as usual and nothing is counted.
const LIVE='qadaa-prayer-tracker.pages.dev',DEV='dev.'+LIVE,TEAM='https://lozacode-pages.cloudflareaccess.com';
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

// How the totals page looks: the same design as Ghadeeny's (counter/worker.js in LozaCode/ghadeeny).
const GROUPS={
  'Prayers and goal':['open','pray_one','pray_all','goal_done','day_marked','undo'],
  'Fasting':['fast_day','fast_set'],
  'Setting up':['counts_set','calc_use','city_picked','signin_start','signin_done','language','theme'],
  'Screens':['screen_home','screen_prayers','screen_calc','screen_past','screen_fast']};
const STEPS={'Opened':['open'],'Qadaa logged':['pray_one','pray_all'],'Goal completed':['goal_done']};
const VIEWS={all:['Both',"source IN ('web','app')"],web:['Website',"source='web'"],app:['App',"source='app'"],test:['Dev tests',"source='test'"]};
const LANGS={en:'English',ar:'Arabic'};
const STYLE=`
:root{color-scheme:light dark;--ink:#121412;--lime:#c6f24e;--bg:light-dark(#f3f6ef,#1c1f1b);--text:light-dark(#121412,#f1f4ee);--mute:light-dark(#566052,#a7b0a2);--line:light-dark(#d5dccf,#343932);--bar:light-dark(#628a00,#c6f24e);--rail:light-dark(#e2e8db,#2a2e28)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.5 system-ui,"Segoe UI",sans-serif}
h1,h2,.n{font-family:Bahnschrift,"DIN Alternate","Avenir Next",system-ui,sans-serif}
.w{max-width:1040px;margin:0 auto;padding:0 20px}
h1{font-size:30px;line-height:1.1;margin:0;font-weight:600}h2{font-size:21px;line-height:1.25;margin:0;font-weight:600}p{margin:4px 0 0;color:var(--mute)}
header{color-scheme:dark;background:var(--ink);color:#fff;padding:28px 0 34px;--mute:#a9b2a4;--line:#363b34}
.top{display:flex;align-items:center;gap:16px}.top svg{width:42px;height:57px;flex:none}
.f{display:flex;flex-wrap:wrap;gap:10px;margin:24px 0 34px}
nav{display:flex;border:1px solid var(--line);border-radius:10px;padding:3px}
nav a{padding:8px 13px;border-radius:7px;text-decoration:none;color:#dfe5da;font-size:15px;white-space:nowrap}
nav a:hover{background:#262a25}nav a[aria-current]{background:#fff;color:var(--ink);font-weight:600}
a:focus-visible,.d li:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
.o{display:grid;grid-template-columns:230px 1fr;gap:20px 44px;align-items:end}.o h2{grid-column:1/-1}
dl{margin:0;display:grid;gap:9px}dl div{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:7px}
dt{color:var(--mute)}dd{margin:0;font-size:24px;line-height:1.2}dl div:first-child dd{font-size:46px;line-height:1;color:var(--lime)}
.d{list-style:none;margin:0;padding:0;height:170px;display:flex;border-bottom:1px solid #5b6257}
.d li{flex:1;position:relative;display:flex;align-items:flex-end;padding:0 1px;outline-offset:-2px}
.d i{display:block;width:100%;max-width:24px;margin:0 auto;background:var(--lime);border-radius:4px 4px 0 0}
.d li:hover i,.d li:focus i{background:#fff}
.d span{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:#fff;color:var(--ink);border-radius:6px;padding:4px 9px;font-size:14px;white-space:nowrap;opacity:0;pointer-events:none;z-index:1}
.d li:nth-child(-n+4) span{left:0;transform:none}.d li:nth-last-child(-n+4) span{left:auto;right:0;transform:none}
.d li:hover span,.d li:focus span{opacity:1}
.x{display:flex;justify-content:space-between;color:var(--mute);font-size:14px;margin-top:6px}
.e{background:#232722;border-radius:12px;padding:16px 18px;margin:0;color:#dfe5da}.e a{color:var(--lime)}
main.w{padding-top:44px;padding-bottom:40px}section{margin-bottom:48px}
.p{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:14px}
.p li{display:grid;grid-template-columns:150px 1fr 74px 124px;gap:14px;align-items:center}
.p b{height:22px;background:var(--rail);border-radius:4px;overflow:hidden}.p i{display:block;height:100%;background:var(--bar);border-radius:0 4px 4px 0}
.p .n{font-size:20px;text-align:right}.p small{font-size:14px;color:var(--mute)}
.t{overflow-x:auto;margin-top:12px}table{width:100%;border-collapse:collapse;table-layout:fixed}thead th:not(:first-child){width:15%}
th,td{padding:9px 0 9px 14px;border-bottom:1px solid var(--line);text-align:right;font-variant-numeric:tabular-nums;font-weight:400}
th:first-child{text-align:left;padding-left:0}thead th{color:var(--mute);font-size:14px;white-space:nowrap}
.g th{font-weight:600;padding-top:26px}td.z{color:var(--mute)}tr:not(.g):hover>*{background:var(--rail)}thead tr:hover>*{background:none!important}
@media(max-width:700px){nav{flex-wrap:wrap}.o{grid-template-columns:1fr}dl{grid-template-columns:repeat(4,auto);gap:12px}dl div{flex-direction:column-reverse;border:0;padding:0;justify-content:flex-start}dt{font-size:14px}dl div:first-child dd,dd{font-size:26px;line-height:1.1}.d{height:130px}nav a{padding:8px 11px}.p li{grid-template-columns:1fr auto;gap:4px 12px}.p b{grid-column:1/-1;grid-row:2;height:16px}.p small{grid-column:1/-1}th,td{padding-left:4px;font-size:15px}thead th,thead th:first-child{font-size:13px}thead th:not(:first-child){width:16.5%}}`;
// The LozaCode mark, drawn on a 1080 square.
const MARK=
  '<path fill="#fff" d="M551,223C674,316 766,473 766,622C766,751 674,841 540,841C505,841 472,835 444,823Q429,817 440,805L651,594Q660,585 651,576L425,349Q415,339 423,328C454,288 490,252 529,223Q540,214 551,223Z"/>' +
  '<path fill="#c6f24e" d="M362,764C331,727 314,678 314,622C314,551 335,478 370,412Q377,398 388,409L555,576Q564,585 555,594L384,765Q373,776 362,764Z"/>';
const ICON=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="190 178 700 700"><rect x="190" y="178" width="700" height="700" rx="130" fill="#121412"/>${MARK}</svg>`)}`;
const head=text=>`<div class="top"><svg viewBox="314 214 452 627" aria-hidden="true">${MARK}</svg><div><h1>Qadaa Usage Total</h1><p>${text}</p></div></div>`;
const page=(body,status=200)=>new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#121412"><title>Qadaa Usage Total</title><link rel="icon" type="image/svg+xml" href="${ICON}"><style>${STYLE}</style></head><body>${body}</body></html>`,{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
const num=n=>(n||0).toLocaleString('en-US');
const dayName=day=>new Date(day+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});

// One column per day, oldest first; pointing at one shows its number.
function daily(days,rows){
  const n=days.map(day=>rows.find(r=>r.day===day)?.n??0),top=Math.max(...n);
  return `<ol class="d" aria-label="Opened on each of the last 30 days">${days.map((day,i)=>`<li tabindex="-1"><i style="height:${n[i]&&Math.max(2,n[i]/top*100).toFixed(1)}%"></i><span>${dayName(day)}: ${num(n[i])}</span></li>`).join('')}</ol><div class="x" aria-hidden="true"><span>${dayName(days[0])}</span><span>Today</span></div>`;
}
// From opening to the day's goal, over 30 days.
function path(find){
  const steps=Object.entries(STEPS).map(([label,keys])=>[label,keys.reduce((sum,k)=>sum+(find(k).c||0),0)]),top=Math.max(1,...steps.map(s=>s[1])),opens=steps[0][1];
  return `<ol class="p">${steps.map(([label,n],i)=>`<li><span>${label}</span><b><i style="width:${(n/top*100).toFixed(1)}%"></i></b><span class="n">${num(n)}</span><small>${i&&opens?`${num(Math.round(n/opens*100))} per 100 opens`:''}</small></li>`).join('')}</ol>`;
}

async function stats(request,env,url){
  if(!env.DB)return page(`<header><div class="w">${head('The database is not connected yet. In Cloudflare, add a D1 binding named DB to this Pages project for Production and Preview, then redeploy.')}</div></header>`,503);
  const pick=(name,map)=>{const v=url.searchParams.get(name);return Object.hasOwn(map,v)?v:'all'};
  const from=pick('from',VIEWS),lang=pick('lang',LANGS),where=VIEWS[from][1],today=cairoDay(),week=cairoDay(6),month=cairoDay(29);
  const sums='SUM(CASE WHEN day=?1 THEN n ELSE 0 END) a,SUM(CASE WHEN day>=?2 THEN n ELSE 0 END) b,SUM(CASE WHEN day>=?3 THEN n ELSE 0 END) c,SUM(n) d',inLang="(?4='all' OR lang=?4)";
  let ev=[],op=[],perDay=[];
  try{
    const r=await env.DB.batch([
      env.DB.prepare(`SELECT event,${sums} FROM counts WHERE ${where} AND ${inLang} GROUP BY event`).bind(today,week,month,lang),
      env.DB.prepare(`SELECT source,lang,${sums} FROM counts WHERE source IN ('web','app') AND event='open' GROUP BY source,lang`).bind(today,week,month),
      env.DB.prepare(`SELECT day,SUM(n) n FROM counts WHERE ${where} AND event='open' AND day>=?1 AND (?2='all' OR lang=?2) GROUP BY day`).bind(month,lang)]);
    [ev,op,perDay]=r.map(x=>x.results);
  }catch(e){if(!/no such table/.test(e.message))throw e} // before the first count there is no table yet
  const find=k=>ev.find(r=>r.event===k)||{},open=find('open');
  const nav=(title,name,map,now)=>`<nav aria-label="${title}">${Object.entries(map).map(([k,l])=>`<a href="/stats?${new URLSearchParams({from,lang,[name]:k}).toString().replaceAll('&','&amp;')}"${k===now?' aria-current="page"':''}>${l}</a>`).join('')}</nav>`;
  const cell=n=>`<td${n?'':' class="z"'}>${num(n)}</td>`,row=(label,r={})=>`<tr><th scope="row">${label}</th>${cell(r.a)}${cell(r.b)}${cell(r.c)}${cell(r.d)}</tr>`;
  const table=(first,body)=>`<div class="t"><table><thead><tr><th scope="col">${first}</th><th scope="col">Today</th><th scope="col">7 days</th><th scope="col">30 days</th><th scope="col">All time</th></tr></thead>${body}</table></div>`;
  const now=new Date().toLocaleString('en-GB',{timeZone:'Africa/Cairo',weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
  return page(`<header><div class="w">
${head(now+', Cairo time')}
<div class="f">${nav('Which totals','from',Object.fromEntries(Object.entries(VIEWS).map(([k,v])=>[k,v[0]])),from)}
${nav('Language','lang',{all:'Both languages',...LANGS},lang)}</div>
${ev.length?`<div class="o"><h2>Opened</h2><dl>${[['Today',open.a],['7 days',open.b],['30 days',open.c],['All time',open.d]].map(([k,n])=>`<div><dt>${k}</dt><dd class="n">${num(n)}</dd></div>`).join('')}</dl>
<div>${daily(Array.from({length:30},(_,i)=>cairoDay(29-i)),perDay)}</div></div>`:'<p class="e">No counts here yet.</p>'}
</div></header>
<main class="w">
${ev.length?`<section><h2>From opening to today's goal</h2><p>Last 30 days. One person can be counted many times.</p>${path(find)}</section>`:''}
<section><h2>Every action</h2>
${table('Action',Object.entries(GROUPS).map(([g,keys])=>`<tbody><tr class="g"><th scope="rowgroup" colspan="5">${g}</th></tr>${keys.map(k=>row(EVENTS[k],find(k))).join('')}</tbody>`).join(''))}</section>
<section><h2>Opened, by place and language</h2><p>The real totals, whatever is chosen above.</p>
${table('Place',`<tbody>${['web','app'].flatMap(s=>Object.entries(LANGS).map(([l,name])=>row(`${VIEWS[s][0]}, ${name}`,op.find(r=>r.source===s&&r.lang===l)))).join('')}</tbody>`)}</section>
</main>`);
}

export default{async fetch(request,env){
  const url=new URL(request.url),host=url.hostname;
  if(url.pathname==='/count')return count(request,env,host);
  if(url.pathname==='/stats'&&(host===DEV&&await signedIn(request)))return stats(request,env,url);
  return env.ASSETS.fetch(request);
}};
