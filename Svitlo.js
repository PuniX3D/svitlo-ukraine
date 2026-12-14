// Світло 6.3.2 — незалежний віджет планових вимкнень.
// Scriptable; без аналітики та секретних ключів.
const VERSION = '6.3.2';
const PROJECT_REPO = 'PuniX3D/svitlo-ukraine'; // офіційний репозиторій проєкту
const SUPPORT_URL = ''; // добровільна підтримка: HTTPS-посилання власника проєкту
const REFRESH = [15, 20, 30, 60];
const FAMILIES = { small: ['Малий', 'presentSmall'], medium: ['Середній', 'presentMedium'], large: ['Великий', 'presentLarge'], extraLarge: ['Надвеликий (iPad)', 'presentExtraLarge'], extraLargePortrait: ['Надвеликий вертикальний', 'presentExtraLargePortrait'], accessoryCircular: ['Круглий · екран блокування', 'presentAccessoryCircular'], accessoryRectangular: ['Прямокутний · екран блокування', 'presentAccessoryRectangular'], accessoryInline: ['Один рядок · екран блокування', 'presentAccessoryInline'] };
const PARTS = { date: 'Дата й регіон', countdown: 'Зворотний відлік', total: 'Вимкнення за добу', next: 'Наступне вимкнення', legend: 'Легенда графіка', marker: 'Позначка поточного часу', refresh: 'Кнопка оновлення', list: 'Список вимкнень (великий)' };
const PRESETS = { system: 'Системна', ocean: 'Океан', forest: 'Ліс', violet: 'Фіолетова', contrast: 'Високий контраст', mono: 'Монохромна' };
const STYLES = { auto: 'За розміром віджета', columns: 'Стовпчики', ring: 'Коло (24 години)', none: 'Без графіка' };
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
    ['kropyvnytskyi', 'Кіровоградська область', 'Кіровоградобленерго', 'https://kiroe.com.ua/electricity-blackout', []],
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
    ['chernivtsi', 'Чернівецька область', 'Чернівціобленерго', 'https://oblenergo.cv.ua/shutdowns/', []],
    ['chernihiv', 'Чернігівська область', 'Чернігівобленерго', 'https://www.energy.cn.ua/', [mirror('Chernihivoblenergo')]],
    ['donetsk', 'Донецька область', 'ДТЕК Донецькі електромережі', 'https://www.dtek-dem.com.ua/', []],
    ['luhansk', 'Луганська область', 'ЛЕО', null, []],
    ['kherson', 'Херсонська область', 'Херсонобленерго', null, []],
    ['crimea', 'АР Крим', 'Немає підключеного джерела', null, []],
    ['sevastopol', 'Севастополь', 'Немає підключеного джерела', null, []]
].map(([id, region, operator, official, sources]) => ({ id, region, operator, official, sources }));
// Schedule model. Cache and adapter boundaries use a 1,440-character local-day grid.
const DAY = 24 * 60;
const MIN = 60_000;
const DAY_MS = DAY * MIN;
const UNEVENTFUL_DAY = '0'.repeat(DAY);
const UNKNOWN_DAY = '?'.repeat(DAY);
const NO_SOURCE = 'Без джерела';
const operatorsById = new Map(REGIONS.map(operator => [operator.id, operator]));
const op = id => operatorsById.get(id);
const map = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const group = value => typeof value === 'string' && /^[1-9]\d{0,2}(?:\.[1-9]\d?)?$/.test(value);
const grid = value => typeof value === 'string' && value.length === DAY && /^[012?]+$/.test(value);

function requireThat(condition, message) {
    if (!condition) throw Error(message);
}

const groupOrder = new Intl.Collator('en', { numeric: true });
function groups(values) {
    return [...new Set(values.filter(group))].sort(groupOrder.compare);
}

function iso(value) {
    if (typeof value !== 'string' || !/T.*(?:Z|[+-]\d\d:\d\d)$/.test(value)) return null;
    const timestamp = Date.parse(value);
    return Number.isFinite(timestamp) ? timestamp : null;
}

const kyiv = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Kyiv',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

function clock(timestamp = Date.now()) {
    // The locale fixes field order. Extract numeric fields without allocating an object per part.
    const [day, month, year, hour, minute] = kyiv.format(timestamp).match(/\d+/g);
    return { day: year + '-' + month + '-' + day, minute: (Number(hour) % 24) * 60 + Number(minute) };
}

function plus(day, distance) {
    const timestamp = Date.parse(day + 'T12:00:00Z') + distance * DAY_MS;
    return new Date(timestamp).toISOString().slice(0, 10);
}

function instant(day, minute) {
    if (!Number.isInteger(minute) || minute < 0 || minute >= DAY) return null;
    const wallClock = Date.parse(day + 'T00:00:00Z') + minute * MIN;
    if (!Number.isFinite(wallClock)) return null;
    let result = null;
    for (const offset of [120, 180]) {
        const candidate = wallClock - offset * MIN;
        const local = clock(candidate);
        if (local.day !== day || local.minute !== minute) continue;
        if (result !== null) return null; // A repeated hour has two possible instants.
        result = candidate;
    }
    return result;
}

const twoDigits = number => String(number).padStart(2, '0');
const hh = minute => twoDigits(Math.floor(minute / 60)) + ':' + twoDigits(minute % 60);
function dur(duration) {
    const hours = Math.floor(duration / 60), minutes = duration % 60;
    if (!hours) return minutes + ' хв';
    return hours + ' год' + (minutes ? ' ' + minutes + ' хв' : '');
}
const range = ([start, end]) => hh(start) + '–' + hh(end);
const dateLabel = day => day.slice(8, 10) + '.' + day.slice(5, 7);
const entry = (grid, status = 'plan', updated = null) => ({ grid, status, updated });

function select(snapshot, day, queue) {
    const row = snapshot?.days?.[day]?.[queue];
    if (row?.status === 'waiting' || row?.status === 'emergency') return row;
    return row?.status === 'plan' && grid(row.grid) ? row : null;
}

const runsByState = { '0': /0+/g, '1': /1+/g, '2': /2+/g, '?': /\?+/g };
function runList(dayGrid, state) {
    const runs = runsByState[state], result = [];
    runs.lastIndex = 0;
    for (let match; (match = runs.exec(dayGrid));) result.push([match.index, runs.lastIndex]);
    return result;
}

function count(dayGrid, state) {
    if (!dayGrid.includes(state)) return 0;
    let length = 0;
    const runs = runsByState[state];
    runs.lastIndex = 0;
    for (let match; (match = runs.exec(dayGrid));) length += runs.lastIndex - match.index;
    return length;
}

const stateBoundary = { '0': /[^0]/g, '1': /[^1]/g };
function nextBoundary(dayGrid, start, state) {
    const pattern = stateBoundary[state];
    pattern.lastIndex = start;
    return pattern.exec(dayGrid)?.index ?? dayGrid.length;
}

function segments(dayGrid) {
    const result = [];
    const runs = /0+|1+|2+|\?+/g;
    for (let match; (match = runs.exec(dayGrid));) {
        for (let start = match.index; start < runs.lastIndex;) {
            const end = Math.min(runs.lastIndex, (Math.floor(start / 30) + 1) * 30);
            result.push([start, end, dayGrid[start]]);
            start = end;
        }
    }
    return result;
}

// The chart uses local wall time. Totals measure elapsed time between Kyiv midnights.
// Find the transition from the runtime timezone database, without assuming a date.
const dayShifts = new Map();
function dayShift(day) {
    if (!day) return null;
    if (dayShifts.has(day)) return dayShifts.get(day);
    const start = instant(day, 0), end = instant(plus(day, 1), 0);
    let shift = null;
    if (start !== null && end !== null && end - start !== DAY_MS) {
        const length = (end - start) / MIN, delta = length - DAY;
        let lo = 0, hi = length;
        while (lo + 1 < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (clock(start + mid * MIN).minute === mid) lo = mid;
            else hi = mid;
        }
        shift = { from: Math.min(hi, hi - delta), to: Math.max(hi, hi - delta), delta };
    }
    if (dayShifts.size >= 4) dayShifts.clear();
    dayShifts.set(day, shift);
    return shift;
}

function elapsed(day, start, end) {
    const shift = dayShift(day);
    if (!shift) return end - start;
    const overlap = Math.max(0, Math.min(end, shift.to) - Math.max(start, shift.from));
    return end - start + Math.sign(shift.delta) * overlap;
}

function stateMinutes(day, data, state) {
    const shift = dayShift(day);
    const total = count(data, state);
    return shift ? total + Math.sign(shift.delta) * count(data.slice(shift.from, shift.to), state) : total;
}

// A transition inside a skipped hour takes effect at the next real minute.
function wallGrid(day, data) {
    const shift = dayShift(day);
    if (!shift || shift.delta > 0) return data;
    return data.slice(0, shift.from) + data[shift.from - 1].repeat(-shift.delta) + data.slice(shift.to);
}

function analysis(today, tomorrow, minute, day = null) {
    let dayGrid = today?.grid;
    if (today?.status !== 'plan' || !grid(dayGrid) || dayGrid === UNKNOWN_DAY) return null;

    dayGrid = wallGrid(day, dayGrid);
    const state = dayGrid[minute];
    const off = runList(dayGrid, '1');
    const firstUncertain = dayGrid.slice(minute).search(/[?2]/);
    const nextOutage = off.find(([start]) => start > minute);
    let nextText = firstUncertain < 0 ? 'Більше вимкнень сьогодні не заплановано' : 'Наступне вимкнення невідоме';
    if (nextOutage) {
        const uncertainBefore = firstUncertain >= 0 && minute + firstUncertain < nextOutage[0];
        nextText = (uncertainBefore ? 'Планове вимкнення: ' : 'Наступне вимкнення: ') + range(nextOutage);
    }

    let end = minute;
    let target = null, action = null;
    if (state === '0' || state === '1') {
        end = nextBoundary(dayGrid, minute, state);
        let nextState = dayGrid[end];
        if (end === DAY && tomorrow?.status === 'plan' && grid(tomorrow.grid)) {
            const nextGrid = wallGrid(day && plus(day, 1), tomorrow.grid);
            const offset = nextBoundary(nextGrid, 0, state);
            nextState = nextGrid[offset];
            end += offset;
        }
        if (nextState === (state === '0' ? '1' : '0')) {
            target = end;
            action = state === '0' ? 'outage' : 'restore';
        }
    }
    return {
        state, off, target, action, nextText,
        untilEnd: state === '0' && end >= DAY,
        total: off.reduce((sum, [start, end]) => sum + elapsed(day, start, end), 0),
        possible: stateMinutes(day, dayGrid, '2'),
        unknown: stateMinutes(day, dayGrid, '?') > 0
    };
}

function base(days, updated = null, warning = '', sourceError = false) {
    return { days, groups: groups(Object.values(days).flatMap(Object.keys)), updated, warning, sourceError };
}
// Operator adapters. Unknown and incomplete input remains distinct from an explicit no-outage plan.
const halfHours = Object.freeze({ '0': '0'.repeat(30), '1': '1'.repeat(30), '2': '2'.repeat(30), '?': '?'.repeat(30) });
const hourlyStates = new Map(Object.entries({
    yes: '00', no: '11', first: '10', second: '01', maybe: '22', mfirst: '20', msecond: '02'
}).map(([code, states]) => [code, halfHours[states[0]] + halfHours[states[1]]]));

function hourly(payload) {
    const data = payload?.fact?.data;
    requireThat(map(data) || Array.isArray(data) && data.length === 0, 'Невідомий формат погодинного графіка');
    const days = {};
    for (const [stamp, queues] of Object.entries(data)) {
        requireThat(/^\d{10}$/.test(stamp) && map(queues), 'Некоректна дата або черги');
        const time = Number(stamp) * 1000;
        const local = clock(time);
        requireThat(local.minute === 0 || time % DAY_MS === 0, 'Некоректна межа доби');
        requireThat(!own(days, local.day), 'Дубль доби');
        const rows = days[local.day] = {};
        for (const [name, values] of Object.entries(queues)) {
            const queue = name.slice(3);
            if (!name.startsWith('GPV') || !group(queue) || !map(values)) continue;
            let schedule = '';
            for (let hour = 1; hour <= 24; hour++) {
                schedule += hourlyStates.get(values[hour]) ?? halfHours['?'] + halfHours['?'];
            }
            rows[queue] = entry(schedule);
        }
    }
    const warning = typeof payload.attention === 'string' ? payload.attention : payload.attention?.text;
    return base(days, iso(payload.lastUpdated), typeof warning === 'string' ? warning.slice(0, 1000) : '',
        payload.lastUpdateStatus?.ok === false);
}

function intervals(slots, types, unlisted = '?') {
    const sorted = [...slots].sort((a, b) => (a?.start ?? -1) - (b?.start ?? -1));
    let endOfLast = 0;
    let result = '';
    for (const slot of sorted) {
        const { start, end, type } = slot ?? {};
        requireThat(Number.isInteger(start) && Number.isInteger(end) &&
            start >= 0 && end <= DAY && start < end, 'Некоректний інтервал');
        requireThat(start >= endOfLast, 'Перетин інтервалів');
        const state = own(types, type) ? types[type] : '?';
        result += unlisted.repeat(start - endOfLast) + state.repeat(end - start);
        endOfLast = end;
    }
    return result + unlisted.repeat(DAY - endOfLast);
}

function calendarDay(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const timestamp = Date.parse(value + 'T12:00:00Z');
    return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value ? value : null;
}

const yasnoStates = { NotPlanned: '0', Definite: '1', Possible: '2', Probable: '2' };
function yasnoRow(row, publishedAt) {
    const { status, slots } = row;
    if (status === 'EmergencyShutdowns') return entry(null, 'emergency', publishedAt);
    if (status === 'NoOutages' && (!Array.isArray(slots) || slots.every(slot => slot?.type === 'NotPlanned'))) {
        return entry(UNEVENTFUL_DAY, 'plan', publishedAt);
    }
    if (status === 'ScheduleApplies' && Array.isArray(slots) && slots.length) {
        try {
            return entry(intervals(slots, yasnoStates), 'plan', publishedAt);
        } catch (_) {
            // Other queues and dates in the response can still contain usable schedules.
        }
    }
    return entry(null, 'waiting', publishedAt);
}

function parseYasno(payload) {
    requireThat(map(payload), 'Невідомий формат YASNO');
    const days = {};
    for (const [queue, schedules] of Object.entries(payload)) {
        if (!group(queue) || !map(schedules)) continue;
        const publishedAt = iso(schedules.updatedOn);
        for (const name of ['today', 'tomorrow']) {
            const row = schedules[name];
            const day = calendarDay(typeof row?.date === 'string' ? row.date.slice(0, 10) : null);
            if (!day) continue;
            const queues = days[day] ?? (days[day] = {});
            requireThat(!own(queues, queue), 'Дубль доби');
            queues[queue] = yasnoRow(row, publishedAt);
        }
    }
    return base(days);
}

function operatorTime(value) {
    const match = typeof value === 'string' && /^(\d\d):(\d\d):00$/.exec(value);
    return match && Number(match[2]) < 60 ? Number(match[1]) * 60 + Number(match[2]) : NaN;
}

