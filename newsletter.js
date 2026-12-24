// Newsletter signup box. Renders into every [data-newsletter] element ("big" or "small").
(function () {
    const css = `.nl-box{position:relative;max-width:640px;margin:2rem auto;padding:1.6rem 1.5rem;border-radius:22px;text-align:center;background:linear-gradient(135deg,rgba(79,70,229,.16),rgba(168,85,247,.10));border:1px solid rgba(129,140,248,.35);box-shadow:0 0 40px -12px rgba(99,102,241,.45)}
.nl-box h3{margin:0 0 .35rem;font-size:1.3rem;color:var(--text-main,#fff)}
.nl-box p{margin:0 auto 1rem;max-width:460px;color:var(--text-muted,#94a3b8);font-size:.95rem;line-height:1.55}
.nl-form{display:flex;gap:.5rem;max-width:440px;margin:0 auto}
.nl-form input[type=email]{flex:1;min-width:0;min-height:48px;padding:0 1.1rem;border-radius:999px;border:1px solid rgba(148,163,184,.35);background:rgba(15,23,42,.55);color:var(--text-main,#fff);font:inherit;font-size:.95rem}
.nl-form input[type=email]:focus{outline:2px solid #818cf8;outline-offset:1px}
.nl-form button{min-height:48px;padding:0 1.3rem;border:0;border-radius:999px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;font-weight:700;font-size:.95rem;cursor:pointer;white-space:nowrap;font-family:inherit}
.nl-form button:disabled{opacity:.6;cursor:wait}
.nl-msg{min-height:1.3em;margin-top:.7rem;font-size:.9rem;color:#a5b4fc}
.nl-msg.err{color:#fca5a5}
.nl-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
.nl-small{margin:2.5rem auto 1rem}
body.light-mode .nl-form input[type=email]{background:#fff;color:#0f172a}
@media (max-width:520px){.nl-form{flex-direction:column}.nl-box{padding:1.4rem 1.1rem}}`;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    document.querySelectorAll('[data-newsletter]').forEach(el => {
        const small = el.dataset.newsletter === 'small';
        el.className = 'nl-box' + (small ? ' nl-small' : '');
        el.innerHTML = `<h3 role="heading" aria-level="2">${small ? 'Liked this? Get the next one first 📬' : 'Get new posts in your inbox 📬'}</h3>
<p>B2B growth, marketing and AI, written from real work. One email per new post. No spam, unsubscribe anytime.</p>
<form class="nl-form" novalidate>
<label class="nl-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<input type="email" name="email" placeholder="you@email.com" aria-label="Your email" required autocomplete="email">
<button type="submit">Subscribe</button></form>
<div class="nl-msg" role="status" aria-live="polite"></div>`;
        const f = el.querySelector('form'), msg = el.querySelector('.nl-msg'), btn = f.querySelector('button');
        f.addEventListener('submit', async e => {
            e.preventDefault();
            const email = f.email.value.trim();
            msg.className = 'nl-msg';
            if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) { msg.className = 'nl-msg err'; msg.textContent = 'Please enter a valid email.'; return; }
            btn.disabled = true; btn.textContent = 'Sending...';
            try {
                const r = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, website: f.website.value }) });
                const d = await r.json().catch(() => ({}));
                if (!r.ok) throw new Error(d.error || 'Something went wrong.');
                msg.textContent = d.already ? "You're already subscribed. 🙌" : 'Almost done! Check your inbox and click the confirm link.';
                f.reset();
                if (window.gtag) gtag('event', 'newsletter_signup');
            } catch (err) { msg.className = 'nl-msg err'; msg.textContent = err.message; }
            btn.disabled = false; btn.textContent = 'Subscribe';
        });
    });
})();
