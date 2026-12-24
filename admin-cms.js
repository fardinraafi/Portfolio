/* fardinraafi.com admin: CMS, analytics, blog studio, media, SEO, deploys.
   Loaded by admin.html after its core script (uses $, esc, fmt, api, post, head, toast, VIEWS, route, leaveGuard). */
(function () {
'use strict';
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
const loaded = {};
function need(src, css) {
    if (loaded[src]) return loaded[src];
    if (css) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = css; document.head.appendChild(l); }
    return loaded[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });
}
async function codemirror() {
    await need(CDN + 'codemirror/5.65.16/codemirror.min.js', CDN + 'codemirror/5.65.16/codemirror.min.css');
    await Promise.all(['xml/xml', 'javascript/javascript', 'css/css', 'markdown/markdown'].map(m => need(CDN + 'codemirror/5.65.16/mode/' + m + '.min.js')));
    await need(CDN + 'codemirror/5.65.16/mode/htmlmixed/htmlmixed.min.js');
    await need(CDN + 'codemirror/5.65.16/addon/search/searchcursor.min.js');
    need('x', CDN + 'codemirror/5.65.16/theme/dracula.min.css').catch(() => {});
}
const miniMd = { parse(md) {
    const inl = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1">').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/`([^`]+)`/g, '<code>$1</code>');
    return md.split(/\n{2,}/).map(b => { b = b.trim(); if (!b) return '';
        let h = b.match(/^(#{1,4})\s+(.*)$/); if (h) return `<h${h[1].length}>${inl(h[2])}</h${h[1].length}>`;
        if (/^>\s?/.test(b)) return `<blockquote><p>${inl(b.replace(/^>\s?/gm, ''))}</p></blockquote>`;
        if (/^[-*]\s/.test(b)) return '<ul>' + b.split(/\n/).map(l => `<li>${inl(l.replace(/^[-*]\s+/, ''))}</li>`).join('') + '</ul>';
        if (/^\d+\.\s/.test(b)) return '<ol>' + b.split(/\n/).map(l => `<li>${inl(l.replace(/^\d+\.\s+/, ''))}</li>`).join('') + '</ol>';
        return `<p>${inl(b).replace(/\n/g, '<br>')}</p>`; }).join('\n');
} };
const marked = () => need(CDN + 'marked/12.0.2/marked.min.js').then(() => window.marked).catch(() => miniMd);

/* ---------- styles for the new views ---------- */
const st = document.createElement('style');
st.textContent = `
.grid2{display:grid;grid-template-columns:2fr 1fr;gap:1rem}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
@media(max-width:1100px){.grid2,.grid3{grid-template-columns:1fr}}
.chart{width:100%;height:220px;display:block}
.bars .row{display:grid;grid-template-columns:1fr auto;gap:.6rem;padding:.35rem 0;font-size:.88rem;position:relative}
.bars .row i{position:absolute;left:0;top:3px;bottom:3px;background:linear-gradient(90deg,rgba(37,99,235,.28),rgba(124,58,237,.18));border-radius:6px;z-index:0}
.bars .row span,.bars .row b{position:relative;z-index:1;padding:0 .5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;font-size:.74rem;font-weight:700;background:rgba(255,255,255,.06);border:1px solid var(--line)}
.pill.ok{color:var(--ok);border-color:rgba(74,222,128,.45)}.pill.bad{color:var(--bad);border-color:rgba(248,113,113,.45)}.pill.wait{color:var(--warn);border-color:rgba(251,191,36,.5)}
.flist{max-height:calc(100vh - 230px);overflow:auto;display:grid;gap:2px}
.flist button{display:flex;justify-content:space-between;gap:.5rem;text-align:left;padding:8px 10px;border:0;border-radius:9px;background:transparent;color:var(--txt);font-size:.86rem}.flist .sec{font-size:.67rem;letter-spacing:.12em;text-transform:uppercase;color:var(--mut2);font-weight:700}
.flist button:hover,.flist button.on{background:rgba(124,58,237,.2)}
.flist small{color:var(--mut)}
.edwrap{display:grid;grid-template-columns:260px 1fr;gap:1rem}@media(max-width:900px){.edwrap{grid-template-columns:1fr}.flist{max-height:240px}}
.tabs{display:flex;gap:.3rem;flex-wrap:wrap;margin-bottom:.8rem}.tabs button{padding:7px 13px;border-radius:9px;border:1px solid var(--line);background:transparent;color:var(--mut);font-weight:600;font-size:.86rem}
.tabs button.on{background:var(--active);color:var(--head);border-color:rgba(124,58,237,.45)}
.CodeMirror{height:calc(100vh - 290px);min-height:380px;border-radius:12px;font-size:13px;border:1px solid var(--line)}
iframe.pv{width:100%;height:calc(100vh - 290px);min-height:380px;border:1px solid var(--line);border-radius:12px;background:#fff}
.qt{display:grid;gap:.55rem;max-height:calc(100vh - 290px);overflow:auto;padding-right:.3rem}
.qt label{display:grid;gap:.2rem;font-size:.75rem;color:var(--mut)}.qt label em{font-style:normal;color:var(--accent);font-weight:700}
.qt textarea{min-height:42px;font-size:.92rem}.qt textarea.ch{border-color:#fbbf24}
.seo-row{display:grid;grid-template-columns:1fr auto;gap:.5rem;align-items:center;padding:.5rem 0;border-top:1px solid var(--line);font-size:.88rem}
.len{font-size:.74rem;font-weight:700}.len.ok{color:var(--ok)}.len.bad{color:var(--bad)}
.media{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.7rem}
.media .it{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px;font-size:.74rem;color:var(--mut);cursor:pointer;overflow:hidden}
.media .it img{width:100%;aspect-ratio:4/3;object-fit:contain;background:var(--bg);border-radius:8px;display:block;margin-bottom:4px}
.media .it span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.drop{border:2px dashed rgba(167,139,250,.6);border-radius:16px;padding:1.4rem;text-align:center;color:var(--mut);transition:.2s}.drop.on{border-color:#4ade80;background:rgba(74,222,128,.06)}
.blogrow{display:grid;grid-template-columns:96px 1fr auto;gap:.9rem;align-items:center;padding:.6rem;border-radius:12px;background:var(--card);border:1px solid var(--line);margin-bottom:.5rem}
.blogrow img{width:96px;height:60px;object-fit:cover;border-radius:8px;background:#1e293b}
.md-wrap{display:grid;grid-template-columns:1fr 1fr;gap:1rem}@media(max-width:1000px){.md-wrap{grid-template-columns:1fr}}
.md-prev{background:#fff;color:#0f172a;border-radius:12px;padding:1.2rem 1.4rem;max-height:640px;overflow:auto;font:16px/1.7 Georgia,serif}.md-prev img{max-width:100%}
.md-prev h2,.md-prev h3{font-family:system-ui}
.pal{position:fixed;inset:0;z-index:200;background:rgba(2,6,23,.7);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding-top:14vh}
.pal.on{display:flex}.pal div{width:min(560px,92vw);background:var(--pop);border:1px solid rgba(167,139,250,.4);border-radius:16px;overflow:hidden;box-shadow:var(--shadow)}
.pal input{border:0;border-bottom:1px solid var(--line);border-radius:0;padding:16px 18px;font-size:1.05rem;background:transparent}
.pal ul{list-style:none;margin:0;padding:6px;max-height:50vh;overflow:auto}.pal li{padding:10px 12px;border-radius:9px;cursor:pointer;display:flex;justify-content:space-between}
.pal li.on,.pal li:hover{background:rgba(124,58,237,.2)}.pal li{gap:1rem}.pal .pfoot{display:flex;gap:1rem;padding:8px 14px;border-top:1px solid var(--line);font-size:.75rem;color:var(--mut)}.pal li small{color:var(--mut)}
.setup{border:1px solid rgba(251,191,36,.5);background:color-mix(in srgb,#f59e0b 7%,var(--card))}
.setup ol{margin:.5rem 0 0;padding-left:1.2rem}.setup li{margin:.3rem 0}
`;
document.head.appendChild(st);

/* ---------- helpers ---------- */
const gh = (q) => api('/api/gh?' + q);
const commit = (files, message) => api('/api/gh', { method: 'POST', body: JSON.stringify({ op: 'commit', files, message }) });
const nf = n => Number(n || 0).toLocaleString('en-US');
const lenTag = (n, lo, hi) => `<span class="len ${n >= lo && n <= hi ? 'ok' : 'bad'}">${n} chars (aim ${lo}-${hi})</span>`;
const SETUP = `<div class="card setup"><b>⚙️ One-time setup to turn on publishing</b>
<ol><li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub → Fine-grained token</a>.</li>
<li>Name it <code>fardinraafi-admin</code>, set Repository access to <b>Only select repositories → Portfolio</b>.</li>
<li>Under Repository permissions set <b>Contents: Read and write</b>. Generate and copy the token.</li>
<li>In <a href="https://vercel.com/dashboard" target="_blank" rel="noopener">Vercel</a> → your project → Settings → Environment Variables, add <code>GITHUB_TOKEN</code> with that value, then redeploy.</li></ol>
<p class="mut" style="margin:.6rem 0 0">Never paste the token anywhere else. Analytics, newsletter and the other tabs already work without it.</p></div>`;
let GHOK = null;
async function ghReady(m) {
    if (GHOK === true) return true;
    try { await gh('op=status'); GHOK = true; return true; }
    catch (e) { if (/GITHUB_TOKEN/.test(e.message)) { m.insertAdjacentHTML('beforeend', SETUP); return false; } throw e; }
}
async function watchDeploy(sha, el) {
    if (!el) return;
    el.innerHTML = '<span class="pill wait">⏳ Deploying…</span>';
    for (let i = 0; i < 40; i++) {
        await new Promise(r => setTimeout(r, 6000));
        try {
            const d = await gh('op=deploy&sha=' + sha);
            if (d.state === 'success') { el.innerHTML = '<span class="pill ok">✓ Live on fardinraafi.com</span>'; toast('Live on fardinraafi.com', { type: 'ok' }); UI.notify('Deploy is live', 'Your change is live on fardinraafi.com.', 'ok'); if (UI.refreshStatus) UI.refreshStatus(); return; }
            if (d.state === 'failure' || d.state === 'error') { el.innerHTML = '<span class="pill bad">✕ Deploy failed</span>' + (d.url ? ` <a href="${esc(d.url)}" target="_blank">logs</a>` : ''); UI.notify('Deploy failed', 'Open Vercel to see the logs.', 'err'); toast('Deploy failed', { type: 'err' }); return; }
        } catch (e) {}
    }
    el.innerHTML = '<span class="pill">Check Vercel for status</span>';
}
function lineChart(series) {
    const W = 800, H = 220, P = 28, max = Math.max(1, ...series.map(s => s[1]));
    const x = i => P + i * (W - P * 2) / Math.max(1, series.length - 1), y = v => H - P - v * (H - P * 2) / max;
    const pts = series.map((s, i) => `${x(i).toFixed(1)},${y(s[1]).toFixed(1)}`).join(' ');
    const lab = series.filter((_, i) => i % Math.ceil(series.length / 6) === 0).map(s => `<text x="${x(series.indexOf(s))}" y="${H - 6}" style="fill:var(--mut)" font-size="11" text-anchor="middle">${s[0].slice(5)}</text>`).join('');
    return `<svg class="chart" role="img" aria-label="Line chart, ${series.length} days, peak ${nf(max)}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#2563eb"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#db2777"/></linearGradient><linearGradient id="fg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgba(124,58,237,.35)"/><stop offset="1" stop-color="rgba(124,58,237,0)"/></linearGradient></defs>
    <text x="${P}" y="16" style="fill:var(--mut)" font-size="11">${nf(max)}</text><polygon fill="url(#fg)" points="${x(0)},${H - P} ${pts} ${x(series.length - 1)},${H - P}"/><polyline fill="none" stroke="url(#lg)" stroke-width="3" points="${pts}"/>${lab}</svg>`;
}
const bars = (rows, fmtK = k => k) => { const max = Math.max(1, ...rows.map(r => r[1])); return `<div class="bars">${rows.length ? rows.map(r => `<div class="row"><i style="width:${(r[1] / max * 100).toFixed(1)}%"></i><span>${esc(fmtK(r[0]))}</span><b>${nf(r[1])}</b></div>`).join('') : UI.empty('📊', 'No data yet', 'It fills up as people visit.')}</div>`; };
const flag = cc => cc.replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0))) + ' ' + cc;

