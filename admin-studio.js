/* fardinraafi.com admin: Publishing studio.
   Drafts in Redis (cross-device) with revisions, markdown editor with live post preview, SEO panel,
   Groq writing assistant, scheduling, post metadata editor, unpublish/delete, newsletter composer, share kit.
   Loaded after admin-cms.js. Replaces VIEWS.blog and VIEWS.blognew, adds VIEWS.compose.
   Uses core globals from admin.html: $, esc, fmt, api, head, toast, VIEWS, route, leaveGuard. */
(function () {
'use strict';
const SITE = 'https://fardinraafi.com';
const CATS = ['Marketing', 'AI', 'B2B Sales', 'Personal Branding', 'Career', 'Resources'];

/* ---------- small helpers ---------- */
const S = (q) => api('/api/studio?' + q);
const SP = (b) => api('/api/studio', { method: 'POST', body: JSON.stringify(b) });
const gh = (q) => api('/api/gh?' + q);
const commit = (files, message) => api('/api/gh', { method: 'POST', body: JSON.stringify({ op: 'commit', files, message }) });
const slugify = s => String(s || '').toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
const jsq = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ') + "'";
const longDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const attr = s => esc(s);
const encT = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const DASH = /[\u2013\u2014]/;
const debounce = (fn, ms) => { let t; const f = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; f.flush = (...a) => { clearTimeout(t); return fn(...a); }; f.cancel = () => clearTimeout(t); return f; };
const UIx = {
    confirm: async (msg, o) => (window.UI && typeof UI.confirm === 'function') ? !!(await UI.confirm(msg, o || {})) : confirm(msg),
    prompt: async (msg, def, o) => (window.UI && typeof UI.prompt === 'function') ? UI.prompt(msg, def || '', o || {}) : prompt(msg, def || ''),
    toast: (t, kind) => (window.UI && typeof UI.toast === 'function') ? UI.toast(t, kind) : toast(t)
};
function lenTag(n, lo, hi) { const c = n === 0 ? 'bad' : n >= lo && n <= hi ? 'ok' : (n < lo * 0.8 || n > hi * 1.1) ? 'bad' : 'warn'; return `<span class="st-len ${c}">${n} / ${lo}-${hi}</span><i class="st-meter ${c}"><b style="width:${Math.min(100, n / hi * 100)}%"></b></i>`; }
function modal(title, html, wide) {
    const w = document.createElement('div'); w.className = 'st-modal';
    w.innerHTML = `<div class="st-mbox ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${attr(title)}"><div class="st-mhead"><b>${esc(title)}</b><button class="btn ghost sm" data-x aria-label="Close">✕</button></div><div class="st-mbody">${html}</div></div>`;
    document.body.appendChild(w);
    const close = () => { w.remove(); document.removeEventListener('keydown', onk); };
    const onk = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onk);
    w.addEventListener('click', e => { if (e.target === w || e.target.closest('[data-x]')) close(); });
    w.close = close; return w;
}
async function typed(word, msg) {
    const v = await UIx.prompt(msg + `\n\nType ${word} to confirm.`, '', { placeholder: word });
    return String(v || '').trim() === word;
}
async function fetchText(path) {
    try { const f = await gh('op=file&path=' + encodeURIComponent(path)); return { content: f.content, sha: f.sha, gh: true }; }
    catch (e) {
        if (!/GITHUB_TOKEN|503|setup/i.test(e.message)) throw e;
        const r = await fetch('/' + path, { cache: 'no-store' }); if (!r.ok) throw new Error('Could not load ' + path);
        return { content: await r.text(), gh: false };
    }
}
function parsePosts(html) {
    const s = html.indexOf('const POSTS = ['); if (s < 0) throw new Error('POSTS array not found in blog.html');
    const e = html.indexOf('];', s);
    // eslint-disable-next-line no-new-func
    return { posts: Function('return ' + html.slice(s + 14, e + 1))(), s: s + 14, e: e + 1 };
}
// find one POSTS entry's exact source span (by url) so we can replace/remove it without touching the rest
function entrySpan(html, slug) {
    const i = html.indexOf(`url: '/blog/${slug}'`); if (i < 0) return null;
    const a = html.lastIndexOf('{', i); let depth = 0, q = null;
    for (let k = a; k < html.length; k++) {
        const c = html[k];
        if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
        if (c === "'" || c === '"' || c === '`') { q = c; continue; }
        if (c === '{') depth++; else if (c === '}') { depth--; if (!depth) { let end = k + 1; if (html[end] === ',') end++; let st = a; while (st > 0 && /[ \t]/.test(html[st - 1])) st--; if (html[st - 1] === '\n') st--; return { start: st, end, text: html.slice(a, k + 1) }; } }
    }
    return null;
}
const entryText = p => `\n    { slug: ${jsq(p.slug)}, url: '/blog/${p.url.split('/').pop()}', img: ${jsq(p.img)}, cat: ${jsq(p.cat)}, label: ${jsq(p.label)}, date: '${p.date}', mins: ${+p.mins || 1},\n      title: ${jsq(p.title)},\n      excerpt: ${jsq(p.excerpt)} },`;
function insertEntry(html, p) { // keeps newest first
    const { posts, s } = parsePosts(html);
    const after = posts.filter(x => x.date > p.date);
    if (!after.length) return html.slice(0, s + 1) + entryText(p) + html.slice(s + 1);
    const sp = entrySpan(html, after[after.length - 1].url.split('/').pop());
    return html.slice(0, sp.end) + entryText(p) + html.slice(sp.end);
}
function sitemapBlock(slug, date, img) { return `  <url>\n    <loc>${SITE}/blog/${slug}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.7</priority>\n${img ? `    <image:image><image:loc>${encT(img)}</image:loc></image:image>\n` : ''}  </url>\n`; }
function sitemapAdd(xml, block) { const v = xml.indexOf('  <url><loc>' + SITE + '/visitors'); return v > -1 ? xml.slice(0, v) + block + xml.slice(v) : xml.replace('</urlset>', block + '</urlset>'); }
function sitemapRemove(xml, slug) {
    const re = new RegExp(`[ \\t]*<url>\\s*<loc>${(SITE + '/blog/' + slug).replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}</loc>[\\s\\S]*?</url>\\n?`);
    const m = xml.match(re); return { xml: m ? xml.replace(re, '') : xml, block: m ? m[0] : '' };
}
// images: resize only (never crop), WebP by default
async function bitmapFrom(src) { if (typeof src === 'string') { const r = await fetch(src); src = await r.blob(); } return createImageBitmap(src); }
async function encode(img, maxW, maxSide, type, q) {
    let k = 1; if (maxW) k = Math.min(1, maxW / img.width); if (maxSide) k = Math.min(k, maxSide / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
    const x = c.getContext('2d'); if (type === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
    x.drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, type || 'image/webp', q || 0.86));
    if (!blob) throw new Error('Image conversion failed');
    const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
    return { b64, w: c.width, h: c.height, kb: Math.round(blob.size / 1024), type: blob.type };
}
const dataUrl = (b64, type) => 'data:' + (type || 'image/webp') + ';base64,' + b64;

/* ---------- markdown -> post HTML (matches existing post markup) ---------- */
function safeUrl(u) { u = String(u || '').trim(); return /^(https?:\/\/|\/|#|mailto:|upload:)/i.test(u) ? u.replace(/"/g, '%22') : '#'; }
function md2html(src, o) {
    o = o || {}; const imgs = o.imgs || {};
    const resolve = u => { if (/^upload:/.test(u)) { const im = imgs[u.slice(7)]; return im ? im : { url: '' }; } return { url: u }; };
    const inline = t => {
        const codes = []; t = t.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
        t = encT(t);
        t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, a, u) => { const r = resolve(safeUrl(u)); return `<img src="${attr(r.url)}" alt="${a.replace(/"/g, '&quot;')}"${r.w ? ` width="${r.w}" height="${r.h}"` : ''} class="blog-inner-img" loading="lazy" decoding="async">`; });
        t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, a, u) => { u = safeUrl(u); return `<a href="${u}"${/^https?:/.test(u) && !u.startsWith(SITE) ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`; });
        t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>').replace(/~~([^~]+)~~/g, '<del>$1</del>');
        return t.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + encT(codes[+i]) + '</code>');
    };
    const L = String(src || '').replace(/\r/g, '').split('\n'), out = []; let i = 0;
    const isBlock = k => /^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+[.)]\s|(-{3,}|\*{3,})\s*$|!\[[^\]]*\]\([^)]+\)\s*$)/.test(L[k]) || (/\|/.test(L[k]) && /^\s*\|?\s*:?-{3,}/.test(L[k + 1] || ''));
    while (i < L.length) {
        const l = L[i];
        if (!l.trim()) { i++; continue; }
        if (/^```/.test(l)) { const buf = []; i++; while (i < L.length && !/^```/.test(L[i])) buf.push(L[i++]); i++; out.push(`<pre style="background:rgba(15,23,42,.85);color:#e2e8f0;padding:1rem 1.2rem;border-radius:12px;overflow-x:auto;font-size:.95rem;margin:1.5rem 0"><code>${encT(buf.join('\n'))}</code></pre>`); continue; }
        let m = l.match(/^(#{1,6})\s+(.*)$/);
        if (m) { const n = Math.min(4, Math.max(2, m[1].length)); out.push(`<h${n} id="${slugify(m[2].replace(/[*_`]/g, ''))}">${inline(m[2])}</h${n}>`); i++; continue; }
        if (/^(-{3,}|\*{3,})\s*$/.test(l)) { out.push('<hr style="border:0;border-top:1px solid rgba(124,58,237,.25);margin:2.5rem 0">'); i++; continue; }
        if (/^>/.test(l)) {
            const buf = []; while (i < L.length && /^>/.test(L[i])) buf.push(L[i++].replace(/^>\s?/, ''));
            const c = buf[0].match(/^\[!(NOTE|TIP|WARNING|IMPORTANT|KEY)\]\s*(.*)$/i);
            if (c) { const ttl = c[2] || ({ NOTE: 'Note', TIP: 'Tip', WARNING: 'Heads up', IMPORTANT: 'Important', KEY: 'Key takeaway' })[c[1].toUpperCase()]; const rest = buf.slice(1).join('\n').split(/\n{2,}/).filter(x => x.trim()); out.push(`<div class="stylized-card"><div class="card-title">${inline(ttl)}</div>${rest.map(p => `<p>${inline(p).replace(/\n/g, '<br>')}</p>`).join('')}</div>`); }
            else out.push(`<blockquote class="blog-quote">${inline(buf.join(' ').trim())}</blockquote>`);
            continue;
        }
        if (/\|/.test(l) && /^\s*\|?\s*:?-{3,}/.test(L[i + 1] || '')) {
            const row = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
            const hd = row(l); i += 2; const rows = []; while (i < L.length && /\|/.test(L[i]) && L[i].trim()) rows.push(row(L[i++]));
            const td = 'style="padding:.6rem .8rem;border-bottom:1px solid rgba(148,163,184,.25);text-align:left"';
            out.push(`<div style="overflow-x:auto;margin:1.5rem 0"><table style="width:100%;border-collapse:collapse;font-size:1rem"><thead><tr>${hd.map(c => `<th ${td}>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td ${td}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
            continue;
        }
        if (/^\s*[-*+]\s+/.test(l) || /^\s*\d+[.)]\s+/.test(l)) {
            const ol = /^\s*\d/.test(l), re = ol ? /^\s*\d+[.)]\s+/ : /^\s*[-*+]\s+/, items = [];
            while (i < L.length && re.test(L[i])) items.push(L[i++].replace(re, ''));
            out.push(`<${ol ? 'ol style="margin-bottom:1.5rem;padding-left:1.5rem;color:var(--text-muted);font-size:1.15rem"' : 'ul'}>\n${items.map(x => `      <li>${inline(x)}</li>`).join('\n')}\n    </${ol ? 'ol' : 'ul'}>`); continue;
        }
        if (/^!\[[^\]]*\]\([^)]+\)\s*$/.test(l)) { out.push(inline(l.trim())); i++; continue; }
        const buf = [l]; i++; while (i < L.length && L[i].trim() && !isBlock(i)) buf.push(L[i++]);
        out.push(`<p>${inline(buf.join('\n')).replace(/\n/g, '<br>')}</p>`);
    }
    return out.map(x => '    ' + x).join('\n');
}
function stats(md) {
    const text = String(md || '').replace(/```[\s\S]*?```/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[#>*_`|~-]/g, ' ');
    const words = text.split(/\s+/).filter(w => /[a-z0-9\u0980-\u09FF]/i.test(w));
    const sentences = Math.max(1, (text.match(/[.!?]+(\s|$)/g) || []).length);
    const syl = w => { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); const m = w.match(/[aeiouy]{1,2}/g); return m ? m.length : 1; };
    const n = words.length, sy = words.reduce((a, w) => a + syl(w), 0);
    const flesch = n ? Math.round(206.835 - 1.015 * (n / sentences) - 84.6 * (sy / n)) : 0;
    return { words: n, mins: Math.max(1, Math.round(n / 220)), flesch: Math.max(0, Math.min(100, flesch)), sentences };
}
const fleschLabel = f => f >= 70 ? 'Easy' : f >= 55 ? 'Fairly easy' : f >= 40 ? 'Plain' : f >= 25 ? 'Hard' : 'Very hard';
function headings(md) { const out = []; let fence = false; String(md || '').split('\n').forEach((l, n) => { if (/^```/.test(l)) fence = !fence; const m = !fence && l.match(/^(#{2,4})\s+(.*)$/); if (m) out.push({ lvl: m[1].length, text: m[2].replace(/[*_`]/g, ''), line: n }); }); return out; }

