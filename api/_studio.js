// Publishing studio API for /admin (routed from /api/studio -> /api/admin?__r=studio).
// Drafts + revisions + scheduled posts in Redis, Groq writing assistant, custom newsletter sends.
// Every route needs the admin password (x-pass). The Groq and Resend keys stay on the server.
const crypto = require('crypto');
const R = require('./_redis.js');
const A = require('./_auth.js');
const N = require('./_nl.js');

const MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];
const OWNER = process.env.NEWSLETTER_OWNER || 'fardinraafi@gmail.com'; // same inbox as the newsletter reply-to
const K = { drafts: 'studio:drafts', sched: 'studio:sched', unpub: 'studio:unpub', rev: id => 'studio:rev:' + id, img: id => 'studio:img:' + id };
const MAX_REVS = 20, MAX_IMGS = 24, MAX_IMG_B64 = 1400000, MAX_DRAFTS = 200;

const body = req => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b && typeof b === 'object' ? b : {}; };
const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const okId = id => typeof id === 'string' && /^[a-z0-9]{6,16}$/.test(id);
const okName = n => typeof n === 'string' && /^[a-z0-9][a-z0-9-]{0,60}$/.test(n);
const newId = () => crypto.randomBytes(8).toString('hex').slice(0, 12);
const parse = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };

// No em or en dashes anywhere in AI text: spaced ones become commas, ranges become hyphens.
function noDash(s) {
    return String(s || '')
        .replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, '$1-$2')
        .replace(/\s+[\u2013\u2014]\s+/g, ', ')
        .replace(/[\u2014]/g, ', ')
        .replace(/[\u2013\u2012\u2015]/g, '-')
        .replace(/,\s*,/g, ',').replace(/\s+,/g, ',').replace(/,(?=\S)(?![\d"'])/g, ', ');
}
const deepNoDash = v => typeof v === 'string' ? noDash(v) : Array.isArray(v) ? v.map(deepNoDash) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepNoDash(x)])) : v;

function cleanDraft(d, prev) {
    const o = { ...(prev || {}) };
    const S = { title: 200, slug: 80, cat: 40, label: 60, date: 10, excerpt: 400, body: 150000, keyword: 80, tags: 300, cover: 64, coverAlt: 200, ogImage: 300, seoTitle: 120, meta: 300, notes: 2000 };
    for (const [k, n] of Object.entries(S)) if (d[k] !== undefined) o[k] = str(d[k], n);
    if (o.slug) o.slug = o.slug.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 80);
    if (o.date && !/^\d{4}-\d{2}-\d{2}$/.test(o.date)) o.date = '';
    if (o.cover && !okName(o.cover)) o.cover = '';
    if (o.ogImage && !/^(\/[\w\-./%]+\.(webp|png|jpe?g)|upload:[a-z0-9-]+)$/.test(o.ogImage)) o.ogImage = '';
    if (d.coverW !== undefined) o.coverW = Math.max(0, Math.min(10000, +d.coverW || 0));
    if (d.coverH !== undefined) o.coverH = Math.max(0, Math.min(10000, +d.coverH || 0));
    return o;
}
const summary = d => ({ id: d.id, title: d.title || '', slug: d.slug || '', cat: d.cat || '', updated: d.updated || 0, created: d.created || 0, scheduleAt: d.scheduleAt || 0, status: d.status || 'draft', publishedSlug: d.publishedSlug || '', words: (d.body || '').split(/\s+/).filter(Boolean).length, cover: d.cover || '' });

