/* fardinraafi.com admin: shared UI kit + shell (top bar, sidebar, shortcuts, settings, lock).
   Loaded by admin.html right after its core script and before every other admin-*.js module.
   No dependencies. Everything lives on window.UI.

   ============================ UI KIT API ============================
   Dialogs (all trap focus, close on Esc, and return focus to the opener)
     UI.modal({ title, body, actions, wide, onOpen, dismissable })  -> Promise<value>
         body: HTML string or Node. actions: [{ label, value, primary, danger, close: true }]
         Resolves with the clicked action's value, or null when dismissed. The element is UI.modal.el while open.
     UI.confirm(msg, { title, ok, cancel, danger })               -> Promise<boolean>
     UI.alert(msg, title)                                          -> Promise<void>
     UI.prompt(msg, { title, value, placeholder, ok, multiline })  -> Promise<string|null>
     UI.drawer({ title, body, onClose })                           -> { el, body, close() }   (right side panel)
     UI.closeDrawer()
   Feedback
     UI.toast(text, { type: 'ok'|'err'|'warn'|'info', undo: fn, action: { label, fn }, ms })
         Global toast(text, opts) calls this too. With undo, the toast shows an Undo button.
     UI.notify(title, text, type)   adds to the notification center (bell in the top bar), saved in localStorage
     UI.announce(text)              screen reader announcement
   Building blocks (return HTML strings unless noted)
     UI.skeleton(n, withHead)       shimmer placeholder rows
     UI.empty(icon, title, text, action)   action: { label, href } or { label, onclick: 'js code' } or HTML string
     UI.error(err, retryJs)         friendly error card with a Retry button (retryJs defaults to 'route()')
     UI.chip(text, tone)            tone: ok | bad | warn | info
     UI.sparkline(values, { w, h, label })
     UI.donut(parts, { size, thickness, center })   parts: [{ label, value, color }]
     UI.bar(rows, { fmt })          rows: [[label, value]] or [{ label, value }]
     UI.table({ cols, rows, sortable, searchable, pageSize, exportCsv, empty, onRow }) -> HTMLElement (el.update(rows))
         cols: [{ key, label, render(row) -> html, sort(row) -> value, align: 'r', csv(row) -> value }]
     UI.tabs(container, tabs, onChange, active)   tabs: [{ id, label }] -> { set(id), panel }
         Renders an ARIA tablist with arrow key support; onChange(id, panelEl).
     UI.menu(anchor, items)         popup menu; items: [{ label, icon, kbd, href, onSelect, checked }] | '-' | { header }
   Utilities
     UI.copy(text, msg)  -> Promise<bool>      UI.relTime(t) -> '5 min ago'
     UI.trap(el, { onEsc }) -> release()       focus trap helper
     UI.pref(key, fallback) / UI.setPref(key, value)   admin preferences in localStorage (prefix adm-)
     UI.lock(reason)                 show the lock screen without losing unsaved edits
     UI.commands.push({ label, sub, go })   extra entries for the Ctrl K palette
   Events on document: 'adm:unlock', 'adm:route' (detail.view), 'adm:theme' (detail.theme)
   ==================================================================== */
