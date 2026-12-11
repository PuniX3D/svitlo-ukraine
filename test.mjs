import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./Svitlo.js',import.meta.url),'utf8');
const core=source.split('// END_CORE')[0];
const A=new Function(core+'\nreturn {REGIONS,op,clock,plus,instant,grid,segments,analysis,hourly,parseYasno,mykolaiv,intervals,select,health,settings,prefs,param,repo,newer,reminders,entry,emergency,parseRivne,intervalCell,backupData,parseBackup,appearanceOf,calendarPlan,restorationReminders,historyUpdate,parseKirovohrad,storageKind,evictionPlan,trimHistory,ownedCalendarEvent};')();
const day='2026-12-11', key='1796940000', now=Date.parse('2026-12-11T10:11:00Z');
const hours=(v='yes')=>Object.fromEntries(Array.from({length:24},(_,i)=>[i+1,v]));
const sample=(h=hours(),stamp='2026-12-11T10:05:00Z')=>({lastUpdated:stamp,fact:{data:{[key]:{'GPV5.2':h}}}});
const today=()=>sample({...hours(),12:'no',13:'no',14:'first'});
const plan=g=>A.entry(g);
const yrow=(status,slots=[])=>({'5.2':{today:{status,slots,date:day+'T00:00:00+02:00'},updatedOn:'2026-12-11T10:05:00Z'}});
const paintedText = result => result.draws.flatMap(draw => draw.ops.filter(([op]) => op === 'text').map(([, value]) => value));
const renderedStatus = result => [...result.texts, paintedText(result).join(' ')].join(' ');
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
async function widgetRun({id='uzhhorod',group='5.2',family='medium',responses=[],store=new Map(),now=Date.parse('2026-12-11T10:11:00Z'),dark=true,settings=null,actions=null,inputs=[],screenWidth=390,screenHeight=844,isPad=false,features=null,notices=new Map(),query={},scriptFile=null,events=[],modified=new Map(),parameter=undefined}={}){
 let widget,completed=false,calls=0;const logs=[],texts=[],draws=[],alerts=[],reads=[],links=[],delivered=[],removed=[],requests=[];if(features)store.set('/docs/Svitlo-UA-v5/features.json',JSON.stringify(features));if(scriptFile!==null)store.set('/docs/Світло.js',scriptFile);if(settings)store.set('/docs/Svitlo-UA-v5/settings.json',JSON.stringify({id:'uzhhorod',group:'5.2',...settings}));
 class FDate extends Date{constructor(...a){super(...(a.length?a:[now]));}static now(){return now;}}
 class Stack{constructor(){this.children=[];}addText(x){texts.push(x);const n={kind:'text',text:x};this.children.push(n);return n;}addSpacer(n){this.children.push({kind:'spacer',n});}addStack(){const n=new Stack();n.kind='stack';this.children.push(n);return n;}addImage(i){const n={kind:'image',image:i};this.children.push(n);return n;}centerAlignContent(){}layoutVertically(){this.vertical=true;}setPadding(){}}
 class Widget extends Stack{async presentSmall(){widget=this;}async presentMedium(){widget=this;}async presentLarge(){widget=this;}async presentExtraLarge(){widget=this;}async presentExtraLargePortrait(){widget=this;}async presentAccessoryCircular(){widget=this;}async presentAccessoryRectangular(){widget=this;}async presentAccessoryInline(){widget=this;}};
 class Request{constructor(url){this.url=url;}async loadString(){calls++;requests.push(this.url);const r=responses.shift();if(r instanceof Error||r===undefined)throw r||Error('network');this.response={statusCode:200};return r&&typeof r.raw==='string'?r.raw:JSON.stringify(r);}}
 class Draw{constructor(){this.ops=[];draws.push(this);}setFillColor(c){this.fill=c.hex;}fillRect(r){this.ops.push(['rect',r,this.fill]);}addPath(p){this.path=p;}fillPath(){this.ops.push(['path',this.path,this.fill]);}setTextColor(){}setFont(){}setTextAlignedCenter(){}drawTextInRect(t,r){this.ops.push(['text',t,r]);}getImage(){return {draw:this};}}
 class Path{addLines(p){this.points=p;}closeSubpath(){}}
 class Alert{constructor(){this.actions=[];alerts.push(this);}addAction(t){this.actions.push(t);}addCancelAction(){}addDestructiveAction(t){this.actions.push(t);this.destructive=t;}addTextField(hint,value){this.field={hint,value};}textFieldValue(){return inputs.shift()||'';}async presentAlert(){return actions?.shift()??-1;}async presentSheet(){return actions?.shift()??-1;}}
 class Notification{static async allPending(){return [...notices.values()];}static async removePending(ids){for(const id of ids){removed.push(id);notices.delete(id);}}setTriggerDate(d){this.nextTriggerDate=d;}async schedule(){if(this.nextTriggerDate)notices.set(this.identifier,this);else delivered.push(this);}}
 class CalendarEvent{static async between(a,b,c){return events.filter(e=>e.calendar.identifier===c[0].identifier&&e.startDate<b&&e.endDate>a);} async save(){events.push(this);} async remove(){events.splice(events.indexOf(this),1);}}
 const runtime={CalendarEvent,Calendar:{forEvents:async()=>[{identifier:"cal1",title:"Світло",allowsContentModifications:true}]},ShareSheet:{present:async()=>{}},Notification,Safari:{open:u=>links.push(u)},Pasteboard:{copyString:t=>links.push(t)},module:{filename:'/docs/Світло.js'},Date:FDate,FileManager:{iCloud:()=>({fileExists:()=>false}),local:()=>({documentsDirectory:()=>'/docs',joinPath:(a,b)=>a+'/'+b,fileExists:p=>store.has(p)||[...store.keys()].some(k=>k.startsWith(p+"/")),createDirectory:p=>store.set(p,''),readString:p=>{reads.push(p);if(!store.has(p))throw Error('missing');return store.get(p);},writeString:(p,v)=>{store.set(p,v);modified.set(p,now);},copy:(a,b)=>store.set(b,store.get(a)),move:(a,b)=>{store.set(b,store.get(a));modified.set(b,modified.get(a)??now);store.delete(a);modified.delete(a);},remove:p=>{for(const k of [...store.keys()])if(k===p||k.startsWith(p+"/"))store.delete(k);},listContents:p=>[...new Set([...store.keys()].filter(k=>k.startsWith(p+"/")).map(k=>k.slice(p.length+1).split("/")[0]))],isDirectory:p=>store.get(p)===""||[...store.keys()].some(k=>k.startsWith(p+"/")),fileSize:p=>Buffer.byteLength(store.get(p)||"", "utf8")/1000,modificationDate:p=>new FDate(modified.get(p)??now)})},Request,Script:{name:()=> 'Світло',setWidget:w=>widget=w,complete:()=>completed=true},config:{runsInWidget:actions===null,widgetFamily:family},args:{widgetParameter:parameter===undefined?id+'|'+group:parameter,queryParameters:query},Alert,Color:class{constructor(hex){this.hex=hex;}static white(){return new this('FFFFFF');}},Font:{systemFont:x=>x,semiboldSystemFont:x=>x},ListWidget:Widget,Size:class{constructor(width,height){Object.assign(this,{width,height});}},Rect:class{constructor(x,y,width,height){Object.assign(this,{x,y,width,height});}},Point:class{constructor(x,y){Object.assign(this,{x,y});}},Path,DrawContext:Draw,Device:{isUsingDarkAppearance:()=>dark,screenSize:()=>({width:screenWidth,height:screenHeight}),isPad:()=>isPad,systemVersion:()=>"26.0"},console:{log(...x){logs.push(x.join(' '));}}};
 await new AsyncFunction(...Object.keys(runtime),source)(...Object.values(runtime));return {widget,texts,calls,completed,store,draws,alerts,reads,notices,delivered,removed,links,logs,events,requests};
}
const cases=[
 ['Каталог: 19 регіонів з адаптерами',()=>assert.equal(new Set(A.REGIONS.filter(x=>x.sources.length).map(x=>x.region)).size,19)],
 ['Час Києва взимку',()=>assert.deepEqual(A.clock(now),{day,minute:731})],
 ['Час Києва влітку',()=>assert.deepEqual(A.clock(Date.parse('2026-07-10T21:00:00Z')),{day:'2026-07-11',minute:0})],
 ['Перехід року',()=>assert.equal(A.plus('2026-12-31',1),'2027-01-01')],
 ['UTC для локальної події',()=>assert.equal(A.instant(day,810),Date.parse('2026-12-11T11:30:00Z'))],
 ['Некоректна дата',()=>assert.equal(A.instant('foo',60),null)],
 ['Графік Закарпаття: 150 хв',()=>{const a=A.analysis(A.select(A.hourly(today()),day,'5.2'),null,731);assert.equal(a.total,150);assert.equal(a.target,810);assert.equal(a.action,'restore');assert.match(a.nextText,/Більше вимкнень/);}],
 ['Повна доба вимкнення',()=>assert.equal(A.analysis(plan('1'.repeat(1440)),null,0).total,1440)],
 ['Відсутність відключень: підтверджена доба',()=>assert.equal(A.analysis(plan('0'.repeat(1440)),null,0).target,null)],
 ['Невідома година не дорівнює світлу',()=>assert.equal(A.select(A.hourly(sample({})),day,'5.2').grid,'?'.repeat(1440))],
 ['Можливе вимкнення',()=>assert.equal(A.select(A.hourly(sample({...hours(),1:'msecond'})),day,'5.2').grid.slice(30,60),'2'.repeat(30))],
 ['Перша половина години',()=>assert.equal(A.select(A.hourly(sample({...hours(),1:'first'})),day,'5.2').grid.slice(0,60),'1'.repeat(30)+'0'.repeat(30))],
 ['Друга половина години',()=>assert.equal(A.select(A.hourly(sample({...hours(),1:'second'})),day,'5.2').grid.slice(0,60),'0'.repeat(30)+'1'.repeat(30))],
 ['Невідомий код',()=>assert.equal(A.select(A.hourly(sample({...hours(),1:'toString'})),day,'5.2').grid.slice(0,60),'?'.repeat(60))],
 ['Невідомий JSON',()=>assert.throws(()=>A.hourly({}))],
 ['Порожній JSON — не нульовий графік',()=>assert.deepEqual(A.hourly({fact:{data:[]}}).days,{})],
 ['Дубль календарної дати',()=>{const x=today();x.fact.data['1796947200']=x.fact.data[key];assert.throws(()=>A.hourly(x));}],
 ['Помилка дзеркала',()=>assert.equal(A.hourly({...today(),lastUpdateStatus:{ok:false}}).sourceError,true)],
 ['YASNO: без вимкнень',()=>assert.equal(A.select(A.parseYasno(yrow('NoOutages')),day,'5.2').grid,'0'.repeat(1440))],
 ['YASNO: суперечливі дані',()=>assert.equal(A.select(A.parseYasno(yrow('NoOutages',[{type:'Definite'}])),day,'5.2').status,'waiting')],
 ['YASNO: аварійний режим',()=>assert.equal(A.select(A.parseYasno(yrow('EmergencyShutdowns')),day,'5.2').status,'emergency')],
 ['YASNO: очікування',()=>assert.equal(A.select(A.parseYasno(yrow('WaitingForSchedule')),day,'5.2').status,'waiting')],
 ['YASNO: невідомий статус',()=>assert.equal(A.select(A.parseYasno(yrow('NewStatus')),day,'5.2').status,'waiting')],
 ['YASNO: хвилинна точність',()=>{const g=A.select(A.parseYasno(yrow('ScheduleApplies',[{start:0,end:21,type:'NotPlanned'},{start:21,end:1440,type:'Definite'}])),day,'5.2').grid;assert.equal(g.slice(19,23),'0011');}],
 ['YASNO: пропущена частина',()=>assert.equal(A.select(A.parseYasno(yrow('ScheduleApplies',[{start:0,end:30,type:'NotPlanned'}])),day,'5.2').grid[30],'?')],
 ['YASNO: перекриття',()=>assert.equal(A.select(A.parseYasno(yrow('ScheduleApplies',[{start:0,end:30,type:'Definite'},{start:29,end:60,type:'NotPlanned'}])),day,'5.2').status,'waiting')],
 ['Від’ємний інтервал',()=>assert.throws(()=>A.intervals([{start:-1,end:30,type:'x'}],{x:'1'}))],
 ['Перехід через опівніч: вимкнення',()=>assert.equal(A.analysis(plan('0'.repeat(1440)),plan('0'.repeat(60)+'1'.repeat(1380)),1380).target,1500)],
 ['Перехід через опівніч: відновлення',()=>assert.equal(A.analysis(plan('1'.repeat(1440)),plan('1'.repeat(60)+'0'.repeat(1380)),1380).target,1500)],
 ['Невідомий інтервал блокує прогноз',()=>assert.equal(A.analysis(plan('0'.repeat(1440)),plan('?'.repeat(60)+'1'.repeat(1380)),1380).target,null)],
 ['Можливий інтервал блокує прогноз',()=>assert.equal(A.analysis(plan('0'.repeat(1440)),plan('2'.repeat(60)+'1'.repeat(1380)),1380).target,null)],
 ['Геометрія: 48 півгодин',()=>assert.equal(A.segments(A.select(A.hourly(today()),day,'5.2').grid).length,48)],
 ['Геометрія: точна межа усередині півгодини',()=>assert.deepEqual(A.segments('011?'+'0'.repeat(1436)).slice(0,4),[[0,1,'0'],[1,3,'1'],[3,4,'?'],[4,30,'0']])],
 ['Покриття всіх 1440 хв',()=>assert.equal(A.segments('012?'.repeat(360)).reduce((x,[a,b])=>x+b-a,0),1440)],
 ['Параметр Закарпаття',()=>assert.deepEqual(A.param('5.2'),{id:'uzhhorod',group:'5.2'})],
 ['Параметр оператора',()=>assert.deepEqual(A.param('kyiv|6.1'),{id:'kyiv',group:'6.1'})],
 ['Некоректний параметр',()=>assert.equal(A.param('bad|5.2'),null)],
 ['Старий параметр ЦЕК',()=>assert.deepEqual(A.param('dnipro|cek|5.2'),{id:'dnipro-cek',group:'5.2'})],
 ['Старий вигляд мігрує',()=>assert.equal(A.settings({style:'strip'}).style,'columns')],
 ['HEX очищується',()=>assert.equal(A.settings({custom:{'1':'#abcdef'}}).custom['1'],'ABCDEF')],
 ['Небезпечний ключ теми відхиляється',()=>assert.equal(A.settings({preset:'__proto__'}).preset,'system')],
 ['Профілі без дублікатів',()=>assert.equal(A.prefs({profiles:[{id:'kyiv',group:'1.1',name:'Дім'},{id:'kyiv',group:'1.1',name:'Дім2'}]}).profiles.length,1)],
 ['GitHub: нормалізація',()=>assert.equal(A.repo('https://github.com/owner/repo/'),'owner/repo')],
 ['GitHub: заборона стороннього URL',()=>assert.equal(A.repo('https://evil.com/owner/repo'),null)],
 ['GitHub: порівняння релізів',()=>assert.equal(A.newer('v6.3.2'),true)],
 ['GitHub: pre-release не встановлюється',()=>assert.equal(A.newer('v7.0.0-beta'),false)],
 ['Аварійний режим',()=>assert.equal(A.emergency('Введено екстрені вимкнення, графіки не діють'),true)],
];
for(const [name,fn] of cases)test(name,fn);
const snap=(g,extra={})=>({source:'OE_OUTAGE_DATA',fetchedAt:now,updated:now,days:{[day]:{'5.2':plan(g)}},...extra});
const p={id:'uzhhorod',group:'5.2'};
test('Застаріла публікація',()=>assert.ok(A.health(snap('0'.repeat(1440),{updated:now-37*60*60000}),day,'5.2',now,null).stale));
test('Дата публікації в майбутньому',()=>assert.ok(A.health(snap('0'.repeat(1440),{updated:now+11*60000}),day,'5.2',now,null).stale));
test('Застарілий кеш',()=>assert.ok(A.health(snap('0'.repeat(1440),{fetchedAt:now-61*60000}),day,'5.2',now,null).cache));
test('Кеш конкретної черги не стає свіжим',()=>assert.ok(A.health(snap('',{days:{[day]:{'5.2':{...plan('0'.repeat(1440)),cached:true}}}}),day,'5.2',now,null).cache));
const off='0'.repeat(840)+'1'.repeat(30)+'0'.repeat(570);
test('Нагадування за 30 хв',()=>assert.equal(A.reminders(snap(off),p,now,30,null)[0].fire,Date.parse('2026-12-11T11:30:00Z')));
test('Немає сповіщення при збої',()=>assert.equal(A.reminders(snap(off),p,now,30,'offline').length,0));
test('Немає сповіщення при невідомих хвилинах',()=>assert.equal(A.reminders(snap('?'+off.slice(1)),p,now,30,null).length,0));
test('Немає сповіщення при аварійному повідомленні',()=>assert.equal(A.reminders(snap(off,{warning:'Аварійний режим'}),p,now,30,null).length,0));
for(const family of ['small','medium','large','extraLarge','extraLargePortrait','accessoryCircular','accessoryRectangular','accessoryInline'])for(const style of ['columns','ring','none'])test(`Емуляція ${family} / ${style}`,async()=>{const r=await widgetRun({family,settings:{style},responses:[today()]});assert.equal(r.completed,true);assert.equal(r.calls,1);assert.ok(renderedStatus(r).includes('13:30'),JSON.stringify(r.logs));});
for(const preset of ['system','ocean','forest','violet','contrast','mono'])for(const dark of [true,false])test(`Тема ${preset} ${dark?'темна':'світла'}`,async()=>{const r=await widgetRun({dark,settings:{preset},responses:[today()]});assert.ok(r.texts.includes('13:30'),JSON.stringify(r.logs));});
test('Кеш спільний для двох віджетів',async()=>{const a=await widgetRun({responses:[today()]});const b=await widgetRun({store:a.store,family:'accessoryRectangular'});assert.equal(b.calls,0);assert.ok(b.texts.some(x=>x.includes('13:30')));});
test('Кеш однієї черги не зникає після пропуску в JSON',async()=>{const a=await widgetRun({responses:[today()]});const b=await widgetRun({store:a.store,now:now+20*60000,responses:[{...sample(),fact:{data:{[key]:{'GPV1.1':hours()}}}}]});assert.ok(b.texts.includes('13:30'));assert.ok(b.texts.includes('Збережений графік'));});
test('Мережевий збій зберігає план з попередженням',async()=>{const a=await widgetRun({responses:[today()]});const b=await widgetRun({store:a.store,now:now+20*60000,responses:[Error('offline')]});assert.ok(b.texts.includes('13:30'));assert.ok(b.texts.includes('Збережений графік'));});
test('Застаріле джерело позначено',async()=>{const r=await widgetRun({responses:[sample(hours(),'2026-12-09T04:00:00Z')]});assert.ok(r.texts.includes('Застарілі дані'));});
test('Порожній графік не є відсутністю вимкнень',async()=>{const r=await widgetRun({responses:[{fact:{data:[]}}]});assert.ok(r.texts.includes('Графік недоступний'));assert.ok(!r.texts.includes('За графіком є світло'));});
test('Аварійний режим не малює план',async()=>{const r=await widgetRun({id:'kyiv',responses:[yrow('EmergencyShutdowns')]});assert.ok(r.texts.includes('Аварійні вимкнення'));assert.equal(r.draws.length,0);});
test('Київ: незалежний резерв при збої',async()=>{const r=await widgetRun({id:'kyiv',responses:[Error('offline'),today()]});assert.equal(r.calls,2);assert.ok(r.texts.includes('13:30'));});
test('Старіший JSON не перезаписує новіший',async()=>{const a=await widgetRun({responses:[today()]});const b=await widgetRun({store:a.store,now:now+20*60000,responses:[sample(hours(),'2026-12-11T09:30:00Z')]});assert.ok(b.texts.includes('13:30'));assert.ok(b.texts.includes('Збережений графік'));});
test('Коло: всі 48 секторів мають однаковий зовнішній радіус',async()=>{const r=await widgetRun({settings:{style:'ring'},responses:[today()]});const d=r.draws.find(x=>x.ops.filter(o=>o[0]==='path').length===49);assert.ok(d);const c=d.size.width/2;const radii=d.ops.filter(o=>o[0]==='path').slice(0,48).map(o=>Math.max(...o[1].points.map(p=>Math.hypot(p.x-c,p.y-c))));assert.ok(Math.max(...radii)-Math.min(...radii)<1e-8);});
test('Розумні сповіщення: немає дублікатів, скасування після зміни',async()=>{const features={alerts:{'uzhhorod|5.2':{lead:15,changes:true}}},notices=new Map();const a=await widgetRun({features,notices,responses:[sample({...hours(),15:'no'})]});assert.equal(notices.size,1);const b=await widgetRun({store:a.store,notices});assert.equal(notices.size,1);const c=await widgetRun({store:b.store,notices,now:now+20*60000,responses:[sample(hours(),'2026-12-11T10:30:00Z')]});assert.equal(notices.size,0);assert.ok(c.delivered.some(x=>x.title==='Світло · графік змінено'));});

