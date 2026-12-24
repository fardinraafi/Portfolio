/* fardinraafi.com admin: content power tools.
   Homepage manager, gallery, certificates, projects, find & replace, bulk SEO, alt-text audit,
   link checker, redirects viewer and a content health score.
   Loaded by admin.html after its core script. Uses the core globals ($, esc, fmt, api, head, toast, VIEWS, route, leaveGuard).
   Every write is one atomic GitHub commit through /api/gh. Edits are surgical string splices on the
   original file source, so formatting is preserved; documents are never re-serialized. */
(function () {
'use strict';
if (typeof VIEWS === 'undefined' || typeof api !== 'function') return;

/* ================= styles ================= */
const css = document.createElement('style');
css.textContent = `
.ct-tabs{display:flex;gap:.3rem;flex-wrap:wrap;margin-bottom:.9rem}
.ct-tabs button{padding:7px 13px;border-radius:9px;border:1px solid var(--line);background:transparent;color:var(--mut);font-weight:600;font-size:.86rem}
.ct-tabs button.on{background:linear-gradient(90deg,rgba(37,99,235,.3),rgba(124,58,237,.25));color:#fff;border-color:transparent}
.ct-f{display:grid;gap:.25rem;font-size:.78rem;color:var(--mut);margin-bottom:.55rem}
.ct-f input,.ct-f textarea,.ct-f select{font-size:.92rem}
.ct-f .ch,.ct-ch{border-color:#fbbf24!important}
.ct-g2{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}.ct-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem}.ct-g4{display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem}
@media(max-width:900px){.ct-g2,.ct-g3,.ct-g4{grid-template-columns:1fr}}
.ct-row{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}
.ct-list{display:grid;gap:.45rem}
.ct-it{display:grid;grid-template-columns:auto 1fr auto;gap:.8rem;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:13px;padding:.55rem .75rem}
.ct-it.off{opacity:.5}.ct-it.drag{border-color:#a78bfa;background:rgba(124,58,237,.15)}
.ct-it .h{cursor:grab;color:var(--mut);font-size:1.1rem;user-select:none}
.ct-it small{color:var(--mut)}
.ct-acts{display:flex;gap:.3rem;flex-wrap:wrap;justify-content:flex-end}
.ct-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:.7rem}
.ct-gi{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:7px;display:grid;gap:.4rem}
.ct-gi.off{opacity:.45}.ct-gi.new{border-color:#4ade80}.ct-gi.drag{border-color:#a78bfa}
.ct-gi img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#020617;border-radius:9px;display:block}
.ct-gi textarea{font-size:.82rem;min-height:54px;padding:7px 9px}
.ct-gi .ct-acts{justify-content:space-between}
.ct-drop{border:2px dashed rgba(167,139,250,.45);border-radius:16px;padding:1.1rem;text-align:center;color:var(--mut);transition:.2s;margin-bottom:1rem}.ct-drop.on{border-color:#4ade80;background:rgba(74,222,128,.06)}
.ct-tbl{width:100%;border-collapse:collapse;font-size:.86rem}.ct-tbl td,.ct-tbl th{padding:.45rem .4rem;border-top:1px solid var(--line);vertical-align:top;text-align:left}
.ct-tbl input,.ct-tbl textarea{font-size:.85rem;padding:6px 8px;border-radius:8px}
.ct-c{font-size:.72rem;font-weight:700;display:inline-block;margin-top:2px}.ct-c.ok{color:#86efac}.ct-c.mid{color:#fde68a}.ct-c.bad{color:#fca5a5}
.ct-m{font:12px/1.45 ui-monospace,Menlo,Consolas,monospace;background:#020617;border:1px solid var(--line);border-radius:9px;padding:.45rem .6rem;white-space:pre-wrap;word-break:break-all;margin:.3rem 0}
.ct-m mark{background:rgba(251,191,36,.35);color:#fff;border-radius:3px}
.ct-ov{position:fixed;inset:0;z-index:300;background:rgba(2,6,23,.75);backdrop-filter:blur(4px);display:flex;align-items:flex-start;justify-content:center;padding:5vh 1rem;overflow:auto}
.ct-md{width:min(980px,100%);background:#0f172a;border:1px solid rgba(167,139,250,.4);border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.6);padding:1.1rem 1.2rem}
.ct-md.sm{width:min(520px,100%)}
.ct-md h3{margin:0 0 .7rem;font:800 1.2rem 'Syne',system-ui}
.ct-md .ft{display:flex;gap:.5rem;justify-content:flex-end;align-items:center;margin-top:1rem;flex-wrap:wrap}
.ct-diff{font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;background:#020617;border:1px solid var(--line);border-radius:10px;overflow:auto;max-height:52vh}
.ct-diff div{white-space:pre-wrap;word-break:break-all;padding:0 .6rem}
.ct-diff .a{background:rgba(74,222,128,.13);color:#bbf7d0}.ct-diff .d{background:rgba(248,113,113,.13);color:#fecaca}.ct-diff .s{color:#64748b;background:rgba(255,255,255,.03);padding:.2rem .6rem}
.ct-diff .c{color:#94a3b8}.ct-diff i{font-style:normal;color:#475569;display:inline-block;min-width:3.2em;user-select:none}
.ct-file{border:1px solid var(--line);border-radius:12px;padding:.6rem .75rem;margin-bottom:.6rem}
.ct-file summary{cursor:pointer;font-weight:700}
.ct-iss{font-size:.84rem;margin:.35rem 0}.ct-iss.err{color:#fca5a5}.ct-iss.warn{color:#fde68a}.ct-iss.ok{color:#86efac}
.ct-bar{position:sticky;bottom:0;display:flex;gap:.6rem;align-items:center;justify-content:flex-end;padding:.9rem 0;background:linear-gradient(transparent,var(--bg) 35%);z-index:5}
.ct-dirty{color:#fbbf24;font-size:.88rem;margin-right:auto}
.ct-prog{height:6px;border-radius:9px;background:rgba(255,255,255,.07);overflow:hidden;margin:.5rem 0}.ct-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2563eb,#7c3aed);transition:width .2s}
.ct-score{font:800 3.2rem system-ui;line-height:1}
.ct-pv{width:100%;height:70vh;border:1px solid var(--line);border-radius:12px;background:#fff}
.ct-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;font-size:.74rem;font-weight:700;background:rgba(255,255,255,.06);border:1px solid var(--line)}
.ct-pill.ok{color:#86efac;border-color:rgba(74,222,128,.4)}.ct-pill.bad{color:#fca5a5;border-color:rgba(248,113,113,.4)}.ct-pill.wait{color:#fde68a;border-color:rgba(251,191,36,.4)}
.ct-thumb{width:64px;height:48px;object-fit:contain;background:#020617;border-radius:7px;display:block}
`;
document.head.appendChild(css);

/* ================= small helpers ================= */
const gh = q => api('/api/gh?' + q);
const nf = n => Number(n || 0).toLocaleString('en-US');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const note = (msg) => { try { if (window.UI && typeof window.UI.notify === 'function') return window.UI.notify(msg); } catch (e) {} toast(msg); };
const decode = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
const encText = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encAttr = s => encText(s).replace(/"/g, '&quot;');
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const DASH = /[\u2013\u2014]/;
const countDash = s => (String(s).match(/[\u2013\u2014]/g) || []).length;
function fixDashes(s) {
    return String(s).replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, '$1-$2').replace(/\s+[\u2013\u2014]\s+/g, ', ').replace(/[\u2013\u2014]/g, '-');
}
const pageUrl = p => '/' + p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/\/$/, '');
const urlToFiles = u => { let p = u.replace(/^\/+|\/+$/g, ''); if (!p) return ['index.html']; return [p + '.html', p + '/index.html']; };
const isPublicPage = p => /\.html$/.test(p) && (/^[^/]+\.html$/.test(p) || /^(projects|blog)\/[^/]+\.html$/.test(p)) && !/^(admin|admin-fifi|test|message-sent|404)\.html$/.test(p);

/* ================= HTML source scanner (positions in the original string) ================= */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'param']);
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const TAG_RE = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
function nextTag(src, pos) {
    TAG_RE.lastIndex = pos;
    const m = TAG_RE.exec(src); if (!m) return null;
    if (m[0].charCodeAt(1) === 33) return { type: 'comment', start: m.index, end: TAG_RE.lastIndex, next: TAG_RE.lastIndex };
    const name = m[2].toLowerCase(), close = m[1] === '/';
    const t = { type: close ? 'close' : 'open', name, start: m.index, end: TAG_RE.lastIndex, attrs: m[3], selfc: !close && (VOID.has(name) || /\/\s*$/.test(m[3])) };
    t.next = t.end;
    if (!close && RAW.has(name)) { const rc = new RegExp('<\\/' + name + '\\s*>', 'ig'); rc.lastIndex = t.end; const c = rc.exec(src); t.next = c ? c.index : src.length; }
    return t;
}
function elementAt(src, start) {
    const o = nextTag(src, start); if (!o || o.start !== start || o.type !== 'open') return null;
    const base = { name: o.name, start, openEnd: o.end, open: src.slice(start, o.end) };
    if (o.selfc) return { ...base, innerStart: o.end, innerEnd: o.end, end: o.end };
    let d = 1, p = o.next;
    for (;;) {
        const t = nextTag(src, p); if (!t) return null; p = t.next;
        if (t.name !== o.name) continue;
        if (t.type === 'open' && !t.selfc) d++;
        else if (t.type === 'close' && --d === 0) return { ...base, innerStart: o.end, innerEnd: t.start, end: t.end };
    }
}
// all elements whose opening tag matches re (re must match from '<')
function findAll(src, re, from = 0, to = src.length) {
    const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); g.lastIndex = from;
    const out = []; let m;
    while ((m = g.exec(src)) && m.index < to) { const el = elementAt(src, m.index); if (el) out.push(el); if (g.lastIndex === m.index) g.lastIndex++; }
    return out;
}
const findOne = (src, re, from, to) => findAll(src, re, from, to)[0] || null;
// top-level child elements of a range, each with its directly preceding comment attached (bStart)
function children(src, a, b) {
    const out = []; let p = a, com = null;
    while (p < b) {
        const t = nextTag(src, p); if (!t || t.start >= b) break;
        if (t.type === 'comment') { com = com && !src.slice(com.end, t.start).trim() ? { start: com.start, end: t.end } : { start: t.start, end: t.end }; p = t.end; continue; }
        if (t.type === 'close') { p = t.end; continue; }
        const el = elementAt(src, t.start); if (!el || el.end > b) break;
        el.bStart = com && !src.slice(com.end, t.start).trim() ? com.start : t.start;
        out.push(el); com = null; p = el.end;
    }
    return out;
}
// visible text runs (skips tags and raw elements), with exact offsets
function textRuns(src, a, b) {
    const runs = []; let p = a;
    while (p < b) {
        const t = nextTag(src, p); const stop = t && t.start < b ? t.start : b;
        const txt = src.slice(p, stop);
        if (txt.trim()) { const l = txt.length - txt.trimStart().length, r = txt.length - txt.trimEnd().length; runs.push({ start: p + l, end: stop - r, raw: txt.slice(l, txt.length - r) }); }
        if (!t || t.start >= b) break;
        p = t.next;
        if (t.next !== t.end) { const c = nextTag(src, t.next); p = c ? c.end : b; }
    }
    return runs;
}
const splice = (s, a, b, ins) => s.slice(0, a) + ins + s.slice(b);
function spliceMany(s, edits) { edits.sort((x, y) => y.start - x.start); for (const e of edits) s = splice(s, e.start, e.end, e.text); return s; }
// attribute helpers on an opening tag string
function getAttr(tag, name) { const m = tag.match(new RegExp('\\s' + reEsc(name) + '\\s*=\\s*("([^"]*)"|\'([^\']*)\')', 'i')); return m ? decode(m[2] != null ? m[2] : m[3]) : null; }
function hasAttr(tag, name) { return new RegExp('\\s' + reEsc(name) + '(\\s|=|>|/)', 'i').test(tag); }
function setAttr(tag, name, val) {
    const re = new RegExp('(\\s' + reEsc(name) + '\\s*=\\s*)("[^"]*"|\'[^\']*\')', 'i');
    if (re.test(tag)) return tag.replace(re, (m, a) => a + '"' + encAttr(val) + '"');
    return tag.replace(/\s*(\/?)>$/, (m, sl) => ' ' + name + '="' + encAttr(val) + '"' + (sl ? ' /' : '') + '>');
}
function removeAttr(tag, name) { return tag.replace(new RegExp('\\s' + reEsc(name) + '(\\s*=\\s*("[^"]*"|\'[^\']*\'))?(?=[\\s/>])', 'i'), ''); }
const HID = 'display:none!important';
const isHidden = tag => hasAttr(tag, 'data-adm-hidden');
function hideTag(tag) {
    if (isHidden(tag)) return tag;
    const st = getAttr(tag, 'style');
    if (st != null) return setAttr(tag, 'style', HID + ';' + st).replace(/>$/, ' data-adm-hidden>');
    return tag.replace(/\s*>$/, ' style="' + HID + '" data-adm-hidden="s">');
}
function showTag(tag) {
    if (!isHidden(tag)) return tag;
    const own = getAttr(tag, 'data-adm-hidden') === 's';
    tag = removeAttr(tag, 'data-adm-hidden');
    if (own) return removeAttr(tag, 'style');
    const st = getAttr(tag, 'style') || '';
    return setAttr(tag, 'style', st.replace(HID + ';', '').replace(HID, ''));
}
const replaceOpen = (src, el, newOpen) => splice(src, el.start, el.openEnd, newOpen);
// move blocks: order = new order of block indexes; gaps between blocks stay in place
function reorder(src, blocks, order) {
    if (!blocks.length) return src;
    const segs = []; let p = blocks[0].bStart;
    blocks.forEach((b, i) => { segs.push(i ? src.slice(p, b.bStart) : ''); p = b.end; });
    const mid = order.map((bi, k) => segs[k] + src.slice(blocks[bi].bStart, blocks[bi].end)).join('');
    return src.slice(0, blocks[0].bStart) + mid + src.slice(blocks[blocks.length - 1].end);
}
const elText = (src, el) => decode(textRuns(src, el.innerStart, el.innerEnd).map(r => r.raw).join(' ')).replace(/\s+/g, ' ').trim();

