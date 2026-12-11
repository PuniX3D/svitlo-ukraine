// Світло 6.2.5 — незалежний віджет планових вимкнень.
// Scriptable; без аналітики та секретних ключів.
const VERSION = '6.2.5';
const PROJECT_REPO = 'PuniX3D/svitlo-ukraine'; // офіційний репозиторій проєкту
const SUPPORT_URL = ''; // добровільна підтримка: HTTPS-посилання власника проєкту
const REFRESH = [15, 20, 30, 60];
const FAMILIES = { small: ['Малий', 'presentSmall'], medium: ['Середній', 'presentMedium'], large: ['Великий', 'presentLarge'], extraLarge: ['Надвеликий (iPad)', 'presentExtraLarge'], extraLargePortrait: ['Надвеликий вертикальний', 'presentExtraLargePortrait'], accessoryCircular: ['Круглий · екран блокування', 'presentAccessoryCircular'], accessoryRectangular: ['Прямокутний · екран блокування', 'presentAccessoryRectangular'], accessoryInline: ['Один рядок · екран блокування', 'presentAccessoryInline'] };
const PARTS = { date: 'Дата й регіон', countdown: 'Зворотний відлік', total: 'Без світла за добу', next: 'Наступне вимкнення', legend: 'Легенда графіка', marker: 'Позначка поточного часу', refresh: 'Кнопка оновлення', list: 'Список вимкнень (великий)' };
const PRESETS = { system: 'Системна', ocean: 'Океан', forest: 'Ліс', violet: 'Фіолетова', contrast: 'Високий контраст', mono: 'Монохромна' };
const STYLES = { bars: 'Стовпчики', ring: 'Коло (24 години)', none: 'Без графіка' };
const PALETTES = {
    system: { light: ['F2F2F7', '1C1C1E', '636366', '167D36', 'BD2430', '946000', '707078'], dark: ['1C1C1E', 'F5F5F7', 'B0B0B5', '30D158', 'FF6961', 'FFD60A', 'A1A1AA'] },
    ocean: { light: ['EAF3FC', '102840', '4D647A', '087E8B', 'BA382E', '946000', '66768A'], dark: ['102030', 'F2F7FF', 'B1C7DB', '66E0DD', 'FF8C80', 'FFD166', '9BAABB'] },
    forest: { light: ['EDF4EC', '193629', '4F6655', '217A40', 'BA392A', '946000', '69776D'], dark: ['14251E', 'F0F8F0', 'B7CDBA', '9DE7A4', 'FFA38E', 'FFD166', '9BAD9D'] },
    violet: { light: ['F4EFFB', '302044', '6A567C', '087B72', 'B83270', '946000', '766A87'], dark: ['251C35', 'F8F1FF', 'CEBFDE', '76E2D1', 'FF93C2', 'FFD166', 'B0A3C0'] },
    contrast: { light: ['FFFFFF', '000000', '222222', '005C25', 'A00012', '795000', '555555'], dark: ['000000', 'FFFFFF', 'E1E1E1', '78FF9F', 'FF9A9A', 'FFE26A', 'BBBBBB'] },
    mono: { light: ['F2F2F7', '111111', '555555', '111111', '111111', '111111', '777777'], dark: ['161A20', 'FFFFFF', 'D1D5DB', 'FFFFFF', 'FFFFFF', 'FFFFFF', 'B8BCC3'] }
};
const OE = 'https://github.com/yaroslav2901/OE_OUTAGE_DATA';
const DTEK = 'https://github.com/uapowerguardkit/outage-data-ua';
const CHAT = 'https://t.me/OUTAGE_CHAT';
const raw = (repo, file) => `https://raw.githubusercontent.com/${repo}/main/data/${file}.json`;
const mirror = file => ({ kind: 'hourly', url: raw('yaroslav2901/OE_OUTAGE_DATA', file), name: 'OE_OUTAGE_DATA', link: OE });
const dtek = file => ({ kind: 'hourly', url: raw('uapowerguardkit/outage-data-ua', file), name: 'outage-data-ua', link: DTEK });
const yasno = (region, dso) => ({ kind: 'yasno', url: `https://app.yasno.ua/api/blackout-service/public/shutdowns/regions/${region}/dsos/${dso}/planned-outages`, name: 'YASNO', link: 'https://yasno.ua/' });
const REGIONS = [
    ['kyiv', 'Київ', 'ДТЕК Київські електромережі', 'https://www.dtek-kem.com.ua/ua/shutdowns', [yasno(25, 902), dtek('kyiv')]],
    ['kyiv-oblast', 'Київська область', 'ДТЕК Київські регіональні електромережі', 'https://www.dtek-krem.com.ua/ua/shutdowns', [dtek('kyiv-region')]],
    ['vinnytsia', 'Вінницька область', 'Вінницяобленерго', 'https://www.voe.com.ua/', [{ kind: 'hourly', url: raw('vn-progr/gpv-voe-vinnytsia', 'Vinnytsiaoblenerho'), name: 'gpv-voe-vinnytsia', link: 'https://github.com/vn-progr/gpv-voe-vinnytsia' }]],
    ['lutsk', 'Волинська область', 'Волиньобленерго', 'https://energy.volyn.ua/spozhyvacham/perervy-u-elektropostachanni/hrafik-vidkliuchen/', []],
    ['dnipro', 'Дніпропетровська область', 'ДТЕК Дніпровські електромережі', 'https://www.dtek-dnem.com.ua/ua/shutdowns', [yasno(3, 301), dtek('dnipro')]],
    ['dnipro-cek', 'Дніпропетровська область', 'ЦЕК', 'https://cek.dp.ua/', [yasno(3, 303)]],
    ['zhytomyr', 'Житомирська область', 'Житомиробленерго', 'https://www.ztoe.com.ua/', [mirror('Zhytomyroblenergo')]],
    ['uzhhorod', 'Закарпатська область', 'Закарпаттяобленерго', 'https://zakarpat.energy/customers/break-in-electricity-supply/schedule/', [mirror('Zakarpattiaoblenerho')]],
    ['zaporizhzhia', 'Запорізька область', 'Запоріжжяобленерго', 'https://www.zoe.com.ua/outage/', [mirror('Zaporizhzhiaoblenergo')]],
    ['ivano-frankivsk', 'Івано-Франківська область', 'Прикарпаттяобленерго', 'https://oe.if.ua/', [mirror('Prykarpattiaoblenerho'), { kind: 'hourly', url: raw('samokisha/outage-data-if', 'ivano-frankivsk'), name: 'outage-data-if', link: 'https://github.com/samokisha/outage-data-if' }]],
    ['kropyvnytskyi', 'Кіровоградська область', 'Кіровоградобленерго', 'https://kiroe.com.ua/electricity-blackout', ['SvitloKropyvnytskyiMisto','SvitloOleksandriyskohoRaionu'].map(channel=>({kind:'kirovohrad',url:'https://t.me/s/'+channel,name:'Кіровоградобленерго · '+channel,link:'https://t.me/'+channel}))],
    ['lviv', 'Львівська область', 'Львівобленерго', 'https://poweroff.loe.lviv.ua/', [mirror('Lvivoblenerho')]],
    ['mykolaiv', 'Миколаївська область', 'Миколаївобленерго', 'https://off.energy.mk.ua/', [{ kind: 'mykolaiv', name: 'Миколаївобленерго', link: 'https://off.energy.mk.ua/' }]],
    ['odesa', 'Одеська область', 'ДТЕК Одеські електромережі', 'https://www.dtek-oem.com.ua/ua/shutdowns', [dtek('odesa')]],
    ['poltava', 'Полтавська область', 'Полтаваобленерго', 'https://www.poe.pl.ua/', [mirror('Poltavaoblenergo')]],
    ['rivne', 'Рівненська область', 'Рівнеобленерго', 'https://www.roe.vsei.ua/disconnections', [{kind:'rivne',url:'https://www.roe.vsei.ua/disconnections',name:'Рівнеобленерго (сайт)',link:'https://www.roe.vsei.ua/disconnections'},mirror('Rivneoblenergo')]],
    ['sumy', 'Сумська область', 'Сумиобленерго', 'https://www.soe.com.ua/spozhivacham/vidklyuchennya', []],
    ['ternopil', 'Тернопільська область', 'Тернопільобленерго', 'https://www.toe.com.ua/', [mirror('Ternopiloblenerho')]],
    ['kharkiv', 'Харківська область', 'Харківобленерго', 'https://oblenergo.kharkiv.ua/', [mirror('Kharkivoblenerho')]],
    ['khmelnytskyi', 'Хмельницька область', 'Хмельницькобленерго', 'https://hoe.com.ua/', [mirror('Khmelnytskoblenerho')]],
    ['cherkasy', 'Черкаська область', 'Черкасиобленерго', 'https://www.cherkasyoblenergo.com/', [mirror('Cherkasyoblenergo')]],
    ['chernivtsi', 'Чернівецька область', 'Чернівціобленерго', 'https://oblenergo.cv.ua/shutdowns/', [{kind:'chernivtsi',url:'https://oblenergo.cv.ua/shutdowns/',name:'Чернівціобленерго (експериментально)',link:'https://oblenergo.cv.ua/shutdowns/'}]],
    ['chernihiv', 'Чернігівська область', 'Чернігівобленерго', 'https://www.energy.cn.ua/', [mirror('Chernihivoblenergo')]],
    ['donetsk', 'Донецька область', 'ДТЕК Донецькі електромережі', 'https://www.dtek-dem.com.ua/', []],
    ['luhansk', 'Луганська область', 'ЛЕО', null, []],
    ['kherson', 'Херсонська область', 'Херсонобленерго', null, []],
    ['crimea', 'АР Крим', 'Немає підключеного джерела', null, []],
    ['sevastopol', 'Севастополь', 'Немає підключеного джерела', null, []]
].map(([id, region, operator, official, sources]) => ({ id, region, operator, official, sources }));
// CORE: модель даних і чисті функції, незалежні від Scriptable.
const DAY = 1440, MIN = 60000;
const op = id => REGIONS.find(x => x.id === id);
const map = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const own = (x, k) => Object.prototype.hasOwnProperty.call(x, k);
const group = x => typeof x === 'string' && /^[1-9]\d{0,2}(?:\.[1-9]\d?)?$/.test(x);
const grid = x => typeof x === 'string' && x.length === DAY && /^[012?]+$/.test(x);
const requireThat = (v, m) => { if (!v)
    throw Error(m); };