test('Давня, але чинна публікація сьогодні не блокує план',()=>{const s=snap(off,{updated:now-13*60*60000});assert.equal(A.health(s,day,'5.2',now,null).stale,false);assert.equal(A.reminders(s,p,now,30,null).length,1);});
test('Повністю невідомий графік не видається за прогноз',()=>assert.equal(A.analysis(plan('?'.repeat(1440)),null,100),null));
test('Миколаїв: довідники та інтервали',()=>{const queues=[{id:1,name:'5.2'}],slots=Array.from({length:48},(_,i)=>({id:i,start:String(Math.floor(i/2)).padStart(2,'0')+':'+(i%2?'30':'00')+':00',end:i===47?'00:00:00':String(Math.floor((i+1)/2)).padStart(2,'0')+':'+((i+1)%2?'30':'00')+':00'})),series=slots.map(x=>({outage_queue_id:1,time_series_id:x.id,type:x.id===22?'OFF':'ENABLE'}));const r=A.mykolaiv(queues,slots,[{from:day+'T00:00:00+02:00',series}]);assert.equal(A.analysis(A.select(r,day,'5.2'),null,661).total,30);});
test('Стара адреса GitHub та профілі імпортуються',async()=>{const r=await widgetRun({settings:{group:'5.2',preset:'ocean',minutes:30},features:{repo:'p/svitlo',profiles:[{id:'uzhhorod',group:'5.2',name:'Дім'}]},responses:[today()]});assert.equal(JSON.parse(r.store.get('/docs/Svitlo-UA-v6/settings.json')).preset,'ocean');assert.equal(JSON.parse(r.store.get('/docs/Svitlo-UA-v6/features.json')).repo,'p/svitlo');});
test('Нова версія коду перевіряється не частіше разу на добу',async()=>{const r=await widgetRun({features:{repo:'p/svitlo',autoCheck:true},responses:[today(),{tag_name:'v6.3.2'}]});assert.equal(r.calls,2);assert.ok(r.delivered.some(x=>x.title==='Світло · нова версія'));const b=await widgetRun({store:r.store});assert.equal(b.calls,0);});
test('Зміна графіка на резерв не є зміною того самого джерела',async()=>{const f={alerts:{'kyiv|5.2':{changes:true}}};const a=await widgetRun({id:'kyiv',features:f,responses:[yrow('NoOutages')]});const b=await widgetRun({id:'kyiv',store:a.store,now:now+20*60000,responses:[Error('offline'),today()]});assert.ok(b.texts.includes('13:30'));assert.ok(!b.delivered.some(x=>x.title==='Світло · графік змінено'));});
test('GitHub: інсталяція лише після підтвердження та резервна копія',async()=>{const repo='p/svitlo',tag='v6.3.2',old='// старий код',next="// Світло 6.3.2\nconst VERSION = '6.3.2';\nScript.complete();";const release={tag_name:tag,assets:[{name:'Svitlo.js',browser_download_url:`https://github.com/${repo}/releases/download/${tag}/Svitlo.js`}]};const r=await widgetRun({features:{repo},scriptFile:old,actions:[9,5,1,0,0],responses:[today(),release,{raw:next}]});assert.equal(r.store.get('/docs/Світло.js'),next);assert.equal(r.store.get('/docs/Світло.js.svitlo-backup'),old);});
test('GitHub: відмова від інсталяції не змінює код',async()=>{const repo='p/svitlo',tag='v6.3.2',release={tag_name:tag,assets:[{name:'Svitlo.js',browser_download_url:`https://github.com/${repo}/releases/download/${tag}/Svitlo.js`}]};const r=await widgetRun({features:{repo},scriptFile:'old',actions:[9,5,1,-1],responses:[today(),release]});assert.equal(r.store.get('/docs/Світло.js'),'old');assert.equal(r.calls,2);});
test('GitHub: стороння адреса відхиляється',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},scriptFile:'old',actions:[9,5,1,0],responses:[today(),{tag_name:'v6.3.2',assets:[{name:'Svitlo.js',browser_download_url:'https://example.org/Svitlo.js'}]}]});assert.equal(r.store.get('/docs/Світло.js'),'old');assert.equal(r.calls,2);});
test('Резерв для однієї черги не перезаписує основне джерело іншої',async()=>{const a=await widgetRun({id:'kyiv',responses:[{'5.1':{today:{status:'NoOutages',date:day+'T00:00:00+02:00'},updatedOn:'2026-12-11T10:05:00Z'}},today()]});assert.equal(a.calls,2);assert.ok(a.texts.includes('13:30'));const b=await widgetRun({id:'kyiv',group:'5.1',store:a.store});assert.equal(b.calls,0);assert.ok(b.texts.includes('За графіком є світло'));});
test('Зміна розміру та теми не впливає на мережевий кеш',async()=>{const a=await widgetRun({responses:[today()]});const b=await widgetRun({family:'large',store:a.store,settings:{preset:'mono',style:'ring'}});assert.equal(b.calls,0);assert.match(renderedStatus(b), /13:30/);});
const rivneTable=(cell='10:00 - 14:00')=>`<table><tr><td>Підчерга</td>${Array.from({length:12},(_,i)=>`<td>${Math.floor(i/2)+1}.${i%2+1}</td>`).join('')}</tr><tr><td>11.12.2026</td>${Array.from({length:12},()=>`<td><p>${cell}</p></td>`).join('')}</tr><tr><td>12.12.2026</td>${'<td>Очікується</td>'.repeat(12)}</tr></table><p>Оновлено: 11.12.2026 13:00</p>`;
test('Рівне: офіційна таблиця, точні інтервали',()=>{const x=A.parseRivne(rivneTable());assert.equal(A.analysis(A.select(x,day,'5.2'),null,0).total,240);assert.equal(A.select(x,'2026-12-12','5.2').status,'waiting');});
test('Рівне: порожня клітинка не означає світло',()=>assert.equal(A.select(A.parseRivne(rivneTable('')),day,'5.2').grid,'?'.repeat(1440)));
test('Рівне: неповний рядок інтервалів не є підтвердженим',()=>assert.equal(A.intervalCell('10:00-14:00 невідомо',null).grid,'?'.repeat(1440)));
test('Рівне: 24:00 та кілька інтервалів',()=>assert.equal(A.analysis(A.intervalCell('01:00–02:00\n23:00–00:00',null),null,0).total,120));
test('Рівне: стороння таблиця відхиляється',()=>assert.throws(()=>A.parseRivne('<table><tr><td>11.12.2026</td></tr></table>')));
test('Резервна копія: оформлення та профілі збережені',()=>{const x=A.parseBackup(JSON.stringify(A.backupData(A.settings({preset:'forest'}),A.prefs({profiles:[{...p,name:'Дім'}],looks:{'uzhhorod|5.2':{style:'ring'}},alerts:{'uzhhorod|5.2':{lead:30}},calendars:{'uzhhorod|5.2':'cal1'},autoCheck:true}))));assert.equal(x.settings.preset,'forest');assert.equal(x.features.looks['uzhhorod|5.2'].style,'ring');assert.equal(x.features.profiles.length,1);assert.deepEqual(x.features.alerts,{});assert.deepEqual(x.features.calendars,{});assert.equal(x.features.autoCheck,false);});
test('Імпорт: відхилення чужого формату',()=>assert.throws(()=>A.parseBackup('{"format":"other"}')));
test('Імпорт: невідома черга або оператор відхиляється',()=>assert.throws(()=>A.parseBackup(JSON.stringify({format:'svitlo-settings',schema:1,settings:{id:'bad',group:'5.2'},features:{}}))));
test('Історія: новий інтервал навіть за тієї ж тривалості',()=>{const h=A.historyUpdate([],day,now,'test',off,'0'.repeat(870)+'1'.repeat(30)+'0'.repeat(540));assert.equal(h.length,1);assert.notDeepEqual(h[0].before,h[0].after);});
test('Історія: обмеження до 40 змін',()=>{let h=[];for(let i=0;i<45;i++)h=A.historyUpdate(h,day,now+i,'test',off,'0'.repeat(1440));assert.equal(h.length,40);});
test('Історія: старші за сім днів видаляються',()=>assert.equal(A.historyUpdate([{day:'2026-12-01',at:now}],day,now,'test',off,off).length,0));
test('Календар: точний час Києва',()=>{const x=A.calendarPlan(snap(off),p,now,null)[day][0];assert.equal(x.start,Date.parse('2026-12-11T12:00:00Z'));assert.equal(x.end,Date.parse('2026-12-11T12:30:00Z'));});
test('Календар: невідомі, можливі та застарілі інтервали не синхронізуються',()=>{for(const g of ['?'+off.slice(1),'2'+off.slice(1)])assert.deepEqual(A.calendarPlan(snap(g),p,now,null),{});assert.deepEqual(A.calendarPlan(snap(off),p,now,'offline'),{});});
test('Календар: підтверджена доба без вимкнень дозволяє очищення',()=>assert.deepEqual(A.calendarPlan(snap('0'.repeat(1440)),p,now,null)[day],[]));
test('Відновлення: час кінця вимкнення',()=>assert.equal(A.restorationReminders(snap(off),p,now,null)[0].fire,Date.parse('2026-12-11T12:30:00Z')));
test('Відновлення: опівніч без підтвердження не є відновленням',()=>assert.equal(A.restorationReminders(snap('0'.repeat(1380)+'1'.repeat(60)),p,now,null).length,0));
test('Окрема тема черги: коло замість спільних стовпчиків',async()=>{const r=await widgetRun({settings:{style:'columns'},features:{looks:{'uzhhorod|5.2':{style:'ring'}}},responses:[today()]});assert.ok(r.draws.some(x=>x.ops.filter(o=>o[0]==='path').length===49));});
test('Календар: повторний запуск без дублювання, стороння подія збережена',async()=>{const other={calendar:{identifier:'cal1'},notes:'private',startDate:new Date(now),endDate:new Date(now+3600000)};const events=[other];const a=await widgetRun({features:{calendars:{'uzhhorod|5.2':'cal1'}},events,responses:[sample({...hours(),15:'no'})]});assert.equal(events.length,2);const b=await widgetRun({store:a.store,events});assert.equal(events.length,2);assert.ok(events.includes(other));assert.ok(b.completed);});
test('Календар: скасування плану видаляє тільки свою подію',async()=>{const other={calendar:{identifier:'cal1'},notes:'private',startDate:new Date(now),endDate:new Date(now+3600000)};const events=[other];const a=await widgetRun({features:{calendars:{'uzhhorod|5.2':'cal1'}},events,responses:[sample({...hours(),15:'no'})]});assert.equal(events.length,2);await widgetRun({store:a.store,events,now:now+20*60000,responses:[sample(hours(),'2026-12-11T10:30:00Z')]});assert.deepEqual(events,[other]);});
test('Сповіщення про відновлення: без дублікатів',async()=>{const notices=new Map();const a=await widgetRun({features:{alerts:{'uzhhorod|5.2':{restore:true}}},notices,responses:[today()]});assert.equal(notices.size,1);assert.equal([...notices.values()][0].title,'Світло · планове відновлення');await widgetRun({store:a.store,notices});assert.equal(notices.size,1);});

