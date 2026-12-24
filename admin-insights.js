/* fardinraafi.com admin: Insights (realtime, traffic, goals, leads CRM, Fifi stats, weekly digest).
   Load after admin.html's core script and admin-cms.js:  <script src="/admin-insights.js?v=1"></script>
   Uses core globals ($, esc, fmt, api, head, toast, VIEWS, route) and window.UI when present.
   Backend: /api/ins (api/_insights2.js), admin password required on every call. */
(function () {
'use strict';
if (typeof VIEWS === 'undefined' || typeof api !== 'function') return;

/* ---------- helpers ---------- */
const UI = () => window.UI || {};
const nf = n => Number(n || 0).toLocaleString('en-US');
const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
const ins = q => api('/api/ins?' + q);
const insPost = b => api('/api/ins', { method: 'POST', body: JSON.stringify(b) });
const notify = (msg, kind) => { try { if (UI().notify) return UI().notify(msg, kind); } catch (e) {} toast(msg); };
const DAY = 864e5;
const iso = t => new Date(t).toISOString().slice(0, 10);
const todayIso = () => iso(Date.now());
const shortD = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TZ = 6; // show hours in Dhaka time (UTC+6); data is stored in UTC hours
const flag = cc => /^[A-Z]{2}$/.test(cc) ? cc.replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0))) : '🏳️';
const fav = host => `<img class="ins-fav" src="https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
const csvCell = v => { const s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const toCsv = rows => rows.map(r => r.map(csvCell).join(',')).join('\n');
function download(name, text, type = 'text/csv') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function copyText(t) { return (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }); }
const change = (cur, prev) => {
    if (!prev && !cur) return '<span class="ins-chg flat">no change</span>';
    if (!prev) return '<span class="ins-chg up">▲ new</span>';
    const c = Math.round((cur - prev) / prev * 100);
    return `<span class="ins-chg ${c > 0 ? 'up' : c < 0 ? 'down' : 'flat'}">${c > 0 ? '▲' : c < 0 ? '▼' : '='} ${Math.abs(c)}%</span>`;
};
const kpi = (v, l, extra = '') => `<div class="kpi"><b>${v}</b><span>${l}</span>${extra ? '<div style="margin-top:.3rem">' + extra + '</div>' : ''}</div>`;
const empty = t => `<p class="mut ins-empty">${t || 'No data yet. It fills up as people visit.'}</p>`;
const bars = (rows, label = k => esc(k), onKey) => {
    if (!rows || !rows.length) return empty();
    const max = Math.max(1, ...rows.map(r => r[1]));
    return `<div class="bars">${rows.map(r => `<div class="row${onKey ? ' ins-click' : ''}"${onKey ? ` data-${onKey}="${esc(r[0])}" tabindex="0"` : ''}><i style="width:${(r[1] / max * 100).toFixed(1)}%"></i><span>${label(r[0])}</span><b>${nf(r[1])}</b></div>`).join('')}</div>`;
};

/* ---------- charts (own SVG; window.UI versions used when available) ---------- */
function lineChart(series, prev, opts = {}) {
    const W = 800, H = opts.h || 220, P = 30, all = series.map(s => s[1]).concat(prev ? prev.map(s => s[1]) : []);
    const max = Math.max(1, ...all), n = Math.max(2, series.length);
    const x = i => P + i * (W - P * 2) / (n - 1), y = v => H - P - v * (H - P * 2) / max;
    const pts = s => s.map((p, i) => `${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ');
    const step = Math.ceil(series.length / 7);
    const lab = series.map((s, i) => i % step ? '' : `<text x="${x(i)}" y="${H - 8}" fill="#64748b" font-size="11" text-anchor="middle">${esc(opts.label ? opts.label(s[0]) : shortD(s[0]))}</text>`).join('');
    const id = 'g' + Math.random().toString(36).slice(2, 7);
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(opts.aria || 'Chart')}"><defs><linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="#2563eb"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#db2777"/></linearGradient><linearGradient id="${id}f" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgba(124,58,237,.32)"/><stop offset="1" stop-color="rgba(124,58,237,0)"/></linearGradient></defs>
    <line x1="${P}" x2="${W - P}" y1="${H - P}" y2="${H - P}" stroke="rgba(255,255,255,.08)"/><text x="${P}" y="16" fill="#64748b" font-size="11">${nf(max)}</text>
    ${prev && prev.length ? `<polyline fill="none" stroke="#64748b" stroke-dasharray="5 5" stroke-width="2" points="${pts(prev.slice(0, series.length))}"/>` : ''}
    <polygon fill="url(#${id}f)" points="${x(0)},${H - P} ${pts(series)} ${x(series.length - 1)},${H - P}"/><polyline fill="none" stroke="url(#${id}l)" stroke-width="3" points="${pts(series)}"/>${lab}
    ${series.map((s, i) => `<circle cx="${x(i)}" cy="${y(s[1])}" r="9" fill="transparent"><title>${esc(opts.label ? opts.label(s[0]) : s[0])}: ${nf(s[1])}${prev && prev[i] ? ' (before: ' + nf(prev[i][1]) + ')' : ''}</title></circle>`).join('')}</svg>`;
}
function colChart(rows, opts = {}) {
    const max = Math.max(1, ...rows.map(r => r[1]));
    return `<div class="ins-cols" style="height:${opts.h || 150}px">${rows.map(r => `<div title="${esc(r[0])}: ${nf(r[1])}"><i style="height:${Math.max(2, r[1] / max * 100)}%"></i><small>${esc(r[2] != null ? r[2] : r[0])}</small></div>`).join('')}</div>`;
}
function donut(parts) {
    const tot = parts.reduce((a, p) => a + p[1], 0);
    if (!tot) return empty();
    const R0 = 52, C = 2 * Math.PI * R0; let off = 0;
    const segs = parts.map(p => { const len = p[1] / tot * C; const s = `<circle r="${R0}" cx="70" cy="70" fill="none" stroke="${p[2]}" stroke-width="22" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}"><title>${esc(p[0])}: ${nf(p[1])}</title></circle>`; off += len; return s; }).join('');
    return `<div class="ins-donut"><svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Device split"><g transform="rotate(-90 70 70)">${segs}</g><text x="70" y="76" text-anchor="middle" fill="#e2e8f0" font-size="18" font-weight="800">${nf(tot)}</text></svg>
    <div>${parts.map(p => `<div class="ins-leg"><i style="background:${p[2]}"></i>${esc(p[0])} <b>${pct(p[1], tot)}%</b> <span class="mut">${nf(p[1])}</span></div>`).join('')}</div></div>`;
}
function spark(vals) {
    try { if (UI().sparkline) { const r = UI().sparkline(vals); if (typeof r === 'string') return r; if (r && r.outerHTML) return r.outerHTML; } } catch (e) {}
    const max = Math.max(1, ...vals), W = 120, H = 30, x = i => i * W / Math.max(1, vals.length - 1);
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" class="ins-spark" aria-hidden="true"><polyline fill="none" stroke="#a78bfa" stroke-width="2" points="${vals.map((v, i) => `${x(i).toFixed(1)},${(H - 2 - v / max * (H - 4)).toFixed(1)}`).join(' ')}"/></svg>`;
}
function funnel(steps) {
    const top = Math.max(1, steps[0][1]);
    return `<div class="ins-funnel">${steps.map((s, i) => `<div class="ins-fstep"><div class="ins-fbar"><i style="width:${Math.max(1.5, s[1] / top * 100)}%"></i><span>${esc(s[0])}</span><b>${nf(s[1])}</b></div>
        <small class="mut">${i ? pct(s[1], steps[i - 1][1]) + '% of previous step · ' : ''}${pct(s[1], top)}% of visits</small></div>`).join('')}</div>`;
}

