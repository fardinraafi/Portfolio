// The parts of the car playgrounds that fall over: dominoes, hurdles and bowling pins, on top of the wardrobe and under the bed. Also the lap timer.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mat } from './look.js';
import { shape } from './play.js';
import { DOMS, HURD, PINS, ROAD, WT } from './atlas.js';
const V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), UP = V3(0, 1, 0), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), PI = Math.PI;
const DH = .038, LEAN = 1.13; // domino height, and how far one leans on the next
export function makeCourse({ things, tagOf, fx, trick, shout, store }) {
  const sets = [], M = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion(), P = V3(), S = V3(1, 1, 1), A = V3(), X = V3();
  const dark = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 4, 32, 32, 31); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(.45, 'rgba(0,0,0,.34)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); })(), flatG = new T.PlaneGeometry(1, 1); flatG.rotateX(-PI / 2);
  // list: { p, yaw, kind }. Each one tips round its foot, in the direction d
  function set(name, tag, geo, list, cols, probe, sx, sz) {
    const m = new T.InstancedMesh(geo, mat('plain', null, 1, null, 'prb'), list.length), s = new T.InstancedMesh(flatG, dark, list.length); m.frustumCulled = s.frustumCulled = false; s.renderOrder = 1; tagOf(tag).add(m, s); if (cols) list.forEach((_, i) => m.setColorAt(i, new T.Color(...cols[i % cols.length]))); s.material.isShadow = true;
    const o = { name, m, s, sx, sz, probe: V3(...probe), it: list.map(l => ({ p: V3(l[0], l[2], l[1]), yaw: l[3] || 0, a: 0, w: 0, d: V3(Math.cos(l[3] || 0), 0, -Math.sin(l[3] || 0)), down: 0 })), live: 1, done: 0, back: 0 }; sets.push(o); draw(o); return o;
  }
  function draw(o) { o.it.forEach((e, i) => { A.set(e.d.z, 0, -e.d.x); Q.setFromAxisAngle(A, e.a).multiply(Q2.setFromAxisAngle(UP, e.yaw)); const k = o.foot || 0; P.copy(e.p).addScaledVector(e.d, k * (1 - Math.cos(e.a))); P.y += k * Math.abs(Math.sin(e.a)); o.m.setMatrixAt(i, M.compose(P, Q, S)); const l = Math.sin(Math.abs(e.a)) * o.h, sg = Math.sign(e.a) || 1; P.copy(e.p).addScaledVector(e.d, sg * l * .5); P.y += .0022 + i * 1e-5; Q.setFromAxisAngle(UP, Math.atan2(-e.d.z, e.d.x)); o.s.setMatrixAt(i, M.compose(P, Q, X.set(o.sx * 2 + l * 1.05, 1, o.sz * 1.7))); }); o.m.instanceMatrix.needsUpdate = o.s.instanceMatrix.needsUpdate = true; }
  const bx = (w, h, d, x, y, z) => { const g = new T.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
  // a domino: white tile, a line and dots, coloured by its place in the row
  const domG = (() => { const G = [bx(.0066, DH, .0205, 0, DH / 2, 0)], n0 = 24; for (const s of [-1, 1]) { G.push(bx(.0004, .0012, .016, s * .0034, DH / 2, 0)); for (const [y, z] of [[.27, 0], [.7, -.005], [.8, .005]]) { const c = new T.CylinderGeometry(.0017, .0017, .0005, 9).toNonIndexed(); c.rotateZ(PI / 2); c.translate(s * .0034, y * DH, z); const k = mergeGeometries([c]); G.push(k); } } const all = G.map(g => { const k = g.index ? g.toNonIndexed() : g; k.deleteAttribute('uv'); return k; }), m = mergeGeometries(all); return shape(m, 0xffffff, .5, i => i < 36 ? 0xffffff : 0x26262b); })();
  const hue = [[.92, .2, .2], [.95, .62, .12], [.96, .86, .25], [.25, .68, .36], [.2, .46, .85], [.96, .94, .88]];
  const D0 = set('dom', 'w4', domG, DOMS[0], hue, [.28, WT + .1, 3.4], .006, .024), D1 = set('dom', 'base', domG, DOMS[1], hue, [2.4, .08, 3.2], .006, .024); D0.h = D1.h = DH; D0.foot = D1.foot = .0033; D0.k = 'dom0'; D1.k = 'dom1';
  // hurdles: a bar on two feet
  const hurG = (() => { const g = [bx(.003, .03, .004, 0, .015, -.045), bx(.003, .03, .004, 0, .015, .045), bx(.02, .003, .005, 0, .0015, -.045), bx(.02, .003, .005, 0, .0015, .045), bx(.0035, .009, .1, 0, .0275, 0), ...[-.03, 0, .03].map(z => bx(.004, .0091, .014, 0, .0275, z))], c = [0x2f6fbe, 0x2f6fbe, 0x2f6fbe, 0x2f6fbe, 0xf6f2e6, 0xd8332c, 0xd8332c, 0xd8332c]; g.forEach(k => k.deleteAttribute('uv')); return shape(mergeGeometries(g), 0xffffff, .4, i => c[i / 24 | 0]); })();
  const HU = set('hur', 'w4', hurG, HURD.map(([x, y, z]) => [x, z, y, -PI / 2]), null, [.16, WT + .1, 3.45], .006, .1); HU.h = .03; HU.k = 'hurdles'; HU.it.forEach(e => e.side = 0);
  const pinG = (() => { const g = new T.LatheGeometry([[0, 0], [.0052, 0], [.0078, .008], [.0088, .015], [.0072, .024], [.0038, .033], [.0036, .036], [.0052, .041], [.0046, .046], [0, .0485]].map(p => new T.Vector2(...p)), 14); g.deleteAttribute('uv'); return shape(g, 0xffffff, .6, (i, p) => { const y = p.getY(i); return y > .032 && y < .0365 ? 0xd8332c : 0xf8f5ec; }); })();
  const PI6 = set('pin', 'base', pinG, PINS.map(([x, y, z]) => [x, z, y, 0]), null, [2.9, .08, 3.56], .011, .016); PI6.h = .047; PI6.foot = .006; PI6.k = 'strike';
  const wake = o => { o.live = 1; o.back = 0; };
  const push = (o, i, w) => { const e = o.it[i]; if (!e || e.down) return; e.down = 1; e.w = w; wake(o); };
  function reset(all) { for (const o of sets) if (all || o.done) { o.done = 0; o.up = 1; o.live = 1; o.last = 0; } lap.t = -1; }
  const lap = { t: -1, c: 0, x: 0, best: +(store.get('myroom-lap')) || 0 };
  // one tap from outside the game
  const tap = () => { if (D0.it.some(e => e.down)) { D0.up = 1; D0.live = 1; return 0; } push(D0, 0, 3); return 1; };
  function step(dt, c) { // c: the car, or null
    for (const o of sets) {
      if (c && c.on) { const near = X.copy(c.p).sub(o.it[o.it.length >> 1].p).length() < .85; if (near && !c.lp) o.it.forEach((e, i) => { const dx = e.p.x - c.p.x, dz = e.p.z - c.p.z, dy = c.p.y - e.p.y; if (dy < -.03 || dy > o.h * .8) { if (o === HU) hurdle(e, c, dx, dz, dy); return; }
          if (o === HU) { hurdle(e, c, dx, dz, dy); return; } if (e.down) return; const fw = dx * c.f.x + dz * c.f.z, sd = Math.abs(dx * c.f.z - dz * c.f.x), sg = c.v < 0 ? -1 : 1; if (sd > .024 || fw * sg > .034 || fw * sg < -.024) return; const sp = Math.max(Math.abs(c.v), c.air ? .25 : 0); if (sp < .03) return;
          if (o === PI6) { e.d.copy(c.f).multiplyScalar(sg).addScaledVector(X.set(dx, 0, dz), 9).setY(0).normalize(); e.v = sp * 1.25; push(o, i, 5); fx.tick(1.3); return; }
          const s = e.d.dot(c.f) * sg; if (Math.abs(s) < .25) { e.free = 1; e.d.copy(c.f).setY(0).multiplyScalar(sg).normalize(); e.yaw = e.yaw; push(o, i, 4); } else push(o, i, Math.sign(s) * (2 + sp * 5)); fx.tick(1); }); }
      if (!o.live) continue; let moving = 0;
      if (o.up) { let left = 0; o.it.forEach((e, i) => { e.free = 0; e.a *= Math.exp(-dt * 9); if (e.sl) e.sl.multiplyScalar(Math.exp(-dt * 9)); if (Math.abs(e.a) > .01) left = 1; else { e.a = 0; e.w = 0; e.down = 0; e.side = 0; if (o !== HU) { const l = o === PI6 ? PINS[i] : null; if (l) e.p.set(l[0], l[1], l[2]); if (o.name === 'dom') { const q = (o === D0 ? DOMS[0] : DOMS[1])[i]; e.yaw = q[3]; e.d.set(Math.cos(q[3]), 0, -Math.sin(q[3])); } } } }); if (!left) { o.up = 0; o.done = 0; o.last = 0; fx.pop(); } draw(o); if (!left) o.live = 0; continue; }
      o.it.forEach((e, i) => { if (!e.down) return; const s = Math.sign(e.w || e.a) || 1, lim = o.name === 'dom' && !e.free ? (o.it[i + s] ? LEAN : 1.5) : o === PI6 ? 1.42 : 1.53; if (Math.abs(e.a) >= lim && !e.v) return; moving = 1; e.w += Math.sin(e.a) * 95 * dt + s * dt * 3; const was = Math.abs(e.a); e.a += e.w * dt; if (Math.abs(e.a) >= lim) { e.a = s * lim; if (was < lim) { if (o !== D0 && o !== D1) fx.tick(.7); e.w *= -.12; if (Math.abs(e.w) < 1.2) e.w = 0; } }
        if (o.name === 'dom' && !e.free && Math.abs(e.a) > .5 && was <= .5) { const j = i + s; if (o.it[j] && !o.it[j].down) { push(o, j, s * clamp(Math.abs(e.w) * .82, 2.2, 7)); fx.tick(.55 + .45 * Math.random(), i); } }
        if (o === PI6 && e.v) { e.p.addScaledVector(e.d, e.v * dt); e.v *= Math.exp(-dt * 5); if (e.v < .02) e.v = 0; o.it.forEach((q, j) => { if (q === e || q.down) return; X.copy(q.p).sub(e.p); if (X.length() < .046 && X.normalize().dot(e.d) > .1) { q.d.copy(X).setY(0).normalize(); q.v = Math.max(.12, e.v * .8); push(o, j, 4.5); fx.tick(1.2); } }); } });
      draw(o); const n = o.it.filter(e => e.down).length; if (n && !o.done) { if (n === o.it.length && o !== HU && !moving) { o.done = 1; o.t = 7; trick(o.k, o === PI6 ? 'Strike' : 'Dominoes down'); } }
      if (n && !moving) { o.t = (o.t ?? 7) - dt; const far = !c || !c.on || c.p.distanceTo(o.it[o.it.length >> 1].p) > .3; if (o.t < 0 && far) { o.up = 1; o.t = undefined; } } else if (!n) o.live = 0;
    }
    if (c && c.on) timer(dt, c);
  }
  // over it is clean, through it is not
  function hurdle(e, c, dx, dz, dy) { if (Math.abs(dx) > .055) { e.side = 0; return; } const s = Math.sign(dz) || 1; if (Math.abs(dz) > .09) { e.side = s; return; } if (!e.side) e.side = s; if (e.down) { if (s !== e.side) e.side = s; return; }
    if (Math.abs(dz) < .022 && dy < .024) { e.d.set(0, 0, c.f.z > 0 ? 1 : -1); push(HU, HU.it.indexOf(e), 5); HU.run = 0; fx.tick(1.4); fx.wood(); return; }
    if (s !== e.side && dy >= .02) { e.side = s; HU.run = (HU.run || 0) + 1; fx.star(HU.run); if (HU.run >= 3) { HU.run = 0; trick('hurdles', 'Three clean jumps'); } else shout('Clean'); } }
  function timer(dt, c) { if (c.p.y > .3 || c.p.x < 1.32) { lap.x = 0; if (c.p.y > .6) lap.t = -1; return; } if (lap.t >= 0) lap.t += dt; if (c.p.x > 3.1) lap.c |= 1; if (c.p.z > 3.85) lap.c |= 2; if (c.p.x < 1.72 && c.p.z > 3) lap.c |= 4; const x = c.p.x - 1.849; if (c.p.z < 2.985 && lap.x < 0 && x >= 0 && x < .1) { if (lap.t > 0 && lap.c === 7) { const nb = !lap.best || lap.t < lap.best; if (nb) { lap.best = lap.t; store.set('myroom-lap', lap.t.toFixed(1)); } trick('lap', 'Lap ' + lap.t.toFixed(1) + 's' + (nb ? ', best so far' : '')); } else fx.wave(); lap.t = 0; lap.c = 0; } lap.x = x; }
  let lt = 0; function light(t) { if (t - lt < .12) return; lt = t; for (const o of sets) { const pn = o.m.material.uniforms.pn.value; things.light(o.probe, pn); for (const v of pn) v.multiplyScalar(1.1); } }
  return { step, reset, tap, light, sets, lap };
}