(function () {
'use strict';
const UI = window.UI = window.UI || {};
UI.version = '2.0.0';
UI.commands = UI.commands || [];
const d = document, root = d.documentElement;
const h = (s) => { const t = d.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
const ICON = { ok: '✓', err: '⚠', warn: '!', info: 'i' };

/* ---------- prefs ---------- */
UI.pref = (k, f) => { try { const v = localStorage.getItem('adm-' + k); return v == null ? f : v; } catch (e) { return f; } };
UI.setPref = (k, v) => { try { if (v == null) localStorage.removeItem('adm-' + k); else localStorage.setItem('adm-' + k, v); } catch (e) {} };

/* ---------- a11y helpers ---------- */
UI.announce = (t) => { const a = $('announcer'); if (!a) return; a.textContent = ''; setTimeout(() => { a.textContent = t; }, 30); };
const FOC = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"]),iframe';
const focusables = el => [...el.querySelectorAll(FOC)].filter(x => x.offsetParent !== null || x === d.activeElement);
const traps = [];
UI.trap = (el, o = {}) => {
    const prev = d.activeElement;
    const onKey = e => {
        if (traps[traps.length - 1] !== rec) return;
        if (e.key === 'Escape' && o.onEsc) { e.preventDefault(); e.stopPropagation(); o.onEsc(); return; }
        if (e.key !== 'Tab') return;
        const f = focusables(el); if (!f.length) { e.preventDefault(); el.focus(); return; }
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && (d.activeElement === a || !el.contains(d.activeElement))) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && (d.activeElement === z || !el.contains(d.activeElement))) { e.preventDefault(); a.focus(); }
    };
    const rec = { el };
    traps.push(rec); d.addEventListener('keydown', onKey, true);
    return (restore = true) => {
        d.removeEventListener('keydown', onKey, true); const i = traps.indexOf(rec); if (i > -1) traps.splice(i, 1);
        if (restore && prev && prev.focus && d.contains(prev)) prev.focus({ preventScroll: true });
    };
};

/* ---------- toasts ---------- */
UI.toast = (text, o = {}) => {
    if (typeof o === 'string') o = { type: o };
    const box = $('toasts'); if (!box) return;
    const type = o.type || (/fail|error|could not|wrong|invalid/i.test(text) ? 'err' : 'info');
    const el = h(`<div class="toast ${type}"><span aria-hidden="true">${ICON[type] || ''}</span><span class="ti2"></span></div>`);
    el.querySelector('.ti2').textContent = text;
    const act = o.undo ? { label: 'Undo', fn: o.undo } : o.action;
    if (act) { const b = h('<button class="btn ghost sm"></button>'); b.textContent = act.label; b.onclick = () => { act.fn(); close(); if (o.undo) UI.toast('Undone', { type: 'ok', ms: 1800 }); }; el.appendChild(b); }
    const x = h('<button class="ib" aria-label="Dismiss notification">✕</button>'); x.onclick = () => close(); el.appendChild(x);
    box.appendChild(el); while (box.children.length > 4) box.firstElementChild.remove();
    let timer; const start = () => { timer = setTimeout(close, o.ms || (act ? 7000 : 3800)); };
    function close() { clearTimeout(timer); el.classList.add('out'); setTimeout(() => el.remove(), 220); }
    el.onmouseenter = el.onfocusin = () => clearTimeout(timer); el.onmouseleave = start; start();
    return { close };
};

/* ---------- modal / confirm / alert / prompt ---------- */
UI.modal = (o = {}) => new Promise(res => {
    const id = 'm' + Math.random().toString(36).slice(2, 8);
    const ov = h(`<div class="ovl"><div class="modal ${o.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="${id}" tabindex="-1"><header><h2 id="${id}"></h2><button class="ib" data-x aria-label="Close dialog">✕</button></header><div class="mb"></div><footer></footer></div></div>`);
    const md = ov.firstElementChild; md.querySelector('h2').textContent = o.title || '';
    const mb = md.querySelector('.mb'); if (o.body instanceof Node) mb.appendChild(o.body); else mb.innerHTML = o.body || '';
    const ft = md.querySelector('footer'); const acts = o.actions || [{ label: 'Close', value: null, primary: true }];
    if (!acts.length) ft.remove();
    acts.forEach(a => { const b = h(`<button class="btn ${a.primary ? '' : 'ghost'} ${a.danger ? 'red' : ''}"></button>`); b.textContent = a.label; b.onclick = () => { if (a.onClick && a.onClick(md) === false) return; done(a.value === undefined ? a.label : a.value); }; ft.appendChild(b); });
    d.body.appendChild(ov);
    let release;
    function done(v) { if (!ov.isConnected) return; release(); ov.remove(); if (UI.modal.el === md) UI.modal.el = null; res(v); }
    release = UI.trap(md, { onEsc: () => o.dismissable !== false && done(null) });
    md.querySelector('[data-x]').onclick = () => done(null);
    ov.addEventListener('mousedown', e => { if (e.target === ov && o.dismissable !== false) done(null); });
    UI.modal.el = md; md.close = done;
    if (o.onOpen) o.onOpen(md, done);
    const auto = md.querySelector('[autofocus]') || ft.querySelector('.btn:not(.ghost)') || ft.querySelector('.btn') || md;
    auto.focus();
});
UI.confirm = (msg, o = {}) => UI.modal({ title: o.title || 'Are you sure?', body: `<p style="margin:0;line-height:1.6">${esc(msg)}</p>`, actions: [{ label: o.cancel || 'Cancel', value: false }, { label: o.ok || 'Confirm', value: true, primary: true, danger: !!o.danger }] }).then(v => v === true);
UI.alert = (msg, title) => UI.modal({ title: title || 'Heads up', body: `<p style="margin:0;line-height:1.6;white-space:pre-wrap">${esc(msg)}</p>`, actions: [{ label: 'OK', value: true, primary: true }] }).then(() => {});
UI.prompt = (msg, o = {}) => {
    const fid = 'p' + Math.random().toString(36).slice(2, 7);
    const field = o.multiline ? `<textarea id="${fid}" rows="5" autofocus placeholder="${esc(o.placeholder || '')}">${esc(o.value || '')}</textarea>` : `<input id="${fid}" autofocus value="${esc(o.value || '')}" placeholder="${esc(o.placeholder || '')}">`;
    let val = null;
    return UI.modal({ title: o.title || 'Enter a value', body: `<label for="${fid}" style="display:block;margin-bottom:.5rem">${esc(msg)}</label>${field}`,
        onOpen: (md, done) => { const f = md.querySelector('#' + fid); if (!o.multiline) f.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); val = f.value; done(true); } }); f.oninput = () => { val = f.value; }; val = f.value; setTimeout(() => f.select && f.select(), 30); },
        actions: [{ label: 'Cancel', value: false }, { label: o.ok || 'OK', value: true, primary: true }] }).then(v => v === true ? val : null);
};

/* ---------- drawer ---------- */
let drawerRec = null;
UI.drawer = (o = {}) => {
    UI.closeDrawer(true);
    const id = 'dr' + Math.random().toString(36).slice(2, 7);
    const ov = h(`<div class="ovl" style="place-items:stretch;padding:0;background:rgba(2,6,23,.45)"></div>`);
    const el = h(`<aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="${id}" tabindex="-1"><header><h2 id="${id}"></h2><button class="ib" aria-label="Close panel">✕</button></header><div class="mb"></div></aside>`);
    el.querySelector('h2').textContent = o.title || '';
    const body = el.querySelector('.mb'); if (o.body instanceof Node) body.appendChild(o.body); else body.innerHTML = o.body || '';
    d.body.append(ov, el);
    const close = (silent) => { if (!el.isConnected) return; release(!silent); el.remove(); ov.remove(); drawerRec = null; if (o.onClose) o.onClose(); };
    const release = UI.trap(el, { onEsc: () => close() });
    el.querySelector('header .ib').onclick = () => close(); ov.onclick = () => close();
    setTimeout(() => (focusables(body)[0] || el).focus(), 20);
    return drawerRec = { el, body, close };
};
UI.closeDrawer = (silent) => { if (drawerRec) drawerRec.close(silent); };

