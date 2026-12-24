// Privacy-friendly page view counter. Stores counts only: no IPs, no cookies, no personal data.
// POST {p: path, r: referrer host, d: 'm'|'d'}  (public, rate limited)
// GET ?days=30 (admin only) returns daily totals, top pages, referrers, devices, countries, tool usage.
const R = require('./_redis.js');
const A = require('./_auth.js');

const day = (o = 0) => new Date(Date.now() - o * 864e5).toISOString().slice(0, 10);
const body = req => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b || {}; };
const TTL = String(400 * 864e5 / 1000);

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!R.enabled) return res.status(req.method === 'POST' ? 204 : 503).end();

    if (req.method === 'POST') {
        const ua = String(req.headers['user-agent'] || '');
        if (/bot|crawl|spider|preview|headless|lighthouse/i.test(ua)) return res.status(204).end();
        if (await R.limited('trk:' + R.ipOf(req), 120, 3600)) return res.status(204).end();
        const b = body(req);
        const p = String(b.p || '/').split('?')[0].replace(/\.html$/, '').replace(/\/+$/, '').slice(0, 80) || '/';
        if (!/^\/[\w\-./]*$/.test(p) || p.startsWith('/admin')) return res.status(204).end();
        const r = String(b.r || '').toLowerCase().replace(/^www\./, '').slice(0, 60);
        const ref = !r || r.includes('fardinraafi.com') ? '' : (/^[a-z0-9.-]+$/.test(r) ? r : '');
        const dev = b.d === 'm' ? 'mobile' : 'desktop';
        const cc = String(req.headers['x-vercel-ip-country'] || '').slice(0, 2).toUpperCase();
        const d = day();
        const cmds = [['HINCRBY', 'pv:d:' + d, p, '1'], ['EXPIRE', 'pv:d:' + d, TTL], ['HINCRBY', 'pv:days', d, '1'], ['HINCRBY', 'pv:dev:' + d, dev, '1'], ['EXPIRE', 'pv:dev:' + d, TTL]];
        if (ref) cmds.push(['HINCRBY', 'pv:ref:' + d, ref, '1'], ['EXPIRE', 'pv:ref:' + d, TTL]);
        if (/^[A-Z]{2}$/.test(cc)) cmds.push(['HINCRBY', 'pv:cc:' + d, cc, '1'], ['EXPIRE', 'pv:cc:' + d, TTL]);
        await R.pipeline(cmds);
        return res.status(204).end();
    }

    if (!(await A.requireAdmin(req, res))) return;
    const n = Math.min(Math.max(+req.query.days || 30, 1), 365);
    const days = Array.from({ length: n }, (_, i) => day(n - 1 - i));
    const cmds = [['HGETALL', 'pv:days']];
    for (const d of days) cmds.push(['HGETALL', 'pv:d:' + d], ['HGETALL', 'pv:ref:' + d], ['HGETALL', 'pv:dev:' + d], ['HGETALL', 'pv:cc:' + d]);
    cmds.push(['KEYS', 'count:*']);
    const out = await R.pipeline(cmds) || [];
    const hash = a => { const o = {}; for (let i = 0; a && i < a.length; i += 2) o[a[i]] = +a[i + 1]; return o; };
    const add = (acc, o) => { for (const k in o) acc[k] = (acc[k] || 0) + o[k]; };
    const totals = hash(out[0]);
    const pages = {}, refs = {}, devs = {}, ccs = {};
    days.forEach((d, i) => { add(pages, hash(out[1 + i * 4])); add(refs, hash(out[2 + i * 4])); add(devs, hash(out[3 + i * 4])); add(ccs, hash(out[4 + i * 4])); });
    const keys = out[1 + days.length * 4] || [];
    let tools = {};
    if (keys.length) { const v = await R.pipeline(keys.map(k => ['GET', k])) || []; keys.forEach((k, i) => { tools[k.slice(6)] = +v[i] || 0; }); }
    const top = (o, k = 15) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k);
    res.status(200).json({ series: days.map(d => [d, totals[d] || 0]), pages: top(pages, 25), refs: top(refs), devices: devs, countries: top(ccs), tools: top(tools, 30), allTime: Object.values(totals).reduce((a, b) => a + b, 0) });
};