const standardQueues = Array.from({ length: 12 }, (_, index) => (Math.floor(index / 2) + 1) + '.' + (index % 2 + 1));
const mykolaivStates = { OFF: '1', SURE_OFF: '1', PROBABLY_OFF: '2', ENABLE: '0' };
function mykolaiv(queues, slots, plans) {
    requireThat([queues, slots, plans].every(Array.isArray), 'Некоректні довідники');
    const names = new Map();
    for (const queue of queues) {
        if (group(queue?.name) && Number.isInteger(queue.id)) names.set(queue.id, queue.name);
    }
    const times = new Map();
    for (const slot of slots) {
        const start = operatorTime(slot?.start);
        const rawEnd = operatorTime(slot?.end);
        const end = rawEnd === 0 && start > 0 ? DAY : rawEnd;
        if (Number.isInteger(slot?.id) && start % 30 === 0 && end === start + 30 && end <= DAY) times.set(slot.id, [start, end]);
    }
    const distinctStarts = new Set([...times.values()].map(([start]) => start));
    requireThat(names.size > 0 && times.size === 48 && distinctStarts.size === 48, 'Неповний довідник');

    // The utility publishes a sparse matrix. Only a verified full-day publication
    // may use its ENABLE default for omitted slots (off.energy.mk.ua/js/app.js).
    const days = {}, batches = new Map();
    const uniqueNames = new Set(names.values());
    const catalogOK = names.size === queues.length && names.size === standardQueues.length &&
        standardQueues.every(queue => uniqueNames.has(queue)) && slots.length === 48;
    for (const plan of plans) {
        const start = iso(plan?.from), end = iso(plan?.to);
        requireThat(start !== null && Array.isArray(plan.series), 'Некоректний графік Миколаєва');
        const { day, minute } = clock(start);
        const midnight = instant(plus(day, 1), 0);
        const batch = batches.get(day) ?? { full: catalogOK, rows: new Map() };
        batch.full = batch.full && minute === 0 && start === instant(day, 0) &&
            (end === midnight - MIN || end === midnight) && plan.series.length > 0 &&
            Number.isInteger(plan.id);
        for (const item of plan.series) {
            const queue = names.get(item?.outage_queue_id);
            const time = times.get(item?.time_series_id);
            requireThat(queue && time, 'Невідома черга або інтервал Миколаєва');
            const type = item.type;
            requireThat(item.outage_schedule_id == null || item.outage_schedule_id === plan.id, 'Інтервал з іншого графіка');
            if (!own(mykolaivStates, type) || item.outage_schedule_id !== plan.id) batch.full = false;
            const rows = batch.rows.get(queue) ?? new Map();
            if (rows.get(time[0])?.type !== 'SURE_OFF') rows.set(time[0], {start: time[0], end: time[1], type});
            batch.rows.set(queue, rows);
        }
        batches.set(day, batch);
    }
    for (const [day, batch] of batches) {
        const queues = days[day] = {};
        for (const queue of names.values()) {
            const rows = batch.rows.get(queue);
            const missing = batch.full && rows?.size ? '0' : '?';
            queues[queue] = entry(intervals(rows?.values() ?? [], mykolaivStates, missing));
        }
    }
    return base(days);
}

function emergency(message) {
    return typeof message === 'string' && !/(?:якщо|у разі|в разі|може бути|не введено|не застосовано|не діють аварійні|скасовано).{0,65}(?:екстрен|аварійн)/i.test(message) &&
        /екстрен|аварійн/i.test(message) &&
        /графік.{0,70}не (?:ді[єю]|застосов|актуа)|(?:застосовано|діють|введено).{0,40}(?:екстрен|аварійн)/i.test(message);
}

function rowHealth(snapshot, row, now, issue) {
    const stamp = row?.updated ?? snapshot?.updated;
    const fetched = snapshot?.fetchedAt;
    const publishedAt = Number.isFinite(stamp) ? stamp : null;
    return {
        stale: publishedAt !== null && (now - publishedAt > 36 * 60 * MIN || publishedAt - now > 10 * MIN),
        cache: !!issue || row?.cached === true || !Number.isFinite(fetched) || now - fetched > 60 * MIN || fetched > now,
        unknown: row?.status === 'plan' && row.grid.includes('?'),
        publishedAt
    };
}

function health(snapshot, day, queue, now, issue) {
    return rowHealth(snapshot, select(snapshot, day, queue), now, issue);
}

const key = profile => profile.id + '|' + profile.group;
const retiredOperator = value => /ukrzaliznytsia|zaliznyts/i.test(value || '');
const resolveOperator = (id, variant) => id === 'dnipro' && /cek|tsek/i.test(variant || '') ? 'dnipro-cek' : id;

function param(value) {
    const parts = String(value || '').trim().split('|');
    if (parts.length === 1) return group(parts[0]) ? { id: 'uzhhorod', group: parts[0] } : null;
    const [id, variant] = parts;
    const queue = parts[parts.length - 1];
    if (!op(id) || !group(queue)) return null;
    if (parts.length === 2) return { id, group: queue };
    if (parts.length === 3 && !retiredOperator(variant)) return { id: resolveOperator(id, variant), group: queue };
    return null;
}

function profileKey(value) {
    const profile = param(value);
    return profile && key(profile) === value;
}

const hex = value => typeof value === 'string' && /^#?[0-9a-f]{6}$/i.test(value) ? value.replace('#', '').toUpperCase() : null;
function settings(value) {
    const input = map(value) ? value : {};
    const custom = {};
    for (const state of ['0', '1', '2', '?']) {
        const color = hex(input.custom?.[state]);
        if (color) custom[state] = color;
    }
    return {
        id: op(input.id) ? input.id : 'uzhhorod',
        group: group(input.group) ? input.group : '5.2',
        minutes: REFRESH.includes(input.minutes) ? input.minutes : 20,
        theme: ['auto', 'light', 'dark'].includes(input.theme) ? input.theme : 'auto',
        preset: own(PRESETS, input.preset) ? input.preset : 'system',
        chart: input.chart === 'mono' ? 'mono' : 'color',
        // Earlier builds stored "bars" even when no style had been chosen.
        style: input.style === 'strip' ? 'columns' : own(STYLES, input.style) ? input.style : 'auto',
        size: own(FAMILIES, input.size) ? input.size : 'medium',
        contrast: input.contrast !== false,
        custom,
        visible: Object.fromEntries(Object.keys(PARTS).map(part => [part, input.visible?.[part] !== false]))
    };
}

function prefs(value) {
    const input = map(value) ? value : {};
    const profiles = new Map();
    for (const row of Array.isArray(input.profiles) ? input.profiles : []) {
        if (!row || !op(row.id) || !group(row.group) || typeof row.name !== 'string') continue;
        const name = row.name.trim().slice(0, 40), id = key(row);
        if (name && !profiles.has(id)) profiles.set(id, { id: row.id, group: row.group, name });
        if (profiles.size === 8) break;
    }
    const calendars = Object.entries(map(input.calendars) ? input.calendars : {})
        .filter(([id, calendar]) => profileKey(id) && typeof calendar === 'string' && calendar.length < 200)
        .slice(0, 8);
    return {
        lite: input.lite === true,
        repo: repo(input.repo) || '',
        autoCheck: input.autoCheck === true,
        calendarCleanup: input.calendarCleanup === true,
        profiles: [...profiles.values()],
        alerts: map(input.alerts) ? input.alerts : {},
        looks: validPreferences(input.looks),
        calendars: Object.fromEntries(calendars)
    };
}

function repo(value) {
    const slug = String(value || '').trim().replace(/^https:\/\/github\.com\//i, '').replace(/\/$/, '');
    return /^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9_.-]{1,100}$/i.test(slug) && !slug.endsWith('/.') && !slug.endsWith('/..')
        ? slug
        : null;
}

const versionParts = VERSION.split('-')[0].split('.').map(Number);
function newer(value) {
    const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(value || '');
    if (!match) return false;
    for (let i = 0; i < versionParts.length; i++) {
        const difference = Number(match[i + 1]) - versionParts[i];
        if (difference !== 0) return difference > 0;
    }
    return VERSION.includes('-rc.');
}

function reminders(snapshot, profile, now, lead, issue) {
    if (![15, 30, 60].includes(lead) || snapshot?.warning) return [];
    const { day } = clock(now), wanted = [];
    for (const date of [day, plus(day, 1)]) {
        const row = select(snapshot, date, profile.group);
        const status = rowHealth(snapshot, row, now, issue);
        if (row?.status !== 'plan' || status.cache || status.stale || status.unknown) continue;
        for (const [a, b] of runList(wallGrid(date, row.grid), '1')) {
            if (a === 0) {
                const previous = select(snapshot, plus(date, -1), profile.group);
                const prior = rowHealth(snapshot, previous, now, issue);
                if (prior.cache || prior.stale || previous?.status !== 'plan' || previous.grid[DAY - 1] !== '0') continue;
            }
            const timestamp = instant(date, a);
            if (timestamp === null || timestamp - now > DAY_MS || timestamp - lead * MIN <= now + 1000) continue;
            wanted.push({ day: date, a, b, fire: timestamp - lead * MIN });
            if (wanted.length === 12) return wanted;
        }
    }
    return wanted;
}