/* ---------- sidebar: add new sections ---------- */
const side = $('side');
side.querySelector('a.tab[href="#overview"]').insertAdjacentHTML('beforebegin', '<div class="sec">Home</div>');
const tabsHtml = `<div class="sec">Site</div>
<a class="tab" href="#analytics">📈 Analytics</a>
<a class="tab" href="#pages">📝 Pages &amp; content</a>
<a class="tab" href="#blog">✍️ Blog studio</a>
<a class="tab" href="#media">🖼️ Media library</a>
<a class="tab" href="#announce">📣 Announcement bar</a>
<a class="tab" href="#seo">🔎 SEO health</a>
<a class="tab" href="#deploys">🚀 Deploys &amp; history</a>
<a class="tab" href="#fifikb">🧠 Fifi knowledge</a>
<div class="sec">Community</div>`;
const first = side.querySelector('a.tab[href="#fifi"]');
first.insertAdjacentHTML('beforebegin', tabsHtml);
side.querySelector('a.tab[href="#overview"]').innerHTML = '🏠 Dashboard';
side.querySelector('.grow').insertAdjacentHTML('beforebegin', '<div class="tip">Press <kbd class="kbd">?</kbd> for shortcuts</div>');

/* ---------- dashboard (replaces overview) ---------- */
const oldOverview = VIEWS.overview;
VIEWS.overview = async (m) => {
    await oldOverview(m);
    m.querySelector('.head h2').textContent = 'Dashboard';
    const box = document.createElement('div'); box.innerHTML = '<div style="margin-top:1rem">' + UI.skeleton(2) + '</div>'; m.appendChild(box);
    try {
        const a = await api('/api/track?days=14');
        const tot = a.series.reduce((s, x) => s + x[1], 0), today = a.series[a.series.length - 1][1];
        box.innerHTML = `<div class="grid2" style="margin-top:1rem"><div class="card"><div class="head" style="margin:0"><b>Page views, last 14 days</b><span class="mut">${nf(tot)} views · ${nf(today)} today</span></div>${lineChart(a.series)}</div>
        <div class="card"><b>Top pages</b>${bars(a.pages.slice(0, 7))}<a href="#analytics" class="mut">All analytics →</a></div></div><div id="dashDeploy"></div>`;
    } catch (e) { box.innerHTML = '<div class="card" style="margin-top:1rem">' + UI.empty('📈', 'No traffic data yet', 'Traffic stats start counting after this update goes live.') + '</div>'; }
    try {
        const h = await gh('op=history&n=6'); const d = m.querySelector('#dashDeploy') || box;
        d.innerHTML = `<div class="card"><div class="head" style="margin:0 0 .4rem"><b>Latest changes</b><a href="#deploys" class="mut">History →</a></div><table><tbody>${h.commits.map(c => `<tr><td>${esc(c.msg)}</td><td class="mut r">${fmt(c.t)}</td></tr>`).join('')}</tbody></table></div>`;
    } catch (e) {}
};

