// Private insights + CRM API for /admin (routed: /api/ins -> /api/admin?__r=ins).
// Every route needs the admin password (header x-pass). Reads only counts from analytics keys;
// the CRM reads people who chose to leave their email (Fifi leads, newsletter) plus your own notes.
//   GET ?s=live                      last 30 minutes (minute buckets)
//   GET ?s=traffic&from=&to=         range + previous range of equal length
//   GET ?s=page&p=/path&from=&to=    one page: daily series + referrers
//   GET ?s=goals&from=&to=           goal events per day + funnel page views + tool counters
//   GET ?s=crm                       unified people list with status/notes/tags
//   GET ?s=fifi&from=&to=            chats per day, top words, lead conversion
//   POST {action:'crm', id, status?, note?, tags?}
const R = require('./_redis.js');
const A = require('./_auth.js');

const DAY = 864e5;
const iso = t => new Date(t).toISOString().slice(0, 10);
const okDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s + 'T00:00:00Z'));
const hash = a => { const o = {}; for (let i = 0; a && i < a.length; i += 2) o[a[i]] = +a[i + 1] || 0; return o; };
const hashS = a => { const o = {}; for (let i = 0; a && i < a.length; i += 2) o[a[i]] = a[i + 1]; return o; };
const add = (acc, o) => { for (const k in o) acc[k] = (acc[k] || 0) + o[k]; return acc; };
const top = (o, k = 50) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k);
const body = req => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b || {}; };
const STATUSES = ['new', 'contacted', 'talks', 'won', 'lost'];
const TOOL_PAGES = ['/content-calendar-generator', '/social-media-image-sizes', '/projects/caption-maker', '/projects/swipe-the-hook'];
const STOP = new Set('the a an and or but of to in on at for with from by is are was were be been am i we you he his him it its this that these those what who how why when where which does do did can could would should will about me my your fardin raafi fifi tell any some there their them they has have had just like also not no yes ok please email number pls'.split(' '));

// inclusive date range, default last `def` days ending today, capped to 366 days
function range(q, def = 30) {
    let to = okDate(q.to) ? q.to : iso(Date.now());
    let from = okDate(q.from) ? q.from : iso(Date.parse(to) - (def - 1) * DAY);
    if (from > to) [from, to] = [to, from];
    let n = Math.round((Date.parse(to) - Date.parse(from)) / DAY) + 1;
    if (n > 366) { from = iso(Date.parse(to) - 365 * DAY); n = 366; }
    const days = Array.from({ length: n }, (_, i) => iso(Date.parse(from) + i * DAY));
    return { from, to, n, days };
}
const prevOf = r => range({ from: iso(Date.parse(r.from) - r.n * DAY), to: iso(Date.parse(r.from) - DAY) });

async function trafficBlock(days) {
    const K = ['pv:d:', 'pv:ref:', 'pv:dev:', 'pv:cc:', 'pv:h:', 'pv:in:', 'pv:utm:', 'ev:'];
    const cmds = [];
    for (const d of days) for (const k of K) cmds.push(['HGETALL', k + d]);
    const out = await R.pipeline(cmds);
    if (!out) return null;
    const agg = { pages: {}, refs: {}, devices: {}, countries: {}, entry: {}, utm: {}, events: {} };
    const hours = Array(24).fill(0), series = [], hourly = [];
    days.forEach((d, i) => {
        const g = j => hash(out[i * K.length + j]);
        const pg = g(0); add(agg.pages, pg);
        series.push([d, Object.values(pg).reduce((a, b) => a + b, 0)]);
        add(agg.refs, g(1)); add(agg.devices, g(2)); add(agg.countries, g(3));
        const h = g(4), hd = Array(24).fill(0); for (const k in h) if (+k >= 0 && +k < 24) { hours[+k] += h[k]; hd[+k] += h[k]; } hourly.push(hd);
        add(agg.entry, g(5)); add(agg.utm, g(6)); add(agg.events, g(7));
    });
    const utm = { source: [], medium: [], campaign: [] };
    for (const [k, v] of top(agg.utm, 300)) { const t = { s: 'source', m: 'medium', c: 'campaign' }[k[0]]; if (t && k[1] === ':') utm[t].push([k.slice(2), v]); }
    return {
        series, total: series.reduce((a, b) => a + b[1], 0), hoursUtc: hours, hourlyUtc: hourly,
        pages: top(agg.pages, 100), refs: top(agg.refs, 50), devices: agg.devices, countries: top(agg.countries, 60),
        entry: top(agg.entry, 50), utm, events: agg.events
    };
}