test('Рівне: 00:00–00:00 не вигадується як повна доба',()=>assert.equal(A.intervalCell('00:00–00:00',null).grid,'?'.repeat(1440)));
test('Рівне: пряме джерело, резерв не викликається при підтвердженому плані',async()=>{const r=await widgetRun({id:'rivne',responses:[{raw:rivneTable().replace('13:00','12:00')}]});assert.equal(r.calls,1);assert.ok(r.texts.includes('14:00'));});
test('Рівне: резерв JSON при помилці офіційної таблиці',async()=>{const r=await widgetRun({id:'rivne',responses:[{raw:'<html>error</html>'},today()]});assert.equal(r.calls,2);assert.ok(r.texts.includes('13:30'));});

const tgPost=(date,stamp,rows,header='')=>`<div class="tgme_widget_message_wrap js-widget_message_wrap"><div class="tgme_widget_message_text js-message_text" dir="auto">${header||`На ${date} за розпорядженням НЕК &quot;Укренерго&quot; внесено зміни до графіка погодинних відключень (ГПВ):`}<br>${rows.join('<br>')}</div><time datetime="${stamp}">12:00</time></div>`;
const tgRows=Array.from({length:12},(_,i)=>`Черга ${Math.floor(i/2)+1}.${i%2+1}: 02-04, 07:30-08, 22-24`);
const tg=tgPost('11.12.2026','2026-12-11T09:00:00Z',tgRows);
test('Кіровоград: години без хвилин і півгодини, 270 хв',()=>{const e=A.select(A.parseKirovohrad(tg),day,'5.2');assert.equal(e.grid.split('1').length-1,270);assert.equal(e.grid.slice(450,480),'1'.repeat(30));});
test('Кіровоград: новіша публікація за дату',()=>{const x=A.parseKirovohrad(tg+tgPost('11.12.2026','2026-12-11T10:00:00Z',['Черга 5.2: 11-13:30']));assert.equal(A.select(x,day,'5.2').grid.split('1').length-1,150);assert.equal(A.select(x,day,'1.1').grid,'?'.repeat(1440));});
test('Кіровоград: явний прочерк і порожній рядок різняться',()=>{const x=A.parseKirovohrad(tgPost('11.12.2026','2026-12-11T10:00:00Z',['Черга 5.2: -','Черга 1.1:']));assert.equal(A.select(x,day,'5.2').grid,'0'.repeat(1440));assert.equal(A.select(x,day,'1.1').grid,'?'.repeat(1440));});
test('Кіровоград: прогноз не є графіком',()=>assert.throws(()=>A.parseKirovohrad(tgPost('11.12.2026','2026-12-11T10:00:00Z',tgRows,'Попередній прогноз графіка погодинних відключень (ГПВ)'))));
test('Кіровоград: неявна або невідома дата відхиляється',()=>assert.throws(()=>A.parseKirovohrad(tgPost('31.02.2026','2026-12-11T10:00:00Z',tgRows))));
test('Кіровоград: повний первинний графік без резерву',async()=>{const r=await widgetRun({id:'kropyvnytskyi',responses:[{raw:tg}]});assert.equal(r.calls,1);assert.ok(r.completed);});
test('Кіровоград: резерв після помилки',async()=>{const r=await widgetRun({id:'kropyvnytskyi',responses:[Error('offline'),{raw:tg}]});assert.equal(r.calls,2);assert.ok(r.completed);});
test('Сховище: захищені файли й невідомі дані не видаляються',()=>{const files=['settings.json','features.json.bak','reset.json','other.js','source-kyiv-0.json'].map(name=>({name,kb:7000,modified:now-8*86400000}));assert.deepEqual(A.evictionPlan(files,now),['source-kyiv-0.json']);});
test('Сховище: видаляються старі тимчасові файли, свіжі не зачіпаються',()=>{const n='source-kyiv-0.json.123-abc.tmp',m='settings.json.456-abc.tmp';assert.deepEqual(A.evictionPlan([{name:n,kb:1,modified:now-86400001},{name:m,kb:1,modified:now}],now),[n]);});
test('Сховище: бюджет видаляє старіший кеш першим',()=>{const a={name:'source-kyiv-0.json',kb:4000,modified:now-1000},b={name:'source-odesa-0.json',kb:2000,modified:now};assert.deepEqual(A.evictionPlan([a,b],now),[a.name]);});
test('Історія: глобальне очищення без нової зміни',async()=>{const root='/docs/Svitlo-UA-v6',n=root+'/history-kyiv-5.2.json';const store=new Map([[root,''],[n,JSON.stringify([{day:'2026-12-03',at:now-8*86400000,before:[],after:[]}])]]);const r=await widgetRun({store,responses:[today()]});assert.ok(!r.store.has(n));assert.ok(r.completed);});
test('Історія: максимум 40 записів за 7 календарних днів',()=>{const a=Array.from({length:45},(_,i)=>({day,at:now+i,before:[],after:[]}));assert.equal(A.trimHistory(a,day).length,40);assert.equal(A.trimHistory([{day:'2026-12-04',at:now,before:[],after:[]}],day).length,0);});
test('Календар: стороння подія не належить Світлу',()=>{assert.equal(A.ownedCalendarEvent({notes:'private',title:'Планове вимкнення · 5.2'}),false);assert.equal(A.ownedCalendarEvent({notes:'svitlo.ua/calendar/uzhhorod|5.2/2026-12-11/10-30',title:'Планове вимкнення · 5.2'}),true);assert.equal(A.ownedCalendarEvent({notes:'svitlo.ua/calendar/uzhhorod|5.2/2026-12-11/10-30',title:'Моя подія'}),false);});
test('Календар: очищення лише старих власних подій',async()=>{const events=[];const old={calendar:{identifier:'cal1'},title:'Планове вимкнення · 5.2',notes:'svitlo.ua/calendar/uzhhorod|5.2/2026-12-01/10-30',startDate:new Date('2026-12-01T10:00:00Z'),endDate:new Date('2026-12-01T10:30:00Z'),async remove(){events.splice(events.indexOf(this),1);}};const other={...old,notes:'private'};events.push(old,other);await widgetRun({features:{calendarCleanup:true,calendars:{'uzhhorod|5.2':'cal1'}},events,responses:[today()]});assert.ok(!events.includes(old));assert.ok(events.includes(other));});
test('Імпорт не активує очищення календаря',()=>{const x=A.parseBackup(JSON.stringify(A.backupData(A.settings(),A.prefs({calendarCleanup:true}))));assert.equal(x.features.calendarCleanup,false);});
// Main menu page 2 index 7 is Additional, then index 7 Storage, index 4 reset.
const resetActions=[9,7,7,4];
test('Скидання: перше скасування не видаляє налаштування',async()=>{const r=await widgetRun({settings:{group:'5.2'},actions:[...resetActions,-1],responses:[today()]});assert.ok(r.store.has('/docs/Svitlo-UA-v6/settings.json'));assert.ok(!r.store.has('/docs/Svitlo-UA-v6/reset.json'));});
test('Скидання: неправильне слово не видаляє дані',async()=>{const r=await widgetRun({settings:{group:'5.2'},actions:[...resetActions,0,0],inputs:['NO'],responses:[today()]});assert.ok(r.store.has('/docs/Svitlo-UA-v6/settings.json'));assert.ok(!r.store.has('/docs/Svitlo-UA-v6/reset.json'));});
test('Скидання: червоне підтвердження, дані видалено, сторонні файли й сповіщення збережено',async()=>{const notices=new Map([['unrelated',{identifier:'unrelated'}],['svitlo.ua.v5.uzhhorod.5.2.out.x',{identifier:'svitlo.ua.v5.uzhhorod.5.2.out.x'}]]),store=new Map([['/docs/Other.js','keep']]);const r=await widgetRun({store,settings:{group:'5.2'},notices,actions:[...resetActions,0,0,0],inputs:['СКИНУТИ'],responses:[today()]});assert.ok(r.store.has('/docs/Svitlo-UA-v6/reset.json'));assert.ok(!r.store.has('/docs/Svitlo-UA-v6/settings.json'));assert.ok(!r.store.has('/docs/Svitlo-UA-v5/settings.json'));assert.equal(r.store.get('/docs/Other.js'),'keep');assert.ok(notices.has('unrelated'));assert.ok(!notices.has('svitlo.ua.v5.uzhhorod.5.2.out.x'));assert.ok(r.alerts.some(a=>a.destructive==='Скинути всі налаштування'));});
test('Скидання: останнє підтвердження можна скасувати',async()=>{const r=await widgetRun({settings:{group:'5.2'},actions:[...resetActions,0,0,-1],inputs:['СКИНУТИ'],responses:[today()]});assert.ok(r.store.has('/docs/Svitlo-UA-v6/settings.json'));assert.ok(!r.store.has('/docs/Svitlo-UA-v6/reset.json'));});
test('Скидання: старі налаштування не відновлюються навіть за наявності старої копії',async()=>{const store=new Map([['/docs/Svitlo-UA-v6',''],['/docs/Svitlo-UA-v6/reset.json',JSON.stringify({at:now})],['/docs/Svitlo-UA-v5/settings.json',JSON.stringify({group:'6.2',preset:'ocean'})],['/docs/Svitlo-UA-v5/features.json',JSON.stringify({repo:'p/old'})]]);const r=await widgetRun({store,responses:[today()]});assert.ok(!r.store.has('/docs/Svitlo-UA-v6/settings.json'));assert.ok(!r.store.has('/docs/Svitlo-UA-v6/features.json'));});
test('Сховище: видалення основного кешу не залишає резерв і маркер спроби',()=>{const files=['source-kyiv-0.json','source-kyiv-0.json.bak','source-kyiv-0-attempt.json'].map((name,i)=>({name,kb:1000,modified:i===0?now-8*86400000:now}));assert.deepEqual(new Set(A.evictionPlan(files,now)),new Set(files.map(x=>x.name)));});
test('Кіровоград: старіший резерв не підміняє новіший неповний графік',async()=>{const newer=tgPost('11.12.2026','2026-12-11T10:00:00Z',['Черга 1.1: 11-13:30']);const r=await widgetRun({id:'kropyvnytskyi',responses:[{raw:newer},{raw:tg}]});assert.equal(r.calls,2);assert.ok(!r.texts.includes('2 год 30 хв'));assert.ok(r.completed);});
test('Сховище: видалення старих знімків навіть без оновлення їх оператора',async()=>{const root='/docs/Svitlo-UA-v6',n=root+'/source-odesa-0.json',old={...A.hourly(today()),fetchedAt:now,days:{'2026-12-01':{'5.2':plan('1'.repeat(1440))}}};const r=await widgetRun({store:new Map([[root,''],[n,JSON.stringify(old)]]),responses:[today()]});assert.ok(!r.store.has(n));});