/* ---------- building blocks ---------- */
UI.skeleton = (n = 3, withHead) => {
    let s = '<div class="skel" aria-hidden="true">';
    if (withHead) s += '<div class="sk" style="height:34px;width:min(260px,60%);margin-bottom:.5rem"></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:.8rem">' + '<div class="sk" style="height:92px"></div>'.repeat(4) + '</div>';
    for (let i = 0; i < n; i++) s += `<div class="sk" style="height:${i % 3 === 0 ? 120 : 54}px;width:${[100, 92, 97, 88][i % 4]}%"></div>`;
    return s + '</div><span class="sr">Loading</span>';
};
UI.empty = (icon, title, text, action) => {
    let a = '';
    if (typeof action === 'string') a = action;
    else if (action && action.href) a = `<a class="btn sm" href="${esc(action.href)}"${/^https?:|^\/[^#]/.test(action.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(action.label)}</a>`;
    else if (action && action.onclick) a = `<button class="btn sm" onclick="${esc(action.onclick)}">${esc(action.label)}</button>`;
    return `<div class="empty"><div class="ei" aria-hidden="true">${icon || '✨'}</div><b>${esc(title || 'Nothing here yet')}</b>${text ? `<p>${esc(text)}</p>` : ''}${a}</div>`;
};
UI.error = (e, retry) => (typeof errCard === 'function' ? errCard(e, retry || 'route()') : `<div class="card err">${esc(e && e.message || e)}</div>`);
UI.chip = (text, tone = '') => `<span class="chip ${tone}">${esc(text)}</span>`;
UI.relTime = (t) => {
    if (!t) return ''; const ms = Date.now() - new Date(t).getTime(), s = Math.round(ms / 1000);
    if (s < 0) return 'in the future'; if (s < 45) return 'just now'; const m = Math.round(s / 60); if (m < 60) return m + ' min ago';
    const hr = Math.round(m / 60); if (hr < 24) return hr + ' h ago'; const dd = Math.round(hr / 24); if (dd === 1) return 'yesterday'; if (dd < 7) return dd + ' days ago';
    return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: dd > 300 ? 'numeric' : undefined });
};
UI.copy = async (text, msg = 'Copied to clipboard') => {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const ta = d.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; d.body.appendChild(ta); ta.select();
        try { ok = d.execCommand('copy'); } catch (e2) {} ta.remove();
    }
    UI.toast(ok ? msg : 'Could not copy. Select and copy by hand.', { type: ok ? 'ok' : 'err', ms: 2000 }); return ok;
};
const gid = () => 'g' + Math.random().toString(36).slice(2, 8);
UI.sparkline = (vals, o = {}) => {
    const w = o.w || 96, hh = o.h || 28, v = (vals || []).map(Number); if (v.length < 2) return '';
    const max = Math.max(...v), min = Math.min(...v), rg = max - min || 1, g = gid();
    const pts = v.map((x, i) => `${(i * (w - 2) / (v.length - 1) + 1).toFixed(1)},${(hh - 2 - (x - min) * (hh - 4) / rg).toFixed(1)}`).join(' ');
    return `<svg class="spark" width="${w}" height="${hh}" viewBox="0 0 ${w} ${hh}" role="img" aria-label="${esc(o.label || 'Trend')}: ${v[0]} to ${v[v.length - 1]}"><defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="#2563eb"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#db2777"/></linearGradient></defs><polyline fill="none" stroke="url(#${g})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`;
};
const PAL = ['#2563eb', '#7c3aed', '#db2777', '#0891b2', '#f59e0b', '#16a34a', '#64748b'];
UI.donut = (parts, o = {}) => {
    const size = o.size || 120, th = o.thickness || 16, r = (size - th) / 2, C = 2 * Math.PI * r;
    const tot = parts.reduce((s, p) => s + (+p.value || 0), 0) || 1; let off = 0;
    const segs = parts.map((p, i) => { const len = (+p.value || 0) / tot * C; const s = `<circle r="${r}" cx="${size / 2}" cy="${size / 2}" fill="none" stroke="${p.color || PAL[i % PAL.length]}" stroke-width="${th}" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`; off += len; return s; }).join('');
    const label = parts.map(p => `${p.label} ${Math.round((+p.value || 0) / tot * 100)}%`).join(', ');
    return `<div class="donut"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><circle r="${r}" cx="${size / 2}" cy="${size / 2}" fill="none" stroke="var(--hover)" stroke-width="${th}"/>${segs}${o.center != null ? `<text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" style="fill:var(--head);font:800 ${size / 6}px Syne,system-ui">${esc(o.center)}</text>` : ''}</svg>
        <ul>${parts.map((p, i) => `<li><i style="background:${p.color || PAL[i % PAL.length]}"></i>${esc(p.label)} <b>${Math.round((+p.value || 0) / tot * 100)}%</b> <span class="mut">(${Number(p.value || 0).toLocaleString('en-US')})</span></li>`).join('')}</ul></div>`;
};
UI.bar = (rows, o = {}) => {
    const rs = (rows || []).map(r => Array.isArray(r) ? { label: r[0], value: +r[1] || 0 } : { label: r.label, value: +r.value || 0 });
    if (!rs.length) return UI.empty('📊', 'No data yet', o.emptyText || 'It fills up as people visit.');
    const max = Math.max(1, ...rs.map(r => r.value)), f = o.fmt || (v => v.toLocaleString('en-US'));
    return `<div class="hbar">${rs.map(r => `<div class="r"><span title="${esc(r.label)}">${esc(r.label)}</span><div class="t" role="presentation"><i style="width:${(r.value / max * 100).toFixed(1)}%"></i></div><b>${esc(f(r.value))}</b></div>`).join('')}</div>`;
};

/* ---------- table ---------- */
UI.table = (o) => {
    const cols = o.cols || [], size = o.pageSize || 0;
    let rows = o.rows || [], q = '', sk = null, dir = 1, page = 0;
    const el = h(`<div class="uit"></div>`);
    const sid = gid();
    if (o.searchable !== false || o.exportCsv) {
        const tools = h(`<div class="uit-tools">${o.searchable !== false ? `<label class="sr" for="${sid}">Search table</label><input id="${sid}" type="search" placeholder="${esc(o.placeholder || 'Search…')}">` : '<span style="flex:1"></span>'}${o.exportCsv ? '<button class="btn ghost sm" data-csv>⬇ CSV</button>' : ''}</div>`);
        el.appendChild(tools);
        const inp = tools.querySelector('input'); if (inp) inp.oninput = () => { q = inp.value.toLowerCase(); page = 0; draw(); };
        const cb = tools.querySelector('[data-csv]'); if (cb) cb.onclick = () => {
            const cell = v => { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
            const csv = [cols.map(c => cell(c.label)).join(',')].concat(view().map(r => cols.map(c => cell(c.csv ? c.csv(r) : r[c.key])).join(','))).join('\n');
            const a = d.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = typeof o.exportCsv === 'string' ? o.exportCsv : 'export.csv'; a.click();
        };
    }
    const wrap = h('<div style="overflow-x:auto"><table></table></div>'); el.appendChild(wrap);
    const tbl = wrap.firstElementChild; if (o.caption) tbl.insertAdjacentHTML('afterbegin', `<caption class="sr">${esc(o.caption)}</caption>`);
    const pg = h('<div class="uit-pg"></div>'); el.appendChild(pg);
    const val = (r, c) => c.sort ? c.sort(r) : r[c.key];
    const view = () => {
        let v = q ? rows.filter(r => cols.some(c => String(r[c.key] == null ? '' : r[c.key]).toLowerCase().includes(q))) : rows.slice();
        if (sk != null) { const c = cols[sk]; v.sort((a, b) => { const x = val(a, c), y = val(b, c); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x == null ? '' : x).localeCompare(String(y == null ? '' : y), undefined, { numeric: true })) * dir; }); }
        return v;
    };
    function draw() {
        const v = view(), pages = size ? Math.max(1, Math.ceil(v.length / size)) : 1; page = Math.min(page, pages - 1);
        const slice = size ? v.slice(page * size, page * size + size) : v;
        tbl.innerHTML = (o.caption ? `<caption class="sr">${esc(o.caption)}</caption>` : '') + `<thead><tr>${cols.map((c, i) => {
            const srt = o.sortable !== false && c.sortable !== false && c.key != null;
            const as = sk === i ? (dir > 0 ? 'ascending' : 'descending') : 'none';
            return `<th scope="col" ${srt ? `aria-sort="${as}"` : ''} style="${c.align === 'r' ? 'text-align:right;' : ''}${c.width ? 'width:' + c.width : ''}">${srt ? `<button data-s="${i}">${esc(c.label)}<span aria-hidden="true">${sk === i ? (dir > 0 ? '▲' : '▼') : '↕'}</span></button>` : esc(c.label)}</th>`;
        }).join('')}</tr></thead><tbody>${slice.length ? slice.map((r, ri) => `<tr data-ri="${rows.indexOf(r)}">${cols.map(c => `<td${c.align === 'r' ? ' class="r"' : ''}>${c.render ? c.render(r) : esc(r[c.key])}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${cols.length}">${o.empty ? UI.empty(o.empty.icon, o.empty.title, o.empty.text) : UI.empty('🔍', q ? 'No matches' : 'Nothing here yet', q ? 'Try a different search.' : '')}</td></tr>`}</tbody>`;
        tbl.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const i = +b.dataset.s; if (sk === i) dir = -dir; else { sk = i; dir = 1; } draw(); const nb = tbl.querySelector(`[data-s="${i}"]`); if (nb) nb.focus(); });
        pg.innerHTML = size && v.length > size ? `<span>${page * size + 1} to ${Math.min(v.length, page * size + size)} of ${v.length}</span><span style="display:flex;gap:.4rem"><button class="btn ghost sm" data-p="-1" ${page ? '' : 'disabled'}>← Previous</button><button class="btn ghost sm" data-p="1" ${page < pages - 1 ? '' : 'disabled'}>Next →</button></span>` : (v.length ? `<span>${v.length} row${v.length === 1 ? '' : 's'}</span>` : '');
        pg.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { page += +b.dataset.p; draw(); });
    }
    if (o.onRow) tbl.addEventListener('click', e => { const tr = e.target.closest('tr[data-ri]'); if (tr && !e.target.closest('button,a,input')) o.onRow(rows[+tr.dataset.ri], e); });
    el.update = (nr) => { rows = nr || []; draw(); };
    draw(); return el;
};

