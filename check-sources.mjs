// Read-only live checks. Importing this module for tests never contacts operators.
import {readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';

const src = readFileSync(new URL('./Svitlo.js', import.meta.url), 'utf8');
const A = new Function(src.split('// END_CORE')[0] +
    '\nreturn {VERSION, REGIONS, clock, hourly, parseYasno, mykolaiv, parseRivne, select, rowHealth, emergency};')();

async function get(url, html = false) {
    const res = await fetch(url, {
        signal: AbortSignal.timeout(15000),
        headers: {Accept: html ? 'text/html' : 'application/json', 'User-Agent': 'Svitlo-source-smoke-check/' + A.VERSION}
    });
    if (!res.ok) throw Error('HTTP ' + res.status);
    const body = await res.text();
    if (body.length >= 2500000) throw Error('response too large');
    return html ? body : JSON.parse(body);
}

const adapters = {
    hourly: async url => A.hourly(await get(url)),
    yasno: async url => A.parseYasno(await get(url)),
    rivne: async url => A.parseRivne(await get(url, true)),
    async mykolaiv() {
        const api = 'https://off.energy.mk.ua/api/';
        return A.mykolaiv(await get(api + 'outage-queue/by-type/3'),
            await get(api + 'schedule/time-series'), await get(api + 'v2/schedule/active'));
    }
};

export function classify(data, day, now) {
    if (data.sourceError) throw Error('source reported an error');
    const queues = Object.keys(data.days?.[day] || {});
    const rows = queues.map(queue => A.select(data, day, queue)).filter(Boolean);
    const fresh = rows.filter(row => !A.rowHealth(data, row, now).stale);
    const plans = fresh.filter(row => row.status === 'plan' && !row.grid.includes('?'));
    const partial = fresh.filter(row => row.status === 'plan' && row.grid.includes('?') && /[012]/.test(row.grid));
    const emergency = (A.emergency(data.warning) && !A.rowHealth(data, null, now).stale) ||
        fresh.some(row => row.status === 'emergency');
    const status = emergency ? 'emergency' : plans.length ? 'plan' :
        partial.length ? 'partial' : rows.length && !fresh.length ? 'stale' : 'no confirmed plan';
    return {status, groups: queues.length, completeGroups: plans.length, partialGroups: partial.length, staleGroups: rows.length - fresh.length};
}

export function unavailableOperators(rows) {
    if (!rows.length) throw Error('No active sources checked');
    const covered = new Set(rows.filter(r => ['plan', 'emergency'].includes(r.status)).map(r => r.operator));
    return [...new Set(rows.filter(r => r.status === 'error' && !covered.has(r.operator)).map(r => r.operator))];
}

async function main() {
    const rows = [];
    const day = A.clock().day;
    for (const op of A.REGIONS) {
        for (const source of op.sources) {
            const row = {operator: op.id, source: source.name};
            try {
                if (!Object.hasOwn(adapters, source.kind)) throw Error('unknown adapter');
                const data = await adapters[source.kind](source.url);
                Object.assign(row, classify(data, day, Date.now()));
            } catch (error) {
                row.status = 'error';
                row.error = String(error).slice(0, 200);
            }
            rows.push(row);
            console.log(JSON.stringify(row));
            await delay(500);
        }
    }
    const unavailable = unavailableOperators(rows);
    for (const row of rows) {
        const label = row.operator + ': ' + row.source + ' — ';
        if (row.status === 'error') {
            console[unavailable.includes(row.operator) ? 'error' : 'warn'](label + row.error);
        } else if (row.staleGroups) {
            console.warn(label + row.staleGroups + ' stale groups');
        }
    }
    writeFileSync('source-status.json', JSON.stringify({
        checkedAt: new Date().toISOString(), day, rows, unavailable
    }, null, 2));
    if (unavailable.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