function cleanHTML(html) {
    return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<\/(?:p|div|li)>|<br\s*\/?>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;|&#160;|&#xA0;/gi, ' ')
        .replace(/&ndash;|&#8211;/gi, '–')
        .replace(/&mdash;|&#8212;/gi, '—')
        .trim();
}

function localDay(text) {
    const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(text);
    return match ? calendarDay([match[3], match[2], match[1]].join('-')) : null;
}

function intervalCell(value, publishedAt) {
    const text = value.trim();
    if (/^очікується$/i.test(text)) return entry(null, 'waiting', publishedAt);
    if (/^(?:[-–—]|без відключень|без вимкнень|не заплановано)$/i.test(text)) return entry(UNEVENTFUL_DAY, 'plan', publishedAt);
    const grammar = /(\d{1,2}):(\d{2})\s*[-–—]\s*(\d{1,2}):(\d{2})/g;
    const matches = [...text.matchAll(grammar)];
    if (!matches.length || text.replace(grammar, '').replace(/[\s,;]+/g, '')) {
        return entry(UNKNOWN_DAY, 'plan', publishedAt);
    }
    const slots = [];
    for (const [, fromHour, fromMinute, toHour, toMinute] of matches) {
        if (Number(fromMinute) >= 60 || Number(toMinute) >= 60) return entry(UNKNOWN_DAY, 'plan', publishedAt);
        const start = Number(fromHour) * 60 + Number(fromMinute);
        const rawEnd = Number(toHour) * 60 + Number(toMinute);
        slots.push({ start, end: rawEnd === 0 && start > 0 ? DAY : rawEnd, type: 'outage' });
    }
    try {
        return entry(intervals(slots, { outage: '1' }, '0'), 'plan', publishedAt);
    } catch (_) {
        return entry(UNKNOWN_DAY, 'plan', publishedAt);
    }
}

function parseRivne(html) {
    const publication = /Оновлено\s*:\s*(\d\d\.\d\d\.\d{4})\s+(\d\d):(\d\d)/i.exec(cleanHTML(html));
    const publicationDay = localDay(publication?.[1]);
    const stamp = publicationDay && Number(publication[3]) < 60
        ? instant(publicationDay, Number(publication[2]) * 60 + Number(publication[3]))
        : null;
    const days = {};
    for (const [, table] of html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/gi)) {
        const rows = [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
            .map(([, row]) => [...row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(([, cell]) => cleanHTML(cell)));
        const hasHeader = rows.some(row => row.length === 13 && /^підчерга$/i.test(row[0]) &&
            standardQueues.every((queue, index) => row[index + 1] === queue));
        if (!hasHeader) continue;
        for (const [date, ...cells] of rows) {
            const day = localDay(date);
            if (!day || cells.length !== standardQueues.length) continue;
            requireThat(!own(days, day), 'Дубль дати Рівне');
            days[day] = Object.fromEntries(standardQueues.map((queue, index) => [queue, intervalCell(cells[index], stamp)]));
        }
    }
    requireThat(Object.keys(days).length, 'Таблиця Рівне недоступна');
    return base(days, stamp, null);
}

// Cleanup applies to reserved names inside the project data directory.
const CACHE_LIMIT_KB = 5000;
function storageKind(name) {
    if (/^(?:settings|features|maintenance|reset)\.json(?:\.bak)?$/.test(name)) return 'settings';
    if (/^(?:history|changes|plan|baseline)-[a-z0-9-]+-\d+(?:\.\d+)?\.json(?:\.bak)?$/.test(name)) return 'history';
    if (/^(?:source-[a-z0-9-]+|mykolaiv-dict|release-check|cal-sync-[a-z0-9.-]+)\.json(?:\.bak)?$/.test(name)) return 'cache';
    if (/^[a-z0-9.-]+\.json\.\d+-[a-z0-9]+\.tmp$/.test(name)) return 'temp';
    return 'other';
}

function evictionPlan(files, now, limit = CACHE_LIMIT_KB) {
    const drafts = files.map(file => ({ ...file, kind: storageKind(file.name) }))
        .filter(file => ['cache', 'history', 'temp'].includes(file.kind));
    const inventory = new Map(drafts.map(file => [file.name, file]));
    const removed = new Set();
    const sizeOf = file => Number.isFinite(file.kb) ? file.kb : 0;
    let size = drafts.reduce((total, file) => total + sizeOf(file), 0);

    function remove(name) {
        if (!inventory.has(name) || removed.has(name)) return;
        removed.add(name);
        size -= sizeOf(inventory.get(name));
    }

    function removeFamily(name) {
        remove(name);
        if (/^source-.+\.json$/.test(name) && !name.endsWith('-attempt.json')) {
            const stem = name.slice(0, -5);
            for (const suffix of ['.json.bak', '-attempt.json', '-attempt.json.bak']) remove(stem + suffix);
        }
    }

    for (const file of drafts) {
        const lifetime = file.kind === 'temp' ? DAY_MS : 7 * DAY_MS;
        if (Number.isFinite(file.modified) && now - file.modified >= lifetime) removeFamily(file.name);
    }
    const byAge = drafts.filter(file => file.kind !== 'temp')
        .sort((a, b) => (a.modified ?? 0) - (b.modified ?? 0) || a.name.localeCompare(b.name));
    for (const file of byAge) {
        if (size <= limit) break;
        removeFamily(file.name);
    }
    return [...removed];
}

function trimHistory(value, day) {
    if (!Array.isArray(value)) return [];
    const oldest = plus(day, -6);
    return value.filter(row => map(row) && typeof row.day === 'string' && row.day >= oldest &&
        row.day <= day && Number.isFinite(row.at) && Array.isArray(row.before) && Array.isArray(row.after)).slice(-40);
}

function ownedCalendarEvent(event, profile = null) {
    const match = /^svitlo\.ua\/calendar\/([a-z0-9-]+\|\d+(?:\.\d+)?)\/(\d{4}-\d{2}-\d{2})\/(\d+)-(\d+)(?:\n|$)/.exec(event?.notes || '');
    if (!match) return false;
    const [, owner, , start, end] = match;
    return !!profileKey(owner) && (!profile || profile === owner) &&
        event.title === 'Планове вимкнення · ' + param(owner).group && Number(start) < Number(end) && Number(end) <= DAY;
}

const APPEARANCE = ['theme', 'preset', 'chart', 'style', 'size', 'contrast', 'custom', 'visible'];
function appearanceOf(value) {
    const normalized = settings(value);
    return Object.fromEntries(APPEARANCE.map(field => [field, normalized[field]]));
}

function validPreferences(value) {
    if (!map(value)) return {};
    return Object.fromEntries(Object.entries(value).slice(0, 32)
        .filter(([id, appearance]) => profileKey(id) && map(appearance))
        .map(([id, appearance]) => [id, appearanceOf(appearance)]));
}

function portablePreferences(value) {
    return { ...prefs(value), repo: '', calendars: {}, alerts: {}, autoCheck: false, calendarCleanup: false };
}
function backupData(configuration, features) {
    return { format: 'svitlo-settings', schema: 1, settings: settings(configuration), features: portablePreferences(features) };
}
function parseBackup(text) {
    requireThat(typeof text === 'string' && text.length <= 100_000, 'Завелика резервна копія');
    const backup = JSON.parse(text);
    requireThat(backup?.format === 'svitlo-settings' && backup.schema === 1 && validSelection(backup.settings) &&
        map(backup.features), 'Некоректна резервна копія');
    return { settings: settings(backup.settings), features: portablePreferences(backup.features) };
}

const validSelection = value => map(value) && !!op(value.id) && group(value.group);

function calendarPlan(snapshot, profile, now, issue) {
    const result = {};
    if (issue || snapshot?.warning) return result;
    const { day } = clock(now);
    for (const date of [day, plus(day, 1)]) {
        const row = select(snapshot, date, profile.group);
        const status = rowHealth(snapshot, row, now, issue);
        if (row?.status !== 'plan' || status.cache || status.stale || status.unknown || row.grid.includes('2')) continue;
        const events = [];
        let valid = true;
        for (const [a, b] of runList(wallGrid(date, row.grid), '1')) {
            const start = instant(date, a);
            const end = b === DAY ? instant(plus(date, 1), 0) : instant(date, b);
            if (start === null || end === null || end <= start) {
                valid = false;
                break;
            }
            if (end > now) events.push({ day: date, a, b, start, end });
        }
        if (valid) result[date] = events;
    }
    return result;
}

function restorationReminders(snapshot, profile, now, issue) {
    const plan = calendarPlan(snapshot, profile, now, issue);
    return Object.values(plan).flat()
        .filter(event => {
            if (event.end <= now + 1000 || event.end - now > DAY_MS) return false;
            if (event.b !== DAY) return true;
            const following = plus(event.day, 1);
            return own(plan, following) && select(snapshot, following, profile.group)?.grid[0] === '0';
        })
        .slice(0, 12)
        .map(event => ({ ...event, fire: event.end }));
}

function historyUpdate(previous, day, timestamp, source, before, after) {
    const history = trimHistory(previous, day);
    if (before !== after) history.push({ day, at: timestamp, source, before: runList(before, '1'), after: runList(after, '1') });
    return history.slice(-40);
}

// Hash UTF-8 bytes incrementally. Scriptable does not need a DOM or external packages.
function fileIntegrity(text) {
    const h = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
    const k = [
        0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
        0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
        0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
        0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
        0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
        0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
        0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
        0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const w = new Uint32Array(64);
    const rotate = (x,n) => (x >>> n) | (x << (32-n));
    function compress() {
        let [a,b,c,d,e,f,g,last] = h;
        for (let i=0; i<64; i++) {
            if (i>=16) {
                const x = w[i-15], y = w[i-2];
                w[i] = w[i-16] + (rotate(x,7)^rotate(x,18)^(x>>>3)) +
                    w[i-7] + (rotate(y,17)^rotate(y,19)^(y>>>10));
            }
            const t1 = last + (rotate(e,6)^rotate(e,11)^rotate(e,25)) + ((e&f)^(~e&g)) + k[i] + w[i];
            const t2 = (rotate(a,2)^rotate(a,13)^rotate(a,22)) + ((a&b)^(a&c)^(b&c));
            last=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
        }
        h[0]+=a; h[1]+=b; h[2]+=c; h[3]+=d; h[4]+=e; h[5]+=f; h[6]+=g; h[7]+=last;
    }
    let count = 0;
    function push(byte) {
        const i = (count & 63) >>> 2;
        w[i] = (w[i]<<8) | byte;
        if (++count % 64 === 0) compress();
    }
    for (const ch of text) {
        const cp = ch.codePointAt(0);
        if (cp < 128) { push(cp); continue; }
        if (cp < 2048) push(192 | (cp>>>6));
        else {
            if (cp < 65536) push(224 | (cp>>>12));
            else { push(240 | (cp>>>18)); push(128 | ((cp>>>12)&63)); }
            push(128 | ((cp>>>6)&63));
        }
        push(128 | (cp&63));
    }
    const size = count;
    push(128);
    while (count % 64 !== 56) push(0);
    for (let i=7; i>=0; i--) push(Math.floor(size*8 / 256**i)&255);
    return {size, digest:'sha256:' + Array.from(h, n => n.toString(16).padStart(8,'0')).join('')};
}

// END_CORE
// Scriptable storage and transport are kept outside the presentation code.
function decodeJSON(body) {
    try {
        return JSON.parse(body);
    } catch (_) {
        return null;
    }
}

function snapshotOK(value) {
    return map(value?.days) && Array.isArray(value.groups) && value.groups.every(group) &&
        Number.isFinite(value.fetchedAt) && Object.entries(value.days).every(([day, rows]) =>
            calendarDay(day) && map(rows) && Object.keys(rows).every(queue => group(queue) && select(value, day, queue)));
}

function createStore(fm) {
    const documents = fm.documentsDirectory();
    const root = fm.joinPath(documents, 'Svitlo-UA-v6');
    const legacyRoots = ['Svitlo-UA-v5', 'Svitlo-Ukraine-v4', 'Svitlo-Zakarpattia-v2']
        .map(name => fm.joinPath(documents, name));
    if (!fm.fileExists(root)) fm.createDirectory(root, true);

    const path = name => fm.joinPath(root, name + '.json');
    const drop = file => { if (fm.fileExists(file)) fm.remove(file); };
    function readText(file) {
        if (!fm.fileExists(file)) return null;
        try {
            return fm.readString(file);
        } catch (_) {
            return null;
        }
    }
    const read = file => decodeJSON(readText(file));
    const get = name => read(path(name));
    const legacy = name => read(fm.joinPath(legacyRoots[0], name + '.json'));
    const backup = name => read(path(name) + '.bak');
    let dirty = false;

    function put(name, value, canCommit = null) {
        const file = path(name);
        const body = JSON.stringify(value);
        const previous = readText(file);
        if (previous === body) return;
        requireThat(previous !== null || !fm.fileExists(file), 'Неможливо прочитати наявний файл');
        const temporary = file + '.' + Date.now() + '-' + Math.random().toString(36).slice(2) + '.tmp';
        const parsed = decodeJSON(previous);
        const validate = name === 'settings' ? validSelection : /^source-.+/.test(name) && !name.endsWith('-attempt') ? snapshotOK : map;
        try {
            fm.writeString(temporary, body);
            requireThat(readText(temporary) === body, 'Неповний запис у сховище');
            requireThat(readText(file) === previous && (!canCommit || canCommit()), 'Дані вже змінені іншим віджетом');
            const usable = validate(parsed) || name.startsWith('history-') && Array.isArray(parsed);
            if (usable && !name.endsWith('-attempt')) {
                drop(file + '.bak');
                fm.copy(file, file + '.bak');
                requireThat(readText(file + '.bak') === previous, 'Помилка резервної копії');
            }
            requireThat(readText(file) === previous && (!canCommit || canCommit()), 'Дані вже змінені іншим віджетом');
            drop(file);
            try {
                fm.move(temporary, file);
            } catch (error) {
                if (previous !== null && !fm.fileExists(file)) fm.writeString(file, previous);
                throw error;
            }
            if (storageKind(name + '.json') !== 'settings') dirty = true;
        } finally {
            drop(temporary);
        }
    }

    function listFiles(dir = root) {
        if (!fm.fileExists(dir)) return [];
        return fm.listContents(dir)
            .filter(name => typeof name === 'string' && !name.includes('/') && name !== '.' && name !== '..')
            .map(name => ({ name, file: fm.joinPath(dir, name) }))
            .filter(item => !fm.isDirectory(item.file))
            .map(item => {
                const modified = fm.modificationDate(item.file);
                const kb = fm.fileSize(item.file);
                return { ...item, kb: Number.isFinite(kb) ? kb : null, modified: modified instanceof Date ? modified.getTime() : null };
            });
    }

    function clearLegacy() {
        for (const dir of legacyRoots) if (fm.fileExists(dir) && fm.isDirectory(dir)) fm.remove(dir);
    }
    function enforceBudget() {
        for (const name of evictionPlan(listFiles(), Date.now())) drop(fm.joinPath(root, name));
        dirty = false;
    }
    function removeKind(kind) {
        for (const file of listFiles()) if (storageKind(file.name) === kind) drop(file.file);
    }
    function prune() {
        const { day } = clock();
        const first = plus(day, -1), last = plus(day, 1);
        for (const file of listFiles()) {
            if (/^history-.*\.json(?:\.bak)?$/.test(file.name)) {
                const stored = read(file.file);
                const recent = trimHistory(stored, day);
                if (!recent.length) drop(file.file);
                else if (recent.length !== stored.length) fm.writeString(file.file, JSON.stringify(recent));
                continue;
            }
            if (!/^source-.*\.json(?:\.bak)?$/.test(file.name) || file.name.includes('-attempt.json')) continue;
            const snapshot = read(file.file);
            if (!map(snapshot?.days) || !Object.values(snapshot.days).every(map)) continue;
            const days = Object.fromEntries(Object.entries(snapshot.days).filter(([d]) => d >= first && d <= last));
            if (!Object.keys(days).length) drop(file.file);
            else if (Object.keys(days).length !== Object.keys(snapshot.days).length) {
                const kept = { ...snapshot, days, groups: groups(Object.values(days).flatMap(Object.keys)) };
                fm.writeString(file.file, JSON.stringify(kept));
            }
        }
        enforceBudget();
    }

    return { path, get, put, backup, legacy, drop, listFiles, legacyRoots, clearLegacy, enforceBudget, removeKind, prune,
        needsCleanup: () => dirty };
}

function loadConfiguration(store, fm) {
    const current = store.get('settings');
    const backup = validSelection(current) ? null : store.backup('settings');
    const reset = store.get('reset');
    let saved = validSelection(current) ? current : validSelection(backup) ? backup : null;
    const file = store.path('settings');
    if (!saved && !reset && !fm.fileExists(file) && !fm.fileExists(file + '.bak')) {
        const legacy = store.legacy('settings');
        if (map(legacy)) {
            const id = op(legacy.id) ? legacy.id : !legacy.id && op(legacy.region) && !retiredOperator(legacy.operator)
                ? resolveOperator(legacy.region, legacy.operator) : null;
            if (id && group(legacy.group)) saved = { ...legacy, id };
        }
    }
    const configuration = settings(saved);
    if (saved && !validSelection(current)) store.put('settings', configuration);

    const currentFeatures = store.get('features');
    const recoveredFeatures = map(currentFeatures) ? null : store.backup('features') ?? (!reset ? store.legacy('features') : null);
    const features = prefs(currentFeatures && map(currentFeatures) ? currentFeatures : recoveredFeatures);
    if (map(recoveredFeatures)) store.put('features', features);
    return { configuration, features, configured: !!saved };
}

function widgetURL(profile, action = 'menu', fixed = false) {
    return 'scriptable:///run?scriptName=' + encodeURIComponent(Script.name()) +
        '&svAction=' + action + '&svParam=' + encodeURIComponent(key(profile)) + '&svFixed=' + (fixed ? '1' : '0');
}

// One network budget per widget invocation, including optional update checks.
const widgetDeadline = config.runsInWidget ? Date.now() + 12000 : Infinity;
async function request(url, asText = false, deadline = widgetDeadline, retry = false) {
    const available = deadline - Date.now();
    requireThat(available >= 1000, 'Вичерпано час завантаження');
    const client = new Request(url);
    client.timeoutInterval = Math.min(retry ? 6 : 12, Math.floor(available / 1000));
    client.headers = {
        Accept: asText ? (url.includes('github.com/') ? 'application/octet-stream' : 'text/html') : 'application/json',
        'User-Agent': 'Svitlo-Scriptable/' + VERSION
    };
    let body;
    try {
        body = await client.loadString();
        requireThat(client.response?.statusCode === 200, 'HTTP ' + client.response?.statusCode);
    } catch (error) {
        const status = client.response?.statusCode;
        const temporary = [408, 502, 503, 504].includes(status) ||
            (!status && /timed? ?out|timeout|connection (?:was )?(?:lost|reset)|-1001\b|-1005\b/i.test(String(error)));
        const postponed = Object.keys(client.response?.headers ?? {}).some(key => key.toLowerCase() === 'retry-after');
        if (retry && temporary && !postponed && deadline - Date.now() >= 1500) {
            return request(url, asText, deadline);
        }
        throw error;
    }
    requireThat(typeof body === 'string' && body.length < 2_500_000, 'Завелика відповідь');
    return asText ? body : JSON.parse(body);
}

function cacheKey(operator, source, index) {
    if (source.kind === 'rivne') return 'source-' + operator + '-' + source.kind;
    return 'source-' + operator + '-' + (operator === 'rivne' ? 0 : index);
}

function mergeDays(previous, fresh, today) {
    const yesterday = plus(today, -1), tomorrow = plus(today, 1);
    const earliest = fresh.days[yesterday] ?? previous?.days?.[yesterday];
    const days = earliest ? { [yesterday]: earliest } : {};
    for (const day of [today, tomorrow]) {
        const newest = fresh.days[day];
        const older = previous?.days?.[day];
        if (!newest && !older) continue;
        const rows = { ...newest };
        for (const queue of Object.keys(older ?? {})) {
            const incoming = rows[queue];
            const missing = !incoming || incoming.status === 'plan' && incoming.grid === UNKNOWN_DAY;
            const outdated = missing ? select(previous, day, queue) : null;
            if (outdated) rows[queue] = { ...outdated, updated: outdated.updated ?? previous.updated, cached: true };
        }
        days[day] = rows;
    }
    return { ...fresh, days, groups: groups(Object.values(days).flatMap(Object.keys)) };
}

function rejectOlderRows(previous, fresh) {
    if (!previous) return;
    for (const [day, rows] of Object.entries(fresh.days)) {
        for (const [queue, row] of Object.entries(rows)) {
            const stored = select(previous, day, queue);
            if (!stored) continue;
            const nextStamp = row.updated ?? fresh.updated;
            const oldStamp = stored.updated ?? previous.updated;
            requireThat(!Number.isFinite(nextStamp) || !Number.isFinite(oldStamp) || nextStamp >= oldStamp, 'Старіший графік');
        }
    }
}

function createScheduleClient(store, refreshMinutes) {
    const readSnapshot = name => {
        const primary = store.get(name);
        if (snapshotOK(primary)) return { snap: primary, recovered: false };
        const backup = store.backup(name);
        const recovered = snapshotOK(backup);
        return { snap: recovered ? backup : null, recovered };
    };

    async function fetchMykolaiv(url, get) {
        const api = 'https://off.energy.mk.ua/api/';
        let catalog = store.get('mykolaiv-dict');
        if (!Array.isArray(catalog?.queues) || !Array.isArray(catalog?.slots) ||
            !Number.isFinite(catalog.at) || Date.now() - catalog.at > DAY_MS || catalog.at > Date.now()) {
            const queues = await get(api + 'outage-queue/by-type/3');
            const slots = await get(api + 'schedule/time-series');
            mykolaiv(queues, slots, []); // Do not persist a malformed dictionary for a day.
            catalog = { queues, slots, at: Date.now() };
            try { store.put('mykolaiv-dict', catalog); }
            catch (error) { console.log('Кеш: ' + String(error)); }
        }
        return mykolaiv(catalog.queues, catalog.slots, await get(api + 'v2/schedule/active'));
    }

    const adapters = {
        hourly: async (url, get) => hourly(await get(url)),
        yasno: async (url, get) => parseYasno(await get(url)),
        rivne: async (url, get) => parseRivne(await get(url, true)),
        mykolaiv: fetchMykolaiv
    };

    async function source(profile, adapter, index, force = false, deadline = Math.min(widgetDeadline, Date.now() + 18000)) {
        const name = cacheKey(profile.id, adapter, index);
        const attemptName = name + '-attempt';
        const now = Date.now();
        const { day } = clock(now);
        const attempt = store.get(attemptName) || {};
        const storage = readSnapshot(name);
        const saved = storage.snap;
        const interval = refreshMinutes() * MIN;
        const currentWindow = attempt.day === day && Number.isFinite(attempt.at) && attempt.at <= now &&
            Math.floor(attempt.at / interval) === Math.floor(now / interval);
        const active = attempt.pending && now - attempt.at < 20000;
        // Revalidate once near a transition, sharing the attempt across widget families.
        const row = currentWindow && !attempt.issue && !attempt.pending && now - attempt.at >= 5 * MIN
            ? select(saved, day, profile.group) : null;
        const minute = row?.status === 'plan' ? clock(now).minute : null;
        const nearChange = minute !== null && (row.grid[clock(attempt.at).minute] !== row.grid[minute] ||
            row.grid.slice(minute + 1, minute + 6) !== row.grid[minute].repeat(Math.min(5, DAY - minute - 1)));
        if (!force && !nearChange && currentWindow && (attempt.pending ? active && saved : saved || attempt.issue)) {
            return { snap: saved, pending: !!active, issue: attempt.issue || (storage.recovered ? 'Резервна копія графіка' : null) };
        }

        // Compare request identities, since simultaneous runs can start in the same millisecond.
        const token = now + '-' + Math.random().toString(36).slice(2);
        const ownsAttempt = () => store.get(attemptName)?.token === token;
        const currentResult = () => {
            const latest = readSnapshot(name);
            const marker = store.get(attemptName);
            return { snap: latest.snap ?? saved, pending: !!marker?.pending, issue: marker?.issue ||
                (latest.recovered || !latest.snap ? 'Збережений графік' : null) };
        };
        function finish(issue) {
            if (!ownsAttempt()) return;
            try { store.put(attemptName, { at: now, day, issue, token }, ownsAttempt); }
            catch (error) { console.log('Кеш: ' + String(error)); }
        }
        try {
            try {
                store.put(attemptName, { at: now, day, issue: 'Оновлення не завершено', pending: true, token });
            } catch (error) {
                // A read-only widget still gets a network result, without writing shared state.
                console.log('Кеш: ' + String(error));
            }
            requireThat(own(adapters, adapter.kind), 'Невідоме джерело');
            const get = (url, html = false) => request(url, html, deadline, op(profile.id).sources.length === 1);
            const fetched = await adapters[adapter.kind](adapter.url, get);
            requireThat(!fetched.sourceError, 'Помилка джерела');
            const previous = ownsAttempt() ? saved : readSnapshot(name).snap ?? saved;
            rejectOlderRows(previous, fetched);
            const finished = Date.now();
            const snap = mergeDays(previous, {
                ...fetched, source: adapter.name, sourceLink: adapter.link, fetchedAt: finished
            }, clock(finished).day);
            if (!ownsAttempt()) {
                const latest = currentResult();
                const owner = store.get(attemptName)?.token;
                return owner && owner !== attempt.token && latest.snap ? latest : { snap, issue: null };
            }
            store.put(name, snap, ownsAttempt);
            finish(null);
            return { snap, issue: null };
        } catch (error) {
            const issue = String(error).slice(0, 240);
            if (!ownsAttempt() && store.get(attemptName)?.token !== attempt.token) return currentResult();
            finish(issue);
            return { snap: readSnapshot(name).snap ?? saved, issue };
        }
    }

    function planPriority(row, quality) {
        if (row?.status !== 'plan' || row.grid === UNKNOWN_DAY) return 0;
        // Prefer fresh partial information over expired or cached forecasts.
        const freshness = quality.stale ? 0 : quality.cache ? 1 : 2;
        return 2 * freshness + (quality.unknown ? 1 : 2);
    }

    async function load(profile, force = false, batch = null) {
        const sources = op(profile.id)?.sources ?? [];
        if (!sources.length) return { snap: null, issue: NO_SOURCE, unsupported: true };
        const deadline = Math.min(widgetDeadline, Date.now() + 18000);
        let fallback = null;
        let denied = 0;
        for (const [index, adapter] of sources.entries()) {
            // Share raw operator responses only within one manual batch. Resolve each queue separately.
            const batchKey = batch && cacheKey(profile.id, adapter, index) + ':' + Math.floor(Date.now() / (refreshMinutes() * MIN));
            let result = batch?.get(batchKey);
            if (!result) {
                result = await source(profile, adapter, index, force, deadline);
                batch?.set(batchKey, result);
            }
            if (result.pending && select(result.snap, clock().day, profile.group)) return result;
            if (/\bHTTP 403\b/.test(result.issue)) denied++;
            const now = Date.now(), { day } = clock(now);
            const row = select(result.snap, day, profile.group);
            const status = rowHealth(result.snap, row, now, result.issue);
            const previous = select(fallback?.snap, day, profile.group);
            const previousStatus = fallback && rowHealth(fallback.snap, previous, now, fallback.issue);
            if (index && sources[index - 1].kind === adapter.kind && Number.isFinite(previous?.updated) && Number.isFinite(row?.updated) &&
                row.updated < previous.updated && !fallback.issue && !previousStatus.cache) continue;
            if (emergency(result.snap?.warning) || row?.status === 'emergency') return result;
            if (row?.status === 'waiting' && !status.cache && !status.stale) return result;
            if (row?.status === 'plan' && !status.cache && !status.stale && !status.unknown) return result;
            if (result.snap && (!fallback || planPriority(row, status) > planPriority(previous, previousStatus))) {
                fallback = result;
            }
        }
        if (fallback) return fallback;
        const restricted = denied === sources.length;
        return { snap: null, restricted, issue: restricted ? 'Доступ до джерела обмежено' : 'Графік недоступний' };
    }

    return { load, source };
}

// Widgets render one view model, using native text and one image per chart.
const axisHours = ['00', '06', '12', '18', '24'];
const stateLabels = {
    '0': 'За графіком є світло',
    '1': 'Планове вимкнення',
    '2': 'Можливе вимкнення',
    '?': 'Немає певних даних'
};

function describeSchedule(profile, result, timestamp) {
    const local = clock(timestamp);
    const { day, minute } = local;
    const followingDay = plus(day, 1);
    const today = select(result.snap, day, profile.group);
    const tomorrow = select(result.snap, followingDay, profile.group);
    const status = rowHealth(result.snap, today, timestamp, result.issue);
    const followingStatus = rowHealth(result.snap, tomorrow, timestamp, result.issue);
    const freshTomorrow = followingStatus.stale || followingStatus.cache ? null : tomorrow;
    const current = analysis(today, freshTomorrow, minute, day);
    // Keep the 24-hour axis, but never draw an outage in a skipped local hour.
    const shift = dayShift(day);
    const displayToday = current && shift?.delta < 0 ? {
        ...today, grid: today.grid.slice(0, shift.from) + '?'.repeat(-shift.delta) + today.grid.slice(shift.to)
    } : today;
    const isEmergency = emergency(result.snap?.warning) || today?.status === 'emergency';
    let warning = null;
    if (isEmergency) warning = status.cache || status.stale ? 'Аварійні · дані потребують перевірки' : 'Аварійні вимкнення';
    else if (today?.status === 'waiting') warning = 'Очікуємо графік';
    else if (result.unsupported || result.restricted) warning = result.issue;
    else if (!current) warning = 'Графік недоступний';
    else if (status.stale) warning = 'Застарілі дані';
    else if (status.cache) warning = 'Збережений графік';
    else if (result.snap?.warning) warning = 'Є попередження';
    const partial = !warning && current?.unknown;
    if (partial) warning = 'Є невідомі години';

    const nextChange = current?.target ?? null;
    const changeAt = nextChange === null ? null :
        instant(nextChange >= DAY ? followingDay : day, nextChange % DAY);
    const remaining = changeAt > timestamp ? Math.ceil((changeAt - timestamp) / MIN) : null;
    const untilEnd = current?.untilEnd === true;
    const tomorrowChange = nextChange !== null && nextChange >= DAY;
    const hour = nextChange === null ? '—' : hh(nextChange % DAY);
    const verb = { restore: 'До відновлення', outage: 'До вимкнення' }[current?.action] || 'За графіком';
    return {
        profile, day, minute, timestamp, fetchIssue: !!result.issue, fetchedAt: result.snap?.fetchedAt, today: displayToday, tomorrow, followingStatus, current, status, warning, partial, isEmergency,
        nextChange, changeAt, remaining, untilEnd, tomorrowChange, hour, verb, unsupported: !!result.unsupported,
        target: untilEnd ? 'До кінця дня' : hour
    };
}

function widgetPalette(look, accessory) {
    if (accessory) {
        const white = Color.white();
        return { text: white, muted: white, ink: Object.fromEntries(Object.keys(stateLabels).map(state => [state, white])) };
    }
    const dark = look.theme === 'dark' || look.theme === 'auto' && Device.isUsingDarkAppearance();
    const colors = PALETTES[look.preset][dark ? 'dark' : 'light'];
    const [bg, label, subtle] = colors.slice(0, 3).map(value => new Color(value));
    const mono = look.chart === 'mono' || look.preset === 'mono';
    const states = ['0', '1', '2', '?'];
    const ink = Object.fromEntries(states.map((state, index) =>
        [state, mono ? label : new Color(look.custom[state] || colors[index + 3])]));
    return { bg, light: !dark, text: label, muted: subtle, ink, tint: mono ? label : null };
}

function text(parent, value, size, color, bold = false, lines = 1) {
    const node = parent.addText(String(value));
    node.font = bold ? Font.semiboldSystemFont(size) : Font.systemFont(size);
    node.textColor = color;
    node.lineLimit = lines;
    node.minimumScaleFactor = 0.72;
    return node;
}

function chartCanvas(width, height) {
    const canvas = new DrawContext();
    canvas.size = new Size(width, height);
    canvas.opaque = false;
    canvas.respectScreenScale = true;
    return canvas;
}

function paintRect(canvas, x, y, width, height, color) {
    if (width <= 0 || height <= 0) return;
    canvas.setFillColor(color);
    canvas.fillRect(new Rect(x, y, width, height));
}

function paintShape(canvas, vertices, color) {
    const shape = new Path();
    shape.addLines(vertices);
    shape.closeSubpath();
    canvas.addPath(shape);
    canvas.setFillColor(color);
    canvas.fillPath();
}

function chartImage(parent, canvas, tint = null) {
    const picture = parent.addImage(canvas.getImage());
    picture.imageSize = canvas.size;
    if (tint) picture.tintColor = tint;
}

function centeredChart(parent, canvas, tint) {
    const row = parent.addStack();
    row.addSpacer();
    chartImage(row, canvas, tint);
    row.addSpacer();
}

function formatChart(palette, look) {
    const heights = look.contrast ? { '0': 9, '1': 18, '2': 12, '?': 3 } : { '0': 11, '1': 16, '2': 13, '?': 4 };
    const mark = look.visible.marker;

    function bars(model, width, withAxis = false) {
        const plotHeight = withAxis ? 22 : 27;
        const canvas = chartCanvas(width, plotHeight + (withAxis ? 10 : 0));
        const baseline = plotHeight - 2;
        const scale = width / DAY;
        const gap = Math.min(.8, width / 48 * .18);
        for (const [start, end, state] of segments(model.today.grid)) {
            const height = heights[state] * (withAxis ? .85 : 1);
            const span = (end - start) * scale;
            const length = span - (end % 30 === 0 ? Math.min(gap, span / 2) : 0);
            paintRect(canvas, start * scale, baseline - height, length, height, palette.ink[state]);
        }
        if (mark && Number.isFinite(model.minute)) {
            const x = Math.max(3, Math.min(width - 3, model.minute * scale));
            paintShape(canvas, [new Point(x - 3, 0), new Point(x + 3, 0), new Point(x, 5)], palette.text);
            paintRect(canvas, x - .7, 5, 1.4, baseline - 5, palette.text);
        }
        if (withAxis) {
            canvas.setTextAlignedCenter();
            canvas.setTextColor(palette.muted);
            canvas.setFont(Font.semiboldSystemFont(8));
            axisHours.forEach((label, index) => {
                const y = plotHeight, x = Math.max(0, Math.min(width - 14, index * width / 4 - 7));
                canvas.drawTextInRect(label, new Rect(x, y, 14, 10));
            });
        }
        return canvas;
    }

    function ring(model, size, center = null, showHours = true) {
        const canvas = chartCanvas(size, size);
        const midpoint = size / 2, radius = size * (showHours ? .34 : .45);
        const position = (cosine, sine, distance) => new Point(midpoint + sine * distance, midpoint - cosine * distance);
        const polar = (r, angle) => position(Math.cos(angle), Math.sin(angle), r);
        const radiansPerMinute = 2 * Math.PI / DAY;
        for (const [start, end, state] of segments(model.today.grid)) {
            const inset = Math.min(.006, (end - start) * radiansPerMinute / 4);
            const first = start * radiansPerMinute + inset;
            const last = end * radiansPerMinute - inset;
            const innerRadius = radius - heights[state] / 18 * size * (showHours ? .15 : .115);
            const vertices = new Array(10);
            for (let i = 0; i < 5; i++) {
                const angle = first + (last - first) * i / 4;
                const cosine = Math.cos(angle), sine = Math.sin(angle);
                vertices[i] = position(cosine, sine, radius);
                vertices[9 - i] = position(cosine, sine, innerRadius);
            }
            paintShape(canvas, vertices, palette.ink[state]);
        }
        if (mark && Number.isFinite(model.minute)) {
            const angle = model.minute * radiansPerMinute, outer = radius + size * .045;
            paintShape(canvas, [polar(outer, angle - .065), polar(outer, angle + .065), polar(radius - size * .06, angle)], palette.light ? new Color('777777') : palette.text);
        }
        canvas.setTextAlignedCenter();
        // A light app theme can still be displayed on dark tinted wallpaper.
        function dialLabel(label, rect) {
            if (palette.light) {
                canvas.setTextColor(palette.text);
                const edge = Math.min(1.2, size * .009);
                for (const [dx, dy] of [[-edge,0],[edge,0],[0,-edge],[0,edge]]) {
                    canvas.drawTextInRect(label, new Rect(rect.x + dx, rect.y + dy, rect.width, rect.height));
                }
            }
            canvas.setTextColor(showHours ? Color.white() : palette.text);
            canvas.drawTextInRect(label, rect);
        }
        if (center && !showHours) {
            // DrawContext wraps text inside its rectangle. Center on the full canvas
            // so a wide time such as 22:00 never wraps at the last digit.
            const isTime = /^\d{2}:\d{2}$/.test(center[0]);
            const firstSize = isTime ? .188 : Math.min(.15, .78 / center[0].length);
            const secondSize = Math.min(.115, .78 / center[1].length);
            const gap = .026;
            const top = (.99 - (firstSize + secondSize) * 1.22 - gap) / 2;
            const drawLine = (value, fontSize, y) => {
                canvas.setFont(Font.semiboldSystemFont(size * fontSize));
                dialLabel(value, new Rect(0, size * y, size, size * fontSize * 1.26));
            };
            drawLine(center[0], firstSize, top);
            drawLine(center[1], secondSize, top + firstSize * 1.22 + gap);
        } else if (center) {
            canvas.setFont(Font.semiboldSystemFont(Math.min(30, size * (center[0].length > 6 ? .078 : .112))));
            dialLabel(center[0], new Rect(size * .24, size * .36, size * .52, size * .15));
            const captionSize = Math.min(19, size * .08, size * .59 / Math.max(1, center[1].length));
            canvas.setFont(Font.semiboldSystemFont(captionSize));
            dialLabel(center[1], new Rect(size * .25, size * .51, size * .50, size * .12));
        } else {
            canvas.setFont(Font.semiboldSystemFont(size * .11));
            dialLabel('24 год', new Rect(size * .26, size * .43, size * .48, size * .18));
        }
        if (showHours) {
            const fontSize = Math.min(16, size * .108);
            canvas.setFont(Font.semiboldSystemFont(fontSize));
            const offset = fontSize * .60 / size;
            const positions = [[.42, .08-offset], [.84, .50-offset], [.42, .92-offset], [0, .50-offset]];
            positions.forEach(([x, y], index) => dialLabel(axisHours[index], new Rect(size * x, size * y, size * .16, size * .14)));
        }
        return canvas;
    }

    function legend(parent, states, compact = false) {
        const labels = { '0': compact ? 'Є' : 'Є світло', '1': compact ? 'Вимк.' : 'Вимкнення', '2': 'Можливо', '?': 'Невідомо' };
        const row = parent.addStack();
        row.centerAlignContent();
        for (const state of states) {
            text(row, labels[state], compact ? 8 : 9, palette.muted);
            row.addSpacer(2);
            const sample = chartCanvas(6, 18);
            const height = heights[state];
            paintRect(sample, 1, 18 - height, 4, height, palette.ink[state]);
            chartImage(row, sample, palette.tint);
            row.addSpacer(5);
        }
    }

    return { bars, ring, legend };
}

function renderAccessory(widget, view, charts, colors, family, fixed) {
    const { current, warning, status, isEmergency, untilEnd, nextChange, hour, target, verb, tomorrowChange } = view;
    const rectangular = family === 'accessoryRectangular';
    let headline = view.partial ? stateLabels[current.state] : warning || stateLabels[current?.state];
    if (!warning && untilEnd) {
        headline = 'Є світло до кінця дня';
        if (rectangular && nextChange !== null) headline = 'До кінця дня · зав. ' + hour;
    } else if (!warning && nextChange !== null) {
        const span = current.action === 'outage' && !tomorrowChange &&
            current.off.find(([start, end]) => start === nextChange && (end === DAY || view.today.grid[end] === '0'));
        headline = rectangular && span ? 'Вимк. ' + range(span)
            : (current.action === 'restore' ? 'Світло з ' : 'Вимк. о ') + target + (tomorrowChange ? ' завтра' : '');
    }

    if (family === 'accessoryInline') {
        text(widget, headline, 12, colors.text);
        return;
    }
    if (family === 'accessoryCircular') {
        const short = view.unsupported ? NO_SOURCE : isEmergency ? 'Аварійні' : !current ? 'Немає даних' : warning
            ? status.cache ? 'Кеш' : status.stale ? 'Застаріло' : current?.unknown ? 'Невідомо' : warning
            : { restore: 'Світло', outage: 'Вимк.' }[current?.action] || { '0': 'Є за граф.', '1': 'Вимк.', '2': 'Можливо' }[current?.state] || 'Невідомо';
        if (current && !isEmergency) {
            const center = !warning && untilEnd ? ['До кінця', 'дня']
                : (!warning || view.partial) && current.state === '2' ? ['Можливе', 'вимк.']
                : !warning && current.state === '1' && nextChange === null ? ['Триває', 'вимк.']
                : [warning ? '—' : target, tomorrowChange && !warning ? 'Світло зав.' : short];
            centeredChart(widget, charts.ring(view, 58, center, false));
        } else {
            text(widget, 'Світло', 10, colors.text, true);
            text(widget, short, 10, colors.text, true, 2);
        }
        return;
    }

    const header = widget.addStack();
    header.centerAlignContent();
    header.addSpacer();
    const interval = headline.startsWith('Вимк. ') && headline.includes('–');
    const headlineSize = interval ? 18 : headline.length > 18 ? 11 : 13;
    const heading = text(header, headline, headlineSize, colors.text, true, 1);
    if (interval) heading.centerAlignText();
    if (fixed && headline.length <= 18 && !headline.includes('–')) {
        header.addSpacer(4);
        text(header, view.profile.group, 9, colors.muted, true);
    }
    header.addSpacer();
    if (current && !isEmergency) {
        const screen = Device.screenSize();
        const width = Math.min(142, Math.floor(Math.min(screen.width, screen.height) * .365));
        widget.spacing = 0;
        widget.addSpacer(6);
        centeredChart(widget, charts.bars(view, width, true));
    }
}

function addBarTicks(widget, width, color, refreshURL = null) {
    const row = widget.addStack();
    row.addSpacer();
    if (refreshURL) {
        row.centerAlignContent();
        row.addSpacer(18);
    }
    const labels = row.addStack();
    labels.size = new Size(width, 10);
    axisHours.forEach((label, index) => {
        if (index) labels.addSpacer();
        text(labels, label, 8, color);
    });
    row.addSpacer();
    if (refreshURL) {
        const action = row.addStack();
        action.size = new Size(18, 18);
        action.centerAlignContent();
        action.addSpacer();
        text(action, '↻', 13, color, true);
        action.url = refreshURL;
    }
}

function outageTotal(summary) {
    if (!summary.total && summary.unknown) return 'Невідомо';
    return (summary.unknown ? '≥ ' : '') + dur(summary.total);
}

function tomorrowSummary(view, summary) {
    const { tomorrow, followingStatus } = view;
    if (!tomorrow) return view.fetchIssue ? 'графік недоступний' : 'графіка ще немає';
    if (followingStatus.stale) return 'застарілі дані';
    if (followingStatus.cache) return 'збережений графік';
    if (tomorrow.status === 'emergency') return 'аварійні вимкнення';
    if (tomorrow.status === 'waiting') return 'графіка ще немає';
    if (!summary) return 'графік недоступний';
    if (summary.unknown && !summary.total) return 'неповний графік';
    const parts = [];
    if (summary.total) parts.push('вимкнення · ' + (summary.unknown ? '≥ ' : '') + dur(summary.total));
    if (summary.possible) parts.push('можливі вимкнення · ' + dur(summary.possible));
    return parts.join(', ') || 'вимкнень не заплановано';
}

function countdown(parent, view, compact, size, color) {
    const prefix = compact ? 'Через' : view.verb + (view.tomorrowChange ? ' завтра' : '') + ' ·';
    if (typeof parent.addDate === 'function' && !view.warning) {
        const line = parent.addStack();
        line.centerAlignContent();
        text(line, prefix, size, color);
        line.addSpacer(3);
        const clockNode = line.addDate(new Date(view.changeAt));
        clockNode.font = Font.systemFont(size);
        clockNode.textColor = color;
        clockNode.applyTimerStyle();
    } else {
        text(parent, prefix + ' ' + dur(view.remaining), size, color);
    }
}

// Keep the first pending interval in view even after a busy morning.
function homeLayout(view, options, tall, stacked, dual) {
    const { current, minute, warning } = view;
    const off = current.off;
    const pressure = Number(!!warning) + Number(!!current.possible || current.unknown);
    const limit = stacked && !tall ? Math.max(1, 3 - pressure - Number(!!dual)) : 5;
    const upcoming = off.findIndex(([,end]) => end > minute);
    const start = Math.min(Math.max(0, off.length - limit), upcoming < 0 ? off.length : upcoming);
    const rows = options.list ? off.slice(start, start + limit) : [];
    const more = options.list && rows.length < off.length;
    const extra = (warning ? 18 : 0) + (current.possible ? 14 : 0) +
        (options.legend && (current.possible || current.unknown) ? 18 : 0);
    const screen = Device.screenSize();
    const width = Math.min(screen.width, screen.height);
    const budget = (tall ? 326 : 187) - rows.length * 12 - extra - (more ? 14 : 0);
    const size = Math.min(budget, width - 80, Math.floor(width * (tall ? .80 : .52)));
    // Reserve room for both headings, dividers and the two-column row on narrow phones.
    const available = Math.max(86, size - (width < 365 && !tall ? 22 : 0));
    const primary = dual ? Math.min(Math.max(86, available - 14), Math.floor(width * .43)) : available;
    const secondary = Math.min(Math.max(64, Math.floor(primary * .61)), Math.floor(width * .25));
    return {rows, more, primary, secondary};
}

function renderHome(widget, view, charts, colors, look, family, fixed) {
    const { profile, day, current, warning, isEmergency, target, nextChange, untilEnd, tomorrowChange, hour, verb } = view;
    const compact = family === 'small', wide = family.startsWith('extraLarge'), large = wide || family === 'large';
    const options = look.visible;
    const wideChart = wide && Device.isPad?.();
    const usable = !!current && !isEmergency;
    const style = look.style === 'auto' ? (compact || large ? 'ring' : 'columns') : look.style;
    const tomorrowDay = plus(day, 1);
    const tomorrowPlan = (large || style !== 'none' && view.minute >= 18 * 60 && untilEnd) && !view.followingStatus.cache && !view.followingStatus.stale && !isEmergency &&
        (large || !warning) &&
        analysis(view.tomorrow, null, 0, tomorrowDay);
    const showTomorrow = large && style !== 'none' && tomorrowPlan;
    const eveningPreview = !large && style !== 'none' && view.minute >= 18 * 60 && untilEnd && tomorrowPlan;
    const preview = showTomorrow || eveningPreview ? {today: view.tomorrow, minute: null} : null;
    const tomorrowHeading = 'Завтра · ' + dateLabel(tomorrowDay);
    const chartSummary = eveningPreview ? tomorrowPlan : current;
    const chartModel = eveningPreview ? preview : view;
    const ring = style === 'ring';
    const dialTint = colors.light ? null : colors.tint;
    const tall = family === 'extraLargePortrait' || family === 'extraLarge' && !wideChart;
    const stackedRing = ring && (family === 'large' || tall);
    const split = ring && !compact && !stackedRing && usable;
    const centered = family === 'medium' && usable;
    const pinRefresh = centered && options.refresh;
    const tickRefresh = pinRefresh && style === 'columns';
    const refreshHeight = 14;
    if (stackedRing || compact && ring) widget.spacing = 1;
    if (compact && ring) widget.setPadding(7, 9, 7, 9);
    if (centered) {
        widget.spacing = tickRefresh ? 1 : 0;
        widget.setPadding(6, 11, 6, 11);
    }
    if (pinRefresh && !tickRefresh) widget.addSpacer(refreshHeight);
    if (usable && (centered || compact || large)) widget.addSpacer();
    const row = split ? widget.addStack() : null;
    const content = split ? row.addStack() : widget;
    if (split) {
        row.centerAlignContent();
        content.layoutVertically();
        content.spacing = 2;
    }
    const boost = large ? (tall ? 3 : 2) : 0;
    const header = content.addStack();
    text(header, 'Світло', compact ? 13 : 15 + boost, colors.text, true);
    header.addSpacer();
    text(header, 'Черга ' + profile.group, compact ? 11 : 13 + boost, colors.text, true);
    const showLegend = usable && (style === 'columns' || stackedRing) && options.legend && !compact;
    if (options.date || showLegend) {
        const metadata = content.addStack();
        metadata.centerAlignContent();
        if (options.date) text(metadata, op(profile.id).region + ' · ' + dateLabel(day), large ? 10 : 9, colors.muted);
        if (showLegend) {
            metadata.addSpacer();
            charts.legend(metadata, ['0', '1']);
        }
    }
    if (warning && (usable || isEmergency)) {
        const saved = view.status.cache && !view.today?.cached && Number.isFinite(view.fetchedAt) && view.fetchedAt <= view.timestamp
            ? clock(view.fetchedAt) : null;
        const stamp = saved ? (saved.day === day ? '' : dateLabel(saved.day) + ' ') + hh(saved.minute) : '';
        text(content, warning, 9, colors.muted, true, 2);
        if (stamp) text(content, 'Отримано ' + stamp, 9, colors.muted);
    }
    if (!usable) {
        widget.addSpacer();
        text(widget, isEmergency ? 'Плановий графік може не діяти' : warning || 'Графік недоступний', 15, colors.text, true, 3);
        widget.addSpacer();
        return;
    }

    const action = { outage: 'Вимкнення', restore: 'Відновлення' }[current.action];
    const showTimeLabel = !stackedRing && !untilEnd && action && nextChange !== null;
    const nextOutage = showTimeLabel && current.action === 'outage' && !tomorrowChange
        ? current.off.find(([start, end]) => start === nextChange && (end === DAY || view.today.grid[end] === '0'))
        : null;
    const outageLabel = compact ? 'Вимк.' : 'Вимкнення';
    const timeLabel = nextOutage ? (compact ? outageLabel : 'Наступне вимкнення') : (current.action === 'outage' ? outageLabel : action) + (tomorrowChange ? ' завтра о' : ' о');
    // Keep the interval outside the narrow column beside the small dial.
    const fullWidth = compact && ring;
    if (fullWidth) {
        text(content, showTimeLabel ? timeLabel : stateLabels[current.state], 10, colors.text, true);
        if (nextOutage || untilEnd || nextChange !== null)
            text(content, nextOutage ? range(nextOutage) : target, 17, colors.text, true);
    }
    const body = content.addStack();
    body.centerAlignContent();
    const status = body.addStack();
    status.layoutVertically();
    status.spacing = 2;
    if (!fullWidth) text(status, showTimeLabel ? timeLabel : stateLabels[current.state],
        compact || split ? 10 : 11 + boost, colors.text, true, 2);
    const size = nextOutage ? (compact || split ? 17 : 24)
        : untilEnd ? (compact || split ? 16 : 20) : compact ? 24 : split ? 28 : 32;
    if (!fullWidth && !stackedRing && (untilEnd || nextChange !== null)) text(status, nextOutage ? range(nextOutage) : target, size, colors.text, true, untilEnd ? 2 : 1);
    if (untilEnd && nextChange !== null) {
        if (!eveningPreview) text(status, outageLabel + ' завтра · ' + hour, 10, colors.muted, false, 2);
    } else if (options.countdown && view.remaining !== null) {
        countdown(status, view, compact, compact ? 9 : 10 + boost, colors.muted);
    } else if (current.state === '1' && nextChange === null) {
        text(status, 'Час відновлення невідомий', 10, colors.muted, false, 2);
    }
    if (options.total) {
        let stack = status;
        if (!compact && !split) {
            body.addSpacer();
            stack = body.addStack();
            stack.layoutVertically();
        }
        text(stack, eveningPreview ? 'За добу' : outageLabel + ' за добу', 9 + boost, colors.muted);
        text(stack, outageTotal(chartSummary), compact || split ? 13 : 18 + boost, colors.text, true);
    }
    if (eveningPreview) {
        const heading = content.addStack();
        text(heading, tomorrowHeading, 9, colors.muted, true);
        if (nextChange !== null) {
            heading.addSpacer();
            text(heading, outageLabel + ' о ' + hour, 9, colors.text, true);
        }
    }
    if (showTomorrow) text(content, 'Сьогодні · ' + dateLabel(day), large ? 10 : 9, colors.muted, true);
    const layout = homeLayout(view, options, tall, stackedRing, showTomorrow);
    if (ring && (compact || stackedRing)) {
        const screen = Device.screenSize();
        const shortSide = Math.min(screen.width, screen.height);
        if (compact) {
            const reserve = (warning ? 12 : 0) + (eveningPreview ? 10 : 0) + (chartSummary.possible ? 11 : 0);
            const ringSize = Math.max(44, Math.min(66, Math.floor(shortSide * .18)) - reserve);
            body.addSpacer();
            chartImage(body, charts.ring(chartModel, ringSize), dialTint);
        } else {
            const ringSize = layout.primary;
            const caption = action || 'За графіком';
            const clockTime = hour + (tomorrowChange ? ' зав.' : '');
            const center = untilEnd ? ['До кінця', 'дня'] : action ? [clockTime, caption]
                : current.state === '2' ? ['Можливе', 'вимкнення']
                : current.state === '1' ? ['Триває', 'вимкнення']
                : current.state === '0' ? ['Є світло', 'за планом'] : ['Немає', 'даних'];
            widget.addSpacer();
            if (showTomorrow) {
                const chartsRow = widget.addStack();
                chartsRow.centerAlignContent();
                chartsRow.addSpacer();
                chartImage(chartsRow, charts.ring(view, layout.primary, center), dialTint);
                chartsRow.addSpacer(4);
                const next = chartsRow.addStack();
                next.layoutVertically();
                text(next, tomorrowHeading, 9, colors.muted, true);
                chartImage(next, charts.ring(preview, layout.secondary), dialTint);
                chartsRow.addSpacer();
            } else {
                centeredChart(widget, charts.ring(view, ringSize, center), dialTint);
            }
        }
    }
    if (style === 'columns') {
        const screen = Device.screenSize();
        const shortSide = Math.min(screen.width, screen.height);
        const width = compact ? 115 : Math.min(wideChart ? 410 : 290, Math.max(1, shortSide - (tickRefresh ? 126 : 90)));
        centeredChart(widget, charts.bars(chartModel, width), colors.tint);
        if (!compact) addBarTicks(widget, width, colors.muted, tickRefresh ? widgetURL(profile, 'refresh', fixed) : null);
    } else if (ring && !stackedRing && options.legend) {
        charts.legend(status, ['0', '1'], compact);
    }
    if (options.legend && style !== 'none' && !compact && (chartSummary.possible || chartSummary.unknown)) {
        charts.legend(content, [...(chartSummary.possible ? ['2'] : []), ...(chartSummary.unknown ? ['?'] : [])]);
    }
    if (chartSummary.possible) text(content, 'Можливі вимкнення: ' + dur(chartSummary.possible), 9, colors.muted, false, 2);
    if (stackedRing) widget.addSpacer();
    if (large && options.list && current.off.length) {
        widget.addSpacer(8);
        text(widget, 'Вимкнення сьогодні', 12 + boost, colors.text, true);
        for (const [start, end] of layout.rows) {
            const line = widget.addStack();
            text(line, range([start, end]), 11 + boost, colors.text, true);
            line.addSpacer();
            text(line, dur(elapsed(day, start, end)), 10 + boost, colors.muted);
        }
        if (layout.more) text(widget, 'Інші інтервали — у меню', 9, colors.muted);
    }
    if (showTomorrow && !stackedRing) {
        text(widget, tomorrowHeading, 10, colors.muted, true);
        const width = Math.min(180, Math.floor(Device.screenSize().width * .48));
        const chart = ring ? charts.ring(preview, 76) : charts.bars(preview, width, true);
        centeredChart(widget, chart, ring ? dialTint : colors.tint);
    }
    const hasSummary = wide && options.list || large && !preview && style !== 'none' || showTomorrow;
    const listedNext = large && options.list && layout.rows.some(([start]) => start > view.minute);
    const showNext = options.next && current.off.some(([start]) => start > view.minute) && !nextOutage && !eveningPreview && !listedNext && !fullWidth;
    const inlineRefresh = hasSummary && stackedRing && options.refresh && !showNext;
    if (hasSummary) {
        const summaryRow = inlineRefresh ? widget.addStack() : widget;
        text(summaryRow, 'Завтра: ' + tomorrowSummary(view, tomorrowPlan), 11 + boost, colors.muted, true, 2);
        if (inlineRefresh) {
            summaryRow.addSpacer();
            const button = summaryRow.addStack();
            text(button, '↻', 13, colors.text, true);
            button.url = widgetURL(profile, 'refresh', fixed);
        }
    }

    const showRefresh = !inlineRefresh && options.refresh && !compact && !pinRefresh;
    if (showNext || showRefresh) {
        const footer = content.addStack();
        footer.centerAlignContent();
        if (showNext) text(footer, compact ? current.nextText.replace('сьогодні ', '') : current.nextText, compact ? 9 : 10, colors.text, true, 2);
        footer.addSpacer();
        if (showRefresh) {
            const action = footer.addStack();
            text(action, '↻', 13, colors.text, true);
            action.url = widgetURL(profile, 'refresh', fixed);
        }
    }
    if (split) {
        const screen = Device.screenSize();
        const shortSide = Math.min(screen.width, screen.height);
        const size = wideChart ? 200 : large ? Math.min(148, shortSide * .4) : Math.min(124, Math.max(96, shortSide * .31));
        row.addSpacer(7);
        chartImage(row, charts.ring(chartModel, size), dialTint);
    }
    if (large || centered || compact) widget.addSpacer();
    if (pinRefresh && !tickRefresh) {
        const footer = widget.addStack();
        footer.size = new Size(0, refreshHeight);
        footer.centerAlignContent();
        footer.addSpacer();
        const action = footer.addStack();
        text(action, '↻', 13, colors.text, true);
        action.url = widgetURL(profile, 'refresh', fixed);
    }
}

// Request a redraw at the first state transition, including uncertain periods.
// Scriptable can reuse the cached day until the normal network refresh.
function nextRefresh(model, interval) {
    const { timestamp, current, today, minute, isEmergency } = model;
    const regular = (Math.floor(timestamp / interval) + 1) * interval;
    if (!current || isEmergency) return regular;
    const start = Math.floor(timestamp / MIN) * MIN;
    for (let at = start + MIN; at < regular; at += MIN) {
        const index = minute + (at - start) / MIN;
        if (today.grid[index] !== current.state) {
            return at - timestamp > 10 * MIN ? at - 5 * MIN : at;
        }
    }
    return regular;
}

function renderWidget(profile, result, family, fixed, look) {
    const accessory = family.startsWith('accessory');
    const now = Date.now();
    const model = describeSchedule(profile, result, now);
    const colors = widgetPalette(look, accessory);
    const charts = formatChart(colors, look);
    const widget = new ListWidget();
    const interval = look.minutes * MIN;
    widget.refreshAfterDate = new Date(nextRefresh(model, interval));
    widget.spacing = 2;
    widget.url = widgetURL(profile, 'menu', fixed);
    if (accessory) {
        widget.setPadding(0, 0, 0, 0);
        const centerAccessory = family === 'accessoryCircular' || family === 'accessoryRectangular';
        if (centerAccessory) widget.addSpacer();
        renderAccessory(widget, model, charts, colors, family, fixed);
        if (centerAccessory) widget.addSpacer();
    } else {
        widget.setPadding(10, 11, 10, 11);
        widget.backgroundColor = colors.bg;
        renderHome(widget, model, charts, colors, look, family, fixed);
    }
    return widget;
}

// Calendar and notification services retain the identifiers used by existing installations.
function calendarTitle(profile) {
    return 'Планове вимкнення · ' + profile.group;
}

function createCalendarService(store, features) {
    async function editableCalendars() {
        return (await Calendar.forEvents()).filter(calendar => calendar.allowsContentModifications);
    }

    async function reconcileDay(calendar, profile, day, events, now, futureOnly) {
        const start = instant(day, 0), end = instant(plus(day, 1), 0);
        if (start === null || end === null) return { added: 0, removed: 0 };
        const owner = key(profile);
        const prefix = 'svitlo.ua/calendar/' + owner + '/' + day + '/';
        const wanted = new Map(events.map(event => [prefix + event.a + '-' + event.b, event]));
        const existing = await CalendarEvent.between(new Date(start), new Date(end), [calendar]);
        let added = 0, removed = 0;
        for (const item of existing) {
            if (!ownedCalendarEvent(item, owner) || !item.notes.startsWith(prefix) || item.endDate.getTime() <= now) continue;
            if (futureOnly && item.startDate.getTime() <= now) continue;
            const marker = item.notes.split('\n', 1)[0];
            const expected = wanted.get(marker);
            if (expected && item.startDate.getTime() === expected.start && item.endDate.getTime() === expected.end) {
                wanted.delete(marker);
            } else {
                await item.remove();
                removed++;
            }
        }

        for (const [marker, expected] of wanted) {
            const event = new CalendarEvent();
            event.calendar = calendar;
            event.title = calendarTitle(profile);
            event.notes = [marker, op(profile.id).operator, 'План, не фактичне електропостачання.'].join('\n');
            event.timeZone = 'Europe/Kyiv';
            event.startDate = new Date(expected.start);
            event.endDate = new Date(expected.end);
            await event.save();
            added++;
        }
        return { added, removed };
    }

    function calendarChanges(profile, result, now) {
        const plan = calendarPlan(result?.snap, profile, now, result?.issue);
        const suspended = [];
        const { day } = clock(now);
        for (const date of [day, plus(day, 1)]) {
            const row = select(result?.snap, date, profile.group);
            const quality = rowHealth(result?.snap, row, now, result?.issue);
            if (quality.cache || quality.stale || quality.publishedAt === null) continue;
            // Free-form notices may be conditional. Only a dated queue status can withdraw events.
            if (row?.status === 'emergency') {
                plan[date] = [];
                suspended.push(date);
            }
        }
        return {plan, suspended};
    }

    async function applyPlan(profile, plan, now, futureOnly = []) {
        const id = features().calendars[key(profile)];
        const result = { days: 0, added: 0, removed: 0 };
        if (!id) return result;
        const calendar = (await editableCalendars()).find(item => item.identifier === id);
        requireThat(calendar, 'Обраний календар недоступний');
        for (const [day, events] of Object.entries(plan)) {
            const update = await reconcileDay(calendar, profile, day, events, now, futureOnly.includes(day));
            result.added += update.added;
            result.removed += update.removed;
            result.days++;
        }
        return result;
    }

    async function sync(profile, result, clear = false) {
        const now = Date.now();
        const { day } = clock(now);
        const {plan, suspended} = clear
            ? {plan: {[day]: [], [plus(day, 1)]: []}, suspended: [day, plus(day, 1)]}
            : calendarChanges(profile, result, now);
        const update = await applyPlan(profile, plan, now, suspended);
        if (update.days) store.put('cal-sync-' + profile.id + '-' + profile.group, {});
        return update;
    }

    async function syncIfChanged(profile, result) {
        if (!features().calendars[key(profile)] || !result.snap || result.issue) return;
        const now = Date.now();
        const {plan, suspended} = calendarChanges(profile, result, now);
        if (!Object.keys(plan).length) return;
        const path = 'cal-sync-' + profile.id + '-' + profile.group;
        const stamp = JSON.stringify({plan, suspended});
        if (store.get(path)?.stamp === stamp) return;
        try {
            const updated = await applyPlan(profile, plan, now, suspended);
            if (updated.days) store.put(path, { stamp });
        } catch (error) {
            console.log('Календар: ' + String(error));
        }
    }

    // Integrations started in 2026. Walk calendar history in year-sized windows.
    async function purge(all = false, cursors = {}) {
        const ids = new Set(Object.values(features().calendars));
        if (!ids.size) return 0;
        const calendars = (await editableCalendars()).filter(calendar => ids.has(calendar.identifier));
        requireThat(calendars.length === ids.size, 'Не всі обрані календарі доступні. Надайте доступ або відновіть календар.');
        const { day } = clock();
        const cutoff = instant(plus(day, -6), 0);
        const until = all ? instant(plus(day, 2), 0) : cutoff;
        requireThat(cutoff !== null && until !== null, 'Неоднозначна межа доби');
        const first = Date.UTC(2026, 0, 1);
        let removed = 0;
        for (const calendar of calendars) {
            const cursor = cursors[calendar.identifier];
            let from = !all && Number.isFinite(cursor) ? Math.max(first, Math.min(cutoff, cursor) - DAY_MS) : first;
            while (from < until) {
                const nextYear = new Date(from).getUTCFullYear() + 1;
                const to = Math.min(Date.UTC(nextYear, 0, 1), until);
                const events = await CalendarEvent.between(new Date(from), new Date(to), [calendar]);
                for (const event of events) {
                    if (!ownedCalendarEvent(event) || !all && event.endDate.getTime() > cutoff) continue;
                    await event.remove();
                    removed++;
                }
                from = to;
            }
            if (!all) cursors[calendar.identifier] = cutoff;
        }
        return removed;
    }

    return { editableCalendars, sync, syncIfChanged, purge };
}

function createNotificationService(store, features) {
    const profilePrefix = profile => 'svitlo.ua.v5.' + profile.id + '.' + profile.group + '.';
    function options(profile) {
        const saved = features().alerts[key(profile)] ?? {};
        return { lead: [15, 30, 60].includes(saved.lead) ? saved.lead : 0, changes: saved.changes === true, restore: saved.restore === true };
    }

    async function clear(profile) {
        const prefix = profilePrefix(profile);
        const ids = (await Notification.allPending()).map(item => item.identifier)
            .filter(id => typeof id === 'string' && id.startsWith(prefix) &&
                /^(?:out\.|restore\.|change\.|test$)/.test(id.slice(prefix.length)));
        if (ids.length) await Notification.removePending(ids);
    }

    function notification(profile, id, title, body) {
        const message = new Notification();
        message.identifier = id;
        message.threadIdentifier = 'svitlo.ua';
        message.title = 'Світло · ' + title;
        message.body = body;
        message.openURL = widgetURL(profile, 'menu', true);
        message.sound = 'default';
        return message;
    }

    async function scheduleReminders(profile, result, preferences, now) {
        const prefix = profilePrefix(profile);
        const desired = new Map(reminders(result.snap, profile, now, preferences.lead, result.issue)
            .map(item => [prefix + 'out.' + item.day + '.' + item.a + '.' + item.b + '.' + preferences.lead, item]));
        if (preferences.restore) {
            for (const item of restorationReminders(result.snap, profile, now, result.issue)) {
                desired.set(prefix + 'restore.' + item.day + '.' + item.a + '.' + item.b, { ...item, restore: true });
            }
        }
        const pending = await Notification.allPending();
        const ownIds = new Set(pending.map(item => item.identifier).filter(id => typeof id === 'string' &&
            (id.startsWith(prefix + 'out.') || id.startsWith(prefix + 'restore.'))));
        const deprecated = [...ownIds].filter(id => !desired.has(id));
        if (deprecated.length) await Notification.removePending(deprecated);
        let slots = 48 - pending.length + deprecated.length;
        for (const [id, item] of desired) {
            if (slots <= 0) break;
            if (ownIds.has(id)) continue;
            const title = item.restore ? 'планове відновлення' : 'планове вимкнення';
            const interval = item.restore ? 'очікуване відновлення ' + hh(item.b % DAY) : range([item.a, item.b]);
            const body = [op(profile.id).region, profile.group, interval].join(' · ') + '. За отриманим графіком.';
            const message = notification(profile, id, title, body);
            message.setTriggerDate(new Date(item.fire));
            await message.schedule();
            slots--;
        }
    }

    async function announceChanges(profile, result, now) {
        const { day } = clock(now);
        const name = 'baseline-' + profile.id + '-' + profile.group;
        const previous = store.get(name) ?? {};
        const next = {}, changed = [];
        for (const date of [day, plus(day, 1)]) {
            const row = select(result.snap, date, profile.group);
            const quality = rowHealth(result.snap, row, now, result.issue);
            const before = previous[date];
            if (row?.status !== 'plan' || quality.stale || quality.cache || quality.unknown || result.snap.warning) {
                if (before) next[date] = before;
                continue;
            }
            next[date] = { source: result.snap.source, grid: row.grid };
            if (before?.source === result.snap.source && before.grid !== row.grid) {
                const spans = runList(wallGrid(date, row.grid), '1');
                const note = spans.length ? spans.slice(0, 2).map(range).join(', ') + (spans.length > 2 ? '…' : '')
                    : row.grid.includes('2') ? 'можливі вимкнення' : 'вимкнень не заплановано';
                changed.push(dateLabel(date) + ' · ' + note);
            }
        }
        if (changed.length) {
            const id = profilePrefix(profile) + 'change.' + result.snap.fetchedAt;
            const body = [op(profile.id).region, profile.group, changed.join('\n')].join(' · ');
            await notification(profile, id, 'графік змінено', body).schedule();
        }
        const keys = Object.keys(next);
        if (Object.keys(previous).length !== keys.length ||
            keys.some(date => previous[date]?.grid !== next[date].grid || previous[date]?.source !== next[date].source)) {
            store.put(name, next);
        }
    }

    async function notify(profile, result) {
        const preferences = options(profile);
        if (!preferences.lead && !preferences.changes && !preferences.restore) return;
        try {
            const now = Date.now();
            if (preferences.lead || preferences.restore) await scheduleReminders(profile, result, preferences, now);
            if (preferences.changes) await announceChanges(profile, result, now);
        } catch (error) {
            console.log('Сповіщення: ' + String(error));
        }
    }

    return { options, clear, notify };
}

// Native prompts and actions.
function prompt(title, message = '') {
    const dialog = new Alert();
    dialog.title = title;
    dialog.message = String(message);
    return dialog;
}

async function choose(title, labels, message = '') {
    const pageSize = 9;
    for (let offset = 0;;) {
        const dialog = prompt(title, message);
        const page = labels.slice(offset, offset + pageSize);
        page.forEach(label => dialog.addAction(label));
        if (offset) dialog.addAction('‹ Назад');
        const hasNext = offset + pageSize < labels.length;
        if (hasNext) dialog.addAction('Далі ›');
        dialog.addCancelAction('Закрити');
        const selected = await dialog.presentSheet();
        if (selected < 0) return -1;
        if (selected < page.length) return offset + selected;
        if (offset && selected === page.length) offset -= pageSize;
        else if (hasNext) offset += pageSize;
        else return -1;
    }
}

async function chooseAction(title, actions, message) {
    const selected = await choose(title, actions.map(([label]) => label), message);
    if (selected >= 0) return actions[selected][1]();
}

async function notice(title, message) {
    const dialog = prompt(title, message);
    dialog.addAction('Гаразд');
    await dialog.presentAlert();
}

async function input(title, value = '', hint = '') {
    const dialog = prompt(title);
    dialog.addTextField(hint, value);
    dialog.addAction('Зберегти');
    dialog.addCancelAction('Скасувати');
    return await dialog.presentAlert() === 0 ? dialog.textFieldValue(0).trim() : null;
}

async function destructive(title, description, label) {
    const dialog = prompt(title, description);
    dialog.addDestructiveAction(label);
    dialog.addCancelAction('Скасувати');
    return await dialog.presentAlert() === 0;
}

function scriptLocation() {
    const file = typeof module !== 'undefined' ? module.filename : null;
    if (!file) return null;
    const manager = [FileManager.local(), FileManager.iCloud()].find(candidate => candidate.fileExists(file));
    return manager ? { manager, file, backup: file + '.svitlo-backup' } : null;
}

function showMessageWidget(title, description, url) {
    const widget = new ListWidget();
    widget.addText(title);
    widget.addText(description);
    if (url) widget.url = url;
    Script.setWidget(widget);
}

async function main() {
    const fm = FileManager.local(), store = createStore(fm);
    const initial = loadConfiguration(store, fm);
    let appearance = initial.configuration, features = initial.features, configured = initial.configured;
    const { get, put } = store;
    const { load, source } = createScheduleClient(store, () => appearance.minutes);
    const calendar = createCalendarService(store, () => features);
    const notifications = createNotificationService(store, () => features);
    const persistFeatures = () => put('features', features);
    function persistSettings() {
        put('settings', appearance);
        configured = true;
    }
    function saveSelection(profile) {
        appearance = { ...appearance, id: profile.id, group: profile.group };
        persistSettings();
    }

    async function maintenance(force = false) {
        const { day } = clock();
        const previous = get('maintenance') || {};
        if (!force && previous.day === day) return true;
        try {
            store.prune();
            const cursors = Object.fromEntries([...new Set(Object.values(features.calendars))]
                .filter(id => Number.isFinite(previous.cursors?.[id])).map(id => [id, previous.cursors[id]]));
            try {
                if (features.calendarCleanup) await calendar.purge(false, cursors);
            } catch (error) {
                console.log('Очищення календаря: ' + String(error));
                // Keep the earlier cursor so permission failures can be retried on the next day.
                return false;
            } finally {
                put('maintenance', { day, cursors });
            }
            return true;
        } catch (error) {
            console.log('Очищення: ' + String(error));
            return false;
        }
    }

    async function reset() {
        const summary = 'Буде видалено налаштування, профілі, графіки, історію та нагадування. Код і самі віджети залишаться. ' +
            'Позначені події підключених календарів та локальні дані попередніх версій також буде видалено.';
        if (!await destructive('Повне скидання «Світло»', summary, 'Продовжити скидання')) return;
        if (await input('Підтвердження скидання', '', 'Введіть СКИНУТИ') !== 'СКИНУТИ') {
            return notice('Скасовано', 'Дані не змінено.');
        }
        if (!await destructive('Видалити всі дані «Світло»?', 'Цю дію не можна скасувати.', 'Скинути всі налаштування')) return;

        await calendar.purge(true);
        const reminders = (await Notification.allPending()).map(item => item.identifier)
            .filter(id => typeof id === 'string' && /^svitlo\.ua\.v[56]\./.test(id));
        if (reminders.length) await Notification.removePending(reminders);
        put('reset', { at: Date.now() });
        for (const file of store.listFiles()) {
            if (storageKind(file.name) !== 'other' && !/^reset\.json(?:\.bak)?$/.test(file.name)) store.drop(file.file);
        }
        store.clearLegacy();
        appearance = settings();
        features = prefs();
        configured = false;
        return notice('Скидання завершено', 'Запустіть скрипт повторно, щоб вибрати регіон і чергу. Якщо у віджета вказано Parameter, очистіть його вручну. Файли самих скриптів та резервна копія коду не видалені. Події раніше від’єднаних календарів можуть залишитися.');
    }

    async function toggleCalendarCleanup() {
        if (!features.calendarCleanup && await choose('Автоочищення календаря', ['Увімкнути'],
            'Позначені події «Світло» старші за 7 календарних днів видалятимуться. Інші події не змінюються.') !== 0) return;
        features.calendarCleanup = !features.calendarCleanup;
        persistFeatures();
        if (features.calendarCleanup && !await maintenance(true)) return notice('Календар', 'Не вдалося завершити очищення. Перевірте доступ.');
    }

    async function storageMenu() {
        const totals = { settings: 0, history: 0, cache: 0, temp: 0, other: 0 };
        for (const file of store.listFiles()) totals[storageKind(file.name)] += file.kb ?? 0;
        const formatKB = kb => kb >= 1000 ? (kb / 1000).toFixed(2) + ' МБ' : kb.toFixed(1) + ' КБ';
        let codeSize;
        try {
            const location = scriptLocation();
            if (location) codeSize = location.manager.fileSize(location.file);
        } catch (_) { }
        const legacySize = store.legacyRoots.flatMap(dir => store.listFiles(dir)).reduce((sum, file) => sum + (file.kb ?? 0), 0);
        const dialog = prompt('Сховище «Світло»', [
            'Локальні дані поточної версії: ' + formatKB(Object.values(totals).reduce((a, b) => a + b, 0)),
            'Кеш: ' + formatKB(totals.cache), 'Історія: ' + formatKB(totals.history), 'Налаштування: ' + formatKB(totals.settings),
            'Інше та тимчасове: ' + formatKB(totals.other + totals.temp),
            'Код: ' + (Number.isFinite(codeSize) ? formatKB(codeSize) : 'невідомо'),
            'Дані старих версій: ' + formatKB(legacySize),
            'Автоочищення: щодня під час запуску. Ліміт кешу й історії: 5 МБ. Код і старі версії поза лімітом.'
        ].join('\n'));
        dialog.addAction('Очистити зараз (за терміном)');
        dialog.addAction('Очищення календаря · ' + (features.calendarCleanup ? 'увімкнено' : 'вимкнено'));
        dialog.addDestructiveAction('Очистити кеш');
        dialog.addDestructiveAction('Очистити історію');
        dialog.addDestructiveAction('Скинути всі налаштування');
        dialog.addDestructiveAction('Видалити дані старих версій');
        dialog.addCancelAction('Закрити');
        const action = await dialog.presentAlert();
        if (action === 0) return notice('Сховище', await maintenance(true)
            ? 'Очищення завершено.' : 'Не все вдалося очистити. Перевірте доступ до календаря та сховища.');
        if (action === 1) return toggleCalendarCleanup();
        if (action === 4) return reset();
        if (action === 5) {
            if (!await destructive('Видалити старі дані?', 'Буде видалено локальні каталоги даних версій 2–5. Налаштування 6.x та файли скриптів залишаться. Якщо користуєтесь старими версіями, скасуйте дію.', 'Видалити старі дані')) return;
            if (!configured) return notice('Сховище', 'Спочатку налаштуйте поточну версію.');
            persistFeatures();
            store.clearLegacy();
            return notice('Сховище', 'Дані старих версій видалено.');
        }
        if (action === 2 && await destructive('Очистити кеш?', 'Новий графік буде завантажено при наступному запуску. Налаштування збережуться.', 'Очистити кеш')) {
            store.removeKind('cache');
            return notice('Сховище', 'Кеш очищено.');
        }
        if (action === 3 && await destructive('Очистити історію?', 'Попередні зміни графіків буде видалено.', 'Очистити історію')) {
            store.removeKind('history');
            return notice('Сховище', 'Історію очищено.');
        }
    }

    async function pickGroup(profile) {
        const operator = op(profile.id);
        if (!operator.sources.length) {
            if (operator.official) {
                const action = await choose(NO_SOURCE, ['Відкрити сайт оператора'], 'У «Світлі» поки немає підключеного графіка для цього регіону.');
                if (action === 0) Safari.open(operator.official);
            } else {
                await notice(NO_SOURCE, 'У «Світлі» поки немає підключеного графіка для цього регіону.');
            }
            return null;
        }
        let queues = [];
        if (profile.group) {
            queues = (await load(profile)).snap?.groups ?? [];
        } else {
            // On first launch the operator supplies the queue list; no default is inferred.
            for (const [index, adapter] of op(profile.id).sources.entries()) {
                queues = (await source(profile, adapter, index)).snap?.groups ?? [];
                if (queues.length) break;
            }
        }
        if (queues.length) return queues[await choose('Оберіть чергу', queues)] ?? null;
        const value = await input('Номер черги · список недоступний', profile.group ?? '', 'Введіть свою чергу');
        return group(value) ? value : null;
    }

    async function setup() {
        const regions = new Map();
        for (const operator of REGIONS) {
            const list = regions.get(operator.region) ?? [];
            list.push(operator);
            regions.set(operator.region, list);
        }
        const catalog = [...regions];
        const labels = catalog.map(([region, operators]) => region +
            (operators.some(operator => operator.sources.length) ? '' : ' · ' + NO_SOURCE.toLowerCase()));
        const selected = await choose(configured ? 'Оберіть область' : 'Перший запуск · оберіть область', labels);
        if (selected < 0) return false;
        const operators = catalog[selected][1];
        const index = operators.length === 1 ? 0 : await choose('Оберіть оператора', operators.map(item => item.operator));
        if (index < 0) return false;
        const id = operators[index].id;
        const queue = await pickGroup({ id, group: configured && appearance.id === id ? appearance.group : null });
        if (!queue) return false;
        saveSelection({ id, group: queue });
        return true;
    }

    function track(profile, result) {
        const timestamp = Date.now();
        const { day } = clock(timestamp);
        const row = select(result.snap, day, profile.group);
        const status = rowHealth(result.snap, row, timestamp, result.issue);
        if (row?.status !== 'plan' || status.stale || status.cache || status.unknown || result.snap.warning) return;
        const suffix = profile.id + '-' + profile.group;
        const sourceName = result.snap.source;
        const before = get('plan-' + suffix);
        if (before?.day === day && before.source === sourceName) {
            if (before.grid === row.grid) return;
            if (grid(before.grid)) {
                const path = 'history-' + suffix;
                put(path, historyUpdate(get(path), day, timestamp, sourceName, before.grid, row.grid));
            }
        }
        put('plan-' + suffix, { day, source: sourceName, grid: row.grid });
    }

    async function afterLoad(profile, result) {
        // The widget that owns the refresh will reconcile alerts once it has fresh data.
        if (result.pending) return;
        try { track(profile, result); }
        catch (error) { console.log('Історія: ' + String(error)); }
        await notifications.notify(profile, result);
        await calendar.syncIfChanged(profile, result);
    }

    function profileAppearance(profile) {
        return { ...appearance, ...features.looks[key(profile)] };
    }
    async function preview(profile, force = false, fixed = false) {
        const result = await load(profile, force);
        await afterLoad(profile, result);
        const look = profileAppearance(profile);
        const widget = renderWidget(profile, result, look.size, fixed, look);
        const method = FAMILIES[look.size][1];
        if (typeof widget[method] === 'function') await widget[method]();
        else await notice('Попередній перегляд', 'Цей формат недоступний на пристрої.');
    }

    function details(profile, result) {
        const timestamp = Date.now(), local = clock(timestamp);
        const output = [op(profile.id).operator + ' · черга ' + profile.group];
        const isEmergency = emergency(result.snap?.warning);
        if (result.issue) output.push('Увага: ' + result.issue);
        if (result.snap?.warning) output.push(result.snap.warning);
        for (const day of [local.day, plus(local.day, 1)]) {
            const row = select(result.snap, day, profile.group);
            const status = rowHealth(result.snap, row, timestamp, result.issue);
            const summary = analysis(row, null, 0, day);
            output.push('\n' + (day === local.day ? 'Сьогодні · ' : 'Завтра · ') + dateLabel(day) + (status.stale ? ' · застарілі дані' : status.cache && row ? ' · збережений графік' : ''));
            if (row?.status === 'emergency' || isEmergency) {
                output.push('Аварійні вимкнення');
                continue;
            }
            if (!summary) {
                output.push(!result.issue && (!row || row.status === 'waiting')
                    ? 'Графіка ще немає' : 'Графік недоступний');
                continue;
            }
            const intervals = summary.off.map(span => [span, 'вимкнення']);
            if (summary.possible) {
                for (const interval of runList(wallGrid(day, row.grid), '2')) {
                    intervals.push([interval, 'можливе вимкнення']);
                }
            }
            intervals.sort(([a], [b]) => a[0] - b[0]);
            for (const [span, label] of intervals) output.push(range(span) + ' · ' + label);
            if (summary.unknown) output.push('Графік неповний');
            else if (!summary.off.length && !summary.possible) output.push('Вимкнень не заплановано');
        }
        return output.join('\n');
    }

    const displayTimestamp = timestamp => new Date(timestamp).toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv' });
    async function showSchedule(profile) {
        const result = await load(profile);
        track(profile, result);
        const message = details(profile, result);
        const dialog = prompt('Графік', message);
        dialog.addAction('Поділитися');
        dialog.addCancelAction('Закрити');
        if (await dialog.presentAlert() === 0) await ShareSheet.present([message]);
    }

    async function compareQueues(profile) {
        const result = await load(profile);
        const now = Date.now(), { day } = clock(now);
        const isEmergency = emergency(result.snap?.warning);
        const lines = (result.snap?.groups ?? []).map(queue => {
            const row = select(result.snap, day, queue);
            let description = 'немає даних';
            if (isEmergency || row?.status === 'emergency') description = 'аварійні вимкнення';
            else if (row?.status === 'plan' && row.grid !== UNKNOWN_DAY) {
                const quality = rowHealth(result.snap, row, now, result.issue);
                const check = quality.stale || quality.cache ? ' · потребує перевірки' : '';
                const confirmed = stateMinutes(day, row.grid, '1'), possible = stateMinutes(day, row.grid, '2');
                const parts = [];
                if (confirmed) parts.push(dur(confirmed));
                if (possible) parts.push('можливі · ' + dur(possible));
                if (quality.unknown) parts.push('неповні дані');
                description = (parts.join(', ') || 'вимкнень не заплановано') + check;
            }
            return queue + ' · ' + description;
        });
        return notice('Вимкнення за добу', lines.join('\n') || 'Графік недоступний');
    }

    async function editAppearance(profile, fixed, personal = false) {
        const owner = key(profile);
        const look = personal ? profileAppearance(profile) : appearance;
        const changeChoice = async (field, title, keys, labels) => {
            const index = await choose(title, labels);
            if (index >= 0) look[field] = keys[index];
        };
        const persist = () => {
            if (personal) {
                features.looks[owner] = appearanceOf(look);
                persistFeatures();
            } else {
                persistSettings();
            }
        };
        for (;;) {
            const mode = { auto: 'системний', light: 'світлий', dark: 'темний' }[look.theme];
            const actions = [
                ['Тема · ' + PRESETS[look.preset], () => changeChoice('preset', 'Тема', Object.keys(PRESETS), Object.values(PRESETS))],
                ['Режим · ' + mode, () => changeChoice('theme', 'Режим', ['auto', 'light', 'dark'], ['Системний', 'Світлий', 'Темний'])],
                ['Графік · ' + STYLES[look.style], () => changeChoice('style', 'Форма', Object.keys(STYLES), Object.values(STYLES))],
                ['Кольори · ' + (look.chart === 'mono' ? 'монохромні' : 'кольорові'), () => { look.chart = look.chart === 'mono' ? 'color' : 'mono'; }],
                ['Контраст · ' + (look.contrast ? 'підвищений' : 'звичайний'), () => { look.contrast = !look.contrast; }],
                ['Власні кольори', async () => {
                    const states = ['0', '1', '2', '?'];
                    const index = await choose('Колір', ['Є світло', 'Вимкнення', 'Можливе вимкнення', 'Невідомо', 'Скинути кольори']);
                    if (index === states.length) look.custom = {};
                    else if (index >= 0) {
                        const state = states[index];
                        const value = await input('HEX-колір', look.custom[state] || '', 'FFFFFF');
                        if (value === null) return;
                        const color = hex(value);
                        if (color) look.custom = { ...look.custom, [state]: color };
                        else await notice('Некоректний колір', 'Введіть шість цифр або літер HEX.');
                    }
                }],
                ['Видимість елементів', async () => {
                    const fields = Object.keys(PARTS);
                    const index = await choose('Видимість', fields.map(field => (look.visible[field] ? '✓ ' : '○ ') + PARTS[field]));
                    if (index >= 0) look.visible = { ...look.visible, [fields[index]]: !look.visible[fields[index]] };
                }],
                ['Попередній перегляд', async () => {
                    if (personal) persist();
                    await preview(profile, false, fixed);
                }],
                ['Скинути оформлення', () => {
                    const standard = appearanceOf();
                    delete standard.size;
                    Object.assign(look, standard);
                }]
            ];
            const index = await choose('Оформлення', actions.map(([label]) => label));
            if (index < 0) return;
            await actions[index][1]();
            if (index !== 7) persist();
        }
    }

    async function profilesMenu(profile) {
        const current = features.profiles;
        const actions = current.map(item => [item.name + ' · ' + key(item), () => {
            saveSelection(item);
            return preview(appearance);
        }]);
        actions.push(
            ['Зберегти поточну чергу', async () => {
                if (current.length >= 8 && !current.some(item => key(item) === key(profile))) {
                    return notice('Профілі', 'Збережено 8 профілів. Перед додаванням нового видаліть один зі списку.');
                }
                const name = await input('Назва профілю', 'Дім');
                if (!name) return;
                features.profiles = prefs({ profiles: [{ id: profile.id, group: profile.group, name }, ...current] }).profiles;
                persistFeatures();
            }],
            ['Оновити всі профілі', async () => {
                const batch = new Map();
                for (const [i, item] of current.entries()) {
                    const shared = current.some((other,j) => i !== j && other.id === item.id);
                    await afterLoad(item, await load(item, false, shared ? batch : null));
                }
                return notice('Профілі', 'Перевірку завершено.');
            }],
            ['Видалити профіль', async () => {
                const index = await choose('Видалити', current.map(item => item.name));
                if (index < 0) return;
                const item = current[index], field = key(item);
                if (features.calendars[field]) return notice('Профілі', 'Спочатку вимкніть календар цієї черги.');
                await notifications.clear(item);
                delete features.looks[field];
                delete features.alerts[field];
                current.splice(index, 1);
                persistFeatures();
            }]
        );
        return chooseAction('Профілі', actions);
    }

    async function notificationsMenu(profile) {
        const options = notifications.options(profile);
        function option(active) { return active ? 'так' : 'ні'; }
        const index = await choose('Сповіщення', [
            'Попередження · ' + (options.lead ? options.lead + ' хв' : 'вимкнено'),
            'Зміни графіка · ' + option(options.changes), 'Тестове сповіщення', 'Відновлення · ' + option(options.restore)
        ], 'Зміни виявляються лише при запуску скрипту. iOS може відкласти оновлення.');
        if (index < 0) return;
        if (index === 2) {
            const message = new Notification();
            message.identifier = 'svitlo.ua.v5.' + profile.id + '.' + profile.group + '.test';
            message.title = 'Світло · перевірка';
            message.body = 'Тестове сповіщення';
            message.sound = 'default';
            return message.schedule();
        }
        if (index === 0) {
            const lead = await choose('Завчасно', ['Вимкнено', '15 хв', '30 хв', '60 хв']);
            if (lead < 0) return;
            options.lead = [0, 15, 30, 60][lead];
        } else if (index === 1) options.changes = !options.changes;
        else options.restore = !options.restore;
        features.alerts[key(profile)] = options;
        persistFeatures();
        await notifications.clear(profile);
        return notifications.notify(profile, await load(profile));
    }

    const project = () => repo(features.repo) || repo(PROJECT_REPO);
    const projectURL = slug => 'https://github.com/' + slug;
    const latestURL = slug => projectURL(slug) + '/releases/latest';
    const latest = slug => request('https://api.github.com/repos/' + slug + '/releases/latest');

    async function autoCheck() {
        const slug = project();
        if (!slug || !features.autoCheck || widgetDeadline - Date.now() < 2000) return;
        const now = Date.now(), previous = get('release-check');
        if (previous?.repo === slug && previous.at <= now && now - previous.at < DAY_MS) return;
        try {
            put('release-check', { repo: slug, at: now });
            const release = await latest(slug);
            if (!newer(release.tag_name) || release.draft || release.prerelease) return;
            const message = new Notification();
            message.identifier = 'svitlo.ua.v6.update';
            message.title = 'Світло · нова версія';
            message.body = release.tag_name + ' доступна на GitHub';
            message.openURL = latestURL(slug);
            await message.schedule();
        } catch (error) {
            console.log('GitHub: ' + String(error));
        }
    }

    async function bugReport(profile) {
        const slug = project();
        if (!slug) return notice('Повідомити про помилку', 'Спочатку вкажіть адресу проєкту в меню GitHub та оновлення.');
        const report = [
            'Світло ' + VERSION, 'iOS/iPadOS: ' + Device.systemVersion(),
            'Оператор: ' + op(profile.id).operator, 'Черга: ' + profile.group, 'Дата: ' + clock().day
        ].join('\n');
        const choice = await choose('Повідомити про помилку',
            ['Відкрити GitHub Issues', 'Скопіювати діагностику й відкрити Issues'],
            'Звіти GitHub публічні. Не додавайте адресу, особисті дані або секрети. Діагностика копіюється тільки за вашим вибором.\n\n' + report);
        if (choice < 0) return;
        if (choice === 1) Pasteboard.copyString(report);
        Safari.open(projectURL(slug) + '/issues/new?template=bug.md');
    }

    async function restoreCode() {
        const location = scriptLocation();
        if (!location || !location.manager.fileExists(location.backup)) return notice('Відновлення', 'Резервної копії немає');
        if (await choose('Відновити попередній код?', ['Відновити']) !== 0) return;
        const { manager, file, backup } = location;
        manager.writeString(file, manager.readString(backup));
        return notice('Відновлено', 'Запустіть скрипт повторно.');
    }

    async function installUpdate() {
        const slug = project();
        requireThat(slug, 'Вкажіть репозиторій');
        const release = await latest(slug);
        const tag = release.tag_name;
        if (!newer(tag) || release.draft || release.prerelease) return notice('GitHub', 'Новішої стабільної версії немає.');
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const versionedName = 'Svitlo-v' + tag.replace(/^v/, '') + '.js';
        const asset = assets.find(item => item?.name === versionedName) ?? assets.find(item => item?.name === 'Svitlo.js');
        if (!asset) return Safari.open(latestURL(slug));
        const url = projectURL(slug) + '/releases/download/' + tag + '/' + asset.name;
        const location = scriptLocation();
        if (!location) return Safari.open(latestURL(slug));
        requireThat(asset.browser_download_url === url && asset.size !== 0, 'Невідповідна адреса або порожній файл');
        if (await choose('Доступна ' + tag, ['Завантажити й установити'],
            'Джерело: ' + slug + '\nДовіряйте власнику репозиторію. Файл JavaScript не має криптографічного підпису.') !== 0) return;
        const code = await request(url, true);
        requireThat(code.startsWith('// Світло ') && code.includes("const VERSION = '" + tag.replace(/^v/, '') + "';") &&
            code.includes('Script.complete()'), 'Некоректний файл оновлення');

        if (asset.size != null || asset.digest != null) {
            const info = fileIntegrity(code);
            requireThat(asset.size == null || asset.size === info.size, 'Розмір оновлення не збігається');
            requireThat(asset.digest == null || asset.digest === info.digest, 'Контрольна сума оновлення не збігається');
        }
        // Save and validate the file before replacing the running script. Never execute a download here.
        const { manager, file, backup } = location;
        const previous = manager.readString(file);
        manager.writeString(backup, previous);
        requireThat(manager.readString(backup) === previous, 'Не вдалося перевірити резервну копію');
        try {
            manager.writeString(file, code);
            requireThat(manager.readString(file) === code, 'Файл оновлення записано не повністю');
        } catch (error) {
            manager.writeString(file, previous);
            throw error;
        }
        return notice('Оновлено', 'Запустіть скрипт повторно. Резервну копію збережено.');
    }

    function repoMenu(profile) {
        const actions = [
            ['Відкрити проєкт', () => project() ? Safari.open(projectURL(project())) : notice('GitHub', 'Спочатку вкажіть репозиторій')],
            ['Перевірити оновлення', installUpdate],
            ['Адреса репозиторію', async () => {
                const value = await input('GitHub owner/repo', project() || '');
                if (value === null) return;
                const slug = repo(value);
                if (value && !slug) return notice('GitHub', 'Некоректна адреса');
                features.repo = slug || '';
                persistFeatures();
            }],
            ['Автоперевірка · ' + (features.autoCheck ? 'так' : 'ні'), () => {
                features.autoCheck = !features.autoCheck;
                persistFeatures();
            }],
            ['Відновити попередній код', restoreCode],
            ['Повідомити про помилку', () => bugReport(profile)]
        ];
        if (/^https:\/\/[^\s]+$/i.test(SUPPORT_URL)) actions.push(['Підтримати розробника', () => Safari.open(SUPPORT_URL)]);
        return chooseAction('GitHub', actions, 'Автоматична перевірка раз на добу. Установлення — тільки після підтвердження.');
    }

    async function calendarMenu(profile) {
        const index = await choose('Календар Apple',
            ['Обрати календар та увімкнути', 'Синхронізувати зараз', 'Вимкнути та прибрати майбутні події'],
            'Створіть окремий календар «Світло» у застосунку Календар. Синхронізація змінює лише події з позначкою цього профілю.');
        if (index < 0) return;
        const owner = key(profile);
        if (index === 0) {
            const calendars = await calendar.editableCalendars();
            const selected = await choose('Календар', calendars.map(item => item.title));
            if (selected < 0) return;
            const id = calendars[selected].identifier;
            if (features.calendars[owner] && features.calendars[owner] !== id) return notice('Календар', 'Спершу вимкніть старий календар.');
            features.calendars[owner] = id;
            persistFeatures();
        }
        if (!features.calendars[owner]) return notice('Календар', 'Спочатку оберіть календар.');
        if (index === 2) {
            if (await choose('Прибрати майбутні події Світло?', ['Підтвердити']) !== 0) return;
            await calendar.sync(profile, null, true);
            delete features.calendars[owner];
            put('cal-sync-' + profile.id + '-' + profile.group, {});
            persistFeatures();
            return notice('Календар', 'Синхронізацію вимкнено.');
        }
        const change = await calendar.sync(profile, await load(profile, index === 1));
        return notice('Календар', change.days ? 'Додано: ' + change.added + ' · прибрано: ' + change.removed
            : 'Немає надійного графіка. Старі події не змінено.');
    }

    function showHistory(profile) {
        const log = trimHistory(get('history-' + profile.id + '-' + profile.group), clock().day);
        const changes = log.slice(-12).reverse().map(item => [
            displayTimestamp(item.at), 'Було: ' + (item.before.map(range).join(', ') || 'немає'),
            'Стало: ' + (item.after.map(range).join(', ') || 'немає')
        ].join('\n'));
        return notice('Історія змін', changes.join('\n\n') || 'Змін ще не зафіксовано.');
    }

    async function importSettings() {
        const value = await input('Вставте JSON резервної копії', '', 'JSON');
        if (value === null) return;
        const backup = parseBackup(value);
        if (await choose('Замінити налаштування?', ['Імпортувати'],
            'Сповіщення, календарі та автоперевірка вимкнуться. Перед імпортом вимкніть активні календарі.') !== 0) return;
        if (Object.keys(features.calendars).length) return notice('Імпорт', 'Спершу вимкніть активні календарі.');
        for (const owner of Object.keys(features.alerts)) {
            const profile = param(owner);
            if (profile) await notifications.clear(profile);
        }
        appearance = backup.settings;
        features = { ...backup.features, repo: features.repo };
        persistSettings();
        persistFeatures();
        return notice('Імпорт', 'Налаштування відновлено.');
    }

    async function checkSources(profile) {
        const lines = [];
        for (const [index, adapter] of op(profile.id).sources.entries()) {
            const result = await source(profile, adapter, index, true);
            const now = Date.now(), { day } = clock(now);
            const row = select(result.snap, day, profile.group);
            const quality = rowHealth(result.snap, row, now, result.issue);
            let label = 'неповні або відсутні дані';
            if (result.issue) label = 'помилка · ' + result.issue;
            else if (quality.stale) label = 'застарілі дані';
            else if (quality.cache && row) label = 'збережений графік';
            else if (row?.status === 'emergency' || emergency(result.snap?.warning)) label = 'аварійний режим';
            else if (row?.status === 'plan' && !quality.stale && !quality.cache && !quality.unknown) label = 'отримано графік';
            lines.push(adapter.name + ': ' + label);
        }
        return notice('Джерела', lines.join('\n') || 'Немає підключених джерел');
    }

    function toolsMenu(profile, fixed) {
        return chooseAction('Додатково', [
            ['Оформлення цієї черги', () => editAppearance(profile, fixed, true)],
            ['Скинути оформлення цієї черги', () => {
                delete features.looks[key(profile)];
                persistFeatures();
                return notice('Оформлення', 'Використовується спільна тема.');
            }],
            ['Календар Apple', () => calendarMenu(profile)],
            ['Історія змін (7 днів)', () => showHistory(profile)],
            ['Експорт налаштувань', async () => {
                const body = JSON.stringify(backupData(appearance, features));
                Pasteboard.copyString(body);
                await ShareSheet.present([body]);
            }],
            ['Імпорт налаштувань', importSettings],
            ['Перевірити всі джерела оператора', () => checkSources(profile)],
            ['Сховище та скидання', storageMenu]
        ]);
    }

    async function sourcesMenu(profile) {
        const result = await load(profile);
        const links = [];
        const seen = new Set();
        for (const adapter of op(profile.id).sources) {
            if (!adapter.link || seen.has(adapter.link)) continue;
            seen.add(adapter.link);
            const active = result.snap?.sourceLink === adapter.link;
            links.push([(active ? 'Поточне джерело · ' : '') + adapter.name, adapter.link]);
        }
        if (profile.id === 'uzhhorod') links.push(['Telegram оператора', 'https://t.me/zakarpatenergyofficial']);
        if (seen.has(OE)) links.push(['Повідомити про помилку OE_OUTAGE_DATA', CHAT]);
        return chooseAction('Джерела', [
            ...links.map(([label, url]) => [label, () => Safari.open(url)]),
            ['Копіювати діагностику', () => {
                const { day } = clock(), snapshot = result.snap;
                const publication = select(snapshot, day, profile.group)?.updated ?? snapshot?.updated;
                const report = [
                    'Світло ' + VERSION, op(profile.id).operator, key(profile), 'Дата: ' + day,
                    'Джерело: ' + (snapshot?.source || 'немає'),
                    'Отримано: ' + (Number.isFinite(snapshot?.fetchedAt) ? new Date(snapshot.fetchedAt).toISOString() : 'немає'),
                    'Опубліковано: ' + (Number.isFinite(publication) ? new Date(publication).toISOString() : 'невідомо'),
                    'Помилка: ' + (result.issue || 'немає')
                ].join('\n');
                Pasteboard.copyString(report);
                return notice('Діагностика', report);
            }]
        ]);
    }

    function menu(profile, fixed) {
        const operator = op(profile.id);
        const actions = [
            ['Переглянути віджет', () => preview(profile, false, fixed), true],
            ['Оновити зараз', () => preview(profile, true, fixed), true],
            ['Графік і планування', () => showSchedule(profile), true],
            ['Порівняти черги', () => compareQueues(profile)],
            ['Змінити чергу', async () => {
                const queue = await pickGroup(profile);
                if (!queue) return;
                if (fixed) {
                    const parameter = key({ id: profile.id, group: queue });
                    Pasteboard.copyString(parameter);
                    return notice('Параметр віджета', 'Скопійовано ' + parameter);
                }
                saveSelection({ id: profile.id, group: queue });
                return preview(appearance);
            }, true],
            ['Змінити регіон та оператора', async () => { if (await setup()) return preview(appearance); }, true],
            ['Частота оновлення · ' + appearance.minutes + ' хв', async () => {
                const index = await choose('Частота', REFRESH.map(value => value + ' хв'));
                if (index < 0) return;
                appearance.minutes = REFRESH[index];
                persistSettings();
            }],
            ['Оформлення', () => editAppearance(profile, fixed), true],
            ['Розмір віджета', async () => {
                const sizes = Object.keys(FAMILIES).filter(size => size !== 'extraLargePortrait' && (size !== 'extraLarge' || Device.isPad?.()));
                const index = await choose('Формат', sizes.map(size => FAMILIES[size][0]));
                if (index < 0) return;
                appearance.size = sizes[index];
                persistSettings();
                return preview(profile, false, fixed);
            }],
            ['Профілі', () => profilesMenu(profile)],
            ['Сповіщення', () => notificationsMenu(profile), true],
            ['Скопіювати параметр віджета', () => {
                Pasteboard.copyString(key(profile));
                return notice('Скопійовано', key(profile));
            }],
            ['Джерела та діагностика', () => sourcesMenu(profile)],
            ['Офіційний сайт оператора', () => operator.official ? Safari.open(operator.official) : notice('Оператор', 'Посилання недоступне')],
            ['GitHub та оновлення', () => repoMenu(profile)]
        ];
        const visible = features.lite ? actions.filter(([, , essential]) => essential) : actions;
        visible.push([features.lite ? 'Повне меню' : 'Спрощене меню · Lite', () => {
            features.lite = !features.lite;
            persistFeatures();
            return menu(profile, fixed);
        }]);
        if (!features.lite) visible.push(['Додаткові можливості', () => toolsMenu(profile, fixed)], ['Повідомити про помилку', () => bugReport(profile)]);
        return chooseAction('Світло ' + VERSION + (features.lite ? ' · Lite' : ''), visible, operator.operator + ' · ' + profile.group);
    }

    try {
        await maintenance();
        const query = args.queryParameters || {};
        const widgetMode = config.runsInWidget;
        const raw = widgetMode ? args.widgetParameter : query.svParam || args.widgetParameter;
        const selection = param(raw);
        const fixed = !!selection && (widgetMode || query.svFixed === '1' || !!args.widgetParameter);
        if (raw && !selection) {
            if (widgetMode) return showMessageWidget('Світло · некоректний Parameter', 'Приклад: uzhhorod|5.2');
            return await notice('Параметр', 'Приклад: uzhhorod|5.2');
        }
        if (!configured && !fixed) {
            if (widgetMode) return showMessageWidget('Світло', 'Оберіть область і чергу',
                'scriptable:///run?scriptName=' + encodeURIComponent(Script.name()));
            if (await setup()) {
                await preview(appearance);
                await menu(appearance, false);
            }
            return;
        }

        const profile = selection ?? appearance;
        if (!widgetMode && query.svAction === 'refresh') return await preview(profile, true, fixed);
        const result = await load(profile);
        if (widgetMode) {
            const look = profileAppearance(profile);
            Script.setWidget(renderWidget(profile, result, config.widgetFamily || 'medium', fixed, look));
        }
        await afterLoad(profile, result);
        await autoCheck();
        if (!widgetMode) await menu(profile, fixed);
    } finally {
        if (store.needsCleanup()) {
            try {
                store.enforceBudget();
            } catch (error) {
                console.log('Сховище: ' + String(error));
            }
        }
    }
}

try {
    await main();
} catch (error) {
    console.log(String(error));
    if (config.runsInWidget) showMessageWidget('Світло', 'Графік недоступний');
    else await notice('Світло', String(error));
} finally {
    Script.complete();
}