/* ---------- tabs ---------- */
UI.tabs = (container, tabs, onChange, active) => {
    const id = gid();
    container.innerHTML = `<div class="uitabs" role="tablist">${tabs.map(t => `<button role="tab" id="${id}-${t.id}" aria-controls="${id}-p" data-t="${esc(t.id)}">${t.label}</button>`).join('')}</div><div role="tabpanel" id="${id}-p" tabindex="0"></div>`;
    const list = container.firstElementChild, panel = list.nextElementSibling, btns = [...list.children];
    const set = (tid, focus) => {
        btns.forEach(b => { const on = b.dataset.t === tid; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
        panel.setAttribute('aria-labelledby', id + '-' + tid); onChange && onChange(tid, panel);
    };
    list.onclick = e => { const b = e.target.closest('[role=tab]'); if (b) set(b.dataset.t); };
    list.onkeydown = e => {
        const i = btns.indexOf(d.activeElement); if (i < 0) return;
        const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : null;
        if (n == null) return; e.preventDefault(); set(btns[(n + btns.length) % btns.length].dataset.t, true);
    };
    set(active || tabs[0].id);
    return { set, panel };
};

/* ---------- menus ---------- */
let menuRec = null;
UI.menu = (anchor, items) => {
    if (menuRec) { const same = menuRec.anchor === anchor; menuRec.close(); if (same) return; }
    const el = h('<div class="menu" role="menu"></div>');
    items.forEach(it => {
        if (it === '-') return el.appendChild(h('<hr>'));
        if (it.header) { const x = h('<div class="mh" role="presentation"></div>'); x.textContent = it.header; return el.appendChild(x); }
        const role = it.checked != null ? 'menuitemradio' : 'menuitem';
        const x = h(it.href ? `<a role="${role}" tabindex="-1" href="${esc(it.href)}"${/^https?:|^\/[^#]/.test(it.href) ? ' target="_blank" rel="noopener"' : ''}></a>` : `<button role="${role}" tabindex="-1"></button>`);
        if (it.checked != null) x.setAttribute('aria-checked', !!it.checked);
        x.innerHTML = `<span aria-hidden="true" style="width:20px;text-align:center">${it.checked ? '✓' : (it.icon || '')}</span><span>${esc(it.label)}</span>${it.kbd ? `<kbd class="kbd mi-k">${esc(it.kbd)}</kbd>` : ''}`;
        x.onclick = (e) => { if (!it.href) e.preventDefault(); close(); if (it.onSelect) it.onSelect(); };
        el.appendChild(x);
    });
    d.body.appendChild(el);
    const r = anchor.getBoundingClientRect(), mw = el.offsetWidth;
    el.style.top = Math.round(r.bottom + 6) + 'px';
    el.style.left = Math.round(Math.max(8, Math.min(r.right - mw, innerWidth - mw - 8))) + 'px';
    anchor.setAttribute('aria-expanded', 'true');
    const its = () => [...el.querySelectorAll('[role^=menuitem]')];
    const onKey = e => {
        const l = its(), i = l.indexOf(d.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); l[(i + 1) % l.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); l[(i - 1 + l.length) % l.length].focus(); }
        else if (e.key === 'Home') { e.preventDefault(); l[0].focus(); } else if (e.key === 'End') { e.preventDefault(); l[l.length - 1].focus(); }
        else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); anchor.focus(); }
        else if (e.key === 'Tab') close();
    };
    const onDoc = e => { if (!el.contains(e.target) && !anchor.contains(e.target)) close(); };
    el.addEventListener('keydown', onKey); setTimeout(() => d.addEventListener('mousedown', onDoc), 0);
    function close() { el.remove(); anchor.setAttribute('aria-expanded', 'false'); d.removeEventListener('mousedown', onDoc); if (menuRec && menuRec.el === el) menuRec = null; }
    menuRec = { el, anchor, close };
    const first = its().find(x => x.getAttribute('aria-checked') === 'true') || its()[0]; if (first) first.focus();
    return menuRec;
};

