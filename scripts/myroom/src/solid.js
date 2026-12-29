// The room as simple solid boxes, for the small vehicles: what they hit, what they can drive on, where they can stick.
import * as T from 'three';
import { TZ, SCZ, RING, SHELF as SH, UB, RAMPS } from './atlas.js';
export const W = 3.75, L = 4.4, H = 2.95;
// the shelf is turned a quarter: its own x runs along z, its front looks at the desk
const sb = (x0, y0, z0, x1, y1, z1, n) => [SH.x - z1 * SH.s, y0 * SH.s, SH.z + x0 * SH.s, SH.x - z0 * SH.s, y1 * SH.s, SH.z + x1 * SH.s, n], tz = b => { b[2] += TZ; b[5] += TZ; return b; };
// [x0, y0, z0, x1, y1, z1, name]
export const BOX = [
  [1.44, .72, .02, 2.76, .756, .64, 'desk'], [1.44, 0, .03, 1.47, .72, .63], [2.73, 0, .03, 2.76, .72, .63], [1.47, .3, .04, 2.73, .72, .07], [1.89, .91, .14, 2.51, 1.28, .2, 'monitor'], [2.1, .756, .1, 2.3, .91, .26], [1.47, .756, .2, 1.87, .778, .5], [1.5, .778, .1, 1.87, .99, .17], [2.53, .756, .12, 2.72, 1.05, .27], [1.95, .756, .39, 2.29, .782, .53],
  sb(-.3, 0, -.17, .3, .52, .16, 'cab'), sb(-.3, .52, -.17, -.28, 1.86, .16), sb(.28, .52, -.17, .3, 1.86, .16), sb(-.28, .52, -.17, .28, 1.86, -.155), ...[.72, 1, 1.29, 1.58].map(y => sb(-.28, y, -.16, .28, y + .02, .16)), sb(-.32, 1.86, -.175, .32, 1.88, .17, 'shelftop'),
  ...[[3.2, .68, .64, 3.72, .717, 1.36, 'table'], [3.23, 0, .68, 3.28, .68, .73], [3.23, 0, 1.27, 3.28, .68, 1.32], [3.64, 0, .68, 3.69, .68, .73], [3.64, 0, 1.27, 3.69, .68, 1.32], [3.28, .13, .7, 3.64, .158, 1.3], [3.42, .717, .71, 3.68, 1.03, 1.15, 'tank'], [3.55, .717, 1.19, 3.65, 1.06, 1.29]].map(tz),
  [1.3, UB.h, 2.21, 3.48, .572, 4.22, 'bed'], [1.3, 0, 2.21, 3.48, UB.h, UB.z0], [1.3, 0, UB.z1, 3.48, UB.h, 4.22], [1.3, 0, UB.z0, UB.x0, UB.h, UB.door[0] - UB.dw], [1.3, 0, UB.door[0] + UB.dw, UB.x0, UB.h, UB.door[1] - UB.dw], [1.3, 0, UB.door[1] + UB.dw, UB.x0, UB.h, UB.z1], ...UB.door.map(d => [1.3, UB.dh, d - UB.dw, UB.x0, UB.h, d + UB.dw]), [3.48, 0, 2.23, 3.69, .765, 4.26, 'hb'], [3.69, 0, 2.2, 3.75, 1.09, 4.28], [0, 0, 2.89, .57, 1.991, 4.35, 'wardrobe'], [0, 0, 2.1, .43, 1.861, 2.89, 'cabinet'], [RING.x - .02, 0, RING.z - .02, RING.x + .02, RING.y - RING.r - .05, RING.z + .02],
  [1.07, 1.4, 0, 2.05, 2.02, .06, 'tv'], [1.07, 2.3, 0, 2.33, 2.42, .08], [3.7, 1.5, SCZ - .31, 3.75, 1.98, SCZ + .31], [3.6, 2.15, SCZ - .15, 3.75, 2.5, SCZ + .15]
].map(b => ({ a: b.slice(0, 3), b: b.slice(3, 6), n: b[6] }));
export const extra = []; // doors and drawers while they are open, refreshed every frame
export const bridges = []; // { a, b, w, on }
const AX = ['x', 'y', 'z'];
// ramps: how high the slope is at a point, or -1 beside it
for (const r of RAMPS) { const l = Math.min(r.lo, r.hi), h = Math.max(r.lo, r.hi); r.a = r.ax === 'x' ? [l, r.y, r.c - r.w] : [r.c - r.w, r.y, l]; r.b = r.ax === 'x' ? [h, r.y + r.h, r.c + r.w] : [r.c + r.w, r.y + r.h, h]; const m = r.h / (r.hi - r.lo), n = new T.Vector3(r.ax === 'x' ? -m : 0, 1, r.ax === 'z' ? -m : 0).normalize(); r.n = n; r.m = Math.abs(m); }
const slope = (r, x, z) => x < r.a[0] || x > r.b[0] || z < r.a[2] || z > r.b[2] ? -1 : r.y + r.h * ((r.ax === 'x' ? x : z) - r.lo) / (r.hi - r.lo);
export const inBox = (o, p, r = 0) => p.x > o.a[0] - r && p.x < o.b[0] + r && p.y > o.a[1] - r && p.y < o.b[1] + r && p.z > o.a[2] - r && p.z < o.b[2] + r;
export const solidAt = (p, r = 0) => { for (const o of BOX) if (inBox(o, p, r)) return o; for (const o of extra) if (inBox(o, p, r)) return o; for (const o of RAMPS) if (p.y > o.y - .001 && p.y < o.b[1]) { const h = slope(o, p.x, p.z); if (h > 0 && p.y < h - .011) return o; } return null; };
const LIM = [W, H, L];
// which wall of the room a point has gone through, as [axis, side]
export const wallAt = (p, r = 0) => { for (let i = 0; i < 3; i++) { const v = p[AX[i]]; if (v < r) return [i, 1]; if (v > LIM[i] - r) return [i, -1]; } return null; };
export const planeOf = ([i, s]) => s > 0 ? 0 : LIM[i];
// the side of a box that a point moving along d has just come through
export function faceOf(o, p, d) { let best = null, bd = 1e9; for (let i = 0; i < 3; i++) { const c = p[AX[i]], v = d[AX[i]]; for (const s of [-1, 1]) { if (v * s > -.12) continue; const e = s < 0 ? c - o.a[i] : o.b[i] - c, k = e / Math.abs(v); if (k < bd) { bd = k; best = [i, s, e]; } } } return best; }
// height of the ground under a point, looking down from y. gives the slope too when it is a bridge
export function ground(x, z, y) { let h = 0, br = null, rp = null; for (const o of BOX) if (x > o.a[0] && x < o.b[0] && z > o.a[2] && z < o.b[2] && o.b[1] <= y && o.b[1] > h) { h = o.b[1]; br = null; }
  for (const o of RAMPS) { const q = slope(o, x, z); if (q >= 0 && q <= y && q > h) { h = q; rp = o; } }
  for (const q of bridges) { if (!q.on) continue; const dx = q.b.x - q.a.x, dz = q.b.z - q.a.z, l2 = dx * dx + dz * dz, t = ((x - q.a.x) * dx + (z - q.a.z) * dz) / l2; if (t < 0 || t > Math.min(1, q.k)) continue; const s = Math.abs((x - q.a.x) * dz - (z - q.a.z) * dx) / Math.sqrt(l2); if (s > q.w) continue; const g = q.a.y + (q.b.y - q.a.y) * t + .012 + Math.sin(t * Math.PI) * q.arch; if (g <= y && g > h) { h = g; br = q; rp = null; q.t = t; } } return { h, br, rp }; }
