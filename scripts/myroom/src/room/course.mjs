// Wooden ramps and loops for the toy cars. Positions come from atlas.js, the car drives on the same numbers.
import { T, at, box, geo, patch, rod, V, PI } from './base.mjs';
export function rampOf({ ax, lo, hi, c, w, y, h, kick }, col) {
  const P = (u, v, k) => ax === 'x' ? [u, k, c + v] : [c + v, k, u], len = Math.abs(hi - lo), O = { c: col, g: .4 };
  // every face is turned so that it looks the way of the hint
  const q = (a, b, d, e, hint, o = O, nx = 4, ny = 4) => { const u = V(...b).sub(V(...a)), v = V(...e).sub(V(...a)), f = u.cross(v).dot(V(...hint)) < 0; patch(nx, ny, (s, t) => { const S = f ? 1 - s : s; return [0, 1, 2].map(i => (a[i] * (1 - S) + b[i] * S) * (1 - t) + (e[i] * (1 - S) + d[i] * S) * t); }, o); };
  const E = 1e-5, dir = Math.sign(hi - lo), fw = ax === 'x' ? [dir, 0, 0] : [0, 0, dir];
  q(P(lo, -w, y + .0008), P(lo, w, y + .0008), P(hi, w, y + h), P(hi, -w, y + h), [0, 1, 0], O, 4, 10); q(P(hi, -w, y), P(hi, w, y), P(hi, w, y + h), P(hi, -w, y + h), fw);
  for (const s of [-1, 1]) q(P(lo, s * w, y), P(hi, s * w, y), P(hi, s * w, y + h), P(lo + dir * E, s * w, y + .0008), ax === 'x' ? [0, 0, s] : [s, 0, 0], O, 8, 3);
  const n = Math.round(len / .045); for (let i = 0; i < n; i++) { const t0 = (i + .35) / n, t1 = (i + .6) / n, R = t => lo + (hi - lo) * t, Y = t => y + h * t + .0016; q(P(R(t0), -w * .82, Y(t0)), P(R(t0), w * .82, Y(t0)), P(R(t1), w * .82, Y(t1)), P(R(t1), -w * .82, Y(t1)), [0, 1, 0], { c: 0xfaf1dc, g: .3 }, 2, 1); }
}
export function loopOf({ p, d, s, R }, col) {
  const D = V(...d), Sd = V(...s), W0 = .03, l = Sd.clone().normalize(), at2 = (t, o, r) => V(...p).addScaledVector(D, Math.sin(t) * r).addScaledVector(Sd, t / (2 * PI)).addScaledVector(l, o).add(V(0, R - Math.cos(t) * r, 0)).toArray();
  for (const [a, b, r0, r1, c] of [[-W0, W0, R, R, col], [-W0, W0, R + .003, R + .003, 0xc85a10], [-W0 - .002, -W0 - .002, R + .003, R - .008, 0xf4b06a], [W0 + .002, W0 + .002, R + .003, R - .008, 0xf4b06a]]) patch(72, 2, (u, t) => at2(u * 2 * PI, a + (b - a) * t, r0 + (r1 - r0) * t), { c, g: .5, two: 1 });
  const f = V(...p).add(Sd.clone().multiplyScalar(.5)); for (const e of [-1, 1]) for (const o of [-1, 1]) { const b = f.clone().addScaledVector(D, e * (R + .012)).addScaledVector(l, o * (W0 + .014 + Sd.length() * .5)); rod([b.x, p[1], b.z], [b.x - D.x * e * .006, p[1] + R, b.z - D.z * e * .006], .0032, { c: 0x2f6fbe, g: .5, n: 8 }); }
}