/* ---------- notifications ---------- */
const NK = 'adm-notes';
const notes = () => { try { return JSON.parse(localStorage.getItem(NK)) || []; } catch (e) { return []; } };
const saveNotes = l => { try { localStorage.setItem(NK, JSON.stringify(l.slice(0, 60))); } catch (e) {} drawBell(); };
function drawBell() {
    const n = notes().filter(x => !x.read).length, c = $('bellCnt'), b = $('bellBtn'); if (!c) return;
    c.textContent = n ? (n > 9 ? '9+' : n) : ''; b.setAttribute('aria-label', n ? `Notifications, ${n} unread` : 'Notifications');
}
UI.notify = (title, text = '', type = 'info') => {
    const l = notes(); l.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: Date.now(), title, text, type, read: false }); saveNotes(l);
    if (notePanel) openNotes(true);
};
let notePanel = null;
function openNotes(refresh) {
    const b = $('bellBtn');
    if (notePanel && !refresh) { notePanel.close(); return; }
    if (notePanel) notePanel.close(false);
    const el = h(`<div class="menu notes" role="dialog" aria-label="Notifications"><header><b style="color:var(--head)">Notifications</b><span style="display:flex;gap:.3rem"><button class="btn ghost sm" data-read>Mark all read</button><button class="btn ghost sm" data-clear>Clear</button></span></header><ul></ul></div>`);
    const l = notes();
    el.querySelector('ul').innerHTML = l.length ? l.map(n => `<li class="${n.read ? '' : 'unread'}"><span aria-hidden="true">${{ ok: '✅', err: '⛔', warn: '⚠️', info: '🔔' }[n.type] || '🔔'}</span><div><b>${esc(n.title)}</b>${n.text ? `<div>${esc(n.text)}</div>` : ''}<small>${esc(UI.relTime(n.t))}${n.read ? '' : ' · new'}</small></div></li>`).join('') : `<li style="display:block">${UI.empty('🔔', 'All caught up', 'Deploys, publishes and alerts will show up here.')}</li>`;
    d.body.appendChild(el);
    const r = b.getBoundingClientRect(); el.style.top = Math.round(r.bottom + 6) + 'px'; el.style.left = Math.round(Math.max(8, Math.min(r.right - el.offsetWidth, innerWidth - el.offsetWidth - 8))) + 'px';
    b.setAttribute('aria-expanded', 'true');
    const release = UI.trap(el, { onEsc: () => close() });
    const onDoc = e => { if (!el.contains(e.target) && !b.contains(e.target)) close(); };
    setTimeout(() => d.addEventListener('mousedown', onDoc), 0);
    function close(restore = true) { el.remove(); b.setAttribute('aria-expanded', 'false'); d.removeEventListener('mousedown', onDoc); release(restore); notePanel = null; }
    el.querySelector('[data-read]').onclick = () => { saveNotes(notes().map(n => ({ ...n, read: true }))); openNotes(true); };
    el.querySelector('[data-clear]').onclick = () => { saveNotes([]); openNotes(true); };
    notePanel = { el, close };
    el.querySelector('[data-read]').focus();
    if (!refresh) setTimeout(() => saveNotes(notes().map(n => ({ ...n, read: true }))), 1500);
}

/* ---------- theme + density ---------- */
const mq = matchMedia('(prefers-color-scheme: light)');
UI.setTheme = (t) => {
    if (t) UI.setPref('theme', t); t = UI.pref('theme', 'dark');
    const eff = t === 'system' ? (mq.matches ? 'light' : 'dark') : t;
    root.dataset.theme = eff; d.dispatchEvent(new CustomEvent('adm:theme', { detail: { theme: eff, pref: t } }));
    const tb = $('themeBtn'); if (tb) tb.setAttribute('aria-label', 'Theme: ' + t);
};
mq.addEventListener && mq.addEventListener('change', () => { if (UI.pref('theme', 'dark') === 'system') UI.setTheme(); });
UI.setDensity = (v) => {
    if (v) UI.setPref('density', v); v = UI.pref('density', 'comfortable'); root.dataset.density = v;
    const b = $('densBtn'); if (b) { b.setAttribute('aria-pressed', v === 'compact'); b.setAttribute('aria-label', v === 'compact' ? 'Switch to comfortable density' : 'Switch to compact density'); }
};
const themeMenu = (anchor) => UI.menu(anchor, [{ header: 'Theme' }, ...['dark', 'light', 'system'].map(t => ({ label: t[0].toUpperCase() + t.slice(1), icon: { dark: '🌙', light: '☀️', system: '💻' }[t], checked: UI.pref('theme', 'dark') === t, onSelect: () => { UI.setTheme(t); UI.toast('Theme: ' + t, { type: 'ok', ms: 1500 }); } }))]);

/* ---------- sidebar ---------- */
const side = $('side');
function normTabs() {
    side.querySelectorAll('a.tab').forEach(a => {
        let lb = a.querySelector(':scope > .lb');
        if (!lb) {
            const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim());
            if (!tn) return;
            const m = tn.nodeValue.match(/^\s*(\S+)\s+([\s\S]*?)\s*$/);
            const ic = d.createElement('span'); ic.className = 'ic'; ic.setAttribute('aria-hidden', 'true');
            lb = d.createElement('span'); lb.className = 'lb';
            if (m && !/^[\p{L}\p{N}]/u.test(m[1])) { ic.textContent = m[1]; lb.textContent = m[2]; }
            else { ic.textContent = '•'; lb.textContent = tn.nodeValue.trim(); }
            a.insertBefore(ic, tn); a.insertBefore(lb, tn); tn.remove();
            // move any remaining loose text (for example "&amp; leads") into the label
            [...a.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim()).forEach(n => { lb.textContent += ' ' + n.nodeValue.trim(); n.remove(); });
        }
        const n = a.querySelector('.n'), txt = lb.textContent.trim() + (n && n.textContent ? `, ${n.textContent}` : '');
        if (a.getAttribute('aria-label') !== txt) a.setAttribute('aria-label', txt);
        if (a.title !== lb.textContent.trim()) a.title = lb.textContent.trim();
    });
}
new MutationObserver(() => normTabs()).observe(side, { childList: true, subtree: true, characterData: true });
normTabs();
const setRail = (on) => {
    root.classList.toggle('rail', on); UI.setPref('rail', on ? '1' : null);
    const c = $('colBtn'); if (c) { c.setAttribute('aria-pressed', on); const lb = c.querySelector('.lb'); if (lb) lb.textContent = on ? 'Expand sidebar' : 'Collapse sidebar'; }
};
setRail(root.classList.contains('rail'));
$('colBtn').addEventListener('click', e => { e.preventDefault(); setRail(!root.classList.contains('rail')); });