/* ---------- Groq ---------- */
const TASKS = {
    titles: { json: true, max: 700, sys: 'You are an editor for a marketing blog by a marketing executive in Dhaka. Return JSON {"items":[5 strings]}: five distinct, clickable, honest blog titles, each under 65 characters. No clickbait lies, no quotes around titles.' },
    excerpt: { json: true, max: 500, sys: 'Return JSON {"excerpt":"...","meta":"..."}. excerpt: a 1 to 2 sentence hook for the blog listing, under 200 characters. meta: an SEO meta description of 140 to 158 characters that includes the main topic. Only use facts from the post.' },
    tags: { json: true, max: 400, sys: 'Return JSON {"category":"one of: Marketing, AI, B2B Sales, Personal Branding, Career, Resources","label":"a short tag like Case Study, Opinion, Guide","tags":["5 to 8 lowercase SEO keywords"],"keyword":"the single best focus keyword"}.' },
    outline: { json: false, max: 900, sys: 'Write a blog post outline in Markdown for the topic. Use ## for sections and ### for sub points, with one short line under each describing what to cover. 5 to 7 sections, end with a conclusion section. Do not invent statistics or quotes; write [add source] where a fact is needed.' },
    improve: { json: false, max: 900, sys: 'Improve this paragraph for clarity, flow and punch. Keep the meaning, facts, language and roughly the same length. Return only the rewritten paragraph in Markdown.' },
    shorten: { json: false, max: 600, sys: 'Shorten this paragraph by about 40 percent while keeping the key point and facts. Return only the paragraph in Markdown.' },
    expand: { json: false, max: 1000, sys: 'Expand this paragraph with more explanation and one concrete practical example. Do not invent statistics, names or quotes. Return only the expanded text in Markdown.' },
    grammar: { json: false, max: 1200, sys: 'Fix grammar, spelling and punctuation only. Do not change the style, meaning or Markdown formatting. Return only the corrected text.' },
    social: { json: true, max: 1200, sys: 'Write social captions promoting this blog post. Return JSON {"linkedin":"hook line, 3 to 5 short paragraphs, a question to invite comments, 3 hashtags","facebook":"friendly, 2 to 4 short lines, 2 hashtags","x":"under 240 characters including hashtags, 1 or 2 hashtags"}. Do not include the link; it is added separately. Only use facts from the post.' },
    bangla: { json: false, max: 900, sys: 'Translate this text into natural, fluent Bangla (Bengali script). Keep brand names in English. Return only the translation.' }
};
const RULES = '\nRules: never use em dashes or en dashes, use commas or a normal hyphen. Do not make up facts, numbers, people or quotes.';

async function groq(task, input) {
    const t = TASKS[task];
    const msgs = [{ role: 'system', content: t.sys + RULES + (t.json ? '\nReturn ONLY valid JSON.' : '') }, { role: 'user', content: input }];
    let r, err = '';
    for (const model of MODELS) {
        r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.GROQ_API_KEY },
            body: JSON.stringify({ model, temperature: 0.7, max_tokens: t.max + 600, reasoning_effort: 'low', include_reasoning: false, messages: msgs, ...(t.json ? { response_format: { type: 'json_object' } } : {}) })
        });
        if (r.ok) break; err = (await r.text()).slice(0, 200);
    }
    if (!r.ok) throw Object.assign(new Error('AI unavailable'), { status: 502, detail: err });
    const d = await r.json();
    let text = ((d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '').trim();
    if (!text) throw Object.assign(new Error('Empty AI reply'), { status: 502 });
    if (t.json) {
        const m = text.match(/\{[\s\S]*\}/); const j = parse(m ? m[0] : text);
        if (!j) throw Object.assign(new Error('AI reply was not valid JSON'), { status: 502 });
        return deepNoDash(j);
    }
    return { text: noDash(text.replace(/^```(?:markdown|md)?\s*|```$/g, '').trim()) };
}

