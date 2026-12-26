// My lanyard collection. To add a card: put front, back, strap and a small flat image in /misc_img/lanyards/ and add one line to CARDS.
const CARDS = [
  { id: 'rotaract', org: 'Rotaract Club of Dhaka Dynamic', role: 'Secretary, 2023 to 2026', front: 'rotaract-front.webp', back: 'rotaract-back.webp', strap: 'rotaract-strap.webp', flat: 'rotaract-flat.webp', color: '#e5004d' },
  { id: 'carnival', org: 'Marketing Carnival 2025', role: 'Organizer, Department of Marketing, BUBT', front: 'carnival-front-v2.webp', back: 'carnival-back-v2.webp', strap: 'carnival-strap.webp', flat: 'carnival-flat-v2.webp', color: '#e8762b', opts: { size: .69, strapWidth: .5, finish: 'matte', cardColor: '#F7F6F3' } },
  { id: 'tedx', org: 'TEDxUttara 2025', role: 'Executive, Graphics', front: 'tedx-front-v3.webp', back: 'tedx-back-v4.webp', strap: 'tedx-strap.webp', flat: 'tedx-flat-v3.webp', color: '#e62b1e', opts: { size: .72, strapWidth: 1, cardColor: '#e9edf1', finish: 'glossy', cornerRadius: .2 } },
  { id: 'gritquest', org: 'Grit Quest Season 1', role: 'Event Director, BUBT', front: 'gritquest-front.webp', back: 'gritquest-back.webp', strap: 'gritquest-strap.webp', flat: 'gritquest-flat.webp', color: '#5b4bd1', opts: { size: .72, strapWidth: 1, strapColor: '#ffffff', cardColor: '#f6f6fa' } },
  { id: 'spark', org: 'SPARK 2025, Annual Rotaract Conference', role: 'Participant', front: 'spark-front.webp', back: 'spark-back-v2.webp', strap: 'spark-strap-v3.webp', flat: 'spark-flat.webp', color: '#e61e6e', opts: { size: .72, strapWidth: 1, strapColor: '#ffffff', cardColor: '#ffffff' } },
  { id: 'creative', org: 'Creative IT Institute', role: 'Campus Ambassador', front: 'creative-front.webp', back: 'creative-back.webp', strap: 'creative-strap-v3.webp', flat: 'creative-flat.webp', color: '#8e2ea0', opts: { size: .72, strapWidth: 1, strapColor: '#ad1734', cardColor: '#f6f6f6' } },
  { id: 'swc', org: 'BUBT Social Welfare Club', role: 'Media and Publications Secretary, 2025 to 2026', front: 'swc-front.webp', back: 'swc-back-v2.webp', strap: 'swc-strap.webp', flat: 'swc-flat.webp', color: '#1f5fd1', opts: { size: .72, strapWidth: 1, strapColor: '#1f5fd1', cardColor: '#f2f6fa' } },
  { id: 'ncf', org: '10th National Career Fair 2026', role: 'Visitor', front: 'ncf-front.webp', back: 'ncf-back-v2.webp', strap: 'ncf-strap.webp', flat: 'ncf-flat.webp', color: '#8cc63f', opts: { size: .72, strapWidth: 1, strapColor: '#9ad04a', cardColor: '#f4f8ec' } },
  { id: 'hult', org: 'Hult Prize at BUBT', role: 'Graphic Designer, OnCampus Program', front: 'hult-front.webp', back: 'hult-back.webp', strap: 'hult-strap.webp', flat: 'hult-flat.webp', color: '#d81b72', opts: { size: .72, strapWidth: 1, strapColor: '#dc1f62', cardColor: '#1f2030' } },
  { id: 'citi', org: 'Creative IT Institute', role: 'Student, Professional Graphic Design', front: 'citi-front.webp', back: 'citi-back.webp', strap: 'citi-strap.webp', flat: 'citi-flat.webp', color: '#e3242b', land: 1, opts: { orientation: 'landscape', size: .6, strapWidth: 1, strapColor: '#151a26', cardColor: '#ffffff' } },
];
const P = '/misc_img/lanyards/', row = document.getElementById('lyRow'); if (row) {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, coarse = matchMedia('(pointer: coarse)').matches;
const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
row.innerHTML = CARDS.map((c, i) => `<figure class="ly${c.land ? ' land' : ''}" style="--lc:${c.color}" data-i="${i}"><div class="ly-box"><img class="ly-flat" src="${P + c.flat}" alt="${c.org} ID card" width="${c.land ? 675 : 480}" height="${c.land ? 480 : 700}" loading="lazy" decoding="async"><div class="ly-stage" role="img" aria-label="${c.org} ID card in 3D. Drag to swing it, tap to flip it."></div></div><figcaption><b>${c.org}</b><span>${c.role}</span></figcaption></figure>`).join('');
document.getElementById('lyCount').textContent = CARDS.length;
const items = [...row.children], live = new Map(); let mod = null;
async function mount(el) { if (live.has(el) || !gl) return; live.set(el, null); mod = mod || await import('/js/lanyard.min.js'); if (!live.has(el)) return; const c = CARDS[+el.dataset.i];
  // the 3D area is wider than the card's slot so it can swing freely; shrink the card back to the size it has in its slot
  const st = el.querySelector('.ly-stage'), bx = el.querySelector('.ly-box'), fit = Math.min(bx.clientWidth, bx.clientHeight) / Math.min(st.clientWidth, st.clientHeight);
  const off = mod.mountLanyard(st, { frontImage: P + (coarse ? c.front.replace('.webp', '-m.webp') : c.front), backImage: P + (coarse ? c.back.replace('.webp', '-m.webp') : c.back), strapImage: P + c.strap, cardColor: '#F8F7FC', finish: 'glossy', cornerRadius: .22, size: .66, strapLength: .3, strapWidth: .75, strapColor: '#000000', metal: 'silver', breeze: reduce ? 0 : .16, damping: .8, intro: true, ...(c.opts || {}), size: ((c.opts && c.opts.size) || .66) * fit });
  if (off) { live.set(el, off); el.classList.add('ready'); } else live.delete(el); }
function unmount(el) { const off = live.get(el); if (off) off(); live.delete(el); el.classList.remove('ready'); }
// phones can only keep a handful of 3D views alive; past that the browser drops the oldest and it turns white.
// so keep the cards around the one on screen live, swap the far ones back to their picture, and never drop a card just because it scrolled away
const MAX = coarse ? 5 : 10;
const warm = () => { if (!mod && gl) import('/js/lanyard.min.js').then(m => { mod = m; }); };
if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 3000 }); else setTimeout(warm, 1500);
const mid = el => { const r = el.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - innerWidth / 2); };
let started = false, st0 = 0;
function sync() { if (!started) return; const order = [...items].sort((a, b) => mid(a) - mid(b)), keep = order.slice(0, MAX);
  for (const el of live.keys()) if (!keep.includes(el)) unmount(el);
  keep.forEach((el, k) => { if (!live.has(el)) setTimeout(() => { if (keep.includes(el)) mount(el); }, started === 1 ? k * 120 + Math.random() * 80 : 0); }); started = 2; }