let sideRelease = null;
const isMobile = () => matchMedia('(max-width: 860px)').matches;
function openSide() {
    side.classList.add('open'); $('scrim').classList.add('on'); $('burger').setAttribute('aria-expanded', 'true');
    side.setAttribute('role', 'dialog'); side.setAttribute('aria-modal', 'true');
    sideRelease = UI.trap(side, { onEsc: closeSide });
    setTimeout(() => (side.querySelector('a.tab.on') || side.querySelector('a.tab')).focus(), 30);
}
function closeSide(restore = true) {
    if (!side.classList.contains('open')) return;
    side.classList.remove('open'); $('scrim').classList.remove('on'); $('burger').setAttribute('aria-expanded', 'false');
    side.removeAttribute('role'); side.removeAttribute('aria-modal');
    if (sideRelease) { sideRelease(restore); sideRelease = null; }
}
UI.closeSide = closeSide;
$('burger').onclick = openSide; $('scrim').onclick = () => closeSide();
side.addEventListener('click', e => { if (e.target.closest('a.tab[href^="#"]') && !e.target.closest('#colBtn') && isMobile()) closeSide(false); });
addEventListener('resize', () => { if (!isMobile()) closeSide(false); });

/* ---------- top bar ---------- */
$('gsearch').onclick = () => { if (window.openPal) window.openPal(); };
$('themeBtn').onclick = e => themeMenu(e.currentTarget);
$('densBtn').onclick = () => { const nv = UI.pref('density', 'comfortable') === 'compact' ? 'comfortable' : 'compact'; UI.setDensity(nv); UI.toast('Density: ' + nv, { type: 'ok', ms: 1500 }); };
$('bellBtn').onclick = () => openNotes();
$('newBtn').onclick = e => UI.menu(e.currentTarget, [
    { label: 'New blog post', icon: '✍️', href: '#blognew' },
    { label: 'Upload media', icon: '🖼️', onSelect: () => { location.hash = '#media'; setTimeout(() => { const z = $('mdDrop'); if (z) { z.scrollIntoView({ block: 'center' }); const l = z.querySelector('label'); if (l) { l.tabIndex = 0; l.focus(); } } }, 900); } },
    { label: 'Announcement', icon: '📣', href: '#announce' },
    '-', { label: 'Add testimonial', icon: '💬', href: '#testimonials' }]);
$('userBtn').onclick = e => UI.menu(e.currentTarget, [
    { header: 'Signed in as admin' },
    { label: 'Settings', icon: '⚙️', href: '#settings', kbd: 'g s' },
    { label: 'Keyboard shortcuts', icon: '⌨️', onSelect: showKeys, kbd: '?' },
    { label: 'View site', icon: '↗', href: '/' }, '-',
    { label: 'Lock now', icon: '🔒', onSelect: () => UI.lock() },
    { label: 'Log out', icon: '⎋', onSelect: () => { store.clear(); location.href = '/admin'; } }]);

/* live site status: same-origin HEAD timing */
async function siteStatus() {
    const el = $('siteStat'); if (!el || d.hidden) return;
    const dot = el.querySelector('.dot'), lb = el.querySelector('.lbl'); const t0 = performance.now();
    let cls = 'bad', txt = 'Down', ms = 0;
    try {
        const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 8000);
        const r = await fetch('/?nocount=1', { method: 'HEAD', cache: 'no-store', signal: ctl.signal }); clearTimeout(to);
        ms = Math.round(performance.now() - t0);
        if (r.ok) { cls = ms < 800 ? 'ok' : 'slow'; txt = (cls === 'ok' ? 'Live' : 'Slow') + ' · ' + ms + ' ms'; } else txt = 'Error ' + r.status;
    } catch (e) { txt = 'Unreachable'; }
    const was = dot.className; dot.className = 'dot ' + cls; lb.textContent = txt;
    el.setAttribute('aria-label', 'Site status: ' + txt + '. Open site');
    if (/\bok\b/.test(was) && cls === 'bad') UI.notify('Site looks down', 'fardinraafi.com did not answer: ' + txt, 'err');
}
/* last deploy pill */
let lastDep = null;
async function deployStatus() {
    const el = $('depStat'); if (!el || d.hidden) return;
    try {
        const hs = await api('/api/gh?op=history&n=1'); const c = hs.commits && hs.commits[0]; if (!c) return;
        let st = 'unknown'; try { st = (await api('/api/gh?op=deploy&sha=' + c.sha)).state; } catch (e) {}
        const lab = st === 'success' ? 'Live ' + UI.relTime(c.t) : st === 'pending' ? 'Building' : st === 'failure' || st === 'error' ? 'Deploy failed' : 'Deployed ' + UI.relTime(c.t);
        el.hidden = false; el.querySelector('.lbl').textContent = lab;
        el.setAttribute('aria-label', 'Last deploy: ' + lab + ', ' + c.msg); el.title = c.msg;
        if (lastDep && lastDep.sha === c.sha && lastDep.st === 'pending' && st !== 'pending') UI.notify(st === 'success' ? 'Deploy is live' : 'Deploy failed', c.msg, st === 'success' ? 'ok' : 'err');
        lastDep = { sha: c.sha, st };
    } catch (e) { el.hidden = true; }
}
UI.refreshStatus = () => { siteStatus(); deployStatus(); };

/* ---------- keyboard shortcuts ---------- */
const KEYS = [['g then d', 'Dashboard', '#overview'], ['g then p', 'Pages & content', '#pages'], ['g then b', 'Blog studio', '#blog'], ['g then a', 'Analytics', '#analytics'],
    ['g then m', 'Media library', '#media'], ['g then n', 'Newsletter', '#newsletter'], ['g then s', 'Settings', '#settings'],
    ['Ctrl K or /', 'Search and jump anywhere'], ['[', 'Collapse or expand the sidebar'], ['?', 'Show this list'], ['Esc', 'Close dialogs, menus and panels']];
