// Shared live vote + comments for collab articles, used by fardinraafi.com AND partner sites.
// GET    ?post=<id>&voter=<id>                 -> { votes, mine, comments }
// POST   {action:'vote', post, choice, voter}    -> one vote per browser (can change)
// POST   {action:'comment', post, name, msg, site, website(honeypot)}
// DELETE ?post=<id>&id=<commentId>  (x-pass)   -> remove a comment (from /admin)
const crypto = require('crypto');
const R = require('./_redis.js');
const A = require('./_auth.js');

const POSTS = { 'viral-empty-shelves': ['marketing', 'scm', 'both'] };
const ORIGINS = /^https:\/\/((www\.)?fardinraafi\.com|(www\.)?abdullahalfahad\.me|[\w-]+\.vercel\.app)$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const SITES = { 'fardinraafi.com': 'fardinraafi.com', 'abdullahalfahad.me': 'abdullahalfahad.me' };
const clean = s => String(s || '').replace(/[\u0000-\u0009\u000b-\u001f<>]/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
const cleanVoter = v => /^[a-z0-9]{12,40}$/i.test(String(v || '')) ? String(v) : '';
const BAD = /\b(fuck|shit|bitch|cunt|nigg|rape|porn|xxx|casino|viagra|crypto ?airdrop)\b/i;

module.exports = async (req, res) => {
    const origin = String(req.headers.origin || '');
    if (ORIGINS.test(origin)) { res.setHeader('Access-Control-Allow-Origin', origin); res.setHeader('Vary', 'Origin'); }
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-pass');
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'OPTIONS') return res.status(204).end();
    if (!R.enabled) return res.status(503).json({ error: 'Storage not connected' });

    const ip = R.ipOf(req);
    let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
    const post = String(req.query.post || b.post || '');
    const choices = POSTS[post];
    if (!choices) return res.status(404).json({ error: 'Unknown article' });
    const K = k => `collab:${post}:${k}`;

    if (req.method === 'GET') {
        const voter = cleanVoter(req.query.voter);
        const [votes, items, mine] = await R.pipeline([['HGETALL', K('votes')], ['LRANGE', K('comments'), '0', '199'], ['HGET', K('voters'), voter || '-']]);
        const v = {}; choices.forEach(c => v[c] = 0);
        for (let i = 0; i < (votes || []).length; i += 2) if (choices.includes(votes[i])) v[votes[i]] = Math.max(0, +votes[i + 1] || 0);
        const comments = (items || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
        return res.status(200).json({ votes: v, mine: voter && choices.includes(mine) ? mine : null, comments });
    }

    if (req.method === 'POST') {
        if (!ORIGINS.test(origin)) return res.status(403).json({ error: 'Not allowed' });
        if (b.action === 'vote') {
            const voter = cleanVoter(b.voter), choice = String(b.choice || '');
            if (!voter || !choices.includes(choice)) return res.status(400).json({ error: 'Bad vote' });
            if (await R.limited('cv:' + ip, 60, 3600)) return res.status(429).json({ error: 'Slow down a little!' });
            const [prev] = await R.pipeline([['HGET', K('voters'), voter]]);
            if (prev === choice) return res.status(200).json({ ok: true, same: true });
            const cmds = [];
            if (choices.includes(prev)) cmds.push(['HINCRBY', K('votes'), prev, '-1']);
            cmds.push(['HINCRBY', K('votes'), choice, '1'], ['HSET', K('voters'), voter, choice], ['HGETALL', K('votes')]);
            const out = await R.pipeline(cmds);
            const all = out[out.length - 1] || [], v = {}; choices.forEach(c => v[c] = 0);
            for (let i = 0; i < all.length; i += 2) if (choices.includes(all[i])) v[all[i]] = Math.max(0, +all[i + 1] || 0);
            return res.status(200).json({ ok: true, votes: v, mine: choice });
        }
        if (b.action === 'comment') {
            if (b.website) return res.status(200).json({ ok: true }); // honeypot
            const name = clean(b.name).replace(/\n/g, ' ').slice(0, 40), msg = clean(b.msg).slice(0, 600);
            const site = SITES[String(b.site || '').replace(/^www\./, '')] || (origin.includes('abdullahalfahad') ? 'abdullahalfahad.me' : 'fardinraafi.com');
            if (name.length < 2) return res.status(400).json({ error: 'Please add your name.' });
            if (msg.length < 2) return res.status(400).json({ error: 'Write a comment first.' });
            if (BAD.test(name + ' ' + msg)) return res.status(400).json({ error: 'Please keep it friendly.' });
            if ((msg.match(/https?:\/\/|www\./gi) || []).length > 1) return res.status(400).json({ error: 'Max one link per comment.' });
            if (await R.limited('cc:' + ip, 4, 600)) return res.status(429).json({ error: 'You are commenting fast! Try again in a few minutes.' });
            const c = { id: crypto.randomBytes(6).toString('hex'), name, msg, site, t: Date.now() };
            await R.pipeline([['LPUSH', K('comments'), JSON.stringify(c)], ['LTRIM', K('comments'), '0', '499']]);
            return res.status(200).json({ ok: true, comment: c });
        }
        return res.status(400).json({ error: 'Unknown action' });
    }

    if (req.method === 'DELETE') {
        if (!(await A.requireAdmin(req, res))) return;
        const id = String(req.query.id || '');
        const [all] = await R.pipeline([['LRANGE', K('comments'), '0', '-1']]);
        const hit = (all || []).find(s => s.includes('"id":"' + id + '"'));
        if (!id || !hit) return res.status(404).json({ error: 'Not found' });
        await R.pipeline([['LREM', K('comments'), '1', hit]]);
        return res.status(200).json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
};