const parseList = arr => (arr || []).map(x => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean);

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    if (!(await A.requireAdmin(req, res))) return;
    if (!R.enabled) return res.status(503).json({ error: 'Redis not connected' });
    const q = req.query || {};

    if (req.method === 'POST') {
        const b = body(req);
        if (b.action !== 'crm') return res.status(400).json({ error: 'Unknown action' });
        const id = String(b.id || '').toLowerCase().trim().slice(0, 120);
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(id)) return res.status(400).json({ error: 'Bad id' });
        const cmds = [];
        if (b.status != null) { if (!STATUSES.includes(b.status)) return res.status(400).json({ error: 'Bad status' }); cmds.push(['HSET', 'crm:status', id, b.status]); }
        if (b.note != null) { const n = String(b.note).replace(/[\u2014\u2013]/g, ',').slice(0, 2000); cmds.push(n.trim() ? ['HSET', 'crm:notes', id, n] : ['HDEL', 'crm:notes', id]); }
        if (b.tags != null) {
            const t = (Array.isArray(b.tags) ? b.tags : String(b.tags).split(',')).map(x => String(x).toLowerCase().trim().replace(/[^a-z0-9 \-]/g, '').slice(0, 24)).filter(Boolean).slice(0, 10);
            cmds.push(t.length ? ['HSET', 'crm:tags', id, t.join(',')] : ['HDEL', 'crm:tags', id]);
        }
        if (!cmds.length) return res.status(400).json({ error: 'Nothing to save' });
        cmds.push(['HSET', 'crm:touched', id, String(Date.now())]);
        if (!(await R.pipeline(cmds))) return res.status(502).json({ error: 'Could not reach Redis' });
        return res.status(200).json({ ok: true });
    }
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    const s = q.s;

    if (s === 'live') {
        const now = Date.now(), mins = Array.from({ length: 30 }, (_, i) => new Date(now - i * 6e4).toISOString().slice(0, 16).replace(/\D/g, ''));
        const out = await R.pipeline(mins.flatMap(m => [['HGETALL', 'pv:m:' + m], ['HGETALL', 'pv:mr:' + m]]));
        if (!out) return res.status(502).json({ error: 'Could not reach Redis' });
        const p5 = {}, p30 = {}, refs = {}, perMin = [];
        mins.forEach((m, i) => {
            const pg = hash(out[i * 2]), rf = hash(out[i * 2 + 1]);
            const n = Object.values(pg).reduce((a, b) => a + b, 0);
            perMin.push([m, n]); add(p30, pg); add(refs, rf); if (i < 5) add(p5, pg);
        });
        const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
        return res.status(200).json({ t: now, last5: sum(p5), last30: sum(p30), pages5: top(p5, 20), pages30: top(p30, 30), refs: top(refs, 15), perMin: perMin.reverse() });
    }

    if (s === 'traffic') {
        const r = range(q), p = prevOf(r);
        const [cur, prev] = await Promise.all([trafficBlock(r.days), trafficBlock(p.days)]);
        if (!cur || !prev) return res.status(502).json({ error: 'Could not reach Redis' });
        return res.status(200).json({ from: r.from, to: r.to, prevFrom: p.from, prevTo: p.to, cur, prev });
    }

    if (s === 'page') {
        const path = String(q.p || '').slice(0, 80);
        if (!/^\/[\w\-./]*$/.test(path)) return res.status(400).json({ error: 'Bad page' });
        const r = range(q);
        const out = await R.pipeline(r.days.flatMap(d => [['HGET', 'pv:d:' + d, path], ['HGETALL', 'pv:pref:' + d], ['HGET', 'pv:in:' + d, path]]));
        if (!out) return res.status(502).json({ error: 'Could not reach Redis' });
        const refs = {}; let entries = 0;
        const series = r.days.map((d, i) => {
            const pr = hash(out[i * 3 + 1]);
            for (const k in pr) { const j = k.lastIndexOf('|'); if (k.slice(0, j) === path) refs[k.slice(j + 1)] = (refs[k.slice(j + 1)] || 0) + pr[k]; }
            entries += +out[i * 3 + 2] || 0;
            return [d, +out[i * 3] || 0];
        });
        return res.status(200).json({ path, from: r.from, to: r.to, series, refs: top(refs, 30), entries, total: series.reduce((a, b) => a + b[1], 0) });
    }

    if (s === 'goals') {
        const r = range(q);
        const out = await R.pipeline(r.days.flatMap(d => [['HGETALL', 'ev:' + d], ['HGETALL', 'pv:d:' + d]]).concat([['KEYS', 'count:*']]));
        if (!out) return res.status(502).json({ error: 'Could not reach Redis' });
        const events = {}, daily = [], views = { total: 0, tools: 0, contact: 0, sent: 0 };
        r.days.forEach((d, i) => {
            const e = hash(out[i * 2]), pg = hash(out[i * 2 + 1]);
            add(events, e); daily.push([d, e]);
            for (const k in pg) {
                views.total += pg[k];
                if (TOOL_PAGES.includes(k)) views.tools += pg[k];
                if (k === '/contact') views.contact += pg[k];
                if (k === '/message-sent') views.sent += pg[k];
            }
        });
        const keys = out[out.length - 1] || [];
        let tools = {};
        if (keys.length) { const v = await R.pipeline(keys.slice(0, 100).map(k => ['GET', k])) || []; keys.slice(0, 100).forEach((k, i) => { tools[k.slice(6)] = +v[i] || 0; }); }
        return res.status(200).json({ from: r.from, to: r.to, events, daily, views, toolCounters: top(tools, 40), toolPages: TOOL_PAGES });
    }

    if (s === 'crm') {
        const out = await R.pipeline([['LRANGE', 'fifi:leads', '0', '499'], ['SMEMBERS', 'nl:subs'], ['HGETALL', 'nl:joined'], ['HGETALL', 'crm:status'], ['HGETALL', 'crm:notes'], ['HGETALL', 'crm:tags'], ['HGETALL', 'crm:touched']]);
        if (!out) return res.status(502).json({ error: 'Could not reach Redis' });
        const st = hashS(out[3]), notes = hashS(out[4]), tags = hashS(out[5]), touched = hash(out[6]), joined = hash(out[2]);
        const P = new Map();
        const get = email => { const id = String(email).toLowerCase().trim(); if (!P.has(id)) P.set(id, { id, email: id, name: '', company: '', sources: [], first: 0, last: 0, msgs: [], page: '' }); return P.get(id); };
        const seen = (p, t) => { if (t) { p.first = p.first ? Math.min(p.first, t) : t; p.last = Math.max(p.last, t); } };
        for (const l of parseList(out[0])) {
            if (!l.email) continue;
            const p = get(l.email);
            if (!p.sources.includes('fifi')) p.sources.push('fifi');
            p.name = p.name || l.name || ''; p.company = p.company || l.company || ''; p.page = p.page || l.page || '';
            if (l.msg) p.msgs.push({ t: l.t || 0, msg: l.msg });
            seen(p, l.t);
        }
        for (const e of out[1] || []) { const p = get(e); if (!p.sources.includes('newsletter')) p.sources.push('newsletter'); seen(p, joined[e] || 0); }
        const people = [...P.values()].map(p => Object.assign(p, {
            status: STATUSES.includes(st[p.id]) ? st[p.id] : 'new', note: notes[p.id] || '', tags: tags[p.id] ? tags[p.id].split(',') : [], touched: touched[p.id] || 0
        })).sort((a, b) => b.last - a.last);
        return res.status(200).json({ people, statuses: STATUSES, contactForm: { provider: 'Web3Forms', url: 'https://app.web3forms.com/' } });
    }

    if (s === 'fifi') {
        const r = range(q);
        const out = await R.pipeline([['HGETALL', 'fifi:days'], ['LRANGE', 'fifi:q', '0', '2999'], ['LRANGE', 'fifi:leads', '0', '499'], ['HGETALL', 'fifi:pages'], ['HGETALL', 'fifi:clicks'], ['LLEN', 'fifi:gaps']]);
        if (!out) return res.status(502).json({ error: 'Could not reach Redis' });
        const daysH = hash(out[0]);
        const qs = parseList(out[1]), leads = parseList(out[2]);
        const inR = t => { const d = iso(t || 0); return d >= r.from && d <= r.to; };
        const qsR = qs.filter(x => inR(x.t));
        const words = {};
        qsR.forEach(x => new Set(String(x.q || '').toLowerCase().match(/[a-z\u0980-\u09ff']{3,}/g) || []).forEach(w => { if (!STOP.has(w)) words[w] = (words[w] || 0) + 1; }));
        const qc = {}; qsR.forEach(x => { const k = String(x.q || '').toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 140); if (k) qc[k] = (qc[k] || 0) + 1; });
        const series = r.days.map(d => [d, daysH[d] || 0]);
        const chats = series.reduce((a, b) => a + b[1], 0), leadsR = leads.filter(l => inR(l.t)).length;
        const firstMsgs = qsR.filter(x => x.n === 1).length;
        return res.status(200).json({
            from: r.from, to: r.to, series, chats, leads: leadsR, leadsAll: leads.length, conv: chats ? leadsR / chats : 0,
            conversations: firstMsgs, questionsLogged: qsR.length, words: top(words, 30), questions: top(qc, 25),
            pages: top(hash(out[3]), 15), clicks: top(hash(out[4]), 15), gaps: out[5] || 0, allTime: Object.values(daysH).reduce((a, b) => a + b, 0)
        });
    }
    return res.status(400).json({ error: 'Unknown section' });
};
