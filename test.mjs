import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./Svitlo.js',import.meta.url),'utf8');
const buildVersion = /^const VERSION = '([^']+)';$/m.exec(source)[1];
const core=source.split('// END_CORE')[0];
const historicalParser=readFileSync(new URL('./tests/kirovohrad.fixture.js',import.meta.url),'utf8');
const A=new Function(core+historicalParser+'\nreturn {REGIONS,op,clock,plus,instant,grid,segments,analysis,hourly,parseYasno,mykolaiv,intervals,select,health,settings,prefs,param,repo,newer,reminders,entry,emergency,parseRivne,intervalCell,backupData,parseBackup,appearanceOf,calendarPlan,restorationReminders,historyUpdate,parseKirovohrad,storageKind,evictionPlan,trimHistory,ownedCalendarEvent};')();
const day='2026-12-11', key='1796940000', now=Date.parse('2026-12-11T10:11:00Z');
const hours=(v='yes')=>Object.fromEntries(Array.from({length:24},(_,i)=>[i+1,v]));
const sample=(h=hours(),stamp='2026-12-11T10:05:00Z')=>({lastUpdated:stamp,fact:{data:{[key]:{'GPV5.2':h}}}});
const today=()=>sample({...hours(),12:'no',13:'no',14:'first'});
const plan=g=>A.entry(g);
const yrow=(status,slots=[])=>({'5.2':{today:{status,slots,date:day+'T00:00:00+02:00'},updatedOn:'2026-12-11T10:05:00Z'}});
const paintedText = result => result.draws.flatMap(draw => draw.ops.filter(([op]) => op === 'text').map(([, value]) => value));
const renderedStatus = result => [...result.texts, paintedText(result).join(' ')].join(' ');
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
async function widgetRun({timer=false,deny=false,testChannels=false,id='uzhhorod',group='5.2',family='medium',responses=[],store=new Map(),now=Date.parse('2026-12-11T10:11:00Z'),dark=true,settings=null,actions=null,inputs=[],screenWidth=390,screenHeight=844,isPad=false,features=null,notices=new Map(),query={},scriptFile=null,events=[],modified=new Map(),parameter=undefined}={}){
 let widget,completed=false,calls=0;const logs=[],texts=[],draws=[],alerts=[],reads=[],links=[],delivered=[],removed=[],requests=[];if(features)store.set('/docs/Svitlo-UA-v5/features.json',JSON.stringify(features));if(scriptFile!==null)store.set('/docs/Світло.js',scriptFile);if(settings)store.set('/docs/Svitlo-UA-v5/settings.json',JSON.stringify({id:'uzhhorod',group:'5.2',...settings}));
 class FDate extends Date{constructor(...a){super(...(a.length?a:[now]));}static now(){return now;}}
 class Stack{constructor(){this.children=[];}addText(x){texts.push(x);const n={kind:'text',text:x,centerAlignText(){this.alignment='center';}};this.children.push(n);return n;}addSpacer(n){this.children.push({kind:'spacer',n});}addStack(){const n=new Stack();n.kind='stack';this.children.push(n);return n;}addImage(i){const n={kind:'image',image:i};this.children.push(n);return n;}centerAlignContent(){}layoutVertically(){this.vertical=true;}setPadding(){}}
 if(timer) Stack.prototype.addDate=function(date){
    const item={kind:'date',date,applyTimerStyle(){this.timer=true;}};
    this.children.push(item);
    return item;
 };
 class Widget extends Stack{async presentSmall(){widget=this;}async presentMedium(){widget=this;}async presentLarge(){widget=this;}async presentExtraLarge(){widget=this;}async presentExtraLargePortrait(){widget=this;}async presentAccessoryCircular(){widget=this;}async presentAccessoryRectangular(){widget=this;}async presentAccessoryInline(){widget=this;}};
 class Request{constructor(url){this.url=url;}async loadString(){calls++;requests.push(this.url);const next=responses.shift();const r=typeof next==='function'?await next(this):next;now+=r?.elapsed??0;if(r instanceof Error||r===undefined)throw r||Error('network');this.response={statusCode:r?.http??200,headers:r?.headers};return r&&typeof r.raw==='string'?r.raw:JSON.stringify(r);}}
 class Draw{constructor(){this.ops=[];draws.push(this);}setFillColor(c){this.fill=c.hex;this.opacity=c.alpha;}fillRect(r){this.ops.push(['rect',r,this.fill]);}addPath(p){this.path=p;}fillPath(){this.ops.push(['path',this.path,this.fill,this.opacity]);}setTextColor(c){this.ink=c.hex;}setFont(font){this.font=font;}setTextAlignedCenter(){}drawTextInRect(t,r){this.ops.push(['text',t,r,this.font]);}getImage(){return {draw:this};}}
 class Path{addLines(p){this.points=p;}closeSubpath(){}}
 class Alert{constructor(){this.actions=[];alerts.push(this);}addAction(t){this.actions.push(t);}addCancelAction(){}addDestructiveAction(t){this.actions.push(t);this.destructive=t;}addTextField(hint,value){this.field={hint,value};}textFieldValue(){return inputs.shift()||'';}async presentAlert(){return actions?.shift()??-1;}async presentSheet(){return actions?.shift()??-1;}}
 class Notification{static async allPending(){if(deny)throw Error("no notifications");return [...notices.values()];}static async removePending(ids){for(const id of ids){removed.push(id);notices.delete(id);}}setTriggerDate(d){this.nextTriggerDate=d;}async schedule(){if(this.nextTriggerDate)notices.set(this.identifier,this);else delivered.push(this);}}
 class CalendarEvent{static async between(a,b,c){return events.filter(e=>e.calendar.identifier===c[0].identifier&&e.startDate<b&&e.endDate>a);} async save(){events.push(this);} async remove(){events.splice(events.indexOf(this),1);}}
 const runtime={CalendarEvent,Calendar:{forEvents:async()=>deny?Promise.reject(Error("no calendar")):[{identifier:"cal1",title:"Світло",allowsContentModifications:true}]},ShareSheet:{present:async()=>{}},Notification,Safari:{open:u=>links.push(u)},Pasteboard:{copyString:t=>links.push(t)},module:{filename:'/docs/Світло.js'},Date:FDate,FileManager:{iCloud:()=>({fileExists:()=>false}),local:()=>({documentsDirectory:()=>'/docs',joinPath:(a,b)=>a+'/'+b,fileExists:p=>store.has(p)||[...store.keys()].some(k=>k.startsWith(p+"/")),createDirectory:p=>store.set(p,''),readString:p=>{reads.push(p);if(!store.has(p))throw Error('missing');return store.get(p);},writeString:(p,v)=>{store.set(p,v);modified.set(p,now);},copy:(a,b)=>store.set(b,store.get(a)),move:(a,b)=>{store.set(b,store.get(a));modified.set(b,modified.get(a)??now);store.delete(a);modified.delete(a);},remove:p=>{for(const k of [...store.keys()])if(k===p||k.startsWith(p+"/"))store.delete(k);},listContents:p=>[...new Set([...store.keys()].filter(k=>k.startsWith(p+"/")).map(k=>k.slice(p.length+1).split("/")[0]))],isDirectory:p=>store.get(p)===""||[...store.keys()].some(k=>k.startsWith(p+"/")),fileSize:p=>Buffer.byteLength(store.get(p)||"", "utf8")/1000,modificationDate:p=>new FDate(modified.get(p)??now)})},Request,Script:{name:()=> 'Світло',setWidget:w=>widget=w,complete:()=>completed=true},config:{runsInWidget:actions===null,widgetFamily:family},args:{widgetParameter:parameter===undefined?id+'|'+group:parameter,queryParameters:query},Alert,Color:class{constructor(hex,alpha=1){this.hex=hex;this.alpha=alpha;}static white(){return new this('FFFFFF');}},Font:{systemFont:x=>x,semiboldSystemFont:x=>x},ListWidget:Widget,Size:class{constructor(width,height){Object.assign(this,{width,height});}},Rect:class{constructor(x,y,width,height){Object.assign(this,{x,y,width,height});}},Point:class{constructor(x,y){Object.assign(this,{x,y});}},Path,DrawContext:Draw,Device:{isUsingDarkAppearance:()=>dark,screenSize:()=>({width:screenWidth,height:screenHeight}),isPad:()=>isPad,systemVersion:()=>"26.0"},console:{log(...x){logs.push(x.join(' '));}}};
 // Exercise the dormant Telegram adapter with fixtures only.
 const program = testChannels ? source.replace('const adapters = {', 'const adapters = {kirovohrad: async (url,get) => parseKirovohrad(await get(url,true)),').replace('// END_CORE', () => historicalParser + `op('kropyvnytskyi').sources = ['city','district'].map(name => ({kind:'kirovohrad',name,url:'https://example.invalid/'+name}));`) : source;
 await new AsyncFunction(...Object.keys(runtime),program)(...Object.values(runtime));return {widget,texts,calls,completed,store,draws,alerts,reads,notices,delivered,removed,links,logs,events,requests};
}
const cases=[
 ['Каталог: 18 регіонів з адаптерами',()=>assert.equal(new Set(A.REGIONS.filter(x=>x.sources.length).map(x=>x.region)).size,18)],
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
 ['GitHub: порівняння релізів',()=>assert.equal(A.newer('v6.5.0'),true)],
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
test('Нова версія коду перевіряється не частіше разу на добу',async()=>{const r=await widgetRun({features:{repo:'p/svitlo',autoCheck:true},responses:[today(),{tag_name:'v6.5.0'}]});assert.equal(r.calls,2);assert.ok(r.delivered.some(x=>x.title==='Світло · нова версія'));const b=await widgetRun({store:r.store});assert.equal(b.calls,0);});
test('Зміна графіка на резерв не є зміною того самого джерела',async()=>{const f={alerts:{'kyiv|5.2':{changes:true}}};const a=await widgetRun({id:'kyiv',features:f,responses:[yrow('NoOutages')]});const b=await widgetRun({id:'kyiv',store:a.store,now:now+20*60000,responses:[Error('offline'),today()]});assert.ok(b.texts.includes('13:30'));assert.ok(!b.delivered.some(x=>x.title==='Світло · графік змінено'));});
test('GitHub: інсталяція лише після підтвердження та резервна копія',async()=>{const repo='p/svitlo',tag='v6.5.0',old='// старий код',next="// Світло 6.5.0\nconst VERSION = '6.5.0';\nScript.complete();";const release={tag_name:tag,assets:[{name:'Svitlo.js',browser_download_url:`https://github.com/${repo}/releases/download/${tag}/Svitlo.js`}]};const r=await widgetRun({features:{repo},scriptFile:old,actions:[9,5,1,0,0],responses:[today(),release,{raw:next}]});assert.equal(r.store.get('/docs/Світло.js'),next);assert.equal(r.store.get('/docs/Світло.js.svitlo-backup'),old);});
test('GitHub: відмова від інсталяції не змінює код',async()=>{const repo='p/svitlo',tag='v6.5.0',release={tag_name:tag,assets:[{name:'Svitlo.js',browser_download_url:`https://github.com/${repo}/releases/download/${tag}/Svitlo.js`}]};const r=await widgetRun({features:{repo},scriptFile:'old',actions:[9,5,1,-1],responses:[today(),release]});assert.equal(r.store.get('/docs/Світло.js'),'old');assert.equal(r.calls,2);});
test('GitHub: стороння адреса відхиляється',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},scriptFile:'old',actions:[9,5,1,0],responses:[today(),{tag_name:'v6.5.0',assets:[{name:'Svitlo.js',browser_download_url:'https://example.org/Svitlo.js'}]}]});assert.equal(r.store.get('/docs/Світло.js'),'old');assert.equal(r.calls,2);});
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
test('Кіровоград: повний первинний графік без резерву',async()=>{const r=await widgetRun({testChannels:true,id:'kropyvnytskyi',responses:[{raw:tg}]});assert.equal(r.calls,1);assert.ok(r.completed);});
test('Кіровоград: резерв після помилки',async()=>{const r=await widgetRun({testChannels:true,id:'kropyvnytskyi',responses:[Error('offline'),{raw:tg}]});assert.equal(r.calls,2);assert.ok(r.completed);});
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
test('Кіровоград: старіший резерв не підміняє новіший неповний графік',async()=>{const newer=tgPost('11.12.2026','2026-12-11T10:00:00Z',['Черга 1.1: 11-13:30']);const r=await widgetRun({testChannels:true,id:'kropyvnytskyi',responses:[{raw:newer},{raw:tg}]});assert.equal(r.calls,2);assert.ok(!r.texts.includes('2 год 30 хв'));assert.ok(r.completed);});
test('Сховище: видалення старих знімків навіть без оновлення їх оператора',async()=>{const root='/docs/Svitlo-UA-v6',n=root+'/source-odesa-0.json',old={...A.hourly(today()),fetchedAt:now,days:{'2026-12-01':{'5.2':plan('1'.repeat(1440))}}};const r=await widgetRun({store:new Map([[root,''],[n,JSON.stringify(old)]]),responses:[today()]});assert.ok(!r.store.has(n));});

