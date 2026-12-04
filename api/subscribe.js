// POST {email, website(honeypot)} -> sends a confirm email.
// GET ?a=c|u&e=&s= -> confirm or unsubscribe via signed link.
const R = require('./_redis.js');
const N = require('./_nl.js');

const page = (title, msg) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1020;color:#e2e8f0;font-family:Arial,sans-serif;text-align:center;padding:20px">
<div><h1 style="font-size:26px;margin:0 0 10px">${title}</h1><p style="color:#94a3b8;max-width:420px;line-height:1.6">${msg}</p>
<a href="/blog" style="display:inline-block;margin-top:14px;background:#4f46e5;color:#fff;padding:11px 22px;border-radius:999px;text-decoration:none;font-weight:700">Read the latest posts</a></div></body></html>`;

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!N.secret() || !R.enabled) return res.status(503).json({ error: 'Newsletter is not set up yet.' });

    if (req.method === 'GET') {
        const kind = String(req.query.a || ''), email = N.unb64(req.query.e).toLowerCase();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        if (!['c', 'u'].includes(kind) || !N.validEmail(email) || !N.verify(kind, email, req.query.s))
            return res.status(400).send(page('Link not valid', 'This link looks broken or expired. Try subscribing again from the site.'));
        if (kind === 'c') {
            await R.pipeline([['SADD', 'nl:subs', email], ['HSET', 'nl:joined', email, String(Date.now())]]);
            return res.status(200).send(page("You're in! 🎉", "Thanks for subscribing. You'll get an email whenever I publish a new post. No spam, ever."));
        }
        await R.pipeline([['SREM', 'nl:subs', email], ['HDEL', 'nl:joined', email]]);
        return res.status(200).send(page('Unsubscribed', "You won't get any more emails from me. Changed your mind? You can subscribe again anytime."));
    }

    // List-Unsubscribe one-click (RFC 8058) posts here too
    if (req.method === 'POST' && req.query.a === 'u') {
        const email = N.unb64(req.query.e).toLowerCase();
        if (N.validEmail(email) && N.verify('u', email, req.query.s)) await R.pipeline([['SREM', 'nl:subs', email]]);
        return res.status(200).json({ ok: true });
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const origin = String(req.headers.origin || '');
    if (origin && !/^https:\/\/(www\.)?fardinraafi\.com$|^https:\/\/[\w-]+\.vercel\.app$|^http:\/\/localhost(:\d+)?$/.test(origin))
        return res.status(403).json({ error: 'Not allowed' });
    let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
    if (b.website) return res.status(200).json({ ok: true }); // honeypot: pretend success
    const email = String(b.email || '').trim().toLowerCase();
    if (!N.validEmail(email)) return res.status(400).json({ error: 'Please enter a valid email.' });
    const ip = R.ipOf(req);
    if (await R.limited('nl:' + ip, 5, 3600) || await R.limited('nle:' + email, 2, 3600))
        return res.status(429).json({ error: 'Too many tries, please wait a bit.' });
    const already = await R.pipeline([['SISMEMBER', 'nl:subs', email]]);
    if (already && already[0] === 1) return res.status(200).json({ ok: true, already: true });

    const confirm = N.link('c', email);
    const r = await N.send([{
        to: email, subject: 'Confirm your subscription',
        html: N.shell(`<h1 style="font-size:22px;color:#fff;margin:0 0 12px">One click and you're in</h1>
<p style="line-height:1.7;color:#cbd5e1">Confirm your email to get my new posts on B2B growth, marketing and AI straight to your inbox.</p>
<a href="${confirm}" style="display:inline-block;margin:14px 0;background:#4f46e5;color:#fff;padding:13px 26px;border-radius:999px;text-decoration:none;font-weight:700">Confirm subscription</a>
<p style="font-size:13px;color:#64748b">Didn't sign up? Just ignore this email.</p>`)
    }]);
    if (!r.ok) return res.status(502).json({ error: "Couldn't send the email right now, try again later." });
    return res.status(200).json({ ok: true });
};