const groups = x => [...new Set(x)].filter(group).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const iso = x => typeof x === 'string' && /T.*(?:Z|[+-]\d\d:\d\d)$/.test(x) && Number.isFinite(Date.parse(x)) ? Date.parse(x) : null;
const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
function clock(ms = Date.now()) { const p = Object.fromEntries(format.formatToParts(new Date(ms)).map(x => [x.type, x.value])); return { day: p.year + '-' + p.month + '-' + p.day, minute: (+p.hour % 24) * 60 + +p.minute }; }
function plus(day, n) { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function instant(day, m) { if (!Number.isInteger(m) || m < 0 || m >= DAY)
    return null; const base = Date.parse(day + 'T00:00:00Z') + m * MIN; if (!Number.isFinite(base))
    return null; const matches = [120, 180].map(x => base - x * MIN).filter(t => { const c = clock(t); return c.day === day && c.minute === m; }); return matches.length === 1 ? matches[0] : null; }
const hh = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const dur = m => [Math.floor(m / 60) ? Math.floor(m / 60) + ' год' : '', m % 60 ? m % 60 + ' хв' : ''].filter(Boolean).join(' ') || '0 хв';
const range = r => hh(r[0]) + '–' + hh(r[1]);
const dateLabel = d => d.slice(8, 10) + '.' + d.slice(5, 7);
const entry = (g, status = 'plan', updated = null) => ({ grid: g, status, updated });
const select = (s, d, g) => { const e = s?.days?.[d]?.[g]; return e && (['waiting', 'emergency'].includes(e.status) || e.status === 'plan' && grid(e.grid)) ? e : null; };
const runList = (g, v) => [...g.matchAll(new RegExp(v + '+', 'g'))].map(m => [m.index, m.index + m[0].length]);
const count = (g, v) => runList(g, v).reduce((a, r) => a + r[1] - r[0], 0);
function segments(g) { const out = []; for (let a = 0; a < DAY;) {
    let b = a + 1;
    while (b < DAY && b % 30 && g[b] === g[a])
        b++;
    out.push([a, b, g[a]]);
    a = b;
} return out; }
function analysis(today, tom, minute) {
    if (today?.status !== 'plan' || !grid(today.grid) || !/[012]/.test(today.grid))
        return null;
    const g = today.grid, state = g[minute], off = runList(g, '1'), t = tom?.status === 'plan' && grid(tom.grid) ? tom.grid : '';
    let target = null, action = null;
    if (state === '0' || state === '1') {
        const all = g + t;
        let end = minute;
        while (end < all.length && all[end] === state)
            end++;
        if (all[end] === (state === '0' ? '1' : '0')) {
            target = end;
            action = state === '0' ? 'outage' : 'restore';
        }
    }
    const next = off.find(r => r[0] > minute) || null;
    const future = g.slice(minute);
    let nextText = next ? 'Наступне вимкнення: ' + range(next) : /[?2]/.test(future) ? 'Наступне вимкнення невідоме' : 'Більше вимкнень сьогодні не заплановано';
    if (next && /[?2]/.test(g.slice(minute, next[0])))
        nextText = 'Планове вимкнення: ' + range(next);
    const untilEnd = state === '0' && /^0+$/.test(future);
    return { state, off, target, action, untilEnd, nextText, total: count(g, '1'), possible: count(g, '2'), unknown: g.includes('?') };
}
const base = (days, updated = null, warning = '', sourceError = false) => ({ days, groups: groups(Object.values(days).flatMap(Object.keys)), updated, warning, sourceError });
const codes = { yes: '00', no: '11', first: '10', second: '01', maybe: '22', mfirst: '20', msecond: '02' };
function hourly(obj) {
    requireThat(map(obj?.fact) && (map(obj.fact.data) || Array.isArray(obj.fact.data) && !obj.fact.data.length), 'Невідомий формат погодинного графіка');
    const days = {};
    for (const [k, rows] of Object.entries(obj.fact.data)) {
        requireThat(/^\d{10}$/.test(k) && map(rows), 'Некоректна дата або черги');
        const time = +k * 1000, c = clock(time), u = new Date(time);
        requireThat(c.minute === 0 || u.getUTCHours() === 0 && u.getUTCMinutes() === 0 && u.getUTCSeconds() === 0, 'Некоректна межа доби');
        requireThat(!own(days, c.day), 'Дубль доби');
        const d = days[c.day] = {};
        for (const [name, h] of Object.entries(rows)) {
            const q = name.slice(3);
            if (!name.startsWith('GPV') || !group(q) || !map(h))
                continue;
            d[q] = entry(Array.from({ length: 24 }, (_, i) => { const v = own(codes, h[i + 1]) ? codes[h[i + 1]] : '??'; return v[0].repeat(30) + v[1].repeat(30); }).join(''));
        }
    }
    const warning = typeof obj.attention === 'string' ? obj.attention : obj.attention?.text;
    return base(days, iso(obj.lastUpdated), typeof warning === 'string' ? warning.slice(0, 1000) : '', obj.lastUpdateStatus?.ok === false);
}
function intervals(slots, types) { const a = Array(DAY).fill('?'), seen = new Uint8Array(DAY); for (const s of slots) {
    requireThat(Number.isInteger(s.start) && Number.isInteger(s.end) && s.start >= 0 && s.end <= DAY && s.start < s.end, 'Некоректний інтервал');
    for (let i = s.start; i < s.end; i++) {
        requireThat(!seen[i], 'Перетин інтервалів');
        seen[i] = 1;
        a[i] = own(types, s.type) ? types[s.type] : '?';
    }
} return a.join(''); }
function parseYasno(obj) { requireThat(map(obj), 'Невідомий формат YASNO'); const days = {}; for (const [q, row] of Object.entries(obj)) {
    if (!group(q) || !map(row))
        continue;
    for (const part of ['today', 'tomorrow']) {
        const x = row[part], d = x?.date?.slice?.(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(d || ''))
            continue;
        const dest = days[d] || (days[d] = {});
        requireThat(!own(dest, q), 'Дубль доби');
        const stamp = iso(row.updatedOn);
        let e = entry(null, 'waiting', stamp);
        if (x.status === 'EmergencyShutdowns')
            e = entry(null, 'emergency', stamp);
        else if (x.status === 'NoOutages' && (!Array.isArray(x.slots) || x.slots.every(z => z.type === 'NotPlanned')))
            e = entry('0'.repeat(DAY), 'plan', stamp);
        else if (x.status === 'ScheduleApplies' && Array.isArray(x.slots) && x.slots.length) {
            try {
                e = entry(intervals(x.slots, { NotPlanned: '0', Definite: '1', Possible: '2', Probable: '2' }), 'plan', stamp);
            }
            catch (_) { }
        }
        dest[q] = e;
    }
} return base(days); }
function mykolaiv(queues, slots, plans) { requireThat([queues, slots, plans].every(Array.isArray), 'Некоректні довідники'); const names = new Map(queues.filter(x => group(x.name) && Number.isInteger(x.id)).map(x => [x.id, x.name])); const toMin = s => typeof s === 'string' && /^\d\d:\d\d:00$/.test(s) && +s.slice(0, 2) <= 24 && +s.slice(3, 5) < 60 ? +s.slice(0, 2) * 60 + +s.slice(3, 5) : NaN; const times = new Map(); for (const x of slots) {
    const a = toMin(x.start), rawEnd = toMin(x.end), b = rawEnd === 0 && a > 0 ? 1440 : rawEnd;
    if (a >= 0 && b === a + 30 && b <= DAY)
        times.set(x.id, [a, b]);
} requireThat(names.size && times.size === 48, 'Неповний довідник'); const days = {}; for (const p of plans) {
    const time = iso(p.from);
    if (time === null || !Array.isArray(p.series))
        continue;
    const day = clock(time).day;
    requireThat(!own(days, day), 'Дубль доби');
    const by = Object.fromEntries([...names.values()].map(q => [q, []]));
    for (const x of p.series) {
        const q = names.get(x.outage_queue_id), t = times.get(x.time_series_id);
        if (q && t)
            by[q].push({ start: t[0], end: t[1], type: x.type });
    }
    days[day] = Object.fromEntries(Object.entries(by).map(([q, x]) => [q, entry(intervals(x, { OFF: '1', SURE_OFF: '1', PROBABLY_OFF: '2', ENABLE: '0' }))]));
} return base(days); }
function emergency(s) { return typeof s === 'string' && /екстрен|аварійн/i.test(s) && /графік.{0,70}не (?:ді[єю]|застосов|актуальн)|(?:застосовано|діють|введено).{0,40}(?:екстрен|аварійн)/i.test(s); }
function health(s, d, q, now, issue) { const e = select(s, d, q), stamp = e?.updated ?? s?.updated; const stale = Number.isFinite(stamp) && (now - stamp > 36 * 60 * MIN || stamp - now > 10 * MIN); const cache = !!issue || e?.cached === true || !Number.isFinite(s?.fetchedAt) || now - s.fetchedAt > 60 * MIN || s.fetchedAt > now; return { stale, cache, unknown: e?.status === 'plan' && e.grid.includes('?'), publishedAt: Number.isFinite(stamp) ? stamp : null }; }
const key = p => p.id + '|' + p.group;
function param(v) { const parts = String(v || '').trim().split('|'); if (parts.length === 1 && group(parts[0]))
    return { id: 'uzhhorod', group: parts[0] }; if (parts.length === 2 && op(parts[0]) && group(parts[1]))
    return { id: parts[0], group: parts[1] }; if (parts.length === 3 && op(parts[0]) && group(parts[2]) && !/ukrzaliznytsia|zaliznyts/i.test(parts[1]))
    return { id: parts[0] === 'dnipro' && /cek|tsek/i.test(parts[1]) ? 'dnipro-cek' : parts[0], group: parts[2] }; return null; }
const hex = v => typeof v === 'string' && /^#?[0-9a-f]{6}$/i.test(v) ? v.replace('#', '').toUpperCase() : null;
function settings(x = {}) { x=map(x)?x:{}; const out = { id: op(x.id) ? x.id : 'uzhhorod', group: group(x.group) ? x.group : '5.2', minutes: REFRESH.includes(x.minutes) ? x.minutes : 20, theme: ['auto', 'light', 'dark'].includes(x.theme) ? x.theme : 'auto', preset: own(PRESETS, x.preset) ? x.preset : 'system', chart: x.chart === 'mono' ? 'mono' : 'color', style: own(STYLES, x.style) ? x.style : 'bars', size: own(FAMILIES, x.size) ? x.size : 'medium', contrast: x.contrast !== false, custom: {}, visible: {} }; for (const k of ['0', '1', '2', '?'])
    if (hex(x.custom?.[k]))
        out.custom[k] = hex(x.custom[k]); for (const k of Object.keys(PARTS))
    out.visible[k] = x.visible?.[k] !== false; return out; }
function prefs(x = {}) { x=map(x)?x:{}; return { repo: repo(x.repo) || '', autoCheck: x.autoCheck === true, calendarCleanup:x.calendarCleanup===true, profiles: (Array.isArray(x.profiles) ? x.profiles : []).filter(p => p && op(p.id) && group(p.group) && typeof p.name === 'string' && p.name.trim()).filter((p, i, a) => a.findIndex(z => key(z) === key(p)) === i).slice(0, 8).map(p => ({ id: p.id, group: p.group, name: p.name.trim().slice(0, 40) })), alerts: map(x.alerts) ? x.alerts : {}, looks: validPreferences(x.looks), calendars: Object.fromEntries(Object.entries(map(x.calendars)?x.calendars:{}).filter(([k,v])=>param(k)&&key(param(k))===k&&typeof v==='string'&&v.length<200).slice(0,8)) }; }
function repo(x) { const s = String(x || '').trim().replace(/^https:\/\/github\.com\//i, '').replace(/\/$/, ''); return /^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9_.-]{1,100}$/i.test(s) && !s.endsWith('/.') && !s.endsWith('/..') ? s : null; }
function newer(v) { const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(v || ''); if (!m)
    return false; const b = VERSION.split('.').map(Number); for (let i = 0; i < 3; i++)
    if (+m[i + 1] !== b[i])
        return +m[i + 1] > b[i]; return false; }
function reminders(s, p, now, lead, issue) { if (![15, 30, 60].includes(lead) || s?.warning)
    return []; const day = clock(now).day, out = []; for (const d of [day, plus(day, 1)]) {
    const e = select(s, d, p.group), h = health(s, d, p.group, now, issue);
    if (e?.status !== 'plan' || h.cache || h.stale || h.unknown)
        continue;
    for (const [a, b] of runList(e.grid, '1')) {
        if (a === 0 && select(s, plus(d, -1), p.group)?.grid?.[1439] !== '0')
            continue;
        const at = instant(d, a);
        if (at === null || at - now > 24 * 60 * MIN || at - lead * MIN <= now + 1000)
            continue;
        out.push({ day: d, a, b, fire: at - lead * MIN });
    }
} return out.slice(0, 12); }

const cleanHTML = v => v.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<\/(?:p|div|li)>|<br\s*\/?>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;|&#160;|&#xA0;/gi,' ').replace(/&ndash;|&#8211;/gi,'–').replace(/&mdash;|&#8212;/gi,'—').trim();
function localDay(v) { const m=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(v); if(!m) return null; const d=m[3]+'-'+m[2]+'-'+m[1]; try { return plus(d,0)===d?d:null; } catch (_) {return null;} }
function intervalCell(v, stamp) {
    const t=v.trim(); if (/^очікується$/i.test(t)) return entry(null,'waiting',stamp);
    if (/^(?:[-–—]|без відключень|без вимкнень|не заплановано)$/i.test(t)) return entry('0'.repeat(DAY),'plan',stamp);
    const matches=[...t.matchAll(/(\d{1,2}):(\d{2})\s*[-–—]\s*(\d{1,2}):(\d{2})/g)];
    if(!matches.length || t.replace(/\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2}/g,'').replace(/[\s,;]+/g,'')) return entry('?'.repeat(DAY),'plan',stamp);
    const a=Array(DAY).fill('0'); for(const m of matches){const x=+m[1]*60 + +m[2], y0=+m[3]*60 + +m[4], y=y0===0&&x>0?DAY:y0; if(+m[2]>=60||+m[4]>=60||x>=y||y>DAY||a.slice(x,y).includes('1')) return entry('?'.repeat(DAY),'plan',stamp); a.fill('1',x,y);} return entry(a.join(''),'plan',stamp);
}
function parseRivne(html) {
    const text=cleanHTML(html), m=/Оновлено\s*:\s*(\d\d\.\d\d\.\d{4})\s+(\d\d):(\d\d)/i.exec(text), stamp=m&&localDay(m[1])?instant(localDay(m[1]),+m[2]*60 + +m[3]):null;
    const days={}; for(const table of html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/gi)) {
      const rows=[...table[1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(r=>[...r[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(c=>cleanHTML(c[1])));
      const head=rows.find(r=>r.length===13&&/^підчерга$/i.test(r[0])&&r.slice(1).every((q,i)=>q===String(Math.floor(i/2)+1)+'.'+String(i%2+1))); if(!head) continue;
      for(const row of rows){const d=localDay(row[0]); if(!d||row.length!==13)continue; requireThat(!days[d],'Дубль дати Рівне'); days[d]=Object.fromEntries(head.slice(1).map((q,i)=>[q,intervalCell(row[i+1],stamp)]));}
    } requireThat(Object.keys(days).length,'Таблиця Рівне недоступна'); return {days,groups:groups(Object.values(days).flatMap(Object.keys)),updated:stamp,warning:null};
}
function parseChernivtsi(html) {
    const head=/<div\b[^>]*\bid=["']gsv_t["'][^>]*>([\s\S]*?)<\/div>/i.exec(html); requireThat(head,'Немає дати Чернівців');
    const dates=[...cleanHTML(head[1].replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi,'')).matchAll(/\d\d\.\d\d\.\d{4}/g)].map(x=>localDay(x[0])).filter(Boolean); requireThat(dates.length===1,'Неоднозначна дата Чернівців');
    const rows={}; const starts=[...html.matchAll(/<div\b[^>]*\bid=["']inf(\d+)["'][^>]*>/gi)];
    for(let i=0;i<starts.length;i++){const n=+starts[i][1]; if(n<1||n>12)continue; const chunk=html.slice(starts[i].index+starts[i][0].length,starts[i+1]?.index??html.length); const tokens=[...chunk.matchAll(/>\s*(мз|в|з)\s*</gi)].map(m=>({'в':'1','з':'0','мз':'2'}[m[1].toLowerCase()])); const q=String(n); requireThat(!rows[q],'Дубль групи Чернівців'); if(tokens.length===48) rows[q]=entry(tokens.map(x=>x.repeat(30)).join('')); else rows[q]=entry(null,'waiting'); }
    requireThat(Object.keys(rows).length===12&&Object.values(rows).some(x=>x.status==='plan'),'Невідомий формат Чернівців'); return {days:{[dates[0]]:rows},groups:groups(Object.keys(rows)),updated:null,warning:null};
}
// Public Telegram preview. Accept only dated plan posts; unknown or missing rows stay unknown.
function parseKirovohrad(html) {
    const blocks=html.split(/<div\b[^>]*class=["'][^"']*\btgme_widget_message_wrap\b[^"']*["'][^>]*>/gi).slice(1);
    requireThat(blocks.length,'Не знайдено дописів Кіровоградобленерго');
    const days={}, newest={};
    const expected=Array.from({length:12},(_,i)=>`${Math.floor(i/2)+1}.${i%2+1}`);
    for(const block of blocks){
        const msg=/<div\b[^>]*class=["'][^"']*\btgme_widget_message_text\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i.exec(block);
        const time=/<time\b[^>]*datetime=["']([^"']+)["']/i.exec(block), stamp=iso(time?.[1]);
        if(!msg||!Number.isFinite(stamp))continue;
        const body=cleanHTML(msg[1]).replace(/&quot;|&#34;/g,'"');
        if(!/графік[а-яіїєґ]*\s+погодинних\s+відключень|\(ГПВ\)/iu.test(body)||/попередній прогноз|прогнозовано/i.test(body))continue;
        const head=body.split(/Черга\s+\d/i)[0];
        const m=/(?:^|\n)\s*(?:На\s+)?(\d\d\.\d\d\.\d{4})\s+за\s+розпорядженням/i.exec(head)||/Укренерго[»”"\s]+(\d\d\.\d\d\.\d{4})\s+(?:буде|внесено)/i.exec(head);
        const d=m&&localDay(m[1]);if(!d||d<plus(clock(stamp).day,-1)||d>plus(clock(stamp).day,1)||stamp<(newest[d]??-Infinity))continue;
        const rows=Object.fromEntries(expected.map(q=>[q,entry('?'.repeat(DAY),'plan',stamp)]));
        const seen=new Set();
        for(const line of body.split('\n')){
            const a=/^\s*Черга\s+([1-6]\.[12])\s*:\s*(.*?)\s*$/i.exec(line); if(!a)continue;
            const q=a[1],v=a[2]; if(seen.has(q)){rows[q]=entry('?'.repeat(DAY),'plan',stamp);continue;}seen.add(q);
            // Hours without minutes are common; reject anything outside the complete interval grammar.
            const normal=v.replace(/(?<![\d:])(\d{1,2})(?![\d:])(?=\s*[-–—]|\s*[,;]|\s*$)/g,'$1:00');
            rows[q]=intervalCell(normal,stamp);
        }
        if(emergency(body)){for(const q of expected)rows[q]=entry(null,'emergency',stamp);}
        else if(/(?:застосування|дію)\s+графік\S*[^\n]{0,80}скасовано/i.test(head)&&!seen.size){for(const q of expected)rows[q]=entry('0'.repeat(DAY),'plan',stamp);}
        else if(!seen.size){for(const q of expected)rows[q]=entry(null,'waiting',stamp);}
        newest[d]=stamp;days[d]=rows;
    }
    requireThat(Object.keys(days).length,'Немає датованого графіка Кіровоградобленерго');
    return base(days,Math.max(...Object.values(newest)));
}
// Only project-owned local files are eligible for cleanup. Scriptable fileSize is in KB.
const CACHE_LIMIT_KB=5000, DAY_MS=86400000;
function storageKind(name){
    if(/^(?:settings|features|maintenance|reset)\.json(?:\.bak)?$/.test(name))return 'settings';
    if(/^(?:history|changes|plan|baseline)-[a-z0-9-]+-\d+(?:\.\d+)?\.json(?:\.bak)?$/.test(name))return 'history';
    if(/^(?:source-[a-z0-9-]+|mykolaiv-dict|release-check|cal-sync-[a-z0-9.-]+)\.json(?:\.bak)?$/.test(name))return 'cache';
    if(/^[a-z0-9.-]+\.json\.\d+-[a-z0-9]+\.tmp$/.test(name))return 'temp';
    return 'other';
}
function evictionPlan(files,now,limit=CACHE_LIMIT_KB){
    const disposable=files.filter(x=>['cache','history','temp'].includes(storageKind(x.name)));
    const remove=new Set(disposable.filter(x=>Number.isFinite(x.modified)&&now-x.modified>=(storageKind(x.name)==='temp'?DAY_MS:7*DAY_MS)).map(x=>x.name));
    let size=disposable.filter(x=>!remove.has(x.name)).reduce((a,x)=>a+(Number.isFinite(x.kb)?x.kb:0),0);
    // Never evict an in-progress temporary write; stale temporary files were removed above.
    for(const x of disposable.filter(x=>!remove.has(x.name)&&storageKind(x.name)!=='temp').sort((a,b)=>(a.modified??0)-(b.modified??0)||a.name.localeCompare(b.name))){if(size<=limit)break;remove.add(x.name);size-=Number.isFinite(x.kb)?x.kb:0;}
    for(const x of disposable){if(remove.has(x.name)&&/^source-.*\.json$/.test(x.name)&&!x.name.includes('-attempt.json')){const stem=x.name.slice(0,-5);for(const suffix of ['.json.bak','-attempt.json','-attempt.json.bak'])if(files.some(y=>y.name===stem+suffix))remove.add(stem+suffix);}}
    return [...remove];
}
function trimHistory(value,day){return (Array.isArray(value)?value:[]).filter(x=>map(x)&&typeof x.day==='string'&&x.day>=plus(day,-6)&&x.day<=day&&Number.isFinite(x.at)&&Array.isArray(x.before)&&Array.isArray(x.after)).slice(-40);}
function ownedCalendarEvent(e,profile=null){const m=/^svitlo\.ua\/calendar\/([a-z0-9-]+\|\d+(?:\.\d+)?)\/(\d{4}-\d{2}-\d{2})\/(\d+)-(\d+)(?:\n|$)/.exec(e?.notes||'');return !!(m&&param(m[1])&&key(param(m[1]))===m[1]&&(!profile||m[1]===profile)&&e.title==='Планове вимкнення · '+param(m[1]).group&&+m[3]<+m[4]&&+m[4]<=DAY);}

const APPEARANCE=['theme','preset','chart','style','size','contrast','custom','visible'];
const appearanceOf=x=>{const a=settings(x);return Object.fromEntries(APPEARANCE.map(k=>[k,a[k]]));};
function validPreferences(x) { const out={}; if(!map(x))return out; for(const [k,v] of Object.entries(x).slice(0,32)) if(param(k)&&key(param(k))===k&&map(v))out[k]=appearanceOf(v); return out; }
function backupData(s,f){return {format:'svitlo-settings',schema:1,settings:settings(s),features:{...prefs(f),calendars:{},alerts:{},autoCheck:false,calendarCleanup:false}};}
function parseBackup(text){requireThat(typeof text==='string'&&text.length<=100000,'Завелика резервна копія'); const b=JSON.parse(text); requireThat(b?.format==='svitlo-settings'&&b.schema===1&&map(b.settings)&&op(b.settings.id)&&group(b.settings.group)&&map(b.features),'Некоректна резервна копія'); const f=prefs(b.features); f.calendars={}; f.autoCheck=false; f.calendarCleanup=false; f.alerts={}; return {settings:settings(b.settings),features:f};}
function calendarPlan(s,p,now,issue){const day=clock(now).day, out={}; if(issue||s?.warning)return out; for(const d of [day,plus(day,1)]) { const e=select(s,d,p.group),h=health(s,d,p.group,now,issue); if(e?.status!=='plan'||h.cache||h.stale||h.unknown||e.grid.includes('2'))continue; const list=[]; let valid=true; for(const [a,b] of runList(e.grid,'1')){const start=instant(d,a),end=b===DAY?instant(plus(d,1),0):instant(d,b); if(start===null||end===null||end<=start){valid=false;break;} if(end>now)list.push({day:d,a,b,start,end});} if(valid)out[d]=list;} return out;}
function restorationReminders(s,p,now,issue){const result=[];for(const list of Object.values(calendarPlan(s,p,now,issue)))for(const x of list){if(x.b===DAY||x.end<=now+1000||x.end-now>DAY*MIN)continue;result.push({...x,fire:x.end});}return result.slice(0,12);}
function historyUpdate(old,d,at,source,before,after){const history=(Array.isArray(old)?old:[]).filter(x=>map(x)&&typeof x.day==='string'&&x.day>=plus(d,-6)&&x.day<=d&&Number.isFinite(x.at)); if(before===after)return history.slice(-40); return [...history,{day:d,at,source,before:runList(before,'1'),after:runList(after,'1')}].slice(-40);}

// END_CORE
// RUNTIME: Scriptable storage, network and UI.
async function main() {
    const fm = FileManager.local(), root = fm.joinPath(fm.documentsDirectory(), 'Svitlo-UA-v6'), legacy = fm.joinPath(fm.documentsDirectory(), 'Svitlo-UA-v5');
    if (!fm.fileExists(root))
        fm.createDirectory(root, true);
    const path = n => fm.joinPath(root, n + '.json');
    const read = p => { try {
        return JSON.parse(fm.readString(p));
    }
    catch (_) {
        return null;
    } };
    const get = n => read(path(n));
    let storageDirty=false;
    // Keep an intact backup when a write is interrupted; never overwrite legacy settings.
    const put = (n, v) => { const p = path(n), body = JSON.stringify(v); try {
        if (fm.fileExists(p) && fm.readString(p) === body)
            return;
    }
    catch (_) { } const tmp = p + '.' + Date.now() + '-' + Math.random().toString(36).slice(2) + '.tmp', bak = p + '.bak'; fm.writeString(tmp, body); if (fm.fileExists(p)) {
        if (fm.fileExists(bak))
            fm.remove(bak);
        fm.copy(p, bak);
        fm.remove(p);
    } fm.move(tmp, p); if(['cache','history','temp'].includes(storageKind(n+'.json')))storageDirty=true; };
    // A valid saved region AND queue, not merely an existing JSON file, mean setup is complete.
    const current = get('settings'), backup = read(path('settings') + '.bak');
    const validSelection = x => map(x) && !!op(x.id) && group(x.group);
    const hadCurrent = fm.fileExists(path('settings')) || fm.fileExists(path('settings') + '.bak');
    const old = !hadCurrent && !get('reset') ? read(fm.joinPath(legacy, 'settings.json')) : null;
    const legacyId = map(old) && op(old.id) ? old.id : map(old) && !old.id && op(old.region) && !/ukrzaliznytsia|zaliznyts/i.test(old.operator || '') ? (old.region === 'dnipro' && /cek|tsek/i.test(old.operator || '') ? 'dnipro-cek' : old.region) : null;
    const legacySelection = legacyId && group(old.group) ? { ...old, id: legacyId } : null;
    const saved = validSelection(current) ? current : validSelection(backup) ? backup : legacySelection;
    let configured = !!saved, s = settings(saved || {}), f = prefs(get('features') || read(path('features') + '.bak') || (!get('reset') ? read(fm.joinPath(legacy, 'features.json')) : null) || {});
    const save = () => { put('settings', s); configured = true; }, savePrefs = () => put('features', f);
    if (saved && !validSelection(current))
        save();
    if (!get('features') && (read(path('features')+'.bak') || (!get('reset') && read(fm.joinPath(legacy, 'features.json')))))
        savePrefs();
    // Storage housekeeping is local, bounded, and never deletes arbitrary Scriptable files.
    const listFiles = (dir=root) => {
        if(!fm.fileExists(dir))return [];
        return fm.listContents(dir).filter(n=>!n.includes('/')&&!fm.isDirectory(fm.joinPath(dir,n))).map(name=>{const file=fm.joinPath(dir,name), date=fm.modificationDate(file), kb=fm.fileSize(file);return {name,file,kb:Number.isFinite(kb)?kb:null,modified:date instanceof Date?date.getTime():null};});
    };
    const drop = file => {if(fm.fileExists(file))fm.remove(file);};
    const legacyRoots=['Svitlo-UA-v5','Svitlo-Ukraine-v4','Svitlo-Zakarpattia-v2'].map(n=>fm.joinPath(fm.documentsDirectory(),n));
    const clearLegacy=()=>{for(const dir of legacyRoots)if(fm.fileExists(dir)&&fm.isDirectory(dir))fm.remove(dir);};
    const enforceBudget = () => {const files=listFiles();for(const name of evictionPlan(files,Date.now()))drop(fm.joinPath(root,name));};
    const removeKind = kind => {for(const x of listFiles())if(storageKind(x.name)===kind)drop(x.file);};
    function pruneStorage(){
        const day=clock().day;
        for(const x of listFiles()){
            if(/^history-.*\.json(?:\.bak)?$/.test(x.name)){
                const old=read(x.file), kept=trimHistory(old,day);
                if(!kept.length)drop(x.file);
                else if(JSON.stringify(old)!==JSON.stringify(kept))fm.writeString(x.file,JSON.stringify(kept));
            }else if(/^source-.*\.json(?:\.bak)?$/.test(x.name)&&!x.name.includes('-attempt.json')){
                const old=read(x.file);if(!map(old?.days))continue;
                const days=Object.fromEntries(Object.entries(old.days).filter(([d])=>d>=plus(day,-1)&&d<=plus(day,1)));
                if(!Object.keys(days).length){drop(x.file);continue;}
                if(Object.keys(days).length!==Object.keys(old.days).length){old.days=days;old.groups=groups(Object.values(days).flatMap(Object.keys));fm.writeString(x.file,JSON.stringify(old));}
            }
        }
        enforceBudget();
    }
    async function purgeCalendar(profile, all=false, cursors={}){
        const ids=[...new Set(Object.entries(f.calendars).filter(([k])=>!profile||k===profile).map(([,id])=>id))];
        if(!ids.length)return 0;
        const calendars=(await Calendar.forEvents()).filter(c=>ids.includes(c.identifier)&&c.allowsContentModifications);
        requireThat(calendars.length===ids.length,'Не всі обрані календарі доступні. Надайте доступ або відновіть календар.');
        const now=Date.now(), d=clock(now).day, cutoff=instant(plus(d,-6),0), end=instant(plus(d,2),0);
        let removed=0;
        // Calendar integration first appeared in 2026. Keep future and recent entries during routine cleanup.
        for(const cal of calendars){const from=all?Date.UTC(2026,0,1):Math.max(Date.UTC(2026,0,1),Number.isFinite(cursors[cal.identifier])?Math.min(cursors[cal.identifier],cutoff)-DAY_MS:Date.UTC(2026,0,1));for(let year=new Date(from).getUTCFullYear();year<=Number(clock(all?end:cutoff).day.slice(0,4));year++){
            const a=Math.max(from,Date.parse(year+'-01-01T00:00:00Z')),b=Math.min(Date.parse((year+1)+'-01-01T00:00:00Z'),all?end:cutoff);
            if(b<=a)continue;
            const events=await CalendarEvent.between(new Date(a),new Date(b),[cal]);
            for(const e of events)if(ownedCalendarEvent(e,profile)&&(all||e.endDate.getTime()<=cutoff)){await e.remove();removed++;}
        }if(!all)cursors[cal.identifier]=cutoff;}return removed;
    }
    async function maintenance(force=false){
        const day=clock().day,old=get('maintenance')||{};if(!force&&old.day===day)return true;
        try{pruneStorage();const cursors={};for(const id of new Set(Object.values(f.calendars)))if(Number.isFinite(old.cursors?.[id]))cursors[id]=old.cursors[id];let ok=true;if(f.calendarCleanup&&Object.keys(f.calendars).length){try{await purgeCalendar(null,false,cursors);}catch(e){ok=false;console.log('Очищення календаря: '+String(e));}}
            put('maintenance',{day,cursors});return ok;
        }catch(e){console.log('Очищення: '+String(e));return false;}
    }
    async function destructive(title,message,label){const a=new Alert();a.title=title;a.message=message;a.addDestructiveAction(label);a.addCancelAction('Скасувати');return await a.presentAlert()===0;}
    async function factoryReset(){
        if(!await destructive('Повне скидання «Світло»','Буде видалено налаштування, профілі, графіки, історію та нагадування. Код і самі віджети залишаться. Позначені події підключених календарів та локальні дані попередніх версій також буде видалено.','Продовжити скидання'))return;
        if(await input('Підтвердження скидання','','Введіть СКИНУТИ')!=='СКИНУТИ')return notice('Скасовано','Дані не змінено.');
        if(!await destructive('Видалити всі дані «Світло»?','Цю дію не можна скасувати.','Скинути всі налаштування'))return;
        // Abort on permission failures before touching preferences. Only our notification identifiers.
        await purgeCalendar(null,true);
        const ids=(await Notification.allPending()).filter(n=>typeof n.identifier==='string'&&/^svitlo\.ua\.v[56]\./.test(n.identifier)).map(n=>n.identifier);
        if(ids.length)await Notification.removePending(ids);
        // Persist reset marker first, so older settings are never silently imported again.
        put('reset',{at:Date.now()});
        for(const x of listFiles())if(storageKind(x.name)!=='other'&&!/^reset\.json(?:\.bak)?$/.test(x.name))drop(x.file);
        // Explicit reset includes only the three known legacy data directories.
        clearLegacy();
        s=settings();f=prefs();configured=false;
        await notice('Скидання завершено','Запустіть скрипт повторно, щоб вибрати регіон і чергу. Якщо у віджета вказано Parameter, очистіть його вручну. Файли самих скриптів та резервна копія коду не видалені. Події раніше від’єднаних календарів можуть залишитися.');
    }
    async function storageMenu(){
        const files=listFiles(), sums={settings:0,history:0,cache:0,temp:0,other:0};
        for(const x of files)sums[storageKind(x.name)]+=x.kb??0;
        const kb=x=>x>=1000?(x/1000).toFixed(2)+' МБ':x.toFixed(1)+' КБ';
        const codePath=typeof module!=='undefined'?module.filename:null;let codeKB=null;try{if(codePath){const manager=[fm,FileManager.iCloud()].find(x=>x.fileExists(codePath));if(manager&&typeof manager.fileSize==='function')codeKB=manager.fileSize(codePath);}}catch(_){}
        const legacyKB=legacyRoots.flatMap(dir=>listFiles(dir)).reduce((x,y)=>x+(y.kb??0),0);
        const a=new Alert();a.title='Сховище «Світло»';a.message='Локальні дані поточної версії: '+kb(Object.values(sums).reduce((x,y)=>x+y,0))+'\nКеш: '+kb(sums.cache)+'\nІсторія: '+kb(sums.history)+'\nНалаштування: '+kb(sums.settings)+'\nІнше та тимчасове: '+kb(sums.other+sums.temp)+'\nКод: '+(Number.isFinite(codeKB)?kb(codeKB):'невідомо')+'\nДані старих версій: '+kb(legacyKB)+'\nАвтоочищення: щодня під час запуску. Ліміт кешу й історії: 5 МБ. Код і старі версії поза лімітом.';
        a.addAction('Очистити зараз (за терміном)');a.addAction('Очищення календаря · '+(f.calendarCleanup?'увімкнено':'вимкнено'));a.addDestructiveAction('Очистити кеш');a.addDestructiveAction('Очистити історію');a.addDestructiveAction('Скинути всі налаштування');a.addDestructiveAction('Видалити дані старих версій');a.addCancelAction('Закрити');
        const i=await a.presentAlert();
        if(i===0){const ok=await maintenance(true);return notice('Сховище',ok?'Очищення завершено.':'Не все вдалося очистити. Перевірте доступ до календаря та сховища.');}
        if(i===1){if(!f.calendarCleanup&&!(await choose('Автоочищення календаря',['Увімкнути'],'Позначені події «Світло» старші за 7 календарних днів видалятимуться. Інші події не змінюються.')===0))return;f.calendarCleanup=!f.calendarCleanup;savePrefs();if(f.calendarCleanup&&!await maintenance(true))return notice('Календар','Не вдалося завершити очищення. Перевірте доступ.');return;}
        if(i===2&&await destructive('Очистити кеш?','Новий графік буде завантажено при наступному запуску. Налаштування збережуться.','Очистити кеш')){removeKind('cache');return notice('Сховище','Кеш очищено.');}
        if(i===3&&await destructive('Очистити історію?','Попередні зміни графіків буде видалено.','Очистити історію')){removeKind('history');return notice('Сховище','Історію очищено.');}
        if(i===4)return factoryReset();
        if(i===5&&await destructive('Видалити старі дані?','Буде видалено локальні каталоги даних версій 2–5. Налаштування 6.x та файли скриптів залишаться. Якщо користуєтесь старими версіями, скасуйте дію.','Видалити старі дані')){if(!configured)return notice('Сховище','Спочатку налаштуйте поточну версію.');savePrefs();clearLegacy();return notice('Сховище','Дані старих версій видалено.');}
    }
    await maintenance();
    const route = (p, action = 'menu', fixed = false) => 'scriptable:///run?scriptName=' + encodeURIComponent(Script.name()) + '&svAction=' + action + '&svParam=' + encodeURIComponent(key(p)) + '&svFixed=' + (fixed ? '1' : '0');
    const request = async (url, asText = false) => { const r = new Request(url); r.timeoutInterval = 12; r.headers = { 'Accept': asText ? (url.includes('github.com/')?'application/octet-stream':'text/html') : 'application/json', 'User-Agent': 'Svitlo-Scriptable/' + VERSION }; const text = await r.loadString(); requireThat(r.response?.statusCode === 200, 'HTTP ' + r.response?.statusCode); requireThat(typeof text === 'string' && text.length < 2500000, 'Завелика відповідь'); return asText ? text : JSON.parse(text); };
    async function fetch(src) { if(src.kind==='kirovohrad')return parseKirovohrad(await request(src.url,true)); if (src.kind === 'rivne') return parseRivne(await request(src.url,true)); if(src.kind==='chernivtsi'){const first=parseChernivtsi(await request(src.url,true)); try{const second=parseChernivtsi(await request(src.url+'?next',true)); for(const [d,rows] of Object.entries(second.days)) if(!first.days[d])first.days[d]=rows;}catch(_){} return first;} if (src.kind === 'hourly')
        return hourly(await request(src.url)); if (src.kind === 'yasno')
        return parseYasno(await request(src.url)); if (src.kind === 'mykolaiv') {
        const b = 'https://off.energy.mk.ua/api/';
        let d = get('mykolaiv-dict');
        if (!d || Date.now() - d.at > 86400000 || !Array.isArray(d.queues) || !Array.isArray(d.slots)) {
            d = { at: Date.now(), queues: await request(b + 'outage-queue/by-type/3'), slots: await request(b + 'schedule/time-series') };
            put('mykolaiv-dict', d);
        }
        return mykolaiv(d.queues, d.slots, await request(b + 'v2/schedule/active'));
    } throw Error('Невідоме джерело'); }
    const snapshotOK = x => map(x?.days) && Array.isArray(x.groups) && Number.isFinite(x.fetchedAt);
    function merge(old, newer, now) {
        const today = clock(now).day, days = {};
        for (const d of [plus(today, -1), today, plus(today, 1)]) {
            const rows = newer.days[d], prior = old?.days?.[d];
            if (d < today) {
                if (rows || prior)
                    days[d] = rows || prior;
                continue;
            }
            if (rows || prior) {
                days[d] = { ...rows };
                for (const [q, e] of Object.entries(prior || {})) {
                    if (!own(days[d], q))
                        days[d][q] = { ...e, updated: e.updated ?? old.updated, cached: true };
                }
            }
        }
        return { ...newer, days, groups: groups(Object.values(days).flatMap(Object.keys)) };
    }
    async function source(p, src, index, force) {
        const name = 'source-' + p.id + '-' + (src.kind==='rivne'||src.kind==='chernivtsi'?src.kind:p.id==='rivne'?0:index), now = Date.now(), day = clock(now).day;
        const store = get(name + '-attempt') || {};
        const raw = get(name) || read(path(name) + '.bak');
        let old = snapshotOK(raw) ? raw : null;
        // A failed request and a successful request share the same aligned cache window.
        if (!force && (old||store.issue) && store.at <= now && Math.floor(store.at / (s.minutes * MIN)) === Math.floor(now / (s.minutes * MIN)) && store.day === day)
            return { snap: old, issue: store.issue || null };
        put(name + '-attempt', { at: now, day, issue: 'Оновлення не завершено' });
        try {
            let next = await fetch(src);
            requireThat(!next.sourceError, 'Помилка джерела');
            next = { ...next, source: src.name, sourceLink: src.link, fetchedAt: Date.now() };
            // A regression in any returned row must not replace fresher data from the same source.
            for (const [d, rows] of Object.entries(next.days))
                for (const [q, e] of Object.entries(rows)) {
                    const a = e.updated ?? next.updated, b = select(old, d, q)?.updated ?? old?.updated;
                    if (Number.isFinite(a) && Number.isFinite(b) && a < b && select(old, d, q))
                        throw Error('Старіший графік');
                }
            next = merge(old, next, now);
            put(name, next);
            put(name + '-attempt', { at: now, day, issue: null });
            
            return { snap: next, issue: null };
        }
        catch (e) {
            const issue = String(e).slice(0, 240);
            put(name + '-attempt', { at: now, day, issue });
            return { snap: old, issue };
        }
    }
    async function load(p, force = false) {
        const sources = op(p.id)?.sources || [], day = clock().day;
        let fallback = null;
        for (let i = 0; i < sources.length; i++) {
            const r = await source(p, sources[i], i, force), e = select(r.snap, day, p.group), h = health(r.snap, day, p.group, Date.now(), r.issue);
            const prior=select(fallback?.snap,day,p.group);
            if(p.id==='kropyvnytskyi'&&Number.isFinite(prior?.updated)&&Number.isFinite(e?.updated)&&e.updated<prior.updated&&!fallback.issue&&!health(fallback.snap,day,p.group,Date.now(),fallback.issue).cache)continue;
            if (emergency(r.snap?.warning) || e?.status === 'emergency' || e?.status === 'waiting' && !r.issue)
                return r;
            if (e?.status === 'plan' && !r.issue && !h.cache && !h.stale && !h.unknown)
                return r;
            if (e?.status === 'plan' && (!fallback || select(fallback.snap, day, p.group)?.status !== 'plan' || (!h.cache && health(fallback.snap, day, p.group, Date.now(), fallback.issue).cache) || !h.unknown && health(fallback.snap, day, p.group, Date.now(), fallback.issue).unknown))
                fallback = r;
            else if (!fallback && r.snap)
                fallback = r;
        }
        return fallback || { snap: null, issue: 'Графік недоступний' };
    }
    const opt = p => { const x = f.alerts[key(p)] || {}; return { lead: [15, 30, 60].includes(x.lead) ? x.lead : 0, changes: x.changes === true, restore:x.restore===true }; };
    const prefix = p => 'svitlo.ua.v5.' + p.id + '.' + p.group + '.'; // preserve identifiers when upgrading
    async function clear(p) { const ids = (await Notification.allPending()).filter(n => n.identifier?.startsWith(prefix(p))).map(n => n.identifier); if (ids.length)
        await Notification.removePending(ids); }
    async function notify(p, r) {
        const o = opt(p);
        if (!o.lead && !o.changes && !o.restore)
            return;
        try {
            const now = Date.now(), d = clock(now).day, pre = prefix(p), pending = await Notification.allPending(), mine = pending.filter(n => (n.identifier?.startsWith(pre + 'out.')||n.identifier?.startsWith(pre+'restore.'))), wanted = new Map(reminders(r.snap, p, now, o.lead, r.issue).map(x => [pre + 'out.' + x.day + '.' + x.a + '.' + x.b + '.' + o.lead, x]));
            if(o.restore)for(const x of restorationReminders(r.snap,p,now,r.issue))wanted.set(pre+'restore.'+x.day+'.'+x.a+'.'+x.b,{...x,restore:true});
            const remove = mine.filter(n => !wanted.has(n.identifier)).map(n => n.identifier);
            if (remove.length)
                await Notification.removePending(remove);
            let slots = 48 - pending.length + remove.length;
            for (const [id, x] of wanted) {
                if (slots <= 0 || mine.some(n => n.identifier === id))
                    continue;
                const n = new Notification();
                n.identifier = id;
                n.threadIdentifier = 'svitlo.ua';
                n.title = x.restore?'Світло · планове відновлення':'Світло · планове вимкнення';
                n.body = op(p.id).region + ' · ' + p.group + ' · ' + (x.restore?'очікуване відновлення '+hh(x.b):range([x.a, x.b])) + '. За отриманим графіком.';
                n.openURL = route(p, 'menu', true);
                n.sound = 'default';
                n.setTriggerDate(new Date(x.fire));
                await n.schedule();
                slots--;
            }
            if (o.changes) {
                const name = 'baseline-' + p.id + '-' + p.group, old = get(name) || {}, next = {}, changed = [];
                for (const day of [d, plus(d, 1)]) {
                    const e = select(r.snap, day, p.group), h = health(r.snap, day, p.group, now, r.issue);
                    if (e?.status !== 'plan' || h.stale || h.cache || h.unknown || r.snap.warning) {
                        if (old[day])
                            next[day] = old[day];
                        continue;
                    }
                    next[day] = { source: r.snap.source, grid: e.grid };
                    if (old[day]?.source === r.snap.source && old[day].grid !== e.grid)
                        changed.push(dateLabel(day));
                }
                if (changed.length) {
                    const n = new Notification();
                    n.identifier = pre + 'change.' + r.snap.fetchedAt;
                    n.title = 'Світло · графік змінено';
                    n.body = op(p.id).region + ' · ' + p.group + ' · ' + changed.join(', ');
                    n.openURL = route(p, 'menu', true);
                    n.sound = 'default';
                    await n.schedule();
                }
                put(name, next);
            }
        }
        catch (e) {
            console.log('Сповіщення: ' + String(e));
        }
    }
    // RENDERER: native labels and a single image for each chart, no WebView.
    function palette() { const dark = s.theme === 'dark' || s.theme === 'auto' && Device.isUsingDarkAppearance(), a = PALETTES[s.preset][dark ? 'dark' : 'light'], mono = s.chart === 'mono' || s.preset === 'mono'; const col = (i) => new Color(a[i]); const ink = {}; for (const [k, i] of Object.entries({ '0': 3, '1': 4, '2': 5, '?': 6 })) {
        ink[k] = mono ? col(1) : new Color(s.custom[k] || a[i]);
    } return { bg: col(0), text: col(1), muted: col(2), ink, mono, dark }; }
    function text(parent, v, n, c, bold = false, lines = 1) { const t = parent.addText(String(v)); t.font = bold ? Font.semiboldSystemFont(n) : Font.systemFont(n); t.textColor = c; t.lineLimit = lines; t.minimumScaleFactor = 0.72; return t; }
    function context(w, h) { const c = new DrawContext(); c.size = new Size(w, h); c.opaque = false; c.respectScreenScale = true; return c; }
    function fill(c, x, y, w, h, color) { if (w <= 0 || h <= 0)
        return; c.setFillColor(color); c.fillRect(new Rect(x, y, w, h)); }
    function polygon(c, points, color) { const p = new Path(); p.addLines(points.map(v => new Point(...v))); p.closeSubpath(); c.addPath(p); c.setFillColor(color); c.fillPath(); }
    const hours = ['00', '06', '12', '18', '24'];
    const heights = () => s.contrast ? { '0': 9, '1': 18, '2': 12, '?': 3 } : { '0': 11, '1': 16, '2': 13, '?': 4 };
    function image(parent, img, w, h, ink = null) { const i = parent.addImage(img); i.imageSize = new Size(w, h); if (ink)
        i.tintColor = ink; return i; }
    function bars(g, minute, width, P, lockScreen = false) {
        const chartHeight = lockScreen ? 22 : 27;
        const c = context(width, chartHeight + (lockScreen ? 10 : 0));
        const factor = lockScreen ? .85 : 1, base = chartHeight - 2, unit = width / 48, H = heights();
        for (const [a, b, v] of segments(g)) {
            const x = a / DAY * width, w = (b - a) / DAY * width - ((b % 30 === 0) ? Math.min(.8, unit * .18) : 0);
            fill(c, x, base - H[v] * factor, w, H[v] * factor, P.ink[v]);
        }
        if (s.visible.marker && minute !== null) {
            const x = Math.max(3, Math.min(width - 3, minute / DAY * width));
            polygon(c, [[x - 3, 0], [x + 3, 0], [x, 5]], P.text);
            fill(c, x - .7, 5, 1.4, base - 5, P.text);
        }
        if (lockScreen) {
            c.setTextAlignedCenter();
            c.setTextColor(P.muted);
            c.setFont(Font.semiboldSystemFont(8));
            const labelWidth = 14;
            hours.forEach((hour, i) => {
                const x = Math.max(0, Math.min(width - labelWidth, i * width / 4 - labelWidth / 2));
                c.drawTextInRect(hour, new Rect(x, chartHeight, labelWidth, 10));
            });
        }
        return c.getImage();
    }
    function ring(g, minute, size, P, center = null) { const c = context(size, size), mid = size / 2, r = size * (center ? .43 : .34), H = heights(), polar = (r, a) => [mid + r * Math.sin(a), mid - r * Math.cos(a)]; for (const [a, b, v] of segments(g)) {
        const gap = .006, start = a / DAY * 2 * Math.PI + gap, end = b / DAY * 2 * Math.PI - gap;
        if (end <= start)
            continue;
        const inner = r - (H[v] / 18) * size * .15;
        const outer = [], inside = [];
        for (let i = 0; i <= 4; i++) {
            const theta = start + (end - start) * i / 4;
            outer.push(polar(r, theta));
            inside.unshift(polar(inner, theta));
        }
        polygon(c, outer.concat(inside), P.ink[v]);
    } if (s.visible.marker && minute !== null) {
        const a = minute / DAY * 2 * Math.PI;
        polygon(c, [polar(r + size * .045, a - .04), polar(r + size * .045, a + .04), polar(r - size * .04, a)], P.text);
    } if (center) {
        c.setTextAlignedCenter();
        c.setTextColor(P.text);
        c.setFont(Font.semiboldSystemFont(size * (center[0].length > 5 ? .12 : .20)));
        c.drawTextInRect(center[0], new Rect(size * .17, size * .36, size * .66, size * .26));
        c.setFont(Font.systemFont(size * .115));
        c.drawTextInRect(center[1], new Rect(size * .17, size * .61, size * .66, size * .17));
    }
    else {
        c.setTextAlignedCenter();
        c.setTextColor(P.text);
        c.setFont(Font.semiboldSystemFont(size * .11));
        c.drawTextInRect('24 год', new Rect(size * .26, size * .43, size * .48, size * .18));
        c.setFont(Font.semiboldSystemFont(Math.min(14, size * .115)));
        for (const [i, x, y] of [[0, .42, 0], [1, .84, .43], [2, .42, .86], [3, 0, .43]])
            c.drawTextInRect(hours[i], new Rect(size * x, size * y, size * .16, size * .14));
    } return c.getImage(); }
    function legend(parent, P, states, compact = false) {
        const labels = { '0': compact ? 'є' : 'Є світло', '1': compact ? 'немає' : 'Вимкнення', '2': 'Можливо', '?': 'Невідомо' };
        const row = parent.addStack(), H = heights();
        row.centerAlignContent();
        for (const v of states) {
            text(row, labels[v], compact ? 8 : 9, P.muted);
            row.addSpacer(2);
            const c = context(6, 18);
            fill(c, 1, 18 - H[v], 4, H[v], P.ink[v]);
            image(row, c.getImage(), 6, 18, P.mono ? P.text : null);
            row.addSpacer(5);
        }
    }
    function build(p, result, family, fixed) { const old=s; if(f.looks[key(p)])s={...s,...f.looks[key(p)]}; try{return render(p,result,family,fixed);}finally{s=old;} }
    function render(p, result, family, fixed) {
        const w = new ListWidget(), P = palette(), now = Date.now(), clk = clock(now), snap = result.snap, today = select(snap, clk.day, p.group), tom = select(snap, plus(clk.day, 1), p.group), h = health(snap, clk.day, p.group, now, result.issue), a = analysis(today, health(snap, plus(clk.day, 1), p.group, now, result.issue).stale || health(snap, plus(clk.day, 1), p.group, now, result.issue).cache ? null : tom, clk.minute);
        const accessory = family.startsWith('accessory'), compact = family === 'small', large = ['large', 'extraLarge', 'extraLargePortrait'].includes(family), wide = family.startsWith('extraLarge'), circle = family === 'accessoryCircular';
        w.url = route(p, 'menu', fixed);
        w.spacing = 2;
        w.refreshAfterDate = new Date((Math.floor(now / (s.minutes * MIN)) + 1) * s.minutes * MIN);
        if (!accessory) {
            w.backgroundColor = P.bg;
            w.setPadding(10, 11, 10, 11);
        }
        else {
            w.setPadding(0, 0, 0, 0);
            P.text = Color.white();
            P.muted = Color.white();
            for (const v of Object.keys(P.ink))
                P.ink[v] = Color.white();
        }
        const emergencyNow = emergency(snap?.warning) || today?.status === 'emergency';
        const warning = emergencyNow ? (h.cache || h.stale ? 'Аварійні · дані потребують перевірки' : 'Аварійні вимкнення') : today?.status === 'waiting' ? 'Очікуємо графік' : !a ? 'Графік недоступний' : h.stale ? 'Застарілі дані' : h.cache ? 'Збережений графік' : a.unknown ? 'Є невідомі години' : snap?.warning ? 'Є попередження' : null;
        const state = a ? { '0': 'За графіком є світло', '1': 'Планово без світла', '2': 'Можливе вимкнення', '?': 'Немає певних даних' }[a.state] : '';
        const untilEnd = a?.untilEnd === true;
        const target = untilEnd ? 'До кінця дня' : a?.target == null ? '—' : hh(a.target % DAY), verb = a?.action === 'restore' ? 'До відновлення' : a?.action === 'outage' ? 'До вимкнення' : 'За графіком', tomorrow = a?.target >= DAY ? ' завтра' : '', delta = a?.target == null ? '' : dur(a.target - clk.minute);
        if (accessory) {
            const headline = warning || (untilEnd ? 'Є світло до кінця дня' + (a.target !== null && family === 'accessoryRectangular' ? ' · зав. ' + hh(a.target % DAY) : '') : verb + ' ' + target + tomorrow);
            const short = emergencyNow ? 'Аварійні' : warning ? (h.cache ? 'Кеш' : h.stale ? 'Застаріло' : a?.unknown ? 'Невідомо' : warning) : a?.action === 'restore' ? 'Відновл.' : a?.action === 'outage' ? 'Вимкн.' : a?.state === '0' ? 'Є за граф.' : 'Невідомо';
            if (family === 'accessoryInline') {
                text(w, 'Світло ' + p.group + ' · ' + headline, 12, P.text);
                return w;
            }
            if (circle) {
                if (a && !emergencyNow) {
                    const stack = w.addStack();
                    stack.addSpacer();
                    image(stack, ring(today.grid, clk.minute, 58, P, !warning && untilEnd ? ['До кінця', 'дня'] : [warning ? '—' : target, short]), 58, 58);
                    stack.addSpacer();
                }
                else {
                    text(w, 'Світло', 10, P.text, true);
                    text(w, short, 10, P.text, true, 2);
                }
                return w;
            }
            const statusRow = w.addStack();
            statusRow.centerAlignContent();
            text(statusRow, headline, 12, P.text, true, 2);
            if (fixed) {
                statusRow.addSpacer(4);
                text(statusRow, p.group, 9, P.muted, true);
            }
            if (a && !emergencyNow)
                image(w, bars(today.grid, clk.minute, 120, P, true), 120, 32);
            return w;
        }
        const screen = Device.screenSize(), width = Math.min(screen.width, screen.height), chartWidth = compact ? 115 : wide ? 410 : Math.min(290, Math.max(210, width - 90)), ringSize = compact ? 54 : wide ? 200 : large ? 148 : Math.min(124, Math.max(96, width * .31));
        const split = s.style === 'ring' && !compact && !!a && !emergencyNow, splitRow = split ? w.addStack() : null, content = split ? splitRow.addStack() : w;
        if (split) {
            splitRow.centerAlignContent();
            content.layoutVertically();
            content.spacing = 2;
        }
        const head = content.addStack();
        text(head, 'Світло', compact ? 13 : 15, P.text, true);
        head.addSpacer();
        text(head, 'Черга ' + p.group, compact ? 11 : 13, P.text, true);
        if (s.visible.date || (a && !emergencyNow && s.style === 'bars' && s.visible.legend && !compact)) {
            const row = content.addStack();
            row.centerAlignContent();
            if (s.visible.date)
                text(row, op(p.id).region + ' · ' + dateLabel(clk.day), 9, P.muted);
            if (a && !emergencyNow && s.style === 'bars' && s.visible.legend && !compact) {
                row.addSpacer();
                legend(row, P, ['0', '1']);
            }
        }
        if (warning)
            text(content, warning, 9, P.muted, true, 2);
        if (!a || emergencyNow) {
            w.addSpacer();
            text(w, emergencyNow ? 'Плановий графік може не діяти' : warning || 'Графік недоступний', 15, P.text, true, 3);
            w.addSpacer();
            return w;
        }
        const body = content.addStack();
        body.centerAlignContent();
        const left = body.addStack();
        left.layoutVertically();
        left.spacing = 2;
        text(left, state, compact || split ? 10 : 11, P.text, true, 2);
        text(left, target + (!untilEnd && tomorrow && !s.visible.countdown ? ' зав.' : ''), untilEnd ? (compact || split ? 16 : 20) : (compact ? 24 : split ? 28 : 32), P.text, true, untilEnd ? 2 : 1);
        if (untilEnd && a.target !== null)
            text(left, 'Вимкнення завтра · ' + hh(a.target % DAY), 10, P.muted, false, 2);
        else if (s.visible.countdown && a.target !== null)
            text(left, verb + tomorrow + ' · ' + delta, 10, P.muted, false, 2);
        else if (a.state === '1' && a.target === null)
            text(left, 'Час відновлення невідомий', 10, P.muted, false, 2);
        const total = (a.unknown ? '≥ ' : '') + dur(a.total);
        if (s.visible.total) {
            const t = split || compact ? left : (body.addSpacer(), body.addStack());
            t.layoutVertically();
            text(t, 'Без світла за добу', 9, P.muted);
            text(t, total, split || compact ? 13 : 18, P.text, true);
        }
        if (s.style === 'ring' && compact) {
            body.addSpacer(2);
            image(body, ring(today.grid, clk.minute, ringSize, P), ringSize, ringSize, P.mono ? P.text : null);
        }
        if (s.style === 'bars') {
            const row = w.addStack();
            row.addSpacer();
            image(row, bars(today.grid, clk.minute, chartWidth, P), chartWidth, 27, P.mono ? P.text : null);
            row.addSpacer();
            if (!compact) {
                const r = w.addStack();
                r.addSpacer();
                const ticks = r.addStack();
                ticks.size = new Size(chartWidth, 10);
                hours.forEach((v, i) => { if (i)
                    ticks.addSpacer(); text(ticks, v, 8, P.muted); });
                r.addSpacer();
            }
        }
        else if (s.style === 'ring' && s.visible.legend)
            legend(left, P, ['0', '1'], compact);
        if (s.visible.legend && s.style !== 'none' && !compact && (a.possible || a.unknown)) {
            legend(content, P, [...(a.possible ? ['2'] : []), ...(a.unknown ? ['?'] : [])]);
        }
        if (a.possible)
            text(content, 'Можливі вимкнення: ' + dur(a.possible), 9, P.muted, false, 2);
        if (!split)
            w.addSpacer();
        if (s.visible.next || s.visible.refresh) {
            const foot = content.addStack();
            foot.centerAlignContent();
            if (s.visible.next)
                text(foot, compact ? a.nextText.replace('сьогодні ', '') : a.nextText, compact ? 9 : 10, P.text, true, 2);
            foot.addSpacer();
            if (s.visible.refresh && !compact) {
                const b = foot.addStack();
                text(b, '↻', 13, P.text, true);
                b.url = route(p, 'refresh', fixed);
            }
        }
        if (split) {
            splitRow.addSpacer(7);
            image(splitRow, ring(today.grid, clk.minute, ringSize, P), ringSize, ringSize, P.mono ? P.text : null);
        }
        if (large && s.visible.list) {
            text(w, 'Вимкнення сьогодні', 12, P.text, true);
            for (const r of a.off.slice(0, 5)) {
                const line = w.addStack();
                text(line, range(r), 11, P.text, true);
                line.addSpacer();
                text(line, dur(r[1] - r[0]), 10, P.muted);
            }
            if (a.off.length > 5)
                text(w, 'Інші інтервали — у меню', 9, P.muted);
            if (wide) {
                const b = analysis(tom, null, 0);
                text(w, 'Завтра: ' + (b ? (b.unknown ? '≥ ' : '') + dur(b.total) + ' без світла' : 'графік недоступний'), 11, P.muted, true);
            }
        }
        if (a.target !== null) {
            const at = instant(a.target >= DAY ? plus(clk.day, 1) : clk.day, a.target % DAY);
            if (at && at > now && at < w.refreshAfterDate.getTime())
                w.refreshAfterDate = new Date(at);
        }
        return w;
    }
    // MENUS: one dispatcher and reusable native controls.
    async function choose(title, labels, message = '') { let page = 0; const limit = 9; for (;;) {
        const a = new Alert();
        a.title = title;
        a.message = message;
        const items = labels.slice(page * limit, (page + 1) * limit);
        items.forEach(x => a.addAction(x));
        if (page)
            a.addAction('‹ Назад');
        if ((page + 1) * limit < labels.length)
            a.addAction('Далі ›');
        a.addCancelAction('Закрити');
        const n = await a.presentSheet();
        if (n < 0)
            return -1;
        if (n < items.length)
            return page * limit + n;
        if (page && n === items.length)
            page--;
        else
            page++;
    } }
    async function notice(title, message) { const a = new Alert(); a.title = title; a.message = String(message); a.addAction('Гаразд'); await a.presentAlert(); }
    async function input(title, value = '', hint = '') { const a = new Alert(); a.title = title; a.addTextField(hint, value); a.addAction('Зберегти'); a.addCancelAction('Скасувати'); return await a.presentAlert() === 0 ? a.textFieldValue(0).trim() : null; }
    async function pickGroup(p) {
        let list = [];
        if (p.group) {
            const r = await load(p);
            list = r.snap?.groups || [];
        } else {
            // Discover queues from the selected operator, without guessing a queue.
            const sources = op(p.id)?.sources || [];
            for (let i = 0; i < sources.length; i++) {
                const r = await source(p, sources[i], i, false);
                if (r.snap?.groups?.length) { list = r.snap.groups; break; }
            }
        }
        if (list.length) {
            const i = await choose('Оберіть чергу', list);
            return i < 0 ? null : list[i];
        }
        const value = await input('Номер черги · список недоступний', p.group || '', 'Введіть свою чергу');
        return group(value) ? value : null;
    }
    async function setup() {
        const regions = [...new Set(REGIONS.map(x => x.region))];
        const i = await choose(configured ? 'Оберіть область' : 'Перший запуск · оберіть область', regions.map(v => v + (v === 'Чернівецька область' ? ' · експериментально' : REGIONS.some(x => x.region === v && x.sources.length) ? '' : ' · без джерела')));
        if (i < 0) return false;
        const list = REGIONS.filter(x => x.region === regions[i]), j = list.length === 1 ? 0 : await choose('Оберіть оператора', list.map(x => x.operator));
        if (j < 0) return false;
        const p = { id: list[j].id, group: configured && s.id === list[j].id ? s.group : null };
        const g = await pickGroup(p);
        if (!g) return false;
        s.id = p.id; s.group = g; save();
        return true;
    }
    async function preview(p, force = false, fixed = false) { const r = await load(p, force); await track(p, r); await notify(p, r); await maybeCalendar(p,r); const size=f.looks[key(p)]?.size||s.size, w = build(p, r, size, fixed), method = FAMILIES[size][1]; if (typeof w[method] === 'function')
        await w[method]();
    else
        await notice('Попередній перегляд', 'Цей формат недоступний на пристрої.'); }
    function details(p, r) {
        const now = clock(), out = [op(p.id).operator + ' · черга ' + p.group];
        if (r.issue)
            out.push('Увага: ' + r.issue);
        if (r.snap?.warning)
            out.push(r.snap.warning);
        for (const day of [now.day, plus(now.day, 1)]) {
            const e = select(r.snap, day, p.group), a = analysis(e, null, 0), h = health(r.snap, day, p.group, Date.now(), r.issue);
            out.push('\n' + dateLabel(day) + (h.stale ? ' · застарілі дані' : ''));
            if (!a || emergency(r.snap?.warning)) {
                out.push(e?.status === 'emergency' || emergency(r.snap?.warning) ? 'Аварійні вимкнення' : 'Графік недоступний');
                continue;
            }
            out.push('Без світла за добу: ' + (a.unknown ? '≥ ' : '') + dur(a.total), ...a.off.map(range));
            if (a.possible)
                out.push('Можливі: ' + dur(a.possible));
            if (a.unknown)
                out.push('Є невідомі години');
            if (h.stale || h.cache || a.unknown || r.snap?.warning)
                continue;
            const start = day === now.day ? now.minute : 0, windows = runList(e.grid, '0').filter(x => x[1] > start).map(x => [Math.max(start, x[0]), x[1]]);
            if (windows.length) {
                const longest = windows.reduce((a, b) => b[1] - b[0] > a[1] - a[0] ? b : a);
                out.push('Періоди зі світлом: ' + windows.map(range).join(', '), 'Найдовший майбутній: ' + range(longest));
            }
        }
        const day = now.day, old = get('changes-' + p.id + '-' + p.group);
        if (old?.day === day)
            out.push('\nОстання виявлена зміна: ' + new Date(old.at).toLocaleString('uk-UA') + ' · ' + dur(old.before) + ' → ' + dur(old.after));
        return out.join('\n');
    }
    async function track(p, r) { const d = clock().day, e = select(r.snap, d, p.group), h = health(r.snap, d, p.group, Date.now(), r.issue); if (e?.status !== 'plan' || h.stale || h.cache || h.unknown || r.snap.warning)
        return; const name = 'plan-' + p.id + '-' + p.group, old = get(name); if (old?.day === d && old.source === r.snap.source && grid(old.grid) && old.grid !== e.grid)
        { const at=Date.now(); put('changes-' + p.id + '-' + p.group, { day: d, at, before: count(old.grid, '1'), after: count(e.grid, '1') }); const hn='history-'+p.id+'-'+p.group; put(hn,historyUpdate(get(hn),d,at,r.snap.source,old.grid,e.grid)); } if (old?.day !== d || old?.grid !== e.grid || old?.source !== r.snap.source)
        put(name, { day: d, source: r.snap.source, grid: e.grid }); }
    async function appearance(p, fixed, personal = false) { const base=s; if(personal)s={...s,...(f.looks[key(p)]||appearanceOf(s))}; try {for (;;) {
        const i = await choose('Оформлення', ['Тема · ' + PRESETS[s.preset], 'Режим · ' + ({ auto: 'системний', light: 'світлий', dark: 'темний' }[s.theme]), 'Графік · ' + STYLES[s.style], 'Кольори · ' + (s.chart === 'mono' ? 'монохромні' : 'кольорові'), 'Контраст · ' + (s.contrast ? 'підвищений' : 'звичайний'), 'Власні кольори', 'Видимість елементів', 'Попередній перегляд', 'Скинути оформлення']);
        if (i < 0)
            return;
        if (i === 0) {
            const k = Object.keys(PRESETS), j = await choose('Тема', Object.values(PRESETS));
            if (j >= 0)
                s.preset = k[j];
        }
        if (i === 1) {
            const j = await choose('Режим', ['Системний', 'Світлий', 'Темний']);
            if (j >= 0)
                s.theme = ['auto', 'light', 'dark'][j];
        }
        if (i === 2) {
            const k = Object.keys(STYLES), j = await choose('Форма', Object.values(STYLES));
            if (j >= 0)
                s.style = k[j];
        }
        if (i === 3)
            s.chart = s.chart === 'mono' ? 'color' : 'mono';
        if (i === 4)
            s.contrast = !s.contrast;
        if (i === 5) {
            const k = ['0', '1', '2', '?'], j = await choose('Колір', ['Є світло', 'Немає світла', 'Можливе вимкнення', 'Невідомо', 'Скинути кольори']);
            if (j === 4)
                s.custom = {};
            else if (j >= 0) {
                const v = await input('HEX-колір', s.custom[k[j]] || '', 'FFFFFF');
                if (v !== null) {
                    if (hex(v))
                        s.custom[k[j]] = hex(v);
                    else
                        await notice('Некоректний колір', 'Введіть шість цифр або літер HEX.');
                }
            }
        }
        if (i === 6) {
            const k = Object.keys(PARTS), j = await choose('Видимість', k.map(x => (s.visible[x] ? '✓ ' : '○ ') + PARTS[x]));
            if (j >= 0)
                s.visible[k[j]] = !s.visible[k[j]];
        }
        if (i === 7) {
            if(personal){f.looks[key(p)]=appearanceOf(s);savePrefs();}
            await preview(p, false, fixed);
            continue;
        }
        if (i === 8) {
            const d = settings();
            for (const k of ['theme', 'preset', 'chart', 'style', 'contrast', 'custom', 'visible'])
                s[k] = d[k];
        }
        if(personal){f.looks[key(p)]=appearanceOf(s);savePrefs();}else save();
    }}finally{if(personal)s=base;} }
    async function profiles(p) { const i = await choose('Профілі', [...f.profiles.map(x => x.name + ' · ' + key(x)), 'Зберегти поточну чергу', 'Оновити всі профілі', 'Видалити профіль']); if (i < 0)
        return; if (i < f.profiles.length) {
        const a = f.profiles[i];
        s.id = a.id;
        s.group = a.group;
        save();
        return preview(s);
    } if (i === f.profiles.length) {
        const name = await input('Назва профілю', 'Дім');
        if (name) {
            f.profiles = prefs({ ...f, profiles: [{ id: p.id, group: p.group, name }, ...f.profiles] }).profiles;
            savePrefs();
        }
    }
    else if (i === f.profiles.length + 1) {
        for (const a of f.profiles) {
            const r = await load(a);
            await track(a, r);
            await notify(a, r); await maybeCalendar(a,r);
        }
        await notice('Профілі', 'Перевірку завершено.');
    }
    else {
        const j = await choose('Видалити', f.profiles.map(x => x.name));
        if (j >= 0) {
            const a = f.profiles[j];
            if(f.calendars[key(a)])return notice('Профілі','Спочатку вимкніть календар цієї черги.');
            delete f.looks[key(a)];
            await clear(a);
            delete f.alerts[key(a)];
            f.profiles.splice(j, 1);
            savePrefs();
        }
    } }
    async function notifications(p) { const o = opt(p), i = await choose('Сповіщення', ['Попередження · ' + (o.lead ? o.lead + ' хв' : 'вимкнено'), 'Зміни графіка · ' + (o.changes ? 'так' : 'ні'), 'Тестове сповіщення','Відновлення · '+(o.restore?'так':'ні')], 'Зміни виявляються лише при запуску скрипту. iOS може відкласти оновлення.'); if (i < 0)
        return; if (i === 2) {
        const n = new Notification();
        n.identifier = prefix(p)+'test';
        n.title = 'Світло · перевірка';
        n.body = 'Тестове сповіщення';
        n.sound = 'default';
        await n.schedule();
        return;
    } if (i === 0) {
        const j = await choose('Завчасно', ['Вимкнено', '15 хв', '30 хв', '60 хв']);
        if (j < 0)
            return;
        o.lead = [0, 15, 30, 60][j];
    }
    else if(i===3)o.restore=!o.restore; else
        o.changes = !o.changes; f.alerts[key(p)] = o; savePrefs(); await clear(p); await notify(p, await load(p)); }
    const project = () => repo(f.repo) || repo(PROJECT_REPO);
    async function release() { const r = project(); requireThat(r, 'Вкажіть репозиторій'); return request('https://api.github.com/repos/' + r + '/releases/latest'); }
    async function autoCheck() { const r = project(); if (!r || !f.autoCheck)
        return; const a = get('release-check'), now = Date.now(); if (a?.repo === r && now - a.at < 86400000)
        return; put('release-check', { repo: r, at: now }); try {
        const v = await release();
        if (newer(v.tag_name)) {
            const n = new Notification();
            n.identifier = 'svitlo.ua.v6.update';
            n.title = 'Світло · нова версія';
            n.body = v.tag_name + ' доступна на GitHub';
            n.openURL = 'https://github.com/' + r + '/releases/latest';
            await n.schedule();
        }
    }
    catch (e) {
        console.log('GitHub: ' + e);
    } }
    async function bugReport(p) {
        const r = project();
        if (!r) return notice('Повідомити про помилку', 'Спочатку вкажіть адресу проєкту в меню GitHub та оновлення.');
        const report = ['Світло ' + VERSION, 'iOS/iPadOS: ' + Device.systemVersion(), 'Оператор: ' + op(p.id).operator, 'Черга: ' + p.group, 'Дата: ' + clock().day].join('\n');
        const a = await choose('Повідомити про помилку', ['Відкрити GitHub Issues', 'Скопіювати діагностику й відкрити Issues'], 'Звіти GitHub публічні. Не додавайте адресу, особисті дані або секрети. Діагностика копіюється тільки за вашим вибором.\n\n' + report);
        if (a < 0) return;
        if (a === 1) Pasteboard.copyString(report);
        Safari.open('https://github.com/' + r + '/issues/new?template=bug.md');
    }
    async function repoMenu(p) {
        const i = await choose('GitHub', ['Відкрити проєкт', 'Перевірити оновлення', 'Адреса репозиторію', 'Автоперевірка · ' + (f.autoCheck ? 'так' : 'ні'), 'Відновити попередній код', 'Повідомити про помилку', ...(SUPPORT_URL ? ['Підтримати розробника'] : [])], 'Автоматична перевірка раз на добу. Установлення — тільки після підтвердження.');
        if (i < 0)
            return;
        if (i === 5) return bugReport(p);
        if (i === 6) {
            if (/^https:\/\/[^\s]+$/i.test(SUPPORT_URL)) Safari.open(SUPPORT_URL);
            return;
        }
        if (i === 2) {
            const v = await input('GitHub owner/repo', project() || '');
            if (v !== null) {
                if (v && !repo(v))
                    return notice('GitHub', 'Некоректна адреса');
                f.repo = repo(v) || '';
                savePrefs();
            }
            return;
        }
        if (i === 3) {
            f.autoCheck = !f.autoCheck;
            savePrefs();
            return;
        }
        const r = project();
        if (i === 0) {
            if (r)
                Safari.open('https://github.com/' + r);
            else
                await notice('GitHub', 'Спочатку вкажіть репозиторій');
            return;
        }
        // Never evaluate downloaded text. Only install the chosen release asset, with a recoverable backup.
        const loc = typeof module !== 'undefined' ? module.filename : null, manager = loc ? [FileManager.local(), FileManager.iCloud()].find(x => x.fileExists(loc)) : null;
        const backup = loc ? loc + '.svitlo-backup' : null;
        if (i === 4) {
            if (!manager || !manager.fileExists(backup))
                return notice('Відновлення', 'Резервної копії немає');
            const j = await choose('Відновити попередній код?', ['Відновити']);
            if (j === 0) {
                manager.writeString(loc, manager.readString(backup));
                await notice('Відновлено', 'Запустіть скрипт повторно.');
            }
            return;
        }
        const v = await release();
        if (!newer(v.tag_name))
            return notice('GitHub', 'Новішої стабільної версії немає.');
        const asset = v.assets?.find(x => x.name === 'Svitlo.js');
        if (!asset || !manager)
            return Safari.open('https://github.com/' + r + '/releases/latest');
        const expected = 'https://github.com/' + r + '/releases/download/' + v.tag_name + '/Svitlo.js';
        requireThat(asset.browser_download_url === expected, 'Невідповідна адреса файла');
        const a = await choose('Доступна ' + v.tag_name, ['Завантажити й установити'], 'Довіряйте власнику репозиторію. Файл JavaScript не має криптографічного підпису.');
        if (a !== 0)
            return;
        const code = await request(expected, true);
        requireThat(code.startsWith('// Світло ') && code.includes("const VERSION = '" + v.tag_name.replace(/^v/, '') + "';") && code.includes('Script.complete()'), 'Некоректний файл оновлення');
        manager.writeString(backup, manager.readString(loc));
        manager.writeString(loc, code);
        await notice('Оновлено', 'Запустіть скрипт повторно. Резервну копію збережено.');
    }

    async function syncCalendar(p,r,clearOnly=false){
        const id=f.calendars[key(p)]; if(!id)return {added:0,removed:0};
        const cal=(await Calendar.forEvents()).find(c=>c.identifier===id&&c.allowsContentModifications);requireThat(cal,'Обраний календар недоступний');
        const now=Date.now(),d=clock(now).day,plan=clearOnly?{[d]:[],[plus(d,1)]:[]}:calendarPlan(r.snap,p,now,r.issue);
        let added=0,removed=0;
        for(const [day,list] of Object.entries(plan)){
            const start=instant(day,0),end=instant(plus(day,1),0);if(start===null||end===null)continue;
            const tag='svitlo.ua/calendar/'+key(p)+'/'+day+'/', existing=(await CalendarEvent.between(new Date(start),new Date(end),[cal])).filter(e=>typeof e.notes==='string'&&e.notes.startsWith(tag)&&e.endDate.getTime()>now);
            const wanted=new Map(list.map(x=>[tag+x.a+'-'+x.b,x]));
            const kept=new Set();for(const e of existing){const marker=e.notes.split('\n')[0],x=wanted.get(marker);if(x&&!kept.has(marker)&&e.startDate.getTime()===x.start&&e.endDate.getTime()===x.end){kept.add(marker);continue;}await e.remove();removed++;}
            for(const [marker,x] of wanted){if(kept.has(marker))continue;const e=new CalendarEvent();e.calendar=cal;e.title='Планове вимкнення · '+p.group;e.notes=marker+'\n'+op(p.id).operator+'\nПлан, не фактичне електропостачання.';e.timeZone='Europe/Kyiv';e.startDate=new Date(x.start);e.endDate=new Date(x.end);await e.save();added++;}
        } return {added,removed,days:Object.keys(plan).length};
    }
    async function calendarMenu(p){const active=f.calendars[key(p)],i=await choose('Календар Apple',['Обрати календар та увімкнути','Синхронізувати зараз','Вимкнути та прибрати майбутні події'],'Створіть окремий календар «Світло» у застосунку Календар. Синхронізація змінює лише події з позначкою цього профілю.');if(i<0)return;
        if(i===0){const cals=(await Calendar.forEvents()).filter(c=>c.allowsContentModifications);const j=await choose('Календар',cals.map(c=>c.title));if(j<0)return;if(active&&active!==cals[j].identifier)return notice('Календар','Спершу вимкніть старий календар.');f.calendars[key(p)]=cals[j].identifier;savePrefs();}
        if(!f.calendars[key(p)])return notice('Календар','Спочатку оберіть календар.');
        if(i===2){if(await choose('Прибрати майбутні події Світло?',['Підтвердити'])!==0)return;if(f.calendarCleanup)await purgeCalendar(key(p),true);else await syncCalendar(p,null,true);delete f.calendars[key(p)];put('cal-sync-'+p.id+'-'+p.group,{});savePrefs();return notice('Календар','Синхронізацію вимкнено.');}
        const r=await load(p,i===1),x=await syncCalendar(p,r);return notice('Календар',x.days?'Додано: '+x.added+' · прибрано: '+x.removed:'Немає надійного графіка. Старі події не змінено.');
    }
    async function maybeCalendar(p,r){if(!f.calendars[key(p)]||!r.snap||r.issue)return;const n='cal-sync-'+p.id+'-'+p.group, stamp=JSON.stringify(calendarPlan(r.snap,p,Date.now(),r.issue));if(get(n)?.stamp===stamp)return;try{const x=await syncCalendar(p,r);if(x.days)put(n,{stamp});}catch(e){console.log('Календар: '+String(e));}}
    async function toolsMenu(p,fixed){const i=await choose('Додатково',['Оформлення цієї черги','Скинути оформлення цієї черги','Календар Apple','Історія змін (7 днів)','Експорт налаштувань','Імпорт налаштувань','Перевірити всі джерела оператора','Сховище та скидання']);
        if(i===7)return storageMenu();
        if(i===0)return appearance(p,fixed,true);
        if(i===1){delete f.looks[key(p)];savePrefs();return notice('Оформлення','Використовується спільна тема.');}
        if(i===2)return calendarMenu(p);
        if(i===3){const h=(get('history-'+p.id+'-'+p.group)||[]).filter(x=>x.day>=plus(clock().day,-6));return notice('Історія змін',h.slice(-12).reverse().map(x=>new Date(x.at).toLocaleString('uk-UA',{timeZone:'Europe/Kyiv'})+'\nБуло: '+(x.before.map(range).join(', ')||'немає')+'\nСтало: '+(x.after.map(range).join(', ')||'немає')).join('\n\n')||'Змін ще не зафіксовано.');}
        if(i===4){const body=JSON.stringify(backupData(s,f));Pasteboard.copyString(body);await ShareSheet.present([body]);return;}
        if(i===5){const text=await input('Вставте JSON резервної копії','','JSON');if(text===null)return;const b=parseBackup(text);if(await choose('Замінити налаштування?',['Імпортувати'],'Сповіщення, календарі та автоперевірка вимкнуться. Перед імпортом вимкніть активні календарі.')!==0)return;if(Object.keys(f.calendars).length)return notice('Імпорт','Спершу вимкніть активні календарі.');for(const k of Object.keys(f.alerts)){const p=param(k);if(p)await clear(p);}s=b.settings;f=b.features;save();savePrefs();return notice('Імпорт','Налаштування відновлено.');}
        if(i===6){const sources=op(p.id).sources, lines=[];for(let j=0;j<sources.length;j++){const r=await source(p,sources[j],j,true),e=select(r.snap,clock().day,p.group),h=health(r.snap,clock().day,p.group,Date.now(),r.issue);lines.push(sources[j].name+': '+(r.issue?'помилка · '+r.issue:e?.status==='plan'&&!h.stale&&!h.cache&&!h.unknown?'отримано графік':e?.status==='emergency'?'аварійний режим':'неповні або відсутні дані'));}return notice('Джерела',lines.join('\n')||'Немає підключених джерел');}
    }

    async function menu(p, fixed) {
        const choices = ['Переглянути віджет', 'Оновити зараз', 'Графік і планування', 'Порівняти черги', 'Змінити чергу', 'Змінити регіон та оператора', 'Частота оновлення · ' + s.minutes + ' хв', 'Оформлення', 'Розмір віджета', 'Профілі', 'Сповіщення', 'Скопіювати параметр віджета', 'Джерела та діагностика', 'Офіційний сайт оператора', 'GitHub та оновлення', ...(p.id === 'uzhhorod' ? ['Telegram оператора'] : []), 'Додаткові можливості', 'Повідомити про помилку'];
        const i = await choose('Світло ' + VERSION, choices, op(p.id).operator + ' · ' + p.group);
        if (i < 0)
            return;
        if (i === 0 || i === 1)
            return preview(p, i === 1, fixed);
        if (i === 2) {
            const r = await load(p);
            await track(p, r);
            const d = details(p, r), a = new Alert();
            a.title = 'Графік';
            a.message = d;
            a.addAction('Поділитися');
            a.addCancelAction('Закрити');
            if (await a.presentAlert() === 0)
                await ShareSheet.present([d]);
            return;
        }
        if (i === 3) {
            const r = await load(p), d = clock().day;
            return notice('Без світла за добу', (r.snap?.groups || []).map(g => { const e = select(r.snap, d, g), h = health(r.snap, d, g, Date.now(), r.issue); return g + ' · ' + (emergency(r.snap?.warning) || e?.status === 'emergency' ? 'аварійні вимкнення' : e?.status === 'plan' ? (e.grid.includes('?') ? '≥ ' : '') + dur(count(e.grid, '1')) + (h.stale || h.cache ? ' · потребує перевірки' : '') : 'немає даних'); }).join('\n') || 'Графік недоступний');
        }
        if (i === 4) {
            const g = await pickGroup(p);
            if (g) {
                if (fixed) {
                    Pasteboard.copyString(p.id + '|' + g);
                    return notice('Параметр віджета', 'Скопійовано ' + p.id + '|' + g);
                }
                s.group = g;
                s.id = p.id;
                save();
                return preview(s);
            }
            return;
        }
        if (i === 5) {
            if (await setup())
                return preview(s);
            return;
        }
        if (i === 6) {
            const j = await choose('Частота', REFRESH.map(x => x + ' хв'));
            if (j >= 0) {
                s.minutes = REFRESH[j];
                save();
            }
            return;
        }
        if (i === 7)
            return appearance(p, fixed);
        if (i === 8) {
            const keys = Object.keys(FAMILIES).filter(k => k !== 'extraLargePortrait').filter(k => k !== 'extraLarge' || Device.isPad?.());
            const j = await choose('Формат', keys.map(k => FAMILIES[k][0]));
            if (j >= 0) {
                s.size = keys[j];
                save();
                return preview(p, false, fixed);
            }
            return;
        }
        if (i === 9)
            return profiles(p);
        if (i === 10)
            return notifications(p);
        if (i === 11) {
            Pasteboard.copyString(key(p));
            return notice('Скопійовано', key(p));
        }
        if (i === 12) {
            const r = await load(p), links = [...(r.snap?.sourceLink ? [['Поточне джерело', r.snap.sourceLink]] : []), ['OE_OUTAGE_DATA', OE], ['Повідомити про помилку OE_OUTAGE_DATA', CHAT], ['outage-data-ua', DTEK]], j = await choose('Джерела', [...links.map(x => x[0]), 'Копіювати діагностику']);
            if (j === links.length) {
                const report = ['Світло ' + VERSION, op(p.id).operator, key(p), 'Дата: ' + clock().day, 'Джерело: ' + (r.snap?.source || 'немає'), 'Отримано: ' + (Number.isFinite(r.snap?.fetchedAt) ? new Date(r.snap.fetchedAt).toISOString() : 'немає'), 'Опубліковано: ' + (Number.isFinite(select(r.snap, clock().day, p.group)?.updated ?? r.snap?.updated) ? new Date(select(r.snap, clock().day, p.group)?.updated ?? r.snap.updated).toISOString() : 'невідомо'), 'Помилка: ' + (r.issue || 'немає')].join('\n');
                Pasteboard.copyString(report);
                return notice('Діагностика', report);
            }
            if (j >= 0)
                Safari.open(links[j][1]);
            return;
        }
        if (i === 13) {
            if (op(p.id).official)
                Safari.open(op(p.id).official);
            else
                await notice('Оператор', 'Посилання недоступне');
            return;
        }
        if (i === 14)
            return repoMenu(p);
        if (choices[i] === 'Додаткові можливості') return toolsMenu(p,fixed);
        if (choices[i] === 'Повідомити про помилку') return bugReport(p);
        if (i === 15) Safari.open('https://t.me/zakarpatenergyofficial');
    }
    try {
    const q = args.queryParameters || {}, raw = config.runsInWidget ? args.widgetParameter : q.svParam || args.widgetParameter, p = param(raw) || s, fixed = !!param(raw) && (config.runsInWidget || q.svFixed === '1' || !!args.widgetParameter);
    if (raw && !param(raw)) {
        if (config.runsInWidget) {
            const w = new ListWidget();
            w.addText('Світло · некоректний Parameter');
            w.addText('Приклад: uzhhorod|5.2');
            Script.setWidget(w);
        }
        else
            await notice('Параметр', 'Приклад: uzhhorod|5.2');
        return;
    }
    if (!configured && !fixed) {
        if (config.runsInWidget) {
            const w = new ListWidget();
            w.addText('Світло');
            w.addText('Оберіть область і чергу');
            w.url = 'scriptable:///run?scriptName=' + encodeURIComponent(Script.name());
            Script.setWidget(w);
        }
        else if (await setup()) {
            await preview(s);
            await menu(s, false);
        }
        return;
    }
    if (config.runsInWidget) {
        const r = await load(p);
        Script.setWidget(build(p, r, config.widgetFamily || 'medium', fixed));
        await track(p, r);
        await notify(p, r); await maybeCalendar(p,r);
        await autoCheck();
        return;
    }
    if (q.svAction === 'refresh')
        return await preview(p, true, fixed);
    const r = await load(p);
    await track(p, r);
    await notify(p, r); await maybeCalendar(p,r);
    await autoCheck();
    return await menu(p, fixed);
    } finally { if(storageDirty)try{enforceBudget();}catch(e){console.log('Сховище: '+String(e));} }
}
try {
    await main();
}
catch (e) {
    console.log(String(e));
    if (config.runsInWidget) {
        const w = new ListWidget();
        w.addText('Світло');
        w.addText('Графік недоступний');
        Script.setWidget(w);
    }
    else {
        const a = new Alert();
        a.title = 'Світло';
        a.message = String(e);
        a.addAction('Гаразд');
        await a.presentAlert();
    }
}
finally {
    Script.complete();
}
