// Read-only, low-rate live smoke checks. No credentials, no personal information.
import {readFileSync,writeFileSync} from 'node:fs';
const src=readFileSync(new URL('./Svitlo.js',import.meta.url),'utf8');
const A=new Function(src.split('// END_CORE')[0]+'\nreturn {REGIONS,clock,hourly,parseYasno,mykolaiv,parseRivne,parseKirovohrad,select};')();
const day=A.clock().day;
async function get(url,html=false){const res=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{Accept:html?'text/html':'application/json','User-Agent':'Svitlo-source-smoke-check/6.2'}});if(!res.ok)throw Error('HTTP '+res.status);const body=await res.text();if(body.length>2500000)throw Error('response too large');return html?body:JSON.parse(body);}
const rows=[];
for(const op of A.REGIONS){for(const s of op.sources){const r={operator:op.id,source:s.name};try{let data;if(s.kind==='hourly')data=A.hourly(await get(s.url));else if(s.kind==='yasno')data=A.parseYasno(await get(s.url));else if(s.kind==='kirovohrad')data=A.parseKirovohrad(await get(s.url,true));else if(s.kind==='rivne')data=A.parseRivne(await get(s.url,true));else if(s.kind==='mykolaiv'){const b='https://off.energy.mk.ua/api/';data=A.mykolaiv(await get(b+'outage-queue/by-type/3'),await get(b+'schedule/time-series'),await get(b+'v2/schedule/active'));}else throw Error('unknown adapter');if(data.sourceError)throw Error('source reported an error');const entries=Object.keys(data.days?.[day]||{}).map(q=>A.select(data,day,q));r.status=entries.some(e=>e?.status==='plan'&&!e.grid.includes('?'))?'plan':entries.some(e=>e?.status==='emergency')?'emergency':'no confirmed plan';r.groups=entries.length;}catch(e){r.status='error';r.error=String(e).slice(0,200);}rows.push(r);console.log(JSON.stringify(r));await new Promise(r=>setTimeout(r,500));}}
// A failed backup is a warning when another source supplied a usable plan.
const operators = new Map();
for (const row of rows) {
    if (!operators.has(row.operator)) operators.set(row.operator, []);
    operators.get(row.operator).push(row);
}
if (!rows.length) throw Error('No active sources checked');

const unavailable = [];
for (const [operator, sources] of operators) {
    const errors = sources.filter(row => row.status === 'error');
    if (!errors.length) continue;
    const covered = sources.some(row => row.status === 'plan' || row.status === 'emergency');
    const message = operator + ': ' + errors.map(row => row.source + ' — ' + row.error).join(', ');
    if (!covered) unavailable.push(operator);
    console[covered ? 'warn' : 'error'](message);
}

writeFileSync('source-status.json', JSON.stringify({
    checkedAt: new Date().toISOString(), day, rows, unavailable
}, null, 2));
if (unavailable.length) process.exitCode = 1;
