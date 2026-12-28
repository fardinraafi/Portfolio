// Admin CMS API for /admin. Everything needs the admin password (x-pass),
// except GET ?public=testimonials, which the homepage reads.
const R = require('./_redis.js');
const A = require('./_auth.js');

const body = req => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b || {}; };
const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const today = () => new Date().toISOString().slice(0, 10);

function cleanTesti(t) {
    const photo = str(t.photo, 120000);
    return {
        name: str(t.name, 60).trim(), role: str(t.role, 80).trim(),
        link: /^https:\/\/([\w-]+\.)*linkedin\.com\//.test(t.link || '') ? str(t.link, 200) : '',
        photo: /^(\/[\w\-./]+\.(jpe?g|png|webp)|data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+)$/.test(photo) ? photo : '',
        photoFull: /^\/[\w\-./]+\.(jpe?g|png|webp)$/.test(t.photoFull || '') ? str(t.photoFull, 120) : '',
        short: str(t.short, 400).trim(), full: str(t.full, 4000).trim(), hidden: !!t.hidden
    };
}

const RUNS = { viralrush: 'vr:run', kutta: 'kk:run', rush: 'ru:run' }; // leaderboards besides Fifi Run
module.exports = async (req, res) => {
    // /api/gh and /api/track are rewritten here (Hobby plan allows 12 functions)
    if (req.query.__r === 'gh') return require('./_gh.js')(req, res);
    if (req.query.__r === 'track') return require('./_track.js')(req, res);
    if (req.query.__r === 'ins') return require('./_insights2.js')(req, res);
    if (req.query.__r === 'content') return require('./_content.js')(req, res);
    if (req.query.__r === 'notes') return require('./_notes.js')(req, res);
    if (req.query.__r === 'studio') return require('./_studio.js')(req, res);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    if (!R.enabled) return res.status(503).json({ error: 'Redis not connected' });

    if (req.method === 'GET' && req.query.public === 'testimonials') {
        const [raw] = await R.pipeline([['GET', 'cms:testimonials']]);
        let items = null; try { items = raw ? JSON.parse(raw).filter(t => !t.hidden) : null; } catch (e) {}
        res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
        return res.status(200).json({ items });
    }

    if (!(await A.requireAdmin(req, res))) return;

    if (req.method === 'GET') {
        const s = req.query.s;
        if (s === 'overview') {
            const o = await R.pipeline([['GET', 'site:views'], ['SCARD', 'nl:subs'], ['LLEN', 'marks'], ['LLEN', 'fifi:leads'], ['HGET', 'fifi:days', today()], ['HVALS', 'fifi:days'], ['ZCARD', 'fifi:run'], ['GET', 'cms:testimonials']]);
            let testi = null; try { testi = o[7] ? JSON.parse(o[7]).length : null; } catch (e) {}
            return res.status(200).json({
                views: 6100 + Number(o[0] || 0), subs: o[1] || 0, marks: o[2] || 0, leads: o[3] || 0,
                chatsToday: +o[4] || 0, chatsTotal: (o[5] || []).reduce((a, b) => a + (+b || 0), 0), runners: o[6] || 0, testimonials: testi
            });
        }
        if (s === 'newsletter') {
            const [subs, joined, log, sent] = await R.pipeline([['SMEMBERS', 'nl:subs'], ['HGETALL', 'nl:joined'], ['LRANGE', 'nl:log', '0', '19'], ['SMEMBERS', 'nl:sent']]);
            const j = {}; for (let i = 0; i < (joined || []).length; i += 2) j[joined[i]] = +joined[i + 1];
            return res.status(200).json({
                subs: (subs || []).map(e => ({ email: e, t: j[e] || 0 })).sort((a, b) => b.t - a.t),
                log: (log || []).map(x => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean), sentCount: (sent || []).length
            });
        }
        if (s === 'run') {
            const [a] = await R.pipeline([['ZREVRANGE', RUNS[req.query.game] || 'fifi:run', '0', '99', 'WITHSCORES']]);
            const out = []; for (let i = 0; i < (a || []).length; i += 2) out.push({ name: a[i], s: +a[i + 1] });
            return res.status(200).json({ board: out });
        }
        if (s === 'testimonials') {
            const [raw] = await R.pipeline([['GET', 'cms:testimonials']]);
            let items = null; try { items = raw ? JSON.parse(raw) : null; } catch (e) {}
            return res.status(200).json({ items });
        }
        return res.status(400).json({ error: 'Unknown section' });
    }

    if (req.method === 'POST') {
        const b = body(req);
        if (b.action === 'unsub' && b.email) { await R.pipeline([['SREM', 'nl:subs', str(b.email, 120)], ['HDEL', 'nl:joined', str(b.email, 120)]]); return res.status(200).json({ ok: true }); }
        if (b.action === 'delrun' && b.name) { await R.pipeline([['ZREM', RUNS[b.game] || 'fifi:run', str(b.name, 20)]]); return res.status(200).json({ ok: true }); }
        if (b.action === 'savetesti' && Array.isArray(b.items)) {
            const items = b.items.slice(0, 40).map(cleanTesti).filter(t => t.name && t.short);
            const json = JSON.stringify(items);
            if (json.length > 900000) return res.status(413).json({ error: 'Too big. Use smaller photos.' });
            await R.pipeline([['SET', 'cms:testimonials', json]]);
            return res.status(200).json({ ok: true, count: items.length });
        }
        if (b.action === 'resettesti') { await R.pipeline([['DEL', 'cms:testimonials']]); return res.status(200).json({ ok: true }); }
        return res.status(400).json({ error: 'Unknown action' });
    }
    res.status(405).json({ error: 'Method not allowed' });
};
