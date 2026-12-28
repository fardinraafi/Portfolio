// Sticky notes on the wall of My Room (/projects/myroom). Reached as /api/notes, routed through admin.js.
// GET                      -> the newest notes, newest first, with the number each one got (that decides its spot on the wall)
// POST {msg, name, c}      -> stick a note. No approval, so links, contact details and bad words are refused here
// DELETE ?id=  (x-pass)    -> take a note down, from /admin
const crypto = require('crypto');
const R = require('./_redis.js');
const A = require('./_auth.js');
const SHOW = 160, MAX = 2000;
const clean = s => String(s || '').replace(/<3/g, '♥').replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069<>]/g, ' ').replace(/\s+/g, ' ').trim();
const BAD = /(fuck|fuk|shit|bitch|cunt|dick|cock|pussy|penis|vagina|porn|nude|boobs|tits|slut|whore|bastard|asshole|nazi|hitler|rapist|retard|nigg|faggot|suicide|killyourself|killurself|choda|chudi|khanki|magirpola|harami|haramjada|kuttarbaccha|bokachoda|madarchod|behenchod|motherfuck)/;
const BADBN = /(চুদ|চোদ|খানকি|মাগি|মাগী|হারামজাদা|বেশ্যা|বাইনচোদ|কুত্তার বাচ্চা|শুয়োরের বাচ্চা|শুয়োরের বাচ্চা|ভোদা|ধোন)/;
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
const flat = s => s.toLowerCase().replace(/[013457@$!]/g, c => LEET[c]).replace(/[^a-z]/g, '');
const OKWORD = /\b(cocktails?|peacocks?|hancock|dickens|titles?|titans?|appetit\w*|entit\w*|stitch\w*|institut\w*|constitut\w*|competit\w*|partit\w*|quantit\w*|identit\w*|multitude|attitude|gratitude|petit\w*|repetit\w*|superstit\w*|ushitsu)\b/gi;
function wrong(s) {
    const digits = s.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
    if (/https?:|www\.|\b[\w-]+\.(com|net|org|io|me|co|xyz|info|bd|link|shop|site|app|ly|gg)\b/i.test(s) || /\S+@\S+\.\S+/.test(s)) return 'No links or emails on the wall, please.';
    if (/(\d[\s().-]*){9,}/.test(digits)) return 'No phone numbers on the wall, please.';
    // words are checked one by one and joined up, so spacing letters out does not help, but "it is hit" stays fine
    const t = s.replace(OKWORD, ' '), ws = t.split(/\s+/), single = (t.match(/(?:\b[a-z]\b[\s.*_-]*){3,}/gi) || []).map(flat);
    if (ws.map(flat).concat(single).some(w => BAD.test(w)) || BADBN.test(s)) return 'Keep it kind, please.';
    return '';
}
module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!R.enabled) return res.status(503).json({ error: 'The wall is resting. Please try again later.' });
    if (req.method === 'GET') {
        const out = await R.pipeline([['LRANGE', 'room:notes', '0', String(SHOW - 1)], ['LLEN', 'room:notes']]);
        if (!out) return res.status(503).json({ error: 'The wall is resting. Please try again later.' });
        const notes = (out[0] || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
        return res.status(200).json({ notes, total: out[1] || 0 });
    }
    if (req.method === 'POST') {
        const origin = String(req.headers.origin || '');
        if (origin && !/^https:\/\/(www\.)?fardinraafi\.com$|^https:\/\/[\w-]+\.vercel\.app$|^http:\/\/localhost(:\d+)?$/.test(origin)) return res.status(403).json({ error: 'Not allowed' });
        let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
        if (b.website) return res.status(200).json({ ok: true }); // honeypot
        const msg = [...clean(b.msg)].slice(0, 90).join(''), name = [...clean(b.name)].slice(0, 18).join(''), c = [0, 1, 2, 3].includes(b.c) ? b.c : 0;
        if (msg.length < 2) return res.status(400).json({ error: 'Write something first.' });
        const w = wrong(msg + ' ' + name); if (w) return res.status(400).json({ error: w });
        if (await R.limited('rn:' + R.ipOf(req), 4, 3600)) return res.status(429).json({ error: 'Four notes an hour is the limit. Come back later.' });
        if (await R.limited('rn:all', 200, 3600)) return res.status(429).json({ error: 'The wall is busy right now. Please try again later.' });
        const n = await R.pipeline([['INCR', 'room:notes:n']]); if (!n || !n[0]) return res.status(503).json({ error: 'That did not stick. Please try again.' });
        const note = { id: crypto.randomBytes(6).toString('hex'), msg, name, c, n: Number(n[0]), t: Date.now() };
        const ok = await R.pipeline([['LPUSH', 'room:notes', JSON.stringify(note)], ['LTRIM', 'room:notes', '0', String(MAX - 1)]]);
        if (!ok) return res.status(503).json({ error: 'That did not stick. Please try again.' });
        return res.status(200).json({ ok: true, note });
    }
    if (req.method === 'DELETE') {
        if (!(await A.requireAdmin(req, res))) return;
        const id = String(req.query.id || '').replace(/[^a-f0-9]/g, ''); const [all] = await R.pipeline([['LRANGE', 'room:notes', '0', '-1']]) || [];
        const hit = (all || []).find(s => s.includes('"id":"' + id + '"')); if (!id || !hit) return res.status(404).json({ error: 'Not found' });
        await R.pipeline([['LREM', 'room:notes', '1', hit]]); return res.status(200).json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
};
module.exports.wrong = wrong;