/* ================= line diff (LCS) ================= */
function diffLines(a, b) {
    const A = a.split('\n'), B = b.split('\n');
    let s = 0; while (s < A.length && s < B.length && A[s] === B[s]) s++;
    let ea = A.length, eb = B.length; while (ea > s && eb > s && A[ea - 1] === B[eb - 1]) { ea--; eb--; }
    const x = A.slice(s, ea), y = B.slice(s, eb), n = x.length, m = y.length; let mid = [];
    if (n * m > 4e6) mid = x.map(l => ['-', l]).concat(y.map(l => ['+', l]));
    else {
        const W = m + 1, L = new Uint32Array((n + 1) * W);
        for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i * W + j] = x[i] === y[j] ? L[(i + 1) * W + j + 1] + 1 : Math.max(L[(i + 1) * W + j], L[i * W + j + 1]);
        let i = 0, j = 0;
        while (i < n && j < m) { if (x[i] === y[j]) { mid.push([' ', x[i]]); i++; j++; } else if (L[(i + 1) * W + j] >= L[i * W + j + 1]) mid.push(['-', x[i++]]); else mid.push(['+', y[j++]]); }
        while (i < n) mid.push(['-', x[i++]]); while (j < m) mid.push(['+', y[j++]]);
    }
    return A.slice(0, s).map(l => [' ', l]).concat(mid, A.slice(ea).map(l => [' ', l]));
}
function diffStats(ops) { let a = 0, d = 0; ops.forEach(o => { if (o[0] === '+') a++; else if (o[0] === '-') d++; }); return { a, d }; }
function renderDiff(ops, ctx = 3) {
    const keep = new Uint8Array(ops.length);
    ops.forEach((o, i) => { if (o[0] !== ' ') for (let k = Math.max(0, i - ctx); k <= Math.min(ops.length - 1, i + ctx); k++) keep[k] = 1; });
    let out = '', la = 0, lb = 0, skipped = false;
    const cut = l => l.length > 400 ? l.slice(0, 400) + ' …' : l;
    ops.forEach((o, i) => {
        if (o[0] !== '+') la++; if (o[0] !== '-') lb++;
        if (!keep[i]) { skipped = true; return; }
        if (skipped) { out += `<div class="s">@@ line ${la} @@</div>`; skipped = false; }
        const cls = o[0] === '+' ? 'a' : o[0] === '-' ? 'd' : 'c';
        out += `<div class="${cls}"><i>${o[0] === '+' ? lb : la}</i>${o[0]} ${esc(cut(o[1]))}</div>`;
    });
    return out || '<div class="c">No line changes.</div>';
}

/* ================= validation ================= */
const CONTAINERS = ['div', 'section', 'main', 'article', 'aside', 'header', 'footer', 'nav', 'ul', 'ol', 'li', 'a', 'p', 'span', 'script', 'style', 'table', 'form', 'button', 'details', 'figure', 'h1', 'h2', 'h3', 'h4', 'svg', 'template'];
function tagBalance(src) {
    const bal = {}; let p = 0;
    for (;;) { const t = nextTag(src, p); if (!t) break; p = t.next; if (t.type === 'comment' || t.selfc || !CONTAINERS.includes(t.name)) continue; bal[t.name] = (bal[t.name] || 0) + (t.type === 'open' ? 1 : -1); }
    return bal;
}
function inlineScripts(src) {
    const out = []; let p = 0;
    for (;;) { const t = nextTag(src, p); if (!t) break; p = t.next; if (t.type === 'open' && t.name === 'script' && t.next !== t.end) out.push({ type: (getAttr('<x' + t.attrs + '>', 'type') || '').toLowerCase(), code: src.slice(t.end, t.next), src: hasAttr('<x' + t.attrs + '>', 'src') }); }
    return out;
}
function validate(path, before, after) {
    const iss = [];
    if (/\.json$/i.test(path)) { try { JSON.parse(after); } catch (e) { iss.push(['err', 'JSON does not parse: ' + e.message]); } }
    if (/\.js$/i.test(path)) { try { new Function(after.replace(/^\s*module\.exports\s*=/m, 'var __x=')); } catch (e) { if (!/require|module|import|export/.test(e.message)) iss.push(['err', 'JavaScript syntax error: ' + e.message]); } }
    if (/\.html?$/i.test(path)) {
        const b0 = tagBalance(before || ''), b1 = tagBalance(after);
        const bad = Object.keys({ ...b0, ...b1 }).filter(k => (b0[k] || 0) !== (b1[k] || 0));
        if (bad.length) iss.push(['err', 'HTML balance changed for: ' + bad.map(k => '<' + k + '> ' + ((b1[k] || 0) - (b0[k] || 0) > 0 ? '+' : '') + ((b1[k] || 0) - (b0[k] || 0))).join(', ')]);
        const old = new Set(inlineScripts(before || '').map(s => s.code));
        inlineScripts(after).filter(s => !old.has(s.code) && !s.src).forEach(s => {
            if (/json/.test(s.type)) { try { JSON.parse(s.code); } catch (e) { iss.push(['err', 'Changed JSON script does not parse: ' + e.message]); } }
            else if (!s.type || /javascript/.test(s.type)) { if (/^\s*(import|export)\s/m.test(s.code)) return; try { new Function(s.code); } catch (e) { iss.push(['err', 'Changed inline script has a syntax error: ' + e.message]); } }
        });
    }
    return iss;
}

