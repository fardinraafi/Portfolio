// The two real channels: a camera in the corner of this room, and live Bangladeshi news from YouTube.
import * as T from 'three';
import { flat } from './look.js';
const V3 = (...a) => new T.Vector3(...a);
const CAMS = [['Window corner', [3.6, 2.72, 4.12], [1.5, .6, 1.2]], ['Door corner', [.2, 2.72, .28], [2.6, .5, 2.9]], ['Above the shelf', [3.55, 2.72, .3], [1.3, .5, 2.8]], ['On the fan', [1.9, 2.42, 2.25], null]];
export function makeRoomCam({ R, scene, U, tvS, tagOf, shape, mat, things, before, after }) {
  const o = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false }, A = [0, 1].map(() => new T.WebGLRenderTarget(512, 288, o)), cam = new T.PerspectiveCamera(74, 512 / 288, .05, 40), was = tvS.material.uniforms.map.value; let cur = 0, n = 0, t0 = 0, last = -9, on = false, hud = -1;
  const c = document.createElement('canvas'); c.width = 512; c.height = 288; const g = c.getContext('2d'), ht = new T.CanvasTexture(c); ht.minFilter = T.LinearFilter; ht.generateMipmaps = false;
  const ov = new T.Mesh(tvS.geometry, new T.MeshBasicMaterial({ map: ht, transparent: true, depthWrite: false })); ov.position.copy(tvS.position); ov.position.z += .0006; ov.visible = false; ov.renderOrder = 2; ov.frustumCulled = false; tvS.parent.add(ov);
  // you, as the camera sees you
  const m = mat('plain', null, 1, null, 'prb'), you = new T.Group(); { const add = (geo, col, x, y, z) => { geo.translate(x, y, z); const k = new T.Mesh(shape(geo, col, .2), m); k.frustumCulled = false; you.add(k); return k; }; add(new T.CapsuleGeometry(.15, .42, 6, 16), 0x9d0f45, 0, 1.06, 0); add(new T.SphereGeometry(.115, 20, 16), 0xb98a63, 0, 1.55, 0); const h = new T.SphereGeometry(.123, 20, 12, 0, 7, 0, 1.5); add(h, 0x1d1613, 0, 1.57, .012); for (const s of [-1, 1]) { add(new T.CapsuleGeometry(.062, .56, 4, 10), 0x2b3350, s * .08, .42, 0); add(new T.CapsuleGeometry(.045, .4, 4, 10), 0x9d0f45, s * .2, 1.06, 0); add(new T.SphereGeometry(.05, 10, 8), 0xb98a63, s * .2, .8, 0); } } you.visible = false; scene.add(you);
  const label = (t, walk) => { g.clearRect(0, 0, 512, 288); g.fillStyle = 'rgba(8,10,16,.62)'; g.fillRect(0, 0, 512, 34); g.fillRect(0, 256, 512, 32); if (Math.floor(t * 1.4) % 2) { g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(20, 17, 7, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = "700 16px 'DM Sans',sans-serif"; g.fillText('LIVE   ' + (n + 1) + ' of 4, ' + CAMS[n][0], 36, 18); g.textAlign = 'right'; g.fillText(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date()), 498, 18); g.textAlign = 'left'; g.font = "600 15px 'DM Sans',sans-serif"; g.fillText(walk ? 'One visitor in the room. Yes, that is you.' : 'Step inside and you will see yourself.', 14, 272); ht.needsUpdate = true; };
  return {
    next() { n = (n + 1) % 4; t0 = 0; last = -9; return CAMS[n][0]; }, get on() { return on; },
    set(v) { if (on === v) return; on = v; ov.visible = v; tvS.material.uniforms.map.value = v ? A[cur].texture : was; last = -9; hud = -1; },
    step(t, dt, walk, gap, fanA) {
      if (!on) return; t0 += dt; if (t0 > 9) { t0 = 0; n = (n + 1) % 4; } if (Math.floor(t * 1.4) !== hud) { hud = Math.floor(t * 1.4); label(t, walk); } if (t - last < gap) return; last = t;
      const [, p, to] = CAMS[n]; cam.position.set(...p); if (to) { cam.up.set(0, 1, 0); cam.lookAt(...to); } else { cam.up.set(Math.sin(fanA), 0, Math.cos(fanA)); cam.lookAt(p[0], 0, p[2]); } cam.updateMatrixWorld();
      if (walk) { you.visible = true; you.position.set(walk.x, walk.y || 0, walk.z); you.rotation.set(0, walk.yaw, 0); if (walk.pose === 'lie') { you.position.set(1.55, .72, walk.z); you.rotation.set(0, 0, -Math.PI / 2); } else if (walk.pose === 'sit') you.position.y = -.42; things.light(V3(walk.x, 1.1 + (walk.y || 0), walk.z), m.uniforms.pn.value); }
      const back = before(), nx = 1 - cur, rt = R.getRenderTarget(); ov.visible = false; tvS.material.uniforms.map.value = A[cur].texture; R.setRenderTarget(A[nx]); R.clear(); R.render(scene, cam); R.setRenderTarget(rt); cur = nx; tvS.material.uniforms.map.value = A[cur].texture; ov.visible = true; you.visible = false; after(back);
    }
  };
}
// ---- the news ----
const SRC = [['Jamuna TV', 'UCN6sm8iHiPd0cnoUardDAnw'], ['Channel 24', 'UCHLqIOMPk20w-6cFgkA90jw'], ['Independent TV', 'UCATUkaOHwO9EP_W87zCiPbA'], ['DBC News', 'UCUvXoiDEKI8VZJrr58g4VAw'], ['ATN News', 'UC9Rgo0CrNyd7OWliLekqqGA']];
export function makeNews({ $, store, onOpen }) {
  const box = $('#news'), bar = $('#newsbar'); let i = clampI(+store.get('myroom-news') || 0), latest = 0, open = false; function clampI(v) { return v >= 0 && v < SRC.length ? v | 0 : 0; }
  bar.innerHTML = `<div class="src">${SRC.map((s, k) => `<button data-n="${k}">${s[0]}</button>`).join('')}</div><div class="alt"><button data-l="0">Live now</button><button data-l="1">Latest videos</button></div>`;
  const ui = () => { bar.querySelectorAll('[data-n]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.n === i))); bar.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.l === latest))); };
  const load = () => { const id = SRC[i][1], f = document.createElement('iframe'); f.title = SRC[i][0] + (latest ? ', latest videos' : ', live'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = latest ? `https://www.youtube-nocookie.com/embed/videoseries?list=UU${id.slice(2)}&autoplay=1&playsinline=1&rel=0` : `https://www.youtube-nocookie.com/embed/live_stream?channel=${id}&autoplay=1&playsinline=1&rel=0`; box.replaceChildren(f); ui(); };
  bar.addEventListener('click', e => { const a = e.target.closest('[data-n]'), b = e.target.closest('[data-l]'); if (a) { i = +a.dataset.n; store.set('myroom-news', i); load(); } if (b) { latest = +b.dataset.l; load(); } });
  return { get open() { return open; }, show() { if (open) return; open = true; box.hidden = bar.hidden = false; onOpen(); load(); }, hide() { if (!open) return; open = false; box.hidden = bar.hidden = true; box.replaceChildren(); }, place(r) { box.style.transform = `translate(${r.x}px,${r.y}px)`; box.style.width = r.w + 'px'; box.style.height = r.h + 'px'; } };
}
