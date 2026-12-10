/* Collab article widgets: Demand vs Supply simulator, live vote, shared comments.
   Works on fardinraafi.com and partner sites. Usage:
   <div data-collab-sim data-focus="views"></div>        (focus: "views" or "production")
   <div data-collab-vote data-post="viral-empty-shelves"></div>
   <div data-collab-comments data-post="viral-empty-shelves"></div>
   <script src="https://fardinraafi.com/collab-embed.js" defer></script> */
(function () {
    if (window.__collabEmbed) return; window.__collabEmbed = 1;
    const API = /(^|\.)fardinraafi\.com$/.test(location.hostname) ? '/api/collab' : 'https://fardinraafi.com/api/collab';
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const fmt = n => Math.round(n).toLocaleString('en-US');
    const short = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(Math.round(n));
    let voter = '';
    try { voter = localStorage.getItem('collab-voter') || ''; if (!voter) { voter = Array.from(crypto.getRandomValues(new Uint8Array(12)), x => x.toString(16).padStart(2, '0')).join(''); localStorage.setItem('collab-voter', voter); } }
    catch (e) { voter = (Math.random().toString(36) + Date.now().toString(36)).replace(/[^a-z0-9]/g, '').slice(0, 24); }

    const css = `
.cbx{--a:#7c3aed;--b:#2563eb;--g:#22c55e;--r:#ef4444;--y:#eab308;font-family:inherit;box-sizing:border-box;margin:2.2rem 0;padding:1.6rem;border-radius:20px;background:linear-gradient(160deg,#0f172a,#1e1b4b);color:#e2e8f0;border:1px solid rgba(167,139,250,.28);box-shadow:0 20px 50px -20px rgba(76,29,149,.55);text-align:left}
.cbx *{box-sizing:border-box}
.cbx h3{margin:0 0 .3rem!important;font-size:1.3rem!important;color:#fff!important;border:0!important;padding:0!important;display:block!important;line-height:1.3}
.cbx .cbx-sub{margin:0 0 1.2rem!important;font-size:.95rem!important;color:#94a3b8!important;line-height:1.55}
.cbx label{display:block;font-size:.92rem;font-weight:600;color:#cbd5e1;margin:1rem 0 .35rem}
.cbx label b{float:right;color:#fff;font-variant-numeric:tabular-nums}
.cbx input[type=range]{width:100%;accent-color:var(--a);height:26px;cursor:pointer}
.cbx .cbx-main label{color:#fff}.cbx .cbx-main label::before{content:'★ ';color:#a78bfa}
.cbx-tog{display:flex;align-items:center;gap:.7rem;margin-top:1rem;cursor:pointer;user-select:none;font-size:.95rem;color:#e2e8f0}
.cbx-tog i{position:relative;width:46px;height:26px;border-radius:99px;background:#334155;transition:background .25s;flex:none}
.cbx-tog i::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .25s}
.cbx-tog.on i{background:var(--a)}.cbx-tog.on i::after{transform:translateX(20px)}
.cbx-bars{margin-top:1.3rem;display:grid;gap:.8rem}
.cbx-row{display:grid;grid-template-columns:92px 1fr;align-items:center;gap:.8rem;font-size:.85rem;color:#94a3b8}
.cbx-track{position:relative;height:30px;border-radius:9px;background:rgba(148,163,184,.12);overflow:hidden}
.cbx-fill{position:absolute;inset:0 auto 0 0;border-radius:9px;transition:width .6s cubic-bezier(.2,.8,.2,1),background .4s;display:flex;align-items:center;padding:0 .6rem;color:#fff;font-weight:700;font-size:.85rem;white-space:nowrap}
.cbx-line{position:absolute;top:-4px;bottom:-4px;width:3px;background:#fff;border-radius:3px;box-shadow:0 0 10px #fff;transition:left .6s cubic-bezier(.2,.8,.2,1)}
.cbx-status{margin-top:1.2rem;padding:1rem 1.1rem;border-radius:14px;border:1px solid;transition:background .4s,border-color .4s}
.cbx-status b{display:block;font-size:1.1rem;margin-bottom:.25rem}
.cbx-status span{font-size:.93rem;color:#cbd5e1;line-height:1.5}
.cbx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;margin-top:.9rem}
.cbx-stats div{padding:.7rem;border-radius:12px;background:rgba(148,163,184,.08);text-align:center}
.cbx-stats b{display:block;font-size:1.3rem;color:#fff;font-variant-numeric:tabular-nums}
.cbx-stats small{font-size:.72rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em}
.cbx-opts{display:grid;gap:.6rem}
.cbx-opt{position:relative;display:flex;justify-content:space-between;align-items:center;padding:.9rem 1.1rem;border-radius:14px;border:1px solid rgba(148,163,184,.3);background:rgba(148,163,184,.06);color:#fff;font:inherit;font-weight:700;font-size:1rem;cursor:pointer;overflow:hidden;text-align:left;transition:border-color .2s,transform .15s}
.cbx-opt:hover{border-color:#a78bfa}.cbx-opt:active{transform:scale(.98)}
.cbx-opt .cbx-p{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,rgba(124,58,237,.35),rgba(37,99,235,.25));transition:width .7s cubic-bezier(.2,.8,.2,1);z-index:0}
.cbx-opt span{position:relative;z-index:1}.cbx-opt em{position:relative;z-index:1;font-style:normal;color:#c4b5fd;font-variant-numeric:tabular-nums}
.cbx-opt.mine{border-color:#a78bfa;box-shadow:0 0 0 2px rgba(167,139,250,.35)}
.cbx-total{margin-top:.8rem;font-size:.85rem;color:#94a3b8}
.cbx form{display:grid;gap:.6rem;margin-bottom:1.2rem}
.cbx input[type=text],.cbx textarea{width:100%;padding:.8rem 1rem;border-radius:12px;border:1px solid rgba(148,163,184,.3);background:rgba(2,6,23,.6);color:#fff;font:inherit;font-size:.95rem;resize:vertical}
.cbx input:focus,.cbx textarea:focus{outline:2px solid #a78bfa;outline-offset:0}
.cbx-btn{justify-self:start;padding:.75rem 1.4rem;border:0;border-radius:99px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;font:inherit;font-weight:700;cursor:pointer}
.cbx-btn:disabled{opacity:.6;cursor:wait}
.cbx-err{min-height:1.1em;font-size:.88rem;color:#fca5a5}
.cbx-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
.cbx-list{display:grid;gap:.7rem}
.cbx-c{padding:.9rem 1rem;border-radius:14px;background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.14);animation:cbxIn .4s ease both}
@keyframes cbxIn{from{opacity:0;transform:translateY(8px)}}
.cbx-c header{display:flex;flex-wrap:wrap;gap:.4rem .6rem;align-items:baseline;margin-bottom:.35rem}
.cbx-c header b{color:#fff}.cbx-c header small{font-size:.75rem;color:#64748b}
.cbx-c .cbx-site{font-size:.7rem;padding:2px 8px;border-radius:99px;background:rgba(124,58,237,.2);color:#c4b5fd}
.cbx-c p{margin:0!important;font-size:.95rem!important;color:#cbd5e1!important;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.cbx-more{margin-top:.8rem;background:none;border:1px solid rgba(148,163,184,.3);color:#e2e8f0;padding:.6rem 1.2rem;border-radius:99px;font:inherit;cursor:pointer}
@media(max-width:600px){.cbx{padding:1.2rem;border-radius:16px}.cbx-row{grid-template-columns:70px 1fr}.cbx-stats b{font-size:1.05rem}}`;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    /* ---------------- Simulator ---------------- */
    document.querySelectorAll('[data-collab-sim]').forEach(el => {
        const focus = el.dataset.focus === 'production' ? 'production' : 'views';
        el.className = 'cbx';
        const VIEWS = `<div class="${focus === 'views' ? 'cbx-main' : ''}"><label>Campaign reach (views) <b data-v></b></label><input type="range" min="0" max="1000" step="1" data-views aria-label="Campaign reach"></div>`;
        const PROD = `<div class="${focus === 'production' ? 'cbx-main' : ''}"><label>Daily production (bottles/day) <b data-p></b></label><input type="range" min="100" max="2000" step="50" value="500" data-prod aria-label="Daily production"></div>`;
        el.innerHTML = `<h3>🧪 Demand vs Supply simulator</h3><p class="cbx-sub">Push the campaign, set the factory, and see what happens to Brewly. A more successful campaign creates bigger delivery problems.</p>
${focus === 'views' ? VIEWS + PROD : PROD + VIEWS}
<div class="cbx-tog" role="switch" aria-checked="false" tabindex="0" data-tog><i></i>Pre-orders with delivery dates</div>
<div class="cbx-bars"><div class="cbx-row">Orders/day<div class="cbx-track"><div class="cbx-fill" data-dem></div><div class="cbx-line" data-cap title="What we can make per day"></div></div></div>
<div class="cbx-row">We can make<div class="cbx-track"><div class="cbx-fill" data-capfill style="background:#475569"></div></div></div></div>
<div class="cbx-status" data-st><b></b><span></span></div>
<div class="cbx-stats"><div><b data-s1></b><small>Orders / day</small></div><div><b data-s2></b><small>Days to clear 1 day</small></div><div><b data-s3></b><small>Backlog if viral 3 days</small></div></div>`;
        const $ = s => el.querySelector(s);
        const vr = $('[data-views]'), pr = $('[data-prod]'), tog = $('[data-tog]');
        // log scale 10K..5M; 2M views -> about 8,000 orders/day (300 baseline)
        const viewsOf = k => Math.round(1e4 * Math.pow(500, k / 1000) / 1000) * 1000;
        vr.value = Math.round(1000 * Math.log(2e6 / 1e4) / Math.log(500));
        let pre = false;
        tog.onclick = tog.onkeydown = e => { if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); pre = !pre; tog.classList.toggle('on', pre); tog.setAttribute('aria-checked', pre); upd(); };
        function upd() {
            const V = viewsOf(+vr.value), C = +pr.value;
            const D = Math.round((300 + V * 0.00385) / 50) * 50;
            $('[data-v]').textContent = short(V); $('[data-p]').textContent = fmt(C);
            const max = Math.max(D, C) * 1.15;
            const r = D / C;
            let col, title, text;
            if (r > 1.1) {
                const days = D / C, back = 3 * D / C;
                if (pre) { col = '#7c3aed'; title = '📅 Orders scheduled'; text = `Every order gets a delivery date. ${fmt(D - C)} extra orders a day go into the queue instead of the angry pile. Customers wait about ${Math.ceil(days)} days, but they know it upfront.`; }
                else { col = '#ef4444'; title = '🔥 Sold out. Customers are angry.'; text = `${fmt(D - C)} orders a day can't be filled. One day of orders takes ${days.toFixed(days < 10 ? 1 : 0)} days to clear, and about ${Math.round(back)} days of backlog if the reel stays viral for 3 days.`; }
            } else if (r < .6) { col = '#eab308'; title = '📦 Overstock'; text = `You're making ${fmt(C - D)} more bottles than people order each day. Fresh milk doesn't wait, so that's wasted stock and money.`; }
            else { col = '#22c55e'; title = '✅ Balanced'; text = 'Demand and supply match. Orders ship on time, reviews stay happy. This is what S&OP is for.'; }
            const dem = $('[data-dem]'); dem.style.width = (D / max * 100) + '%'; dem.style.background = `linear-gradient(90deg,${col}cc,${col})`; dem.textContent = fmt(D);
            $('[data-cap]').style.left = `calc(${C / max * 100}% - 1px)`;
            const cf = $('[data-capfill]'); cf.style.width = (C / max * 100) + '%'; cf.textContent = fmt(C);
            const s = $('[data-st]'); s.style.background = col + '1f'; s.style.borderColor = col + '88';
            s.querySelector('b').textContent = title; s.querySelector('b').style.color = col === '#7c3aed' ? '#c4b5fd' : col; s.querySelector('span').textContent = text;
            $('[data-s1]').textContent = fmt(D);
            $('[data-s2]').textContent = r > 1 ? (D / C).toFixed(D / C < 10 ? 1 : 0) + 'd' : '0d';
            $('[data-s3]').textContent = r > 1 ? Math.round(3 * D / C) + 'd' : '0d';
        }
        vr.oninput = pr.oninput = upd; upd();
    });

    /* ---------------- Vote + comments (share one fetch per post) ---------------- */
    const LABEL = { marketing: '📣 Marketing', scm: '🚚 Supply Chain', both: '🤝 Both' };
    const cache = {};
    const load = post => cache[post] || (cache[post] = fetch(`${API}?post=${encodeURIComponent(post)}&voter=${voter}`).then(r => r.json()));
    const ago = t => { const s = (Date.now() - t) / 1000; return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + 'm ago' : s < 86400 ? Math.floor(s / 3600) + 'h ago' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };

    document.querySelectorAll('[data-collab-vote]').forEach(el => {
        const post = el.dataset.post; el.className = 'cbx';
        el.innerHTML = `<h3>⚖️ Who's to blame when it's out of stock?</h3><p class="cbx-sub">Live results, shared across both sites. You can change your vote.</p><div class="cbx-opts"></div><div class="cbx-total"></div>`;
        let state = { votes: {}, mine: null };
        const draw = () => {
            const tot = Object.values(state.votes).reduce((a, b) => a + b, 0), show = !!state.mine;
            el.querySelector('.cbx-opts').innerHTML = Object.keys(LABEL).map(k => { const p = tot ? Math.round(state.votes[k] / tot * 100) : 0; return `<button class="cbx-opt${state.mine === k ? ' mine' : ''}" data-c="${k}"><i class="cbx-p" style="width:${show ? p : 0}%"></i><span>${LABEL[k]}</span><em>${show ? p + '%' : ''}</em></button>`; }).join('');
            el.querySelector('.cbx-total').textContent = show ? `${fmt(tot)} vote${tot === 1 ? '' : 's'} so far${state.mine ? ' · you picked ' + LABEL[state.mine].replace(/^\S+ /, '') : ''}` : 'Vote to see the results.';
        };
        el.addEventListener('click', async e => {
            const b = e.target.closest('.cbx-opt'); if (!b) return;
            const c = b.dataset.c, prev = state.mine; if (prev === c) return;
            if (prev) state.votes[prev]--; state.votes[c] = (state.votes[c] || 0) + 1; state.mine = c; draw();
            try { const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'vote', post, choice: c, voter }) }); const d = await r.json(); if (!r.ok) throw 0; if (d.votes) { state.votes = d.votes; draw(); } }
            catch (err) { state.votes[c]--; if (prev) state.votes[prev]++; state.mine = prev; draw(); }
        });
        load(post).then(d => { state = { votes: d.votes || {}, mine: d.mine }; draw(); }).catch(() => { el.querySelector('.cbx-total').textContent = "Couldn't load votes right now."; });
        draw();
    });

    document.querySelectorAll('[data-collab-comments]').forEach(el => {
        const post = el.dataset.post; el.className = 'cbx';
        const site = location.hostname.replace(/^www\./, '');
        el.innerHTML = `<h3>💬 Comments</h3><p class="cbx-sub">One conversation on both sites. Have you seen a brand in Bangladesh go viral and then run out?</p>
<form novalidate><label class="cbx-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<input type="text" name="name" placeholder="Your name" maxlength="40" autocomplete="name" aria-label="Your name">
<textarea name="msg" rows="3" placeholder="Share your take..." maxlength="600" aria-label="Comment"></textarea>
<button class="cbx-btn">Post comment</button><div class="cbx-err" role="alert"></div></form><div class="cbx-list" aria-live="polite"></div><div style="text-align:center"><button class="cbx-more" hidden>Show more comments</button></div>`;
        const list = el.querySelector('.cbx-list'), f = el.querySelector('form'), err = el.querySelector('.cbx-err'), more = el.querySelector('.cbx-more');
        let all = [], shown = 10;
        const one = c => `<div class="cbx-c"><header><b>${esc(c.name)}</b><span class="cbx-site">via ${esc(c.site)}</span><small>${ago(c.t)}</small></header><p>${esc(c.msg)}</p></div>`;
        const draw = () => { list.innerHTML = all.length ? all.slice(0, shown).map(one).join('') : '<p class="cbx-sub" style="margin:0!important">No comments yet. Start the debate!</p>'; more.hidden = all.length <= shown; };
        more.onclick = () => { shown += 10; draw(); };
        f.addEventListener('submit', async e => {
            e.preventDefault(); err.textContent = '';
            const btn = f.querySelector('.cbx-btn'); btn.disabled = true; btn.textContent = 'Posting...';
            try {
                const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'comment', post, name: f.name.value, msg: f.msg.value, site, website: f.website.value }) });
                const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Something went wrong.');
                if (d.comment) { all.unshift(d.comment); draw(); }
                f.msg.value = '';
            } catch (x) { err.textContent = x.message; }
            btn.disabled = false; btn.textContent = 'Post comment';
        });
        load(post).then(d => { all = d.comments || []; draw(); }).catch(() => { list.innerHTML = '<p class="cbx-sub">Couldn\'t load comments right now.</p>'; });
    });
})();
