// Procedural details. Every ordinary building is dressed from its own footprint, height and window grid:
// balconies, sun shades, AC units, water tanks, solar panels, washing lines, roof plants, bare column stubs.
// Only what is near the point being looked at is drawn, and it grows out of the wall as you approach.
import * as THREE from 'three';
import { Geo, rng } from './geo.js';
import { U } from './ink.js';
const W = '#ffffff';
// parts: x runs along the wall, +z points away from it, origin on the wall at floor level
const bar = (g, x, z, side, c, w = .02) => { const [a, b] = side ? [[x, z + w], [x, z - w]] : [[x - w, z], [x + w, z]]; g.quad([a[0], .04, a[1]], [b[0], .04, b[1]], [b[0], .92, b[1]], [a[0], .92, a[1]], c); g.quad([b[0], .04, b[1]], [a[0], .04, a[1]], [a[0], .92, a[1]], [b[0], .92, b[1]], c); };
const PART = {
  balc() { const g = new Geo(); g.bev = .05; g.tint = 1; g.box(0, -.16, .56, 2.5, .2, 1.14, W); g.box(0, .04, 1.07, 2.5, .8, .11, W); g.bev = 0; for (const s of [1, -1]) g.box(s * 1.195, .04, .54, .11, .8, 1.0, W); g.tint = 0; g.box(0, .84, 1.07, 2.56, .07, .17, '#fbf7ec'); return g; },
  grill() { const g = new Geo(); g.bev = .04; g.tint = 1; g.box(0, -.16, .52, 2.5, .2, 1.06, W); g.bev = 0; g.tint = 0; const c = '#4b4350'; for (let i = 0; i < 12; i++) bar(g, -1.2 + i * 2.4 / 11, 1.0, 0, c); for (const s of [1, -1]) for (let i = 0; i < 4; i++) bar(g, s * 1.2, .12 + i * .24, 1, c); g.box(0, .92, 1.0, 2.46, .06, .07, c); for (const s of [1, -1]) g.box(s * 1.2, .92, .5, .07, .06, 1.0, c); return g; },
  shade() { const g = new Geo(); g.tint = 1; g.box(0, 0, .27, 1, .11, .56, W); return g; }, // stretched to the wall
  ac() { const g = new Geo(); g.bev = .05; g.box(0, 0, .3, .86, .58, .34, '#f4f2ec'); g.bev = 0; g.cyl(-.12, .29, .47, .22, .22, .02, 12, '#5d6068', { axis: 'z', capCol: '#8b9098' }); g.cyl(-.12, .29, .492, .05, .05, .01, 6, '#40434b', { axis: 'z' }); for (const s of [.3, -.3]) g.box(s, -.08, .24, .05, .08, .46, '#8a8f96'); g.box(.5, -.9, .06, .05, 1.2, .05, '#e6e2d8'); return g; },
  tank() { const g = new Geo(); g.bev = .05; g.box(0, 0, 0, 1.7, .5, 1.7, '#cfc8ba'); g.bev = 0; g.tint = 1; let y = .5; for (let i = 0; i < 3; i++) { g.cyl(0, y, 0, .66, .66, .4, 14, W, { cap: false }); g.cyl(0, y + .4, 0, .66, .61, .04, 14, W, { cap: false }); g.cyl(0, y + .44, 0, .61, .66, .04, 14, W, { cap: false }); y += .48; } g.cyl(0, y, 0, .66, .24, .3, 14, W); g.cyl(0, y + .3, 0, .22, .2, .1, 10, W); return g; },
  solar() { const g = new Geo(); for (const x of [-1.02, 0, 1.02]) { g.quad([x - .48, .25, .8], [x + .48, .25, .8], [x + .48, 1.0, -.7], [x - .48, 1.0, -.7], '#27406b'); g.quad([x + .48, .25, .8], [x - .48, .25, .8], [x - .48, 1.0, -.7], [x + .48, 1.0, -.7], '#c9ced4'); g.quad([x - .02, .262, .8], [x + .02, .262, .8], [x + .02, 1.012, -.7], [x - .02, 1.012, -.7], '#9fb4d2'); g.quad([x - .48, .637, .05], [x + .48, .637, .05], [x + .48, .657, .01], [x - .48, .657, .01], '#9fb4d2'); } for (const s of [1.4, -1.4]) { g.box(s, 0, -.66, .06, 1, .06, '#9aa1a8'); g.box(s, 0, .72, .06, .28, .06, '#9aa1a8'); } return g; },
  plant() { const g = new Geo(); g.cyl(0, 0, 0, .2, .28, .42, 8, '#c0633f', { capCol: '#5a4334' }); g.tint = 1; g.blob(0, .82, 0, .42, .5, .42, W, 2, 1); g.blob(.2, 1.12, .1, .26, .3, .26, '#f2fbe8', 4, 0); return g; },
  wash() { const g = new Geo(); for (const s of [2, -2]) g.box(s, 0, 0, .07, 1.9, .07, '#8a8f96'); g.box(0, 1.8, 0, 4, .025, .025, '#e8e4da'); const c = ['#ffffff', '#e2574c', '#f2c54b', '#ffffff', '#5b9bc4']; c.forEach((q, i) => { const x = -1.5 + i * .74, h = .75 + (i % 3) * .18; g.tint = i === 1 || i === 4 ? 1 : 0; g.quad([x - .28, 1.8 - h, .1], [x + .28, 1.8 - h, .04], [x + .28, 1.8, 0], [x - .28, 1.8, 0], q); g.quad([x + .28, 1.8 - h, .04], [x - .28, 1.8 - h, .1], [x - .28, 1.8, 0], [x + .28, 1.8, 0], q); }); return g; },
  stub() { const g = new Geo(); g.box(0, 0, 0, .34, .7, .34, '#c4bdb0'); for (const [x, z] of [[.1, .1], [.1, -.1], [-.1, .1], [-.1, -.1]]) g.box(x, .7, z, .035, .7, .035, '#9a5a3c'); return g; },
  dish() { const g = new Geo(); g.box(0, 0, 0, .07, .9, .07, '#8a8f96'); g.cyl(0, 1.05, .05, .12, .5, .2, 14, '#e9ebea', { axis: 'z', capCol: '#cfd3d4' }); g.box(0, 1.03, .2, .04, .04, .5, '#8a8f96'); return g; },
};
// the same parts for the outer ring, where only the outline reads
const FAR = {
  balc() { const g = new Geo(); g.tint = 1; g.box(0, -.16, .56, 2.5, 1.0, 1.14, W); return g; },
  grill() { const g = new Geo(); g.tint = 1; g.box(0, -.16, .52, 2.5, .2, 1.06, W); g.tint = 0; const c = '#4b4350'; for (let i = 0; i < 6; i++) bar(g, -1.2 + i * .48, 1.0, 0, c, .035); g.quad([-1.23, .88, 1.02], [1.23, .88, 1.02], [1.23, .98, 1.02], [-1.23, .98, 1.02], c); return g; },
  ac() { const g = new Geo(); g.box(0, 0, .3, .86, .58, .34, '#e4e2dc'); return g; },
  tank() { const g = new Geo(); g.box(0, 0, 0, 1.7, .5, 1.7, '#cfc8ba'); g.tint = 1; g.cyl(0, .5, 0, .66, .66, 1.44, 8, W, { cap: false }); g.cyl(0, 1.94, 0, .66, .2, .35, 8, W); return g; },
  plant() { const g = new Geo(); g.cyl(0, 0, 0, .2, .28, .42, 5, '#c0633f'); g.tint = 1; g.blob(0, .85, 0, .45, .55, .45, W, 2, 0); return g; },
};
const TANK = ['#2c2b33', '#2c2b33', '#2f6fae', '#2c2b33', '#e7e3d6'], LEAF = ['#5f9a4c', '#7fb35c', '#4d8a55', '#9abf5e'], CLOTH = ['#e2574c', '#5b9bc4', '#f2a03d', '#9b5fa5', '#3f9f86'];
export class Details {
  constructor(scene, inst) { this.L = {}; this.G = new Map(); this.scene = scene; this.inst = inst; for (const k in PART) this.L[k] = []; this.at = [1e9, 0, 0]; }
  add(k, x, y, z, r, c = W, sx = 1, sy = 1, sz = 1) { this.L[k].push([x, y, z, r, sx, sy, sz, c]); }
  dress(T, B) { // B: finished buildings { P, C (roof outline), h, sd, col, A, walls:[{x,z,tx,tz,l,nc}], glass, signs }
    const rnd = rng(77), inP = (P, x, z) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };
    const shades = c => '#' + new THREE.Color(c).multiplyScalar(.86).getHexString();
    for (const b of B) { const fl = Math.floor((b.h - .5) / 3.1), style = rnd(), bal = rnd() < .5 ? 'balc' : 'grill', bc = rnd() < .45 ? '#fbf6ea' : shades(b.col), wantBal = .25 + rnd() * .5, ac = rnd() * .3, shade = style < .5;
      if (!b.glass) for (const w of b.walls) { const nx = -w.tz, nz = w.tx, r = Math.atan2(nx, nz), cl = w.l / w.nc, X = (u, o) => [w.x + w.tx * u + nx * o, w.z + w.tz * u + nz * o]; if (w.l < 2.6) continue;
        const m = X(w.l / 2, 1.7), open = !T.inB(...m), low = b.sign.reduce((q, s) => s.nx * nx + s.nz * nz > .9 ? Math.max(q, s.rows) : q, 0); if (!open) continue;
        const cols = []; if (fl > 1) for (let i = 0; i < w.nc; i++) if (rnd() < wantBal && (i === 0 || !cols[i - 1] || rnd() < .3)) { const q = X((i + .5) * cl, 1.5); cols[i] = !T.inB(...q); }
        for (let f = 1; f < fl; f++) { if (f <= low) continue;
          if (shade) { const [x, z] = X(w.l / 2, 0); this.add('shade', x, f * 3.1 + 2.56, z, r, bc, w.l - .5, 1, 1); }
          for (let i = 0; i < w.nc; i++) { const [x, z] = X((i + .5) * cl, 0); if (cols[i]) { this.add(bal, x, f * 3.1, z, r, bc, cl * .84 / 2.5, 1, 1); if (rnd() < .28) { const [px, pz] = X((i + .5) * cl + (rnd() - .5) * cl * .5, .72); this.add('plant', px, f * 3.1 + .04, pz, 0, LEAF[rnd() * 4 | 0], .6, .75, .6); } }
            else if (rnd() < ac) { const [ax, az] = X((i + .5) * cl, 0); this.add('ac', ax, f * 3.1 + .24, az, r); } } } }
      // the roof
      const [cx, cz] = b.c, roof = (tries, pad) => { for (let i = 0; i < tries; i++) { const s = Math.sqrt(b.A) * .55, x = cx + (rnd() - .5) * 2 * s, z = cz + (rnd() - .5) * 2 * s; if ([[pad, pad], [pad, -pad], [-pad, pad], [-pad, -pad]].every(q => inP(b.P, x + q[0], z + q[1])) && !(b.hut && Math.hypot(x - b.hut[0], z - b.hut[1]) < b.hut[2] + pad) && !(b.huts || []).some(u => Math.hypot(x - u[0], z - u[1]) < u[2] + pad) && !used.some(u => Math.hypot(u[0] - x, u[1] - z) < u[2] + pad)) { used.push([x, z, pad]); return [x, z]; } } return null; }, used = [], a0 = b.walls.length ? Math.atan2(-b.walls[0].tz, b.walls[0].tx) : 0, big = b.A > 150; let p;
      for (let i = 0; i < (big ? 2 : 1); i++) if (rnd() < .82 && (p = roof(6, 1.2))) this.add('tank', p[0], b.h, p[1], a0, TANK[rnd() * 5 | 0]);
      if (fl > 3 && rnd() < .42 && (p = roof(6, 1.9))) { this.add('solar', p[0], b.h, p[1], a0); if (big && (p = roof(4, 1.9))) this.add('solar', p[0], b.h, p[1], a0); }
      if (rnd() < .4 && (p = roof(6, 2.2))) this.add('wash', p[0], b.h, p[1], a0 + (rnd() < .5 ? Math.PI / 2 : 0), CLOTH[rnd() * 5 | 0]);
      if (rnd() < .38) for (let i = 0, n = 2 + rnd() * 5 | 0; i < n; i++) if ((p = roof(3, .5))) this.add('plant', p[0], b.h, p[1], 0, LEAF[rnd() * 4 | 0], 1, .8 + rnd() * .7, 1);
      if (rnd() < .3 && (p = roof(4, .6))) this.add('dish', p[0], b.h, p[1], rnd() * 6);
      if (!b.glass && !b.land && rnd() < .22 && b.A > 60) for (const q of b.P) { const d = Math.hypot(cx - q[0], cz - q[1]) || 1, x = q[0] + (cx - q[0]) / d * 1.1, z = q[1] + (cz - q[1]) / d * 1.1; if (inP(b.P, x, z)) this.add('stub', x, b.h, z, a0); } }
    // buckets of 40 m so a refresh only touches the neighbourhood
    this.n = 0; const e = new THREE.Euler(), q = new THREE.Quaternion(), m = new THREE.Matrix4(), v = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color(); this.M = {};
    for (const k in PART) { const L = this.L[k], g = PART[k]().build(1), cells = new Map(); this.n += L.length; if (!L.length) continue; const mats = new Float32Array(L.length * 16), cols = new Float32Array(L.length * 3);
      L.forEach((o, i) => { q.setFromAxisAngle(up, o[3]); m.compose(v.set(o[0], o[1], o[2]), q, s.set(o[4], o[5], o[6])); m.toArray(mats, i * 16); c.set(o[7]); cols.set([c.r, c.g, c.b], i * 3); const key = Math.floor(o[0] / 40) + ',' + Math.floor(o[2] / 40); (cells.get(key) || cells.set(key, []).get(key)).push(i); });
      const mesh = this.inst(g, Math.min(L.length, 6000), this.scene, { defs: { INST: 1, TANK: 1, DET: 1 }, cast: true }); mesh.count = 0; let far = null, ft = 0; if (FAR[k]) { const fg = FAR[k]().build(1); ft = fg.index.count / 3; far = this.inst(fg, Math.min(L.length, 6000), this.scene, { defs: { INST: 1, TANK: 1, DET: 1 }, cast: true }); far.count = 0; } this.M[k] = { mesh, far, mats, cols, cells, tris: g.index.count / 3, ft }; }
    this.L = null; }
  focus(x, z, R) { // returns true when the picture changed, so shadows can be redrawn
    if (R === this.at[2] && (!R || Math.hypot(x - this.at[0], z - this.at[1]) < R * .09)) return false; this.at = [x, z, R]; U.uDet.value.set(x, z, Math.max(R, 1)); this.tris = 0;
    const r2 = R * R * .9, hi = far => far ? Math.min(R * .42, 110) ** 2 : 1e9;
    for (const k in this.M) { const o = this.M[k], { mats, cols, cells } = o, set = [o.mesh, o.far].filter(Boolean), n = [0, 0], lim = hi(o.far);
      if (R) for (let i = Math.floor((x - R) / 40); i <= Math.floor((x + R) / 40); i++) for (let j = Math.floor((z - R) / 40); j <= Math.floor((z + R) / 40); j++) { const L = cells.get(i + ',' + j); if (L) for (const e of L) { const p = e * 16, dx = mats[p + 12] - x, dz = mats[p + 14] - z, q = dx * dx + dz * dz; if (q > r2) continue; const s = q < lim ? 0 : 1, m = set[s], t = n[s]; if (t >= m.instanceMatrix.count) continue; m.instanceMatrix.array.set(mats.subarray(p, p + 16), t * 16); m.geometry.attributes.iCol.array.set(cols.subarray(e * 3, e * 3 + 3), t * 3); n[s]++; } }
      set.forEach((m, s) => { m.count = n[s]; m.visible = n[s] > 0; m.instanceMatrix.needsUpdate = m.geometry.attributes.iCol.needsUpdate = true; }); this.tris += n[0] * o.tris + n[1] * o.ft; }
    return true; }
}