/* ---------- drawer (side panel) ---------- */
function drawer(title, html) {
    closeDrawer();
    const d = document.createElement('div'); d.className = 'ins-drawer'; d.id = 'insDrawer';
    d.innerHTML = `<div class="ins-dback" data-close></div><aside role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="ins-dhead"><b>${esc(title)}</b><button class="btn ghost sm" data-close aria-label="Close">✕</button></div><div class="ins-dbody">${html}</div></aside>`;
    d.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDrawer(); });
    document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('on'));
    return d.querySelector('.ins-dbody');
}
function closeDrawer() { const d = $('insDrawer'); if (d) d.remove(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
window.addEventListener('hashchange', closeDrawer);

/* ---------- date range control (shared by traffic, goals, fifi) ---------- */
const RKEY = 'adm-ins-range';
function getRange() {
    let r = null; try { r = JSON.parse(sessionStorage.getItem(RKEY)); } catch (e) {}
    if (!r || !r.from) { const to = todayIso(); r = { preset: 30, from: iso(Date.now() - 29 * DAY), to }; }
    if (r.preset) { r.to = todayIso(); r.from = iso(Date.now() - (r.preset - 1) * DAY); }
    return r;
}
function setRange(r) { try { sessionStorage.setItem(RKEY, JSON.stringify(r)); } catch (e) {} }
const rangeQ = r => `from=${r.from}&to=${r.to}`;
function rangeBar(r) {
    return `<div class="ins-range">${[7, 30, 90, 365].map(d => `<button class="btn ${r.preset === d ? '' : 'ghost'} sm" data-rp="${d}">${d === 365 ? '1 year' : d + ' days'}</button>`).join('')}
    <label class="ins-custom"><input type="date" id="rgFrom" value="${r.from}" max="${todayIso()}" aria-label="From date"><span class="mut">to</span><input type="date" id="rgTo" value="${r.to}" max="${todayIso()}" aria-label="To date"><button class="btn ghost sm" id="rgGo">Apply</button></label></div>`;
}
function bindRange(m) {
    m.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { setRange({ preset: +b.dataset.rp }); route(); });
    const go = m.querySelector('#rgGo');
    if (go) go.onclick = () => { const f = $('rgFrom').value, t = $('rgTo').value; if (!f || !t) return notify('Pick both dates'); setRange({ preset: 0, from: f <= t ? f : t, to: f <= t ? t : f }); route(); };
}
const rangeLabel = (f, t) => `${shortD(f)} to ${shortD(t)}`;

/* ---------- styles ---------- */
const st = document.createElement('style');
st.textContent = `
.ins-pulse{display:inline-block;width:10px;height:10px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:insPulse 1.8s infinite;margin-right:6px;vertical-align:middle}
@keyframes insPulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.6)}70%{box-shadow:0 0 0 12px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
@media (prefers-reduced-motion:reduce){.ins-pulse{animation:none}}
.ins-big{font:800 3rem system-ui;line-height:1}
.ins-chg{font-size:.76rem;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.05)}
.ins-chg.up{color:#86efac}.ins-chg.down{color:#fca5a5}.ins-chg.flat{color:var(--mut)}
.ins-fav{width:16px;height:16px;border-radius:4px;vertical-align:-3px;margin-right:6px;background:#1e293b}
.ins-range{display:flex;gap:.35rem;flex-wrap:wrap;align-items:center}
.ins-custom{display:flex;gap:.35rem;align-items:center}.ins-custom input{width:auto;padding:6px 8px;font-size:.82rem;color-scheme:dark}
.ins-cols{display:flex;align-items:flex-end;gap:3px;padding-bottom:18px}
.ins-cols div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative;min-width:0}
.ins-cols i{display:block;width:100%;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#7c3aed,#2563eb)}
.ins-cols small{position:absolute;bottom:-18px;font-size:.66rem;color:#64748b;white-space:nowrap}
.ins-heat{display:grid;grid-template-columns:36px repeat(24,1fr);gap:2px;font-size:.64rem;color:#64748b;overflow-x:auto}
.ins-heat div{aspect-ratio:1;border-radius:3px;min-width:9px}.ins-heat span{display:flex;align-items:center}
.ins-donut{display:flex;gap:1rem;align-items:center;flex-wrap:wrap}.ins-leg{display:flex;gap:.45rem;align-items:center;font-size:.9rem;margin:.25rem 0}.ins-leg i{width:12px;height:12px;border-radius:3px;display:inline-block}
.ins-click{cursor:pointer}.ins-click:hover span{color:#c4b5fd}
.ins-funnel{display:grid;gap:.7rem;margin-top:.6rem}.ins-fbar{position:relative;display:flex;justify-content:space-between;padding:.55rem .7rem;border-radius:10px;background:rgba(255,255,255,.03);overflow:hidden}
.ins-fbar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,rgba(37,99,235,.45),rgba(219,39,119,.3));z-index:0}.ins-fbar span,.ins-fbar b{position:relative;z-index:1}
.ins-drawer{position:fixed;inset:0;z-index:300}.ins-dback{position:absolute;inset:0;background:rgba(2,6,23,.6);opacity:0;transition:opacity .2s}
.ins-drawer aside{position:absolute;top:0;right:0;bottom:0;width:min(560px,100vw);background:#0b1224;border-left:1px solid var(--line);transform:translateX(100%);transition:transform .25s;display:flex;flex-direction:column}
.ins-drawer.on .ins-dback{opacity:1}.ins-drawer.on aside{transform:none}
.ins-dhead{display:flex;justify-content:space-between;align-items:center;padding:1rem 1.1rem;border-bottom:1px solid var(--line);gap:.6rem}.ins-dhead b{overflow-wrap:anywhere}
.ins-dbody{padding:1rem 1.1rem;overflow:auto;flex:1}
.ins-tools{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.8rem}.ins-tools input,.ins-tools select{width:auto;flex:1;min-width:140px;padding:8px 10px}
.ins-tbl{overflow-x:auto}.ins-tbl table{min-width:720px}
.ins-src{display:inline-block;font-size:.68rem;font-weight:700;padding:1px 7px;border-radius:99px;margin:1px 2px 1px 0;background:rgba(37,99,235,.2);color:#93c5fd}
.ins-src.newsletter{background:rgba(219,39,119,.18);color:#f9a8d4}.ins-src.contact{background:rgba(34,197,94,.15);color:#86efac}
.ins-tag{display:inline-block;font-size:.68rem;padding:1px 7px;border-radius:6px;margin:1px 2px 1px 0;border:1px solid var(--line);color:var(--mut)}
.ins-st{font-size:.8rem;padding:5px 8px;width:auto}
.ins-kan{display:grid;grid-template-columns:repeat(5,minmax(200px,1fr));gap:.7rem;overflow-x:auto;padding-bottom:.6rem}
.ins-col{background:rgba(255,255,255,.02);border:1px solid var(--line);border-radius:14px;padding:.6rem;min-height:200px;transition:border-color .15s,background .15s}
.ins-col.over{border-color:#a78bfa;background:rgba(124,58,237,.08)}.ins-col h4{margin:.1rem .2rem .6rem;font-size:.82rem;display:flex;justify-content:space-between}
.ins-card{background:var(--card);border:1px solid var(--line);border-radius:11px;padding:.55rem .65rem;margin-bottom:.45rem;cursor:grab;font-size:.85rem}
.ins-card.drag{opacity:.4}.ins-card b{display:block;overflow-wrap:anywhere}.ins-card small{color:var(--mut);overflow-wrap:anywhere}
.ins-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;margin-top:1rem}
.ins-digest{white-space:pre-wrap;font-size:1rem;line-height:1.7;background:rgba(255,255,255,.02);border:1px solid var(--line);border-radius:14px;padding:1rem 1.2rem}
.ins-note{font-size:.82rem;color:var(--mut);margin:.4rem 0 0}
.ins-g{display:grid;grid-template-columns:1fr 1fr;gap:1rem}@media(max-width:900px){.ins-g{grid-template-columns:1fr}}
.ins-msg{border-left:3px solid #7c3aed;padding:.3rem .7rem;margin:.5rem 0;background:rgba(255,255,255,.02);border-radius:0 8px 8px 0;font-size:.9rem;white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:560px){.ins-big{font-size:2.3rem}.ins-custom{width:100%}.ins-custom input{flex:1}}
`;
document.head.appendChild(st);

/* ---------- sidebar ---------- */
const side = $('side');
if (side && !side.querySelector('a.tab[href="#live"]')) {
    const html = `<div class="sec">Insights</div>
<a class="tab" href="#live">🟢 Realtime</a>
<a class="tab" href="#traffic">📊 Traffic deep dive</a>
<a class="tab" href="#goals">🎯 Goals &amp; funnels</a>
<a class="tab" href="#crm">🤝 Leads CRM <span class="n" id="nLeads" hidden></span></a>
<a class="tab" href="#fifistats">🤖 Fifi analytics</a>
<a class="tab" href="#digest">📰 Weekly digest</a>`;
    const community = [...side.querySelectorAll('.sec')].find(s => /community/i.test(s.textContent));
    const anchor = community || side.querySelector('a.tab[href="#fifi"]') || side.querySelector('.grow');
    if (anchor) anchor.insertAdjacentHTML('beforebegin', html);
}

/* ---------- 1. realtime ---------- */
let liveTimer = null;
const stopLive = () => { clearInterval(liveTimer); liveTimer = null; };
window.addEventListener('hashchange', () => { if (location.hash !== '#live') stopLive(); });
VIEWS.live = async (m) => {
    stopLive();
    m.innerHTML = head('<span class="ins-pulse" aria-hidden="true"></span>Realtime', '<span class="mut" id="lvAt" style="font-size:.85rem"></span><button class="btn ghost sm" id="lvR">↻ Refresh</button>') + '<div id="lvBody">' + empty('Loading live data...') + '</div>';
    const draw = async () => {
        if (!m.isConnected || location.hash !== '#live') return stopLive();
        let d; try { d = await ins('s=live'); } catch (e) { const b = $('lvBody'); if (b) b.innerHTML = `<div class="card err">${esc(e.message)}</div>`; return; }
        const b = $('lvBody'); if (!b) return;
        const localMin = k => { const t = Date.UTC(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6, 8), +k.slice(8, 10), +k.slice(10, 12)); return new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
        b.innerHTML = `<div class="kpis" style="margin-bottom:1rem">
            <div class="kpi"><b class="ins-big">${nf(d.last5)}</b><span><span class="ins-pulse" aria-hidden="true"></span>Page views, last 5 minutes</span></div>
            <div class="kpi"><b class="ins-big">${nf(d.last30)}</b><span>Page views, last 30 minutes</span></div>
            <div class="kpi"><b class="ins-big">${nf(d.pages30.length)}</b><span>Pages being read (30 min)</span></div></div>
            <div class="card"><div class="head" style="margin:0 0 .4rem"><b>Views per minute</b><span class="mut" style="font-size:.8rem">oldest on the left, now on the right</span></div>${colChart(d.perMin.map((p, i) => [localMin(p[0]), p[1], i % 5 === 4 || i === d.perMin.length - 1 ? localMin(p[0]) : '']), { h: 140 })}</div>
            <div class="grid3"><div class="card"><b>Live now (5 min)</b>${bars(d.pages5, k => esc(k), 'pg')}</div><div class="card"><b>Last 30 minutes</b>${bars(d.pages30, k => esc(k), 'pg')}</div>
            <div class="card"><b>Recent referrers</b>${bars(d.refs, k => fav(k) + esc(k))}</div></div>
            <p class="mut ins-note">Counts page views, not people: nothing identifies a visitor. Refreshes every 10 seconds while this tab is open.</p>`;
        const at = $('lvAt'); if (at) at.textContent = 'Updated ' + new Date(d.t || Date.now()).toLocaleTimeString('en-GB');
    };
    m.querySelector('#lvR').onclick = draw;
    m.addEventListener('click', e => { const r = e.target.closest('[data-pg]'); if (r) pageDrawer(r.dataset.pg); });
    await draw();
    liveTimer = setInterval(() => { if (!document.hidden) draw(); }, 10000);
};

/* ---------- 2. traffic deep dive ---------- */
function heatmap(dates, hourlyUtc) {
    // dow x hour grid in Dhaka time
    const g = Array.from({ length: 7 }, () => Array(24).fill(0));
    dates.forEach((d, i) => (hourlyUtc[i] || []).forEach((v, h) => {
        if (!v) return; const t = Date.parse(d + 'T00:00:00Z') + (h + TZ) * 36e5, dt = new Date(t);
        g[dt.getUTCDay()][dt.getUTCHours()] += v;
    }));
    const max = Math.max(1, ...g.flat());
    let html = '<span></span>' + Array.from({ length: 24 }, (_, h) => `<span style="justify-content:center">${h % 3 ? '' : h}</span>`).join('');
    [1, 2, 3, 4, 5, 6, 0].forEach(dw => {
        html += `<span>${DOW[dw]}</span>` + g[dw].map((v, h) => `<div title="${DOW[dw]} ${String(h).padStart(2, '0')}:00, ${nf(v)} views" style="background:${v ? `rgba(124,58,237,${(0.12 + v / max * 0.88).toFixed(2)})` : 'rgba(255,255,255,.03)'}"></div>`).join('');
    });
    return `<div class="ins-heat" role="img" aria-label="Views by weekday and hour">${html}</div>`;
}
const dowRows = series => { const t = Array(7).fill(0), c = Array(7).fill(0); series.forEach(([d, v]) => { const w = new Date(d + 'T00:00:00Z').getUTCDay(); t[w] += v; c[w]++; }); return [1, 2, 3, 4, 5, 6, 0].map(w => [DOW[w], c[w] ? Math.round(t[w] / c[w] * 10) / 10 : 0]); };

VIEWS.traffic = async (m) => {
    const r = getRange();
    m.innerHTML = head('Traffic deep dive', rangeBar(r) + '<button class="btn ghost sm" id="trCsv">⬇ CSV</button>') + empty('Loading...');
    bindRange(m);
    const d = await ins('s=traffic&' + rangeQ(r)), c = d.cur, p = d.prev, days = c.series.length || 1;
    const ent = a => a.entry.reduce((s, x) => s + x[1], 0), mob = a => (a.devices.mobile || 0), devT = a => (a.devices.mobile || 0) + (a.devices.desktop || 0);
    const mobShare = a => devT(a) ? Math.round(mob(a) / devT(a) * 100) : 0;
    const evT = a => Object.values(a.events || {}).reduce((s, x) => s + x, 0);
    const best = c.series.reduce((b, x) => x[1] > b[1] ? x : b, ['', 0]);
    const body = document.createElement('div');
    body.innerHTML = `<p class="mut" style="margin:-.4rem 0 1rem">${rangeLabel(d.from, d.to)}, compared with ${rangeLabel(d.prevFrom, d.prevTo)}.</p>
    <div class="kpis" style="margin-bottom:1rem">
        ${kpi(nf(c.total), 'Page views', change(c.total, p.total))}
        ${kpi(nf(Math.round(c.total / days)), 'Daily average', change(c.total, p.total))}
        ${kpi(nf(ent(c)), 'Visits (entry views)', change(ent(c), ent(p)))}
        ${kpi(ent(c) ? (c.total / ent(c)).toFixed(1) : '0', 'Pages per visit', change(ent(c) ? c.total / ent(c) : 0, ent(p) ? p.total / ent(p) : 0))}
        ${kpi(mobShare(c) + '%', 'On mobile', change(mobShare(c), mobShare(p)))}
        ${kpi(nf(evT(c)), 'Goal events', change(evT(c), evT(p)))}
        ${kpi(best[1] ? shortD(best[0]) : 'None', 'Best day' + (best[1] ? ' (' + nf(best[1]) + ')' : ''))}</div>
    <div class="card"><div class="head" style="margin:0"><b>Views per day</b><span class="mut" style="font-size:.8rem">solid: this period · dashed: previous period</span></div>${lineChart(c.series, p.series, { aria: 'Views per day' })}</div>
    <div class="ins-g"><div class="card"><b>When people visit</b> <span class="mut" style="font-size:.8rem">(Dhaka time)</span><div style="margin-top:.7rem">${heatmap(c.series.map(s => s[0]), c.hourlyUtc || [])}</div></div>
    <div class="card"><b>Average views by weekday</b><div style="margin-top:.8rem">${colChart(dowRows(c.series), { h: 170 })}</div></div></div>
    <div class="grid3"><div class="card"><b>Top pages</b> <span class="mut" style="font-size:.8rem">click for details</span>${bars(c.pages.slice(0, 20), k => esc(k), 'pg')}</div>
    <div class="card"><b>Entry pages</b> <span class="mut" style="font-size:.8rem">first page of a visit</span>${bars(c.entry.slice(0, 15), k => esc(k), 'pg')}</div>
    <div class="card"><b>Top referrers</b>${bars(c.refs.slice(0, 15), k => fav(k) + esc(k))}</div></div>
    <div class="grid3"><div class="card"><b>Campaigns (utm_campaign)</b>${bars(c.utm.campaign)}</div><div class="card"><b>Sources (utm_source)</b>${bars(c.utm.source)}</div><div class="card"><b>Mediums (utm_medium)</b>${bars(c.utm.medium)}</div></div>
    <div class="ins-g"><div class="card"><b>Countries</b>${bars(c.countries.slice(0, 15), k => flag(k) + ' ' + esc(k))}</div>
    <div class="card"><b>Mobile vs desktop</b><div style="margin-top:.8rem">${donut([['Mobile', mob(c), '#db2777'], ['Desktop', c.devices.desktop || 0, '#2563eb']])}</div></div></div>
    <p class="mut ins-note">Counts only. No cookies, IPs or personal data are stored; bots and admin pages are ignored. Hour and entry data start from the day this update went live. Add ?utm_source=linkedin&amp;utm_campaign=name to links you share to see them under Campaigns.</p>`;
    m.querySelector('.ins-empty').replaceWith(body);
    body.addEventListener('click', e => { const row = e.target.closest('[data-pg]'); if (row) pageDrawer(row.dataset.pg, r); });
    body.addEventListener('keydown', e => { const row = e.target.closest('[data-pg]'); if (row && e.key === 'Enter') pageDrawer(row.dataset.pg, r); });
    $('trCsv').onclick = () => {
        const S = [['Traffic report', d.from, d.to], [], ['date', 'views', 'previous period date', 'previous views']];
        c.series.forEach((s, i) => S.push([s[0], s[1], (p.series[i] || [])[0] || '', (p.series[i] || [])[1] || 0]));
        const sec = (title, rows, cols = ['name', 'count']) => { S.push([], [title], cols); rows.forEach(x => S.push(x)); };
        sec('Pages', c.pages); sec('Entry pages', c.entry); sec('Referrers', c.refs); sec('Countries', c.countries);
        sec('UTM source', c.utm.source); sec('UTM medium', c.utm.medium); sec('UTM campaign', c.utm.campaign);
        sec('Devices', Object.entries(c.devices)); sec('Goal events', Object.entries(c.events || {}));
        sec('Hour of day (UTC)', c.hoursUtc.map((v, h) => [h, v]), ['hour_utc', 'views']);
        download(`traffic-${d.from}-to-${d.to}.csv`, toCsv(S));
    };
};
async function pageDrawer(path, r) {
    r = r || getRange();
    const b = drawer(path, empty('Loading...'));
    try {
        const d = await ins('s=page&p=' + encodeURIComponent(path) + '&' + rangeQ(r));
        b.innerHTML = `<div class="kpis" style="margin-bottom:1rem">${kpi(nf(d.total), 'Views')}${kpi(nf(d.entries), 'Visits started here')}${kpi(nf(Math.round(d.total / Math.max(1, d.series.length) * 10) / 10), 'Per day')}</div>
        <div class="card"><b>Daily views</b> <span class="mut" style="font-size:.8rem">${rangeLabel(d.from, d.to)}</span>${lineChart(d.series, null, { h: 180, aria: 'Daily views for ' + path })}</div>
        <div class="card"><b>Referrers to this page</b>${bars(d.refs, k => fav(k) + esc(k))}</div>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap"><a class="btn ghost sm" href="${esc(path)}" target="_blank" rel="noopener">Open page ↗</a><button class="btn ghost sm" id="pgCsv">⬇ CSV</button></div>`;
        $('pgCsv').onclick = () => download('page' + path.replace(/[^\w]+/g, '-') + '.csv', toCsv([['date', 'views']].concat(d.series, [[], ['referrer', 'views']], d.refs)));
    } catch (e) { b.innerHTML = `<div class="card err">${esc(e.message)}</div>`; }
}

/* ---------- 3. goals & funnels ---------- */
const GOALS = [
    ['out:linkedin', 'LinkedIn clicks', '💼'], ['out:behance', 'Behance clicks', '🎨'], ['out:email', 'Email clicks', '✉️'], ['out:calendly', 'Calendly opens', '📅'],
    ['dl:resume', 'Resume downloads', '📄'], ['form:contact', 'Contact form sends', '📨'], ['nl:signup', 'Newsletter signups', '📬'], ['tool:*', 'Tool runs', '🛠️']
];
const goalVal = (ev, k) => k.endsWith('*') ? Object.entries(ev).filter(([n]) => n.startsWith(k.slice(0, -1))).reduce((s, x) => s + x[1], 0) : (ev[k] || 0);
const EV_LABEL = k => ({ 'out:linkedin': 'LinkedIn', 'out:behance': 'Behance', 'out:github': 'GitHub', 'out:calendly': 'Calendly', 'out:email': 'Email (mailto)', 'out:whatsapp': 'WhatsApp', 'out:twitter': 'X / Twitter', 'out:instagram': 'Instagram', 'out:facebook': 'Facebook', 'out:youtube': 'YouTube', 'out:other': 'Other outbound links', 'dl:resume': 'Resume PDF', 'dl:pdf': 'Other PDFs', 'form:contact': 'Contact form submit', 'nl:signup': 'Newsletter signup' }[k] || (k.startsWith('tool:') ? 'Tool run: ' + k.slice(5) : k));
VIEWS.goals = async (m) => {
    const r = getRange();
    m.innerHTML = head('Goals &amp; funnels', rangeBar(r) + '<button class="btn ghost sm" id="glCsv">⬇ CSV</button>') + empty('Loading...');
    bindRange(m);
    const d = await ins('s=goals&' + rangeQ(r)), ev = d.events, v = d.views;
    const toolRuns = goalVal(ev, 'tool:*'), sent = Math.max(ev['form:contact'] || 0, v.sent);
    const body = document.createElement('div');
    body.innerHTML = `<p class="mut" style="margin:-.4rem 0 1rem">${rangeLabel(d.from, d.to)}</p>
    <div class="kpis" style="margin-bottom:1rem">${GOALS.map(([k, l, i]) => kpi(nf(goalVal(ev, k)), i + ' ' + l, spark(d.daily.map(x => goalVal(x[1], k))))).join('')}</div>
    <div class="ins-g"><div class="card"><b>Funnel: free tools</b>${funnel([['Site visits (views)', v.total], ['Viewed a tool page', v.tools], ['Used a tool', toolRuns]])}</div>
    <div class="card"><b>Funnel: contact</b>${funnel([['Site visits (views)', v.total], ['Viewed /contact', v.contact], ['Sent a message', sent]])}</div></div>
    <div class="card"><b>Goal events per day</b>${lineChart(d.daily.map(x => [x[0], Object.values(x[1]).reduce((s, y) => s + y, 0)]), null, { aria: 'Goal events per day' })}</div>
    <div class="ins-g"><div class="card"><b>All events</b>${bars(Object.entries(ev).sort((a, b) => b[1] - a[1]), k => esc(EV_LABEL(k)))}</div>
    <div class="card"><b>Tool counters (all time)</b>${bars(d.toolCounters)}<p class="ins-note">Tool pages in the funnel: ${d.toolPages.map(esc).join(', ')}</p></div></div>
    <p class="mut ins-note">Events are counted by name only (for example "out:linkedin"). Nothing about the visitor is stored. Message sends use the larger of contact form submits and /message-sent views.</p>`;
    m.querySelector('.ins-empty').replaceWith(body);
    $('glCsv').onclick = () => {
        const names = [...new Set(d.daily.flatMap(x => Object.keys(x[1])))].sort();
        download(`goals-${d.from}-to-${d.to}.csv`, toCsv([['date'].concat(names)].concat(d.daily.map(x => [x[0]].concat(names.map(n => x[1][n] || 0))), [[], ['funnel', 'step', 'count'], ['tools', 'visits', v.total], ['tools', 'tool page views', v.tools], ['tools', 'tool runs', toolRuns], ['contact', 'visits', v.total], ['contact', 'contact views', v.contact], ['contact', 'messages sent', sent]])));
    };
};

/* ---------- 4. leads CRM ---------- */
const ST = { new: 'New', contacted: 'Contacted', talks: 'In talks', won: 'Won', lost: 'Lost' };
const ST_C = { new: '#60a5fa', contacted: '#fbbf24', talks: '#a78bfa', won: '#4ade80', lost: '#f87171' };
let CRM = null;
const firstName = p => (p.name || p.email.split('@')[0]).split(/\s+/)[0].replace(/^./, c => c.toUpperCase());
function mailto(p) {
    const subj = p.sources.includes('fifi') ? 'Following up on your chat with Fifi on fardinraafi.com' : 'Thanks for subscribing to my newsletter';
    const intro = p.sources.includes('fifi') ? `Thanks for leaving your details on my site${p.company ? ' (and for mentioning ' + p.company + ')' : ''}. I read your note and would love to help.` : 'Thanks for subscribing to my newsletter. Glad to have you here.';
    const body = `Hi ${firstName(p)},\n\n${intro}\n\nWould you be open to a quick 15 minute call this week? Here is my calendar: https://calendly.com/fardinraafi\n\nBest,\nFardin Rahman Khan Raafi\nhttps://fardinraafi.com`;
    return `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
}
async function saveCrm(p, patch) {
    try { await insPost(Object.assign({ action: 'crm', id: p.id }, patch)); Object.assign(p, patch, patch.tags != null ? { tags: String(patch.tags).split(',').map(t => t.trim().toLowerCase()).filter(Boolean) } : {}); notify('Saved'); return true; }
    catch (e) { notify(e.message, 'error'); return false; }
}
VIEWS.crm = async (m) => {
    const d = await ins('s=crm'); CRM = d.people;
    const badge = () => { const nl = $('nLeads'), n = CRM.filter(p => p.status === 'new' && p.sources.includes('fifi')).length; if (nl) { nl.textContent = n || ''; nl.hidden = !n; } };
    badge();
    let mode = sessionStorage.getItem('adm-crm-mode') || 'table';
    const allTags = [...new Set(CRM.flatMap(p => p.tags))].sort();
    m.innerHTML = head('Leads CRM', '<button class="btn ghost sm" id="crMode"></button><button class="btn ghost sm" id="crCsv">⬇ CSV</button>') + `
    <div class="kpis" style="margin-bottom:1rem" id="crK"></div>
    <div class="card"><div class="ins-tools"><input id="crQ" placeholder="Search name, email, company, notes..." aria-label="Search people">
    <select id="crSrc" aria-label="Source"><option value="">All sources</option><option value="fifi">Fifi chat leads</option><option value="newsletter">Newsletter</option></select>
    <select id="crSt" aria-label="Status"><option value="">All statuses</option>${Object.keys(ST).map(k => `<option value="${k}">${ST[k]}</option>`).join('')}</select>
    <select id="crTag" aria-label="Tag"><option value="">All tags</option>${allTags.map(t => `<option>${esc(t)}</option>`).join('')}</select></div>
    <div id="crBody"></div></div>
    <div class="card"><b>Contact form messages</b><p class="mut" style="margin:.3rem 0 .6rem">The contact page sends straight to ${esc(d.contactForm.provider)}, so those messages are not stored here. Open them in the inbox, then add the person by replying from there.</p><a class="btn ghost sm" href="${esc(d.contactForm.url)}" target="_blank" rel="noopener">Open ${esc(d.contactForm.provider)} inbox ↗</a></div>
    <p class="mut ins-note">Private: only visible with the admin password. People listed here chose to share their email (Fifi chat or newsletter).</p>`;
    const filt = () => {
        const q = $('crQ').value.toLowerCase().trim(), src = $('crSrc').value, s = $('crSt').value, tg = $('crTag').value;
        return CRM.filter(p => (!src || p.sources.includes(src)) && (!s || p.status === s) && (!tg || p.tags.includes(tg)) &&
            (!q || [p.name, p.email, p.company, p.note, p.tags.join(' '), p.msgs.map(x => x.msg).join(' ')].join(' ').toLowerCase().includes(q)));
    };
    const srcPills = p => p.sources.map(s => `<span class="ins-src ${s}">${s === 'fifi' ? 'Fifi' : s === 'newsletter' ? 'Newsletter' : esc(s)}</span>`).join('');
    const tagPills = p => p.tags.map(t => `<span class="ins-tag">#${esc(t)}</span>`).join('');
    const stSel = p => `<select class="ins-st" data-st="${esc(p.id)}" aria-label="Status for ${esc(p.email)}" style="border-color:${ST_C[p.status]}">${Object.keys(ST).map(k => `<option value="${k}" ${p.status === k ? 'selected' : ''}>${ST[k]}</option>`).join('')}</select>`;
    const acts = p => `<a class="btn ghost sm" href="${esc(mailto(p))}" title="Reply with template">✉ Reply</a> <button class="btn ghost sm" data-copy="${esc(p.email)}" title="Copy email">⧉</button> <button class="btn ghost sm" data-open="${esc(p.id)}">Notes</button>`;
    const table = rows => rows.length ? `<div class="ins-tbl"><table><thead><tr><th>Person</th><th>Source</th><th>First seen</th><th>Status</th><th>Tags</th><th></th></tr></thead><tbody>${rows.map(p => `<tr>
        <td><b>${esc(p.name || firstName(p))}</b>${p.company ? ' <span class="mut">· ' + esc(p.company) + '</span>' : ''}<br><small class="mut">${esc(p.email)}</small>${p.note ? '<br><small class="mut">📝 ' + esc(p.note.slice(0, 70)) + (p.note.length > 70 ? '...' : '') + '</small>' : ''}</td>
        <td>${srcPills(p)}</td><td class="mut" style="white-space:nowrap">${p.first ? fmt(p.first) : 'Unknown'}</td><td>${stSel(p)}</td><td>${tagPills(p)}</td><td class="r">${acts(p)}</td></tr>`).join('')}</tbody></table></div>` : empty('Nobody matches these filters.');
    const kanban = rows => `<div class="ins-kan">${Object.keys(ST).map(k => { const col = rows.filter(p => p.status === k); return `<div class="ins-col" data-col="${k}"><h4><span style="color:${ST_C[k]}">● ${ST[k]}</span><span class="mut">${col.length}</span></h4>${col.map(p => `<div class="ins-card" draggable="true" data-id="${esc(p.id)}"><b>${esc(p.name || firstName(p))}</b><small>${esc(p.email)}</small><div style="margin-top:.3rem">${srcPills(p)}${tagPills(p)}</div><div style="margin-top:.4rem;display:flex;gap:.3rem;flex-wrap:wrap">${stSel(p)} <button class="btn ghost sm" data-open="${esc(p.id)}">Open</button></div></div>`).join('')}</div>`; }).join('')}</div><p class="ins-note">Drag a card to another column, or use its status menu.</p>`;
    const draw = () => { badge(); $('crK').innerHTML = kpi(nf(CRM.length), 'People') + Object.keys(ST).map(k => kpi(nf(CRM.filter(p => p.status === k).length), ST[k])).join(''); $('crMode').textContent = mode === 'table' ? '▦ Board view' : '☰ Table view'; $('crBody').innerHTML = mode === 'table' ? table(filt()) : kanban(filt()); };
    ['crQ', 'crSrc', 'crSt', 'crTag'].forEach(id => { $(id).oninput = draw; $(id).onchange = draw; });
    $('crMode').onclick = () => { mode = mode === 'table' ? 'board' : 'table'; sessionStorage.setItem('adm-crm-mode', mode); draw(); };
    $('crCsv').onclick = () => download('leads-crm.csv', toCsv([['name', 'email', 'company', 'sources', 'first_seen', 'last_seen', 'status', 'tags', 'notes', 'messages']].concat(filt().map(p => [p.name, p.email, p.company, p.sources.join('|'), p.first ? new Date(p.first).toISOString() : '', p.last ? new Date(p.last).toISOString() : '', ST[p.status], p.tags.join('|'), p.note, p.msgs.map(x => x.msg).join(' || ')]))));
    const byId = id => CRM.find(p => p.id === id);
    const cb = $('crBody');
    cb.addEventListener('change', async e => { const s = e.target.closest('[data-st]'); if (!s) return; const p = byId(s.dataset.st); if (p && await saveCrm(p, { status: s.value })) draw(); });
    cb.addEventListener('click', e => {
        const c = e.target.closest('[data-copy]'); if (c) { copyText(c.dataset.copy).then(() => notify('Email copied')); return; }
        const o = e.target.closest('[data-open]'); if (o) personDrawer(byId(o.dataset.open), draw);
    });
    let dragId = null;
    cb.addEventListener('dragstart', e => { const c = e.target.closest('.ins-card'); if (!c) return; dragId = c.dataset.id; c.classList.add('drag'); try { e.dataTransfer.setData('text/plain', dragId); e.dataTransfer.effectAllowed = 'move'; } catch (x) {} });
    cb.addEventListener('dragend', e => { const c = e.target.closest('.ins-card'); if (c) c.classList.remove('drag'); cb.querySelectorAll('.over').forEach(x => x.classList.remove('over')); });
    cb.addEventListener('dragover', e => { const col = e.target.closest('.ins-col'); if (!col) return; e.preventDefault(); cb.querySelectorAll('.over').forEach(x => x !== col && x.classList.remove('over')); col.classList.add('over'); });
    cb.addEventListener('drop', async e => { const col = e.target.closest('.ins-col'); if (!col) return; e.preventDefault(); const p = byId(dragId); dragId = null; if (p && p.status !== col.dataset.col && await saveCrm(p, { status: col.dataset.col })) draw(); else draw(); });
    draw();
};
function personDrawer(p, redraw) {
    if (!p) return;
    const b = drawer(p.name || p.email, `
        <p style="margin-top:0"><a href="${esc(mailto(p))}">${esc(p.email)}</a>${p.company ? ' · ' + esc(p.company) : ''}</p>
        <p class="mut" style="font-size:.85rem">First seen ${p.first ? fmt(p.first) : 'unknown'}${p.last && p.last !== p.first ? ' · last ' + fmt(p.last) : ''}${p.page ? ' · on ' + esc(p.page) : ''}${p.touched ? ' · updated ' + fmt(p.touched) : ''}</p>
        ${p.msgs.length ? '<b>What they wrote</b>' + p.msgs.map(x => `<div class="ins-msg">${esc(x.msg)}<br><small class="mut">${fmt(x.t)}</small></div>`).join('') : ''}
        <div style="display:grid;gap:.7rem;margin-top:1rem">
        <label class="mut" style="font-size:.85rem">Status<select id="pdSt">${Object.keys(ST).map(k => `<option value="${k}" ${p.status === k ? 'selected' : ''}>${ST[k]}</option>`).join('')}</select></label>
        <label class="mut" style="font-size:.85rem">Tags (comma separated)<input id="pdTags" value="${esc(p.tags.join(', '))}" placeholder="b2b, website, hot"></label>
        <label class="mut" style="font-size:.85rem">Notes<textarea id="pdNote" rows="6" maxlength="2000" placeholder="Call notes, next steps...">${esc(p.note)}</textarea></label>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap"><button class="btn" id="pdSave">Save</button><a class="btn ghost" href="${esc(mailto(p))}">✉ Reply with template</a><button class="btn ghost" id="pdCopy">⧉ Copy email</button></div></div>`);
    b.querySelector('#pdCopy').onclick = () => copyText(p.email).then(() => notify('Email copied'));
    b.querySelector('#pdSave').onclick = async () => {
        const btn = b.querySelector('#pdSave'); btn.disabled = true;
        const ok = await saveCrm(p, { status: $('pdSt').value, note: $('pdNote').value, tags: $('pdTags').value });
        btn.disabled = false; if (ok) { p.touched = Date.now(); closeDrawer(); redraw && redraw(); }
    };
}

/* ---------- 5. Fifi analytics ---------- */
VIEWS.fifistats = async (m) => {
    const r = getRange();
    m.innerHTML = head('Fifi analytics', rangeBar(r) + '<button class="btn ghost sm" id="ffCsv">⬇ CSV</button>') + empty('Loading...');
    bindRange(m);
    const d = await ins('s=fifi&' + rangeQ(r));
    const body = document.createElement('div');
    body.innerHTML = `<p class="mut" style="margin:-.4rem 0 1rem">${rangeLabel(d.from, d.to)}</p>
    <div class="kpis" style="margin-bottom:1rem">${kpi(nf(d.chats), 'Chat messages')}${kpi(nf(d.conversations), 'Conversations started')}${kpi(nf(d.leads), 'Leads captured')}
    ${kpi((d.conversations ? pct(d.leads, d.conversations) : pct(d.leads, d.chats)) + '%', 'Lead conversion' + (d.conversations ? ' (per conversation)' : ' (per message)'))}${kpi(nf(d.gaps), 'Unanswered gaps (all time)')}${kpi(nf(d.allTime), 'Messages all time')}</div>
    <div class="card"><b>Chat messages per day</b>${lineChart(d.series, null, { aria: 'Fifi chats per day' })}</div>
    <div class="ins-g"><div class="card"><b>Most asked questions</b>${bars(d.questions.slice(0, 15))}</div><div class="card"><b>Top topics (words)</b>${bars(d.words.slice(0, 15))}</div></div>
    <div class="ins-g"><div class="card"><b>Pages where people chat</b>${bars(d.pages)}</div><div class="card"><b>Links clicked inside Fifi</b>${bars(d.clicks)}</div></div>
    <p class="mut ins-note">Questions and topics come from the latest ${nf(3000)} logged questions (no IPs). For teaching answers and full lead details, open <a href="#fifi">Fifi &amp; leads</a>.</p>`;
    m.querySelector('.ins-empty').replaceWith(body);
    $('ffCsv').onclick = () => download(`fifi-${d.from}-to-${d.to}.csv`, toCsv([['date', 'chat messages']].concat(d.series, [[], ['question', 'times']], d.questions, [[], ['word', 'times']], d.words)));
};

/* ---------- 6. weekly digest ---------- */
async function digestText() {
    const to = todayIso(), from = iso(Date.now() - 6 * DAY), q = `from=${from}&to=${to}`;
    const [t, c, f] = await Promise.all([ins('s=traffic&' + q), ins('s=crm').catch(() => ({ people: [] })), ins('s=fifi&' + q).catch(() => null)]);
    const since = Date.parse(from + 'T00:00:00Z'), cur = t.cur, prev = t.prev;
    const newLeads = c.people.filter(p => p.sources.includes('fifi') && p.msgs.some(x => x.t >= since)).length;
    const newSubs = c.people.filter(p => p.sources.includes('newsletter') && !p.sources.includes('fifi') && p.first >= since).length;
    const best = cur.series.reduce((b, x) => x[1] > b[1] ? x : b, ['', -1]);
    const chg = prev.total ? Math.round((cur.total - prev.total) / prev.total * 100) : null;
    const ev = cur.events || {}, goals = Object.values(ev).reduce((a, b) => a + b, 0);
    const lines = [
        `Weekly digest for fardinraafi.com, ${rangeLabel(from, to)}`, '',
        `• ${nf(cur.total)} page views${chg == null ? '' : `, ${chg >= 0 ? 'up' : 'down'} ${Math.abs(chg)}% on the week before (${nf(prev.total)})`}.`,
        cur.pages[0] ? `• Top page: ${cur.pages[0][0]} with ${nf(cur.pages[0][1])} views.` : '• No top page yet.',
        cur.refs[0] ? `• Top referrer: ${cur.refs[0][0]} sent ${nf(cur.refs[0][1])} views.` : '• Most visits came direct (no referrer).',
        best[1] > 0 ? `• Best day: ${new Date(best[0] + 'T00:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' })} with ${nf(best[1])} views.` : '• No standout day this week.',
        `• New leads from Fifi: ${nf(newLeads)}. New newsletter subscribers: ${nf(newSubs)}.`,
        f ? `• Fifi handled ${nf(f.chats)} chat messages${f.questions[0] ? `; the most asked was "${f.questions[0][0]}"` : ''}.` : '',
        goals ? `• Goal actions: ${nf(goals)} (resume downloads ${nf(ev['dl:resume'] || 0)}, LinkedIn clicks ${nf(ev['out:linkedin'] || 0)}, contact sends ${nf(ev['form:contact'] || 0)}).` : '',
        cur.countries[0] ? `• Most visitors came from ${flag(cur.countries[0][0])} ${cur.countries[0][0]}; ${Math.round((cur.devices.mobile || 0) / Math.max(1, (cur.devices.mobile || 0) + (cur.devices.desktop || 0)) * 100)}% on mobile.` : ''
    ].filter(x => x !== '');
    return { text: lines.join('\n'), series: cur.series };
}
VIEWS.digest = async (m) => {
    m.innerHTML = head('Weekly digest', '<button class="btn ghost sm" id="dgR">↻ Regenerate</button><button class="btn sm" id="dgCopy">⧉ Copy</button>') + empty('Writing your digest...');
    const g = await digestText();
    const body = document.createElement('div');
    body.innerHTML = `<div class="card"><div class="ins-digest" id="dgText">${esc(g.text)}</div><div style="margin-top:.8rem">${lineChart(g.series, null, { h: 140, aria: 'Views last 7 days' })}</div></div><p class="mut ins-note">Built in your browser from the last 7 days of counts. Paste it into a note, LinkedIn draft or report.</p>`;
    m.querySelector('.ins-empty').replaceWith(body);
    $('dgCopy').onclick = () => copyText(g.text).then(() => notify('Digest copied'));
    $('dgR').onclick = () => route();
};

/* ---------- 7. dashboard widgets ---------- */
async function liveWidget(el) {
    const d = await ins('s=live');
    el.innerHTML = `<div class="card" style="margin:0"><div class="head" style="margin:0 0 .3rem"><b><span class="ins-pulse" aria-hidden="true"></span>Live now</b><a href="#live" class="mut">Realtime →</a></div>
    <div style="display:flex;gap:1.6rem;align-items:flex-end;flex-wrap:wrap"><div><b class="ins-big">${nf(d.last5)}</b><div class="mut" style="font-size:.8rem">views, last 5 min</div></div><div><b style="font:800 1.6rem system-ui">${nf(d.last30)}</b><div class="mut" style="font-size:.8rem">last 30 min</div></div>${spark(d.perMin.map(x => x[1]))}</div>
    ${d.pages5[0] ? `<p class="mut" style="margin:.5rem 0 0;font-size:.85rem">Hot right now: ${esc(d.pages5[0][0])}</p>` : ''}</div>`;
}
async function goalsWidget(el) {
    const to = todayIso(), from = iso(Date.now() - 6 * DAY);
    const d = await ins(`s=goals&from=${from}&to=${to}`);
    el.innerHTML = `<div class="card" style="margin:0"><div class="head" style="margin:0 0 .3rem"><b>🎯 Goals, last 7 days</b><a href="#goals" class="mut">Funnels →</a></div>
    <table><tbody>${GOALS.map(([k, l, i]) => `<tr><td>${i} ${l}</td><td class="r"><b>${nf(goalVal(d.events, k))}</b></td></tr>`).join('')}</tbody></table></div>`;
}
window.INSIGHTS_WIDGETS = [liveWidget, goalsWidget];

const baseOverview = VIEWS.overview;
if (baseOverview && !baseOverview.__ins) {
    const wrapped = async (m) => {
        await baseOverview(m);
        if (!m.isConnected) return;
        try {
            const strip = document.createElement('div'); strip.className = 'ins-strip'; strip.id = 'insStrip';
            const firstGrid = m.querySelector('.grid2');
            if (firstGrid) firstGrid.insertAdjacentElement('beforebegin', strip); else m.appendChild(strip);
            await Promise.all(window.INSIGHTS_WIDGETS.map(async fn => {
                const el = document.createElement('div'); strip.appendChild(el);
                try { await fn(el); } catch (e) { el.remove(); }
            }));
            if (!strip.children.length) strip.remove();
        } catch (e) {}
    };
    wrapped.__ins = true;
    VIEWS.overview = wrapped;
}

/* ---------- boot: if the panel is already open on one of these views, render it ---------- */
if (!$('shell').hidden && /^#(live|traffic|goals|crm|fifistats|digest|overview)?$/.test(location.hash)) route();
})();
