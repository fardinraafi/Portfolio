// Emails any new blog post to confirmed subscribers, once.
// Runs daily via Vercel cron, or by hand: GET /api/newsletter-send?key=INSIGHTS_PASSWORD (&dry=1 to preview).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const R = require('./_redis.js');
const N = require('./_nl.js');

function posts() {
    const dir = path.join(process.cwd(), 'blog');
    let files = [];
    try { files = fs.readdirSync(dir).filter(f => f.endsWith('.md')); } catch (e) { return []; }
    return files.map(f => {
        const md = fs.readFileSync(path.join(dir, f), 'utf8');
        const title = (md.match(/^#\s+(.+)$/m) || [])[1] || '';
        const date = (md.match(/Published\s+(\d{4}-\d{2}-\d{2})/) || [])[1] || '';
        const hook = ((md.match(/\*\*TL;DR:\*\*\s*(.+)/) || [])[1] || '').replace(/[*_`]/g, '');
        const cover = (md.match(/!\[[^\]]*\]\((https:[^)\s]+)\)/) || [])[1] || '';
        return { slug: f.replace(/\.md$/, ''), title, date, hook, cover };
    }).filter(p => p.title && p.date).sort((a, b) => b.date.localeCompare(a.date));
}

function authed(req) {
    const cron = process.env.CRON_SECRET, pass = process.env.INSIGHTS_PASSWORD || '';
    if (cron && req.headers.authorization === 'Bearer ' + cron) return true;
    if (!pass) return false;
    const a = crypto.createHash('sha256').update(String(req.query.key || '')).digest(), b = crypto.createHash('sha256').update(pass).digest();
    return crypto.timingSafeEqual(a, b);
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!authed(req)) return res.status(401).json({ error: 'Unauthorized' });
    if (!R.enabled) return res.status(503).json({ error: 'Redis not connected' });

    const all = posts();
    const [init, sent, subs] = await R.pipeline([['GET', 'nl:init'], ['SMEMBERS', 'nl:sent'], ['SMEMBERS', 'nl:subs']]);
    // First ever run: treat every existing post as already sent, so nobody gets a flood of old posts.
    if (!init) {
        await R.pipeline([['SET', 'nl:init', String(Date.now())], ...(all.length ? [['SADD', 'nl:sent', ...all.map(p => p.slug)]] : [])]);
        return res.status(200).json({ ok: true, initialised: all.length });
    }
    const cutoff = new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10);
    const fresh = all.filter(p => !(sent || []).includes(p.slug) && p.date >= cutoff);
    if (!fresh.length) return res.status(200).json({ ok: true, nothing: true, subscribers: (subs || []).length });

    const post = fresh[fresh.length - 1]; // oldest unsent first, one per run
    const url = `${N.SITE}/blog/${post.slug}?utm_source=newsletter&utm_medium=email`;
    const body = u => N.shell(`${post.cover ? `<a href="${url}"><img src="${N.esc(post.cover)}" alt="" width="520" style="width:100%;border-radius:14px;display:block;margin-bottom:18px"></a>` : ''}
<p style="font-size:12px;letter-spacing:1.5px;color:#818cf8;font-weight:700;margin:0 0 6px">NEW POST</p>
<h1 style="font-size:24px;line-height:1.3;color:#fff;margin:0 0 12px">${N.esc(post.title)}</h1>
<p style="line-height:1.7;color:#cbd5e1;font-size:15px">${N.esc(post.hook)}</p>
<a href="${url}" style="display:inline-block;margin-top:10px;background:#4f46e5;color:#fff;padding:13px 26px;border-radius:999px;text-decoration:none;font-weight:700">Read on site</a>
<p style="line-height:1.7;color:#94a3b8;font-size:14px;margin-top:24px">Hit reply and tell me what you think, I read every one.<br>Fardin</p>`, u);

    if (req.query.dry) return res.status(200).json({ ok: true, wouldSend: post, to: (subs || []).length, preview: body('#') });

    await R.pipeline([['SADD', 'nl:sent', post.slug]]); // mark first so a retry never double-sends
    const list = (subs || []).map(email => {
        const u = N.link('u', email);
        return { to: email, subject: post.title, html: body(u), headers: { 'List-Unsubscribe': `<${u}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } };
    });
    const r = await N.send(list);
    await R.pipeline([['LPUSH', 'nl:log', JSON.stringify({ t: Date.now(), slug: post.slug, sent: r.sent, err: r.error || '' })], ['LTRIM', 'nl:log', '0', '99']]);
    return res.status(r.ok ? 200 : 502).json({ ...r, slug: post.slug });
};
