// Visitor counter + "Leave your mark" wall.
// GET  ?hit=1            -> count a page view, returns {n}
// GET  ?n=1              -> current count without counting
// GET  ?list=1&page=0    -> marks, newest first
// POST {name,msg,img}    -> add a mark
// DELETE ?id=  (x-pass)  -> remove a mark (from Fifi Insights)
const crypto = require('crypto');
const R = require('./_redis.js');

const BASE = 6100; // lifetime views from Google Analytics on 2026-12-07, before this counter existed
const PAGE = 24, MAX = 1000;
const words = s => String(s).trim().split(/\s+/).filter(Boolean).length;
const clean = s => String(s || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim();

function isAdmin(req) {
    const pass = process.env.INSIGHTS_PASSWORD || '';
    if (!pass) return false;
    const h = x => crypto.createHash('sha256').update(String(x)).digest();
    return crypto.timingSafeEqual(h(req.headers['x-pass'] || ''), h(pass));
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!R.enabled) return res.status(503).json({ error: 'Storage not connected' });
    const ip = R.ipOf(req);

    if (req.method === 'GET') {
        if (req.query.hit) {
            if (await R.limited('vh:' + ip, 120, 3600)) {
                const [n] = await R.pipeline([['GET', 'site:views']]);
                return res.status(200).json({ n: BASE + Number(n || 0) });
            }
            const [n] = await R.pipeline([['INCR', 'site:views']]);
            return res.status(200).json({ n: BASE + Number(n || 0) });
        }
        if (req.query.n) {
            const [n] = await R.pipeline([['GET', 'site:views']]);
            return res.status(200).json({ n: BASE + Number(n || 0) });
        }
        if (req.query.list) {
            const p = Math.max(0, Math.min(100, parseInt(req.query.page, 10) || 0));
            const [items, total] = await R.pipeline([['LRANGE', 'marks', String(p * PAGE), String(p * PAGE + PAGE - 1)], ['LLEN', 'marks']]);
            const marks = (items || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
            return res.status(200).json({ marks, total: total || 0, more: (p + 1) * PAGE < (total || 0) });
        }
        return res.status(400).json({ error: 'Bad request' });
    }

    if (req.method === 'POST') {
        const origin = String(req.headers.origin || '');
        if (origin && !/^https:\/\/(www\.)?fardinraafi\.com$|^https:\/\/[\w-]+\.vercel\.app$|^http:\/\/localhost(:\d+)?$/.test(origin))
            return res.status(403).json({ error: 'Not allowed' });
        let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
        if (b.website) return res.status(200).json({ ok: true }); // honeypot
        const name = clean(b.name).slice(0, 40), msg = clean(b.msg).slice(0, 160), img = String(b.img || '');
        if (!name) return res.status(400).json({ error: 'Please add your name.' });
        if (words(name) > 5) return res.status(400).json({ error: 'Name can be 5 words max.' });
        if (words(msg) > 20) return res.status(400).json({ error: 'Message can be 20 words max.' });
        if (!/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(img) || img.length > 90000)
            return res.status(400).json({ error: 'Drawing is missing or too big.' });
        if (await R.limited('mk:' + ip, 3, 3600)) return res.status(429).json({ error: 'You can leave 3 marks per hour. Try again later!' });
        const mark = { id: crypto.randomBytes(6).toString('hex'), name, msg, img, t: Date.now() };
        await R.pipeline([['LPUSH', 'marks', JSON.stringify(mark)], ['LTRIM', 'marks', '0', String(MAX - 1)]]);
        return res.status(200).json({ ok: true, mark });
    }

    if (req.method === 'DELETE') {
        if (!isAdmin(req)) return res.status(401).json({ error: 'Unauthorized' });
        const id = String(req.query.id || '');
        const [all] = await R.pipeline([['LRANGE', 'marks', '0', '-1']]);
        const hit = (all || []).find(s => s.includes('"id":"' + id + '"'));
        if (!id || !hit) return res.status(404).json({ error: 'Not found' });
        await R.pipeline([['LREM', 'marks', '1', hit]]);
        return res.status(200).json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
};