const vis = new IntersectionObserver(([e]) => { if (!e.isIntersecting || started) return; started = 1; vis.disconnect(); warm(); sync(); }, { rootMargin: '900px 0px' }); vis.observe(row);
row.addEventListener('scroll', () => { clearTimeout(st0); st0 = setTimeout(sync, 120); }, { passive: true });
// if the browser still drops a 3D view, put the picture back and start it again
row.addEventListener('webglcontextlost', e => { const el = e.target.closest('.ly'); if (el) { unmount(el); setTimeout(sync, 300); } }, true);
// scrolling the row gives each card a small, slightly random tilt that grows with the scroll speed
const hint = document.getElementById('lyHint'); if (hint) row.addEventListener('scroll', () => { if (row.scrollLeft > 40) hint.classList.add('gone'); }, { passive: true });
let lx = row.scrollLeft, lt = performance.now(), acc = 0, raf = 0; const K = coarse ? .22 : .38;
row.addEventListener('scroll', () => { const t = performance.now(); acc += (row.scrollLeft - lx) / Math.max(8, t - lt); lx = row.scrollLeft; lt = t; if (reduce || raf) return;
  // at most one push per frame, and never a hard fling, however fast the bar moves
  raf = requestAnimationFrame(() => { const v = Math.max(-.9, Math.min(.9, acc)); acc = 0; raf = 0; for (const off of live.values()) if (off) { const k = .6 + Math.random() * .8; off.nudge(-v * K * k, 0, -v * K * .7 * k * (Math.random() < .25 ? -1 : 1)); } }); }, { passive: true });
const pick = x => { let best = null, bd = 1e9; for (const el of items) { const r = el.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - x); if (d < bd) { bd = d; best = el; } } items.forEach(el => el.classList.toggle('on', el === best)); };
row.addEventListener('pointermove', e => { if (!e.buttons) pick(e.clientX); }); row.addEventListener('pointerdown', e => pick(e.clientX), true); pick(innerWidth / 2); row.addEventListener('scroll', () => { if (coarse) pick(innerWidth / 2); }, { passive: true });
// drag the row with the mouse on desktop, wheel scrolls it sideways
let dn = null; row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('canvas')) return; dn = [e.clientX, row.scrollLeft]; row.classList.add('drag'); });
addEventListener('pointermove', e => { if (dn) row.scrollLeft = dn[1] - (e.clientX - dn[0]); }); addEventListener('pointerup', () => { dn = null; row.classList.remove('drag'); });
// tilt the phone, the cards lean the same way
if (coarse && !reduce && 'DeviceMotionEvent' in window) {
  // read the pull of gravity along the screen's sideways edge, so the lean is right whether the phone lies flat or is held upright
  // (the tilt angles used before flip over when the phone stands up)
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); // iPhone and Android report the sideways pull with opposite signs
  let sm = 0, gOn = false;
  const on = () => { if (gOn) return; gOn = true; addEventListener('devicemotion', e => { const q = e.accelerationIncludingGravity; if (!q || q.x == null) return;
    const a = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    let x = a === 90 ? -q.y : a === -90 || a === 270 ? q.y : a === 180 ? -q.x : q.x; x = ios ? x : -x / 9.81;
    sm += (Math.max(-1, Math.min(1, x * 1.4)) - sm) * .25; for (const off of live.values()) off && off.setGravity(sm * .8, -1); }); };
  if (typeof DeviceMotionEvent.requestPermission === 'function') {
    // iPhone asks once. The cards swallow taps, so ask on any touch anywhere on the page
    const ask = () => { if (gOn) return; DeviceMotionEvent.requestPermission().then(r => { if (r === 'granted') { on(); ['touchend', 'click'].forEach(t => removeEventListener(t, ask, true)); } }).catch(() => {}); };
    ['touchend', 'click'].forEach(t => addEventListener(t, ask, true));
  } else on(); }
}