UI.KEYS = KEYS;
const keysHtml = () => `<div class="keys">${KEYS.map(k => `<span>${k[0].split(' ').map(x => ['then', 'or'].includes(x) ? `<span class="mut" style="font-size:.8rem">${x}</span>` : `<kbd class="kbd">${esc(x)}</kbd>`).join(' ')}</span><span>${esc(k[1])}</span>`).join('')}</div>`;
function showKeys() { UI.modal({ title: 'Keyboard shortcuts', body: keysHtml() }); }
UI.showKeys = showKeys;
let gAt = 0;
d.addEventListener('keydown', e => {
    if ($('shell').hidden || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const t = e.target; if (t.closest && t.closest('input,textarea,select,[contenteditable=""],[contenteditable=true],.CodeMirror')) return;
    if (UI.modal.el || d.querySelector('.ovl,.lockscr,.pal.on')) return;
    if (e.key === '?') { e.preventDefault(); showKeys(); return; }
    if (e.key === '/') { e.preventDefault(); if (window.openPal) window.openPal(); return; }
    if (e.key === '[') { e.preventDefault(); setRail(!root.classList.contains('rail')); return; }
    if (e.key === 'g') { gAt = Date.now(); return; }
    if (Date.now() - gAt < 1200) {
        const k = KEYS.find(x => x[0] === 'g then ' + e.key.toLowerCase());
        gAt = 0; if (k) { e.preventDefault(); location.hash = k[2]; }
    }
});

/* ---------- lock screen (keeps every unsaved edit in place) ---------- */
let lockEl = null;
UI.lock = (reason) => {
    if (lockEl || $('shell').hidden) return;
    PW = ''; try { sessionStorage.removeItem('adm-pw'); sessionStorage.setItem('adm-locked', '1'); } catch (e) {}
    $('shell').inert = true; UI.closeDrawer(true); if (menuRec) menuRec.close();
    lockEl = h(`<div class="lockscr" role="dialog" aria-modal="true" aria-labelledby="lkH"><div class="lcard"><div class="logo" aria-hidden="true">🔒</div><h1 id="lkH">Session locked</h1><p class="mut" style="margin:0"></p>
        <form novalidate><label class="lbl" for="lkPw">Admin password</label><div class="pwbox"><input id="lkPw" type="password" autocomplete="current-password" required aria-describedby="lkErr lkCaps"><button type="button" class="ib" aria-label="Show password" aria-pressed="false"><span aria-hidden="true">👁</span></button></div>
        <div class="caps" id="lkCaps" hidden>⇪ Caps Lock is on</div><button class="btn">Unlock</button><div class="err" id="lkErr" role="alert"></div></form>
        <div class="lfoot"><span>Your unsaved work is still here.</span><a href="#" data-out>Log out</a></div></div></div>`);
    lockEl.querySelector('p').textContent = reason || 'Locked after a period of inactivity. Enter your password to carry on where you left off.';
    d.body.appendChild(lockEl);
    const f = lockEl.querySelector('form'), inp = lockEl.querySelector('#lkPw'), eye = lockEl.querySelector('.pwbox .ib');
    eye.onclick = () => { const s = inp.type === 'password'; inp.type = s ? 'text' : 'password'; eye.setAttribute('aria-pressed', s); eye.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); inp.focus(); };
    ['keydown', 'keyup'].forEach(ev => inp.addEventListener(ev, e => { if (e.getModifierState) lockEl.querySelector('#lkCaps').hidden = !e.getModifierState('CapsLock'); }));
    lockEl.querySelector('[data-out]').onclick = e => { e.preventDefault(); store.clear(); try { sessionStorage.removeItem('adm-locked'); } catch (er) {} leaveGuard = null; location.href = '/admin'; };
    const release = UI.trap(lockEl.firstElementChild, {});
    f.onsubmit = async e => {
        e.preventDefault(); const p = inp.value, btn = f.querySelector('.btn'), er = lockEl.querySelector('#lkErr');
        if (!p) { er.textContent = 'Enter the admin password.'; return; }
        btn.disabled = true; btn.textContent = 'Checking…'; er.textContent = '';
        try {
            await rawApi('/api/admin?s=overview', {}, p);
            PW = p; let rem = false; try { rem = !!localStorage.getItem('adm-pw') || UI.pref('remember', '') === '1'; } catch (er2) {}
            store.set(p, rem); try { sessionStorage.removeItem('adm-locked'); } catch (er2) {}
            release(false); lockEl.remove(); lockEl = null; $('shell').inert = false; idleAt = Date.now();
            const hh = $('main').querySelector('.head h2'); if (hh) hh.focus(); UI.toast('Welcome back', { type: 'ok', ms: 1600 });
        } catch (x) { er.textContent = x.status === 429 ? x.message : x.status === 401 ? 'That password did not work.' : x.message; inp.select(); }
        finally { btn.disabled = false; btn.textContent = 'Unlock'; }
    };
    setTimeout(() => inp.focus(), 30);
};
let idleAt = Date.now();
['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, () => { idleAt = Date.now(); }, { passive: true, capture: true }));
setInterval(() => { const mins = +UI.pref('lock', '0'); if (mins > 0 && UNLOCKED && !lockEl && !$('shell').hidden && Date.now() - idleAt > mins * 60000) UI.lock(); }, 15000);

/* ---------- settings view ---------- */
VIEWS.settings = async (m) => {
    const theme = UI.pref('theme', 'dark'), dens = UI.pref('density', 'comfortable'), days = UI.pref('days-default', '30'), lock = UI.pref('lock', '0');
    let remembered = false; try { remembered = !!localStorage.getItem('adm-pw'); } catch (e) {}
    const seg = (name, opts, cur) => `<div class="seg" role="group" aria-label="${esc(name)}">${opts.map(([v, l]) => `<button type="button" data-seg="${esc(name)}" data-v="${v}" aria-pressed="${v === cur}">${l}</button>`).join('')}</div>`;
    const mods = ['admin-ui.js', 'admin-cms.js', 'admin-content.js', 'admin-insights.js', 'admin-studio.js'].map(f => { const s = d.querySelector(`script[src*="${f}"]`); return [f, !!s, s ? (s.src.split('?v=')[1] || '') : '']; });
    m.innerHTML = head('Settings') + `<div class="grid2" style="align-items:start"><div>
        <div class="card"><b style="font:700 1.05rem Syne,system-ui;color:var(--head)">Appearance</b>
            <div class="set"><div><b>Theme</b><small>Dark, light, or follow your device.</small></div>${seg('Theme', [['dark', '🌙 Dark'], ['light', '☀️ Light'], ['system', '💻 System']], theme)}</div>
            <div class="set"><div><b>Density</b><small>Compact fits more rows on screen.</small></div>${seg('Density', [['comfortable', 'Comfortable'], ['compact', 'Compact']], dens)}</div>
            <div class="set"><div><b>Sidebar</b><small>Collapse to an icon rail. Shortcut: <kbd class="kbd">[</kbd></small></div><input type="checkbox" class="switch" id="stRail" aria-label="Collapse sidebar to icons" ${root.classList.contains('rail') ? 'checked' : ''}></div>
        </div>
        <div class="card"><b style="font:700 1.05rem Syne,system-ui;color:var(--head)">Defaults</b>
            <div class="set"><div><b>Default analytics range</b><small>Used when you open Analytics.</small></div><select id="stDays" style="width:auto" aria-label="Default analytics range">${[['7', '7 days'], ['30', '30 days'], ['90', '90 days'], ['365', '1 year']].map(([v, l]) => `<option value="${v}" ${v === days ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        </div>
        <div class="card"><b style="font:700 1.05rem Syne,system-ui;color:var(--head)">Security</b>
            <div class="set"><div><b>Remember login on this browser</b><small>Off means you sign in again after closing the tab.</small></div><input type="checkbox" class="switch" id="stRem" aria-label="Remember login on this browser" ${remembered ? 'checked' : ''}></div>
            <div class="set"><div><b>Auto lock when idle</b><small>Shows a lock screen. Unsaved edits stay put.</small></div><select id="stLock" style="width:auto" aria-label="Auto lock after">${[['0', 'Never'], ['5', 'After 5 min'], ['15', 'After 15 min'], ['30', 'After 30 min'], ['60', 'After 1 hour']].map(([v, l]) => `<option value="${v}" ${v === lock ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
            <div class="set"><div><b>Lock now</b><small>Handy before you step away.</small></div><button class="btn ghost sm" id="stLockNow">🔒 Lock</button></div>
            <div class="set"><div><b>Clear local data</b><small>Removes preferences, notifications and saved drafts from this browser. You stay signed in on this tab.</small></div><button class="btn ghost sm" id="stClear" style="color:var(--bad)">Clear</button></div>
        </div></div><div>
        <div class="card"><b style="font:700 1.05rem Syne,system-ui;color:var(--head)">Keyboard shortcuts</b><div style="margin-top:.8rem">${keysHtml()}</div></div>
        <div class="card"><b style="font:700 1.05rem Syne,system-ui;color:var(--head)">Build and version</b>
            <table style="margin-top:.5rem"><tbody><tr><td class="mut">Admin UI</td><td class="r">v${UI.version}</td></tr><tr><td class="mut">Page built</td><td class="r">${esc(d.lastModified)}</td></tr>
            ${mods.map(([f, ok, v]) => `<tr><td class="mut">${f}</td><td class="r">${ok ? UI.chip('loaded' + (v ? ' v' + v : ''), 'ok') : UI.chip('not loaded', 'warn')}</td></tr>`).join('')}
            <tr><td class="mut">Views registered</td><td class="r">${Object.keys(VIEWS).length}</td></tr><tr><td class="mut">Notifications stored</td><td class="r">${notes().length}</td></tr></tbody></table></div>
    </div></div>`;
    m.querySelectorAll('[data-seg]').forEach(b => b.onclick = () => {
        m.querySelectorAll(`[data-seg="${b.dataset.seg}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
        if (b.dataset.seg === 'Theme') UI.setTheme(b.dataset.v); else UI.setDensity(b.dataset.v);
        UI.toast(b.dataset.seg + ': ' + b.textContent.replace(/^\W+/, ''), { type: 'ok', ms: 1400 });
    });
    $('stRail').onchange = e => setRail(e.target.checked);
    $('stDays').onchange = e => { UI.setPref('days-default', e.target.value); try { sessionStorage.removeItem('adm-days'); } catch (er) {} UI.toast('Default range saved', { type: 'ok', ms: 1400 }); };
    $('stRem').onchange = e => { try { if (e.target.checked) localStorage.setItem('adm-pw', PW); else localStorage.removeItem('adm-pw'); } catch (er) {} UI.toast(e.target.checked ? 'This browser will remember you' : 'Login is now kept for this tab only', { type: 'ok' }); };
    $('stLock').onchange = e => { UI.setPref('lock', e.target.value); idleAt = Date.now(); UI.toast(e.target.value === '0' ? 'Auto lock off' : 'Auto lock after ' + e.target.value + ' min idle', { type: 'ok' }); };
    $('stLockNow').onclick = () => UI.lock('Locked by you. Enter your password to carry on.');
    $('stClear').onclick = async () => {
        if (!(await UI.confirm('Clear preferences, notifications and saved drafts from this browser? Published content is not affected.', { title: 'Clear local data?', ok: 'Clear data', danger: true }))) return;
        try { Object.keys(localStorage).filter(k => k.startsWith('adm-') && k !== 'adm-pw').forEach(k => localStorage.removeItem(k)); Object.keys(sessionStorage).filter(k => k.startsWith('adm-') && k !== 'adm-pw').forEach(k => sessionStorage.removeItem(k)); } catch (e) {}
        root.classList.remove('rail'); UI.setTheme(); UI.setDensity(); drawBell(); UI.toast('Local data cleared', { type: 'ok' }); route();
    };
};

/* ---------- boot ---------- */
UI.setTheme(); UI.setDensity(); drawBell();
d.addEventListener('adm:unlock', () => {
    siteStatus(); deployStatus();
    clearInterval(UI._st); UI._st = setInterval(siteStatus, 60000);
    clearInterval(UI._dt); UI._dt = setInterval(deployStatus, 120000);
    if (!notes().length) UI.notify('Welcome to the new admin', 'Press ? for keyboard shortcuts, or Ctrl K to jump anywhere.', 'info');
});
d.addEventListener('visibilitychange', () => { if (!d.hidden && UNLOCKED) siteStatus(); });
d.addEventListener('adm:route', () => { if (menuRec) menuRec.close(); });
})();