/* ================= modal (native fallback, works without window.UI) ================= */
function modal(html, { small } = {}) {
    const ov = document.createElement('div'); ov.className = 'ct-ov';
    ov.innerHTML = `<div class="ct-md${small ? ' sm' : ''}" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(ov);
    const close = () => ov.remove();
    ov.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    return { el: ov.firstChild, close };
}
function ask(title, msg, { ok = 'OK', danger, extra = '' } = {}) {
    return new Promise(res => {
        const m = modal(`<h3>${esc(title)}</h3><div class="mut">${msg}</div>${extra}<div class="ft"><button class="btn ghost" data-x>Cancel</button><button class="btn ${danger ? 'red' : ''}" data-ok>${esc(ok)}</button></div>`, { small: true });
        m.el.querySelector('[data-x]').onclick = () => { m.close(); res(false); };
        m.el.querySelector('[data-ok]').onclick = () => { const r = extra ? m.el : true; res(r); m.close(); };
        m.el.querySelector('[data-ok]').focus();
    });
}
function promptBox(title, label, value = '') {
    return new Promise(res => {
        const m = modal(`<h3>${esc(title)}</h3><label class="ct-f">${esc(label)}<input data-v value="${esc(value)}"></label><div class="ft"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-ok>OK</button></div>`, { small: true });
        const inp = m.el.querySelector('[data-v]'); inp.focus(); inp.select();
        m.el.querySelector('[data-x]').onclick = () => { m.close(); res(null); };
        const done = () => { res(inp.value); m.close(); };
        m.el.querySelector('[data-ok]').onclick = done; inp.onkeydown = e => { if (e.key === 'Enter') done(); };
    });
}

/* ================= file cache, tree, deploy ================= */
const FILES = new Map();
let TREE = null;
async function tree(force) { if (!TREE || force) TREE = await gh('op=tree'); return TREE; }
async function getFile(path, force) {
    if (!force && FILES.has(path)) return FILES.get(path);
    const f = await gh('op=file&path=' + encodeURIComponent(path));
    FILES.set(path, f); return f;
}
async function loadMany(paths, onProg, conc = 6) {
    const out = {}; let i = 0, done = 0;
    async function worker() { while (i < paths.length) { const p = paths[i++]; try { out[p] = await getFile(p); } catch (e) { out[p] = { error: e.message }; } done++; onProg && onProg(done, paths.length, p); } }
    await Promise.all(Array.from({ length: Math.min(conc, paths.length) }, worker));
    return out;
}
const progHtml = id => `<div class="ct-prog"><i id="${id}"></i></div><div class="mut" style="font-size:.8rem" id="${id}t"></div>`;
const setProg = (id, d, n, p) => { const b = $(id), t = $(id + 't'); if (b) b.style.width = (d / n * 100).toFixed(1) + '%'; if (t) t.textContent = `${d} / ${n} ${p ? '· ' + p : ''}`; };
async function watchDeploy(sha, el) {
    if (!el) return;
    el.innerHTML = '<span class="ct-pill wait">Deploying…</span>';
    for (let i = 0; i < 40; i++) {
        await sleep(i ? 6000 : 2500);
        if (!el.isConnected) return;
        try {
            const d = await gh('op=deploy&sha=' + encodeURIComponent(sha));
            if (d.state === 'success') { el.innerHTML = '<span class="ct-pill ok">Live on fardinraafi.com</span>'; note('Live!'); return; }
            if (d.state === 'failure' || d.state === 'error') { el.innerHTML = '<span class="ct-pill bad">Deploy failed</span>' + (d.url ? ` <a href="${esc(d.url)}" target="_blank" rel="noopener">logs</a>` : ''); return; }
        } catch (e) {}
    }
    el.innerHTML = '<span class="ct-pill">Check Vercel for status</span>';
}
async function ghReady(m) {
    try { await gh('op=status'); return true; }
    catch (e) {
        if (/GITHUB_TOKEN/.test(e.message)) { m.insertAdjacentHTML('beforeend', '<div class="card" style="border-color:rgba(251,191,36,.45)"><b>Publishing is off.</b><p class="mut">Add GITHUB_TOKEN in Vercel (see Pages &amp; content for the steps). These tools edit the real site files through GitHub.</p></div>'); return false; }
        throw e;
    }
}

/* ================= publish flow: diff, checks, dash fix, message, commit, live status, undo ================= */
// files: [{path, before, after}] text edits, [{path, b64, label}] new binary, [{path, delete:true}]
function publish(files, defMsg, statusEl) {
    return new Promise(resolve => {
        files = files.filter(f => f.delete || f.b64 != null || f.before !== f.after);
        if (!files.length) { note('Nothing changed'); return resolve(null); }
        if (files.length > 40) { alert('One commit can hold at most 40 files. Narrow your selection.'); return resolve(null); }
        const m = modal(`<h3>Review &amp; publish</h3><div id="ctPF"></div>
            <label class="ct-f" style="margin-top:.8rem">Commit message<input id="ctMsg" value="${esc(defMsg)}" maxlength="200"></label>
            <div class="ft"><span id="ctPS" class="mut" style="margin-right:auto;font-size:.85rem"></span><button class="btn ghost" data-x>Cancel</button><button class="btn" id="ctGo">Publish</button></div>`);
        const box = m.el.querySelector('#ctPF');
        let hasErr = false;
        function draw() {
            hasErr = false;
            box.innerHTML = files.map((f, i) => {
                if (f.delete) return `<div class="ct-file"><b>🗑 Delete</b> ${esc(f.path)}</div>`;
                if (f.b64 != null) return `<div class="ct-file"><b>➕ New file</b> ${esc(f.path)} <span class="mut">${nf(Math.round(f.b64.length * 0.75 / 1024))} KB ${esc(f.label || '')}</span></div>`;
                const ops = diffLines(f.before || '', f.after), st = diffStats(ops);
                const iss = validate(f.path, f.before, f.after);
                const added = ops.filter(o => o[0] === '+').map(o => o[1]).join('\n');
                const dashes = countDash(added) - countDash(ops.filter(o => o[0] === '-').map(o => o[1]).join('\n'));
                if (iss.some(x => x[0] === 'err')) hasErr = true;
                return `<details class="ct-file" ${files.length <= 3 ? 'open' : ''}><summary>${esc(f.path)} <span class="mut" style="font-weight:500">+${st.a} -${st.d} lines</span></summary>
                    ${iss.map(x => `<div class="ct-iss ${x[0]}">${x[0] === 'err' ? '✕' : '!'} ${esc(x[1])}</div>`).join('') || '<div class="ct-iss ok">✓ Checks passed</div>'}
                    ${dashes > 0 ? `<div class="ct-iss warn">! ${dashes} new em/en dash${dashes > 1 ? 'es' : ''} in this edit. <button class="btn ghost sm" data-fix="${i}">Replace with commas and hyphens</button></div>` : ''}
                    <div class="ct-diff">${renderDiff(ops)}</div></details>`;
            }).join('');
            box.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => {
                const f = files[+b.dataset.fix];
                f.after = diffLines(f.before || '', f.after).filter(o => o[0] !== '-').map(o => o[0] === '+' ? fixDashes(o[1]) : o[1]).join('\n');
                draw();
            });
            m.el.querySelector('#ctGo').disabled = hasErr;
            m.el.querySelector('#ctPS').textContent = hasErr ? 'Fix the errors above before publishing.' : files.length + ' file' + (files.length > 1 ? 's' : '') + ' in one commit';
        }
        draw();
        m.el.querySelector('[data-x]').onclick = () => { m.close(); resolve(null); };
        m.el.querySelector('#ctGo').onclick = async () => {
            const go = m.el.querySelector('#ctGo'); go.disabled = true; go.textContent = 'Checking…';
            try {
                // conflict check: did any file change on GitHub since we loaded it?
                const text = files.filter(f => !f.delete && f.b64 == null && FILES.has(f.path));
                const changed = [];
                await Promise.all(text.map(async f => { const cur = await gh('op=file&path=' + encodeURIComponent(f.path)); if (cur.sha !== FILES.get(f.path).sha) changed.push(f.path); }));
                if (changed.length && !confirm('These files changed on GitHub since you opened them:\n\n' + changed.join('\n') + '\n\nPublishing will overwrite those changes. Continue?')) { go.disabled = false; go.textContent = 'Publish'; return; }
                go.textContent = 'Publishing…';
                const payload = files.map(f => f.delete ? { path: f.path, delete: true } : f.b64 != null ? { path: f.path, b64: f.b64 } : { path: f.path, content: f.after });
                const msg = m.el.querySelector('#ctMsg').value.trim() || defMsg;
                const r = await api('/api/gh', { method: 'POST', body: JSON.stringify({ op: 'commit', files: payload, message: msg }) });
                files.forEach(f => { if (f.after != null) FILES.set(f.path, { path: f.path, content: f.after, sha: null }); else FILES.delete(f.path); });
                // refresh shas in the background
                files.filter(f => f.after != null).forEach(f => getFile(f.path, true).catch(() => {}));
                m.close(); note('Published. Deploying…');
                if (statusEl) {
                    statusEl.innerHTML = '<span></span> <button class="btn ghost sm" data-undo>↩ Undo this publish</button>';
                    watchDeploy(r.sha, statusEl.firstChild);
                    statusEl.querySelector('[data-undo]').onclick = async () => {
                        if (!(await ask('Undo publish?', 'This puts the files back exactly as they were before, in a new commit.', { ok: 'Undo', danger: true }))) return;
                        const back = files.filter(f => !(f.delete && f.before == null)).map(f => f.b64 != null ? { path: f.path, delete: true } : { path: f.path, content: f.before });
                        const u = await api('/api/gh', { method: 'POST', body: JSON.stringify({ op: 'commit', files: back, message: 'Undo: ' + msg }) });
                        files.forEach(f => FILES.delete(f.path));
                        note('Undone'); statusEl.innerHTML = '<span></span>'; watchDeploy(u.sha, statusEl.firstChild);
                        route();
                    };
                }
                resolve({ sha: r.sha, files });
            } catch (e) { alert(e.message); go.disabled = false; go.textContent = 'Publish'; }
        };
    });
}
function historyPanel(el, path) {
    el.innerHTML = '<p class="mut">Loading history…</p>';
    gh('op=history&n=20&path=' + encodeURIComponent(path)).then(h => {
        el.innerHTML = `<div class="card"><b>History of ${esc(path)}</b><table><tbody>${h.commits.map((c, i) => `<tr><td>${esc(c.msg)}<div class="mut" style="font-size:.78rem">${fmt(c.t)} · ${esc(c.by)}</div></td><td class="r">${i ? `<button class="btn ghost sm" data-rv="${esc(c.sha)}">↩ Restore</button>` : '<span class="ct-pill ok">current</span>'}</td></tr>`).join('')}</tbody></table><div id="ctHs"></div></div>`;
        el.querySelectorAll('[data-rv]').forEach(b => b.onclick = async () => {
            if (!(await ask('Restore this version?', esc(path) + ' goes back to this version and is live in about a minute.', { ok: 'Restore' }))) return;
            b.disabled = true;
            const r = await api('/api/gh', { method: 'POST', body: JSON.stringify({ op: 'revert', path, sha: b.dataset.rv }) });
            FILES.delete(path); note('Restored'); watchDeploy(r.sha, el.querySelector('#ctHs'));
        });
    }).catch(e => { el.innerHTML = `<div class="card err">${esc(e.message)}</div>`; });
}

/* ================= reusable bits for structured editors ================= */
function counter(n, lo, hi) { const cls = !n ? 'bad' : n >= lo && n <= hi ? 'ok' : (n >= lo * 0.8 && n <= hi * 1.15) ? 'mid' : 'bad'; return `<span class="ct-c ${cls}">${n} / ${lo}-${hi}</span>`; }
// sortable list with drag handles + up/down; onMove(from, to)
function sortable(listEl, onMove) {
    let from = null;
    listEl.querySelectorAll('[data-idx]').forEach(it => {
        it.draggable = true;
        it.addEventListener('dragstart', e => { from = +it.dataset.idx; it.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(from)); } catch (x) {} });
        it.addEventListener('dragend', () => it.classList.remove('drag'));
        it.addEventListener('dragover', e => { e.preventDefault(); });
        it.addEventListener('drop', e => { e.preventDefault(); const to = +it.dataset.idx; if (from != null && from !== to) onMove(from, to); from = null; });
    });
    listEl.querySelectorAll('[data-up],[data-dn]').forEach(b => b.onclick = e => { e.stopPropagation(); const i = +(b.dataset.up || b.dataset.dn); const to = b.dataset.up != null ? i - 1 : i + 1; if (to >= 0 && to < listEl.querySelectorAll('[data-idx]').length) onMove(i, to); });
}
const moveArr = (arr, from, to) => { const a = arr.slice(); const [x] = a.splice(from, 1); a.splice(to, 0, x); return a; };
function runsEditor(src, a, b, key) {
    return textRuns(src, a, b).map((r, i) => { const v = decode(r.raw).replace(/\s+/g, ' '); return `<label class="ct-f"><span>Text ${i + 1}</span>${v.length > 70 ? `<textarea rows="2" data-run="${key}:${i}">${esc(v)}</textarea>` : `<input data-run="${key}:${i}" value="${esc(v)}">`}</label>`; }).join('');
}
function applyRun(src, a, b, idx, val) {
    const r = textRuns(src, a, b)[idx]; if (!r) return src;
    if (decode(r.raw).replace(/\s+/g, ' ') === val) return src;
    return splice(src, r.start, r.end, encText(val));
}

/* ================= shared editor shell for single-file structured editors ================= */
async function fileShell(m, path, title, sub, tabs, renderTab) {
    m.innerHTML = head(title, `<a class="btn ghost sm" href="${pageUrl(path)}" target="_blank" rel="noopener">View page ↗</a><button class="btn ghost sm" id="ctReload">↻ Reload</button>`);
    if (!(await ghReady(m))) return null;
    const f = await getFile(path, true);
    const S = { path, orig: f.content, src: f.content, tab: tabs[0][0] };
    m.insertAdjacentHTML('beforeend', `<p class="mut" style="margin:-.6rem 0 .9rem">${sub}</p><div class="ct-tabs">${tabs.map(t => `<button data-t="${t[0]}">${t[1]}</button>`).join('')}<button data-t="_preview">👁 Preview</button><button data-t="_history">🕘 History</button></div>
        <div id="ctBody"></div><div class="ct-bar"><span class="ct-dirty" id="ctDirty"></span><span id="ctLive"></span><button class="btn ghost" id="ctDiscard">Discard</button><button class="btn" id="ctPub">Review &amp; publish</button></div>`);
    const body = m.querySelector('#ctBody');
    S.mark = () => { m.querySelector('#ctDirty').textContent = S.src !== S.orig ? '● Unsaved changes (not live yet)' : ''; };
    S.set = (nsrc) => { if (nsrc == null || nsrc === S.src) return; S.src = nsrc; S.mark(); };
    S.redraw = () => {
        m.querySelectorAll('.ct-tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === S.tab));
        if (S.tab === '_preview') { body.innerHTML = '<iframe class="ct-pv" sandbox="allow-same-origin allow-scripts" title="Preview"></iframe>'; body.querySelector('iframe').srcdoc = S.src.replace(/<head>/i, '<head><base href="/' + path.replace(/[^/]+$/, '') + '">'); return; }
        if (S.tab === '_history') return historyPanel(body, path);
        renderTab(S, body);
    };
    leaveGuard = () => S.src !== S.orig;
    m.querySelectorAll('.ct-tabs button').forEach(b => b.onclick = () => { S.tab = b.dataset.t; S.redraw(); });
    m.querySelector('#ctReload').onclick = async () => { if (S.src !== S.orig && !(await ask('Reload?', 'Your unsaved changes will be lost.', { ok: 'Reload', danger: true }))) return; FILES.delete(path); leaveGuard = null; route(); };
    m.querySelector('#ctDiscard').onclick = async () => { if (S.src === S.orig || await ask('Discard changes?', 'Throw away all unsaved edits on this page?', { ok: 'Discard', danger: true })) { S.src = S.orig; S.extraFiles = []; S.mark(); S.redraw(); } };
    m.querySelector('#ctPub').onclick = async () => {
        const files = [{ path, before: S.orig, after: S.src }].concat(S.extraFiles || []);
        const r = await publish(files, S.msg ? S.msg() : 'Update ' + title, m.querySelector('#ctLive'));
        if (r) { S.orig = S.src = r.files[0].after != null && r.files[0].path === path ? r.files[0].after : S.src; S.extraFiles = []; S.mark(); S.redraw(); }
    };
    S.mark(); S.redraw();
    return S;
}

/* ================= 1. Homepage manager ================= */
function homeModel(src) {
    const main = findOne(src, /<main\b/);
    const hero = findOne(src, /<section\b[^>]*class="[^"]*\bhero-section\b/);
    const blocks = main ? children(src, main.innerStart, main.innerEnd) : [];
    return { main, hero, blocks };
}
function blockLabel(src, b) {
    const id = getAttr(b.open, 'id'), al = getAttr(b.open, 'aria-label'), cls = (getAttr(b.open, 'class') || '').split(/\s+/)[0];
    const h = findOne(src, /<h[12]\b/, b.innerStart, b.innerEnd);
    const ht = h ? elText(src, h).slice(0, 60) : '';
    const c = b.bStart < b.start ? (src.slice(b.bStart, b.start).match(/<!--\s*=*\s*([^=\n-][^\n]*?)\s*=*\s*-->|<!--[\s=]*\n\s*([^\n=]+)/) || []) : [];
    const com = (c[1] || c[2] || '').trim();
    return { title: ht || al || com || id || cls || '<' + b.name + '>', meta: '<' + b.name + '>' + (id ? ' #' + id : '') + (cls ? ' .' + cls : '') };
}
VIEWS.home = async (m) => {
    await fileShell(m, 'index.html', 'Homepage manager', 'Structured edits to index.html. Only the exact text you change is touched; the rest of the file stays byte for byte the same.',
        [['hero', '✨ Hero & badges'], ['stats', '🔢 Stats'], ['sites', "🌐 Websites I've built"], ['tedx', '🎤 TEDx card'], ['sections', '↕ Sections']],
        (S, body) => {
            const src = S.src;
            const hm = homeModel(src);
            S.msg = () => 'Homepage: update ' + ({ hero: 'hero', stats: 'stats', sites: 'website cards', tedx: 'TEDx card', sections: 'section order' }[S.tab] || 'content');
            const bindRuns = (getRange) => body.querySelectorAll('[data-run]').forEach(inp => inp.onchange = () => {
                const [key, idx] = inp.dataset.run.split(':'); const rg = getRange(key, S.src); if (!rg) return;
                S.set(applyRun(S.src, rg[0], rg[1], +idx, inp.value.replace(/\s+/g, ' ').trim())); inp.classList.add('ct-ch');
            });
            if (S.tab === 'hero') {
                if (!hm.hero) { body.innerHTML = '<div class="card err">Hero section not found.</div>'; return; }
                const H = s => { const h = findOne(s, /<section\b[^>]*class="[^"]*\bhero-section\b/); return h; };
                const parts = s => { const h = H(s); if (!h) return {}; return {
                    h1: findOne(s, /<h1\b/, h.innerStart, h.innerEnd), intro: findOne(s, /<p\b[^>]*class="[^"]*\bhero-intro\b/, h.innerStart, h.innerEnd),
                    status: findOne(s, /<span\b[^>]*id="live-status-text"/, h.innerStart, h.innerEnd), badges: findAll(s, /<div\b[^>]*class="[^"]*\bhero-badge\b/, h.innerStart, h.innerEnd) }; };
                const P = parts(src);
                const card = (key, label, el) => el ? `<div class="card"><b>${label}</b>${runsEditor(src, el.innerStart, el.innerEnd, key)}</div>` : '';
                body.innerHTML = `<div class="ct-g2"><div>${card('h1', 'Headline (h1)', P.h1)}${card('intro', 'Subtitle', P.intro)}${card('status', 'Status pill', P.status)}</div>
                    <div class="card"><b>Floating badges</b> <span class="mut" style="font-size:.8rem">e.g. 340K+ organic views</span>${(P.badges || []).map((b, i) => `<div style="border-top:1px solid var(--line);padding-top:.5rem;margin-top:.5rem"><div class="ct-row" style="justify-content:space-between"><small class="mut">Badge ${i + 1}${isHidden(b.open) ? ' (hidden)' : ''}</small><button class="btn ghost sm" data-bh="${i}">${isHidden(b.open) ? 'Show' : 'Hide'}</button></div>${runsEditor(src, b.innerStart, b.innerEnd, 'b' + i)}</div>`).join('')}</div></div>`;
                bindRuns((key, s) => { const p = parts(s); const el = key[0] === 'b' && key !== 'h1' ? p.badges[+key.slice(1)] : p[key]; return el ? [el.innerStart, el.innerEnd] : null; });
                body.querySelectorAll('[data-bh]').forEach(btn => btn.onclick = () => { const b = parts(S.src).badges[+btn.dataset.bh]; S.set(replaceOpen(S.src, b, isHidden(b.open) ? showTag(b.open) : hideTag(b.open))); S.redraw(); });
            } else if (S.tab === 'stats') {
                const stats = findAll(src, /<(\w+)\b[^>]*\sdata-count="/);
                const rows = stats.map((el, i) => {
                    const lab = nextTag(src, el.end); const le = lab && lab.type === 'open' ? elementAt(src, lab.start) : null;
                    const ctx = (() => { const before = src.slice(0, el.start); const k = before.lastIndexOf('<section'); const sec = k > -1 ? elementAt(src, k) : null; return sec ? blockLabel(src, { ...sec, bStart: sec.start }).title : ''; })();
                    return `<tr data-i="${i}"><td><small class="mut">${esc(ctx)}</small><div>${le ? esc(elText(src, le)) : ''}</div></td>
                        <td><input data-k="data-prefix" value="${esc(getAttr(el.open, 'data-prefix') || '')}" style="width:60px"></td>
                        <td><input data-k="data-count" value="${esc(getAttr(el.open, 'data-count') || '')}" style="width:100px"></td>
                        <td><input data-k="data-suffix" value="${esc(getAttr(el.open, 'data-suffix') || '')}" style="width:70px"></td>
                        <td><input data-k="data-decimals" value="${esc(getAttr(el.open, 'data-decimals') || '')}" style="width:60px" placeholder="0"></td>
                        <td>${le ? `<input data-lab value="${esc(elText(src, le))}">` : ''}</td><td class="mut" data-out>${esc(elText(src, el))}</td></tr>`;
                }).join('');
                body.innerHTML = `<div class="card"><b>Animated numbers</b> <span class="mut" style="font-size:.82rem">(every element with data-count; the number counts up on scroll and the static text is the fallback)</span>
                    <table class="ct-tbl"><thead><tr><th>Where</th><th>Prefix</th><th>Number</th><th>Suffix</th><th>Decimals</th><th>Label</th><th>Shows</th></tr></thead><tbody>${rows}</tbody></table></div>`;
                body.querySelectorAll('tr[data-i]').forEach(tr => {
                    const i = +tr.dataset.i;
                    tr.querySelectorAll('[data-k]').forEach(inp => inp.onchange = () => {
                        const el = findAll(S.src, /<(\w+)\b[^>]*\sdata-count="/)[i];
                        const v = k => (tr.querySelector(`[data-k="${k}"]`).value || '').trim();
                        const cnt = v('data-count'), dec = v('data-decimals');
                        if (!/^-?\d+(\.\d+)?$/.test(cnt)) { note('Number must be numeric, like 340 or 5.2'); inp.value = getAttr(el.open, inp.dataset.k) || ''; return; }
                        if (dec && !/^\d$/.test(dec)) { note('Decimals must be 0 to 9'); return; }
                        let open = el.open;
                        ['data-prefix', 'data-count', 'data-suffix', 'data-decimals'].forEach(k => { const val = v(k); const had = getAttr(open, k); if (val) { if (had !== val) open = setAttr(open, k, val); } else if (had != null) open = removeAttr(open, k); });
                        const shown = v('data-prefix') + (dec ? Number(cnt).toFixed(+dec) : cnt) + v('data-suffix');
                        const inner = S.src.slice(el.innerStart, el.innerEnd);
                        let ns = S.src;
                        if (decode(inner.trim()) !== shown) ns = splice(ns, el.innerStart, el.innerEnd, encText(shown));
                        ns = splice(ns, el.start, el.openEnd, open);
                        S.set(ns); inp.classList.add('ct-ch'); tr.querySelector('[data-out]').textContent = shown;
                    });
                    const lab = tr.querySelector('[data-lab]');
                    if (lab) lab.onchange = () => {
                        const el = findAll(S.src, /<(\w+)\b[^>]*\sdata-count="/)[i]; const t = nextTag(S.src, el.end); const le = elementAt(S.src, t.start);
                        S.set(applyRun(S.src, le.innerStart, le.innerEnd, 0, lab.value.trim())); lab.classList.add('ct-ch');
                    };
                });
            } else if (S.tab === 'sites') {
                const grid = s => { const sec = findOne(s, /<section\b[^>]*id="websites"/); const g = sec && findOne(s, /<div\b[^>]*class="[^"]*\bwk-grid\b/, sec.innerStart, sec.innerEnd); return g ? children(s, g.innerStart, g.innerEnd) : null; };
                const head0 = s => { const sec = findOne(s, /<section\b[^>]*id="websites"/); return sec && findOne(s, /<div\b[^>]*class="[^"]*\bwk-head\b/, sec.innerStart, sec.innerEnd); };
                const cards = grid(src);
                if (!cards) { body.innerHTML = '<div class="card err">The "Websites I\'ve built" grid was not found.</div>'; return; }
                const hd = head0(src);
                body.innerHTML = (hd ? `<div class="card"><b>Section heading</b>${runsEditor(src, hd.innerStart, hd.innerEnd, 'head')}</div>` : '') + `<div class="ct-list" id="ctCards">${cards.map((c, i) => {
                    const img = findOne(src, /<img\b/, c.innerStart, c.innerEnd);
                    return `<div class="ct-it${isHidden(c.open) ? ' off' : ''}" data-idx="${i}" style="grid-template-columns:auto 1fr;align-items:start"><span class="h" title="Drag to reorder">⠿</span><div>
                        <div class="ct-row" style="justify-content:space-between"><b>${esc(elText(src, findOne(src, /<h3\b/, c.innerStart, c.innerEnd) || c).slice(0, 60))}</b><div class="ct-acts"><button class="btn ghost sm" data-up="${i}">↑</button><button class="btn ghost sm" data-dn="${i}">↓</button><button class="btn ghost sm" data-dup="${i}">Duplicate</button><button class="btn ghost sm" data-hide="${i}">${isHidden(c.open) ? 'Show' : 'Hide'}</button><button class="btn ghost sm" data-del="${i}">Delete</button></div></div>
                        <div class="ct-g2"><label class="ct-f">Link<input data-href="${i}" value="${esc(getAttr(c.open, 'href') || '')}"></label>${img ? `<label class="ct-f">Screenshot<input data-img="${i}" value="${esc(getAttr(img.open, 'src') || '')}"></label>` : ''}</div>
                        ${img ? `<label class="ct-f">Screenshot alt text<input data-alt="${i}" value="${esc(getAttr(img.open, 'alt') || '')}"></label>` : ''}
                        <details><summary class="mut" style="cursor:pointer">All text on this card</summary>${runsEditor(src, c.innerStart, c.innerEnd, 'c' + i)}</details></div></div>`;
                }).join('')}</div>`;
                bindRuns((key, s) => { if (key === 'head') { const h = head0(s); return h && [h.innerStart, h.innerEnd]; } const c = grid(s)[+key.slice(1)]; return c && [c.innerStart, c.innerEnd]; });
                const L = body.querySelector('#ctCards');
                sortable(L, (from, to) => { const cs = grid(S.src); S.set(reorder(S.src, cs, moveArr(cs.map((_, k) => k), from, to))); S.redraw(); });
                L.querySelectorAll('[data-href]').forEach(inp => inp.onchange = () => { const c = grid(S.src)[+inp.dataset.href]; S.set(replaceOpen(S.src, c, setAttr(c.open, 'href', inp.value.trim()))); inp.classList.add('ct-ch'); });
                const imgAttr = (k, attr) => L.querySelectorAll(`[data-${k}]`).forEach(inp => inp.onchange = () => { const c = grid(S.src)[+inp.dataset[k]]; const img = findOne(S.src, /<img\b/, c.innerStart, c.innerEnd); S.set(replaceOpen(S.src, img, setAttr(img.open, attr, inp.value.trim()))); inp.classList.add('ct-ch'); });
                imgAttr('img', 'src'); imgAttr('alt', 'alt');
                L.querySelectorAll('[data-hide]').forEach(b => b.onclick = () => { const c = grid(S.src)[+b.dataset.hide]; S.set(replaceOpen(S.src, c, isHidden(c.open) ? showTag(c.open) : hideTag(c.open))); S.redraw(); });
                L.querySelectorAll('[data-dup]').forEach(b => b.onclick = () => { const c = grid(S.src)[+b.dataset.dup]; const indent = (S.src.slice(0, c.start).match(/[ \t]*$/) || [''])[0]; S.set(splice(S.src, c.end, c.end, '\n' + indent + S.src.slice(c.start, c.end))); S.redraw(); note('Card duplicated. Edit its text below.'); });
                L.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
                    if (!(await ask('Delete this card?', 'It is removed from index.html when you publish.', { ok: 'Delete', danger: true }))) return;
                    const c = grid(S.src)[+b.dataset.del]; let a = c.bStart; while (a > 0 && /[ \t]/.test(S.src[a - 1])) a--; if (S.src[a - 1] === '\n') a--;
                    S.set(splice(S.src, a, c.end, '')); S.redraw();
                });
            } else if (S.tab === 'tedx') {
                const T = s => { const t = findOne(s, /<div\b[^>]*id="txfHome"/); return t && findOne(s, /<div\b[^>]*class="[^"]*\btxf-body\b/, t.innerStart, t.innerEnd); };
                const tb = T(src);
                if (!tb) { body.innerHTML = '<div class="card err">TEDx feature card not found.</div>'; return; }
                const badge = s => findOne(s, /<span\b[^>]*class="[^"]*\btxf-badge\b/);
                const bg = badge(src);
                body.innerHTML = `<div class="ct-g2"><div class="card"><b>TEDx feature card text</b>${runsEditor(src, tb.innerStart, tb.innerEnd, 't')}</div><div class="card"><b>Image badge</b>${bg ? runsEditor(src, bg.innerStart, bg.innerEnd, 'bg') : '<p class="mut">No badge</p>'}<p class="mut" style="font-size:.82rem">Link buttons keep their URLs; change those in the Code tab of Pages if needed.</p></div></div>`;
                bindRuns((key, s) => { const e = key === 't' ? T(s) : badge(s); return e && [e.innerStart, e.innerEnd]; });
            } else if (S.tab === 'sections') {
                const bl = hm.blocks;
                body.innerHTML = `<div class="card"><b>Homepage sections, top to bottom</b><p class="mut" style="font-size:.84rem;margin:.2rem 0 .7rem">Drag or use the arrows to move whole blocks. Hidden blocks stay in the file with display:none, so you can show them again any time.</p>
                    <div class="ct-list" id="ctSecs">${bl.map((b, i) => { const l = blockLabel(src, b); const lines = src.slice(b.bStart, b.end).split('\n').length; return `<div class="ct-it${isHidden(b.open) ? ' off' : ''}" data-idx="${i}"><span class="h" title="Drag">⠿</span><div><b>${esc(l.title)}</b><br><small>${esc(l.meta)} · ${lines} lines${isHidden(b.open) ? ' · hidden' : ''}</small></div><div class="ct-acts"><button class="btn ghost sm" data-up="${i}">↑</button><button class="btn ghost sm" data-dn="${i}">↓</button><button class="btn ghost sm" data-hide="${i}">${isHidden(b.open) ? 'Show' : 'Hide'}</button></div></div>`; }).join('')}</div></div>`;
                const L = body.querySelector('#ctSecs');
                sortable(L, (from, to) => { const b = homeModel(S.src).blocks; S.set(reorder(S.src, b, moveArr(b.map((_, k) => k), from, to))); S.redraw(); });
                L.querySelectorAll('[data-hide]').forEach(btn => btn.onclick = () => { const b = homeModel(S.src).blocks[+btn.dataset.hide]; S.set(replaceOpen(S.src, b, isHidden(b.open) ? showTag(b.open) : hideTag(b.open))); S.redraw(); });
            }
        });
};

/* ================= image helpers (WebP, never crop, keep aspect) ================= */
async function toWebp(file, maxSide, q = 0.82) {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const s = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * s), h = Math.round(bmp.height * s);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', q));
    if (!blob || blob.type !== 'image/webp') throw new Error('This browser cannot make WebP images. Use Chrome or Edge.');
    const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
    return { b64, w, h, url: URL.createObjectURL(blob), size: blob.size };
}
function dropZone(el, onFiles) {
    const inp = el.querySelector('input[type=file]');
    el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('on'); });
    el.addEventListener('dragleave', () => el.classList.remove('on'));
    el.addEventListener('drop', e => { e.preventDefault(); el.classList.remove('on'); onFiles([...e.dataTransfer.files].filter(f => /^image\//.test(f.type))); });
    if (inp) inp.onchange = () => { onFiles([...inp.files]); inp.value = ''; };
}
async function referencesTo(names, progId) {
    const t = await tree();
    const paths = t.files.map(f => f.path).filter(p => /\.(html|js|json|md)$/.test(p) && !/^admin/.test(p));
    const got = await loadMany(paths, (d, n) => progId && setProg(progId, d, n));
    const hits = [];
    Object.entries(got).forEach(([p, f]) => { if (f.content) names.forEach(nm => { if (f.content.includes(nm)) hits.push(p + ' uses ' + nm); }); });
    return hits;
}

/* ================= 2. Gallery manager ================= */
const GAL_RE = /(const\s+galleryItems\s*=\s*\[)([\s\S]*?)(\n([ \t]*)\];)/;
function parseGallery(src) {
    const m = src.match(GAL_RE); if (!m) return null;
    const items = []; const re = /\{\s*id:\s*(\d+)\s*,\s*text:\s*"((?:[^"\\]|\\.)*)"\s*(?:,\s*alt:\s*"((?:[^"\\]|\\.)*)"\s*)?(,\s*hidden:\s*true\s*)?\}/g; let x;
    while ((x = re.exec(m[2]))) items.push({ id: +x[1], text: JSON.parse('"' + x[2] + '"'), alt: x[3] != null ? JSON.parse('"' + x[3] + '"') : '', hidden: !!x[4] });
    const ind = (m[2].match(/\n([ \t]*)\{/) || [, m[4] + '    '])[1];
    return { items, ind, m };
}
const jstr = s => JSON.stringify(String(s)).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
function writeGallery(src, items) {
    const g = parseGallery(src);
    const body = '\n' + items.map(it => `${g.ind}{ id: ${it.id}, text: ${jstr(it.text)}${it.alt ? ', alt: ' + jstr(it.alt) : ''}${it.hidden ? ', hidden: true' : ''} }`).join(',\n');
    let out = src.replace(GAL_RE, (all, a, b, c) => a + body + c);
    // make the page respect hidden/alt only when needed (one-time surgical patches)
    if (items.some(i => i.hidden) && !/galleryItems\.filter\(/.test(out)) out = out.replace('galleryItems.forEach(', 'galleryItems.filter(i => !i.hidden).forEach(');
    if (items.some(i => i.alt)) out = out.replace("Portfolio: ${item.text.replace(/\"/g, '&quot;')}\" data-caption", "Portfolio: ${(item.alt || item.text).replace(/\"/g, '&quot;')}\" data-caption");
    return out;
}
VIEWS.galleryadm = async (m) => {
    const S0 = { pending: [] };
    await fileShell(m, 'gallery.html', 'Gallery manager', 'Photos come from the galleryItems list in gallery.html (full image in gallery/, thumbnail in gallery/thumb/). Uploads are converted to WebP in your browser, never cropped.',
        [['grid', '🖼 Photos']], (S, body) => {
            S.extraFiles = S.extraFiles || [];
            const g = parseGallery(S.src);
            if (!g) { body.innerHTML = '<div class="card err">Could not find the galleryItems list in gallery.html.</div>'; return; }
            const altOk = S.src.includes("(item.alt || item.text)") || S.src.includes("Portfolio: ${item.text.replace(/\"/g, '&quot;')}\" data-caption");
            const newIds = new Set(S.extraFiles.filter(f => f.b64).map(f => +((f.path.match(/gallery_(\d+)\.webp$/) || [])[1])));
            S.msg = () => 'Gallery: update photos' + (S.extraFiles.some(f => f.b64) ? ' and add ' + S.extraFiles.filter(f => f.b64 && !/thumb/.test(f.path)).length + ' new' : '');
            body.innerHTML = `<div class="ct-drop" id="ctDrop"><b>Drop photos here</b> or <label style="color:#93C5FD;cursor:pointer;text-decoration:underline">choose files<input type="file" accept="image/*" multiple hidden></label><div class="mut" style="font-size:.8rem">Full size up to 1600px and a 640px thumbnail, WebP, aspect ratio kept. <label><input type="checkbox" id="ctTop" checked style="width:auto"> add to the top</label></div><div id="ctUp"></div></div>
                <p class="mut" style="font-size:.84rem">${g.items.length} photos · ${g.items.filter(i => i.hidden).length} hidden. Drag to reorder. The caption is shown on hover${altOk ? '; alt text defaults to the caption' : ''}.</p>
                <div class="ct-gal" id="ctGal">${g.items.map((it, i) => {
                    const pend = S0.pending.find(p => p.id === it.id);
                    return `<div class="ct-gi${it.hidden ? ' off' : ''}${newIds.has(it.id) ? ' new' : ''}" data-idx="${i}"><img src="${pend ? pend.url : '/gallery/thumb/gallery_' + it.id + '.webp'}" alt="" loading="lazy">
                    <textarea data-cap="${i}" placeholder="Caption">${esc(it.text)}</textarea>${altOk ? `<input data-alt="${i}" placeholder="Alt text (optional)" value="${esc(it.alt)}" style="font-size:.8rem;padding:6px 8px">` : ''}
                    <div class="ct-acts"><small class="mut">#${it.id}${newIds.has(it.id) ? ' new' : ''}</small><span><button class="btn ghost sm" data-up="${i}" title="Move up">↑</button><button class="btn ghost sm" data-dn="${i}" title="Move down">↓</button><button class="btn ghost sm" data-hide="${i}">${it.hidden ? 'Show' : 'Hide'}</button><button class="btn ghost sm" data-del="${i}">Delete</button></span></div></div>`;
                }).join('')}</div>`;
            const save = items => { S.set(writeGallery(S.src, items)); };
            const G = body.querySelector('#ctGal');
            sortable(G, (from, to) => { save(moveArr(parseGallery(S.src).items, from, to)); S.redraw(); });
            G.querySelectorAll('[data-cap]').forEach(t => t.onchange = () => { const it = parseGallery(S.src).items; it[+t.dataset.cap].text = t.value.replace(/\s+/g, ' ').trim(); save(it); t.classList.add('ct-ch'); });
            G.querySelectorAll('[data-alt]').forEach(t => t.onchange = () => { const it = parseGallery(S.src).items; it[+t.dataset.alt].alt = t.value.replace(/\s+/g, ' ').trim(); save(it); t.classList.add('ct-ch'); });
            G.querySelectorAll('[data-hide]').forEach(b => b.onclick = () => { const it = parseGallery(S.src).items; it[+b.dataset.hide].hidden = !it[+b.dataset.hide].hidden; save(it); S.redraw(); });
            G.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
                const it = parseGallery(S.src).items; const x = it[+b.dataset.del];
                const r = await ask('Remove photo #' + x.id + '?', 'It is taken out of the gallery list.', { ok: 'Remove', danger: true, extra: `<label class="ct-row" style="margin-top:.7rem;font-size:.88rem"><input type="checkbox" data-files style="width:auto"> Also delete gallery_${x.id}.webp and its thumbnail from the repo</label>` });
                if (!r) return;
                const delFiles = r.querySelector('[data-files]').checked;
                if (newIds.has(x.id)) S.extraFiles = S.extraFiles.filter(f => !f.path.endsWith('/gallery_' + x.id + '.webp'));
                else if (delFiles) {
                    const pm = modal(`<h3>Checking other pages…</h3>${progHtml('ctRefP')}`, { small: true });
                    const hits = (await referencesTo(['gallery_' + x.id + '.webp'], 'ctRefP')).filter(h => !h.startsWith('gallery.html'));
                    pm.close();
                    if (hits.length && !(await ask('This image is used elsewhere', esc(hits.join('\n')).replace(/\n/g, '<br>') + '<br><br>Delete the files anyway? Those pages would show a broken image.', { ok: 'Delete anyway', danger: true }))) { /* keep files */ }
                    else S.extraFiles.push({ path: 'gallery/gallery_' + x.id + '.webp', delete: true }, { path: 'gallery/thumb/gallery_' + x.id + '.webp', delete: true });
                }
                it.splice(+b.dataset.del, 1); save(it); S.redraw();
            });
            dropZone(body.querySelector('#ctDrop'), async files => {
                if (!files.length) return;
                const up = body.querySelector('#ctUp'); const top = body.querySelector('#ctTop').checked;
                const t = await tree().catch(() => ({ files: [] }));
                let next = Math.max(0, ...parseGallery(S.src).items.map(i => i.id), ...t.files.map(f => +((f.path.match(/^gallery\/gallery_(\d+)\.webp$/) || [])[1] || 0)), ...[...newIds]) + 1;
                const add = [];
                for (const [k, f] of files.entries()) {
                    up.textContent = `Converting ${k + 1} of ${files.length}…`;
                    try {
                        const full = await toWebp(f, 1600), th = await toWebp(f, 640);
                        const id = next++;
                        S.extraFiles.push({ path: 'gallery/gallery_' + id + '.webp', b64: full.b64, label: full.w + 'x' + full.h }, { path: 'gallery/thumb/gallery_' + id + '.webp', b64: th.b64, label: th.w + 'x' + th.h });
                        S0.pending.push({ id, url: th.url });
                        add.push({ id, text: f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '), alt: '', hidden: false });
                    } catch (e) { note(e.message); }
                }
                const it = parseGallery(S.src).items; save(top ? add.concat(it) : it.concat(add)); S.mark(); S.redraw();
                note(add.length + ' photo' + (add.length === 1 ? '' : 's') + ' ready. Write captions, then publish.');
            });
        });
};

/* ================= 3a. Certificates manager ================= */
const CERT_RE = /(const\s+CERTS\s*=\s*)(\[[\s\S]*?\])(\s*(?:\.filter\(c => !c\.hidden\))?\s*;)/;
function parseCerts(src) { const m = src.match(CERT_RE); if (!m) return null; try { return JSON.parse(m[2]); } catch (e) { return null; } }
function writeCerts(src, arr) {
    const any = arr.some(c => c.hidden);
    return src.replace(CERT_RE, (all, a, b, c) => a + JSON.stringify(arr) + (any ? '.filter(c => !c.hidden);' : c.replace('.filter(c => !c.hidden)', '')));
}
const CATS = [['ai', 'AI & Tech'], ['mkt', 'Marketing & Business'], ['lead', 'Leadership & Career'], ['vol', 'Volunteering & Events']];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const certDate = s => { const m = String(s || '').match(/^(\w{3}) (\d{4})$/); return m ? +m[2] * 12 + MONTHS.indexOf(m[1]) : -1; };
VIEWS.certsadm = async (m) => {
    const pend = {};
    await fileShell(m, 'certificates.html', 'Certificates manager', 'Edits the CERTS list in certificates.html. Images live in certs/ (full) and certs/thumb/ (640px); new uploads are converted to WebP.',
        [['list', '🎓 Certificates']], (S, body) => {
            S.extraFiles = S.extraFiles || [];
            const arr = parseCerts(S.src);
            if (!arr) { body.innerHTML = '<div class="card err">Could not read the CERTS list in certificates.html.</div>'; return; }
            S.msg = () => 'Certificates: update list';
            const q = (S.q || '').toLowerCase();
            body.innerHTML = `<div class="ct-row" style="margin-bottom:.7rem"><input id="ctQ" placeholder="Search ${arr.length} certificates…" value="${esc(S.q || '')}" style="max-width:320px"><button class="btn sm" id="ctAdd">＋ Add certificate</button><button class="btn ghost sm" id="ctSort">Sort newest first</button><span class="mut" style="font-size:.82rem">${arr.filter(c => c.hidden).length} hidden</span></div>
                <div class="ct-list" id="ctL">${arr.map((c, i) => (!q || (c.name + ' ' + c.issuer).toLowerCase().includes(q)) ? `<div class="ct-it${c.hidden ? ' off' : ''}" data-idx="${i}"><span class="h">⠿</span><div class="ct-row" style="flex-wrap:nowrap"><img class="ct-thumb" src="${c.img ? (pend[c.img] || '/certs/thumb/cert-' + c.img + '.webp') : ''}" alt="" loading="lazy"><div><b>${esc(c.name)}</b><br><small>${esc(c.issuer)} · ${esc(c.issued || 'no date')} · ${esc((CATS.find(k => k[0] === c.cat) || ['', c.cat])[1])}${c.hidden ? ' · hidden' : ''}</small></div></div>
                    <div class="ct-acts"><button class="btn ghost sm" data-up="${i}">↑</button><button class="btn ghost sm" data-dn="${i}">↓</button><button class="btn ghost sm" data-ed="${i}">Edit</button><button class="btn ghost sm" data-hide="${i}">${c.hidden ? 'Show' : 'Hide'}</button><button class="btn ghost sm" data-del="${i}">Delete</button></div></div>` : '').join('')}</div>`;
            body.querySelector('#ctQ').oninput = e => { S.q = e.target.value; const pos = e.target.selectionStart; S.redraw(); const n = body.querySelector('#ctQ'); n.focus(); n.setSelectionRange(pos, pos); };
            const L = body.querySelector('#ctL');
            const save = a => S.set(writeCerts(S.src, a));
            sortable(L, (f, t) => { save(moveArr(parseCerts(S.src), f, t)); S.redraw(); });
            body.querySelector('#ctSort').onclick = () => { const a = parseCerts(S.src).map((c, i) => [c, i]); a.sort((x, y) => (certDate(y[0].issued) - certDate(x[0].issued)) || x[1] - y[1]); save(a.map(x => x[0])); S.redraw(); };
            L.querySelectorAll('[data-hide]').forEach(b => b.onclick = () => { const a = parseCerts(S.src); const c = a[+b.dataset.hide]; if (c.hidden) delete c.hidden; else c.hidden = true; save(a); S.redraw(); });
            L.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { const a = parseCerts(S.src); if (!(await ask('Delete certificate?', esc(a[+b.dataset.del].name) + ' is removed from the page. The image files stay in the repo.', { ok: 'Delete', danger: true }))) return; a.splice(+b.dataset.del, 1); save(a); S.redraw(); });
            const form = (c, idx) => {
                const md = modal(`<h3>${idx == null ? 'Add certificate' : 'Edit certificate'}</h3><div class="ct-g2">
                    <label class="ct-f" style="grid-column:1/-1">Name<input data-f="name" value="${esc(c.name || '')}"></label>
                    <label class="ct-f">Issuer<input data-f="issuer" value="${esc(c.issuer || '')}"></label>
                    <label class="ct-f">Issued (like Sep 2026)<input data-f="issued" value="${esc(c.issued || '')}" placeholder="Mon YYYY"></label>
                    <label class="ct-f">Verify link<input data-f="url" value="${esc(c.url || '')}" placeholder="https://"></label>
                    <label class="ct-f">Category<select data-f="cat">${CATS.map(k => `<option value="${k[0]}"${c.cat === k[0] ? ' selected' : ''}>${k[1]}</option>`).join('')}</select></label>
                    <div class="ct-drop" style="grid-column:1/-1;margin:0" id="ctCd">${c.img ? `<img class="ct-thumb" style="margin:0 auto .4rem;width:120px;height:90px" src="${pend[c.img] || '/certs/thumb/cert-' + c.img + '.webp'}" alt="">` : ''}<b>${c.img ? 'Replace image' : 'Certificate image'}</b>: drop or <label style="color:#93C5FD;cursor:pointer;text-decoration:underline">choose<input type="file" accept="image/*" hidden></label><div class="mut" id="ctCdS" style="font-size:.8rem"></div></div></div>
                    <div class="ft"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-ok>Save to list</button></div>`);
                let img = null;
                dropZone(md.el.querySelector('#ctCd'), async files => { if (!files[0]) return; md.el.querySelector('#ctCdS').textContent = 'Converting…'; try { img = { full: await toWebp(files[0], 1600), th: await toWebp(files[0], 640) }; md.el.querySelector('#ctCdS').textContent = 'Ready: ' + img.th.w + 'x' + img.th.h + ' thumbnail'; } catch (e) { md.el.querySelector('#ctCdS').textContent = e.message; } });
                md.el.querySelector('[data-x]').onclick = md.close;
                md.el.querySelector('[data-ok]').onclick = async () => {
                    const v = k => md.el.querySelector(`[data-f="${k}"]`).value.trim();
                    if (!v('name') || !v('issuer')) return note('Name and issuer are required');
                    if (v('issued') && certDate(v('issued')) < 0) return note('Use a date like Sep 2026');
                    if (v('url') && !/^https?:\/\//.test(v('url'))) return note('Link must start with https://');
                    const a = parseCerts(S.src);
                    const base = idx == null ? {} : a[idx];
                    const out = { ...base, name: v('name'), issuer: v('issuer'), issued: v('issued'), url: v('url'), cat: v('cat') };
                    if (img) {
                        const t = await tree().catch(() => ({ files: [] }));
                        const n = out.img && idx != null ? out.img : Math.max(0, ...a.map(x => +x.img || 0), ...t.files.map(f => +((f.path.match(/^certs\/cert-(\d+)\.webp$/) || [])[1] || 0)), ...Object.keys(pend).map(Number)) + 1;
                        S.extraFiles = S.extraFiles.filter(f => !f.path.endsWith('/cert-' + n + '.webp') && f.path !== 'certs/cert-' + n + '.webp');
                        S.extraFiles.push({ path: 'certs/cert-' + n + '.webp', b64: img.full.b64, label: img.full.w + 'x' + img.full.h }, { path: 'certs/thumb/cert-' + n + '.webp', b64: img.th.b64, label: img.th.w + 'x' + img.th.h });
                        out.img = n; out.w = img.th.w; out.h = img.th.h; pend[n] = img.th.url;
                    }
                    if (idx == null) a.unshift(out); else a[idx] = out;
                    save(a); md.close(); S.mark(); S.redraw();
                };
            };
            body.querySelector('#ctAdd').onclick = () => form({ cat: 'ai' }, null);
            L.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => form(parseCerts(S.src)[+b.dataset.ed], +b.dataset.ed));
        });
};

/* ================= 3b. Projects manager ================= */
const PF = { // field locators inside a card (regex with one capture group, d flag for offsets)
    link: [/<a\b[^>]*class="work-thumb"[^>]*\shref="([^"]*)"/d, 'attr'], img: [/<img\b[^>]*\ssrc="([^"]*)"/d, 'attr'], alt: [/<img\b[^>]*\salt="([^"]*)"/d, 'attr'],
    badge: [/<span class="work-badge">([^<]*)<\/span>/d, 'text'], tags: [/<div class="work-tags">([\s\S]*?)<\/div>/d, 'tags'], title: [/<h2>([\s\S]*?)<\/h2>/d, 'text'], desc: [/<p>([\s\S]*?)<\/p>/d, 'text'],
    btnHref: [/<div class="work-actions">\s*<a\s+href="([^"]*)"/d, 'attr'], btn: [/<div class="work-actions">\s*<a\b[^>]*>([^<]*)<\/a>/d, 'text']
};
const PLABEL = { title: 'Title', desc: 'Description', badge: 'Badge', tags: 'Tags (comma separated)', link: 'Card link', btn: 'Button text', btnHref: 'Button link', img: 'Image path', alt: 'Image alt text' };
function projCards(src) { const g = findOne(src, /<section\b[^>]*class="work-grid"/); return g ? children(src, g.innerStart, g.innerEnd) : null; }
function projGet(src, c) {
    const s = src.slice(c.start, c.end), o = {};
    for (const k in PF) { const m = PF[k][0].exec(s); if (!m) { o[k] = null; continue; } o[k] = PF[k][1] === 'tags' ? [...m[1].matchAll(/<span>([^<]*)<\/span>/g)].map(x => decode(x[1])).join(', ') : decode(m[1]).replace(/\s+/g, ' ').trim(); }
    return o;
}
function projSet(src, c, k, val) {
    const s = src.slice(c.start, c.end); const m = PF[k][0].exec(s); if (!m) return src;
    const [a, b] = m.indices[1];
    const ins = PF[k][1] === 'attr' ? encAttr(val) : PF[k][1] === 'tags' ? val.split(',').map(t => t.trim()).filter(Boolean).map(t => '<span>' + encText(t) + '</span>').join('') : encText(val);
    return splice(src, c.start + a, c.start + b, ins);
}
function projNew(o, ind) {
    const i1 = ind + '    ', i2 = i1 + '    ', i3 = i2 + '    ';
    return `<article class="glass-card work-card reveal">
${i1}<a class="work-thumb" href="${encAttr(o.link)}">
${i2}<img src="${encAttr(o.img)}" alt="${encAttr(o.alt)}" width="1200" height="750" loading="lazy" decoding="async">
${i2}<span class="work-badge">${encText(o.badge)}</span>
${i1}</a>
${i1}<div class="work-body">
${i2}<div class="work-tags">${o.tags.split(',').map(t => t.trim()).filter(Boolean).map(t => '<span>' + encText(t) + '</span>').join('')}</div>
${i2}<h2>${encText(o.title)}</h2>
${i2}<p>${encText(o.desc)}</p>
${i2}<div class="work-actions">
${i3}<a href="${encAttr(o.btnHref)}" class="work-btn primary">${encText(o.btn)}</a>
${i2}</div>
${i1}</div>
${ind}</article>`;
}
VIEWS.projadm = async (m) => {
    await fileShell(m, 'projects/index.html', 'Projects manager', 'Edits the project cards in projects/index.html. Each field is changed in place, so the card markup keeps its formatting.',
        [['list', '🧰 Projects']], (S, body) => {
            S.extraFiles = S.extraFiles || [];
            const cards = projCards(S.src);
            if (!cards) { body.innerHTML = '<div class="card err">Could not find the work-grid section.</div>'; return; }
            S.msg = () => 'Projects: update cards';
            body.innerHTML = `<div class="ct-row" style="margin-bottom:.7rem"><button class="btn sm" id="ctAdd">＋ Add project</button><span class="mut" style="font-size:.82rem">Drag to reorder. The "More cooking" card is fixed at the end.</span></div>
                <div class="ct-list" id="ctL">${cards.map((c, i) => { const isCard = /\bwork-card\b/.test(getAttr(c.open, 'class') || ''); const o = isCard ? projGet(S.src, c) : null;
                    return `<div class="ct-it${isHidden(c.open) ? ' off' : ''}" data-idx="${i}"><span class="h">⠿</span><div class="ct-row" style="flex-wrap:nowrap">${o && o.img ? `<img class="ct-thumb" src="${esc(o.img)}" alt="">` : ''}<div><b>${esc(o ? o.title : elText(S.src, c).slice(0, 50))}</b><br><small>${esc(o ? (o.badge || '') + ' · ' + (o.link || '') : 'placeholder card')}${isHidden(c.open) ? ' · hidden' : ''}</small></div></div>
                    <div class="ct-acts"><button class="btn ghost sm" data-up="${i}">↑</button><button class="btn ghost sm" data-dn="${i}">↓</button>${o ? `<button class="btn ghost sm" data-ed="${i}">Edit</button>` : ''}<button class="btn ghost sm" data-hide="${i}">${isHidden(c.open) ? 'Show' : 'Hide'}</button>${o ? `<button class="btn ghost sm" data-del="${i}">Delete</button>` : ''}</div></div>`; }).join('')}</div>`;
            const L = body.querySelector('#ctL');
            sortable(L, (f, t) => { const cs = projCards(S.src); S.set(reorder(S.src, cs, moveArr(cs.map((_, k) => k), f, t))); S.redraw(); });
            L.querySelectorAll('[data-hide]').forEach(b => b.onclick = () => { const c = projCards(S.src)[+b.dataset.hide]; S.set(replaceOpen(S.src, c, isHidden(c.open) ? showTag(c.open) : hideTag(c.open))); S.redraw(); });
            L.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
                if (!(await ask('Delete project card?', 'The card is removed from projects/index.html. The tool page itself stays.', { ok: 'Delete', danger: true }))) return;
                const c = projCards(S.src)[+b.dataset.del]; let a = c.bStart; while (a > 0 && /[ \t]/.test(S.src[a - 1])) a--; while (S.src[a - 1] === '\n' && S.src[a - 2] === '\n') a--; if (S.src[a - 1] === '\n') a--;
                S.set(splice(S.src, a, c.end, '')); S.redraw();
            });
            const form = (idx) => {
                const o = idx == null ? { title: '', desc: '', badge: 'New · Free tool', tags: '', link: '/projects/', btn: 'Open it ↗', btnHref: '/projects/', img: '/misc_img/work/', alt: '' } : projGet(S.src, projCards(S.src)[idx]);
                const md = modal(`<h3>${idx == null ? 'Add project' : 'Edit project'}</h3><div class="ct-g2">${Object.keys(PLABEL).map(k => o[k] == null ? '' : `<label class="ct-f"${k === 'desc' ? ' style="grid-column:1/-1"' : ''}>${PLABEL[k]}${k === 'desc' ? `<textarea data-f="${k}" rows="3">${esc(o[k])}</textarea>` : `<input data-f="${k}" value="${esc(o[k])}">`}</label>`).join('')}
                    <div class="ct-drop" style="grid-column:1/-1;margin:0" id="ctPd"><b>Upload a cover image</b> (optional): drop or <label style="color:#93C5FD;cursor:pointer;text-decoration:underline">choose<input type="file" accept="image/*" hidden></label><div class="mut" id="ctPdS" style="font-size:.8rem">Saved as WebP in misc_img/work/, max 1200px wide.</div></div></div>
                    <div class="ft"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-ok>Save</button></div>`);
                let up = null;
                dropZone(md.el.querySelector('#ctPd'), async files => { if (!files[0]) return; try { up = await toWebp(files[0], 1200); const slug = (md.el.querySelector('[data-f=title]').value || files[0].name).toLowerCase().replace(/\.[a-z]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project'; md.el.querySelector('[data-f=img]').value = '/misc_img/work/' + slug + '.webp'; md.el.querySelector('#ctPdS').textContent = 'Ready: ' + up.w + 'x' + up.h; } catch (e) { md.el.querySelector('#ctPdS').textContent = e.message; } });
                md.el.querySelector('[data-x]').onclick = md.close;
                md.el.querySelector('[data-ok]').onclick = () => {
                    const v = {}; md.el.querySelectorAll('[data-f]').forEach(i => v[i.dataset.f] = i.value.replace(/\s+/g, ' ').trim());
                    if (!v.title) return note('Title is required');
                    if (up) { if (!/^\/misc_img\/work\/[\w-]+\.webp$/.test(v.img)) return note('Image path must look like /misc_img/work/name.webp'); S.extraFiles = S.extraFiles.filter(f => f.path !== v.img.slice(1)); S.extraFiles.push({ path: v.img.slice(1), b64: up.b64, label: up.w + 'x' + up.h }); }
                    if (idx == null) {
                        const cs = projCards(S.src); const first = cs[0]; const ind = (S.src.slice(0, first.start).match(/[ \t]*$/) || [''])[0];
                        S.set(splice(S.src, first.bStart, first.bStart, projNew(v, ind) + '\n\n' + ind));
                    } else {
                        let s = S.src; for (const k of Object.keys(PF)) { if (v[k] == null || v[k] === o[k]) continue; const c = projCards(s)[idx]; s = projSet(s, c, k, v[k]); }
                        S.set(s);
                    }
                    md.close(); S.mark(); S.redraw();
                };
            };
            body.querySelector('#ctAdd').onclick = () => form(null);
            L.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => form(+b.dataset.ed));
        });
};

/* ================= 5. Site-wide Find & Replace ================= */
VIEWS.replace = async (m) => {
    m.innerHTML = head('Find &amp; replace', '');
    if (!(await ghReady(m))) return;
    m.insertAdjacentHTML('beforeend', `<div class="card"><div class="ct-g2"><label class="ct-f">Find<input id="frF" placeholder="Text to find"></label><label class="ct-f">Replace with<input id="frR" placeholder="New text (can be empty)"></label></div>
        <div class="ct-row"><label class="ct-row" style="font-size:.86rem"><input type="checkbox" id="frC" style="width:auto"> Match case</label><label class="ct-row" style="font-size:.86rem"><input type="checkbox" id="frW" style="width:auto"> Whole word</label><label class="ct-row" style="font-size:.86rem"><input type="checkbox" id="frX" style="width:auto"> Regex</label>
        <label class="ct-row" style="font-size:.86rem"><input type="checkbox" id="frA" style="width:auto"> Include admin and test pages</label><span style="flex:1"></span><button class="btn" id="frGo">Search all files</button></div>
        <div id="frP"></div></div><div id="frOut"></div><div class="ct-bar"><span class="ct-dirty" id="frSel"></span><span id="ctLive"></span><button class="btn" id="frPub" disabled>Review &amp; replace</button></div>`);
    let found = [];
    const build = () => {
        const f = $('frF').value; if (!f) return null;
        let pat = $('frX').checked ? f : reEsc(f); if ($('frW').checked) pat = '\\b' + pat + '\\b';
        try { return new RegExp(pat, 'g' + ($('frC').checked ? '' : 'i')); } catch (e) { note('Invalid regex: ' + e.message); return null; }
    };
    const selCount = () => { const n = $('frOut').querySelectorAll('[data-m]:checked').length; $('frSel').textContent = n ? n + ' match' + (n > 1 ? 'es' : '') + ' selected' : ''; $('frPub').disabled = !n; };
    $('frGo').onclick = async () => {
        const re = build(); if (!re) return;
        $('frP').innerHTML = progHtml('frPr'); $('frOut').innerHTML = '';
        const t = await tree();
        const paths = t.files.map(x => x.path).filter(p => /\.(html|md|json)$/i.test(p) && ($('frA').checked || !/^(admin|admin-fifi|test)\.html$/.test(p)));
        const got = await loadMany(paths, (d, n, p) => setProg('frPr', d, n, p));
        found = [];
        for (const p of paths) {
            const f = got[p]; if (!f || !f.content) continue; const s = f.content; re.lastIndex = 0; let x; const ms = [];
            while ((x = re.exec(s))) { if (!x[0].length) { re.lastIndex++; continue; } ms.push({ i: x.index, len: x[0].length, txt: x[0], groups: x }); if (ms.length > 500) break; }
            if (ms.length) found.push({ path: p, ms });
        }
        const total = found.reduce((a, f) => a + f.ms.length, 0);
        $('frPr' + 't').textContent = `${total} match${total === 1 ? '' : 'es'} in ${found.length} file${found.length === 1 ? '' : 's'} (searched ${paths.length})`;
        $('frOut').innerHTML = found.map((f, fi) => `<div class="card"><div class="ct-row" style="justify-content:space-between"><b>${esc(f.path)}</b><label class="ct-row" style="font-size:.84rem"><input type="checkbox" data-all="${fi}" checked style="width:auto"> all ${f.ms.length}</label></div>
            ${f.ms.map((x, mi) => { const s = FILES.get(f.path).content; const a = Math.max(0, x.i - 70), b = Math.min(s.length, x.i + x.len + 70); const line = s.slice(0, x.i).split('\n').length;
                return `<label class="ct-row" style="align-items:flex-start;flex-wrap:nowrap"><input type="checkbox" data-m="${fi}:${mi}" checked style="width:auto;margin-top:.6rem"><div class="ct-m" style="flex:1"><span class="mut">line ${line}: </span>${esc(s.slice(a, x.i))}<mark>${esc(x.txt)}</mark>${esc(s.slice(x.i + x.len, b))}</div></label>`; }).join('')}</div>`).join('') || '<div class="card mut">No matches.</div>';
        $('frOut').querySelectorAll('[data-all]').forEach(c => c.onchange = () => { $('frOut').querySelectorAll(`[data-m^="${c.dataset.all}:"]`).forEach(x => x.checked = c.checked); selCount(); });
        $('frOut').querySelectorAll('[data-m]').forEach(c => c.onchange = selCount);
        selCount();
    };
    $('frF').onkeydown = e => { if (e.key === 'Enter') $('frGo').click(); };
    $('frPub').onclick = async () => {
        const rep = $('frR').value, rx = $('frX').checked;
        const files = [];
        found.forEach((f, fi) => {
            const sel = f.ms.filter((x, mi) => $('frOut').querySelector(`[data-m="${fi}:${mi}"]`).checked); if (!sel.length) return;
            const before = FILES.get(f.path).content;
            const after = spliceMany(before, sel.map(x => ({ start: x.i, end: x.i + x.len, text: rx ? x.txt.replace(new RegExp(build().source, build().flags.replace('g', '')), rep) : rep })));
            files.push({ path: f.path, before, after });
        });
        const r = await publish(files, `Replace "${$('frF').value.slice(0, 40)}" with "${rep.slice(0, 40)}" in ${files.length} file${files.length > 1 ? 's' : ''}`, $('ctLive'));
        if (r) { $('frOut').innerHTML = '<div class="card">Done. Search again to confirm.</div>'; found = []; selCount(); }
    };
};

/* ================= 6. Bulk SEO editor ================= */
const SEO_TAGS = { title: ['Title', 30, 60], desc: ['Meta description', 120, 160], ogt: ['og:title', 20, 70], ogd: ['og:description', 60, 200] };
const SEO_RE = { desc: /<meta\b[^>]*\bname="description"[^>]*>/i, ogt: /<meta\b[^>]*\bproperty="og:title"[^>]*>/i, ogd: /<meta\b[^>]*\bproperty="og:description"[^>]*>/i };
function seoRead(src) {
    const o = {}; const t = src.match(/<title>([\s\S]*?)<\/title>/i); o.title = t ? decode(t[1]).trim() : null;
    for (const k in SEO_RE) { const m = src.match(SEO_RE[k]); o[k] = m ? getAttr(m[0], 'content') : null; }
    return o;
}
function seoWrite(src, k, val) {
    if (k === 'title') {
        const t = /<title>([\s\S]*?)<\/title>/i.exec(src);
        if (t) return splice(src, t.index + 7, t.index + 7 + t[1].length, encText(val));
        return src.replace(/(<head[^>]*>)/i, `$1\n    <title>${encText(val)}</title>`);
    }
    const m = SEO_RE[k].exec(src);
    if (m) return splice(src, m.index, m.index + m[0].length, setAttr(m[0], 'content', val));
    const tag = k === 'desc' ? `<meta name="description" content="${encAttr(val)}">` : `<meta property="${k === 'ogt' ? 'og:title' : 'og:description'}" content="${encAttr(val)}">`;
    const anchor = /<\/title>[^\n]*\n|<meta\b[^>]*charset[^>]*>[^\n]*\n/i.exec(src);
    if (anchor) { const at = anchor.index + anchor[0].length; const ind = (src.slice(src.lastIndexOf('\n', anchor.index) + 1).match(/^[ \t]*/) || [''])[0]; return splice(src, at, at, ind + tag + '\n'); }
    return src.replace(/(<head[^>]*>)/i, `$1\n    ${tag}`);
}
async function loadPages(progId) {
    const t = await tree();
    const paths = t.files.map(f => f.path).filter(isPublicPage);
    return { paths, got: await loadMany(paths, (d, n, p) => progId && setProg(progId, d, n, p)) };
}
function seoIssues(o) { let n = 0; for (const k in SEO_TAGS) { const v = o[k]; const [, lo, hi] = SEO_TAGS[k]; if (!v || v.length < lo || v.length > hi) n++; } return n; }
VIEWS.bulkseo = async (m) => {
    m.innerHTML = head('Bulk SEO editor', '<button class="btn ghost sm" id="bsRe">↻ Reload</button>');
    if (!(await ghReady(m))) return;
    m.insertAdjacentHTML('beforeend', `<div id="bsP">${progHtml('bsPr')}</div><div id="bsT"></div><div class="ct-bar"><span class="ct-dirty" id="bsD"></span><span id="ctLive"></span><label class="ct-row" style="font-size:.84rem"><input type="checkbox" id="bsTw" style="width:auto"> also update matching twitter:* tags</label><button class="btn" id="bsPub">Review &amp; publish</button></div>`);
    $('bsRe').onclick = () => { FILES.clear(); route(); };
    const { paths, got } = await loadPages('bsPr');
    $('bsP').innerHTML = '';
    const rows = paths.filter(p => got[p] && got[p].content).map(p => ({ path: p, orig: got[p].content, data: seoRead(got[p].content), edit: {} }));
    leaveGuard = () => rows.some(r => Object.keys(r.edit).length);
    const flt = () => ($('bsQ') || {}).value || '';
    function draw() {
        const q = flt().toLowerCase(), only = ($('bsO') || {}).checked;
        const list = rows.filter(r => (!q || r.path.includes(q)) && (!only || seoIssues({ ...r.data, ...r.edit })));
        $('bsT').innerHTML = `<div class="ct-row" style="margin-bottom:.6rem"><input id="bsQ" placeholder="Filter pages…" value="${esc(q)}" style="max-width:260px"><label class="ct-row" style="font-size:.86rem"><input type="checkbox" id="bsO" ${only ? 'checked' : ''} style="width:auto"> only pages with issues</label><span class="mut" style="font-size:.82rem">${rows.length} public pages · green is in range, yellow is close, red needs work</span></div>
        <div class="card" style="overflow:auto"><table class="ct-tbl"><thead><tr><th style="min-width:150px">Page</th>${Object.values(SEO_TAGS).map(s => `<th style="min-width:220px">${s[0]}</th>`).join('')}</tr></thead><tbody>${list.map(r => `<tr data-p="${esc(r.path)}"><td><b>${esc(pageUrl(r.path))}</b><br><small class="mut">${esc(r.path)}</small></td>${Object.keys(SEO_TAGS).map(k => {
            const v = k in r.edit ? r.edit[k] : r.data[k]; const [, lo, hi] = SEO_TAGS[k];
            return `<td><textarea data-k="${k}" rows="${k === 'desc' || k === 'ogd' ? 3 : 2}" class="${k in r.edit ? 'ct-ch' : ''}" placeholder="${r.data[k] == null ? 'missing, type to add' : ''}">${esc(v || '')}</textarea><span data-c>${counter((v || '').length, lo, hi)}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;
        $('bsQ').oninput = () => { const pos = $('bsQ').selectionStart; draw(); $('bsQ').focus(); $('bsQ').setSelectionRange(pos, pos); };
        $('bsO').onchange = draw;
        $('bsT').querySelectorAll('tr[data-p] textarea').forEach(ta => ta.oninput = () => {
            const r = rows.find(x => x.path === ta.closest('tr').dataset.p), k = ta.dataset.k, v = ta.value.replace(/\s*\n\s*/g, ' ');
            if (v === (r.data[k] || '')) delete r.edit[k]; else r.edit[k] = v;
            ta.classList.toggle('ct-ch', k in r.edit);
            ta.nextElementSibling.innerHTML = counter(v.length, SEO_TAGS[k][1], SEO_TAGS[k][2]);
            mark();
        });
    }
    const mark = () => { const n = rows.filter(r => Object.keys(r.edit).length).length; $('bsD').textContent = n ? '● ' + n + ' page' + (n > 1 ? 's' : '') + ' changed' : ''; };
    draw(); mark();
    $('bsPub').onclick = async () => {
        const tw = $('bsTw').checked;
        const files = rows.filter(r => Object.keys(r.edit).length).map(r => {
            let s = r.orig;
            for (const k in r.edit) {
                s = seoWrite(s, k, r.edit[k]);
                if (tw && (k === 'ogt' || k === 'ogd')) { const re = new RegExp('<meta\\b[^>]*\\bname="twitter:' + (k === 'ogt' ? 'title' : 'description') + '"[^>]*>', 'i'); const x = re.exec(s); if (x) s = splice(s, x.index, x.index + x[0].length, setAttr(x[0], 'content', r.edit[k])); }
            }
            return { path: r.path, before: r.orig, after: s };
        });
        const res = await publish(files, 'SEO: update titles and descriptions on ' + files.length + ' page' + (files.length > 1 ? 's' : ''), $('ctLive'));
        if (res) { res.files.forEach(f => { const r = rows.find(x => x.path === f.path); r.orig = f.after; r.data = seoRead(f.after); r.edit = {}; }); draw(); mark(); }
    };
};

/* ================= 7. Alt-text auditor ================= */
const WEAK = /^(image|img|photo|picture|pic|screenshot|untitled|logo|icon|banner|thumbnail|graphic|placeholder|\d+)$/i;
function altScan(path, src) {
    const out = []; let p = 0;
    for (;;) {
        const t = nextTag(src, p); if (!t) break; p = t.next;
        if (t.type !== 'open' || t.name !== 'img') continue;
        const tag = src.slice(t.start, t.end); const s = getAttr(tag, 'src') || '';
        if (/\$\{|\{\{/.test(tag)) continue;
        const alt = getAttr(tag, 'alt'); const hiddenCtx = /aria-hidden="true"/.test(src.slice(Math.max(0, t.start - 220), t.start)) || /role="presentation"/.test(tag);
        let why = null, sev = 'bad';
        if (alt == null) why = 'missing alt';
        else if (!alt.trim()) { if (hiddenCtx) continue; why = 'empty (decorative?)'; sev = 'info'; }
        else if (WEAK.test(alt.trim())) why = 'generic word';
        else if (/\.(jpe?g|png|webp|gif|svg|avif)$/i.test(alt.trim()) || /^(img|dsc|pxl|screenshot)[_ -]?\d/i.test(alt.trim())) why = 'looks like a file name';
        else if (alt.trim().length < 5) why = 'too short';
        if (why) out.push({ path, start: t.start, end: t.end, tag, src: s, alt: alt || '', why, sev });
    }
    return out;
}
let ALT_LAST = null, SEO_LAST = null;
VIEWS.alts = async (m) => {
    m.innerHTML = head('Alt-text auditor', '<button class="btn ghost sm" id="atRe">↻ Rescan</button>');
    if (!(await ghReady(m))) return;
    m.insertAdjacentHTML('beforeend', `<div id="atP">${progHtml('atPr')}</div><div id="atT"></div><div class="ct-bar"><span class="ct-dirty" id="atD"></span><span id="ctLive"></span><button class="btn" id="atPub">Review &amp; publish</button></div>`);
    $('atRe').onclick = () => { FILES.clear(); route(); };
    const { paths, got } = await loadPages('atPr'); $('atP').innerHTML = '';
    let items = []; paths.forEach(p => { if (got[p] && got[p].content) items = items.concat(altScan(p, got[p].content)); });
    ALT_LAST = { bad: items.filter(i => i.sev === 'bad').length, info: items.filter(i => i.sev === 'info').length, pages: paths.length, t: Date.now() };
    const edits = new Map(); leaveGuard = () => edits.size > 0;
    const showInfo = () => ($('atI') || {}).checked;
    function draw() {
        const list = items.filter(i => i.sev === 'bad' || showInfo());
        $('atT').innerHTML = `<div class="ct-row" style="margin-bottom:.6rem"><span class="ct-pill ${ALT_LAST.bad ? 'bad' : 'ok'}">${ALT_LAST.bad} need fixing</span><span class="ct-pill">${ALT_LAST.info} empty alts</span><label class="ct-row" style="font-size:.86rem"><input type="checkbox" id="atI" ${showInfo() ? 'checked' : ''} style="width:auto"> show empty alts (fine for purely decorative images)</label></div>
        <div class="card" style="overflow:auto"><table class="ct-tbl"><thead><tr><th>Image</th><th>Page</th><th>Problem</th><th style="min-width:320px">Alt text</th></tr></thead><tbody>${list.map(i => { const k = i.path + ':' + i.start; const v = edits.has(k) ? edits.get(k) : i.alt;
            return `<tr><td><img class="ct-thumb" src="${esc(/^(https?:)?\/\//.test(i.src) || i.src.startsWith('/') ? i.src : '/' + i.path.replace(/[^/]+$/, '') + i.src)}" alt="" loading="lazy"></td><td><b>${esc(pageUrl(i.path))}</b><br><small class="mut" style="word-break:break-all">${esc(i.src.slice(0, 70))}</small></td><td><span class="ct-c ${i.sev === 'bad' ? 'bad' : 'mid'}">${esc(i.why)}</span></td><td><input data-k="${esc(k)}" value="${esc(v)}" class="${edits.has(k) ? 'ct-ch' : ''}" placeholder="Describe the image"></td></tr>`; }).join('') || '<tr><td colspan="4" class="mut">All images have useful alt text. 🎉</td></tr>'}</tbody></table></div>`;
        $('atI').onchange = draw;
        $('atT').querySelectorAll('[data-k]').forEach(inp => inp.oninput = () => { const it = items.find(i => i.path + ':' + i.start === inp.dataset.k); if (inp.value === it.alt) edits.delete(inp.dataset.k); else edits.set(inp.dataset.k, inp.value); inp.classList.toggle('ct-ch', edits.has(inp.dataset.k)); mark(); });
    }
    const mark = () => { $('atD').textContent = edits.size ? '● ' + edits.size + ' alt text' + (edits.size > 1 ? 's' : '') + ' changed' : ''; };
    draw();
    $('atPub').onclick = async () => {
        const by = {};
        edits.forEach((v, k) => { const it = items.find(i => i.path + ':' + i.start === k); (by[it.path] = by[it.path] || []).push({ start: it.start, end: it.end, text: setAttr(it.tag, 'alt', v.trim()) }); });
        const files = Object.entries(by).map(([p, e]) => ({ path: p, before: FILES.get(p).content, after: spliceMany(FILES.get(p).content, e) }));
        const r = await publish(files, 'Alt text: improve ' + edits.size + ' image description' + (edits.size > 1 ? 's' : ''), $('ctLive'));
        if (r) { edits.clear(); items = []; r.files.forEach(() => {}); leaveGuard = null; note('Rescan in a minute to confirm.'); route(); }
    };
};

/* ================= 8. Link checker ================= */
let LINK_LAST = (() => { try { return JSON.parse(sessionStorage.getItem('ct-links') || 'null'); } catch (e) { return null; } })();
VIEWS.links2 = async (m) => {
    m.innerHTML = head('Link checker', '<button class="btn sm" id="lcGo">▶ Check all links</button>');
    m.insertAdjacentHTML('beforeend', `<div class="card"><p class="mut" style="margin:0">Crawls every page in sitemap.xml on this site, collects internal links (and optionally images), then checks each one. Broken links can be fixed in place across every page that uses them, in one commit.</p>
        <label class="ct-row" style="font-size:.86rem;margin-top:.5rem"><input type="checkbox" id="lcImg" style="width:auto"> Also check images and scripts</label><div id="lcP"></div></div><div id="lcOut"></div><span id="ctLive"></span>`);
    const show = (res) => {
        const broken = res.items.filter(i => i.status >= 400 || i.status === 0), red = res.items.filter(i => i.redirected && !(i.status >= 400));
        const row = i => `<tr><td><b style="word-break:break-all">${esc(i.url)}</b>${i.final && i.redirected ? `<br><small class="mut">→ ${esc(i.final)}</small>` : ''}</td><td><span class="ct-c ${i.status >= 400 || !i.status ? 'bad' : i.redirected ? 'mid' : 'ok'}">${i.status || 'error'}${i.redirected ? ' redirect' : ''}</span></td><td><small>${i.from.slice(0, 6).map(f => esc(f)).join('<br>')}${i.from.length > 6 ? '<br>+' + (i.from.length - 6) + ' more' : ''}</small></td><td class="r"><button class="btn ghost sm" data-fix="${esc(i.url)}">Fix link…</button></td></tr>`;
        $('lcOut').innerHTML = `<div class="kpis" style="margin-bottom:1rem"><div class="kpi"><b>${res.pages}</b><span>Pages crawled</span></div><div class="kpi"><b>${res.items.length}</b><span>Unique internal URLs</span></div><div class="kpi"><b style="color:${broken.length ? '#fca5a5' : '#86efac'}">${broken.length}</b><span>Broken</span></div><div class="kpi"><b>${red.length}</b><span>Redirects</span></div></div>
            <div class="card"><b>Broken</b><table class="ct-tbl"><tbody>${broken.map(row).join('') || '<tr><td class="mut">No broken links. 🎉</td></tr>'}</tbody></table></div>
            <div class="card"><b>Redirects</b> <span class="mut" style="font-size:.82rem">(work, but linking straight to the final URL is faster)</span><table class="ct-tbl"><tbody>${red.map(row).join('') || '<tr><td class="mut">None.</td></tr>'}</tbody></table></div>
            <p class="mut" style="font-size:.8rem">Checked ${fmt(res.t)}.</p>`;
        $('lcOut').querySelectorAll('[data-fix]').forEach(b => b.onclick = () => fixLink(b.dataset.fix, res.items.find(i => i.url === b.dataset.fix)));
    };
    async function fixLink(url, it) {
        if (!(await ghReady(m))) return;
        const to = await promptBox('Fix link', 'Replace ' + url + ' everywhere it is linked with:', it && it.redirected && it.final ? it.final : url);
        if (to == null || to === url) return;
        const files = [];
        for (const pg of it.from) for (const p of urlToFiles(pg)) {
            let f; try { f = await getFile(p); } catch (e) { continue; }
            const re = new RegExp('(\\s(?:href|src)=")(?:https://fardinraafi\\.com)?' + reEsc(url) + '(["#?])', 'g');
            const after = f.content.replace(re, (a, x, y) => x + to + y);
            if (after !== f.content && !files.some(x => x.path === p)) files.push({ path: p, before: f.content, after });
            break;
        }
        if (!files.length) return note('Could not find that exact link in the page source. Open the page in Pages & content to fix it by hand.');
        await publish(files, 'Fix link ' + url + ' to ' + to, $('ctLive'));
    }
    if (LINK_LAST) show(LINK_LAST);
    $('lcGo').onclick = async () => {
        $('lcGo').disabled = true; $('lcP').innerHTML = progHtml('lcPr');
        try {
            const sm = await fetch('/sitemap.xml', { cache: 'no-store' }).then(r => r.text());
            const pages = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => { try { const u = new URL(x[1]); return u.pathname; } catch (e) { return null; } }).filter(Boolean);
            const map = new Map(); const imgs = $('lcImg').checked;
            let done = 0;
            await Promise.all(Array.from({ length: 4 }, async () => { while (pages.length) { const pg = pages.shift(); try {
                const html = await fetch(pg, { cache: 'no-store' }).then(r => r.text()); const doc = new DOMParser().parseFromString(html, 'text/html');
                const add = (raw) => { if (!raw || /^(mailto:|tel:|javascript:|data:|#)/i.test(raw) || raw.includes('${')) return; let u; try { u = new URL(raw, location.origin + pg); } catch (e) { return; } if (u.origin !== location.origin && u.host !== 'fardinraafi.com') return; if (/^\/api\//.test(u.pathname)) return; const k = u.pathname; if (!map.has(k)) map.set(k, new Set()); map.get(k).add(pg); };
                doc.querySelectorAll('a[href]').forEach(a => add(a.getAttribute('href')));
                if (imgs) doc.querySelectorAll('img[src],script[src],link[rel=stylesheet][href]').forEach(e => add(e.getAttribute('src') || e.getAttribute('href')));
            } catch (e) {} setProg('lcPr', ++done, done + pages.length, 'crawling ' + pg); } }));
            const urls = [...map.keys()]; const items = []; done = 0;
            await Promise.all(Array.from({ length: 6 }, async () => { while (urls.length) { const u = urls.shift(); let st = 0, red = false, fin = '';
                try { let r = await fetch(u, { method: 'HEAD', cache: 'no-store', redirect: 'follow' }); if (r.status === 405 || r.status === 501) r = await fetch(u, { cache: 'no-store' }); st = r.status; red = r.redirected; fin = r.redirected ? new URL(r.url).pathname : ''; } catch (e) {}
                items.push({ url: u, status: st, redirected: red, final: fin, from: [...map.get(u)] }); setProg('lcPr', ++done, done + urls.length, 'checking ' + u); } }));
            items.sort((a, b) => a.url.localeCompare(b.url));
            LINK_LAST = { items, pages: done ? [...new Set(items.flatMap(i => i.from))].length : 0, t: Date.now() };
            try { sessionStorage.setItem('ct-links', JSON.stringify(LINK_LAST)); } catch (e) {}
            $('lcP').innerHTML = ''; show(LINK_LAST);
        } catch (e) { $('lcP').innerHTML = `<div class="err">${esc(e.message)}</div>`; }
        $('lcGo').disabled = false;
    };
};

/* ================= 9. Redirects viewer (read-only) ================= */
let REDIR_LAST = null;
VIEWS.redirects = async (m) => {
    m.innerHTML = head('Redirects', '<button class="btn ghost sm" id="rdAll">▶ Test all</button>');
    const d = await api('/api/content?op=redirects');
    const chains = d.redirects.filter(r => d.redirects.some(x => x.source === r.destination));
    REDIR_LAST = { n: d.redirects.length, chains: chains.length, t: Date.now() };
    m.insertAdjacentHTML('beforeend', `<div class="card"><p class="mut" style="margin:0">Read-only view of vercel.json (${d.redirects.length} redirects, cleanUrls ${d.cleanUrls ? 'on' : 'off'}). vercel.json is deliberately not editable from the admin panel, so a bad edit can never take the site down. Change it in GitHub directly.</p>${chains.length ? `<p class="ct-iss warn">! ${chains.length} redirect${chains.length > 1 ? 's point' : ' points'} to another redirect (chain). Point them straight to the final page.</p>` : ''}</div>
        <div class="card" style="overflow:auto"><input id="rdQ" placeholder="Filter…" style="max-width:280px;margin-bottom:.5rem"><table class="ct-tbl"><thead><tr><th>From</th><th>To</th><th>Type</th><th>Test</th></tr></thead><tbody id="rdT">${d.redirects.map((r, i) => `<tr data-q="${esc((r.source + ' ' + r.destination).toLowerCase())}"><td><code>${esc(r.source)}</code></td><td><code>${esc(r.destination)}</code>${chains.includes(r) ? ' <span class="ct-c mid">chain</span>' : ''}</td><td><small>${r.statusCode || (r.permanent ? '308 permanent' : '307 temporary')}</small></td><td>${/[:*(]/.test(r.source) ? '<small class="mut">pattern</small>' : `<button class="btn ghost sm" data-t="${i}">Test</button> <span data-r="${i}"></span>`}</td></tr>`).join('')}</tbody></table></div>`);
    $('rdQ').oninput = () => { const q = $('rdQ').value.toLowerCase(); m.querySelectorAll('#rdT tr').forEach(tr => tr.hidden = !tr.dataset.q.includes(q)); };
    const test = async i => {
        const r = d.redirects[i], out = m.querySelector(`[data-r="${i}"]`); out.innerHTML = '<span class="ct-c mid">…</span>';
        try {
            const res = await fetch(r.source, { cache: 'no-store', redirect: 'follow' });
            const fin = new URL(res.url); const dest = new URL(r.destination, location.origin);
            const ok = res.ok && res.redirected && (fin.pathname.replace(/\/$/, '') === dest.pathname.replace(/\/$/, '') || dest.origin !== location.origin);
            out.innerHTML = `<span class="ct-c ${ok ? 'ok' : 'bad'}">${res.status} ${res.redirected ? '→ ' + esc(fin.pathname) : 'no redirect'}</span>`;
        } catch (e) { out.innerHTML = '<span class="ct-c bad">error</span>'; }
    };
    m.querySelectorAll('[data-t]').forEach(b => b.onclick = () => test(+b.dataset.t));
    $('rdAll').onclick = async () => { for (const b of m.querySelectorAll('[data-t]')) await test(+b.dataset.t); };
};

/* ================= 10. Content health ================= */
VIEWS.health = async (m) => {
    m.innerHTML = head('Content health', '<button class="btn sm" id="hhGo">▶ Run SEO + alt scan</button>');
    const draw = () => {
        const parts = [];
        if (SEO_LAST) parts.push(['SEO', Math.max(0, 100 - Math.round(SEO_LAST.issues / Math.max(1, SEO_LAST.pages * 4) * 100)), `${SEO_LAST.issues} tag issues across ${SEO_LAST.pages} pages (${SEO_LAST.missing} missing)`, '#bulkseo']);
        if (ALT_LAST) parts.push(['Alt text', Math.max(0, 100 - ALT_LAST.bad * 4), `${ALT_LAST.bad} images need alt text, ${ALT_LAST.info} empty`, '#alts']);
        if (LINK_LAST) { const b = LINK_LAST.items.filter(i => i.status >= 400 || !i.status).length, r = LINK_LAST.items.filter(i => i.redirected).length; parts.push(['Links', Math.max(0, 100 - b * 10 - r * 2), `${b} broken, ${r} redirects among ${LINK_LAST.items.length} URLs`, '#links2']); }
        if (REDIR_LAST) parts.push(['Redirects', Math.max(0, 100 - REDIR_LAST.chains * 10), `${REDIR_LAST.n} rules, ${REDIR_LAST.chains} chains`, '#redirects']);
        const score = parts.length ? Math.round(parts.reduce((a, p) => a + p[1], 0) / parts.length) : null;
        const col = s => s >= 85 ? '#86efac' : s >= 65 ? '#fde68a' : '#fca5a5';
        $('hhOut').innerHTML = `<div class="card" style="display:flex;gap:1.5rem;align-items:center"><div class="ct-score" style="color:${score == null ? 'var(--mut)' : col(score)}">${score == null ? '-' : score}</div><div><b>Overall content health</b><div class="mut" style="font-size:.86rem">${score == null ? 'Run the scans to get a score.' : 'Average of ' + parts.length + ' checks. Aim for 85+.'}</div></div></div>
            <div class="ct-g4">${['SEO', 'Alt text', 'Links', 'Redirects'].map(n => { const p = parts.find(x => x[0] === n); return `<a class="kpi" href="${p ? p[3] : { SEO: '#bulkseo', 'Alt text': '#alts', Links: '#links2', Redirects: '#redirects' }[n]}"><b style="color:${p ? col(p[1]) : 'var(--mut)'}">${p ? p[1] : '-'}</b><span>${n}</span><div class="mut" style="font-size:.8rem;margin-top:.3rem;text-transform:none;letter-spacing:0">${p ? esc(p[2]) : 'Not checked yet'}</div></a>`; }).join('')}</div>
            <p class="mut" style="font-size:.82rem;margin-top:1rem">The link check crawls the live site and takes longer, so run it from <a href="#links2">Link checker</a>; its last result is used here.</p>`;
    };
    m.insertAdjacentHTML('beforeend', '<div id="hhP"></div><div id="hhOut"></div>');
    draw();
    const run = async () => {
        if (!(await ghReady(m))) return;
        $('hhP').innerHTML = progHtml('hhPr');
        const { paths, got } = await loadPages('hhPr');
        let issues = 0, missing = 0, bad = 0, info = 0;
        paths.forEach(p => { const f = got[p]; if (!f || !f.content) return; const o = seoRead(f.content); issues += seoIssues(o); missing += Object.values(o).filter(v => v == null).length; altScan(p, f.content).forEach(a => a.sev === 'bad' ? bad++ : info++); });
        SEO_LAST = { issues, missing, pages: paths.length, t: Date.now() }; ALT_LAST = { bad, info, pages: paths.length, t: Date.now() };
        try { const d = await api('/api/content?op=redirects'); REDIR_LAST = { n: d.redirects.length, chains: d.redirects.filter(r => d.redirects.some(x => x.source === r.destination)).length }; } catch (e) {}
        $('hhP').innerHTML = ''; draw();
    };
    $('hhGo').onclick = run;
    if (!SEO_LAST) run();
};

/* ================= sidebar ================= */
function placeNav() {
    const side = $('side'); if (!side) return;
    let nav = $('ctNav');
    if (!nav) {
        nav = document.createElement('div'); nav.id = 'ctNav'; nav.style.display = 'contents';
        nav.innerHTML = `<div class="sec">Content tools</div>
<a class="tab" href="#home">🏠 Homepage</a>
<a class="tab" href="#galleryadm">📸 Gallery</a>
<a class="tab" href="#certsadm">🎓 Certificates</a>
<a class="tab" href="#projadm">🧰 Projects</a>
<a class="tab" href="#replace">🔁 Find &amp; replace</a>
<a class="tab" href="#bulkseo">🏷️ Bulk SEO</a>
<a class="tab" href="#alts">🦯 Alt text</a>
<a class="tab" href="#links2">⛓️ Link checker</a>
<a class="tab" href="#redirects">↪️ Redirects</a>
<a class="tab" href="#health">💯 Content health</a>`;
        if (!side.querySelector('.sec')) { const s = document.createElement('style'); s.textContent = '.side .sec{font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:#64748b;padding:.9rem .8rem .3rem;font-weight:700}'; document.head.appendChild(s); }
    }
    const community = [...side.querySelectorAll('.sec')].find(s => /community/i.test(s.textContent) && !nav.contains(s));
    const anchor = community || side.querySelector('a.tab[href="#fifi"]') || side.querySelector('.grow');
    if (anchor && nav.nextSibling !== anchor) anchor.parentNode.insertBefore(nav, anchor);
    const cur = (location.hash || '').slice(1); nav.querySelectorAll('a.tab').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
}
placeNav();
if (document.readyState !== 'complete') window.addEventListener('load', placeNav);
setTimeout(placeNav, 0);
// if the panel is already showing one of our views (deep link, loaded after route ran), render it
const mine = ['home', 'galleryadm', 'certsadm', 'projadm', 'replace', 'bulkseo', 'alts', 'links2', 'redirects', 'health'];
setTimeout(() => { const v = (location.hash || '').slice(1); if (mine.includes(v) && $('shell') && !$('shell').hidden) route(); }, 0);

// test hooks (pure functions, no side effects)
window.AdminContent = { diffLines, children, elementAt, textRuns, reorder, hideTag, showTag, setAttr, getAttr, validate, fixDashes, parseGallery, writeGallery, parseCerts, writeCerts, seoRead, seoWrite, altScan };
})();
