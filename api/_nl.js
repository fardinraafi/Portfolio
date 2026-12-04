// Shared newsletter helpers: signed tokens + sending through Resend.
const crypto = require('crypto');
const SITE = 'https://fardinraafi.com';
const FROM = process.env.NEWSLETTER_FROM || 'Fardin Raafi <newsletter@fardinraafi.com>';
const REPLY_TO = 'fardinraafi@gmail.com';
const secret = () => process.env.NEWSLETTER_SECRET || process.env.INSIGHTS_PASSWORD || '';

const b64 = s => Buffer.from(s).toString('base64url');
const unb64 = s => { try { return Buffer.from(String(s), 'base64url').toString(); } catch (e) { return ''; } };
const sign = (kind, email) => crypto.createHmac('sha256', secret()).update(kind + ':' + email).digest('base64url').slice(0, 32);
const verify = (kind, email, sig) => {
    const a = Buffer.from(sign(kind, email)), b = Buffer.from(String(sig || ''));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
};
const link = (kind, email) => `${SITE}/api/subscribe?a=${kind}&e=${b64(email)}&s=${sign(kind, email)}`;
const validEmail = e => /^[^@\s<>"']{1,64}@[^@\s<>"']+\.[a-z]{2,}$/i.test(e) && e.length <= 120;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function shell(inner, unsubUrl) {
    return `<!doctype html><html><body style="margin:0;background:#0b1020;font-family:Arial,Helvetica,sans-serif;color:#e2e8f0">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<div style="font-weight:800;letter-spacing:2px;font-size:18px;color:#fff;margin-bottom:22px">FRKR <span style="color:#818cf8;font-weight:600;font-size:13px;letter-spacing:1px">NEWSLETTER</span></div>
${inner}
<p style="font-size:12px;color:#64748b;margin-top:32px;line-height:1.6">You get this because you subscribed at fardinraafi.com.${unsubUrl ? ` <a href="${unsubUrl}" style="color:#94a3b8">Unsubscribe</a>` : ''}</p>
</div></body></html>`;
}

async function send(list) { // list of {to, subject, html, headers}
    const key = process.env.RESEND_API_KEY;
    if (!key) return { ok: false, error: 'no key' };
    const out = { ok: true, sent: 0 };
    for (let i = 0; i < list.length; i += 100) {
        const batch = list.slice(i, i + 100).map(m => ({ from: FROM, reply_to: REPLY_TO, ...m }));
        const r = await fetch('https://api.resend.com/emails/batch', {
            method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(batch)
        });
        if (!r.ok) { out.ok = false; out.error = (await r.text()).slice(0, 300); break; }
        out.sent += batch.length;
    }
    return out;
}

module.exports = { SITE, b64, unb64, sign, verify, link, validEmail, esc, shell, send, secret };
