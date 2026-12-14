// Separate Node processes share a real directory. Only transport and Scriptable APIs are simulated.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export async function runClient(root, pause = false) {
    const source = fs.readFileSync(new URL('../Svitlo.js',import.meta.url),'utf8');
    const code = source.split('// Widgets render')[0];
    const fm = {
        documentsDirectory: () => root, joinPath: path.join, fileExists: fs.existsSync,
        createDirectory: p => fs.mkdirSync(p,{recursive:true}),
        readString: p => fs.readFileSync(p,'utf8'), copy: fs.copyFileSync,
        remove: p => fs.rmSync(p,{force:true}), move: fs.renameSync,
        writeString(p, data) {
            fs.writeFileSync(p,data);
            if (pause && p.includes('source-uzhhorod-0.json.') && p.endsWith('.tmp')) {
                process.send('staged');
                const until=Date.now()+10000;
                while(!fs.existsSync(path.join(root,'resume'))) {
                    if (Date.now()>until) throw Error('Timed out waiting for peer');
                    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,10);
                }
            }
        }
    };
    class Request {
        async loadString() {
            this.response={statusCode:200};
            const rows = Object.fromEntries(Array.from({length:24},(_,i)=>[i+1,pause?'no':'yes']));
            return JSON.stringify({fact:{data:{'1796940000':{'GPV5.2':rows}}}});
        }
    }
    class FixedDate extends Date { static now(){return Date.parse('2026-12-11T10:00:00Z');} }
    const start = new Function('fm','Request','Date','config',code+
        '\nreturn createScheduleClient(createStore(fm),()=>20).load({id:"uzhhorod",group:"5.2"},true);');
    return start(fm,Request,FixedDate,{runsInWidget:true});
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
    const result=await runClient(process.argv[2],true);
    process.send(result.snap?.days?.['2026-12-11']?.['5.2']?.grid[0]??'missing');
}