/* ---------- analytics ---------- */
VIEWS.analytics = async (m) => {
    const days = +(sessionStorage.getItem('adm-days') || UI.pref('days-default', '30') || 30);
    const a = await api('/api/track?days=' + days);
    const tot = a.series.reduce((s, x) => s + x[1], 0);
    const dv = a.devices || {}; const dvT = (dv.mobile || 0) + (dv.desktop || 0) || 1;
    const sel = [7, 30, 90, 365].map(d => `<button class="btn ${d === days ? '' : 'ghost'} sm" data-d="${d}">${d === 365 ? '1 year' : d + ' days'}</button>`).join('');
    m.innerHTML = head('Analytics', sel + '<button class="btn ghost sm" id="anCsv">⬇ CSV</button>') + `
    <div class="kpis" style="margin-bottom:1rem"><div class="kpi"><b>${nf(tot)}</b><span>Views, ${days} days</span></div><div class="kpi"><b>${nf(Math.round(tot / days))}</b><span>Daily average</span></div>
    <div class="kpi"><b>${Math.round((dv.mobile || 0) / dvT * 100)}%</b><span>On mobile</span></div><div class="kpi"><b>${nf(a.allTime)}</b><span>Tracked all time</span></div><div class="kpi"><b>${a.pages.length}</b><span>Pages visited</span></div></div>
    <div class="card"><b>Views per day</b>${lineChart(a.series)}</div>
    <div class="grid3"><div class="card"><b>Top pages</b>${bars(a.pages)}</div><div class="card"><b>Where visitors come from</b>${bars(a.refs)}</div><div class="card"><b>Countries</b>${bars(a.countries, flag)}</div></div>
    <div class="card"><b>Free tool usage (all time)</b>${bars(a.tools)}</div>
    <p class="mut">Counts only: no cookies, IPs or personal data are stored. Bots and your admin visits are ignored.</p>`;
    m.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === days));
    m.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { sessionStorage.setItem('adm-days', b.dataset.d); route(); });
    $('anCsv').onclick = () => { const csv = 'date,views\n' + a.series.map(s => s.join(',')).join('\n') + '\n\npage,views\n' + a.pages.map(s => s.join(',')).join('\n'); const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); l.download = 'analytics.csv'; l.click(); };
};

