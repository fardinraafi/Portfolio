// The ground up close: paving slabs, tactile strips, covered drains, manholes, repairs, cracks, arrows and speed breakers.
// All of it is one flat mesh that is only drawn when the camera is near the street.
import { Geo } from './geo.js';
const seg = (px, pz, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = dx * dx + dz * dz, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / l)) : 0; return [Math.hypot(px - a[0] - t * dx, pz - a[1] - t * dz), t]; };
// nearest road to a point, quick enough to ask many times a frame. Returns [distance past its edge, road, x, z] like near()
export function roadGrid(E) {
  const C = 32, X0 = -1520, Z0 = -1540, N = 110, cell = Array.from({ length: N * N }, () => []), M = 18, c = (v, o) => Math.max(0, Math.min(N - 1, Math.floor((v - o) / C)));
  for (const e of E) for (let i = 0; i < e.P.length - 1; i++) { const p = e.P[i], q = e.P[i + 1]; for (let x = c(Math.min(p[0], q[0]) - M, X0); x <= c(Math.max(p[0], q[0]) + M, X0); x++) for (let z = c(Math.min(p[1], q[1]) - M, Z0); z <= c(Math.max(p[1], q[1]) + M, Z0); z++) cell[x + z * N].push([p, q, e]); }
  return (x, z, skip) => { let b = [1e9]; for (const [p, q, e] of cell[c(x, X0) + c(z, Z0) * N]) { if (e === skip) continue; const [d, t] = seg(x, z, p, q); if (d - e.w / 2 < b[0]) b = [d - e.w / 2, e, p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; } return b; };
}
export function streetDetail(T, { E, offs, inside, bigR, rng, lite }) {
  const G = new Geo(), y = .155, R = rng(4242), bolls = T.bolls = [], UP = { n: [0, 1, 0], id: .42 }, far = (x, z) => Math.hypot(x + 4, z + 16);
  // a rectangle lying on the road: centre, direction along the road, half length, half width
  const bar = (x, z, tx, tz, l, w, c, o = UP) => G.quad([x - tx * l - tz * w, y, z - tz * l + tx * w], [x + tx * l - tz * w, y, z + tz * l + tx * w], [x + tx * l + tz * w, y, z + tz * l - tx * w], [x - tx * l + tz * w, y, z - tz * l - tx * w], c, o);
  const ring = (x, z, r, c) => { const P = []; for (let i = 0; i < 12; i++) P.push([x + Math.cos(i / 12 * 6.2832) * r, z + Math.sin(i / 12 * 6.2832) * r]); G.flat(P, y, c, null, .42); };
  const walk = (P, off, gap, first, f) => { const Q = off ? offs(P, off) : P; let acc = first; for (let i = 0; i < Q.length - 1; i++) { const [a, b] = Q[i], [c, d] = Q[i + 1], l = Math.hypot(c - a, d - b); if (l < .05) continue; const tx = (c - a) / l, tz = (d - b) / l; while (acc < l) { const x = a + tx * acc, z = b + tz * acc; if (inside([x - 1.5, z - 1.5]) && inside([x + 1.5, z + 1.5])) f(x, z, tx, tz); acc += gap; } acc -= l; } };
  const manhole = (x, z) => { ring(x, z, .62, '#77737f'); ring(x, z, .5, '#5d5a66'); bar(x, z, 1, 0, .34, .05, '#8a8692'); bar(x, z, 0, 1, .34, .05, '#8a8692'); };
  for (const e of E) { const big = bigR(e), main = e.ty === 0, L = e.P.reduce((s, p, i) => i ? s + Math.hypot(p[0] - e.P[i - 1][0], p[1] - e.P[i - 1][1]) : 0, 0); if (L < 5) continue;
    if (big && !e.jn && e.ty !== 1) { const fw = main ? 3.5 : 2.5;
      for (const s of [1, -1]) { let k = 0; const at = o => s * (e.w / 2 + o);
        // two rows of slabs in alternating tones, with the yellow guide strip between them
        for (const [o, c] of [[fw * .27, '#cfb88f'], [fw * .77, '#e6d6b6']]) walk(e.P, at(o), 3.2, (k++) * 1.6 + .8, (x, z, tx, tz) => { if (T.road(x, z, e)[0] > .5 && far(x, z) > 25) bar(x, z, tx, tz, .77, fw * .21, c); });
        if (main) walk(e.P, at(fw * .52), 1.3, .5, (x, z, tx, tz) => { if (T.road(x, z, e)[0] > .5 && far(x, z) > 25) bar(x, z, tx, tz, .52, .16, '#e3b53c'); });
        // the gutter, with a grate every so often
        walk(e.P, s * (e.w / 2 - .22), 2, 1, (x, z, tx, tz) => { if (T.road(x, z, e)[0] > .3 && far(x, z) > 23) bar(x, z, tx, tz, 1.02, .2, '#7f7b87'); });
        walk(e.P, s * (e.w / 2 - .34), 23, 9 + R() * 8, (x, z, tx, tz) => { if (T.road(x, z, e)[0] > 1 && far(x, z) > 25) { bar(x, z, tx, tz, .55, .3, '#55525e'); for (let i = -2; i <= 2; i++) bar(x + tx * i * .2, z + tz * i * .2, tx, tz, .035, .26, '#a7a3ae'); } });
        if (main) walk(e.P, s * (e.w / 2 - .62), 4, 2, (x, z, tx, tz) => { if (T.road(x, z, e)[0] > .3 && far(x, z) > 25) bar(x, z, tx, tz, 1.95, .055, '#f4efe2'); });
        // bollards where the footpath meets a side lane
        walk(e.P, at(.5), 1.7, .6, (x, z) => { const q = T.road(x, z, e); if (q[0] > .25 && q[0] < 1.9 && q[1].ty > 2 && far(x, z) > 30 && bolls.length < 260) bolls.push([x, z, 0]); }); } }
    // manholes, patched asphalt and cracks on every kind of road
    walk(e.P, (R() - .5) * e.w * .5, big ? 34 : 46, 6 + R() * 20, (x, z) => { if (far(x, z) > 14) manhole(x, z); });
    walk(e.P, (R() - .5) * e.w * .55, big ? 21 : 30, 4 + R() * 15, (x, z, tx, tz) => { if (far(x, z) < 14) return; const a = (R() - .5) * .16, c = Math.cos(a), s = Math.sin(a); bar(x, z, tx * c - tz * s, tx * s + tz * c, 1 + R() * 1.9, .5 + R() * .75, big ? ['#827e8a', '#9a96a1', '#7a7682'][R() * 3 | 0] : ['#9b959a', '#b4aeaf', '#928c93'][R() * 3 | 0]); });
    if (!lite || big) walk(e.P, (R() - .5) * e.w * .6, big ? 26 : 38, 10 + R() * 16, (x, z, tx, tz) => { let a = Math.atan2(tz, tx) + (R() - .5) * 1.4, X = x, Z = z; for (let i = 0; i < 4; i++) { const l = .35 + R() * .5, cx = Math.cos(a), cz = Math.sin(a); bar(X + cx * l, Z + cz * l, cx, cz, l, .035, big ? '#716d79' : '#8b858c'); X += cx * l * 2; Z += cz * l * 2; a += (R() - .5) * 1.5; } });
    // narrow lanes: drain covers along one side, and a speed breaker in the longer ones
    if (!big && !e.jn && L > 9) { const s = R() < .5 ? 1 : -1; walk(e.P, s * (e.w / 2 - .32), lite ? 2.8 : 2.1, .8, (x, z, tx, tz) => { if (T.road(x, z, e)[0] > .1) bar(x, z, tx, tz, .82, .27, '#c4bdb8'); }); if (L > 62) walk(e.P, 0, 1e6, L * (.35 + R() * .3), (x, z, tx, tz) => { if (T.road(x, z, e)[0] < 2) return; for (let i = 0, n = Math.floor((e.w - .4) / .5); i < n; i++) { const o = -e.w / 2 + .45 + i * .5; bar(x + tz * o, z - tx * o, tx, tz, .42, .25, i % 2 ? '#f0c43f' : '#3b3944'); } }); }
    // on the way into the circle: a stop line and lane arrows
    if (main && !e.jn) for (const end of e.ow ? [1] : [0, 1]) { const P = end ? e.P.slice().reverse() : e.P; if (far(P[0][0], P[0][1]) > 24 || L < 30) continue; const n = e.ow ? Math.max(1, Math.round(e.w / 3.4)) : 1; walk(P, 0, 1e6, 20, (x, z, tx, tz) => { bar(x, z, tz, -tx, e.w / 2 - .6, .2, '#ffffff', { n: [0, 1, 0], id: .43 }); }); for (const d of [27, 47]) if (d < L - 4) walk(P, 0, 1e6, d, (x, z, tx, tz) => { for (let i = 0; i < n; i++) { const o = e.ow ? -e.w / 2 + e.w * (i + .5) / n : e.w * .25, X = x + tz * o, Z = z - tx * o, k = { n: [0, 1, 0], id: .43 }; bar(X + tx * .7, Z + tz * .7, tx, tz, 1.15, .09, '#ffffff', k); G.tri([X - tx * 1.5, y, Z - tz * 1.5], [X - tx * .3 + tz * .42, y, Z - tz * .3 - tx * .42], [X - tx * .3 - tz * .42, y, Z - tz * .3 + tx * .42], '#ffffff', { id: .43 }); } }); }
  }
  return G;
}