// Reports are local until the user explicitly chooses to open the public GitHub form.
test('Bug report: відкриття форми без передавання діагностики',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},actions:[9,8,0],responses:[today()]});assert.deepEqual(r.links,['https://github.com/p/svitlo/issues/new?template=bug.md']);});
test('Bug report: копіювання тільки за вибором',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},actions:[9,8,1],responses:[today()]});assert.equal(r.links.length,2);assert.match(r.links[0],/Черга: 5\.2/);assert.equal(r.links[1],'https://github.com/p/svitlo/issues/new?template=bug.md');});
test('Bug report: скасування',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},actions:[9,8,-1],responses:[today()]});assert.deepEqual(r.links,[]);});
test('Bug report: офіційний репозиторій за замовчуванням',async()=>{const r=await widgetRun({actions:[9,8,0],responses:[today()]});assert.deepEqual(r.links,['https://github.com/PuniX3D/svitlo-ukraine/issues/new?template=bug.md']);});

// Real clean-install paths: do not use the fixed widget parameter from other layout fixtures.
const settingsPath='/docs/Svitlo-UA-v6/settings.json';
const legacyPath='/docs/Svitlo-UA-v5/settings.json';
test('Перший запуск: область, оператор, черга, потім меню',async()=>{const r=await widgetRun({parameter:null,actions:[0,0,-1],responses:[yrow('NoOutages')]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.equal(r.alerts[1].title,'Оберіть чергу');assert.equal(JSON.parse(r.store.get(settingsPath)).id,'kyiv');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'5.2');assert.ok(r.alerts.some(a=>a.title==='Світло 6.3.1'));});
test('Перший запуск: скасування області без запису та мережі',async()=>{const r=await widgetRun({parameter:null,actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.equal(r.calls,0);assert.ok(!r.store.has(settingsPath));});
test('Перший запуск: скасування черги не зберігає регіон',async()=>{const r=await widgetRun({parameter:null,actions:[0,-1],responses:[yrow('NoOutages')]});assert.ok(!r.store.has(settingsPath));});
test('Перший запуск офлайн: поле черги порожнє',async()=>{const r=await widgetRun({parameter:null,actions:[0,0,-1],inputs:['3.1'],responses:[Error('offline'),Error('offline')]});assert.equal(r.alerts[1].field.value,'');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'3.1');});
test('Віджет до налаштування: немає графіка і мережевих запитів',async()=>{const r=await widgetRun({parameter:null});assert.ok(r.texts.includes('Оберіть область і чергу'));assert.equal(r.calls,0);assert.ok(!r.store.has(settingsPath));assert.ok(!r.widget.url.includes('svParam'));});
test('Порожній або неповний файл не є завершеним налаштуванням',async()=>{for(const value of [{},{id:'kyiv'},{group:'5.2'},{id:'bad',group:'5.2'}]){const r=await widgetRun({parameter:null,store:new Map([[settingsPath,JSON.stringify(value)]]),actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.equal(r.calls,0);}});
test('Оновлення: справжні налаштування збережено без повторного майстра',async()=>{const old={id:'kyiv',group:'3.1',preset:'ocean'};const r=await widgetRun({parameter:null,store:new Map([[settingsPath,JSON.stringify(old)]]),actions:[-1],responses:[yrow('NoOutages'),today()]});assert.equal(r.alerts[0].title,'Світло 6.3.1');assert.deepEqual(JSON.parse(r.store.get(settingsPath)),old);});
test('Міграція: дійсний старий регіон і черга',async()=>{const r=await widgetRun({parameter:null,store:new Map([[legacyPath,JSON.stringify({id:'uzhhorod',group:'5.2',preset:'forest'})]]),actions:[-1],responses:[today()]});assert.equal(r.alerts[0].title,'Світло 6.3.1');assert.equal(JSON.parse(r.store.get(settingsPath)).preset,'forest');});
test('Після скидання чистий запуск навіть за наявності старої версії',async()=>{const r=await widgetRun({parameter:null,store:new Map([['/docs/Svitlo-UA-v6/reset.json','{}'],[legacyPath,JSON.stringify({id:'uzhhorod',group:'5.2'})]]),actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.ok(!r.store.has(settingsPath));});
test('Неправильний прапорець fixed без параметра не пропускає майстер',async()=>{const r=await widgetRun({parameter:null,query:{svFixed:'1'},actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');});
test('Явний параметр віджета продовжує працювати без основної черги',async()=>{const r=await widgetRun({parameter:'uzhhorod|5.2',responses:[today()]});assert.ok(r.texts.includes('13:30'));assert.ok(!r.store.has(settingsPath));});
test('Перший запуск: Дніпропетровщина, ЦЕК і черга не 5.2',async()=>{const data={'2.1':yrow('NoOutages')['5.2'],'3.2':yrow('NoOutages')['5.2']};const r=await widgetRun({parameter:null,actions:[4,1,1,-1],responses:[data]});assert.equal(r.alerts[1].title,'Оберіть оператора');assert.equal(JSON.parse(r.store.get(settingsPath)).id,'dnipro-cek');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'3.2');});
test('Перший запуск: скасування вибору оператора',async()=>{const r=await widgetRun({parameter:null,actions:[4,-1]});assert.ok(!r.store.has(settingsPath));assert.equal(r.calls,0);});
test('Дійсна резервна копія налаштувань не підміняється стандартною чергою',async()=>{const old={id:'uzhhorod',group:'3.2',preset:'forest'};const r=await widgetRun({parameter:null,store:new Map([[settingsPath,'{}'],[settingsPath+'.bak',JSON.stringify(old)]]),actions:[-1],responses:[today()]});assert.equal(r.alerts[0].title,'Світло 6.3.1');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'3.2');});

for (const family of ['small','medium','large','extraLarge','extraLargePortrait','accessoryCircular','accessoryRectangular','accessoryInline']) test(`До кінця дня: ${family}`,async()=>{const r=await widgetRun({family,now:Date.parse('2026-12-11T13:30:00Z'),responses:[today()]});assert.ok(!r.texts.some(t=>t.includes('24:00')));if(family==='accessoryCircular'){const labels=r.draws.flatMap(d=>d.ops.filter(o=>o[0]==='text').map(o=>o[1]));assert.ok(labels.includes('До кінця')&&labels.includes('дня'));}else assert.match(renderedStatus(r), /до кінця дня/i);});
test('Невідомий залишок дня не показується як гарантоване світло',async()=>{const x=hours();delete x[21];const r=await widgetRun({now:Date.parse('2026-12-11T13:30:00Z'),responses:[sample(x)]});assert.ok(!r.texts.some(t=>/до кінця дня/i.test(t)));});

// A confirmed remainder of today is presented independently of tomorrow's target.
const afterOutage=Date.parse('2026-12-11T13:24:00Z');
const withTomorrow=(h=hours(), th=hours())=>{const x=sample(h);x.fact.data[String(Number(key)+86400)]={'GPV5.2':th};return x;};
for(const family of ['small','medium','large','extraLarge','extraLargePortrait','accessoryCircular','accessoryRectangular','accessoryInline']) test(`До кінця дня, коли відомий завтрашній графік: ${family}`,async()=>{const r=await widgetRun({family,now:afterOutage,responses:[withTomorrow({...hours(),12:'no',13:'no',14:'first'},{...hours(),2:'no'})]});assert.ok(!r.texts.some(t=>t.includes('24:00')));if(family==='accessoryCircular'){const labels=r.draws.flatMap(d=>d.ops.filter(o=>o[0]==='text').map(o=>o[1]));assert.ok(labels.includes('До кінця')&&labels.includes('дня'));}else{assert.match(renderedStatus(r), /до кінця дня/i);if(family!=='accessoryInline')assert.ok(r.texts.some(t=>t.includes('01:00')));}});
test('До кінця дня, вимкнення завтра рівно опівночі',async()=>{const r=await widgetRun({now:afterOutage,responses:[withTomorrow(hours(),{...hours(),1:'no'})]});assert.ok(r.texts.includes('До кінця дня'));assert.ok(r.texts.includes('Вимкнення завтра · 00:00'));});
test('Вимкнення ще сьогодні: справжній час збережено',async()=>{const r=await widgetRun({now:afterOutage,responses:[sample({...hours(),19:'no'})]});assert.ok(r.texts.includes('18:00'));assert.ok(!r.texts.includes('До кінця дня'));});
test('Відновлення після опівночі: не підмінено фразою до кінця дня',async()=>{const r=await widgetRun({now:afterOutage,responses:[withTomorrow(hours('no'),{...hours(),1:'no'})]});assert.ok(r.texts.includes('01:00'));assert.ok(!r.texts.includes('До кінця дня'));});
for(const style of ['ring','none'])test(`До кінця дня: стиль ${style}`,async()=>{const r=await widgetRun({settings:{style},now:afterOutage,responses:[today()]});assert.ok(r.texts.includes('До кінця дня'));});
test('Збережений графік: напис до кінця дня з попередженням',async()=>{const r=await widgetRun({now:afterOutage,responses:[today()]});const b=await widgetRun({store:r.store,now:afterOutage+20*60000,responses:[Error('offline')]});assert.ok(b.texts.includes('До кінця дня'));assert.ok(b.texts.includes('Збережений графік'));});

test('Мале кільце показує чотири години без дублювання опівночі', async () => {
    const r = await widgetRun({family: 'small', settings: {style: 'ring'}, responses: [today()]});
    const ring = r.draws.find(d => d.size.width === 66 && d.size.height === 66);
    const labels = ring.ops.filter(([op]) => op === 'text');
    assert.deepEqual(labels.map(([, value]) => value), ['24 год', '00', '06', '12', '18']);
    const [, midnight, six, noon, eighteen] = labels;
    assert.ok(midnight[2].y < noon[2].y);
    assert.ok(eighteen[2].x < midnight[2].x && midnight[2].x < six[2].x);
});

test('Прямокутний віджет показує шкалу під стовпчиками', async () => {
    const r = await widgetRun({family: 'accessoryRectangular', parameter: null, settings: {}, responses: [today()]});
    const chart = r.draws.find(d => d.size.width === 120);
    const labels = chart.ops.filter(([op]) => op === 'text');
    const bars = chart.ops.filter(([op]) => op === 'rect');
    assert.deepEqual(labels.map(([, value]) => value), ['00', '06', '12', '18', '24']);
    assert.ok(labels.every(([, , box]) => box.x >= 0 && box.x + box.width <= chart.size.width));
    assert.ok(bars.every(([, box]) => box.y + box.height <= labels[0][2].y));
    assert.ok(!r.texts.some(value => /Світло ·|5\.2/.test(value)));
});

test('Прямокутний віджет зберігає явно вибрану чергу', async () => {
    const r = await widgetRun({family: 'accessoryRectangular', parameter: 'uzhhorod|5.2', responses: [today()]});
    assert.ok(r.texts.includes('5.2'));
    assert.ok(!r.texts.includes('Світло · 5.2'));
});

test('Легенда великого віджета ставить текст перед зразком тієї ж висоти', async () => {
    const r = await widgetRun({family: 'large', settings: {preset: 'mono', style: 'columns'}, responses: [today()]});
    const legend = r.widget.children.flatMap(row => row.children ?? [])
        .find(row => row.children?.some(item => item.text === 'Є світло'));
    const items = legend.children.filter(item => item.kind !== 'spacer');
    assert.deepEqual(items.map(item => item.text ?? item.kind), ['Є світло', 'image', 'Вимкнення', 'image']);
    const barHeights = r.draws.find(d => d.size.height === 27).ops
        .filter(([op]) => op === 'rect').map(([, box]) => box.height);
    const samples = [items[1], items[3]].map(item => item.image.draw.ops[0][1].height);
    assert.ok(samples[0] < samples[1]);
    assert.ok(samples.every(height => barHeights.includes(height)));
});

test('YASNO: перемішані інтервали розташовуються за часом, пропуски невідомі', () => {
    const slots = [{start: 60, end: 90, type: 'Definite'}, {start: 0, end: 30, type: 'NotPlanned'}];
    const schedule = A.intervals(slots, {Definite: '1', NotPlanned: '0'});
    assert.equal(schedule.slice(0, 90), '0'.repeat(30) + '?'.repeat(30) + '1'.repeat(30));
    assert.equal(slots[0].start, 60);
});

test('Пошкоджений основний кеш: валідна копія зберігає графік із попередженням', async () => {
    const sourcePath = '/docs/Svitlo-UA-v6/source-uzhhorod-0.json';
    const previous = await widgetRun({responses: [today()]});
    const good = previous.store.get(sourcePath);
    assert.ok(good);
    previous.store.set(sourcePath + '.bak', good);
    previous.store.set(sourcePath, '{"days":{},"groups":"broken"}');
    const recovered = await widgetRun({store: previous.store, now: now + 60_000});
    assert.equal(recovered.calls, 0);
    assert.ok(recovered.texts.includes('13:30'));
    assert.ok(recovered.texts.includes('Збережений графік'));
});

test('Відновлення налаштувань не перезаписує справну резервну копію', async () => {
    const backup = JSON.stringify({id: 'uzhhorod', group: '3.2', preset: 'forest'});
    const store = new Map([[settingsPath, '{'], [settingsPath + '.bak', backup]]);
    const recovered = await widgetRun({parameter: null, store, actions: [-1], responses: [today()]});
    assert.equal(recovered.store.get(settingsPath + '.bak'), backup);
    assert.equal(JSON.parse(recovered.store.get(settingsPath)).group, '3.2');
});

test('Тестове сповіщення доступне з меню без увімкнених нагадувань', async () => {
    const run = await widgetRun({actions: [9, 1, 2], responses: [today()]});
    assert.equal(run.delivered.find(message => message.title === 'Світло · перевірка')?.identifier,
        'svitlo.ua.v5.uzhhorod.5.2.test');
});

test('Календар не видаляє сторонню подію навіть із подібною приміткою', async () => {
    const stray = {
        title: 'Перевірка генератора',
        calendar: {identifier: 'cal1'},
        notes: 'svitlo.ua/calendar/uzhhorod|5.2/2026-12-11/750-780',
        startDate: new Date(now + 60_000), endDate: new Date(now + 120_000)
    };
    const events = [stray];
    await widgetRun({features: {calendars: {'uzhhorod|5.2': 'cal1'}}, events, responses: [sample({...hours(), 15: 'no'})]});
    assert.equal(events.length, 2);
    assert.ok(events.includes(stray));
});

test('Рядок над годинником показує лише статус навіть із заданою чергою', async () => {
    const r = await widgetRun({family: 'accessoryInline', parameter: 'uzhhorod|5.2', now: afterOutage, responses: [today()]});
    assert.deepEqual(r.texts, ['Є світло до кінця дня']);
});

test('Рядок над годинником зберігає повідомлення про недоступний графік', async () => {
    const r = await widgetRun({family: 'accessoryInline', responses: [Error('offline')]});
    assert.deepEqual(r.texts, ['Графік недоступний']);
});

test('Надвеликий формат обмежує ширину стовпчиків і шкали на iPhone', async () => {
    for (const family of ['extraLarge', 'extraLargePortrait']) {
        const r = await widgetRun({family, settings: {style: 'columns'}, screenWidth: 375, screenHeight: 812, responses: [today()]});
        const chart = r.draws.find(draw => draw.size.height === 27);
        assert.equal(chart.size.width, 285);
        const axis = r.widget.children.flatMap(row => row.children ?? [])
            .find(row => row.children?.some(item => item.text === '24'));
        assert.equal(axis.size.width, chart.size.width);
    }
});

test('Надвеликий віджет зберігає повну ширину графіка на iPad', async () => {
    const r = await widgetRun({family: 'extraLarge', settings: {style: 'columns'}, isPad: true, screenWidth: 820, screenHeight: 1180, responses: [today()]});
    assert.equal(r.draws.find(draw => draw.size.height === 27).size.width, 410);
});

test('У великому віджеті проміжок не розриває графік і список вимкнень', async () => {
    const r = await widgetRun({family: 'large', now: afterOutage, responses: [today()]});
    const rows = r.widget.children;
    const list = rows.findIndex(row => row.text === 'Вимкнення сьогодні');
    assert.ok(list > 0);
    assert.equal(rows[list - 1].kind, 'spacer');
    assert.equal(rows[list - 1].n, 8);
    const expandable = rows.flatMap((row, index) => row.kind === 'spacer' && row.n === undefined ? [index] : []);
    assert.deepEqual(expandable, [rows.length - 1]);
});

test('Автоматичний формат показує кільця на малому й звичайному великому віджетах', async () => {
    const small = await widgetRun({family: 'small', responses: [today()]});
    const large = await widgetRun({family: 'large', responses: [today()]});
    const ring = r => r.draws.find(draw => draw.size.width === draw.size.height && draw.ops.some(([op, label]) => op === 'text' && label === '18'));
    assert.equal(ring(small).size.width, 66);
    assert.equal(ring(large).size.width, 189);
    assert.ok(large.widget.children.some(row => row.children?.some(item => item.image?.draw === ring(large))));
    assert.ok(large.texts.includes('Вимкнення сьогодні'));
});

test('Середній віджет в автоматичному режимі має стовпчики', async () => {
    const r = await widgetRun({family: 'medium', responses: [today()]});
    assert.ok(r.draws.some(draw => draw.size.height === 27 && draw.size.width === 290));
    assert.ok(!r.draws.some(draw => draw.ops.some(([op, label]) => op === 'text' && label === '24 год')));
});

test('Збережені стовпчики в налаштуваннях великого віджета не підміняються', async () => {
    const r = await widgetRun({family: 'large', parameter: null, settings: {style: 'columns'}, responses: [today()]});
    assert.equal(A.settings(JSON.parse(r.store.get(settingsPath))).style, 'columns');
    assert.ok(r.draws.some(draw => draw.size.height === 27 && draw.size.width === 290));
});

test('Велике кільце залишає місце для списку, довший список доступний у меню', async () => {
    const r = await widgetRun({family: 'large', screenWidth: 320, screenHeight: 568,
        responses: [sample({...hours(), 1: 'no', 3: 'no', 5: 'no', 7: 'no', 9: 'no'})]});
    const ring = r.draws.find(draw => draw.size.width === draw.size.height && draw.ops.some(([op, label]) => op === 'text' && label === '18'));
    assert.ok(ring.size.width <= 166);
    assert.ok(r.texts.includes('Інші інтервали — у меню'));
    assert.equal(r.texts.filter(label => /^\d\d:\d\d–\d\d:\d\d$/.test(label)).length, 3);
});

test('Перший запуск показує всі регіони з однаковим позначенням покриття', async () => {
    const r = await widgetRun({parameter: null, actions: [9, 10, -1]});
    const options = r.alerts.filter(alert => alert.title === 'Перший запуск · оберіть область')
        .flatMap(alert => alert.actions).filter(label => label !== 'Далі ›' && label !== '‹ Назад');
    const catalog = [...new Set(A.REGIONS.map(operator => operator.region))];
    const supported = new Set(A.REGIONS.filter(operator => operator.sources.length).map(operator => operator.region));
    assert.deepEqual(options, catalog.map(region => region + (supported.has(region) ? '' : ' · без джерела')));
    assert.ok(options.includes('Чернівецька область · без джерела'));
});

test('Збережені Чернівці залишаються в налаштуваннях і показують статус покриття', async () => {
    const saved = JSON.stringify({id: 'chernivtsi', group: '1', style: 'columns'});
    const store = new Map([[settingsPath, saved]]);
    const r = await widgetRun({parameter: null, family: 'accessoryInline', store});
    assert.deepEqual(r.texts, ['Без джерела']);
    assert.equal(r.calls, 0);
    assert.equal(r.store.get(settingsPath), saved);
});

test('Чернівецький параметр віджета залишається розпізнаним без запиту до джерела', async () => {
    const r = await widgetRun({parameter: 'chernivtsi|1', family: 'accessoryCircular'});
    assert.deepEqual(r.texts, ['Світло', 'Без джерела']);
    assert.equal(r.calls, 0);
    assert.equal(A.op('chernivtsi').sources.length, 0);
});

test('Обидва високі формати мігрують старі стовпчики на кільце зі статусом і годинами', async () => {
    const widths = [];
    for (const family of ['large', 'extraLargePortrait']) {
        const saved = JSON.stringify({id: 'uzhhorod', group: '5.2', style: 'bars'});
        const r = await widgetRun({family, parameter: null, now: afterOutage,
            store: new Map([[settingsPath, saved]]), responses: [today()]});
        const ring = r.draws.find(canvas => canvas.size.width === canvas.size.height);
        widths.push(ring.size.width);
        assert.deepEqual(ring.ops.filter(([op]) => op === 'text').map(([, label]) => label),
            ['До кінця', 'дня', '00', '06', '12', '18']);
        assert.ok(!r.draws.some(canvas => canvas.size.height === 27));
        assert.ok(r.texts.includes('Вимкнення сьогодні'));
    }
    assert.ok(widths[1] > widths[0]);
});

test('Чернівці: вибір регіону без джерела відкриває посилання без збереження черги', async () => {
    const regions = [...new Set(A.REGIONS.map(operator => operator.region))];
    const slot = regions.indexOf('Чернівецька область') - 18;
    assert.ok(slot >= 0 && slot < 9);
    const r = await widgetRun({parameter: null, actions: [9, 10, slot, 0]});
    assert.equal(r.alerts.at(-1).title, 'Без джерела');
    assert.deepEqual(r.links, [A.op('chernivtsi').official]);
    assert.equal(r.calls, 0);
    assert.ok(!r.store.has(settingsPath));
});

test('GitHub: оновлення віддає перевагу файлу з номером версії', async () => {
    const repo = 'p/svitlo', tag = 'v6.3.2', name = 'Svitlo-' + tag + '.js';
    const url = `https://github.com/${repo}/releases/download/${tag}/${name}`;
    const code = "// Світло 6.3.2\nconst VERSION = '6.3.2';\nScript.complete();";
    const release = {tag_name: tag, assets: [
        {name: 'Svitlo.js', browser_download_url: url.replace(name, 'Svitlo.js')},
        {name, browser_download_url: url}
    ]};
    const r = await widgetRun({features: {repo}, scriptFile: 'old', actions: [9, 5, 1, 0, 0],
        responses: [today(), release, {raw: code}]});
    assert.equal(r.store.get('/docs/Світло.js'), code);
    assert.equal(r.store.get('/docs/Світло.js.svitlo-backup'), 'old');
    assert.equal(r.requests.at(-1), url);
});