// Reports are local until the user explicitly chooses to open the public GitHub form.
test('Bug report: відкриття форми без передавання діагностики',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},actions:[9,8,0],responses:[today()]});assert.deepEqual(r.links,['https://github.com/p/svitlo/issues/new?template=bug.md']);});
test('Bug report: копіювання тільки за вибором',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},actions:[9,8,1],responses:[today()]});assert.equal(r.links.length,2);assert.match(r.links[0],/Черга: 5\.2/);assert.equal(r.links[1],'https://github.com/p/svitlo/issues/new?template=bug.md');});
test('Bug report: скасування',async()=>{const r=await widgetRun({features:{repo:'p/svitlo'},actions:[9,8,-1],responses:[today()]});assert.deepEqual(r.links,[]);});
test('Bug report: офіційний репозиторій за замовчуванням',async()=>{const r=await widgetRun({actions:[9,8,0],responses:[today()]});assert.deepEqual(r.links,['https://github.com/PuniX3D/svitlo-ukraine/issues/new?template=bug.md']);});

// Real clean-install paths: do not use the fixed widget parameter from other layout fixtures.
const settingsPath='/docs/Svitlo-UA-v6/settings.json';
const legacyPath='/docs/Svitlo-UA-v5/settings.json';
test('Перший запуск: область, оператор, черга, потім меню',async()=>{const r=await widgetRun({parameter:null,actions:[0,0,-1],responses:[yrow('NoOutages')]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.equal(r.alerts[1].title,'Оберіть чергу');assert.equal(JSON.parse(r.store.get(settingsPath)).id,'kyiv');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'5.2');assert.ok(r.alerts.some(a=>a.title===('Світло ' + buildVersion)));});
test('Перший запуск: скасування області без запису та мережі',async()=>{const r=await widgetRun({parameter:null,actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.equal(r.calls,0);assert.ok(!r.store.has(settingsPath));});
test('Перший запуск: скасування черги не зберігає регіон',async()=>{const r=await widgetRun({parameter:null,actions:[0,-1],responses:[yrow('NoOutages')]});assert.ok(!r.store.has(settingsPath));});
test('Перший запуск офлайн: поле черги порожнє',async()=>{const r=await widgetRun({parameter:null,actions:[0,0,-1],inputs:['3.1'],responses:[Error('offline'),Error('offline')]});assert.equal(r.alerts[1].field.value,'');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'3.1');});
test('Віджет до налаштування: немає графіка і мережевих запитів',async()=>{const r=await widgetRun({parameter:null});assert.ok(r.texts.includes('Оберіть область і чергу'));assert.equal(r.calls,0);assert.ok(!r.store.has(settingsPath));assert.ok(!r.widget.url.includes('svParam'));});
test('Порожній або неповний файл не є завершеним налаштуванням',async()=>{for(const value of [{},{id:'kyiv'},{group:'5.2'},{id:'bad',group:'5.2'}]){const r=await widgetRun({parameter:null,store:new Map([[settingsPath,JSON.stringify(value)]]),actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.equal(r.calls,0);}});
test('Оновлення: справжні налаштування збережено без повторного майстра',async()=>{const old={id:'kyiv',group:'3.1',preset:'ocean'};const r=await widgetRun({parameter:null,store:new Map([[settingsPath,JSON.stringify(old)]]),actions:[-1],responses:[yrow('NoOutages'),today()]});assert.equal(r.alerts[0].title,('Світло ' + buildVersion));assert.deepEqual(JSON.parse(r.store.get(settingsPath)),old);});
test('Міграція: дійсний старий регіон і черга',async()=>{const r=await widgetRun({parameter:null,store:new Map([[legacyPath,JSON.stringify({id:'uzhhorod',group:'5.2',preset:'forest'})]]),actions:[-1],responses:[today()]});assert.equal(r.alerts[0].title,('Світло ' + buildVersion));assert.equal(JSON.parse(r.store.get(settingsPath)).preset,'forest');});
test('Після скидання чистий запуск навіть за наявності старої версії',async()=>{const r=await widgetRun({parameter:null,store:new Map([['/docs/Svitlo-UA-v6/reset.json','{}'],[legacyPath,JSON.stringify({id:'uzhhorod',group:'5.2'})]]),actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');assert.ok(!r.store.has(settingsPath));});
test('Неправильний прапорець fixed без параметра не пропускає майстер',async()=>{const r=await widgetRun({parameter:null,query:{svFixed:'1'},actions:[-1]});assert.equal(r.alerts[0].title,'Перший запуск · оберіть область');});
test('Явний параметр віджета продовжує працювати без основної черги',async()=>{const r=await widgetRun({parameter:'uzhhorod|5.2',responses:[today()]});assert.ok(r.texts.includes('13:30'));assert.ok(!r.store.has(settingsPath));});
test('Перший запуск: Дніпропетровщина, ЦЕК і черга не 5.2',async()=>{const data={'2.1':yrow('NoOutages')['5.2'],'3.2':yrow('NoOutages')['5.2']};const r=await widgetRun({parameter:null,actions:[4,1,1,-1],responses:[data]});assert.equal(r.alerts[1].title,'Оберіть оператора');assert.equal(JSON.parse(r.store.get(settingsPath)).id,'dnipro-cek');assert.equal(JSON.parse(r.store.get(settingsPath)).group,'3.2');});
test('Перший запуск: скасування вибору оператора',async()=>{const r=await widgetRun({parameter:null,actions:[4,-1]});assert.ok(!r.store.has(settingsPath));assert.equal(r.calls,0);});
test('Дійсна резервна копія налаштувань не підміняється стандартною чергою',async()=>{const old={id:'uzhhorod',group:'3.2',preset:'forest'};const r=await widgetRun({parameter:null,store:new Map([[settingsPath,'{}'],[settingsPath+'.bak',JSON.stringify(old)]]),actions:[-1],responses:[today()]});assert.equal(r.alerts[0].title,('Світло ' + buildVersion));assert.equal(JSON.parse(r.store.get(settingsPath)).group,'3.2');});

for (const family of ['small','medium','large','extraLarge','extraLargePortrait','accessoryCircular','accessoryRectangular','accessoryInline']) test(`До кінця дня: ${family}`,async()=>{const r=await widgetRun({family,now:Date.parse('2026-12-11T13:30:00Z'),responses:[today()]});assert.ok(!r.texts.some(t=>t.includes('24:00')));if(family==='accessoryCircular'){const labels=r.draws.flatMap(d=>d.ops.filter(o=>o[0]==='text').map(o=>o[1]));assert.ok(labels.includes('До кінця')&&labels.includes('дня'));}else assert.match(renderedStatus(r), /до кінця дня/i);});
test('Невідомий залишок дня не показується як гарантоване світло',async()=>{const x=hours();delete x[21];const r=await widgetRun({now:Date.parse('2026-12-11T13:30:00Z'),responses:[sample(x)]});assert.ok(!r.texts.some(t=>/до кінця дня/i.test(t)));});

// A confirmed remainder of today is presented independently of tomorrow's target.
const afterOutage=Date.parse('2026-12-11T13:24:00Z');
const withTomorrow=(h=hours(), th=hours())=>{const x=sample(h);x.fact.data[String(Number(key)+86400)]={'GPV5.2':th};return x;};
for(const family of ['small','medium','large','extraLarge','extraLargePortrait','accessoryCircular','accessoryRectangular','accessoryInline']) test(`До кінця дня, коли відомий завтрашній графік: ${family}`,async()=>{const r=await widgetRun({family,now:afterOutage,responses:[withTomorrow({...hours(),12:'no',13:'no',14:'first'},{...hours(),2:'no'})]});assert.ok(!r.texts.some(t=>t.includes('24:00')));if(family==='accessoryCircular') assert.match(renderedStatus(r),/01:00 Вимк. зав./);
else if(family==='accessoryRectangular') assert.ok(r.texts.includes('Вимк. зав. 01:00–02:00'));
else {
    assert.match(renderedStatus(r),/до кінця дня/i);
    if(family!=='accessoryInline') assert.match(renderedStatus(r),/01:00–02:00/);
}
});
test('До кінця дня, вимкнення завтра рівно опівночі',async()=>{const r=await widgetRun({now:afterOutage,responses:[withTomorrow(hours(),{...hours(),1:'no'})]});assert.match(renderedStatus(r),/до кінця дня/i);assert.ok(r.texts.includes('Вимкнення завтра · 12.12'));assert.ok(r.texts.includes('00:00–01:00'));});
test('Вимкнення ще сьогодні: справжній час збережено',async()=>{const r=await widgetRun({now:afterOutage,responses:[sample({...hours(),19:'no'})]});assert.ok(r.texts.includes('18:00–19:00'));assert.ok(!r.texts.includes('До кінця дня'));});
test('Відновлення після опівночі: не підмінено фразою до кінця дня',async()=>{const r=await widgetRun({now:afterOutage,responses:[withTomorrow(hours('no'),{...hours(),1:'no'})]});assert.ok(r.texts.includes('01:00'));assert.ok(!r.texts.includes('До кінця дня'));});
for(const style of ['ring','none'])test(`До кінця дня: стиль ${style}`,async()=>{const r=await widgetRun({settings:{style},now:afterOutage,responses:[today()]});assert.ok(r.texts.includes('До кінця дня'));});
test('Збережений графік: напис до кінця дня з попередженням',async()=>{const r=await widgetRun({now:afterOutage,responses:[today()]});const b=await widgetRun({store:r.store,now:afterOutage+20*60000,responses:[Error('offline')]});assert.ok(b.texts.includes('До кінця дня'));assert.ok(b.texts.includes('Збережений графік'));});

test('Мале кільце показує чотири години без дублювання опівночі', async () => {
    const r = await widgetRun({family: 'small', settings: {style: 'ring'}, responses: [today()]});
    const ring = r.draws.find(d => d.size.width === 66 && d.size.height === 66);
    const dial = allNodes(r.widget).find(n=>n.backgroundImage?.draw===ring);
    const [top,mid,bottom]=dial.children;
    assert.deepEqual(allNodes(top).filter(n=>n.text).map(n=>n.text),['00']);
    assert.deepEqual(allNodes(mid).filter(n=>n.text).map(n=>n.text),['18','06']);
    assert.deepEqual(allNodes(bottom).filter(n=>n.text).map(n=>n.text),['12']);
    assert.ok(!renderedStatus(r).includes('24 год'));
    assert.equal(top.size.height+mid.size.height+bottom.size.height,66);
});

test('Прямокутний віджет показує шкалу під стовпчиками', async () => {
    const r = await widgetRun({family: 'accessoryRectangular', parameter: null, settings: {}, responses: [today()]});
    const chart = r.draws.find(d => d.size.width === 142);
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

test('Велике кільце розташоване між рівними гнучкими відступами', async () => {
    const r = await widgetRun({family: 'large', now: afterOutage, responses: [today()]});
    const rows = r.widget.children;
    const list = rows.findIndex(row => allNodes(row).some(n=>n.text==='Вимкнення сьогодні'));
    assert.ok(list > 0);
    assert.equal(rows[list - 1].kind, 'spacer');
    assert.equal(rows[list - 1].n, undefined);
    const expandable = rows.flatMap((row, index) => row.kind === 'spacer' && row.n === undefined ? [index] : []);
    const dial = rows.findIndex(row => row.children?.some(item => item.backgroundImage?.draw?.size.width > 50));
    assert.deepEqual(expandable, [0, dial - 1, dial + 1, rows.length - 1]);
});

test('Автоматичний формат показує кільця на малому й звичайному великому віджетах', async () => {
    const small = await widgetRun({family: 'small', responses: [today()]});
    const large = await widgetRun({family: 'large', responses: [today()]});
    const ring = r => r.draws.find(draw => draw.size.width === draw.size.height && draw.size.width>40);
    assert.equal(ring(small).size.width, 66);
    assert.equal(ring(large).size.width, 162);
    assert.ok(large.widget.children.some(row => row.children?.some(item => item.backgroundImage?.draw === ring(large))));
    assert.ok(large.texts.includes('Вимкнення сьогодні'));
});

test('Середній віджет в автоматичному режимі має стовпчики', async () => {
    const r = await widgetRun({family: 'medium', responses: [today()]});
    assert.ok(r.draws.some(draw => draw.size.height === 27 && draw.size.width === 264));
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
    const ring = r.draws.find(draw => draw.size.width === draw.size.height && draw.size.width>40);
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
        const dial = allNodes(r.widget).find(n=>n.backgroundImage?.draw===ring);
        assert.deepEqual(allNodes(dial).filter(n=>n.text).map(n=>n.text),
            ['00','18','2 год 30 хв','вимкнень','06','12']);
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
    const repo = 'p/svitlo', tag = 'v6.5.0', name = 'Svitlo-' + tag + '.js';
    const url = `https://github.com/${repo}/releases/download/${tag}/${name}`;
    const code = "// Світло 6.5.0\nconst VERSION = '6.5.0';\nScript.complete();";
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

for (const family of ['accessoryInline', 'accessoryCircular', 'accessoryRectangular', 'large']) {
    test('Оновлення біля межі 13:30 · ' + family, async () => {
        const r = await widgetRun({family, now: Date.parse('2026-12-11T11:24:05Z'), responses: [today()]});
        assert.equal(r.widget.refreshAfterDate.toISOString(), '2026-12-11T11:30:00.000Z');
    });
}

test('Можливе вимкнення має статус і час оновлення', async () => {
    const r = await widgetRun({family: 'accessoryInline', now: Date.parse('2026-12-11T10:24:00Z'),
        responses: [sample({...hours(), 13: 'mfirst'})]});
    assert.deepEqual(r.texts, ['Можливе вимкнення']);
    assert.equal(r.widget.refreshAfterDate.toISOString(), '2026-12-11T10:30:00.000Z');
});

test('Без часу відновлення немає порожнього «За графіком —»', async () => {
    const r = await widgetRun({family: 'accessoryInline', responses: [sample(hours('no'))]});
    assert.deepEqual(r.texts, ['Планове вимкнення']);
});

test('Завтрашній графік із кешу позначено окремо', async () => {
    const first = await widgetRun({responses: [withTomorrow(hours(), {...hours(), 2:'no'})]});
    const r = await widgetRun({family:'extraLargePortrait', now: now + 20*60000, store:first.store, responses:[sample()]});
    assert.ok(r.texts.includes('Завтра: збережений графік'));
    assert.ok(!r.texts.some(t => t.includes('01:00')));
});

test('Завтра можливі вимкнення не виглядають як нуль годин', async () => {
    const r = await widgetRun({family:'extraLargePortrait', responses:[withTomorrow(hours(), {...hours(), 2:'maybe'})]});
    assert.ok(r.texts.includes('Завтра: можливі вимкнення · 1 год'));
});

test('Актуальне очікування YASNO не підміняється резервом', async () => {
    const r = await widgetRun({id:'kyiv', responses:[yrow('WaitingForSchedule')]});
    assert.equal(r.calls, 1);
    assert.ok(r.texts.includes('Очікуємо графік'));
});

test('Пропущена черга зі старим очікуванням не блокує резерв', async () => {
    const first = await widgetRun({id:'kyiv', responses:[yrow('WaitingForSchedule')]});
    const r = await widgetRun({id:'kyiv', now:now+20*60000, store:first.store, responses:[{}, today()]});
    assert.equal(r.calls, 2);
    assert.ok(r.texts.includes('13:30'));
});

test('Дані вчорашньої публікації у звіті не вважаються свіжими після 36 годин', async () => {
    const {classify} = await import('./check-sources.mjs');
    assert.equal(classify(snap(off,{updated:now-37*3600000}),day,now).status, 'stale');
    assert.equal(classify(snap(off),day,now).status, 'plan');
    assert.equal(classify(snap(off,{warning:'Введено аварійні вимкнення'}),day,now).status, 'emergency');
    assert.equal(classify(snap('?'.repeat(1440)),day,now).status, 'no confirmed plan');
});

test('Збій резерву є попередженням лише за наявності придатної відповіді', async () => {
    const {unavailableOperators} = await import('./check-sources.mjs');
    const rows = ['plan','emergency','stale','no confirmed plan'].flatMap(status =>
        [{operator:status,status:'error'}, {operator:status,status}]);
    assert.deepEqual(unavailableOperators(rows), ['stale','no confirmed plan']);
    assert.deepEqual(unavailableOperators([{operator:'mk',status:'no confirmed plan'}]), []);
    assert.throws(() => unavailableOperators([]));
});

test('Застарілий резерв не замінює свіжий частковий графік', async () => {
    const partial = today();
    delete partial.fact.data[key]['GPV5.2'][22];
    const r = await widgetRun({id: 'ivano-frankivsk',
        responses: [partial, sample(hours(),'2026-12-09T04:00:00Z')]});
    assert.ok(r.texts.includes('13:30'));
    assert.ok(r.texts.includes('Є невідомі години'));
});

test('Кандидат оновлюється до стабільного випуску того самого номера', () => {
    const rc = core.replace("const VERSION = '6.4.0';", "const VERSION = '6.4.0-rc.1';");
    const newer = new Function(rc + '\nreturn newer;')();
    assert.equal(newer('v6.4.0'), true);
    assert.equal(newer('v6.3.1'), false);
    assert.equal(newer('v6.4.0-rc.2'), false);
    assert.equal(A.newer('v6.4.0'), buildVersion.includes('-rc.'));
});

test('Застарілий план на завтра не використовується в підсумку', async () => {
    const r = await widgetRun({family:'extraLargePortrait', responses:[
        {...withTomorrow(),lastUpdated:'2026-12-09T04:00:00Z'}]});
    assert.ok(r.texts.includes('Завтра: застарілі дані'));
});

test('Межа звичайного оновлення зберігається до пізнішої зміни графіка', async () => {
    const r = await widgetRun({family:'accessoryInline', responses:[today()]});
    assert.equal(r.widget.refreshAfterDate.toISOString(),'2026-12-11T10:20:00.000Z');
});

test('Кіровоград: тимчасова відмова в доступі відрізняється від регіону без джерела', async () => {
    const r = await widgetRun({testChannels:true,id:'kropyvnytskyi', family:'accessoryInline',
        responses:[Error('HTTP 403'), Error('HTTP 403')]});
    assert.equal(r.calls, 2);
    assert.deepEqual(r.texts, ['Доступ до джерела обмежено']);
});

test('Вимкнення календаря з автоочищенням зберігає вчорашні події', async () => {
    const events = [];
    const old = {calendar:{identifier:'cal1'},title:'Планове вимкнення · 5.2',
        notes:'svitlo.ua/calendar/uzhhorod|5.2/2026-12-10/600-630',
        startDate:new Date('2026-12-10T08:00:00Z'),endDate:new Date('2026-12-10T08:30:00Z'),
        async remove(){events.splice(events.indexOf(this),1);}};
    events.push(old);
    const r = await widgetRun({events,actions:[9,7,2,2,0],responses:[sample({...hours(),15:'no'})],
        features:{calendarCleanup:true,calendars:{'uzhhorod|5.2':'cal1'}}});
    assert.equal(r.alerts.at(-1).message,'Синхронізацію вимкнено.');
    assert.deepEqual(events,[old]);
});

test('Сповіщення підчерги 1.1 зберігаються після зміни черги 1', async () => {
    const id = 'svitlo.ua.v5.uzhhorod.1.1.out.2026-12-11.900.930.30';
    const notices = new Map([[id,{identifier:id}]]);
    const r = await widgetRun({group:'1',notices,actions:[9,1,1],responses:[sample()]});
    assert.equal(r.alerts.at(-1).title,'Сповіщення');
    assert.ok(notices.has(id));
});

test('Імпорт оформлення не може змінити джерело оновлень', async () => {
    const payload = A.backupData(A.settings(p),A.prefs());
    payload.features.repo = 'other/project';
    const r = await widgetRun({actions:[9,7,5,0,0],inputs:[JSON.stringify(payload)],
        features:{repo:'trusted/project'}, responses:[today()]});
    assert.equal(r.alerts.at(-1).message,'Налаштування відновлено.');
    assert.equal(JSON.parse(r.store.get('/docs/Svitlo-UA-v6/features.json')).repo,'trusted/project');
});

test('Дев’ятий профіль не видаляє восьмий без згоди', async () => {
    const profiles = Array.from({length:8},(_,i)=>({id:'kyiv',group:String(i+1),name:'Дім '+i}));
    const r = await widgetRun({features:{profiles}, actions:[9,0,8,0], inputs:['Робота'], responses:[today()]});
    assert.deepEqual(JSON.parse(r.store.get('/docs/Svitlo-UA-v6/features.json')).profiles,profiles);
});

test('Порівняння черг не показує 0 хв для повністю невідомого дня', async () => {
    const r = await widgetRun({actions:[3],responses:[sample({})]});
    assert.equal(r.alerts.at(-1).message,'5.2 · немає даних');
});

test('Можливий інтервал не видається за точний нуль у порівнянні', async () => {
    const r = await widgetRun({actions:[3],responses:[sample({...hours(),15:'maybe'})]});
    assert.match(r.alerts.at(-1).message,/можливі.*1 год/);
});

test('Кеш: пошкоджена таблиця черг не перериває запуск віджета', async () => {
    const broken = JSON.stringify({days:{[day]:null,'2024-01-01':{}},groups:['5.2'],fetchedAt:now});
    const store = new Map([['/docs/Svitlo-UA-v6/source-uzhhorod-0.json',broken]]);
    const r = await widgetRun({store,responses:[today()]});
    assert.ok(r.texts.includes('13:30'));
});

test('Старий план не створює нагадування про початок вимкнення опівночі', () => {
    const tomorrow = A.plus(day,1);
    const days = {[day]:{'5.2':{...plan('0'.repeat(1440)),cached:true}},
        [tomorrow]:{'5.2':plan('1'.repeat(60)+'0'.repeat(1380))}};
    assert.deepEqual(A.reminders(snap('',{days}),p,now,30,null),[]);
});

test('Завтрашній план із кешу не створює нагадування про відновлення', () => {
    const tomorrow = A.plus(day,1);
    const days = {[day]:{'5.2':plan('0'.repeat(1440))},[tomorrow]:{'5.2':plan('1'.repeat(60)+'0'.repeat(1380))}};
    assert.equal(A.restorationReminders(snap('',{days}),p,now,null).length,1);
    days[tomorrow]['5.2'].cached = true;
    assert.equal(A.restorationReminders(snap('',{days}),p,now,null).length,0);
});

test('Кіровоградщина залишається у профілі без запитів до заблокованих каналів', async () => {
    const saved = JSON.stringify({id:'kropyvnytskyi',group:'5.2'});
    const store = new Map([[settingsPath,saved]]);
    const r = await widgetRun({store,parameter:null,family:'accessoryInline'});
    assert.deepEqual(r.texts,['Без джерела']);
    assert.equal(r.calls,0);
    assert.equal(store.get(settingsPath),saved);
});

test('Частковий графік у звіті відрізняється від порожньої відповіді', async () => {
    const {classify} = await import('./check-sources.mjs');
    const partial = classify(snap('?'.repeat(1410)+'1'.repeat(30)),day,now);
    assert.equal(partial.status,'partial');
    assert.equal(partial.partialGroups,1);
    assert.equal(partial.completeGroups,0);
    assert.equal(classify(snap('?'.repeat(1440)),day,now).partialGroups,0);
});

test('Підтверджене відновлення рівно о 00:00', async () => {
    const r = await widgetRun({features:{alerts:{'uzhhorod|5.2':{restore:true}}},
        responses:[withTomorrow({...hours(),24:'no'},hours())]});
    const scheduled = [...r.notices.values()];
    assert.equal(scheduled.length,1);
    assert.equal(scheduled[0].nextTriggerDate.toISOString(),'2026-12-11T22:00:00.000Z');
    assert.match(scheduled[0].body,/00:00/);
});

test('Безперервне вимкнення опівночі дає одне відновлення вранці', () => {
    const days = {[day]:{'5.2':plan('1'.repeat(1440))},
        [A.plus(day,1)]:{'5.2':plan('1'.repeat(180)+'0'.repeat(1260))}};
    const events = A.restorationReminders(snap('',{days}),p,now,null);
    assert.deepEqual(events.map(x=>x.fire),[Date.parse('2026-12-12T01:00:00Z')]);
});

test('Пошкоджений рядок кешу відновлюється з резерву до мережевого запиту',async()=>{
    const run=await widgetRun({responses:[today()]});
    const file='/docs/Svitlo-UA-v6/source-uzhhorod-0.json';
    const original=run.store.get(file);
    const broken=JSON.parse(original);
    broken.days[day]['5.2'].grid='001';
    run.store.set(file+'.bak',original);
    run.store.set(file,JSON.stringify(broken));
    const r=await widgetRun({store:run.store});
    assert.equal(r.calls,0);
    assert.ok(r.texts.includes('13:30'));
    assert.ok(r.texts.includes('Збережений графік'));
});

test('Без джерела в діагностиці немає сторонніх операторів',async()=>{
    const r=await widgetRun({id:'chernivtsi',actions:[9,3,-1]});
    assert.deepEqual(r.alerts.at(-1).actions,['Копіювати діагностику']);
    assert.equal(r.calls,0);
});

test('Для неповного дня відомий стан зараз залишається на екрані блокування', async()=>{
    const h={...hours(),13:'no'};
    delete h[14];
    const r=await widgetRun({family:'accessoryInline',responses:[sample(h)]});
    assert.deepEqual(r.texts,['Планове вимкнення']);
});

test('Біля невідомого інтервалу немає прогнозу про наявність світла', async()=>{
    const h=hours();
    delete h[13];
    const r=await widgetRun({family:'accessoryInline',responses:[sample(h)]});
    assert.deepEqual(r.texts,['Немає певних даних']);
});

test('Неповний день без підтверджених вимкнень не показує ≥ 0 хв',async()=>{
    const h=hours();
    delete h[14];
    const r=await widgetRun({responses:[sample(h)]});
    assert.ok(!r.texts.includes('≥ 0 хв'));
    assert.ok(r.texts.includes('Невідомо'));
});

test('За відсутності зміни стану календар не видаляє поточне вимкнення під час відключення синхронізації',async()=>{
    const events=[];
    await widgetRun({events,actions:[9,7,2,2,0],responses:[today()],
        features:{calendars:{'uzhhorod|5.2':'cal1'}}});
    assert.equal(events.length,1);
});

test('Перехід на літній час скорочує зворотний відлік на одну годину',async()=>{
    const stamp = Date.parse('2026-03-28T22:00:00Z');
    const data = {lastUpdated:'2026-03-29T00:00:00Z',fact:{data:{[stamp/1000]:{'GPV5.2':{...hours(),6:'no'}}}}};
    const r = await widgetRun({now:Date.parse('2026-03-29T00:00:00Z'),responses:[data]});
    assert.ok(r.texts.includes('До вимкнення · 2 год'));
});

for (const path of ['/docs/Світло.js','/docs/Світло.js.svitlo-backup']) {
    test('Неповний запис залишає працездатним поточний скрипт · ' + path, async () => {
        const repo = 'p/svitlo', tag = 'v6.5.0', old = '// попередній код';
        const code = "// Світло 6.5.0\nconst VERSION = '6.5.0';\nScript.complete();";
        const release = {tag_name:tag,assets:[{name:'Svitlo.js',
            browser_download_url:'https://github.com/p/svitlo/releases/download/v6.5.0/Svitlo.js'}]};
        let writes = 0;
        class ShortWrite extends Map {
            set(k,v) {
                if (k === path && ++writes === (path.endsWith('.js') ? 2 : 1)) v = v.slice(0,4);
                return super.set(k,v);
            }
        }
        const r = await widgetRun({store:new ShortWrite(), features:{repo},scriptFile:old,
            actions:[9,5,1,0,0],responses:[today(),release,{raw:code}]});
        assert.equal(r.calls,3);
        assert.equal(r.store.get('/docs/Світло.js'),old);
        assert.ok(r.logs.length);
    });
}

test('Під час експорту власний репозиторій залишається на пристрої', () => {
    assert.equal(A.backupData(A.settings(p),{repo:'private/project'}).features.repo,'');
});

test('Київ: діагностика містить лише власні джерела оператора', async () => {
    const r = await widgetRun({id:'kyiv',actions:[9,3,-1],responses:[yrow('NoOutages')]});
    assert.deepEqual(r.alerts.at(-1).actions,['Поточне джерело · YASNO','outage-data-ua','Копіювати діагностику']);
});

test('Восени відлік до 05:00 включає повторену годину', async () => {
    const stamp = Date.parse('2026-10-24T21:00:00Z');
    const data = {lastUpdated:'2026-10-24T23:00:00Z',fact:{data:{[stamp/1000]:{'GPV5.2':{...hours(),6:'no'}}}}};
    const r = await widgetRun({now:Date.parse('2026-10-24T23:00:00Z'),responses:[data]});
    assert.ok(r.texts.includes('До вимкнення · 4 год'));
});

const cacheFile='/docs/Svitlo-UA-v6/source-uzhhorod-0.json';
const markerFile=cacheFile.replace('.json','-attempt.json');
for (const [failure,expected] of [[{http:503},2],[{http:429},1],[{http:403},1],
    [{http:503,headers:{'Retry-After':'30'}},1],[Error('timeout'),2],[{raw:'<html>'},1]]) {
    test('Повторний запит · '+String(failure.http||failure)+' · '+expected,async()=>{
        const r=await widgetRun({responses:[failure,today()]});
        assert.equal(r.calls,expected);
        assert.equal(r.texts.includes('13:30'),expected===2);
    });
}

test('Загальний бюджет запитів не поновлюється при зміні джерела',async()=>{
    const r=await widgetRun({id:'kyiv',responses:[{http:503,elapsed:11900},today()]});
    assert.equal(r.calls,1);
    assert.ok(r.texts.includes('Графік недоступний'));
});

test('Тимчасовий збій дає лише одну повторну спробу',async()=>{
    const r=await widgetRun({responses:[{http:502},{http:504},today()]});
    assert.equal(r.calls,2);
    assert.ok(!r.texts.includes('13:30'));
});

test('Зависла спроба з кешем не блокує нові запити до кінця вікна',async()=>{
    const {store}=await widgetRun({responses:[today()]});
    store.set(markerFile,JSON.stringify({day,at:now,pending:true,issue:'pending'}));
    const r=await widgetRun({now:now+20000,store,responses:[sample()]});
    assert.equal(r.calls,1);
    assert.ok(r.texts.includes('До кінця дня'));
});

test('Вісім запусків одночасно · пізня відповідь не затирає результат нового запиту',async()=>{
    const store=new Map(), waits=[];
    const runs=Array.from({length:8},()=>widgetRun({store,responses:[()=>new Promise(resolve=>waits.push(resolve))]}));
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(waits.length,8);
    waits.pop()(today());
    await runs[7];
    for(const resolve of waits) resolve(sample());
    const results=await Promise.all(runs);
    assert.ok(results.every(r=>r.texts.includes('13:30')));
    assert.ok(!JSON.parse(store.get(markerFile)).issue);
    assert.equal(JSON.parse(store.get(cacheFile)).days[day]['5.2'].grid[731],'1');
});

test('Обидві копії кешу пошкоджені · отримуємо перевірений свіжий графік',async()=>{
    const {store}=await widgetRun({responses:[today()]});
    store.set(cacheFile,'{');
    store.set(cacheFile+'.bak','null');
    const r=await widgetRun({store,responses:[today()]});
    assert.equal(r.calls,1);
    assert.ok(r.texts.includes('13:30'));
});

test('Неповний запис тимчасового файла не пошкоджує основний графік',async()=>{
    class FullDisk extends Map {
        set(k,v){return super.set(k,this.full && k.startsWith(cacheFile+'.') && k.endsWith('.tmp')?'{' : v);}
    }
    const store=new FullDisk();
    await widgetRun({store,responses:[today()]});
    const before=store.get(cacheFile);
    store.full=true;
    const r=await widgetRun({store,now:now+1200000,responses:[sample()]});
    assert.equal(store.get(cacheFile),before);
    assert.ok(r.texts.includes('Збережений графік'));
    assert.ok(![...store.keys()].some(k=>k.endsWith('.tmp')));
});

test('Порожня сітка не витісняє останній справний план без попередження',async()=>{
    const {store}=await widgetRun({responses:[today()]});
    const r=await widgetRun({store,now:now+1200000,responses:[sample({})]});
    assert.ok(r.texts.includes('13:30'));
    assert.ok(r.texts.includes('Збережений графік'));
});

test('Офлайн через три доби немає прогнозу з минулої дати',async()=>{
    const {store}=await widgetRun({responses:[today()]});
    const r=await widgetRun({store,now:now+3*86400000,responses:[Error('offline')]});
    assert.ok(r.texts.includes('Графік недоступний'));
    assert.ok(!r.texts.includes('13:30'));
});

test('Перехід року під час відповіді · відображається тільки нова дата',async()=>{
    const before=Date.parse('2026-12-31T21:59:59Z');
    const stamp=Date.parse('2026-12-30T22:00:00Z')/1000;
    const data={elapsed:2000,fact:{data:{[stamp]:{'GPV5.2':hours('no')},[stamp+86400]:{'GPV5.2':hours()}}}};
    const r=await widgetRun({now:before,responses:[data]});
    assert.ok(r.texts.includes('До кінця дня'));
    assert.ok(r.texts.some(t=>t.includes('01.01')));
});

test('Відмова у календарі та сповіщеннях не приховує віджет',async()=>{
    const r=await widgetRun({deny:true,features:{alerts:{'uzhhorod|5.2':{lead:15}},calendars:{'uzhhorod|5.2':'cal1'}},responses:[today()]});
    assert.ok(r.texts.includes('13:30'));
    assert.ok(r.logs.some(x=>x.includes('no calendar')));
    assert.ok(r.logs.some(x=>x.includes('no notifications')));
});

test('Вісім профілів одного оператора використовують спільну відповідь',async()=>{
    const profiles=Array.from({length:8},(_,i)=>({id:'uzhhorod',group:String(i+1),name:'P'+i}));
    const data=today();
    for(const profile of profiles)data.fact.data[key]['GPV'+profile.group]=hours();
    const r=await widgetRun({features:{profiles},responses:[data],actions:[9,0,9,0]});
    assert.equal(r.calls,1);
    assert.equal(r.alerts.at(-1).message,'Перевірку завершено.');
    assert.equal(r.reads.filter(path=>path===cacheFile).length,1);
});

import {createHash} from 'node:crypto';
const integrity=new Function(core+'\nreturn fileIntegrity;')();
for(const [label,value] of [['empty',''],['UTF-8','⚡ Світло 💡'],['55','a'.repeat(55)],['56','b'.repeat(56)],['64','c'.repeat(64)],['script',source]]) {
    test('SHA-256 · '+label,()=>{
        assert.deepEqual(integrity(value),{size:Buffer.byteLength(value),digest:'sha256:'+createHash('sha256').update(value).digest('hex')});
    });
}

for (const mode of ['ok','size','digest']) test('Перевірка файлу оновлення · '+mode,async()=>{
    const code="// Світло 6.5.0\nconst VERSION = '6.5.0';\nScript.complete();";
    const asset={name:'Svitlo.js',browser_download_url:'https://github.com/p/svitlo/releases/download/v6.5.0/Svitlo.js',...integrity(code)};
    if(mode==='size') asset.size++;
    if(mode==='digest') asset.digest=integrity(code+' ').digest;
    const r=await widgetRun({features:{repo:'p/svitlo'},scriptFile:'old',actions:[9,5,1,0,0],
        responses:[today(),{tag_name:'v6.5.0',assets:[asset]},{raw:code}]});
    assert.equal(r.store.get('/docs/Світло.js'),mode==='ok'?code:'old');
    assert.equal(r.store.has('/docs/Світло.js.svitlo-backup'),mode==='ok');
});

test('Збій запису історії не підміняє віджет повідомленням про помилку',async()=>{
    class ReadOnlyHistory extends Map {
        set(k,v){if(k.includes('/plan-'))throw Error('history denied');return super.set(k,v);}
    }
    const r=await widgetRun({store:new ReadOnlyHistory(),responses:[today()]});
    assert.ok(r.texts.includes('13:30'));
    assert.ok(!r.texts.includes('Графік недоступний'));
    assert.ok(r.logs.some(x=>x.includes('history denied')));
});

test('Кеш лише для читання · прямий параметр показує актуальну відповідь',async()=>{
    class Unwritable extends Map {
        set(k,v){if(k.includes('/source-'))throw Error('storage denied');return super.set(k,v);}
    }
    const r=await widgetRun({store:new Unwritable(),responses:[today()]});
    assert.ok(r.texts.includes('13:30'));
    assert.ok(!r.store.has(cacheFile));
});

test('Повторна спроба не обходить вказану сервером паузу',async()=>{
    const r=await widgetRun({responses:[{http:503,headers:{'retry-after':'90'}},sample()]});
    assert.equal(r.calls,1);
});

test('Чотири послідовні зміни протягом години · оновлюється останній план',async()=>{
    const store=new Map();
    for(let i=0;i<4;i++){
        const stamp=now+i*15*60000;
        const data=sample({...hours(),[15+i]:'no'},new Date(stamp).toISOString());
        const r=await widgetRun({now:stamp,store,settings:{minutes:15},responses:[data]});
        assert.equal(r.calls,1);
        assert.ok(r.texts.includes(String(14+i)+':00–'+(15+i)+':00'));
    }
    const history=JSON.parse(store.get('/docs/Svitlo-UA-v6/history-uzhhorod-5.2.json'));
    assert.equal(history.length,3);
});

for (const family of ['small','medium','large','extraLarge','extraLargePortrait','accessoryInline','accessoryCircular','accessoryRectangular']) {
    test('Повна доба без світла · компактний екран · '+family,async()=>{
        const r=await widgetRun({family,screenWidth:320,screenHeight:568,responses:[sample(hours('no'))]});
        assert.equal(r.completed,true);
        assert.ok(!r.logs.length);
        assert.ok(!/до кінця дня|є світло до/i.test(renderedStatus(r)));
        for (const {size} of r.draws) {
            assert.ok(size.width>0 && size.width<=320 && size.height>0);
        }
    });
}

test('Паралельне оновлення не скасовує чинні нагадування',async()=>{
    const notices=new Map();
    const first=await widgetRun({notices,features:{alerts:{'uzhhorod|5.2':{lead:15}}},responses:[sample({...hours(),15:'no'})]});
    assert.equal(notices.size,1);
    const store=first.store;
    store.set(markerFile,JSON.stringify({day,at:now,pending:true,issue:'Оновлення не завершено'}));
    const other=await widgetRun({store,notices,now:now+500});
    assert.equal(other.calls,0);
    assert.equal(other.removed.length,0);
    assert.equal(notices.size,1);
    assert.ok(other.texts.includes('Збережений графік'));
});

test('Зміни без нагадувань не потребують читання черги сповіщень',async()=>{
    const first=await widgetRun({deny:true,features:{alerts:{'uzhhorod|5.2':{changes:true}}},responses:[today()]});
    assert.ok(!first.logs.some(x=>x.includes('no notifications')));
    const second=await widgetRun({deny:true,store:first.store,now:now+1200000,responses:[sample()]});
    assert.equal(second.delivered.length,1);
    const third=await widgetRun({store:first.store,now:now+1201000});
    assert.equal(third.delivered.length,0);
});

test('Короткий інтервал перед 12:30 має окремий сектор і стовпчик',async()=>{
    const responses=()=>[{raw:rivneTable('12:29 - 12:30').replace('13:00','12:00')}];
    const a=await widgetRun({id:'rivne',family:'large',responses:responses()});
    const b=await widgetRun({id:'rivne',family:'medium',responses:responses()});
    const ring=a.draws.find(d=>d.size.width===d.size.height);
    const bars=b.draws.find(d=>d.size.height===27);
    assert.equal(ring.ops.filter(([op])=>op==='path').length,50);
    assert.equal(bars.ops.filter(([op])=>op==='rect').length,50);
    assert.ok(a.texts.includes('12:29–12:30'));
});

test('Пакетне оновлення вибирає резерв окремо для кожної черги',async()=>{
    const profiles=['5.2','5.1'].map(group=>({id:'kyiv',group,name:group}));
    const primary={'5.1':yrow('NoOutages')['5.2']};
    const r=await widgetRun({features:{profiles},responses:[today(),primary,today()],actions:[9,0,3]});
    assert.equal(r.calls,3);
    const planFor=q=>JSON.parse(r.store.get('/docs/Svitlo-UA-v6/plan-kyiv-'+q+'.json'));
    assert.equal(planFor('5.1').source,'YASNO');
    assert.equal(planFor('5.2').source,'outage-data-ua');
});

test('Часті зміни замінюють лише нагадування потрібної черги',async()=>{
    const foreign='svitlo.ua.v5.uzhhorod.5.1.out.other';
    const notices=new Map([[foreign,{identifier:foreign}]]),store=new Map();
    for(let i=0;i<4;i++){
        const stamp=now+i*900000;
        const r=await widgetRun({store,notices,now:stamp,settings:{minutes:15},
            features:{alerts:{'uzhhorod|5.2':{lead:15,restore:true,changes:true}}},
            responses:[sample({...hours(),[16+i]:'no'},new Date(stamp).toISOString())]});
        assert.equal(notices.size,3);
        assert.ok(notices.has(foreign));
        assert.equal(r.delivered.length,i?1:0);
        const times=[...notices.values()].filter(x=>x.nextTriggerDate).map(x=>x.nextTriggerDate.toISOString()).sort();
        assert.deepEqual(times,['2026-12-11T'+(12+i)+':45:00.000Z','2026-12-11T'+(14+i)+':00:00.000Z']);
    }
});

test('10 000 відтворюваних графіків · добові суми, наступна зміна та покриття шкали', () => {
    let seed = 497531;
    function random(n) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return (seed >>> 8) % n;
    }
    function generateDay() {
        let grid = '';
        while (grid.length < 1440) grid += '01012?'[random(6)].repeat(random(120) + 1);
        return grid.slice(0, 1440);
    }
    for (let i = 0; i < 10000; i++) {
        const today = generateDay(), tomorrow = generateDay(), minute = random(1440);
        const result = A.analysis(plan(today), plan(tomorrow), minute);
        const both = today + tomorrow;
        assert.equal(result.state, today[minute]);
        assert.equal(result.total, today.split('1').length - 1);
        assert.equal(result.possible, today.split('2').length - 1);
        assert.equal(result.unknown, today.includes('?'));
        let end = minute;
        while (end < both.length && both[end] === both[minute]) end++;
        const transition = both[minute] + both[end];
        assert.equal(result.target, ['01', '10'].includes(transition) ? end : null);
        assert.equal(result.untilEnd, today[minute] === '0' && end >= 1440);
        let cursor = 0;
        for (const [start, stop, state] of A.segments(today)) {
            assert.equal(start, cursor);
            assert.ok(stop > start && Math.floor(start / 30) === Math.floor((stop - 1) / 30));
            assert.equal(today.slice(start, stop), state.repeat(stop - start));
            cursor = stop;
        }
        assert.equal(cursor, 1440);
    }
});

import {fork} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {runClient} from './tests/cache-client.mjs';

test('Два процеси · пізній запис втрачає право публікації після початку нового запиту', {timeout:15000},async()=>{
    const root=mkdtempSync(join(tmpdir(),'svitlo-'));
    const child=fork(new URL('./tests/cache-client.mjs',import.meta.url),[root],{execArgv:[]});
    try {
        const exited=once(child,'exit');
        assert.equal((await once(child,'message'))[0],'staged');
        const second=await runClient(root);
        assert.equal(second.snap.days[day]['5.2'].grid[0],'0');
        const finished=once(child,'message');
        writeFileSync(join(root,'resume'),'');
        assert.equal((await finished)[0],'0');
        assert.equal((await exited)[0],0);
        const dir=join(root,'Svitlo-UA-v6');
        assert.ok(!readdirSync(dir).some(n=>n.endsWith('.tmp')));
        assert.equal(JSON.parse(readFileSync(join(dir,'source-uzhhorod-0.json'))).days[day]['5.2'].grid[0],'0');
    } finally {
        if(child.exitCode===null) child.kill();
        rmSync(root,{recursive:true,force:true});
    }
});

test('Між підготовкою та записом змінився власник запиту · застарілі дані не публікуються', async()=>{
    class Interrupted extends Map {
        set(k,v) {
            if(k.startsWith(cacheFile+'.') && k.endsWith('.tmp')) {
                super.set(markerFile,JSON.stringify({at:now,day,pending:true,token:'other',issue:'pending'}));
            }
            return super.set(k,v);
        }
    }
    const store = new Interrupted();
    await widgetRun({store,responses:[today()]});
    assert.equal(JSON.parse(store.get(markerFile)).token,'other');
    assert.equal(store.has(cacheFile),false);
});

for(const [date,hours] of [['2026-03-29',23],['2026-10-25',25],['2026-03-30',24]]) {
    test('Тривалість доби за Києвом · '+date,async()=>{
        const start=A.instant(date,0);
        const time=start+30*60000;
        const response={fact:{data:{[start/1000]:{'GPV5.2':Object.fromEntries(Array.from({length:24},(_,i)=>[i+1,'no']))}}}};
        const r=await widgetRun({family:'large',now:time,responses:[response]});
        assert.ok(r.texts.includes(hours+' год'));
        assert.equal(A.analysis(plan('2'.repeat(1440)),null,0,date).possible,hours*60);
        const [event]=A.calendarPlan({days:{[date]:{'5.2':plan('1'.repeat(1440))}},fetchedAt:time},p,time,null)[date];
        assert.equal(event.end-event.start,hours*3600000);
    });
}

test('Пропущений інтервал 03–04 навесні не утворює вимкнення, повторений восени рахується двічі',()=>{
    const row=plan('0'.repeat(180)+'1'.repeat(60)+'0'.repeat(1200));
    const spring=A.analysis(row,null,100,'2026-03-29');
    assert.equal(spring.total,0);
    assert.equal(spring.target,null);
    assert.deepEqual(spring.off,[]);
    assert.equal(A.analysis(row,null,100,'2026-10-25').total,120);
});

test('Аварійний режим прибирає тільки майбутні події вибраної черги та повертає їх після відновлення плану',async()=>{
    const events=[],store=new Map();
    const features={calendars:{'kyiv|5.2':'cal1'}};
    const schedule=()=>yrow('ScheduleApplies',[
        {start:0,end:660,type:'NotPlanned'},{start:660,end:780,type:'Definite'},
        {start:780,end:900,type:'NotPlanned'},{start:900,end:960,type:'Definite'},
        {start:960,end:1440,type:'NotPlanned'}]);
    const run=(minutes,data)=>widgetRun({id:'kyiv',store,events,features,now:now+minutes*60000,responses:[data]});
    await run(0,schedule());
    assert.equal(events.length,2);
    const [ongoing,future]=events;
    const other={...future,title:'Планове вимкнення · 5.1',notes:future.notes.replace('5.2','5.1')};
    events.push(other);
    await run(20,yrow('EmergencyShutdowns'));
    assert.deepEqual(events,[ongoing,other]);
    await run(40,schedule());
    assert.equal(events.length,3);
    assert.ok(events.includes(ongoing) && events.includes(other));
});

test('Застарілий аварійний статус не очищає календар',async()=>{
    const events=[],store=new Map(),features={calendars:{'kyiv|5.2':'cal1'}};
    await widgetRun({events,store,features,id:'kyiv',responses:[Error('offline'),sample({...hours(),16:'no'})]});
    assert.equal(events.length,1);
    const old=yrow('EmergencyShutdowns');
    old['5.2'].updatedOn='2026-12-08T10:00:00Z';
    await widgetRun({events,store,id:'kyiv',now:now+1200000,responses:[old]});
    assert.equal(events.length,1);
});

test('Текст про можливі аварійні відключення не скасовує майбутні події',async()=>{
    const events=[],store=new Map(),features={calendars:{'uzhhorod|5.2':'cal1'}};
    const data=sample({...hours(),16:'no'});
    await widgetRun({events,store,features,responses:[data]});
    assert.equal(events.length,1);
    await widgetRun({events,store,now:now+1200000,responses:[{...data,attention:'Якщо буде введено аварійні відключення, графіки не діють'}]});
    assert.equal(events.length,1);
});

test('Миколаїв · повна добова матриця, накладання та пріоритет SURE_OFF',()=>{
    const queues=Array.from({length:12},(_,i)=>({id:i+1,name:(Math.floor(i/2)+1)+'.'+(1+i%2)}));
    const time=m=>new Date(m*60000).toISOString().slice(11,19);
    const slots=Array.from({length:48},(_,i)=>({id:i+1,start:time(i*30),end:time((i+1)*30)}));
    const plan={id:1,from:day+'T00:00:00+02:00',to:day+'T23:59:00+02:00',series:queues.map(q=>({
        outage_schedule_id:1,outage_queue_id:q.id,time_series_id:1,type:'PROBABLY_OFF'}))};
    const parse=(...data)=>A.mykolaiv(queues,slots,data).days[day]['1.1'].grid;
    const item=plan.series[0];
    const extra={...plan,series:[{...item,type:'SURE_OFF'},item]};
    assert.equal(parse(plan),'2'.repeat(30)+'0'.repeat(1410));
    assert.equal(parse(plan,extra),'1'.repeat(30)+'0'.repeat(1410));
    assert.equal(parse({...plan,to:null})[80],'?');
    assert.equal(parse({...plan,series:[]})[80],'?');
    assert.equal(parse({...plan,series:plan.series.slice(1)})[80],'?');
    assert.equal(parse({...plan,series:[{...item,type:'OTHER'}]})[80],'?');
    assert.throws(()=>parse({...plan,series:[{...item,time_series_id:50}]}));
});

test('Робочий скрипт не містить парсера Telegram',()=>{
    assert.doesNotMatch(source,/tgme_widget|parseKirovohrad|telegramRows/);
    assert.equal(A.op('kropyvnytskyi').sources.length,0);
});

test('180 днів роботи · понад тисяча оновлень, обмежена історія й очищення кешу', async()=>{
    const root='/docs/Svitlo-UA-v6/',store=new Map(),modified=new Map();
    const historyKey=root+'history-uzhhorod-5.2.json';
    const initial='2026-01-01';
    const first=A.instant(initial,0);
    store.set(root+'notes.txt','private');
    store.set(settingsPath,JSON.stringify(p));
    for(let i=0;i<12;i++){
        const name=root+'source-archive-'+i+'.json';
        store.set(name,'x'.repeat(480000));
        modified.set(name,first-i);
    }
    let peak=0;
    for(let i=0;i<180;i++){
        const date=A.plus(initial,i);
        const midnight=A.instant(date,0);
        for(let j=0;j<7;j++){
            const timestamp=midnight+(6+j)*3600000;
            const payload={lastUpdated:new Date(timestamp).toISOString(),fact:{data:{
                [midnight/1000]:{'GPV5.2':{...hours(),[14+j]:'no'}}
            }}};
            const run=await widgetRun({store,modified,now:timestamp,responses:[payload]});
            assert.equal(run.calls,1);
            assert.deepEqual(run.logs,[]);
            assert.equal(run.completed,true);
        }
        const log=JSON.parse(store.get(historyKey));
        assert.ok(log.length<=40 && log.every(entry=>entry.day>=A.plus(date,-6)&&entry.day<=date));
        if(i>=6)assert.equal(log.length,40);
        assert.ok(Object.keys(JSON.parse(store.get(cacheFile)).days).every(d=>d>=A.plus(date,-1)&&d<=date));
        const bytes=[...store].filter(([key])=>['history','cache','temp'].includes(A.storageKind(key.slice(root.length))))
            .reduce((n,[,value])=>n+Buffer.byteLength(value),0);
        peak=Math.max(bytes,peak);
        assert.ok(bytes<=5_000_000);
        assert.equal(store.get(root+'notes.txt'),'private');
        assert.deepEqual(JSON.parse(store.get(settingsPath)),p);
        assert.ok(![...store.keys()].some(n=>n.endsWith('.tmp')));
    }
    assert.ok(peak>0);
    assert.ok(![...store.keys()].some(n=>n.includes('source-archive-')));
});

test('Відсутня дата публікації аварійного статусу не дозволяє очищення календаря',async()=>{
    const events=[],store=new Map(),features={calendars:{'kyiv|5.2':'cal1'}};
    await widgetRun({events,store,features,id:'kyiv',responses:[Error('offline'),sample({...hours(),16:'no'})]});
    assert.equal(events.length,1);
    const response=yrow('EmergencyShutdowns');
    delete response['5.2'].updatedOn;
    await widgetRun({events,store,id:'kyiv',now:now+1200000,responses:[response]});
    assert.equal(events.length,1);
});

test('Весняний перехід не показує на шкалі вимкнення з неіснуючої години',async()=>{
    const stamp=A.instant('2026-03-29',0);
    const data={fact:{data:{[stamp/1000]:{'GPV5.2':{...hours(),4:'no'}}}}};
    const r=await widgetRun({now:stamp+60000,responses:[data]});
    const chart=r.draws.find(draw=>draw.size.height===27);
    const bars=chart.ops.filter(([op])=>op==='rect').slice(0,48);
    assert.equal(bars.length,48);
    assert.ok(bars[6][1].height<bars[5][1].height);
    assert.ok(r.texts.includes('0 хв'));
});

for (const [style,pattern] of [
    ['ring', d => d.size.width === d.size.height && d.size.width > 40],
    ['columns', d => d.size.width > 80 && [27,32].includes(d.size.height)]
]) {
    test('Великий віджет показує два графіки · ' + style, async () => {
        const r = await widgetRun({family:'large',settings:{style},responses:[withTomorrow(hours(),{...hours(),8:'no'})]});
        assert.ok(r.texts.includes('Сьогодні · 11.12'));
        assert.ok(r.texts.includes('Завтра · 12.12'));
        const graphs = r.draws.filter(pattern);
        assert.equal(graphs.length,2);
        assert.ok(graphs[1].size.width < graphs[0].size.width);
        assert.equal(graphs[1].ops.filter(([kind,path])=>kind==='path' && path.points.length===3).length,0);
    });
}

test('Вечірній графік повертається на сьогодні, якщо оператор додав вимкнення', async () => {
    const evening = Date.parse('2026-12-11T16:10:00Z');
    const first = await widgetRun({now:evening,responses:[withTomorrow(hours(),{...hours(),8:'no'})]});
    assert.ok(first.texts.some(t=>/завтра · 12\.12/i.test(t)));
    const changed = withTomorrow({...hours(),21:'no'},hours());
    changed.lastUpdated = new Date(evening+1200000).toISOString();
    const second = await widgetRun({now:evening+1200000,store:first.store,responses:[changed]});
    assert.ok(!second.texts.some(t=>/завтра · 12\.12/i.test(t)));
    assert.ok(second.texts.includes('20:00–21:00'));
});

test('Вечірній графік не перемикається на збережене завтра', async () => {
    const evening = Date.parse('2026-12-11T16:10:00Z');
    const first = await widgetRun({now:evening,responses:[withTomorrow()]});
    const second = await widgetRun({now:evening+1200000,store:first.store,responses:[sample()]});
    assert.ok(!second.texts.some(t=>/завтра · 12\.12/i.test(t)));
});

test('Час на головному екрані має підпис навіть без відліку', async () => {
    const settings = {visible:{countdown:false}};
    for (const [data,label,time] of [
        [withTomorrow(hours('no'),{...hours(),1:'no'}),'Відновлення завтра о','01:00'],
        [today(),'Відновлення о','13:30'],
        [sample({...hours(),13:'no',14:'no',15:'first'}),'Наступне вимкнення','12:00–14:30']
    ]) {
        const r=await widgetRun({settings,responses:[data],now:label==='Наступне вимкнення'?now-30*60000:now});
        const at=r.texts.indexOf(label);
        assert.ok(at>=0);
        assert.equal(r.texts[at+1],time);
        if (label === 'Наступне вимкнення') {
            assert.ok(!r.texts.some(t => t.startsWith('Наступне вимкнення:')));
            assert.ok(r.texts.includes('↻'));
        }
    }
});

for (const screenWidth of [375,390,430]) test('Середній віджет · кнопка в рядку годин · '+screenWidth, async()=>{
    const r=await widgetRun({screenWidth,responses:[sample({...hours(),13:'no'})],now:now-30*60000});
    const children=r.widget.children;
    assert.equal(children[0].kind,'spacer');
    assert.equal(children[0].n,undefined);
    assert.deepEqual(children.at(-1),children[0]);
    const ticks=children.at(-2).children;
    assert.equal(ticks[1].n,18);
    assert.equal(ticks[2].size.width,r.draws.find(d=>d.size.height===27).size.width);
    assert.equal(ticks.at(-1).size.width,18);
    assert.match(ticks.at(-1).url,/refresh/);
    assert.equal(r.texts.filter(t=>t==='↻').length,1);
});

test('Графік і планування показує лише вимкнення і стан завтрашнього графіка', async () => {
    const r = await widgetRun({actions:[2],responses:[sample({...hours(),13:'no',19:'maybe'})]});
    const message = r.alerts.find(alert => alert.title === 'Графік').message;
    assert.match(message,/12:00–13:00 · вимкнення/);
    assert.match(message,/18:00–19:00 · можливе вимкнення/);
    assert.match(message,/Завтра · 12\.12\nГрафіка ще немає/);
    assert.doesNotMatch(message,/Періоди зі світлом|Найдовший|Без світла за добу/);
});

test('Lite зберігає вибір і дозволяє повернути повне меню', async()=>{
    const a=await widgetRun({actions:[9,6],responses:[today()]});
    assert.ok(a.alerts.at(-1).actions.includes('Повне меню'));
    const b=await widgetRun({actions:[7],store:a.store});
    assert.equal(b.alerts[0].actions.length,8);
    assert.ok(!b.alerts[0].actions.includes('Порівняти черги'));
    assert.ok(b.alerts.at(-1).actions.includes('Порівняти черги'));
    const reopened=await widgetRun({actions:[],store:b.store});
    assert.ok(reopened.alerts[0].actions.includes('Порівняти черги'));
});
test('Можливі та планові вимкнення йдуть за часом',async()=>{
    const a=await widgetRun({actions:[2],responses:[sample({...hours(),9:'maybe',13:'no'})]});
    assert.match(a.alerts.at(-1).message,/08:00–09:00 · можливе вимкнення\n12:00–13:00 · вимкнення/);
});
test('План до опівночі показано один раз без обіцянки відновлення',async()=>{
    const a=await widgetRun({responses:[sample({...hours(),24:'no'})]});
    assert.deepEqual(a.texts.filter(x=>x.includes('23:00')),['23:00–24:00']);
});
test('Завтра без публікації на великому віджеті',async()=>{
    const a=await widgetRun({family:'large',responses:[today()]});
    assert.ok(!a.texts.some(t=>t.startsWith('Завтра')));
});
for(const style of ['ring','columns']) test('Завтрашні підсумки та можливі вимкнення · '+style,async()=>{
    const a=await widgetRun({settings:{style},now:Date.parse('2026-12-11T16:10:00Z'),responses:[withTomorrow(hours(),{...hours(),8:'no',10:'maybe'})]});
    assert.equal(a.texts[a.texts.indexOf('Вимкнення за добу')+1],'1 год');
    assert.ok(a.texts.includes('Можливі вимкнення: 1 год'));
});
test('Збій мережі показує час попереднього отримання',async()=>{
    const a=await widgetRun({responses:[today()]});
    const b=await widgetRun({store:a.store,now:now+20*60000,responses:[Error('offline')]});
    assert.ok(b.texts.includes('Отримано 12:11'));
});
test('Додаткова перевірка за п’ять хвилин до зміни спільна для віджетів',async()=>{
    const a=await widgetRun({settings:{minutes:60},responses:[sample({...hours(),13:'first'})]});
    assert.equal(a.widget.refreshAfterDate.toISOString(),'2026-12-11T10:25:00.000Z');
    const b=await widgetRun({now:now+14*60000,store:a.store,responses:[sample({...hours(),13:'first'})]});
    assert.equal(b.calls,1);
    const c=await widgetRun({now:now+14*60000,store:b.store,family:'small'});
    assert.equal(c.calls,0);
});
test('Повідомлення уточнює новий час і скасування',async()=>{
    const a=await widgetRun({features:{alerts:{'uzhhorod|5.2':{changes:true}}},responses:[today()]});
    const b=await widgetRun({store:a.store,now:now+20*60000,responses:[sample({...hours(),16:'no'})]});
    assert.match(b.delivered[0].body,/15:00–16:00/);
    const c=await widgetRun({store:b.store,now:now+40*60000,responses:[sample()]});
    assert.match(c.delivered[0].body,/вимкнень не заплановано/);
});

const dec14Example = () => sample({...hours(),13:'no',14:'no',15:'first',19:'second',20:'no'},'2026-12-11T00:15:00Z');
const beforeNoon = Date.parse('2026-12-11T00:22:00Z');
test('Малий віджет виносить діапазон на всю ширину над кільцем',async()=>{
    const r=await widgetRun({family:'small',now:beforeNoon,responses:[dec14Example()]});
    const top=r.widget.children.map(item=>item.text);
    assert.ok(top.includes('Вимк.'));
    assert.ok(top.includes('12:00–14:30'));
    assert.ok(r.texts.includes('Через 9 год 38 хв'));
});
for(const family of ['large','extraLargePortrait']) test('Без повтору інтервалу під списком · '+family,async()=>{
    const r=await widgetRun({family,now:beforeNoon,responses:[dec14Example()]});
    assert.deepEqual(r.texts.filter(x=>x.includes('12:00')),['12:00–14:30']);
    assert.ok(r.texts.includes('18:30–20:00'));
    assert.equal(r.texts.filter(x=>x==='↻').length,1);
    const dial=r.draws.find(d=>d.size.width===d.size.height);
    assert.ok(family==='large'?dial.size.width<=165:dial.size.width>=280);
});
test('Екран блокування пояснює інтервал і час початку',async()=>{
    const run=family=>widgetRun({family,now:beforeNoon,responses:[dec14Example()]});
    assert.ok((await run('accessoryRectangular')).texts.includes('Вимк. 12:00–14:30'));
    assert.ok((await run('accessoryInline')).texts.includes('Вимк. о 12:00'));
});
for (const theme of ['light','dark']) for (const chart of ['mono','color']) {
    test('Підписи без обведення · '+theme+' '+chart,async()=>{
        for (const family of ['small','medium','large','extraLargePortrait']) {
            const r=await widgetRun({family,dark:theme!=='dark',settings:{theme,chart,style:'ring'},now:beforeNoon,responses:[dec14Example()]});
            const dial=allNodes(r.widget).find(n=>n.backgroundImage);
            assert.ok(dial);
            assert.ok(!dial.backgroundImage.draw.ops.some(([op])=>op==='text'));
            const labels=allNodes(dial).filter(n=>n.text);
            assert.equal(new Set(labels.map(n=>n.text)).size,labels.length);
            assert.equal(labels.length,['medium','small'].includes(family)?4:6);
            assert.ok(labels.every(n=>n.textColor.hex===(theme==='light'?'14151A':'F8F9FC') && n.alignment==='center'));
            assert.equal(r.texts.filter(t=>t==='4 год').length,1);
        }
    });
}

for (const family of ['accessoryCircular','accessoryRectangular']) test('Рівні відступи та короткий підпис · '+family,async()=>{
    const r=await widgetRun({family,now:beforeNoon,responses:[dec14Example()]});
    const rows=r.widget.children;
    assert.equal(rows[0].kind,'spacer');
    assert.deepEqual(rows[0],rows.at(-1));
    assert.match(renderedStatus(r),/Вимк\./);
    assert.doesNotMatch(renderedStatus(r),/без світла/i);
    if(family==='accessoryCircular'){
        const [,time,caption]=[null,...r.draws[0].ops.filter(([k])=>k==='text')];
        assert.equal(time[1],'12:00');
        assert.equal(caption[1],'Вимк.');
        const height=r.draws[0].size.height;
        assert.ok(Math.abs(time[2].y-(height-caption[2].y-caption[2].height))<height*.03);
    }
});
test('Єдині назви та більші заголовки на великих розмірах',async()=>{
    const sizes=[];
    for(const family of ['small','medium','large','extraLargePortrait']){
        const r=await widgetRun({family,now:beforeNoon,responses:[dec14Example()]});
        if (family==='small'||family==='medium') assert.ok(r.texts.includes(family==='small'?'Вимк. за добу':'Вимкнення за добу'));
        else assert.ok(r.texts.includes('вимкнень'));
        assert.doesNotMatch(renderedStatus(r),/без світла/i);
        const title=r.widget.children.flatMap(x=>x.children||[]).find(x=>x.text==='Світло');
        sizes.push(title.font);
    }
    assert.deepEqual(sizes,[13,15,17,18]);
});

function allNodes(node) {
    return [node,...(node.children || []).flatMap(allNodes)];
}
for (const family of ['small','medium','large','extraLargePortrait']) {
    test('Таймер до 12:00 і симетричні відступи · '+family,async()=>{
        const r=await widgetRun({timer:true,family,now:Date.parse('2026-12-11T00:33:00Z'),responses:[dec14Example()]});
        const timers=allNodes(r.widget).filter(n=>n.timer);
        assert.equal(timers.length,1);
        assert.equal(timers[0].date.toISOString(),'2026-12-11T10:00:00.000Z');
        assert.equal(r.widget.children[0].kind,'spacer');
        assert.deepEqual(r.widget.children[0],r.widget.children.at(-1));
        assert.ok(!r.texts.some(t=>t.includes('9 год')));
    });
}
test('Тривале вимкнення не заперечує поточний стан',async()=>{
    for(const family of ['medium','large','accessoryCircular']){
        const r=await widgetRun({family,responses:[sample(hours('no'))]});
        assert.doesNotMatch(renderedStatus(r),/Більше вимкнень|— За графіком/);
        assert.match(renderedStatus(r),/Триває|Час відновлення невідомий/);
    }
});
test('Після опівночі мале кільце пояснює час відновлення',async()=>{
    const r=await widgetRun({family:'accessoryCircular',responses:[withTomorrow(hours('no'),{...hours(),1:'no'})]});
    assert.match(renderedStatus(r),/01:00 Світло зав\./);
});
test('При невизначеності не виводимо порожній час',async()=>{
    for(const family of ['medium','large','accessoryCircular']){
        const r=await widgetRun({family,responses:[sample({...hours(),13:'maybe'})]});
        assert.doesNotMatch(renderedStatus(r),/—/);
        assert.match(renderedStatus(r),/Можливе/);
    }
});
test('Ввечері одна дата і одна позначка завтрашнього графіка',async()=>{
    for(const family of ['small','medium']){
        const r=await widgetRun({family,now:Date.parse('2026-12-11T18:00Z'),responses:[withTomorrow(hours(),{...hours(),8:'no'})]});
        assert.equal((renderedStatus(r).match(/завтра/gi)||[]).length,1);
        assert.match(renderedStatus(r),/07:00/);
    }
});
test('Щільний графік залишає місце для обох кілець та найближчого вимкнення',async()=>{
    for(const screenWidth of [320,375,390,430]){
        const r=await widgetRun({family:'large',screenWidth,responses:[withTomorrow({...hours(),1:'no',3:'no',5:'no',7:'no',9:'no',14:'maybe',15:'no'},{...hours(),4:'no'})]});
        assert.ok(r.texts.includes('14:00–15:00'));
        const sizes=r.draws.filter(d=>d.size.width===d.size.height).map(d=>d.size.width);
        assert.equal(sizes.length,2);
        assert.ok(sizes[0]>sizes[1] && sizes[1]>=64);
        assert.ok(sizes[0]+Math.max(80,sizes[1])+4<=screenWidth-90);
    }
});
test('Границі графіків на різних екранах і за різного навантаження', async()=>{
    const cases=[
        [beforeNoon,dec14Example()],
        [now,sample({...hours(),13:'maybe',14:'no'})],
        [now,sample(hours('no'))],
        [Date.parse('2026-12-11T18:00Z'),withTomorrow(hours(),{...hours(),1:'no',12:'maybe'})]
    ];
    for(const screenWidth of [320,390,430])
    for(const family of ['small','medium','large','extraLargePortrait','accessoryCircular','accessoryRectangular','accessoryInline'])
    for(const style of ['auto','columns','ring'])
    for(const [time,data] of cases){
        const r=await widgetRun({timer:true,screenWidth,family,settings:{style},now:time,responses:[data]});
        assert.ok(r.completed && !r.logs.length && r.widget);
        const nodes=allNodes(r.widget);
        assert.ok(nodes.filter(n=>n.timer).length<=1);
        const bound=family==='small'?135:family==='accessoryRectangular'?Math.min(142,screenWidth*.37):family.startsWith('accessory')?120:screenWidth-70;
        for(const item of nodes.filter(n=>n.imageSize)){
            assert.ok(item.imageSize.width<=bound && item.imageSize.width>0 && item.imageSize.height>0);
        }
        if(family==='small'||family==='large') assert.deepEqual(r.widget.children[0],r.widget.children.at(-1));
        if(family==='small'||family==='medium') assert.ok((r.texts.join(' ').match(/завтра/gi)||[]).length<=1);
    }
});

test('Екран блокування · інтервал займає один рядок збільшеним шрифтом', async()=>{
    for(const [data,span] of [[dec14Example(),'12:00–14:30'],[sample({...hours(),24:'no'}),'23:00–24:00']]){
        const r=await widgetRun({family:'accessoryRectangular',now:span.startsWith('12')?beforeNoon:now,responses:[data]});
        const title=allNodes(r.widget).find(n=>n.text==='Вимк. '+span);
        assert.equal(title.font,18);
        assert.equal(title.lineLimit,1);
        assert.ok(!r.texts.includes('5.2'));
    }
});
test('Мале кільце · оцінка відступів обох рядків від внутрішнього радіуса навіть у контрастному режимі',async()=>{
    for(const contrast of [false,true]) for(const [data,time] of [
        [dec14Example(),beforeNoon],[today(),now],[sample(),now],[sample(hours('no')),now],
        [withTomorrow(hours('no'),{...hours(),1:'no'}),now],[sample({...hours(),13:'maybe'}),now]
    ]){
        const r=await widgetRun({family:'accessoryCircular',now:time,settings:{contrast},responses:[data]});
        const dial=r.draws.find(d=>d.size.width===58);
        const labels=dial.ops.filter(([k])=>k==='text');
        assert.equal(labels.length,2);
        const mid=dial.size.width/2;
        const radii=dial.ops.filter(([k,path])=>k==='path'&&path.points.length===10)
            .flatMap(([,path])=>path.points.map(p=>Math.hypot(p.x-mid,p.y-mid)));
        assert.ok(radii.length);
        for(const [,value,rect,font] of labels){
            if(value==='12:00'||value==='13:30'||value==='01:00') assert.ok(Math.abs(font-10.904)<1e-6);
            // The transparent layout box can overlap the ring. Estimate ink separately.
            const halfInk = font * (/^\d\d:\d\d$/.test(value) ? 1.45 : value.length * .31);
            assert.ok(rect.width >= 2 * halfInk + 2);
            assert.equal(rect.x + rect.width / 2, mid);
            for (const y of [rect.y + .16*font, rect.y + 1.05*font])
                assert.ok(Math.hypot(halfInk,y-mid)<Math.min(...radii),value);
        }
        assert.ok(labels[0][2].y+labels[0][2].height<labels[1][2].y);
    }
});
test('Невідома пізніша година не приховує поточне можливе вимкнення на кільці',async()=>{
    const values={...hours(),13:'maybe'};
    delete values[22];
    const r=await widgetRun({family:'accessoryCircular',responses:[sample(values)]});
    assert.deepEqual(paintedText(r),['Можливе','вимк.']);
});

test('Екран блокування · заголовок і ширший графік мають спільний центр',async()=>{
    for (const screenWidth of [320,375,390,430]) {
        const r=await widgetRun({screenWidth,family:'accessoryRectangular',now:beforeNoon,responses:[dec14Example()]});
        const [top,header,gap,plot,bottom]=r.widget.children;
        assert.deepEqual(top,{kind:'spacer',n:undefined});
        assert.deepEqual(bottom,top);
        assert.equal(gap.n,6);
        assert.deepEqual(plot.children[0],top);
        assert.deepEqual(plot.children.at(-1),top);
        assert.equal(plot.children[1].imageSize.width,Math.min(142,Math.floor(screenWidth*.365)));
        assert.equal(header.text,'Вимк. 12:00–14:30');
        assert.equal(header.alignment,'center');
    }
});

test('Мале кільце · повна ширина для всіх півгодинних позначок',async()=>{
    for(let slot=0;slot<48;slot++){
        const h=Math.floor(slot/2);
        const schedule={...hours(),[h+1]:slot%2?'second':'no'};
        const data=slot===0?withTomorrow(hours('no'),hours()):sample(schedule);
        data.lastUpdated='2026-12-10T22:00:00Z';
        const r=await widgetRun({family:'accessoryCircular',now:Date.parse('2026-12-10T22:00:00Z'),responses:[data]});
        const dial=r.draws.find(d=>d.size.width===58);
        const [,value,box,font]=dial.ops.find(([op])=>op==='text');
        assert.equal(value,String(h).padStart(2,'0')+(slot%2?':30':':00'));
        assert.equal(box.width,dial.size.width);
        assert.ok(box.width>=font*3.2);
        assert.ok(Math.abs(font-10.904)<1e-6);
    }
});

for (const family of ['small','medium','large','extraLargePortrait']) {
    test('Один акцент на найближчій події · '+family,async()=>{
        const upcoming=await widgetRun({family,now:beforeNoon,responses:[dec14Example()]});
        const active=await widgetRun({family,responses:[dec14Example()]});
        const label=(result,title)=>allNodes(result.widget).find(n=>n.text===title);
        assert.equal(label(upcoming,family==='small'?'Вимк.':'Наступне вимкнення').textColor.hex,'FF737D');
        assert.equal(label(active,'Відновлення о').textColor.hex,'46DBA1');
        assert.equal(renderedStatus(upcoming).match(/12:00/g)?.length,1);
        assert.ok(active.texts.includes('14:30'));
        assert.ok(!upcoming.texts.some(t=>t.startsWith('Завтра:')));
    });
}

const markedGraph = d => d.ops.some(([k,p]) => k==='path' && p.points.length===3);
const dayGraphs = r => r.draws.filter(d=>d.size.width>40);
for(const family of ['small','medium','accessoryRectangular','accessoryCircular']) {
    test('Перехід до свіжого графіка до 18:00 · '+family,async()=>{
        const run=data=>widgetRun({family,now:afterOutage,responses:[data]});
        const early=await run(withTomorrow(hours(),{...hours(),9:'no',10:'no',11:'first'}));
        assert.deepEqual(dayGraphs(early).map(markedGraph),[false]);
        assert.match(renderedStatus(early),family==='accessoryCircular'?/08:00 Вимк. зав\./:/08:00–10:30/);
        const incomplete=hours();
        delete incomplete[17];
        for(const data of [today(),withTomorrow(hours(),incomplete),withTomorrow({...hours(),22:'no'},hours())]) {
            const todayOnly=await run(data);
            assert.deepEqual(dayGraphs(todayOnly).map(markedGraph),[true]);
            assert.doesNotMatch(renderedStatus(todayOnly),/08:00–10:30/);
        }
    });
}
for (const style of ['ring','columns']) for (const dark of [false,true]) for (const chart of ['mono','color']) {
    test('Дві дати та одна позначка поточного часу · '+[style,dark,chart].join(' '),async()=>{
        const r=await widgetRun({family:'large',dark,settings:{style,chart,theme:'auto'},screenWidth:375,
            responses:[withTomorrow({...hours(),18:'no'},{...hours(),8:'no',9:'no'})]});
        assert.deepEqual(dayGraphs(r).map(markedGraph),[true,false]);
        assert.equal(r.widget.backgroundColor.hex,dark?'15181F':'F6F7FA');
        for(const title of ['Сьогодні · 11.12','Завтра · 12.12','17:00–18:00'])
            assert.equal(r.texts.filter(x=>x===title).length,1);
        assert.ok(!r.texts.some(x=>x.startsWith('Завтра:')));
        if(style==='ring') assert.ok(r.texts.includes('2 год'));
    });
}

test('Позначка на світлій шкалі не зливається з темним фоном тонування', async()=>{
    const r=await widgetRun({dark:false, family:'medium',responses:[today()]});
    const d=r.draws.find(c=>c.size.height===27);
    const arrow=d.ops.find(([op,p])=>op==='path'&&p.points.length===3);
    assert.equal(arrow[2],'767676');
    assert.equal(d.ops.at(-1)[2],arrow[2]);
});
test('Два кільця з окремими підписами без намальованого тексту',async()=>{
    const r=await widgetRun({family:'large',dark:false,now,
        responses:[withTomorrow({...hours(),13:'no',14:'no',15:'first'},{...hours(),9:'no'})]});
    const dials=allNodes(r.widget).filter(n=>n.backgroundImage);
    assert.equal(dials.length,2);
    for (const [index,dial] of dials.entries()){
        const labels=allNodes(dial).filter(n=>n.text).map(n=>n.text);
        assert.deepEqual(labels,['00','18',index?'1 год':'2 год 30 хв','вимкнень','06','12']);
        assert.ok(dial.backgroundImage.draw.ops.every(([op])=>op==='path'));
    }
});

for (const family of ['small','medium','large','extraLargePortrait','accessoryCircular']) {
    test('Кільце · вільний маркер і незатиснуті бічні цифри · '+family, async()=>{
        for (const hour of [0,6,12,18]) {
            const time=A.instant(day,hour*60);
            const data=sample({...hours(),8:'no',20:'no'},new Date(time-60000).toISOString());
            const r=await widgetRun({family,screenWidth:320,now:time,settings:{style:'ring',chart:'mono'},responses:[data]});
            const ring=dayGraphs(r)[0];
            const mid=ring.size.width/2;
            const radii=path=>path.points.map(p=>Math.hypot(p.x-mid,p.y-mid));
            const segments=ring.ops.filter(([kind,path])=>kind==='path' && path.points.length===10);
            const arrow=ring.ops.find(([kind,path])=>kind==='path' && path.points.length===3);
            assert.ok(Math.min(...radii(arrow[1]))>Math.max(...segments.flatMap(([,p])=>radii(p))));
            assert.ok(Math.max(...radii(arrow[1]))<mid);
            if(family==='accessoryCircular') continue;
            assert.deepEqual([...new Set(segments.map(op=>op[3]))].sort(),[.5,1]);
            const dial=allNodes(r.widget).find(n=>n.backgroundImage);
            const middle=dial.children[1];
            assert.equal(middle.children[0].text,'18');
            assert.equal(middle.children.at(-1).text,'06');
            assert.ok(middle.children[0].font*1.4 < mid-Math.max(...radii(arrow[1])));
        }
    });
}