/* ---------- newsletter (custom email) ---------- */
function mdEmail(md) {
    const inl = t => N.esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, a, u) => `<a href="${u.replace(/"/g, '%22')}" style="color:#a5b4fc">${a}</a>`);
    return String(md || '').split(/\n{2,}/).map(b => {
        b = b.trim(); if (!b) return '';
        const h = b.match(/^(#{1,3})\s+(.*)$/);
        if (h) return `<h2 style="font-size:${h[1].length === 1 ? 22 : 18}px;line-height:1.3;color:#fff;margin:22px 0 10px">${inl(h[2])}</h2>`;
        const img = b.match(/^!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)$/);
        if (img) return `<img src="${img[2].replace(/"/g, '%22')}" alt="${N.esc(img[1])}" width="520" style="width:100%;border-radius:14px;display:block;margin:10px 0 18px">`;
        if (/^[-*]\s/.test(b)) return '<ul style="color:#cbd5e1;line-height:1.7;font-size:15px;padding-left:20px">' + b.split('\n').map(l => `<li>${inl(l.replace(/^[-*]\s+/, ''))}</li>`).join('') + '</ul>';
        if (/^>\s?/.test(b)) return `<p style="border-left:3px solid #818cf8;padding-left:14px;color:#e2e8f0;font-style:italic;line-height:1.7;font-size:15px">${inl(b.replace(/^>\s?/gm, ''))}</p>`;
        return `<p style="line-height:1.7;color:#cbd5e1;font-size:15px">${inl(b).replace(/\n/g, '<br>')}</p>`;
    }).join('\n');
}
function cleanNl(b) {
    const cta = b.cta && typeof b.cta === 'object' ? b.cta : {};
    const o = { subject: str(b.subject, 150).trim(), preheader: str(b.preheader, 200).trim(), kicker: str(b.kicker, 40).trim(), md: str(b.md, 30000), ctaLabel: str(cta.label, 40).trim(), ctaUrl: str(cta.url, 300).trim() };
    if (o.ctaUrl && !/^https:\/\/[^\s"<>]+$/.test(o.ctaUrl)) o.ctaUrl = '';
    return o;
}
function nlHtml(o, unsub) {
    const inner = `${o.preheader ? `<div style="display:none;max-height:0;overflow:hidden">${N.esc(o.preheader)}</div>` : ''}
${o.kicker ? `<p style="font-size:12px;letter-spacing:1.5px;color:#818cf8;font-weight:700;margin:0 0 6px">${N.esc(o.kicker.toUpperCase())}</p>` : ''}
<h1 style="font-size:24px;line-height:1.3;color:#fff;margin:0 0 12px">${N.esc(o.subject)}</h1>
${mdEmail(o.md)}
${o.ctaLabel && o.ctaUrl ? `<a href="${N.esc(o.ctaUrl)}" style="display:inline-block;margin-top:10px;background:#4f46e5;color:#fff;padding:13px 26px;border-radius:999px;text-decoration:none;font-weight:700">${N.esc(o.ctaLabel)}</a>` : ''}
<p style="line-height:1.7;color:#94a3b8;font-size:14px;margin-top:24px">Hit reply and tell me what you think, I read every one.<br>Fardin</p>`;
    return N.shell(inner, unsub);
}
const nlHash = o => crypto.createHash('sha256').update(JSON.stringify([o.subject, o.preheader, o.kicker, o.md, o.ctaLabel, o.ctaUrl])).digest('hex').slice(0, 24);

/* ---------- handler ---------- */
async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    if (!(await A.requireAdmin(req, res))) return;
    if (!R.enabled) return res.status(503).json({ error: 'Redis not connected' });
    const P = cmds => R.pipeline(cmds).then(r => { if (!r) throw Object.assign(new Error('Redis error'), { status: 502 }); return r; });
    const getDraft = async id => { const [raw] = await P([['HGET', K.drafts, id]]); return parse(raw); };

    if (req.method === 'GET') {
        const q = req.query || {}, op = q.op;
        if (op === 'drafts') {
            const [all] = await P([['HVALS', K.drafts]]);
            return res.status(200).json({ drafts: (all || []).map(parse).filter(Boolean).map(summary).sort((a, b) => b.updated - a.updated) });
        }
        if (op === 'draft') {
            if (!okId(q.id)) return res.status(400).json({ error: 'Bad id' });
            const [raw, imgs, rl] = await P([['HGET', K.drafts, q.id], ['HKEYS', K.img(q.id)], ['LLEN', K.rev(q.id)]]);
            const d = parse(raw); if (!d) return res.status(404).json({ error: 'Draft not found' });
            return res.status(200).json({ draft: d, images: imgs || [], revisions: rl || 0 });
        }
        if (op === 'img') {
            if (!okId(q.id) || !okName(q.name)) return res.status(400).json({ error: 'Bad request' });
            const [b64] = await P([['HGET', K.img(q.id), q.name]]);
            if (!b64) return res.status(404).json({ error: 'Image not found' });
            const [meta, data] = String(b64).split('|'); // "w,h|base64"
            const [w, h] = (meta || '').split(',').map(Number);
            return res.status(200).json({ name: q.name, w: w || 0, h: h || 0, data: data || '' });
        }
        if (op === 'revs') {
            if (!okId(q.id)) return res.status(400).json({ error: 'Bad id' });
            const [list] = await P([['LRANGE', K.rev(q.id), '0', String(MAX_REVS - 1)]]);
            return res.status(200).json({ revs: (list || []).map(parse).filter(Boolean).map((r, i) => ({ i, t: r.updated || 0, title: r.title || '', words: (r.body || '').split(/\s+/).filter(Boolean).length })) });
        }
        if (op === 'rev') {
            if (!okId(q.id)) return res.status(400).json({ error: 'Bad id' });
            const i = Math.max(0, Math.min(MAX_REVS - 1, parseInt(q.i, 10) || 0));
            const [raw] = await P([['LINDEX', K.rev(q.id), String(i)]]);
            const r = parse(raw); if (!r) return res.status(404).json({ error: 'Revision not found' });
            return res.status(200).json({ rev: r });
        }
        if (op === 'due') {
            const now = Date.now();
            const [due, soon] = await P([['ZRANGEBYSCORE', K.sched, '0', String(now)], ['ZRANGEBYSCORE', K.sched, String(now + 1), '+inf', 'WITHSCORES']]);
            const ids = due || [];
            const raws = ids.length ? (await P([['HMGET', K.drafts, ...ids]]))[0] : [];
            const upcoming = []; for (let i = 0; i < (soon || []).length; i += 2) upcoming.push({ id: soon[i], at: +soon[i + 1] });
            return res.status(200).json({ due: (raws || []).map(parse).filter(Boolean).map(summary), upcoming });
        }
        if (op === 'unpub') {
            const [h] = await P([['HVALS', K.unpub]]);
            return res.status(200).json({ items: (h || []).map(parse).filter(Boolean) });
        }
        return res.status(400).json({ error: 'Unknown op' });
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const b = body(req), op = b.op;
    if (JSON.stringify(b).length > 1600000) return res.status(413).json({ error: 'Request too big' });

    if (op === 'create') {
        const [n] = await P([['HLEN', K.drafts]]); if (n >= MAX_DRAFTS) return res.status(400).json({ error: 'Too many drafts. Delete some first.' });
        const now = Date.now(), d = { ...cleanDraft(b.draft || {}), id: newId(), created: now, updated: now, status: 'draft' };
        await P([['HSET', K.drafts, d.id, JSON.stringify(d)]]);
        return res.status(200).json({ ok: true, draft: d });
    }
    if (op === 'save') {
        if (!okId(b.id) || !b.draft || typeof b.draft !== 'object') return res.status(400).json({ error: 'Bad request' });
        const prev = await getDraft(b.id); if (!prev) return res.status(404).json({ error: 'Draft not found' });
        if (b.base && prev.updated && b.base < prev.updated && !b.force) return res.status(409).json({ error: 'This draft was changed on another device.', updated: prev.updated });
        const now = Date.now();
        const d = { ...cleanDraft(b.draft, prev), id: prev.id, created: prev.created, updated: now, status: prev.status || 'draft' };
        const cmds = [['HSET', K.drafts, d.id, JSON.stringify(d)]];
        // keep a snapshot of the previous version when the text changed and the last snapshot is older than 2 minutes (or on manual save)
        const changed = prev.body !== d.body || prev.title !== d.title;
        if (changed && (b.snapshot || !prev.revAt || now - prev.revAt > 120000)) {
            d.revAt = now; cmds[0] = ['HSET', K.drafts, d.id, JSON.stringify(d)];
            cmds.push(['LPUSH', K.rev(d.id), JSON.stringify(prev)], ['LTRIM', K.rev(d.id), '0', String(MAX_REVS - 1)]);
        }
        await P(cmds);
        return res.status(200).json({ ok: true, updated: now, snapshot: cmds.length > 1 });
    }
    if (op === 'duplicate') {
        if (!okId(b.id)) return res.status(400).json({ error: 'Bad id' });
        const src = await getDraft(b.id); if (!src) return res.status(404).json({ error: 'Draft not found' });
        const now = Date.now(), d = { ...src, id: newId(), title: (src.title || 'Untitled') + ' (copy)', slug: src.slug ? src.slug + '-copy' : '', created: now, updated: now, status: 'draft', scheduleAt: 0, publishedSlug: '', revAt: 0 };
        const [imgs] = await P([['HGETALL', K.img(src.id)]]);
        const cmds = [['HSET', K.drafts, d.id, JSON.stringify(d)]];
        if (imgs && imgs.length) cmds.push(['HSET', K.img(d.id), ...imgs]);
        await P(cmds);
        return res.status(200).json({ ok: true, draft: d });
    }
    if (op === 'delete') {
        if (!okId(b.id)) return res.status(400).json({ error: 'Bad id' });
        await P([['HDEL', K.drafts, b.id], ['DEL', K.rev(b.id)], ['DEL', K.img(b.id)], ['ZREM', K.sched, b.id]]);
        return res.status(200).json({ ok: true });
    }
    if (op === 'restore') {
        if (!okId(b.id)) return res.status(400).json({ error: 'Bad id' });
        const i = Math.max(0, Math.min(MAX_REVS - 1, parseInt(b.i, 10) || 0));
        const [cur, raw] = await P([['HGET', K.drafts, b.id], ['LINDEX', K.rev(b.id), String(i)]]);
        const c = parse(cur), r = parse(raw); if (!c || !r) return res.status(404).json({ error: 'Not found' });
        const now = Date.now(), d = { ...c, ...cleanDraft(r), id: c.id, created: c.created, updated: now, revAt: now, status: c.status, scheduleAt: c.scheduleAt || 0 };
        await P([['LPUSH', K.rev(c.id), JSON.stringify(c)], ['LTRIM', K.rev(c.id), '0', String(MAX_REVS - 1)], ['HSET', K.drafts, c.id, JSON.stringify(d)]]);
        return res.status(200).json({ ok: true, draft: d });
    }
    if (op === 'img') {
        if (!okId(b.id) || !okName(b.name)) return res.status(400).json({ error: 'Bad request' });
        const data = String(b.data || '');
        if (!/^[A-Za-z0-9+/=]+$/.test(data) || data.length > MAX_IMG_B64) return res.status(413).json({ error: 'Image too big or not base64 (max about 1 MB after WebP)' });
        const [exists, n, has] = await P([['HEXISTS', K.drafts, b.id], ['HLEN', K.img(b.id)], ['HEXISTS', K.img(b.id), b.name]]);
        if (!exists) return res.status(404).json({ error: 'Draft not found' });
        if (!has && n >= MAX_IMGS) return res.status(400).json({ error: 'Max ' + MAX_IMGS + ' images per draft' });
        const w = Math.max(0, Math.min(10000, +b.w || 0)), h = Math.max(0, Math.min(10000, +b.h || 0));
        await P([['HSET', K.img(b.id), b.name, w + ',' + h + '|' + data]]);
        return res.status(200).json({ ok: true, name: b.name });
    }
    if (op === 'imgdel') {
        if (!okId(b.id) || !okName(b.name)) return res.status(400).json({ error: 'Bad request' });
        await P([['HDEL', K.img(b.id), b.name]]);
        return res.status(200).json({ ok: true });
    }
    if (op === 'schedule') {
        if (!okId(b.id)) return res.status(400).json({ error: 'Bad id' });
        const d = await getDraft(b.id); if (!d) return res.status(404).json({ error: 'Draft not found' });
        const at = b.at == null || b.at === 0 ? 0 : +b.at;
        if (at && (!isFinite(at) || at < Date.now() - 864e5 || at > Date.now() + 400 * 864e5)) return res.status(400).json({ error: 'Pick a time within the next year' });
        d.scheduleAt = at; d.status = at ? 'scheduled' : 'draft'; d.updated = Date.now();
        await P([['HSET', K.drafts, d.id, JSON.stringify(d)], at ? ['ZADD', K.sched, String(at), d.id] : ['ZREM', K.sched, d.id]]);
        return res.status(200).json({ ok: true, scheduleAt: at });
    }
    if (op === 'published') {
        if (!okId(b.id)) return res.status(400).json({ error: 'Bad id' });
        const d = await getDraft(b.id); if (!d) return res.status(404).json({ error: 'Draft not found' });
        d.status = 'published'; d.publishedSlug = str(b.slug, 80).replace(/[^a-z0-9-]/g, ''); d.publishedAt = Date.now(); d.scheduleAt = 0; d.commit = str(b.sha, 40);
        await P([['HSET', K.drafts, d.id, JSON.stringify(d)], ['ZREM', K.sched, d.id], ['DEL', K.img(d.id)]]); // images now live in the repo
        return res.status(200).json({ ok: true });
    }
    if (op === 'unpub-set' || op === 'unpub-del') {
        const slug = str(b.slug, 80); if (!/^[a-z0-9-]{2,80}$/.test(slug)) return res.status(400).json({ error: 'Bad slug' });
        if (op === 'unpub-del') { await P([['HDEL', K.unpub, slug]]); return res.status(200).json({ ok: true }); }
        const e = b.entry && typeof b.entry === 'object' ? b.entry : {};
        const entry = { slug, key: str(e.key, 80), url: '/blog/' + slug, img: str(e.img, 300), cat: str(e.cat, 40), label: str(e.label, 60), date: /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : '', mins: Math.max(1, Math.min(120, +e.mins || 1)), title: str(e.title, 200), excerpt: str(e.excerpt, 400), sitemap: str(e.sitemap, 1500), t: Date.now() };
        await P([['HSET', K.unpub, slug, JSON.stringify(entry)]]);
        return res.status(200).json({ ok: true });
    }

    if (op === 'ai') {
        const task = String(b.task || '');
        if (!TASKS[task]) return res.status(400).json({ error: 'Unknown AI task' });
        if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: 'Add GROQ_API_KEY in Vercel to use the assistant.' });
        const input = str(b.text, 12000).trim(), title = str(b.title, 200).trim();
        if (!input && !title) return res.status(400).json({ error: 'Nothing to work with yet' });
        if (await R.limited('studio-ai:' + R.ipOf(req), 60, 3600)) return res.status(429).json({ error: 'Assistant limit reached. Try again in a bit.' });
        if (await R.limited('groq-day', 1200, 86400)) return res.status(429).json({ error: 'Daily AI cap reached. Try tomorrow.' });
        const user = (title ? 'Title: ' + title + '\n\n' : '') + input;
        try { return res.status(200).json({ ok: true, task, result: await groq(task, user) }); }
        catch (e) { return res.status(e.status || 502).json({ error: e.message }); }
    }

    if (op === 'nl-render' || op === 'nl-test' || op === 'nl-send') {
        const o = cleanNl(b);
        if (!o.subject || o.md.trim().length < 20) return res.status(400).json({ error: 'Add a subject and a few lines of text' });
        const hash = nlHash(o);
        if (op === 'nl-render') return res.status(200).json({ ok: true, html: nlHtml(o, '#'), hash });
        if (!process.env.RESEND_API_KEY) return res.status(503).json({ error: 'Add RESEND_API_KEY in Vercel to send email.' });
        if (await R.limited('studio-nl:' + R.ipOf(req), 12, 3600)) return res.status(429).json({ error: 'Too many sends. Wait a while.' });
        if (op === 'nl-test') {
            const r = await N.send([{ to: OWNER, subject: '[TEST] ' + o.subject, html: nlHtml(o, N.link('u', OWNER)) }]);
            if (!r.ok) return res.status(502).json({ error: 'Resend: ' + (r.error || 'failed') });
            await P([['SET', 'studio:nltest:' + hash, String(Date.now()), 'EX', '21600']]);
            return res.status(200).json({ ok: true, to: OWNER.replace(/^(.).*(@.*)$/, '$1***$2'), hash });
        }
        // mass send
        if (b.confirm !== 'SEND') return res.status(400).json({ error: 'Type SEND to confirm' });
        const [tested, subs] = await P([['GET', 'studio:nltest:' + hash], ['SMEMBERS', 'nl:subs']]);
        if (!tested) return res.status(400).json({ error: 'Send yourself a test of this exact email first.' });
        const list = (subs || []).filter(N.validEmail);
        if (!list.length) return res.status(400).json({ error: 'No subscribers yet' });
        const [lock] = await P([['SET', 'studio:nlsent:' + hash, String(Date.now()), 'NX', 'EX', '2592000']]);
        if (lock !== 'OK') return res.status(409).json({ error: 'This exact email was already sent.' });
        const r = await N.send(list.map(email => {
            const u = N.link('u', email);
            return { to: email, subject: o.subject, html: nlHtml(o, u), headers: { 'List-Unsubscribe': `<${u}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } };
        }));
        await P([['LPUSH', 'nl:log', JSON.stringify({ t: Date.now(), slug: 'custom: ' + o.subject.slice(0, 80), kind: 'custom', sent: r.sent, err: r.error || '' })], ['LTRIM', 'nl:log', '0', '99']]);
        return res.status(r.ok ? 200 : 502).json({ ok: r.ok, sent: r.sent, total: list.length, error: r.error || undefined });
    }
    return res.status(400).json({ error: 'Unknown op' });
}

module.exports = async (req, res) => {
    try { return await handler(req, res); }
    catch (e) { if (!res.headersSent) res.status(e.status && e.status < 600 ? e.status : 500).json({ error: e.message || 'Server error' }); }
};
module.exports._test = { noDash, cleanDraft, mdEmail, nlHtml, cleanNl, TASKS };