/* ---------- pages & content editor ---------- */
let TREE = null;
async function tree(force) { if (!TREE || force) TREE = await gh('op=tree'); return TREE; }
const pageName = p => p.replace(/\.html$/, '').replace(/^index$/, 'Home').replace(/^projects\/index$/, 'Projects').replace(/-by-fardin.*|-masterprompt-by.*/, '').replace(/[-_]/g, ' ');
function quickTexts(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const out = [], seen = new Set();
    const w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) {
        const p = n.parentElement; if (!p || p.closest('script,style,noscript,svg,template')) continue;
        const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t.length < 3 || seen.has(t) || /^[\W\d_]+$/.test(t)) continue;
        seen.add(t); out.push({ t, tag: p.tagName.toLowerCase(), raw: n.nodeValue });
    }
    return out;
}
function encEnt(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function replaceText(src, from, to) {
    // replace the first occurrence of a visible text, trying raw and HTML-escaped forms, tolerant of whitespace
    const tryForms = [from, encEnt(from), from.replace(/'/g, '&#x27;'), encEnt(from).replace(/"/g, '&quot;')];
    for (const f of tryForms) { const i = src.indexOf(f); if (i > -1) return src.slice(0, i) + (f === from ? to : encEnt(to)) + src.slice(i + f.length); }
    const re = new RegExp(from.split(/\s+/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+'));
    if (re.test(src)) return src.replace(re, encEnt(to));
    return null;
}
function headMeta(html) {
    const g = (re) => { const m = html.match(re); return m ? m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'") : ''; };
    return { title: g(/<title>([^<]*)<\/title>/), desc: g(/<meta name="description" content="([^"]*)"/), ogt: g(/<meta property="og:title" content="([^"]*)"/), ogd: g(/<meta property="og:description" content="([^"]*)"/) };
}
function setHead(html, key, val) {
    const v = encEnt(val).replace(/"/g, '&quot;');
    const map = { title: [/<title>[^<]*<\/title>/, `<title>${encEnt(val)}</title>`], desc: [/<meta name="description" content="[^"]*"/, `<meta name="description" content="${v}"`],
        ogt: [/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${v}"`], ogd: [/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${v}"`] };
    const [re, rep] = map[key]; let out = html.replace(re, rep);
    if (key === 'ogt') out = out.replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${v}"`);
    if (key === 'ogd') out = out.replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${v}"`);
    return out;
}

async function openEditor(m, path, opts = {}) {
    const f = await gh('op=file&path=' + encodeURIComponent(path));
    let src = f.content, orig = f.content, sha0 = f.sha, cm = null, mode = opts.mode || (path.endsWith('.html') ? 'quick' : 'code');
    const isHtml = path.endsWith('.html'), isJs = /\.js$/.test(path), isJson = /\.json$/.test(path);
    const pane = m.querySelector('#edPane');
    const live = isHtml ? 'https://fardinraafi.com/' + path.replace(/index\.html$/, '').replace(/\.html$/, '') : null;
    pane.innerHTML = `<div class="head" style="margin-bottom:.6rem"><div><b style="font-size:1.1rem">${esc(opts.title || pageName(path))}</b><div class="mut" style="font-size:.8rem">${esc(path)} · ${nf(f.size)} bytes ${live ? `· <a href="${live}" target="_blank">view live ↗</a>` : ''}</div></div><div id="edSt"></div></div>
    <div class="tabs">${isHtml ? '<button data-m="quick">✏️ Quick text</button><button data-m="seo">🔎 SEO &amp; share</button>' : ''}<button data-m="code">⌨️ Code</button>${isHtml ? '<button data-m="preview">👁 Preview</button>' : ''}<button data-m="history">🕘 History</button></div>
    <div id="edBody"></div>
    <div class="bar"><span class="dirty" id="edDirty"></span><input id="edMsg" placeholder="What did you change? (optional)" style="max-width:320px"><button class="btn ghost" id="edReset">Discard</button><button class="btn" id="edSave">🚀 Save &amp; publish</button></div>`;
    const body = pane.querySelector('#edBody');
    const dirty = () => src !== orig;
    const mark = () => { pane.querySelector('#edDirty').textContent = dirty() ? '● Unsaved changes' : ''; };
    leaveGuard = dirty;
    function show(mm) {
        if (cm) { src = cm.getValue(); cm = null; }
        mode = mm; pane.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.m === mm));
        if (mm === 'quick') {
            const items = quickTexts(src);
            body.innerHTML = `<input id="qtF" placeholder="Filter ${items.length} text blocks…" style="margin-bottom:.6rem"><div class="qt">${items.map((it, i) => `<label data-i="${i}"><em>${it.tag}</em><textarea rows="${Math.min(6, Math.ceil(it.t.length / 90))}" data-i="${i}">${esc(it.t)}</textarea></label>`).join('')}</div>`;
            body.querySelector('#qtF').oninput = e => { const q = e.target.value.toLowerCase(); body.querySelectorAll('.qt label').forEach(l => l.hidden = !items[l.dataset.i].t.toLowerCase().includes(q)); };
            body.querySelectorAll('.qt textarea').forEach(ta => ta.onchange = () => {
                const it = items[ta.dataset.i]; const nv = ta.value.replace(/\s+/g, ' ').trim(); if (nv === it.t) return;
                const out = replaceText(src, it.t, nv);
                if (out == null) { toast('Could not place that text automatically. Use the Code tab.'); ta.value = it.t; return; }
                src = out; it.t = nv; ta.classList.add('ch'); mark();
            });
        } else if (mm === 'seo') {
            const h = headMeta(src);
            const row = (k, label, v, lo, hi, big) => `<label style="display:grid;gap:.3rem;margin-bottom:.9rem"><span class="mut" style="font-size:.85rem">${label} <span id="ln-${k}">${lenTag(v.length, lo, hi)}</span></span>${big ? `<textarea data-k="${k}" data-lo="${lo}" data-hi="${hi}" rows="3">${esc(v)}</textarea>` : `<input data-k="${k}" data-lo="${lo}" data-hi="${hi}" value="${esc(v)}">`}</label>`;
            body.innerHTML = `<div class="grid2"><div class="card">${row('title', 'Page title (Google headline)', h.title, 30, 60)}${row('desc', 'Meta description (Google snippet)', h.desc, 120, 160, 1)}${row('ogt', 'Share title (Facebook, LinkedIn, WhatsApp, X)', h.ogt, 20, 70)}${row('ogd', 'Share description', h.ogd, 60, 200, 1)}</div>
            <div class="card"><b>Google preview</b><div style="background:#fff;border-radius:12px;padding:14px;margin-top:.6rem;font-family:arial"><div style="color:#202124;font-size:13px">fardinraafi.com › ${esc(path.replace(/\.html$/, ''))}</div><div id="gT" style="color:#1a0dab;font-size:19px;margin:3px 0">${esc(h.title)}</div><div id="gD" style="color:#4d5156;font-size:14px;line-height:1.5">${esc(h.desc)}</div></div>
            <p class="mut" style="font-size:.82rem;margin-top:.8rem">Share image: edit the <code>og:image</code> line in the Code tab, or pick one from the Media library.</p></div></div>`;
            body.querySelectorAll('[data-k]').forEach(el => el.oninput = () => {
                src = setHead(src, el.dataset.k, el.value); mark();
                body.querySelector('#ln-' + el.dataset.k).innerHTML = lenTag(el.value.length, +el.dataset.lo, +el.dataset.hi);
                if (el.dataset.k === 'title') body.querySelector('#gT').textContent = el.value; if (el.dataset.k === 'desc') body.querySelector('#gD').textContent = el.value;
            });
        } else if (mm === 'code') {
            body.innerHTML = UI.skeleton(3);
            codemirror().then(() => {
                if (mode !== 'code') return; body.innerHTML = '';
                cm = CodeMirror(body, { value: src, mode: isHtml ? 'htmlmixed' : isJs ? 'javascript' : isJson ? { name: 'javascript', json: true } : /\.css$/.test(path) ? 'css' : /\.md$/.test(path) ? 'markdown' : 'text/plain', theme: 'dracula', lineNumbers: true, lineWrapping: true, tabSize: 4 });
                cm.on('change', () => { src = cm.getValue(); mark(); });
                if (opts.jump) { const c = cm.getSearchCursor(opts.jump); if (c.findNext()) { cm.setSelection(c.from(), c.to()); cm.scrollIntoView(c.from(), 200); } }
            }).catch(e => body.innerHTML = `<textarea id="rawEd" style="height:60vh;font-family:monospace">${esc(src)}</textarea>`);
        } else if (mm === 'preview') {
            body.innerHTML = '<iframe class="pv" sandbox="allow-same-origin allow-scripts" title="Preview"></iframe>';
            body.querySelector('iframe').srcdoc = src.replace(/<head>/i, '<head><base href="/">');
        } else if (mm === 'history') {
            body.innerHTML = UI.skeleton(3);
            gh('op=history&n=30&path=' + encodeURIComponent(path)).then(h => {
                body.innerHTML = `<div class="card"><table><tbody>${h.commits.map((c, i) => `<tr><td>${esc(c.msg)}<div class="mut" style="font-size:.78rem">${fmt(c.t)} · ${esc(c.by)}</div></td><td class="r">${i ? `<button class="btn ghost sm" data-rv="${c.sha}">↩ Restore this version</button>` : '<span class="pill ok">current</span>'}</td></tr>`).join('')}</tbody></table></div>`;
                body.querySelectorAll('[data-rv]').forEach(b => b.onclick = async () => {
                    if (!(await UI.confirm('Restore ' + path + ' to this version? It will go live in about a minute.', { title: 'Restore this version?', ok: 'Restore' }))) return;
                    b.disabled = true; const r = await api('/api/gh', { method: 'POST', body: JSON.stringify({ op: 'revert', path, sha: b.dataset.rv }) });
                    toast('Restored. Deploying…', { type: 'ok' }); leaveGuard = null; await openEditor(m, path, opts); watchDeploy(r.sha, pane.querySelector('#edSt'));
                });
            }).catch(e => body.innerHTML = UI.error(e, "this.closest('#edPane').querySelector('[data-m=history]').click()"));
        }
    }
    pane.querySelectorAll('.tabs button').forEach(b => b.onclick = () => show(b.dataset.m));
    pane.querySelector('#edReset').onclick = async () => { if (!dirty() || await UI.confirm('Throw away your unsaved changes to this file?', { title: 'Discard changes?', ok: 'Discard', danger: true })) { src = orig; cm = null; show(mode); mark(); } };
    pane.querySelector('#edSave').onclick = async () => {
        if (cm) src = cm.getValue(); const raw = pane.querySelector('#rawEd'); if (raw) src = raw.value;
        if (!dirty()) return toast('Nothing changed');
        if (isJs) { try { new Function(src.replace(/^\s*module\.exports\s*=/m, 'var __x=')); } catch (e) { if (!/require|module/.test(e.message)) return UI.alert('This JavaScript has a syntax error, so it was not saved:\n\n' + e.message, 'Not saved'); } }
        if (isJson) { try { JSON.parse(src); } catch (e) { return UI.alert('This JSON is invalid, so it was not saved:\n\n' + e.message, 'Not saved'); } }
        if (/[\u2013\u2014]/.test(src) && !/[\u2013\u2014]/.test(orig) && !(await UI.confirm('Your edit contains an em or en dash. Publish anyway?', { title: 'Dash check', ok: 'Publish anyway' }))) return;
        const btn = pane.querySelector('#edSave'); btn.disabled = true; btn.textContent = 'Publishing…';
        try {
            const latest = await gh('op=file&path=' + encodeURIComponent(path));
            if (latest.sha !== sha0 && !(await UI.confirm('This file changed on GitHub since you opened it. Overwrite those changes?', { title: 'File changed', ok: 'Overwrite', danger: true }))) { btn.disabled = false; btn.textContent = '🚀 Save & publish'; return; }
            const msg = pane.querySelector('#edMsg').value.trim() || 'Edit ' + pageName(path);
            const r = await commit([{ path, content: src }], msg);
            orig = src; mark(); toast('Saved. Deploying…', { type: 'ok' }); btn.disabled = false; btn.textContent = '🚀 Save & publish';
            const nf2 = await gh('op=file&path=' + encodeURIComponent(path)); sha0 = nf2.sha;
            watchDeploy(r.sha, pane.querySelector('#edSt'));
        } catch (e) { UI.alert(e.message, 'Could not publish'); btn.disabled = false; btn.textContent = '🚀 Save & publish'; }
    };
    show(mode);
}

VIEWS.pages = async (m) => {
    m.innerHTML = head('Pages & content', '<button class="btn ghost sm" id="pgRef">↻ Refresh</button>');
    if (!(await ghReady(m))) return;
    const t = await tree();
    const groups = { 'Pages': f => /^[^/]+\.html$/.test(f) && !/^(admin|test|message-sent|404)/.test(f), 'Tools & projects': f => /^projects\/.*\.html$/.test(f), 'Blog posts': f => /^blog\/.*\.html$/.test(f), 'Data & text files': f => /\.(json|md|txt|xml)$/.test(f) && !/^(blog|node_modules)/.test(f), 'Styles & scripts': f => /^[^/]+\.(css|js)$/.test(f) };
    m.insertAdjacentHTML('beforeend', `<div class="edwrap"><div class="card" style="padding:.7rem"><input id="pgQ" placeholder="Search files…" style="margin-bottom:.5rem"><div class="flist" id="pgL"></div></div><div id="edPane" class="card"><p class="mut">Pick a page on the left. <b>Quick text</b> lets you edit any visible words without touching code. <b>SEO &amp; share</b> edits the Google and social preview text. Every save goes live in about a minute, and <b>History</b> can undo any change.</p></div></div>`);
    const draw = () => {
        const q = $('pgQ').value.toLowerCase();
        $('pgL').innerHTML = Object.entries(groups).map(([g, fn]) => { const fs = t.files.filter(f => fn(f.path) && f.path.toLowerCase().includes(q)); return fs.length ? `<div class="sec" style="padding:.6rem .4rem .2rem">${g}</div>` + fs.map(f => `<button data-p="${esc(f.path)}"><span>${esc(g === 'Pages' || g === 'Tools & projects' || g === 'Blog posts' ? pageName(f.path.split('/').pop() === 'index.html' ? f.path : f.path.split('/').pop()) : f.path)}</span><small>${Math.round(f.size / 1024)}k</small></button>`).join('') : ''; }).join('');
    };
    draw(); $('pgQ').oninput = draw;
    $('pgRef').onclick = async () => { await tree(true); route(); };
    $('pgL').onclick = async e => {
        const b = e.target.closest('button[data-p]'); if (!b) return;
        if (leaveGuard && leaveGuard() && !(await UI.confirm('You have unsaved changes. Open another file and lose them?', { title: 'Leave without saving?', ok: 'Leave', danger: true }))) return;
        $('pgL').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        $('edPane').innerHTML = UI.skeleton(4);
        try { await openEditor(m, b.dataset.p); } catch (er) { $('edPane').innerHTML = UI.error(er, "document.querySelector('#pgL button.on').click()"); }
    };
    const want = sessionStorage.getItem('adm-open'); if (want) { sessionStorage.removeItem('adm-open'); const b = $('pgL').querySelector(`[data-p="${CSS.escape(want)}"]`); if (b) b.click(); }
};

/* ---------- blog studio ---------- */
function parsePosts(html) {
    const s = html.indexOf('const POSTS = ['), e = html.indexOf('];', s);
    const arr = html.slice(s + 14, e + 1);
    // eslint-disable-next-line no-new-func
    return { posts: Function('return ' + arr)(), s: s + 14, e: e + 1 };
}
const slugify = s => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
const jsq = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const longDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
async function toWebp(file, max = 1600) {
    const img = await createImageBitmap(file); const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', 0.86));
    const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result.split(',')[1]); fr.readAsDataURL(blob); });
    return { b64, w: c.width, h: c.height, kb: Math.round(blob.size / 1024) };
}

VIEWS.blog = async (m) => {
    m.innerHTML = head('Blog studio', '<button class="btn" id="bNew">✍️ Write a new post</button>');
    if (!(await ghReady(m))) return;
    const f = await gh('op=file&path=blog.html');
    const { posts } = parsePosts(f.content);
    m.insertAdjacentHTML('beforeend', `<div class="card"><b>${posts.length} published posts</b><p class="mut" style="margin:.2rem 0 .8rem">Newest first. Edit opens the post in the page editor with Quick text and SEO tabs.</p>${posts.map(p => `<div class="blogrow"><img src="${esc(p.img)}" alt=""><div><b>${esc(p.title)}</b><div class="mut" style="font-size:.8rem">${esc(p.cat)} · ${esc(p.date)} · ${p.mins} min · <a href="${esc(p.url)}" target="_blank">view ↗</a></div></div><div style="display:flex;gap:.4rem"><button class="btn ghost sm" data-ed="${esc(p.url)}">✏️ Edit</button></div></div>`).join('')}</div>`);
    m.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => { sessionStorage.setItem('adm-open', b.dataset.ed.slice(1) + '.html'); location.hash = '#pages'; });
    $('bNew').onclick = () => { location.hash = '#blognew'; };
};

VIEWS.blognew = async (m) => {
    m.innerHTML = head('New blog post', '<a class="btn ghost sm" href="#blog">← All posts</a>');
    if (!(await ghReady(m))) return;
    const draftKey = 'adm-blog-draft';
    let d = {}; try { d = JSON.parse(localStorage.getItem(draftKey)) || {}; } catch (e) {}
    const today = new Date().toLocaleDateString('en-CA');
    const CATS = ['Marketing', 'AI', 'B2B Sales', 'Personal Branding', 'Career', 'Resources'];
    m.insertAdjacentHTML('beforeend', `<div class="card"><div class="ed">
    <label class="full">Title<input id="bT" value="${esc(d.t || '')}" placeholder="A headline people want to click"></label>
    <label>URL slug<input id="bS" value="${esc(d.s || '')}" placeholder="auto from title"></label>
    <label>Category<select id="bC">${CATS.map(c => `<option ${d.c === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <label>Label (small tag)<input id="bL" value="${esc(d.l || '')}" placeholder="Case Study, Opinion, Guide…"></label>
    <label>Publish date<input id="bD" type="date" value="${esc(d.d || today)}"></label>
    <label class="full">Excerpt / meta description <span id="bEl"></span><textarea id="bE" rows="2" placeholder="120-160 characters that make people want to read it">${esc(d.e || '')}</textarea></label>
    <label class="full">Cover image (any size, converted to WebP automatically)<input id="bI" type="file" accept="image/*"><span id="bIs" class="mut">${d.img ? 'Cover chosen' : ''}</span></label></div></div>
    <div class="card"><div class="head" style="margin:0 0 .5rem"><b>Write in Markdown</b><span class="mut" style="font-size:.8rem"># heading, **bold**, [link](url), > quote, - list, ![alt](image url)</span></div>
    <div class="md-wrap"><textarea id="bB" style="min-height:560px;font:14px/1.6 ui-monospace,monospace">${esc(d.b || '')}</textarea><div class="md-prev" id="bP"></div></div></div>
    <div class="bar"><span class="dirty" id="bSt"></span><button class="btn ghost" id="bClr">Clear draft</button><button class="btn" id="bPub">🚀 Publish post</button></div>`);
    const mk = await marked(); let cover = d.img || null;
    const save = () => { const v = { t: $('bT').value, s: $('bS').value, c: $('bC').value, l: $('bL').value, d: $('bD').value, e: $('bE').value, b: $('bB').value, img: cover }; try { localStorage.setItem(draftKey, JSON.stringify(v)); } catch (e) { try { localStorage.setItem(draftKey, JSON.stringify({ ...v, img: null })); } catch (e2) {} } $('bSt').textContent = 'Draft saved in this browser'; };
    const prev = () => { $('bP').innerHTML = `<h1 style="font-family:system-ui">${esc($('bT').value)}</h1>` + mk.parse($('bB').value || '*Start writing…*'); $('bEl').innerHTML = lenTag($('bE').value.length, 120, 160); };
    ['bT', 'bS', 'bC', 'bL', 'bD', 'bE', 'bB'].forEach(id => $(id).addEventListener('input', () => { if (id === 'bT' && !$('bS').dataset.touched) $('bS').value = slugify($('bT').value); if (id === 'bS') $('bS').dataset.touched = 1; prev(); save(); }));
    $('bI').onchange = async () => { const fl = $('bI').files[0]; if (!fl) return; $('bIs').textContent = 'Converting…'; cover = await toWebp(fl, 1600); $('bIs').textContent = `✓ ${cover.w}×${cover.h}, ${cover.kb} KB WebP`; save(); };
    $('bClr').onclick = async () => { if (await UI.confirm('Clear this draft? It only lives in this browser, so it cannot be recovered.', { title: 'Clear draft?', ok: 'Clear', danger: true })) { localStorage.removeItem(draftKey); route(); } };
    prev();
    $('bPub').onclick = async () => {
        const t = $('bT').value.trim(), slug = slugify($('bS').value || t), cat = $('bC').value, label = $('bL').value.trim() || cat, date = $('bD').value, ex = $('bE').value.trim(), md = $('bB').value.trim();
        if (!t || !slug || !ex || md.length < 200) return UI.alert('Add a title, an excerpt and at least a few paragraphs first.', 'Almost there');
        if (!cover) return UI.alert('Add a cover image first.', 'Almost there');
        if (/[\u2013\u2014]/.test(t + ex + md) && !(await UI.confirm('Your post contains an em or en dash. Publish anyway?', { title: 'Dash check', ok: 'Publish anyway' }))) return;
        const t0 = await tree(true); if (t0.files.some(f => f.path === 'blog/' + slug + '.html')) return UI.alert('A post with this slug already exists. Change the slug.', 'Slug taken');
        const btn = $('bPub'); btn.disabled = true; btn.textContent = 'Publishing…';
        try {
            const listing = await gh('op=file&path=blog.html'); const { posts, s, e } = parsePosts(listing.content);
            const tplPath = posts[0].url.slice(1) + '.html'; const tpl = (await gh('op=file&path=' + encodeURIComponent(tplPath))).content;
            const hm = headMeta(tpl), oldSlug = posts[0].url.split('/').pop();
            const words = md.split(/\s+/).length, mins = Math.max(1, Math.round(words / 220));
            const n = Math.max(...posts.map(p => +String(p.slug).replace(/\D/g, '') || 0)) + 1, key = 'blog-' + n;
            const imgPath = 'blogs/' + key + '.webp', imgUrl = '/' + imgPath;
            const bodyHtml = mk.parse(md).replace(/<img /g, '<img loading="lazy" decoding="async" ');
            const am = tpl.match(/<article class="glass-card no-hover">[\s\S]*<\/article>/); if (!am) throw new Error('Could not read the post template');
            const ti = am[0].indexOf('<div class="ai-author"'); const tail = ti > -1 ? am[0].slice(ti) : '<div data-newsletter="small"></div>\n  </article>';
            const article = `<article class="glass-card no-hover">\n    <img src="${imgUrl}" width="${cover.w}" height="${cover.h}" alt="${esc(t)}" fetchpriority="high" decoding="async" style="width:100%;height:auto">\n\n    <h1 class="blog-main-title">${esc(t)}</h1>\n    <div class="meta-info">By <a href="/" rel="author">Fardin Rahman Khan Raafi</a> · <time datetime="${date}">${longDate(date)}</time> · ${mins} min read · ${esc(cat)}</div>\n    <div class="ai-tldr"><b>TL;DR</b> ${esc(ex)}</div>\n\n${bodyHtml}\n    ${tail}`;
            const hi = tpl.indexOf('</head>'); let headPart = tpl.slice(0, hi); const bodyPart = tpl.slice(hi).replace(/<article class="glass-card no-hover">[\s\S]*<\/article>/, () => article);
            const oldDate = (tpl.match(/"datePublished":\s*"([^"]+)"/) || [])[1];
            const oldImg = (tpl.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
            const rep = (a, b) => { if (a) headPart = headPart.split(a).join(b); };
            const e1 = x => encEnt(x).replace(/"/g, '&quot;');
            rep(e1(hm.title), e1(t + ' | Fardin Raafi')); rep(hm.title, t + ' | Fardin Raafi');
            rep(e1(hm.ogt), e1(t)); rep(hm.ogt, t); rep(e1(hm.desc), e1(ex)); rep(hm.desc, ex); rep(e1(hm.ogd), e1(ex)); rep(hm.ogd, ex);
            rep('/blog/' + oldSlug, '/blog/' + slug); if (oldDate) rep(oldDate, date); if (oldImg) rep(oldImg, 'https://fardinraafi.com' + imgUrl);
            let page = headPart + bodyPart;
            const crumb = (tpl.match(/<span aria-current="page">([^<]+)<\/span>/) || [])[1]; if (crumb && crumb.length > 8) page = page.split(crumb).join(esc(t));
            page = page.replace(/<meta property="og:image:width" content="\d+">/, `<meta property="og:image:width" content="${cover.w}">`).replace(/<meta property="og:image:height" content="\d+">/, `<meta property="og:image:height" content="${cover.h}">`);
            const entry = `\n    { slug: '${key}', url: '/blog/${slug}', img: '${imgUrl}', cat: ${jsq(cat)}, label: ${jsq(label)}, date: '${date}', mins: ${mins},\n      title: ${jsq(t)},\n      excerpt: ${jsq(ex)} },`;
            const newListing = listing.content.slice(0, s + 1) + entry + listing.content.slice(s + 1);
            const sm = (await gh('op=file&path=sitemap.xml')).content.replace('</urlset>', `  <url>\n    <loc>https://fardinraafi.com/blog/${slug}</loc>\n    <lastmod>${date}</lastmod>\n  </url>\n</urlset>`);
            const mdFile = `# ${t}\n\nBy [Fardin Rahman Khan Raafi](https://fardinraafi.com/) · Published ${date}\nOriginal: https://fardinraafi.com/blog/${slug}\n\n**TL;DR:** ${ex}\n\n![${t}](https://fardinraafi.com${imgUrl})\n\n${md}\n`;
            const r = await commit([{ path: imgPath, b64: cover.b64 }, { path: 'blog/' + slug + '.html', content: page }, { path: 'blog/' + slug + '.md', content: mdFile }, { path: 'blog.html', content: newListing }, { path: 'sitemap.xml', content: sm }], 'New blog post: ' + t);
            localStorage.removeItem(draftKey); leaveGuard = null; UI.notify('Blog post published', t, 'ok');
            m.innerHTML = head('Published 🎉', '<a class="btn ghost sm" href="#blog">← All posts</a>') + `<div class="card"><p><b>${esc(t)}</b> is on its way.</p><p><a href="/blog/${slug}" target="_blank">fardinraafi.com/blog/${slug}</a></p><div id="pubSt"></div><p class="mut">Newsletter subscribers get it when you press Send in the Newsletter tab.</p></div>`;
            watchDeploy(r.sha, $('pubSt'));
        } catch (er) { UI.alert(er.message, 'Could not publish'); btn.disabled = false; btn.textContent = '🚀 Publish post'; }
    };
};

/* ---------- media library ---------- */
VIEWS.media = async (m) => {
    m.innerHTML = head('Media library', '<button class="btn ghost sm" id="mdRef">↻ Refresh</button>');
    if (!(await ghReady(m))) return;
    const t = await tree();
    const imgs = t.files.filter(f => /\.(webp|png|jpe?g|gif|avif|svg)$/i.test(f.path) && !/^(fonts|node_modules)\//.test(f.path));
    const folders = ['all', ...new Set(imgs.map(f => f.path.split('/').slice(0, -1).join('/') || '(root)'))];
    m.insertAdjacentHTML('beforeend', `<div class="card"><div class="drop" id="mdDrop">⬆ Drop images here or <label style="color:#a78bfa;cursor:pointer;text-decoration:underline">browse<input type="file" id="mdF" accept="image/*" multiple hidden></label><br><small>Converted to WebP (max 2000px, nothing cropped) and saved to <code>misc_img/uploads/</code>. Click any image to copy its link.</small><div id="mdUp"></div></div></div>
    <div class="card"><div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:.8rem"><input id="mdQ" placeholder="Search ${imgs.length} images…" style="flex:1;min-width:200px"><select id="mdFo" style="width:auto">${folders.map(f => `<option>${esc(f)}</option>`).join('')}</select></div><div class="media" id="mdG"></div><p class="mut" id="mdMore"></p></div>`);
    let limit = 120;
    const draw = () => {
        const q = $('mdQ').value.toLowerCase(), fo = $('mdFo').value;
        const list = imgs.filter(f => f.path.toLowerCase().includes(q) && (fo === 'all' || (f.path.split('/').slice(0, -1).join('/') || '(root)') === fo));
        $('mdG').innerHTML = list.slice(0, limit).map(f => `<div class="it" role="button" tabindex="0" aria-label="Copy link to ${esc(f.path)}" data-u="/${esc(f.path)}" title="${esc(f.path)}"><img src="/${esc(f.path)}" loading="lazy" alt=""><span>${esc(f.path.split('/').pop())}</span><span>${Math.round(f.size / 1024)} KB</span></div>`).join('');
        $('mdMore').innerHTML = list.length > limit ? `<button class="btn ghost sm" id="mdM">Show more (${list.length - limit})</button>` : '';
        const mm = $('mdM'); if (mm) mm.onclick = () => { limit += 120; draw(); };
    };
    draw(); $('mdQ').oninput = draw; $('mdFo').onchange = draw;
    $('mdG').onclick = e => { const it = e.target.closest('.it'); if (!it) return; UI.copy('https://fardinraafi.com' + it.dataset.u, 'Link copied'); };
    $('mdG').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.it')) { e.preventDefault(); e.target.click(); } };
    $('mdRef').onclick = async () => { await tree(true); route(); };
    const up = async files => {
        const out = []; $('mdUp').innerHTML = '<p role="status">Converting…</p>';
        for (const fl of files) { if (!fl.type.startsWith('image/')) continue; const w = fl.type === 'image/svg+xml' ? null : await toWebp(fl, 2000); const name = slugify(fl.name.replace(/\.[^.]+$/, '')) + '-' + Date.now().toString(36) + (w ? '.webp' : '.svg'); out.push({ path: 'misc_img/uploads/' + name, b64: w ? w.b64 : btoa(unescape(encodeURIComponent(await fl.text()))), info: w ? `${w.w}×${w.h}, ${w.kb} KB` : 'svg' }); }
        if (!out.length) return;
        $('mdUp').innerHTML = '<p role="status">Uploading…</p>';
        const r = await commit(out.map(({ path, b64 }) => ({ path, b64 })), 'Upload ' + out.length + ' image(s)');
        $('mdUp').innerHTML = out.map(o => `<div style="margin:.4rem 0"><code>https://fardinraafi.com/${o.path}</code> <span class="mut">${o.info}</span> <button class="btn ghost sm" onclick="UI.copy('https://fardinraafi.com/${o.path}')">Copy</button></div>`).join('') + '<div id="mdSt"></div>';
        TREE = null; UI.notify('Media uploaded', out.length + ' image(s) added to misc_img/uploads', 'ok'); watchDeploy(r.sha, $('mdSt'));
    };
    $('mdF').onchange = e => up([...e.target.files]);
    const dz = $('mdDrop'); dz.ondragover = e => { e.preventDefault(); dz.classList.add('on'); }; dz.ondragleave = () => dz.classList.remove('on');
    dz.ondrop = e => { e.preventDefault(); dz.classList.remove('on'); up([...e.dataTransfer.files]); };
};

/* ---------- announcement bar ---------- */
VIEWS.announce = async (m) => {
    m.innerHTML = head('Announcement bar');
    if (!(await ghReady(m))) return;
    const f = await gh('op=file&path=data%2Fannounce.json'); let a = JSON.parse(f.content);
    m.insertAdjacentHTML('beforeend', `<div class="card"><p class="mut" style="margin-top:0">A slim bar at the top of every page. Visitors can close it, and it comes back for everyone when you publish a new message.</p>
    <div class="ed"><label class="full" style="display:flex;gap:.6rem;align-items:center;color:var(--txt)"><input type="checkbox" id="anOn" style="width:auto" ${a.on ? 'checked' : ''}> Show the bar</label>
    <label class="full">Message<input id="anT" value="${esc(a.text)}" maxlength="140" placeholder="🎉 New free tool: Social Media Image Sizes"></label>
    <label>Button link (optional)<input id="anL" value="${esc(a.link)}" placeholder="/social-sizes"></label><label>Button text<input id="anLt" value="${esc(a.linkText)}" placeholder="Try it"></label>
    <label>Colour<select id="anS">${['gradient', 'dark', 'red', 'green'].map(s => `<option ${a.style === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
    <p class="mut" style="margin:1rem 0 .4rem">Preview</p><div id="anP"></div></div><div class="bar"><span id="anSt"></span><button class="btn" id="anSave">🚀 Publish</button></div>`);
    const bgs = { gradient: 'linear-gradient(90deg,#2563eb,#7c3aed,#db2777)', dark: '#0f172a', red: '#e62b1e', green: '#15803d' };
    const pv = () => { $('anP').innerHTML = $('anOn').checked && $('anT').value ? `<div style="padding:9px 44px;border-radius:10px;background:${bgs[$('anS').value]};text-align:center;font-weight:600;font-size:14px">${esc($('anT').value)} ${$('anL').value ? `<u><b>${esc($('anLt').value || 'Learn more')} →</b></u>` : ''}</div>` : '<p class="mut">Hidden</p>'; };
    m.querySelectorAll('input,select').forEach(i => i.oninput = pv); pv();
    $('anSave').onclick = async () => {
        const l = $('anL').value.trim(); if (l && !/^(https:\/\/|\/)/.test(l)) return UI.alert('Links must start with / or https://', 'Check the link');
        const changed = $('anT').value !== a.text;
        const n = { on: $('anOn').checked, text: $('anT').value.trim(), link: l, linkText: $('anLt').value.trim(), style: $('anS').value, id: changed ? 'a' + Date.now().toString(36) : a.id };
        const r = await commit([{ path: 'data/announce.json', content: JSON.stringify(n, null, 2) + '\n' }], n.on ? 'Announcement: ' + n.text : 'Hide announcement bar');
        a = n; toast('Saved. Deploying…', { type: 'ok' }); watchDeploy(r.sha, $('anSt'));
    };
};

/* ---------- SEO health ---------- */
VIEWS.seo = async (m) => {
    m.innerHTML = head('SEO health', '<button class="btn sm" id="seoRun">▶ Run full check</button>') + '<div class="card">' + UI.empty('🔎', 'Run a health check', 'Checks every public page live: title and description length, one H1, share image, canonical link, images without alt text, structured data and word count. Takes about 20 seconds.', { label: '▶ Run full check', onclick: "document.getElementById('seoRun').click()" }) + '</div><div id="seoOut"></div>';
    $('seoRun').onclick = async () => {
        const btn = $('seoRun'); btn.disabled = true; $('seoOut').innerHTML = UI.skeleton(4); const intro = m.querySelector('.card .empty'); if (intro) intro.closest('.card').remove();
        const sm = await (await fetch('/sitemap.xml', { cache: 'no-cache' })).text();
        const urls = [...sm.matchAll(/<loc>https:\/\/fardinraafi\.com([^<]*)<\/loc>/g)].map(x => x[1] || '/');
        const rows = []; let done = 0;
        await Promise.all(urls.map(async u => {
            try {
                const html = await (await fetch(u, { cache: 'no-cache' })).text(); const doc = new DOMParser().parseFromString(html, 'text/html');
                const t = (doc.querySelector('title') || {}).textContent || '', d = (doc.querySelector('meta[name=description]') || {}).content || '';
                const issues = [];
                if (t.length < 30 || t.length > 65) issues.push(`title ${t.length}`); if (d.length < 110 || d.length > 165) issues.push(`desc ${d.length}`);
                const h1 = doc.querySelectorAll('h1').length; if (h1 !== 1) issues.push(h1 + ' H1');
                if (!doc.querySelector('meta[property="og:image"]')) issues.push('no share image'); if (!doc.querySelector('link[rel=canonical]')) issues.push('no canonical');
                const noAlt = [...doc.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length; if (noAlt) issues.push(noAlt + ' img no alt');
                if (!doc.querySelector('script[type="application/ld+json"]')) issues.push('no schema');
                const words = (doc.body ? doc.body.textContent : '').split(/\s+/).filter(Boolean).length;
                rows.push({ u, t, issues, words });
            } catch (e) { rows.push({ u, t: '', issues: ['failed to load'], words: 0 }); }
            btn.textContent = `Checking ${++done}/${urls.length}`;
        }));
        rows.sort((a, b) => b.issues.length - a.issues.length);
        const ok = rows.filter(r => !r.issues.length).length, score = Math.round(ok / rows.length * 100);
        $('seoOut').innerHTML = `<div class="kpis" style="margin:1rem 0"><div class="kpi"><b>${score}%</b><span>Pages with no issues</span></div><div class="kpi"><b>${rows.length}</b><span>Pages in sitemap</span></div><div class="kpi"><b>${rows.length - ok}</b><span>Need attention</span></div></div>
        <div class="card"><table><thead><tr><th>Page</th><th>Issues</th><th>Words</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${esc(r.u)}</b><div class="mut" style="font-size:.78rem">${esc(r.t)}</div></td><td>${r.issues.length ? r.issues.map(i => `<span class="pill bad">${esc(i)}</span>`).join(' ') : '<span class="pill ok">✓ All good</span>'}</td><td class="mut">${nf(r.words)}</td><td class="r"><button class="btn ghost sm" data-fix="${esc(r.u)}">Fix</button></td></tr>`).join('')}</tbody></table></div>`;
        btn.disabled = false; btn.textContent = '▶ Run again';
        m.querySelectorAll('[data-fix]').forEach(b => b.onclick = async () => {
            const u = b.dataset.fix; const t = await tree(); let p = u === '/' ? 'index.html' : u.slice(1) + '.html';
            if (!t.files.some(f => f.path === p)) { const alias = { '/social-sizes': 'social-media-image-sizes.html', '/content-calendar': 'content-calendar-generator.html', '/volunteer': 'volunteer.html', '/leadership': 'volunteer.html', '/projects': 'projects/index.html' }[u]; if (alias) p = alias; else { const g = t.files.find(f => f.path.endsWith(u.split('/').pop() + '.html')); if (g) p = g.path; } }
            sessionStorage.setItem('adm-open', p); location.hash = '#pages';
        });
    };
};

/* ---------- deploys & history ---------- */
VIEWS.deploys = async (m) => {
    m.innerHTML = head('Deploys & history', '<a class="btn ghost sm" href="https://vercel.com/dashboard" target="_blank" rel="noopener">Vercel ↗</a>');
    if (!(await ghReady(m))) return;
    const h = await gh('op=history&n=40');
    m.insertAdjacentHTML('beforeend', `<div class="card"><p class="mut" style="margin-top:0">Every save is a version. To undo a change to one page, open it in Pages &amp; content → History.</p><table><thead><tr><th>Change</th><th>When</th><th>Deploy</th></tr></thead><tbody>${h.commits.map((c, i) => `<tr><td>${esc(c.msg)}<div class="mut" style="font-size:.76rem">${esc(c.by)} · ${c.sha.slice(0, 7)}</div></td><td class="mut">${fmt(c.t)}</td><td class="r" data-st="${c.sha}">${i < 8 ? '…' : ''}</td></tr>`).join('')}</tbody></table></div>`);
    [...m.querySelectorAll('[data-st]')].slice(0, 8).forEach(async td => {
        try { const d = await gh('op=deploy&sha=' + td.dataset.st); td.innerHTML = d.state === 'success' ? '<span class="pill ok">✓ live</span>' : d.state === 'pending' ? '<span class="pill wait">building</span>' : d.state === 'failure' || d.state === 'error' ? '<span class="pill bad">failed</span>' : '<span class="pill">' + esc(d.state) + '</span>'; } catch (e) { td.textContent = ''; }
    });
};

/* ---------- Fifi knowledge ---------- */
VIEWS.fifikb = async (m) => {
    m.innerHTML = head('Fifi knowledge', '<a class="btn ghost sm" href="/fifi" target="_blank">Test Fifi ↗</a>');
    if (!(await ghReady(m))) return;
    m.insertAdjacentHTML('beforeend', `<div class="card mut" style="margin-bottom:1rem">This is what Fifi knows and says about you. Edit the facts, then save. Fifi uses the new version in about a minute. Fifi still never shares salary, availability, address or phone, whatever is written here.</div>
    <div class="tabs" id="kbT"><button data-f="api/_kb.js">🧠 Main knowledge</button><button data-f="api/_about.js">🙋 About me</button><button data-f="api/_friends.js">👥 Friends</button><button data-f="api/_site.json">🔎 Site search index</button></div><div id="edPane" class="card"></div>`);
    m.querySelectorAll('#kbT button').forEach(b => b.onclick = async () => {
        if (leaveGuard && leaveGuard() && !(await UI.confirm('You have unsaved changes. Open another file and lose them?', { title: 'Leave without saving?', ok: 'Leave', danger: true }))) return;
        m.querySelectorAll('#kbT button').forEach(x => x.classList.toggle('on', x === b));
        try { await openEditor(m, b.dataset.f, { mode: 'code', title: b.textContent }); } catch (e) { $('edPane').innerHTML = UI.error(e, "document.querySelector('#kbT button.on').click()"); }
    });
    m.querySelector('#kbT button').click();
};

/* ---------- command palette (Ctrl/Cmd + K) ---------- */
const pal = document.createElement('div'); pal.className = 'pal'; pal.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Search and jump"><input placeholder="Jump to a section, page or action…" aria-label="Search sections, pages and actions" role="combobox" aria-expanded="true" aria-controls="palList" aria-autocomplete="list"><ul id="palList" role="listbox" aria-label="Results"></ul><div class="pfoot"><span><kbd class="kbd">↑</kbd> <kbd class="kbd">↓</kbd> move</span><span><kbd class="kbd">Enter</kbd> open</span><span><kbd class="kbd">Esc</kbd> close</span></div></div>'; document.body.appendChild(pal);
const pin = pal.querySelector('input'), pul = pal.querySelector('ul'); let items = [], sel = 0, palRelease = null;
function closePal(restore = true) { if (!pal.classList.contains('on')) return; pal.classList.remove('on'); if (palRelease) { palRelease(restore); palRelease = null; } }
async function openPal() {
    if ($('shell').hidden) return;
    const base = [...side.querySelectorAll('a.tab[href^="#"]')].filter(a => a.getAttribute('href').length > 1).map(a => ({ label: a.textContent.trim(), sub: 'Section', go: () => location.hash = a.getAttribute('href') }));
    base.push({ label: '✍️ Write a new blog post', sub: 'Action', go: () => location.hash = '#blognew' });
    base.push({ label: '🌓 Switch theme', sub: 'Action', go: () => UI.setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark') });
    base.push({ label: '⌨️ Keyboard shortcuts', sub: 'Action', go: () => UI.showKeys() });
    base.push({ label: '🔒 Lock admin', sub: 'Action', go: () => UI.lock('Locked by you. Enter your password to carry on.') });
    (UI.commands || []).forEach(c => base.push(c));
    let pages = []; try { if (GHOK !== false) { const t = await tree(); pages = t.files.filter(f => /\.html$/.test(f.path) && !/^admin/.test(f.path)).map(f => ({ label: '📝 ' + pageName(f.path.split('/').pop() === 'index.html' ? f.path : f.path.split('/').pop()), sub: f.path, go: () => { sessionStorage.setItem('adm-open', f.path); if (location.hash === '#pages') route(); else location.hash = '#pages'; } })); } } catch (e) {}
    items = base.concat(pages); if (!pal.classList.contains('on')) { pal.classList.add('on'); palRelease = UI.trap(pal.firstElementChild, { onEsc: () => closePal() }); } pin.value = ''; sel = 0; drawPal(); pin.focus();
}
function drawPal() {
    const q = pin.value.toLowerCase(); const l = items.filter(i => (i.label + ' ' + i.sub).toLowerCase().includes(q)).slice(0, 40); sel = Math.min(sel, Math.max(0, l.length - 1));
    pul.innerHTML = l.length ? l.map((i, k) => `<li id="po${k}" role="option" aria-selected="${k === sel}" class="${k === sel ? 'on' : ''}" data-k="${k}">${esc(i.label)}<small>${esc(i.sub)}</small></li>`).join('') : '<li role="option" aria-disabled="true" class="mut">No matches</li>'; pul._l = l;
    if (l.length) { pin.setAttribute('aria-activedescendant', 'po' + sel); const on = pul.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' }); } else pin.removeAttribute('aria-activedescendant');
}
pin.oninput = () => { sel = 0; drawPal(); };
pin.onkeydown = e => { const l = pul._l || []; if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, l.length - 1); drawPal(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); drawPal(); e.preventDefault(); } else if (e.key === 'Enter' && l[sel]) { closePal(false); l[sel].go(); } };
pul.onclick = e => { const li = e.target.closest('li[data-k]'); if (!li) return; closePal(false); pul._l[li.dataset.k].go(); };
pal.onclick = e => { if (e.target === pal) closePal(); };
window.openPal = openPal; window.closePal = closePal;
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); } });

if (!$('shell').hidden) route();
})();
