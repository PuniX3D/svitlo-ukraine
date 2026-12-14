// Offline parser for historical Telegram fixtures. Never packaged for Scriptable.
function dateOfTelegramPlan(header) {
    const date = /(?:^|\n)\s*(?:На\s+)?(\d\d\.\d\d\.\d{4})\s+за\s+розпорядженням/i.exec(header)
        ?? /Укренерго[»”"\s]+(\d\d\.\d\d\.\d{4})\s+(?:буде|внесено)/i.exec(header);
    return localDay(date?.[1]);
}

function telegramRows(text, header, stamp) {
    const rows = new Map();
    for (const line of text.split('\n')) {
        const match = /^\s*Черга\s+([1-6]\.[12])\s*:\s*(.*?)\s*$/i.exec(line);
        if (!match) continue;
        const [, queue, times] = match;
        // Some official posts omit minutes when the time is on the hour.
        const normalized = times.replace(/(?<![\d:])(\d{1,2})(?![\d:])(?=\s*[-–—]|\s*[,;]|\s*$)/g, '$1:00');
        rows.set(queue, rows.has(queue) ? entry(UNKNOWN_DAY, 'plan', stamp) : intervalCell(normalized, stamp));
    }
    let unspecified = entry(UNKNOWN_DAY, 'plan', stamp);
    if (emergency(text)) {
        const row = entry(null, 'emergency', stamp);
        return Object.fromEntries(standardQueues.map(queue => [queue, row]));
    }
    if (!rows.size) {
        unspecified = /(?:застосування|дію)\s+графік\S*[^\n]{0,80}скасовано/i.test(header)
            ? entry(UNEVENTFUL_DAY, 'plan', stamp)
            : entry(null, 'waiting', stamp);
    }
    return Object.fromEntries(standardQueues.map(queue => [queue, rows.get(queue) ?? unspecified]));
}

function parseKirovohrad(html) {
    const posts = html.split(/<div\b[^>]*class=["'][^"']*\btgme_widget_message_wrap\b[^"']*["'][^>]*>/gi).slice(1);
    requireThat(posts.length, 'Не знайдено дописів Кіровоградобленерго');
    const candidates = new Map();
    for (const post of posts) {
        const message = /<div\b[^>]*class=["'][^"']*\btgme_widget_message_text\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i.exec(post);
        const stamp = iso(/<time\b[^>]*datetime=["']([^"']+)["']/i.exec(post)?.[1]);
        if (!message || stamp === null) continue;
        const text = cleanHTML(message[1]).replace(/&quot;|&#34;/g, '"');
        if (!/графік[а-яіїєґ]*\s+погодинних\s+відключень|\(ГПВ\)/iu.test(text) || /попередній прогноз|прогнозовано/i.test(text)) continue;
        const header = text.split(/Черга\s+\d/i, 1)[0];
        const day = dateOfTelegramPlan(header);
        const posted = clock(stamp).day;
        if (!day || day < plus(posted, -1) || day > plus(posted, 1) || stamp < (candidates.get(day)?.stamp ?? -Infinity)) continue;
        candidates.set(day, { text, header, stamp });
    }
    requireThat(candidates.size, 'Немає датованого графіка Кіровоградобленерго');
    const days = {};
    for (const [day, { text, header, stamp }] of candidates) days[day] = telegramRows(text, header, stamp);
    return base(days, Math.max(...[...candidates.values()].map(post => post.stamp)));
}