/* ---------- styles ---------- */
const st = document.createElement('style');
st.textContent = `
.st-tabs{display:flex;gap:.3rem;flex-wrap:wrap;margin-bottom:.9rem}.st-tabs button{padding:7px 13px;border-radius:9px;border:1px solid var(--line);background:transparent;color:var(--mut);font-weight:600;font-size:.86rem}
.st-tabs button.on{background:linear-gradient(90deg,rgba(37,99,235,.3),rgba(124,58,237,.25));color:#fff;border-color:transparent}
.st-row{display:grid;grid-template-columns:96px 1fr auto;gap:.9rem;align-items:center;padding:.6rem;border-radius:12px;background:var(--card);border:1px solid var(--line);margin-bottom:.5rem}
.st-row img,.st-row .ph{width:96px;height:60px;object-fit:cover;border-radius:8px;background:#1e293b;display:grid;place-items:center;color:var(--mut);font-size:1.4rem}
.st-row .acts{display:flex;gap:.35rem;flex-wrap:wrap;justify-content:flex-end}
.st-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:99px;font-size:.72rem;font-weight:700;border:1px solid var(--line);background:rgba(255,255,255,.05)}
.st-pill.ok{color:#86efac;border-color:rgba(74,222,128,.4)}.st-pill.wait{color:#fde68a;border-color:rgba(251,191,36,.4)}.st-pill.bad{color:#fca5a5;border-color:rgba(248,113,113,.4)}
.st-ed{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:1rem}
.st-ed.nopanel{grid-template-columns:minmax(0,1fr)}
.st-top{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;margin-bottom:.7rem}
.st-title{flex:1;min-width:240px;font:700 1.35rem 'DM Sans',system-ui;padding:10px 14px}
.st-tool{display:flex;gap:2px;flex-wrap:wrap;padding:5px;border:1px solid var(--line);border-radius:12px 12px 0 0;background:#0b1226;border-bottom:0}
.st-tool button{background:transparent;border:0;color:var(--txt);padding:6px 9px;border-radius:8px;font:600 .84rem system-ui;min-width:32px}
.st-tool button:hover,.st-tool button.on{background:rgba(124,58,237,.25)}.st-tool .sep{width:1px;background:var(--line);margin:4px 4px}
.st-split{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid var(--line);border-radius:0 0 12px 12px;overflow:hidden;height:calc(100vh - 290px);min-height:420px}
.st-split.nopv{grid-template-columns:1fr}.st-split.nopv .st-pv{display:none}
.st-md{border:0;border-radius:0;height:100%;resize:none;font:14.5px/1.75 ui-monospace,SFMono-Regular,Menlo,monospace;padding:18px 20px;background:#020617;tab-size:2}
.st-md.drag{outline:2px dashed #4ade80;outline-offset:-6px}
.st-pv{border:0;border-left:1px solid var(--line);width:100%;height:100%;background:#0b1020}
.st-foot{display:flex;gap:1rem;flex-wrap:wrap;align-items:center;font-size:.8rem;color:var(--mut);padding:.5rem .2rem}
.st-foot b{color:var(--txt)}
.st-panel{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:.8rem;height:calc(100vh - 190px);overflow:auto;position:sticky;top:1rem}
.st-panel label{display:grid;gap:.25rem;font-size:.8rem;color:var(--mut);margin-bottom:.7rem}
.st-panel input,.st-panel textarea,.st-panel select{font-size:.88rem;padding:8px 10px}
.st-len{font-size:.72rem;font-weight:700;float:right}.st-len.ok{color:#86efac}.st-len.warn{color:#fde68a}.st-len.bad{color:#fca5a5}
.st-meter{display:block;height:4px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:3px;overflow:hidden;clear:both}.st-meter b{display:block;height:100%;background:#4ade80}.st-meter.warn b{background:#fbbf24}.st-meter.bad b{background:#f87171}
.st-chk{list-style:none;padding:0;margin:.3rem 0 .8rem;font-size:.82rem}.st-chk li{padding:3px 0}.st-chk li::before{content:'○ ';color:#f87171}.st-chk li.y::before{content:'✓ ';color:#4ade80}
.st-serp{background:#fff;border-radius:12px;padding:12px 14px;font-family:arial,sans-serif;margin-bottom:.8rem}
.st-serp .u{color:#202124;font-size:12px}.st-serp .t{color:#1a0dab;font-size:18px;line-height:1.3;margin:3px 0}.st-serp .d{color:#4d5156;font-size:13px;line-height:1.5}
.st-card{border-radius:12px;overflow:hidden;border:1px solid #334155;background:#f0f2f5;color:#050505;font-family:system-ui;margin-bottom:.8rem}
.st-card img,.st-card .noimg{width:100%;aspect-ratio:1.91/1;object-fit:cover;display:block;background:#cbd5e1}
.st-card div{padding:8px 12px}.st-card small{color:#65676b;font-size:11px;text-transform:uppercase}.st-card b{display:block;font-size:14px;line-height:1.3}.st-card span{color:#65676b;font-size:12px}
.st-card.x{background:#000;color:#e7e9ea;border-color:#2f3336;border-radius:16px}.st-card.x span,.st-card.x small{color:#71767b}
.st-ai{display:grid;grid-template-columns:1fr 1fr;gap:.35rem;margin-bottom:.7rem}.st-ai button{font-size:.78rem;padding:7px 8px;text-align:left}
.st-res{border:1px solid rgba(167,139,250,.35);background:rgba(124,58,237,.08);border-radius:12px;padding:.6rem .7rem;margin-bottom:.55rem;font-size:.86rem;white-space:pre-wrap;word-break:break-word}
.st-res .ra{display:flex;gap:.3rem;flex-wrap:wrap;margin-top:.45rem;white-space:normal}.st-res small{color:#a78bfa;font-weight:700;display:block;margin-bottom:.2rem;white-space:normal}
.st-ol a{display:block;padding:4px 6px;border-radius:7px;color:var(--txt);text-decoration:none;font-size:.85rem;cursor:pointer}.st-ol a:hover{background:rgba(124,58,237,.2)}.st-ol a.l3{padding-left:20px;color:var(--mut)}.st-ol a.l4{padding-left:34px;color:var(--mut)}
.st-slash{position:fixed;z-index:300;background:#0f172a;border:1px solid rgba(167,139,250,.45);border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.6);padding:4px;min-width:220px;max-height:300px;overflow:auto}
.st-slash div{padding:7px 10px;border-radius:8px;cursor:pointer;font-size:.86rem;display:flex;justify-content:space-between;gap:1rem}.st-slash div small{color:var(--mut)}.st-slash div.on{background:rgba(124,58,237,.3)}
.st-modal{position:fixed;inset:0;z-index:250;background:rgba(2,6,23,.72);backdrop-filter:blur(4px);display:flex;align-items:flex-start;justify-content:center;padding:6vh 1rem;overflow:auto}
.st-mbox{width:min(560px,100%);background:#0f172a;border:1px solid rgba(167,139,250,.35);border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.6)}.st-mbox.wide{width:min(900px,100%)}
.st-mhead{display:flex;justify-content:space-between;align-items:center;padding:.9rem 1.1rem;border-bottom:1px solid var(--line)}.st-mbody{padding:1rem 1.1rem}
.st-mbody label{display:grid;gap:.3rem;font-size:.84rem;color:var(--mut);margin-bottom:.75rem}
.st-due{position:fixed;right:18px;bottom:18px;z-index:120;width:min(380px,92vw);background:#0f172a;border:1px solid rgba(251,191,36,.5);border-radius:16px;padding:1rem;box-shadow:0 20px 60px rgba(0,0,0,.55)}
.st-due .it{display:flex;justify-content:space-between;gap:.6rem;align-items:center;padding:.45rem 0;border-top:1px solid var(--line);font-size:.88rem}
.st-kit textarea{min-height:110px;font-size:.88rem}.st-kit .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem}@media(max-width:1000px){.st-kit .grid{grid-template-columns:1fr}}
.st-nl{display:grid;grid-template-columns:1fr 1fr;gap:1rem}@media(max-width:1000px){.st-nl{grid-template-columns:1fr}}
.st-nl iframe{width:100%;height:640px;border:1px solid var(--line);border-radius:12px;background:#0b1020}
body.st-focus .side,body.st-focus .st-panel,body.st-focus .st-pv,body.st-focus .st-tool,body.st-focus .head{display:none!important}
body.st-focus .st-ed{grid-template-columns:1fr}body.st-focus .st-split{grid-template-columns:1fr;max-width:820px;margin:0 auto;border-radius:12px;height:calc(100vh - 170px)}
body.st-focus .shell{grid-template-columns:1fr!important}body.st-focus .st-md{font-size:16px;line-height:1.9;padding:30px 40px}
.st-wrap:fullscreen{background:var(--bg);padding:1rem;overflow:auto}.st-wrap:fullscreen .st-split{height:calc(100vh - 190px)}.st-wrap:fullscreen .st-panel{height:calc(100vh - 120px)}
@media(max-width:1100px){.st-ed{grid-template-columns:1fr}.st-panel{height:auto;position:static}.st-split{grid-template-columns:1fr;height:auto}.st-md{min-height:420px}.st-pv{height:520px;border-left:0;border-top:1px solid var(--line)}}
`;
document.head.appendChild(st);

/* ---------- sidebar: Publishing section ---------- */
(function sidebar() {
    const side = $('side'); if (!side) return;
    let blogTab = side.querySelector('a.tab[href="#blog"]');
    const community = [...side.querySelectorAll('.sec')].find(s => /community/i.test(s.textContent));
    const html = `<div class="sec">Publishing</div><a class="tab" href="#blognew">✏️ Write</a><a class="tab" href="#compose">📧 Email composer</a>`;
    if (community) community.insertAdjacentHTML('beforebegin', html);
    else side.querySelector('a.tab[href="#fifi"]')?.insertAdjacentHTML('beforebegin', html);
    const write = side.querySelector('a.tab[href="#blognew"]');
    if (!blogTab) { blogTab = document.createElement('a'); blogTab.className = 'tab'; blogTab.href = '#blog'; }
    blogTab.innerHTML = '✍️ Posts &amp; drafts';
    write.parentNode.insertBefore(blogTab, write); // moved, not duplicated
})();

/* ---------- shared data ---------- */
let LIST = null; // { posts, html, sha }
async function listing(force) { if (!LIST || force) { const f = await fetchText('blog.html'); LIST = { ...parsePosts(f.content), html: f.content, sha: f.sha }; } return LIST; }
let TPL = null;
async function template(force) {
    if (TPL && !force) return TPL;
    const { posts } = await listing(force);
    const sorted = posts.slice().sort((a, b) => b.date.localeCompare(a.date));
    for (const p of sorted.slice(0, 6)) {
        const path = p.url.slice(1) + '.html';
        let f; try { f = await fetchText(path); } catch (e) { continue; }
        const c = f.content;
        if (/byline-duo/.test(c) || !/<!-- ===== SEO ===== -->[\s\S]*<!-- ===== \/SEO ===== -->/.test(c) || !/<article class="glass-card no-hover">[\s\S]*<\/article>/.test(c)) continue;
        const styles = (c.slice(0, c.indexOf('</head>')).match(/<link rel="stylesheet"[^>]*>|<style[\s\S]*?<\/style>/g) || []).join('\n');
        let ld = null; try { ld = JSON.parse((c.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1]); } catch (e) {}
        return (TPL = { path, slug: p.url.split('/').pop(), html: c, styles, ld });
    }
    throw new Error('No post template found (needs a recent single-author post with the SEO block).');
}

/* ---------- post HTML generation ---------- */
function ldGraph(tpl, o) {
    const graph = (tpl.ld && tpl.ld['@graph']) || [];
    const website = graph.find(n => n['@type'] === 'WebSite') || { '@id': SITE + '/#website', '@type': 'WebSite', url: SITE + '/', name: 'Fardin Rahman Khan Raafi' };
    const person = graph.find(n => n['@type'] === 'Person' && /fardinraafi\.com\/#person/.test(n['@id'] || '')) || { '@id': SITE + '/#person', '@type': 'Person', name: 'Fardin Rahman Khan Raafi', url: SITE + '/' };
    const url = SITE + '/blog/' + o.slug;
    const art = { '@type': 'BlogPosting', '@id': url + '#article', headline: o.title.slice(0, 110), description: o.desc, image: [o.ogImage], datePublished: o.date, dateModified: o.modified || o.date, author: { '@id': person['@id'] }, publisher: { '@id': person['@id'] }, mainEntityOfPage: { '@id': url + '#webpage' }, articleSection: o.cat, inLanguage: 'en', timeRequired: 'PT' + o.mins + 'M', wordCount: o.words };
    if (o.keywords) art.keywords = o.keywords;
    return { '@context': 'https://schema.org', '@graph': [website, person,
        { '@type': 'WebPage', '@id': url + '#webpage', url, name: o.title, description: o.desc, isPartOf: { '@id': website['@id'] }, about: { '@id': person['@id'] }, inLanguage: 'en', breadcrumb: { '@id': url + '#breadcrumb' }, primaryImageOfPage: { '@type': 'ImageObject', url: o.ogImage } },
        { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' }, { '@type': 'ListItem', position: 3, name: o.title, item: url }] },
        art] };
}
function seoBlock(tpl, o) {
    const a = s => encT(s).replace(/"/g, '&quot;');
    const url = SITE + '/blog/' + o.slug, author = ((tpl.html.match(/<meta name="author" content="([^"]*)"/) || [])[1]) || 'Fardin Rahman Khan Raafi';
    const tw = (tpl.html.match(/<meta name="twitter:site" content="([^"]*)"/) || [])[1];
    const ts = o.date + 'T09:00:00+06:00', mts = (o.modified || o.date) + 'T09:00:00+06:00';
    return `<!-- ===== SEO ===== -->
    <title>${encT(o.seoTitle)}</title>
    <meta name="description" content="${a(o.desc)}">
    <meta name="author" content="${author}">${o.keywords ? `\n    <meta name="keywords" content="${a(o.keywords)}">` : ''}
    <meta name="robots" content="${o.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${url}">
    <link rel="alternate" hreflang="x-default" href="${url}">
    <meta name="theme-color" content="#0F172A">
    <link rel="icon" type="image/png" href="/misc_img/site_favicon.png">
    <link rel="apple-touch-icon" href="/misc_img/site_favicon.png">
    <!-- Social previews -->
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Fardin Rahman Khan Raafi">
    <meta property="og:locale" content="en_US">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${a(o.title)}">
    <meta property="og:description" content="${a(o.desc)}">
    <meta property="og:image" content="${a(o.ogImage)}">
    <meta property="og:image:width" content="${o.ogW}">
    <meta property="og:image:height" content="${o.ogH}">
    <meta property="og:image:alt" content="${a(o.alt)}">
    <meta property="article:published_time" content="${ts}">
    <meta property="article:modified_time" content="${mts}">
    <meta property="article:author" content="${SITE}/">
    <meta property="article:section" content="${a(o.cat)}">
    <meta name="twitter:card" content="summary_large_image">${tw ? `\n    <meta name="twitter:site" content="${tw}">\n    <meta name="twitter:creator" content="${tw}">` : ''}
    <meta name="twitter:title" content="${a(o.title)}">
    <meta name="twitter:description" content="${a(o.desc)}">
    <meta name="twitter:image" content="${a(o.ogImage)}">
    <meta name="twitter:image:alt" content="${a(o.alt)}">
    <!-- Structured data -->
    <script type="application/ld+json">
${JSON.stringify(ldGraph(tpl, o), null, 1).replace(/</g, '\\u003c')}
    </script>
    <!-- ===== /SEO ===== -->`;
}
function relCards(posts, exclude) {
    return posts.filter(p => p.url !== '/blog/' + exclude).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
        .map(p => `<a class="rel-card" href="${attr(p.url)}"><img src="${attr(p.img)}" alt="" loading="lazy" decoding="async"><span><small>${esc(p.label || p.cat)}</small>${esc(p.title)}</span></a>`).join('');
}
function buildPost(tpl, posts, o) {
    // o: slug,title,seoTitle,desc,excerpt,cat,date,mins,words,bodyHtml,hero{src,srcset,w,h},alt,ogImage,ogW,ogH,keywords
    let page = tpl.html;
    page = page.replace(/<!-- ===== SEO ===== -->[\s\S]*?<!-- ===== \/SEO ===== -->/, () => seoBlock(tpl, o));
    const hi = page.indexOf('</head>');
    let headRest = page.slice(0, hi), bodyPart = page.slice(hi);
    headRest = headRest.split('/blog/' + tpl.slug + '.md').join('/blog/' + o.slug + '.md');
    const am = bodyPart.match(/<article class="glass-card no-hover">[\s\S]*<\/article>/);
    const authorBox = ((am[0].match(/<div class="ai-author">[\s\S]*?<\/div><\/div><\/div>/) || [])[0] || '').split('/blog/' + tpl.slug + '.md').join('/blog/' + o.slug + '.md');
    const rel = relCards(posts, o.slug);
    const relMore = (am[0].match(/<p class="rel-more">[\s\S]*?<\/p>/) || [])[0] || '<p class="rel-more"><a href="/blog">← All articles</a></p>';
    const article = `<article class="glass-card no-hover">
    <img src="${attr(o.hero.src)}"${o.hero.srcset ? ` srcset="${attr(o.hero.srcset)}" sizes="(max-width: 700px) 92vw, 640px"` : ''} alt="${attr(o.alt)}" class="article-hero-img" width="${o.hero.w}" height="${o.hero.h}" fetchpriority="high" decoding="async">

    <h1 class="blog-main-title">${encT(o.title)}</h1>
    <div class="meta-info">By <a href="/" rel="author">Fardin Rahman Khan Raafi</a> · <time datetime="${o.date}">${longDate(o.date)}</time> · ${o.mins} min read · ${encT(o.cat)}</div>
    <div class="ai-tldr"><b>TL;DR</b> ${encT(o.excerpt)}</div>

${o.bodyHtml}
    ${authorBox}
    ${rel ? `<section class="keep-reading" aria-label="More articles">
      <h2>Keep reading</h2>
      <div class="rel-grid">${rel}</div>
      ${relMore}
    </section>` : ''}
    <div data-newsletter="small"></div>
  </article>`;
    bodyPart = bodyPart.replace(/<article class="glass-card no-hover">[\s\S]*<\/article>/, () => article)
        .replace(/(<span aria-current="page">)[^<]*(<\/span>)/, (m, a, b) => a + encT(o.title) + b);
    return headRest + bodyPart;
}
function mdFile(o) {
    return `# ${o.title}\n\nBy [Fardin Rahman Khan Raafi](${SITE}/) · Published ${o.date}\nOriginal: ${SITE}/blog/${o.slug}\n\n**TL;DR:** ${o.excerpt}\n\n![${o.alt}](${SITE}${o.hero.src})\n\n${o.md}\n`;
}
const seoTitleOf = (t, custom) => custom ? custom : (t.length + 15 <= 60 ? t + ' | Fardin Raafi' : t);

/* ---------- publish a draft (one atomic commit) ---------- */
async function publishDraft(d, imgCache, onStep) {
    const step = t => onStep && onStep(t);
    const t = (d.title || '').trim(), slug = slugify(d.slug || t), ex = (d.excerpt || '').trim(), md = (d.body || '').trim();
    const desc = (d.meta || ex).trim(), cat = d.cat || CATS[0], label = (d.label || '').trim() || cat, date = d.date || new Date().toLocaleDateString('en-CA');
    if (!t || !slug || !ex || md.length < 200) throw new Error('Add a title, an excerpt and at least a few paragraphs first.');
    if (!d.cover || !imgCache[d.cover]) throw new Error('Add a cover image first (Details tab).');
    step('Checking slug…');
    const tr = await gh('op=tree');
    if (tr.files.some(f => f.path === 'blog/' + slug + '.html')) throw new Error('A post with the slug "' + slug + '" already exists. Change the slug.');
    step('Loading template and listing…');
    const L = await listing(true); const tpl = await template(true);
    let unpubKeys = []; try { unpubKeys = (await S('op=unpub')).items.map(x => x.key); } catch (e) {}
    const n = Math.max(0, ...L.posts.concat(unpubKeys.map(k => ({ slug: k }))).map(p => +(String(p.slug).match(/^blog-(\d+)$/) || [])[1] || 0)) + 1;
    const key = 'blog-' + n;
    step('Optimising images…');
    const cov = await bitmapFrom(imgCache[d.cover].url);
    const full = await encode(cov, 0, 2000, 'image/webp', 0.86), o1200 = await encode(cov, 1200, 0, 'image/webp', 0.84), o600 = await encode(cov, 600, 0, 'image/webp', 0.82);
    let og = await encode(cov, 1200, 0, 'image/jpeg', 0.86), ogPath = 'blogs/' + key + '.jpg', ogUrl = SITE + '/' + ogPath;
    const files = [
        { path: 'blogs/' + key + '.webp', b64: full.b64 }, { path: 'blogs/opt/' + key + '-1200.webp', b64: o1200.b64 }, { path: 'blogs/opt/' + key + '-600.webp', b64: o600.b64 }
    ];
    if (d.ogImage && /^upload:/.test(d.ogImage) && d.ogImage.slice(7) !== d.cover && imgCache[d.ogImage.slice(7)]) {
        og = await encode(await bitmapFrom(imgCache[d.ogImage.slice(7)].url), 1200, 0, 'image/jpeg', 0.86); ogPath = 'blogs/' + key + '-og.jpg'; ogUrl = SITE + '/' + ogPath;
    } else if (d.ogImage && d.ogImage.startsWith('/')) {
        ogPath = null; ogUrl = SITE + d.ogImage;
        const dim = await new Promise(r => { const im = new Image(); im.onload = () => r([im.naturalWidth, im.naturalHeight]); im.onerror = () => r([1200, 630]); im.src = d.ogImage; });
        og = { w: dim[0], h: dim[1] };
    }
    if (ogPath) files.push({ path: ogPath, b64: og.b64 });
    // inline images: upload:name -> /blogs/<key>-<name>.webp
    const used = [...new Set((md.match(/upload:([a-z0-9-]+)/g) || []).map(x => x.slice(7)))];
    const urlMap = {};
    for (const nm of used) {
        const c = imgCache[nm]; if (!c) throw new Error('Image "' + nm + '" is missing. Re-add it.');
        const p = 'blogs/' + key + '-' + nm + '.webp'; files.push({ path: p, b64: c.b64 || (await encode(await bitmapFrom(c.url), 0, 2000, 'image/webp', 0.86)).b64 });
        urlMap[nm] = { url: '/' + p, w: c.w, h: c.h };
    }
    const mdPublic = md.replace(/upload:([a-z0-9-]+)/g, (m, nm) => urlMap[nm] ? urlMap[nm].url : m);
    const s0 = stats(md);
    const o = { slug, title: t, seoTitle: seoTitleOf(t, (d.seoTitle || '').trim()), desc, excerpt: ex, cat, label, date, mins: s0.mins, words: s0.words,
        bodyHtml: md2html(mdPublic), alt: (d.coverAlt || t).trim(), keywords: (d.tags || '').trim(),
        hero: { src: '/blogs/opt/' + key + '-1200.webp', srcset: `/blogs/opt/${key}-600.webp 600w, /blogs/opt/${key}-1200.webp 1200w`, w: full.w, h: full.h },
        ogImage: ogUrl, ogW: og.w, ogH: og.h, md: mdPublic };
    step('Building post…');
    const page = buildPost(tpl, L.posts, o);
    const entry = { slug: key, url: '/blog/' + slug, img: '/blogs/opt/' + key + '-600.webp', cat, label, date, mins: s0.mins, title: t, excerpt: ex };
    const newListing = insertEntry(L.html, entry);
    parsePosts(newListing); // throws if we broke the array
    const sm = sitemapAdd((await fetchText('sitemap.xml')).content, sitemapBlock(slug, date, SITE + '/blogs/' + key + '.webp'));
    files.push({ path: 'blog/' + slug + '.html', content: page }, { path: 'blog/' + slug + '.md', content: mdFile(o) }, { path: 'blog.html', content: newListing }, { path: 'sitemap.xml', content: sm });
    step('Committing ' + files.length + ' files…');
    const r = await commit(files, 'New blog post: ' + t);
    LIST = null;
    try { await SP({ op: 'published', id: d.id, slug, sha: r.sha }); } catch (e) {}
    return { slug, sha: r.sha, title: t, excerpt: ex, desc, ogBlob: og.b64 ? dataUrl(og.b64, 'image/jpeg') : null, ogUrl, files: files.map(f => f.path), page };
}

/* ---------- deploy watcher (same idea as admin-cms) ---------- */
async function watchDeploy(sha, el) {
    if (!el || !sha) return; el.innerHTML = '<span class="st-pill wait">⏳ Deploying…</span>';
    for (let i = 0; i < 40; i++) {
        await new Promise(r => setTimeout(r, 6000)); if (!document.body.contains(el)) return;
        try { const d = await gh('op=deploy&sha=' + sha); if (d.state === 'success') { el.innerHTML = '<span class="st-pill ok">✓ Live</span>'; return; } if (d.state === 'failure' || d.state === 'error') { el.innerHTML = '<span class="st-pill bad">✕ Deploy failed</span>'; return; } } catch (e) {}
    }
    el.innerHTML = '<span class="st-pill">Check Vercel for status</span>';
}

/* ---------- share kit ---------- */
function shareKit(m, p, opts) {
    opts = opts || {};
    const url = SITE + '/blog/' + p.slug, u = src => url + '?utm_source=' + src + '&utm_medium=social';
    const box = document.createElement('div'); box.className = 'card st-kit';
    box.innerHTML = `<div class="head" style="margin:0 0 .6rem"><b>📣 Share kit</b><div style="display:flex;gap:.4rem;flex-wrap:wrap"><button class="btn sm" data-gen>✨ Write captions with AI</button>${p.ogBlob ? `<a class="btn ghost sm" download="${attr(p.slug)}-og.jpg" href="${p.ogBlob}">⬇ OG image</a>` : p.ogUrl ? `<a class="btn ghost sm" target="_blank" rel="noopener" download href="${attr(p.ogUrl)}">⬇ OG image</a>` : ''}</div></div>
    <div class="grid">${[['linkedin', 'LinkedIn'], ['facebook', 'Facebook'], ['x', 'X']].map(([k, n]) => `<label style="display:grid;gap:.3rem;font-size:.84rem;color:var(--mut)">${n} <textarea data-c="${k}">${esc(p.title + '\n\n' + (p.excerpt || '') + '\n\n' + u(k === 'x' ? 'twitter' : k))}</textarea><span style="display:flex;gap:.3rem"><button class="btn ghost sm" data-copy="${k}">Copy</button><a class="btn ghost sm" target="_blank" rel="noopener" href="${k === 'linkedin' ? 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(u('linkedin')) : k === 'facebook' ? 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u('facebook')) : 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(u('twitter'))}">Open ↗</a></span></label>`).join('')}</div>
    <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.8rem;align-items:center"><input readonly value="${attr(url)}" style="flex:1;min-width:240px"><button class="btn ghost sm" data-copyurl>Copy link</button><button class="btn ghost sm" data-copywa>Copy WhatsApp link</button></div>`;
    m.appendChild(box);
    const cp = t => navigator.clipboard.writeText(t).then(() => UIx.toast('Copied'), () => UIx.toast('Copy failed'));
    box.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => cp(box.querySelector(`[data-c="${b.dataset.copy}"]`).value));
    box.querySelector('[data-copyurl]').onclick = () => cp(url);
    box.querySelector('[data-copywa]').onclick = () => cp(p.title + ' ' + u('whatsapp'));
    box.querySelector('[data-gen]').onclick = async (e) => {
        const b = e.target; b.disabled = true; b.textContent = 'Writing…';
        try {
            const r = await SP({ op: 'ai', task: 'social', title: p.title, text: (p.excerpt || '') + '\n\n' + (opts.body || p.desc || '').slice(0, 9000) });
            for (const k of ['linkedin', 'facebook', 'x']) if (r.result[k]) box.querySelector(`[data-c="${k}"]`).value = r.result[k] + '\n\n' + u(k === 'x' ? 'twitter' : k);
            UIx.toast('Captions ready');
        } catch (er) { UIx.toast(er.message); }
        b.disabled = false; b.textContent = '✨ Write captions with AI';
    };
    return box;
}

/* ---------- metadata editor for published posts ---------- */
async function editMeta(p) {
    const path = p.url.slice(1) + '.html', slug = p.url.split('/').pop();
    const w = modal('Edit post details', `<p class="mut" style="margin-top:0">${esc(p.url)}</p>
    <label>Title<input id="mT" value="${attr(p.title)}"></label>
    <label>Excerpt (listing card + meta description) <span id="mEl"></span><textarea id="mE" rows="3">${esc(p.excerpt)}</textarea></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem"><label>Category<select id="mC">${[...new Set(CATS.concat(p.cat))].map(c => `<option ${c === p.cat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label>Label<input id="mL" value="${attr(p.label)}"></label></div>
    <label>Date<input id="mD" type="date" value="${attr(p.date)}"></label>
    <label>Cover image (optional, replaces the current one; resized, never cropped)<input id="mI" type="file" accept="image/*"><span class="mut" id="mIs"><img src="${attr(p.img)}" alt="" style="height:54px;border-radius:6px;margin-top:4px"></span></label>
    <label style="display:flex;gap:.5rem;align-items:center"><input type="checkbox" id="mDesc" checked style="width:auto"> Also use the excerpt as the meta and share description</label>
    <div style="display:flex;gap:.5rem;justify-content:flex-end"><span id="mSt" class="mut" style="margin-right:auto;align-self:center"></span><button class="btn ghost" data-x>Cancel</button><button class="btn" id="mSave">Save &amp; publish</button></div>`);
    const q = id => w.querySelector('#' + id); let cover = null;
    const upd = () => { q('mEl').innerHTML = lenTag(q('mE').value.length, 120, 160); }; upd(); q('mE').oninput = upd;
    q('mI').onchange = async () => { const f = q('mI').files[0]; if (!f) return; q('mIs').textContent = 'Converting…'; cover = await bitmapFrom(f); q('mIs').textContent = `✓ ${cover.width}×${cover.height}, will be saved as WebP`; };
    q('mSave').onclick = async () => {
        const t = q('mT').value.trim(), ex = q('mE').value.trim(), cat = q('mC').value, label = q('mL').value.trim() || cat, date = q('mD').value;
        if (!t || !ex || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return UIx.toast('Title, excerpt and date are required');
        if (DASH.test(t + ex) && !(await UIx.confirm('This contains an em or en dash. Save anyway?'))) return;
        const b = q('mSave'); b.disabled = true; q('mSt').textContent = 'Working…';
        try {
            const [pf, L, smf] = await Promise.all([fetchText(path), listing(true), fetchText('sitemap.xml')]);
            let h = pf.content; const a = s => encT(s).replace(/"/g, '&quot;');
            const files = []; let img = p.img, ogJpg = null;
            if (cover) {
                const key = /^blog-\d+$/.test(p.slug) ? p.slug : slugify(slug).slice(0, 40); const v = Date.now().toString(36);
                const full = await encode(cover, 0, 2000, 'image/webp'), o12 = await encode(cover, 1200, 0, 'image/webp', 0.84), o6 = await encode(cover, 600, 0, 'image/webp', 0.82), og = await encode(cover, 1200, 0, 'image/jpeg', 0.86);
                const base = `${key}-${v}`;
                files.push({ path: `blogs/${base}.webp`, b64: full.b64 }, { path: `blogs/opt/${base}-1200.webp`, b64: o12.b64 }, { path: `blogs/opt/${base}-600.webp`, b64: o6.b64 }, { path: `blogs/${base}.jpg`, b64: og.b64 });
                img = `/blogs/opt/${base}-600.webp`; ogJpg = `${SITE}/blogs/${base}.jpg`;
                h = h.replace(/<img([^>]*?)class="article-hero-img"([^>]*)>/, `<img src="/blogs/opt/${base}-1200.webp" srcset="/blogs/opt/${base}-600.webp 600w, /blogs/opt/${base}-1200.webp 1200w" sizes="(max-width: 700px) 92vw, 640px" alt="${a(t)}" class="article-hero-img" width="${full.w}" height="${full.h}" fetchpriority="high" decoding="async">`);
                h = h.replace(/(<meta (?:property|name)="(?:og|twitter):image" content=")[^"]*(")/g, `$1${SITE}/blogs/${base}.jpg$2`)
                    .replace(/(<meta property="og:image:width" content=")\d+(")/, `$1${og.w}$2`).replace(/(<meta property="og:image:height" content=")\d+(")/, `$1${og.h}$2`);
            }
            const useDesc = q('mDesc').checked;
            h = h.replace(/<title>[^<]*<\/title>/, `<title>${encT(seoTitleOf(t))}</title>`)
                .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")/g, `$1${a(t)}$2`)
                .replace(/(<meta property="og:image:alt" content=")[^"]*(")/, `$1${a(t)}$2`)
                .replace(/(<h1 class="blog-main-title">)[\s\S]*?(<\/h1>)/, `$1${encT(t)}$2`)
                .replace(/(<span aria-current="page">)[^<]*(<\/span>)/, `$1${encT(t)}$2`)
                .replace(/(<time datetime=")[^"]*(">)[^<]*(<\/time>)/, `$1${date}$2${longDate(date)}$3`)
                .replace(/(<meta property="article:published_time" content=")\d{4}-\d{2}-\d{2}/, `$1${date}`)
                .replace(/(<meta property="article:modified_time" content=")\d{4}-\d{2}-\d{2}/, `$1${new Date().toLocaleDateString('en-CA')}`);
            h = h.replace(/(<div class="meta-info">[\s\S]*?min read · )([^<]*)(<\/div>)/, (m, x, old, z) => x + encT(cat) + z);
            if (useDesc) h = h.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g, `$1${a(ex)}$2`);
            // JSON-LD
            h = h.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (m, x, json, z) => {
                let j; try { j = JSON.parse(json); } catch (e) { return m; }
                const g = j['@graph'] || [j];
                for (const n of g) {
                    if (n['@type'] === 'BlogPosting' || n['@type'] === 'Article') { n.headline = t.slice(0, 110); if (useDesc) n.description = ex; n.datePublished = date; n.dateModified = new Date().toLocaleDateString('en-CA'); n.articleSection = cat; if (ogJpg) n.image = [ogJpg]; }
                    if (n['@type'] === 'WebPage') { n.name = t; if (useDesc) n.description = ex; if (ogJpg && n.primaryImageOfPage) n.primaryImageOfPage.url = ogJpg; }
                    if (n['@type'] === 'BreadcrumbList' && n.itemListElement) { const last = n.itemListElement[n.itemListElement.length - 1]; if (last) last.name = t; }
                }
                return x + '\n' + JSON.stringify(j, null, 1).replace(/</g, '\\u003c') + '\n    ' + z;
            });
            files.push({ path, content: h });
            // listing entry
            const sp = entrySpan(L.html, slug); if (!sp) throw new Error('Post not found in blog.html');
            let lh = L.html.slice(0, sp.start) + L.html.slice(sp.end);
            lh = insertEntry(lh, { slug: p.slug, url: p.url, img, cat, label, date, mins: p.mins, title: t, excerpt: ex });
            parsePosts(lh); files.push({ path: 'blog.html', content: lh });
            // sitemap lastmod + markdown copy
            const smx = smf.content.replace(new RegExp(`(<loc>${(SITE + '/blog/' + slug).replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}</loc>\\s*<lastmod>)[^<]*`), `$1${new Date().toLocaleDateString('en-CA')}`);
            if (smx !== smf.content) files.push({ path: 'sitemap.xml', content: smx });
            try {
                const mdf = await fetchText(p.url.slice(1) + '.md');
                const mdn = mdf.content.replace(/^# .*$/m, '# ' + t).replace(/Published \d{4}-\d{2}-\d{2}/, 'Published ' + date);
                if (mdn !== mdf.content) files.push({ path: p.url.slice(1) + '.md', content: mdn });
            } catch (e) {}
            const r = await commit(files, 'Edit post details: ' + t);
            LIST = null; w.close(); UIx.toast('Saved. Deploying…'); route();
            return r;
        } catch (e) { q('mSt').textContent = ''; b.disabled = false; UIx.toast(e.message); }
    };
}
async function unpublish(p) {
    const slug = p.url.split('/').pop();
    if (!(await UIx.confirm(`Unpublish "${p.title}"?\n\nIt is removed from the blog page and sitemap and marked noindex. The page file stays, so the link still works and you can republish later.`))) return;
    const [L, smf, pf] = await Promise.all([listing(true), fetchText('sitemap.xml'), fetchText(p.url.slice(1) + '.html')]);
    const sp = entrySpan(L.html, slug); if (!sp) throw new Error('Not in blog.html');
    const lh = L.html.slice(0, sp.start) + L.html.slice(sp.end); parsePosts(lh);
    const sm = sitemapRemove(smf.content, slug);
    const ph = pf.content.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">');
    await SP({ op: 'unpub-set', slug, entry: { ...p, key: p.slug, sitemap: sm.block } });
    const r = await commit([{ path: 'blog.html', content: lh }, { path: 'sitemap.xml', content: sm.xml }, { path: p.url.slice(1) + '.html', content: ph }], 'Unpublish post: ' + p.title);
    LIST = null; UIx.toast('Unpublished'); return r;
}
async function republish(u) {
    const [L, smf, pf] = await Promise.all([listing(true), fetchText('sitemap.xml'), fetchText('blog/' + u.slug + '.html')]);
    if (L.posts.some(p => p.url === '/blog/' + u.slug)) throw new Error('Already listed');
    const lh = insertEntry(L.html, { slug: u.key || u.slug, url: '/blog/' + u.slug, img: u.img, cat: u.cat, label: u.label, date: u.date, mins: u.mins, title: u.title, excerpt: u.excerpt }); parsePosts(lh);
    const sm = smf.content.includes('/blog/' + u.slug + '</loc>') ? smf.content : sitemapAdd(smf.content, u.sitemap || sitemapBlock(u.slug, u.date));
    const ph = pf.content.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="index, follow, max-image-preview:large">');
    const r = await commit([{ path: 'blog.html', content: lh }, { path: 'sitemap.xml', content: sm }, { path: 'blog/' + u.slug + '.html', content: ph }], 'Republish post: ' + u.title);
    await SP({ op: 'unpub-del', slug: u.slug }); LIST = null; return r;
}
async function deletePost(slug, title, listed) {
    if (!(await typed(slug, `Delete "${title}" for good?\n\nThis removes blog/${slug}.html and .md from the site${listed ? ', the blog page and the sitemap' : ''}. Git history keeps a copy.`))) return UIx.toast('Not deleted');
    const files = [{ path: 'blog/' + slug + '.html', delete: true }];
    const tr = await gh('op=tree'); if (tr.files.some(f => f.path === 'blog/' + slug + '.md')) files.push({ path: 'blog/' + slug + '.md', delete: true });
    const L = await listing(true), sp = entrySpan(L.html, slug);
    if (sp) { const lh = L.html.slice(0, sp.start) + L.html.slice(sp.end); parsePosts(lh); files.push({ path: 'blog.html', content: lh }); }
    const smf = await fetchText('sitemap.xml'), sm = sitemapRemove(smf.content, slug); if (sm.block) files.push({ path: 'sitemap.xml', content: sm.xml });
    const r = await commit(files, 'Delete post: ' + title);
    try { await SP({ op: 'unpub-del', slug }); } catch (e) {}
    LIST = null; UIx.toast('Deleted'); return r;
}

/* ---------- VIEWS.blog: posts & drafts ---------- */
VIEWS.blog = async (m) => {
    const tab = sessionStorage.getItem('st-tab') || 'drafts';
    m.innerHTML = head('Posts &amp; drafts', '<button class="btn" id="stNew">✏️ New draft</button>') + `<div class="st-tabs">${[['drafts', '📝 Drafts'], ['scheduled', '⏰ Scheduled'], ['published', '✅ Published'], ['unpub', '🙈 Unpublished']].map(([k, n]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div><div id="stBody"><p class="mut">Loading…</p></div>`;
    $('stNew').onclick = () => { sessionStorage.removeItem('st-open'); location.hash = '#blognew'; if (location.hash === '#blognew') route(); };
    m.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { sessionStorage.setItem('st-tab', b.dataset.t); route(); });
    const box = $('stBody');
    const open = id => { sessionStorage.setItem('st-open', id); location.hash = '#blognew'; };
    if (tab === 'drafts' || tab === 'scheduled') {
        const { drafts } = await S('op=drafts');
        const list = drafts.filter(d => tab === 'drafts' ? d.status !== 'scheduled' && d.status !== 'published' : d.status === 'scheduled');
        const done = tab === 'drafts' ? drafts.filter(d => d.status === 'published') : [];
        const row = d => `<div class="st-row"><div class="ph">${d.status === 'scheduled' ? '⏰' : d.status === 'published' ? '✅' : '📝'}</div><div><b>${esc(d.title || 'Untitled draft')}</b><div class="mut" style="font-size:.8rem">${d.words} words · edited ${fmt(d.updated)}${d.scheduleAt ? ` · <span class="st-pill wait">publishes ${fmt(d.scheduleAt)}</span>` : ''}${d.publishedSlug ? ` · <a href="/blog/${attr(d.publishedSlug)}" target="_blank">live ↗</a>` : ''}</div></div><div class="acts"><button class="btn ghost sm" data-o="${d.id}">Open</button><button class="btn ghost sm" data-dup="${d.id}">Duplicate</button><button class="btn ghost sm" data-del="${d.id}" aria-label="Delete draft">🗑</button></div></div>`;
        box.innerHTML = `<div class="card"><b>${list.length} ${tab === 'drafts' ? 'drafts' : 'scheduled posts'}</b><p class="mut" style="margin:.2rem 0 .8rem">${tab === 'drafts' ? 'Saved in the cloud, so they follow you to any device. Every edit keeps up to 20 snapshots.' : 'When you open the admin and a post is due, you get a one-click Publish now prompt.'}</p>${list.map(row).join('') || '<p class="mut">Nothing here yet.</p>'}</div>${done.length ? `<div class="card"><b>Published from the studio</b>${done.map(row).join('')}</div>` : ''}`;
        box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => open(b.dataset.o));
        box.querySelectorAll('[data-dup]').forEach(b => b.onclick = async () => { const r = await SP({ op: 'duplicate', id: b.dataset.dup }); UIx.toast('Duplicated'); open(r.draft.id); });
        box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!(await UIx.confirm('Delete this draft, its images and its history?', { danger: true }))) return; await SP({ op: 'delete', id: b.dataset.del }); UIx.toast('Draft deleted'); route(); });
        return;
    }
    if (tab === 'published') {
        const L = await listing(true);
        box.innerHTML = `<div class="card"><b>${L.posts.length} published posts</b><p class="mut" style="margin:.2rem 0 .8rem">Details edits the title, excerpt, category, label, cover and date everywhere at once (post page, blog page, structured data) in one commit.</p>${L.posts.map((p, i) => `<div class="st-row"><img src="${attr(p.img)}" alt="" loading="lazy"><div><b>${esc(p.title)}</b><div class="mut" style="font-size:.8rem">${esc(p.cat)} · ${esc(p.label)} · ${esc(p.date)} · ${p.mins} min · <a href="${attr(p.url)}" target="_blank">view ↗</a></div></div><div class="acts"><button class="btn ghost sm" data-meta="${i}">Details</button><button class="btn ghost sm" data-body="${i}">Content</button><button class="btn ghost sm" data-kit="${i}">Share</button><button class="btn ghost sm" data-un="${i}">Unpublish</button><button class="btn ghost sm" data-rm="${i}" aria-label="Delete post">🗑</button></div></div>`).join('')}</div><div id="stKit"></div>`;
        const P = i => L.posts[+i];
        box.querySelectorAll('[data-meta]').forEach(b => b.onclick = () => editMeta(P(b.dataset.meta)));
        box.querySelectorAll('[data-body]').forEach(b => b.onclick = () => { sessionStorage.setItem('adm-open', P(b.dataset.body).url.slice(1) + '.html'); location.hash = '#pages'; });
        box.querySelectorAll('[data-kit]').forEach(b => b.onclick = () => { const p = P(b.dataset.kit), k = $('stKit'); k.innerHTML = ''; shareKit(k, { slug: p.url.split('/').pop(), title: p.title, excerpt: p.excerpt, ogUrl: SITE + p.img.replace('/opt/', '/').replace(/-600\.webp$/, '.webp') }); k.scrollIntoView({ behavior: 'smooth' }); });
        box.querySelectorAll('[data-un]').forEach(b => b.onclick = async () => { try { if (await unpublish(P(b.dataset.un))) route(); } catch (e) { UIx.toast(e.message); } });
        box.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { const p = P(b.dataset.rm); try { if (await deletePost(p.url.split('/').pop(), p.title, true)) route(); } catch (e) { UIx.toast(e.message); } });
        return;
    }
    const { items } = await S('op=unpub');
    box.innerHTML = `<div class="card"><b>${items.length} unpublished posts</b><p class="mut" style="margin:.2rem 0 .8rem">Hidden from the blog page and sitemap, marked noindex. The page still exists.</p>${items.map((u, i) => `<div class="st-row"><img src="${attr(u.img)}" alt=""><div><b>${esc(u.title)}</b><div class="mut" style="font-size:.8rem">${esc(u.date)} · unpublished ${fmt(u.t)}</div></div><div class="acts"><button class="btn ghost sm" data-rp="${i}">Republish</button><button class="btn ghost sm" data-rm="${i}">🗑 Delete</button></div></div>`).join('') || '<p class="mut">Nothing hidden.</p>'}</div>`;
    box.querySelectorAll('[data-rp]').forEach(b => b.onclick = async () => { try { await republish(items[+b.dataset.rp]); UIx.toast('Republished'); route(); } catch (e) { UIx.toast(e.message); } });
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { const u = items[+b.dataset.rm]; try { if (await deletePost(u.slug, u.title, false)) route(); } catch (e) { UIx.toast(e.message); } });
};

/* ---------- VIEWS.blognew: the editor ---------- */
const TOOLS = [
    ['B', 'Bold (Ctrl+B)', 'bold'], ['I', 'Italic (Ctrl+I)', 'italic'], ['H2', 'Heading 2 (Ctrl+Alt+2)', 'h2'], ['H3', 'Heading 3 (Ctrl+Alt+3)', 'h3'], '|',
    ['🔗', 'Link (Ctrl+K)', 'link'], ['❝', 'Quote', 'quote'], ['•', 'Bullet list', 'ul'], ['1.', 'Numbered list', 'ol'], '|',
    ['🖼', 'Image', 'image'], ['</>', 'Code block', 'code'], ['💡', 'Callout', 'callout'], ['―', 'Divider', 'hr'], ['▦', 'Table', 'table']
];
const SLASH = [['h2', 'Heading 2', '##'], ['h3', 'Heading 3', '###'], ['ul', 'Bullet list', '-'], ['ol', 'Numbered list', '1.'], ['quote', 'Quote', '>'], ['callout', 'Callout box', '[!TIP]'], ['code', 'Code block', '```'], ['table', 'Table', '|'], ['hr', 'Divider', '---'], ['image', 'Upload image', ''], ['link', 'Link', '[]()']];

VIEWS.blognew = async (m) => {
    const openId = sessionStorage.getItem('st-open'); sessionStorage.removeItem('st-open');
    const autoPub = sessionStorage.getItem('st-autopub') === '1'; sessionStorage.removeItem('st-autopub');
    let d = { title: '', slug: '', cat: CATS[0], label: '', date: new Date().toLocaleDateString('en-CA'), excerpt: '', meta: '', body: '', keyword: '', tags: '', cover: '', coverAlt: '', ogImage: '', seoTitle: '' };
    let id = null, base = 0, imgNames = [];
    const IMG = {}; // name -> {url (data url), w, h, b64}
    if (openId) {
        const r = await S('op=draft&id=' + encodeURIComponent(openId)); d = { ...d, ...r.draft }; id = r.draft.id; base = r.draft.updated; imgNames = r.images;
    }
    let slugTouched = !!d.slug;
    m.innerHTML = `<div class="st-wrap" id="stWrap">${head(id ? 'Edit draft' : 'New post', `<a class="btn ghost sm" href="#blog">← Posts</a><button class="btn ghost sm" id="stRev">🕘 History</button><button class="btn ghost sm" id="stSched">⏰ Schedule</button><button class="btn sm" id="stPub">🚀 Publish</button>`)}
    <div class="st-top"><input class="st-title" id="stT" placeholder="Post title" value="${attr(d.title)}" aria-label="Post title"><span id="stSave" class="st-pill">${id ? 'Saved' : 'Not saved yet'}</span>${d.scheduleAt ? `<span class="st-pill wait" id="stSchedPill">⏰ ${fmt(d.scheduleAt)}</span>` : ''}</div>
    <div class="st-ed" id="stEd"><div>
      <div class="st-tool" id="stTool">${TOOLS.map(t => t === '|' ? '<span class="sep"></span>' : `<button type="button" title="${attr(t[1])}" aria-label="${attr(t[1])}" data-a="${t[2]}">${t[0]}</button>`).join('')}<span class="sep"></span><button type="button" data-a="pv" title="Toggle preview (Ctrl+Shift+P)" class="on">👁</button><button type="button" data-a="focus" title="Focus mode (Ctrl+Shift+F)">🎯</button><button type="button" data-a="full" title="Fullscreen (F11 alternative: Ctrl+Shift+Enter)">⛶</button><button type="button" data-a="panel" title="Toggle side panel">▤</button><button type="button" data-a="keys" title="Keyboard shortcuts">⌨</button><input type="file" id="stFile" accept="image/*" multiple hidden></div>
      <div class="st-split" id="stSplit"><textarea class="st-md" id="stMd" spellcheck="true" placeholder="Start writing. Type / for blocks. Drop or paste images." aria-label="Post body in Markdown">${esc(d.body)}</textarea><iframe class="st-pv" id="stPv" title="Live preview" sandbox="allow-same-origin"></iframe></div>
      <div class="st-foot" id="stFoot"></div>
    </div>
    <aside class="st-panel" id="stPanel"><div class="st-tabs" id="stPT">${[['det', 'Details'], ['seo', 'SEO'], ['ai', '✨ AI'], ['ol', 'Outline']].map(([k, n], i) => `<button data-p="${k}" class="${i ? '' : 'on'}">${n}</button>`).join('')}</div><div id="stPB"></div></aside></div></div>`;
    const ta = $('stMd'), pv = $('stPv');

    /* --- images --- */
    async function loadImg(nm) { if (IMG[nm]) return; try { const r = await S('op=img&id=' + id + '&name=' + nm); IMG[nm] = { url: dataUrl(r.data), w: r.w, h: r.h, b64: r.data }; } catch (e) {} }
    if (imgNames.length) await Promise.all(imgNames.map(loadImg));
    async function addImage(file, nameHint) {
        if (!file || !/^image\//.test(file.type)) return null;
        await ensureId();
        UIx.toast('Optimising image…');
        const bm = await bitmapFrom(file); const w = await encode(bm, 0, 2000, 'image/webp', 0.86);
        const nm = nameHint || (slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 30) || 'img') + '-' + Date.now().toString(36).slice(-5);
        await SP({ op: 'img', id, name: nm, data: w.b64, w: w.w, h: w.h });
        IMG[nm] = { url: dataUrl(w.b64), w: w.w, h: w.h, b64: w.b64 };
        UIx.toast(`Image added: ${w.w}×${w.h}, ${w.kb} KB WebP`);
        return { nm, ...w };
    }

    /* --- preview --- */
    let tpl = null; try { tpl = await template(); } catch (e) {}
    const imgMap = () => Object.fromEntries(Object.entries(IMG).map(([k, v]) => [k, { url: v.url, w: v.w, h: v.h }]));
    pv.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><base href="/">${tpl ? tpl.styles : '<link rel="stylesheet" href="/style.css">'}<style>body{margin:0}.layout-wrapper{padding:1.2rem!important}.glass-card{padding:2rem!important}#neural-canvas{display:none}</style></head><body class="dark-mode"><div class="layout-wrapper single-column"><article class="glass-card no-hover" id="art"></article></div></body></html>`;
    const renderPv = debounce(() => {
        const doc = pv.contentDocument; const art = doc && doc.getElementById('art'); if (!art) return;
        const s = stats(ta.value), cov = d.cover && IMG[d.cover];
        art.innerHTML = `${cov ? `<img src="${cov.url}" class="article-hero-img" alt="" width="${cov.w}" height="${cov.h}">` : ''}<h1 class="blog-main-title">${esc(d.title || 'Untitled')}</h1><div class="meta-info">By <a href="/">Fardin Rahman Khan Raafi</a> · <time>${d.date ? longDate(d.date) : ''}</time> · ${s.mins} min read · ${esc(d.cat)}</div>${d.excerpt ? `<div class="ai-tldr"><b>TL;DR</b> ${esc(d.excerpt)}</div>` : ''}${md2html(ta.value || '*Start writing…*', { imgs: imgMap() })}`;
    }, 180);
    pv.addEventListener('load', () => renderPv.flush());
    ta.addEventListener('scroll', () => { const doc = pv.contentDocument; if (!doc || !doc.scrollingElement) return; const k = ta.scrollTop / Math.max(1, ta.scrollHeight - ta.clientHeight); doc.scrollingElement.scrollTop = k * (doc.scrollingElement.scrollHeight - doc.scrollingElement.clientHeight); });

    /* --- footer stats --- */
    const foot = () => { const s = stats(ta.value); $('stFoot').innerHTML = `<span><b>${s.words}</b> words</span><span><b>${s.mins}</b> min read</span><span>Readability <b>${s.flesch}</b> (${fleschLabel(s.flesch)})</span><span>${headings(ta.value).length} headings</span><span>${Object.keys(IMG).length} images</span>${DASH.test(ta.value + d.title + d.excerpt) ? '<span class="st-pill bad">Contains an em/en dash</span>' : ''}<span style="margin-left:auto" class="mut">Type / for blocks · Ctrl+S saves a snapshot</span>`; };

    /* --- saving --- */
    const pill = (t, c) => { const p = $('stSave'); if (p) { p.textContent = t; p.className = 'st-pill ' + (c || ''); } };
    let dirty = false, saving = null;
    async function ensureId() {
        if (id) return id;
        const r = await SP({ op: 'create', draft: collect() }); id = r.draft.id; base = r.draft.updated;
        m.querySelector('.head h2').textContent = 'Edit draft'; return id;
    }
    function collect() { d.body = ta.value; return { title: d.title, slug: d.slug, cat: d.cat, label: d.label, date: d.date, excerpt: d.excerpt, meta: d.meta, body: d.body, keyword: d.keyword, tags: d.tags, cover: d.cover, coverW: d.coverW, coverH: d.coverH, coverAlt: d.coverAlt, ogImage: d.ogImage, seoTitle: d.seoTitle }; }
    async function save(snapshot, force) {
        if (saving) await saving.catch(() => {});
        saving = (async () => {
            if (!id && !(d.title || ta.value).trim()) return;
            pill('Saving…', 'wait');
            try { localStorage.setItem('st-backup', JSON.stringify({ id, ...collect(), t: Date.now() })); } catch (e) {}
            try {
                if (!id) { await ensureId(); dirty = false; pill('Saved ✓', 'ok'); return; }
                const r = await SP({ op: 'save', id, draft: collect(), base, snapshot: !!snapshot, force: !!force });
                base = r.updated; dirty = false; pill(r.snapshot ? 'Saved ✓ (snapshot)' : 'Saved ✓', 'ok');
            } catch (e) {
                if (/another device/.test(e.message)) { if (await UIx.confirm('This draft was changed on another device. Overwrite it with this version?')) return save(snapshot, true); pill('Not saved (conflict)', 'bad'); }
                else pill('Save failed, retrying', 'bad'), setTimeout(() => autosave(), 5000);
            }
        })();
        return saving;
    }
    const autosave = debounce(() => save(false), 1200);
    const changed = () => { dirty = true; pill('Editing…'); autosave(); foot(); renderPv(); if (curPanel === 'ol') panel('ol'); if (curPanel === 'seo') seoRefresh(); };
    leaveGuard = () => dirty;
    window.addEventListener('beforeunload', () => { if (dirty) autosave.flush(); }, { once: true });

    $('stT').addEventListener('input', e => { d.title = e.target.value; if (!slugTouched) d.slug = slugify(d.title); changed(); });
    ta.addEventListener('input', () => { changed(); slashCheck(); });

    /* --- text helpers --- */
    function wrap(a, b, ph) { const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || ph || ''; ta.setRangeText(a + sel + b, s, e, 'end'); if (!ta.value.slice(s, e).length) { ta.selectionStart = s + a.length; ta.selectionEnd = s + a.length + sel.length; } ta.focus(); changed(); }
    function linePrefix(pre) { const s = ta.selectionStart, e = ta.selectionEnd, ls = ta.value.lastIndexOf('\n', s - 1) + 1; const le = ta.value.indexOf('\n', e); const end = le < 0 ? ta.value.length : le; const blk = ta.value.slice(ls, end).split('\n').map((l, i) => (typeof pre === 'function' ? pre(i) : pre) + l.replace(/^(#{1,6}\s|>\s?|[-*]\s|\d+\.\s)/, '')).join('\n'); ta.setRangeText(blk, ls, end, 'end'); ta.focus(); changed(); }
    function block(txt) { const s = ta.selectionStart, before = ta.value.slice(0, s), pre = before && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : ''; ta.setRangeText(pre + txt + '\n\n', s, ta.selectionEnd, 'end'); ta.focus(); changed(); }
    async function act(a) {
        if (a === 'bold') return wrap('**', '**', 'bold text');
        if (a === 'italic') return wrap('*', '*', 'italic text');
        if (a === 'h2') return linePrefix('## ');
        if (a === 'h3') return linePrefix('### ');
        if (a === 'quote') return linePrefix('> ');
        if (a === 'ul') return linePrefix('- ');
        if (a === 'ol') return linePrefix(i => (i + 1) + '. ');
        if (a === 'link') { const u = await UIx.prompt('Link URL (https://… or /page)', 'https://'); if (!u || u === 'https://') return; return wrap('[', '](' + u.trim() + ')', 'link text'); }
        if (a === 'code') return wrap('\n```\n', '\n```\n', 'code');
        if (a === 'callout') return block('> [!TIP] Key takeaway\n> Write the point you want readers to remember.');
        if (a === 'hr') return block('---');
        if (a === 'table') return block('| Column | Column |\n| --- | --- |\n| Cell | Cell |');
        if (a === 'image') return $('stFile').click();
        if (a === 'pv') { $('stSplit').classList.toggle('nopv'); m.querySelector('[data-a="pv"]').classList.toggle('on'); return; }
        if (a === 'focus') { document.body.classList.toggle('st-focus'); ta.focus(); return; }
        if (a === 'full') { const w = $('stWrap'); if (document.fullscreenElement) document.exitFullscreen(); else if (w.requestFullscreen) w.requestFullscreen().catch(() => {}); return; }
        if (a === 'panel') { $('stEd').classList.toggle('nopanel'); $('stPanel').hidden = !$('stPanel').hidden; return; }
        if (a === 'keys') return modal('Keyboard shortcuts', `<table><tbody>${[['Ctrl+B / Ctrl+I', 'Bold / italic'], ['Ctrl+K', 'Link'], ['Ctrl+Alt+2 / 3', 'Heading 2 / 3'], ['Ctrl+S', 'Save with snapshot'], ['Ctrl+Shift+P', 'Toggle preview'], ['Ctrl+Shift+F', 'Focus mode (Esc leaves)'], ['Ctrl+Shift+Enter', 'Fullscreen'], ['/', 'Block menu at line start'], ['Tab', 'Indent two spaces']].map(r => `<tr><td><span class="kbd">${r[0]}</span></td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`);
    }
    $('stTool').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
    $('stFile').onchange = async () => { for (const f of $('stFile').files) { const r = await addImage(f); if (r) block(`![${f.name.replace(/\.[^.]+$/, '').replace(/[[\]]/g, '')}](upload:${r.nm})`); } $('stFile').value = ''; };
    ta.addEventListener('keydown', e => {
        if (slashBox && slashKey(e)) return;
        const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey;
        if (c && !e.shiftKey && !e.altKey && k === 'b') { e.preventDefault(); act('bold'); }
        else if (c && !e.shiftKey && !e.altKey && k === 'i') { e.preventDefault(); act('italic'); }
        else if (c && !e.shiftKey && k === 'k') { e.preventDefault(); act('link'); }
        else if (c && e.altKey && (k === '2' || k === '3')) { e.preventDefault(); act('h' + k); }
        else if (e.key === 'Tab' && !c) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); changed(); }
    });
    const keyAll = e => {
        if (!document.body.contains(ta)) { document.removeEventListener('keydown', keyAll); document.body.classList.remove('st-focus'); return; }
        const c = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
        if (c && k === 's') { e.preventDefault(); autosave.cancel(); save(true); }
        else if (c && e.shiftKey && k === 'p') { e.preventDefault(); act('pv'); }
        else if (c && e.shiftKey && k === 'f') { e.preventDefault(); act('focus'); }
        else if (c && e.shiftKey && e.key === 'Enter') { e.preventDefault(); act('full'); }
        else if (e.key === 'Escape' && document.body.classList.contains('st-focus')) document.body.classList.remove('st-focus');
    };
    document.addEventListener('keydown', keyAll);
    // drag-drop + paste images
    ta.addEventListener('dragover', e => { if ([...e.dataTransfer.items].some(i => i.kind === 'file')) { e.preventDefault(); ta.classList.add('drag'); } });
    ta.addEventListener('dragleave', () => ta.classList.remove('drag'));
    ta.addEventListener('drop', async e => { const fs = [...e.dataTransfer.files].filter(f => /^image\//.test(f.type)); if (!fs.length) return; e.preventDefault(); ta.classList.remove('drag'); for (const f of fs) { const r = await addImage(f); if (r) block(`![${f.name.replace(/\.[^.]+$/, '').replace(/[[\]]/g, '')}](upload:${r.nm})`); } });
    ta.addEventListener('paste', async e => { const fs = [...(e.clipboardData || {}).files || []].filter(f => /^image\//.test(f.type)); if (!fs.length) return; e.preventDefault(); for (const f of fs) { const r = await addImage(f); if (r) block(`![Image](upload:${r.nm})`); } });

    /* --- slash commands --- */
    let slashBox = null, slashSel = 0, slashStart = -1;
    function caretXY(pos) {
        const mirror = document.createElement('div'), cs = getComputedStyle(ta);
        ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'paddingTop', 'paddingLeft', 'paddingRight', 'borderTopWidth', 'borderLeftWidth', 'boxSizing', 'tabSize'].forEach(p => mirror.style[p] = cs[p]);
        Object.assign(mirror.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre-wrap', wordWrap: 'break-word', width: ta.clientWidth + 'px', top: '0', left: '-9999px' });
        mirror.textContent = ta.value.slice(0, pos); const sp = document.createElement('span'); sp.textContent = '\u200b'; mirror.appendChild(sp); document.body.appendChild(mirror);
        const r = ta.getBoundingClientRect(), x = r.left + sp.offsetLeft - ta.scrollLeft, y = r.top + sp.offsetTop - ta.scrollTop + (parseFloat(cs.lineHeight) || 24); mirror.remove();
        return { x: Math.min(x, innerWidth - 240), y: Math.min(y, innerHeight - 200) };
    }
    function slashClose() { if (slashBox) slashBox.remove(); slashBox = null; slashStart = -1; }
    function slashCheck() {
        const pos = ta.selectionStart, ls = ta.value.lastIndexOf('\n', pos - 1) + 1, line = ta.value.slice(ls, pos);
        const mm = line.match(/^\/([a-z0-9 ]*)$/i); if (!mm) return slashClose();
        slashStart = ls; const q = mm[1].toLowerCase().trim();
        const list = SLASH.filter(s => (s[1] + ' ' + s[0]).toLowerCase().includes(q)); if (!list.length) return slashClose();
        if (!slashBox) { slashBox = document.createElement('div'); slashBox.className = 'st-slash'; slashBox.setAttribute('role', 'listbox'); document.body.appendChild(slashBox); slashBox.addEventListener('mousedown', e => { const it = e.target.closest('[data-s]'); if (it) { e.preventDefault(); slashPick(it.dataset.s); } }); slashSel = 0; }
        slashSel = Math.min(slashSel, list.length - 1); slashBox._l = list;
        slashBox.innerHTML = list.map((s, i) => `<div data-s="${s[0]}" role="option" class="${i === slashSel ? 'on' : ''}">${s[1]}<small>${esc(s[2])}</small></div>`).join('');
        const xy = caretXY(pos); slashBox.style.left = xy.x + 'px'; slashBox.style.top = xy.y + 'px';
    }
    function slashPick(a) { const pos = ta.selectionStart; ta.setRangeText('', slashStart, pos, 'end'); slashClose(); act(a); }
    function slashKey(e) {
        const l = slashBox._l || [];
        if (e.key === 'ArrowDown') { slashSel = (slashSel + 1) % l.length; slashCheck(); e.preventDefault(); return true; }
        if (e.key === 'ArrowUp') { slashSel = (slashSel - 1 + l.length) % l.length; slashCheck(); e.preventDefault(); return true; }
        if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); slashPick(l[slashSel][0]); return true; }
        if (e.key === 'Escape') { slashClose(); e.preventDefault(); return true; }
        return false;
    }
    ta.addEventListener('blur', () => setTimeout(slashClose, 150));

    /* --- side panel --- */
    let curPanel = 'det'; const PB = $('stPB');
    let existing = null; async function existingSlugs() { if (existing) return existing; try { const L = await listing(); existing = new Set(L.posts.map(p => p.url.split('/').pop())); try { (await S('op=unpub')).items.forEach(u => existing.add(u.slug)); } catch (e) {} } catch (e) { existing = new Set(); } return existing; }
    const bindField = (el, key, after) => el.addEventListener('input', () => { d[key] = el.value; if (key === 'slug') { slugTouched = true; } changed(); after && after(); });
    function selText() { const s = ta.selectionStart, e = ta.selectionEnd; if (e > s) return { s, e, t: ta.value.slice(s, e) }; const v = ta.value, a = v.lastIndexOf('\n\n', s - 1), b = v.indexOf('\n\n', s); const st = a < 0 ? 0 : a + 2, en = b < 0 ? v.length : b; return { s: st, e: en, t: v.slice(st, en) }; }
    function panel(k) {
        curPanel = k; $('stPT').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.p === k));
        if (k === 'det') {
            const cov = d.cover && IMG[d.cover];
            PB.innerHTML = `<label>URL slug<input id="pS" value="${attr(d.slug)}" placeholder="auto from title"><span id="pSs"></span></label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem"><label>Category<select id="pC">${[...new Set(CATS.concat(d.cat || []))].map(c => `<option ${c === d.cat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Label<input id="pL" value="${attr(d.label)}" placeholder="Case Study, Guide…"></label></div>
            <label>Publish date<input id="pD" type="date" value="${attr(d.date)}"></label>
            <label>Excerpt (TL;DR + blog card) ${lenTag((d.excerpt || '').length, 100, 200)}<textarea id="pE" rows="3">${esc(d.excerpt)}</textarea></label>
            <label>Cover image (WebP, resized, never cropped)<input type="file" id="pI" accept="image/*">${cov ? `<img src="${cov.url}" alt="" style="width:100%;border-radius:10px;margin-top:4px"><span class="mut">${cov.w}×${cov.h}</span>` : '<span class="mut">No cover yet</span>'}</label>
            <label>Cover alt text<input id="pA" value="${attr(d.coverAlt)}" placeholder="Describe the image"></label>
            <label>Tags / keywords (comma separated)<input id="pG" value="${attr(d.tags)}"></label>`;
            bindField($('pS'), 'slug', slugCheck); bindField($('pC'), 'cat'); bindField($('pL'), 'label'); bindField($('pD'), 'date'); bindField($('pE'), 'excerpt'); bindField($('pA'), 'coverAlt'); bindField($('pG'), 'tags');
            $('pI').onchange = async () => { const f = $('pI').files[0]; if (!f) return; const r = await addImage(f, 'cover'); if (r) { d.cover = 'cover'; d.coverW = r.w; d.coverH = r.h; changed(); panel('det'); } };
            slugCheck();
        } else if (k === 'seo') {
            const imgs = Object.keys(IMG);
            PB.innerHTML = `<label>Focus keyword<input id="pK" value="${attr(d.keyword)}" placeholder="e.g. rebrand case study"></label>
            <label>SEO title (Google headline) <span id="lT"></span><input id="pST" value="${attr(d.seoTitle)}" placeholder="${attr(seoTitleOf(d.title || ''))}"></label>
            <label>Meta description <span id="lD"></span><textarea id="pM" rows="3" placeholder="${attr(d.excerpt || '120 to 160 characters')}">${esc(d.meta)}</textarea></label>
            <label>Share image (OG)<select id="pO"><option value="">Cover image (default)</option>${imgs.filter(n => n !== 'cover').map(n => `<option value="upload:${n}" ${d.ogImage === 'upload:' + n ? 'selected' : ''}>Uploaded: ${esc(n)}</option>`).join('')}<option value="path" ${d.ogImage && d.ogImage.startsWith('/') ? 'selected' : ''}>Existing site image…</option></select><input id="pOP" placeholder="/blogs/blog-10.jpg" value="${attr(d.ogImage && d.ogImage.startsWith('/') ? d.ogImage : '')}" ${d.ogImage && d.ogImage.startsWith('/') ? '' : 'hidden'}></label>
            <b style="font-size:.82rem">Checklist</b><ul class="st-chk" id="pChk"></ul>
            <b style="font-size:.82rem">Google</b><div class="st-serp"><div class="u">fardinraafi.com › blog › <span id="sU"></span></div><div class="t" id="sT"></div><div class="d" id="sD"></div></div>
            <b style="font-size:.82rem">Facebook / LinkedIn</b><div class="st-card" id="cF"></div>
            <b style="font-size:.82rem">X</b><div class="st-card x" id="cX"></div>
            <details><summary class="mut" style="font-size:.82rem;cursor:pointer">Structured data (JSON-LD) preview</summary><pre id="pLd" style="font-size:.7rem;white-space:pre-wrap;max-height:260px;overflow:auto;background:#020617;padding:.5rem;border-radius:8px"></pre></details>`;
            bindField($('pK'), 'keyword'); bindField($('pST'), 'seoTitle'); bindField($('pM'), 'meta');
            $('pO').onchange = () => { const v = $('pO').value; $('pOP').hidden = v !== 'path'; d.ogImage = v === 'path' ? $('pOP').value : v; changed(); };
            $('pOP').oninput = () => { d.ogImage = $('pOP').value.trim(); changed(); };
            seoRefresh();
        } else if (k === 'ai') {
            PB.innerHTML = `<p class="mut" style="font-size:.8rem;margin-top:0">Runs on the server (Groq). Select a paragraph in the editor for the paragraph tools, or it uses the one under your cursor.</p>
            <div class="st-ai">${[['titles', '5 title ideas'], ['excerpt', 'Excerpt + meta'], ['tags', 'Tags + category'], ['outline', 'Outline from topic'], ['improve', 'Improve paragraph'], ['shorten', 'Shorten paragraph'], ['expand', 'Expand paragraph'], ['grammar', 'Fix grammar'], ['social', 'Social captions'], ['bangla', 'Excerpt in Bangla']].map(([t, n]) => `<button class="btn ghost" data-ai="${t}">${n}</button>`).join('')}</div><div id="aiOut"></div>`;
            PB.querySelectorAll('[data-ai]').forEach(b => b.onclick = () => runAi(b.dataset.ai, b));
        } else if (k === 'ol') {
            const hs = headings(ta.value);
            PB.innerHTML = `<div class="st-ol">${hs.map(h => `<a class="l${h.lvl}" data-line="${h.line}">${esc(h.text)}</a>`).join('') || '<p class="mut">Add ## headings and they show up here.</p>'}</div>`;
            PB.querySelectorAll('[data-line]').forEach(a => a.onclick = () => { const ln = +a.dataset.line, pos = ta.value.split('\n').slice(0, ln).join('\n').length + (ln ? 1 : 0); ta.focus(); ta.setSelectionRange(pos, pos); const k = pos / Math.max(1, ta.value.length); ta.scrollTop = k * (ta.scrollHeight - ta.clientHeight); ta.dispatchEvent(new Event('scroll')); });
        }
    }
    async function slugCheck() {
        const el = $('pSs'); if (!el) return; const s = slugify(d.slug || d.title);
        if (!s) { el.innerHTML = ''; return; }
        const ex = await existingSlugs();
        el.innerHTML = ex.has(s) ? `<span class="st-len bad" style="float:none">✕ /blog/${esc(s)} is taken</span>` : `<span class="st-len ok" style="float:none">✓ /blog/${esc(s)} is free</span>`;
    }
    function seoRefresh() {
        if (curPanel !== 'seo' || !$('sT')) return;
        const t = seoTitleOf(d.title || '', (d.seoTitle || '').trim()), desc = (d.meta || d.excerpt || '').trim(), slug = slugify(d.slug || d.title);
        $('lT').innerHTML = lenTag(t.length, 30, 60); $('lD').innerHTML = lenTag(desc.length, 120, 160);
        $('sU').textContent = slug; $('sT').textContent = t.length > 62 ? t.slice(0, 60) + '…' : t; $('sD').textContent = desc.length > 162 ? desc.slice(0, 158) + '…' : desc;
        const ogSrc = d.ogImage && d.ogImage.startsWith('upload:') ? (IMG[d.ogImage.slice(7)] || {}).url : d.ogImage && d.ogImage.startsWith('/') ? d.ogImage : d.cover && IMG[d.cover] ? IMG[d.cover].url : '';
        const card = `${ogSrc ? `<img src="${attr(ogSrc)}" alt="">` : '<div class="noimg"></div>'}<div><small>fardinraafi.com</small><b>${esc(d.title || 'Title')}</b><span>${esc(desc.slice(0, 110))}</span></div>`;
        $('cF').innerHTML = card; $('cX').innerHTML = card;
        const kw = (d.keyword || '').trim().toLowerCase(), body = ta.value.toLowerCase(), s = stats(ta.value);
        const count = kw ? body.split(kw).length - 1 : 0, dens = s.words && kw ? (count * kw.split(/\s+/).length / s.words * 100) : 0;
        const firstP = (ta.value.split(/\n{2,}/).find(b => b.trim() && !/^#/.test(b)) || '').toLowerCase();
        const h2s = headings(ta.value).map(h => h.text.toLowerCase());
        const chk = [
            [t.length >= 30 && t.length <= 60, 'SEO title is 30 to 60 characters'], [desc.length >= 120 && desc.length <= 160, 'Description is 120 to 160 characters'],
            [!!kw, 'Focus keyword set'], [kw && (d.title || '').toLowerCase().includes(kw), 'Keyword in title'], [kw && desc.toLowerCase().includes(kw), 'Keyword in description'],
            [kw && slug.includes(slugify(kw)), 'Keyword in slug'], [kw && firstP.includes(kw), 'Keyword in first paragraph'], [kw && h2s.some(h => h.includes(kw)), 'Keyword in a heading'],
            [kw && dens >= 0.5 && dens <= 2.5, `Keyword density ${dens.toFixed(1)}% (${count}x, aim 0.5 to 2.5%)`], [s.words >= 600, `Length ${s.words} words (600+ ranks better)`],
            [h2s.length >= 2, 'At least 2 section headings'], [!!(d.cover && IMG[d.cover]), 'Cover image added'], [!!(d.coverAlt || '').trim(), 'Cover alt text'],
            [/\]\(\/(?!\/)/.test(ta.value), 'Links to another page on the site'], [!DASH.test(d.title + desc + ta.value), 'No em or en dashes']
        ];
        $('pChk').innerHTML = chk.map(([ok, txt]) => `<li class="${ok ? 'y' : ''}">${esc(txt)}</li>`).join('');
        if (tpl) { const o = { slug, title: d.title || '', desc, cat: d.cat, date: d.date, mins: s.mins, words: s.words, ogImage: SITE + '/blogs/blog-N.jpg', keywords: d.tags }; $('pLd').textContent = JSON.stringify(ldGraph(tpl, o), null, 1); }
    }
    $('stPT').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) panel(b.dataset.p); });
    panel('det');

    /* --- AI --- */
    async function runAi(task, btn) {
        const out = $('aiOut'); const sel = selText();
        let text = '', title = d.title;
        if (['improve', 'shorten', 'expand', 'grammar'].includes(task)) { text = sel.t; if (!text.trim()) return UIx.toast('Put your cursor in a paragraph first'); }
        else if (task === 'outline') { text = d.title || (await UIx.prompt('What is the post about?', '')) || ''; title = ''; if (!text.trim()) return; }
        else if (task === 'bangla') { text = d.excerpt; title = ''; if (!text.trim()) return UIx.toast('Write an excerpt first'); }
        else text = (d.excerpt ? 'Excerpt: ' + d.excerpt + '\n\n' : '') + ta.value.slice(0, 10000);
        btn.disabled = true; const old = btn.textContent; btn.textContent = 'Thinking…';
        try {
            const r = (await SP({ op: 'ai', task, title, text })).result;
            const card = (label, value, acts) => { const c = document.createElement('div'); c.className = 'st-res'; c.innerHTML = `<small>${esc(label)}</small>${esc(value)}<div class="ra">${acts.map((a, i) => `<button class="btn ghost sm" data-i="${i}">${a[0]}</button>`).join('')}<button class="btn ghost sm" data-copy>Copy</button></div>`; c.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { acts[+b.dataset.i][1](value); UIx.toast('Done'); }); c.querySelector('[data-copy]').onclick = () => navigator.clipboard.writeText(value).then(() => UIx.toast('Copied')); out.prepend(c); };
            const setF = (k) => v => { d[k] = v; if (k === 'title') { $('stT').value = v; if (!slugTouched) d.slug = slugify(v); } changed(); if (curPanel === 'det' || curPanel === 'seo') panel(curPanel); };
            const replaceSel = v => { ta.setRangeText(v, sel.s, sel.e, 'select'); changed(); };
            const insertAt = v => { ta.setSelectionRange(sel.e, sel.e); block(v); };
            if (task === 'titles') (r.items || []).slice(0, 5).reverse().forEach(t => card('Title', t, [['Use as title', setF('title')]]));
            else if (task === 'excerpt') { if (r.meta) card('Meta description', r.meta, [['Use as meta', setF('meta')]]); if (r.excerpt) card('Excerpt', r.excerpt, [['Use as excerpt', setF('excerpt')]]); }
            else if (task === 'tags') { if (r.keyword) card('Focus keyword', r.keyword, [['Use', setF('keyword')]]); if (r.tags) card('Tags', [].concat(r.tags).join(', '), [['Use', setF('tags')]]); if (r.label) card('Label', r.label, [['Use', setF('label')]]); if (r.category) card('Category', r.category, [['Use', setF('cat')]]); }
            else if (task === 'social') ['x', 'facebook', 'linkedin'].forEach(k => r[k] && card(k === 'x' ? 'X' : k[0].toUpperCase() + k.slice(1), r[k], []));
            else if (task === 'outline') card('Outline', r.text, [['Insert', insertAt]]);
            else if (task === 'bangla') card('Bangla excerpt', r.text, [['Insert in post', insertAt]]);
            else card({ improve: 'Improved', shorten: 'Shorter', expand: 'Expanded', grammar: 'Corrected' }[task], r.text, [['Replace', replaceSel], ['Insert below', insertAt]]);
        } catch (e) { UIx.toast(e.message); }
        btn.disabled = false; btn.textContent = old;
    }

    /* --- history --- */
    $('stRev').onclick = async () => {
        if (!id) return UIx.toast('Nothing saved yet');
        await save(false);
        const { revs } = await S('op=revs&id=' + id);
        const w = modal('Draft history', `<p class="mut" style="margin-top:0">Snapshots are taken every couple of minutes while you write and whenever you press Ctrl+S. The last 20 are kept.</p>${revs.length ? `<table><tbody>${revs.map(r => `<tr><td>${fmt(r.t)}<div class="mut" style="font-size:.78rem">${esc(r.title || 'Untitled')} · ${r.words} words</div></td><td class="r"><button class="btn ghost sm" data-v="${r.i}">Preview</button> <button class="btn ghost sm" data-r="${r.i}">Restore</button></td></tr>`).join('')}</tbody></table><pre id="rvP" style="white-space:pre-wrap;max-height:300px;overflow:auto;font-size:.78rem;background:#020617;padding:.6rem;border-radius:8px;margin-top:.6rem" hidden></pre>` : '<p>No snapshots yet.</p>'}`, true);
        w.querySelectorAll('[data-v]').forEach(b => b.onclick = async () => { const r = await S('op=rev&id=' + id + '&i=' + b.dataset.v); const p = w.querySelector('#rvP'); p.hidden = false; p.textContent = '# ' + (r.rev.title || '') + '\n\n' + (r.rev.body || ''); });
        w.querySelectorAll('[data-r]').forEach(b => b.onclick = async () => { if (!(await UIx.confirm('Restore this version? Your current text is kept as a snapshot.'))) return; await SP({ op: 'restore', id, i: +b.dataset.r }); dirty = false; w.close(); sessionStorage.setItem('st-open', id); route(); UIx.toast('Restored'); });
    };
    $('stSched').onclick = async () => {
        await save(false); if (!id) return UIx.toast('Write something first');
        const cur = d.scheduleAt ? new Date(d.scheduleAt - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
        const w = modal('Schedule this post', `<p class="mut" style="margin-top:0">Vercel's free plan cannot run frequent timers, so nothing publishes by itself. When the post is due, the next time you open the admin you get a one-click <b>Publish now</b> prompt.</p><label>Publish at (your local time)<input type="datetime-local" id="scAt" value="${cur}"></label><div style="display:flex;gap:.5rem;justify-content:flex-end">${d.scheduleAt ? '<button class="btn ghost" id="scClr">Unschedule</button>' : ''}<button class="btn" id="scGo">Schedule</button></div>`);
        const q = s => w.querySelector(s);
        q('#scGo').onclick = async () => { const v = q('#scAt').value; if (!v) return UIx.toast('Pick a date and time'); const at = new Date(v).getTime(); try { await SP({ op: 'schedule', id, at }); d.scheduleAt = at; d.date = v.slice(0, 10); changed(); w.close(); UIx.toast('Scheduled for ' + fmt(at)); } catch (e) { UIx.toast(e.message); } };
        if (q('#scClr')) q('#scClr').onclick = async () => { await SP({ op: 'schedule', id, at: 0 }); d.scheduleAt = 0; w.close(); UIx.toast('Unscheduled'); const p = $('stSchedPill'); if (p) p.remove(); };
    };
    /* --- publish --- */
    async function doPublish() {
        autosave.cancel(); await save(true);
        if (!id) return UIx.toast('Write your post first');
        if (DASH.test(d.title + d.excerpt + ta.value) && !(await UIx.confirm('Your post contains an em or en dash. Publish anyway?'))) return;
        const slug = slugify(d.slug || d.title);
        if (!(await UIx.confirm(`Publish "${d.title}" now?\n\nIt goes live at fardinraafi.com/blog/${slug} in about a minute.`))) return;
        const btn = $('stPub'); btn.disabled = true;
        try {
            if (d.cover && !IMG[d.cover]) await loadImg(d.cover);
            const r = await publishDraft({ ...d, ...collect(), id }, IMG, t => { btn.textContent = t; });
            dirty = false; leaveGuard = null; document.body.classList.remove('st-focus');
            m.innerHTML = head('Published 🎉', '<a class="btn ghost sm" href="#blog">← Posts</a><a class="btn ghost sm" href="#compose">📧 Email it</a>') + `<div class="card"><p><b>${esc(r.title)}</b> is on its way.</p><p><a href="/blog/${attr(r.slug)}" target="_blank">fardinraafi.com/blog/${esc(r.slug)}</a></p><div id="pubSt"></div><p class="mut" style="font-size:.82rem">One commit, ${r.files.length} files: ${r.files.map(esc).join(', ')}</p></div>`;
            sessionStorage.setItem('st-compose-from', r.slug);
            shareKit(m, r, { body: ta.value });
            watchDeploy(r.sha, $('pubSt'));
        } catch (e) { UIx.toast(e.message); btn.disabled = false; btn.textContent = '🚀 Publish'; }
    }
    $('stPub').onclick = doPublish;
    foot(); renderPv();
    if (autoPub) setTimeout(doPublish, 300);
};

/* ---------- VIEWS.compose: newsletter composer ---------- */
VIEWS.compose = async (m) => {
    const KEY = 'st-compose';
    let c = {}; try { c = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    m.innerHTML = head('Email composer', '<a class="btn ghost sm" href="#newsletter">Subscribers &amp; log</a>') + `<div class="st-nl"><div class="card">
    <label class="mut" style="display:grid;gap:.3rem;font-size:.84rem;margin-bottom:.7rem">Start from a post (optional)<select id="nFrom"><option value="">Blank email</option></select></label>
    <div class="ed"><label class="full">Subject <span id="nSl"></span><input id="nS" value="${attr(c.subject || '')}" placeholder="What's in it for them"></label>
    <label class="full">Preview text (shows after the subject in the inbox)<input id="nP" value="${attr(c.preheader || '')}"></label>
    <label>Small label above the title<input id="nK" value="${attr(c.kicker || '')}" placeholder="NEW POST, UPDATE…"></label><label>&nbsp;</label>
    <label class="full">Message (Markdown: **bold**, [link](https://…), - list, ## heading, ![image](https://…))<textarea id="nB" rows="14" style="font:14px/1.6 ui-monospace,monospace">${esc(c.md || '')}</textarea></label>
    <label>Button text<input id="nCL" value="${attr(c.ctaLabel || '')}" placeholder="Read on site"></label><label>Button link<input id="nCU" value="${attr(c.ctaUrl || '')}" placeholder="https://fardinraafi.com/…"></label></div>
    <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1rem;align-items:center"><button class="btn ghost" id="nTest">📨 Send test to me</button><button class="btn red" id="nSend" disabled>Send to subscribers</button><span id="nSt" class="mut" style="font-size:.84rem"></span></div>
    <p class="mut" style="font-size:.8rem">Mass send unlocks after a test of this exact email, and needs you to type SEND. Every email has a one-click unsubscribe link.</p></div>
    <div><div class="card" style="padding:.6rem"><iframe id="nPv" title="Email preview" sandbox=""></iframe></div><div class="card" id="nLog"><b>Send log</b><p class="mut">Loading…</p></div></div></div>`;
    let testedHash = null, curHash = null, subs = 0;
    const val = () => ({ subject: $('nS').value.trim(), preheader: $('nP').value.trim(), kicker: $('nK').value.trim(), md: $('nB').value, cta: { label: $('nCL').value.trim(), url: $('nCU').value.trim() } });
    const persist = () => { const v = val(); try { localStorage.setItem(KEY, JSON.stringify({ subject: v.subject, preheader: v.preheader, kicker: v.kicker, md: v.md, ctaLabel: v.cta.label, ctaUrl: v.cta.url })); } catch (e) {} };
    const lock = () => { $('nSend').disabled = !(testedHash && testedHash === curHash); $('nSend').textContent = `Send to ${subs || 'all'} subscribers`; };
    const render = debounce(async () => {
        const v = val(); $('nSl').innerHTML = lenTag(v.subject.length, 20, 60); persist();
        if (!v.subject || v.md.trim().length < 20) { $('nPv').srcdoc = '<p style="font-family:system-ui;color:#94a3b8;padding:1rem">Add a subject and a few lines to see the preview.</p>'; curHash = null; return lock(); }
        try { const r = await SP({ op: 'nl-render', ...v }); $('nPv').srcdoc = r.html; curHash = r.hash; } catch (e) { $('nSt').textContent = e.message; }
        lock();
    }, 500);
    ['nS', 'nP', 'nK', 'nB', 'nCL', 'nCU'].forEach(i => $(i).addEventListener('input', render));
    leaveGuard = null;
    try {
        const L = await listing(); const sel = $('nFrom');
        sel.innerHTML += L.posts.slice(0, 20).map((p, i) => `<option value="${i}">${esc(p.title)}</option>`).join('');
        const pre = sessionStorage.getItem('st-compose-from'); sessionStorage.removeItem('st-compose-from');
        sel.onchange = () => { const p = L.posts[+sel.value]; if (!p) return; const url = SITE + p.url + '?utm_source=newsletter&utm_medium=email'; $('nS').value = p.title; $('nP').value = p.excerpt.slice(0, 140); $('nK').value = 'New post'; $('nB').value = `![${p.title}](${SITE + p.img.replace(/-600\.webp$/, '-1200.webp')})\n\n${p.excerpt}\n\n`; $('nCL').value = 'Read on site'; $('nCU').value = url; render(); };
        if (pre) { const i = L.posts.findIndex(p => p.url === '/blog/' + pre); if (i > -1) { sel.value = String(i); sel.onchange(); } }
    } catch (e) {}
    async function log() {
        try {
            const n = await api('/api/admin?s=newsletter'); subs = n.subs.length; lock();
            $('nLog').innerHTML = `<b>Send log</b> <span class="mut">· ${subs} subscribers</span><table><tbody>${n.log.slice(0, 10).map(l => `<tr><td>${esc(l.slug)}</td><td class="mut">${l.sent} sent${l.err ? ' · <span style="color:#fca5a5">' + esc(String(l.err).slice(0, 60)) + '</span>' : ''}</td><td class="mut r">${fmt(l.t)}</td></tr>`).join('') || '<tr><td class="mut">Nothing sent yet.</td></tr>'}</tbody></table>`;
        } catch (e) { $('nLog').innerHTML = '<b>Send log</b><p class="mut">' + esc(e.message) + '</p>'; }
    }
    $('nTest').onclick = async () => {
        const b = $('nTest'); b.disabled = true; $('nSt').textContent = 'Sending test…';
        try { const r = await SP({ op: 'nl-test', ...val() }); testedHash = r.hash; curHash = r.hash; $('nSt').textContent = '✓ Test sent to ' + r.to + '. Check your inbox, then send.'; } catch (e) { $('nSt').textContent = e.message; }
        b.disabled = false; lock();
    };
    $('nSend').onclick = async () => {
        if (!(await typed('SEND', `Send "${$('nS').value}" to ${subs} subscribers now? This cannot be undone.`))) return UIx.toast('Not sent');
        const b = $('nSend'); b.disabled = true; $('nSt').textContent = 'Sending…';
        try { const r = await SP({ op: 'nl-send', ...val(), confirm: 'SEND' }); $('nSt').textContent = `✓ Sent to ${r.sent} of ${r.total}`; UIx.toast('Newsletter sent'); testedHash = null; log(); }
        catch (e) { $('nSt').textContent = e.message; b.disabled = false; }
    };
    render.flush(); log();
};

/* ---------- due scheduled posts: one-click prompt when the admin opens ---------- */
let dueShown = false;
async function checkDue() {
    if (dueShown) return; dueShown = true;
    let r; try { r = await S('op=due'); } catch (e) { return; }
    if (!r.due || !r.due.length) return;
    const box = document.createElement('div'); box.className = 'st-due'; box.setAttribute('role', 'alert');
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><b>⏰ ${r.due.length} scheduled post${r.due.length > 1 ? 's are' : ' is'} due</b><button class="btn ghost sm" data-x aria-label="Dismiss">✕</button></div>${r.due.map(d => `<div class="it"><span>${esc(d.title || 'Untitled')}<br><small class="mut">due ${fmt(d.scheduleAt)}</small></span><span style="display:flex;gap:.3rem"><button class="btn ghost sm" data-open="${d.id}">Review</button><button class="btn sm" data-pub="${d.id}">Publish now</button></span></div>`).join('')}`;
    document.body.appendChild(box);
    box.querySelector('[data-x]').onclick = () => box.remove();
    const go = (id, pub) => { sessionStorage.setItem('st-open', id); if (pub) sessionStorage.setItem('st-autopub', '1'); box.remove(); if (location.hash === '#blognew') route(); else location.hash = '#blognew'; };
    box.querySelectorAll('[data-open]').forEach(b => b.onclick = () => go(b.dataset.open, false));
    box.querySelectorAll('[data-pub]').forEach(b => b.onclick = () => go(b.dataset.pub, true));
}
(function waitLogin() {
    const sh = $('shell'); if (!sh) return;
    if (!sh.hidden) { checkDue(); return; }
    const mo = new MutationObserver(() => { if (!sh.hidden) { mo.disconnect(); checkDue(); } });
    mo.observe(sh, { attributes: true, attributeFilter: ['hidden'] });
})();

window.STUDIO = { md2html, stats, buildPost, parsePosts, entrySpan, insertEntry, sitemapRemove, sitemapAdd, slugify, ldGraph };
if (!$('shell').hidden && /^#(blog|blognew|compose)$/.test(location.hash)) route();
})();
