// Tiny mesh builder. Everything static in the town ends up in a few merged geometries.
import * as THREE from 'three';
import earcut from 'earcut';
const C = new THREE.Color(), cache = {};
export const rgb = c => { if (Array.isArray(c)) return c; if (cache[c]) return cache[c]; C.set(c); return cache[c] = [C.r, C.g, C.b]; };
let idn = 1; const nid = () => (idn = (idn * 0.61803398875 + 0.137) % 1, .04 + idn * .92);
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.w = []; this.ct = []; this.x = []; this.t = []; this.sw = []; this.ctr = [9999, 0]; this.tint = 0; this.swing = 0; this.M = null; this.bev = 0; this.fine = []; }
  at(x, z) { this.ctr = [x, z]; return this; }
  xf(x = 0, y = 0, z = 0, r = 0) { this.M = [x, y, z, Math.cos(r), Math.sin(r)]; return this; }
  v(x, y, z, nx, ny, nz, c, id, w) {
    const M = this.M; if (M) { const X = x * M[3] + z * M[4], Z = -x * M[4] + z * M[3]; x = X + M[0]; y += M[1]; z = Z + M[2]; const A = nx * M[3] + nz * M[4], B = -nx * M[4] + nz * M[3]; nx = A; nz = B; }
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c[0], c[1], c[2]); this.i.push(id); this.ct.push(this.ctr[0], this.ctr[1]); this.t.push(this.tint); this.sw.push(this.swing);
    if (w) this.w.push(w[0], w[1], w[2], w[3]); else this.w.push(0, 0, 0, 0); return this.p.length / 3 - 1;
  }
  quad(a, b, c, d, col, o = {}) { // a,b,c,d counter-clockwise seen from the front
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    if (o.n) [nx, ny, nz] = o.n; col = rgb(col); const id = o.id ?? nid(), W = o.w || [];
    const A = this.v(...a, nx, ny, nz, col, id, W[0]), B = this.v(...b, nx, ny, nz, col, id, W[1]), D = this.v(...c, nx, ny, nz, col, id, W[2]), E = this.v(...d, nx, ny, nz, col, id, W[3]);
    this.x.push(A, B, D, A, D, E); return this;
  }
  tri(a, b, c, col, o = {}) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; col = rgb(col); const id = o.id ?? nid(); const N = [nx / l, ny / l, nz / l]; this.x.push(this.v(...a, ...N, col, id), this.v(...b, ...N, col, id), this.v(...c, ...N, col, id)); return this; }
  box(cx, cy, cz, sx, sy, sz, col, o = {}) { // cy is the bottom
    const r = o.r || 0, co = Math.cos(r), si = Math.sin(r), X = sx / 2, Z = sz / 2, y0 = cy, y1 = cy + sy, tX = X * (o.tx ?? 1), tZ = Z * (o.tz ?? 1), sh = o.sh || 0;
    const P = (x, y, z) => [cx + x * co + z * si, y, cz - x * si + z * co]; const top = o.top || col, k = o.win || 0, s = Math.round(o.seed ?? Math.random() * 90);
    if (this.bev && !k && o.topId === undefined && !o.bot) { const b = Math.min(this.bev, Math.min(sx, sy, sz) * .24); if (b > .012) { // rounded box: five faces pulled in, joined by strips whose normals blend from face to face
      const V = [P(-X, y0, Z), P(X, y0, Z), P(X, y0, -Z), P(-X, y0, -Z), P(-tX + sh, y1, tZ), P(tX + sh, y1, tZ), P(tX + sh, y1, -tZ), P(-tX + sh, y1, -tZ)], F = [[0, 1, 5, 4, col], [1, 2, 6, 5, o.front || col], [2, 3, 7, 6, col], [3, 0, 4, 7, o.back || col], [4, 5, 6, 7, top]], id = nid(), at = {}, nm = [];
      const mv = (p, q, d) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1, t = Math.min(d, l * .4) / l; return [(q[0] - p[0]) * t, (q[1] - p[1]) * t, (q[2] - p[2]) * t]; };
      F.forEach((f, fi) => { const [A, B, , E] = f.slice(0, 4).map(i => V[i]), u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [E[0] - A[0], E[1] - A[1], E[2] - A[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l); nm.push(n); const cc = rgb(f[4]);
        const ix = [0, 1, 2, 3].map(i => { const p = V[f[i]], a = V[f[(i + 1) % 4]], c = V[f[(i + 3) % 4]], low = fi < 4 && i < 2; const s1 = low ? (i === 0 ? mv(p, a, b) : [0, 0, 0]) : mv(p, a, b), s2 = low ? (i === 1 ? mv(p, c, b) : [0, 0, 0]) : mv(p, c, b); const q = [p[0] + s1[0] + s2[0], p[1] + s1[1] + s2[1], p[2] + s1[2] + s2[2]]; return at[fi + '_' + f[i]] = this.v(...q, ...n, cc, id); }); this.x.push(ix[0], ix[1], ix[2], ix[0], ix[2], ix[3]); });
      const st = (f, g2, i, j) => { const a = at[f + '_' + j], c = at[f + '_' + i], d = at[g2 + '_' + i], e = at[g2 + '_' + j]; this.x.push(a, c, d, a, d, e); };
      st(0, 1, 1, 5); st(1, 2, 2, 6); st(2, 3, 3, 7); st(3, 0, 0, 4); st(0, 4, 5, 4); st(1, 4, 6, 5); st(2, 4, 7, 6); st(3, 4, 4, 7);
      for (const [i, f, g2] of [[4, 3, 0], [5, 0, 1], [6, 1, 2], [7, 2, 3]]) this.x.push(at[f + '_' + i], at[g2 + '_' + i], at['4_' + i]);
      return this; } }
    const W = l => k ? [[0, 0, s, k], [l, 0, s, k], [l, sy, s, k], [0, sy, s, k]] : null;
    this.quad(P(-X, y0, Z), P(X, y0, Z), P(tX + sh, y1, tZ), P(-tX + sh, y1, tZ), col, { w: W(sx) });
    this.quad(P(X, y0, -Z), P(-X, y0, -Z), P(-tX + sh, y1, -tZ), P(tX + sh, y1, -tZ), col, { w: W(sx) });
    this.quad(P(X, y0, Z), P(X, y0, -Z), P(tX + sh, y1, -tZ), P(tX + sh, y1, tZ), o.front || col, { w: W(sz) });
    this.quad(P(-X, y0, -Z), P(-X, y0, Z), P(-tX + sh, y1, tZ), P(-tX + sh, y1, -tZ), o.back || col, { w: W(sz) });
    this.quad(P(-tX + sh, y1, tZ), P(tX + sh, y1, tZ), P(tX + sh, y1, -tZ), P(-tX + sh, y1, -tZ), top, o.topId !== undefined ? { id: o.topId } : {});
    if (o.bot) this.quad(P(-X, y0, -Z), P(X, y0, -Z), P(X, y0, Z), P(-X, y0, Z), col);
    return this;
  }
  // a building block with rounded-off edges: every corner is cut at 45 degrees and the roof edge is chamfered,
  // so the sun catches a thin bright line along each edge, like a painted wooden model
  bevel(poly, y0, y1, col, o = {}) {
    let A = 0, n = poly.length; for (let i = 0; i < n; i++) { const [a, b] = poly[(i + n - 1) % n], [c, d] = poly[i]; A += a * d - c * b; } if (A > 0) poly = poly.slice().reverse();
    const b = o.b || .35, C = [];
    for (let i = 0; i < n; i++) { const p = poly[(i + n - 1) % n], q = poly[i], r = poly[(i + 1) % n], l1 = Math.hypot(q[0] - p[0], q[1] - p[1]), l2 = Math.hypot(r[0] - q[0], r[1] - q[1]); if (l1 < .05 || l2 < .05) continue;
      const k1 = Math.min(b, l1 * .3), k2 = Math.min(b, l2 * .3), cr = ((q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0])) / (l1 * l2);
      if (Math.abs(cr) < .17) { C.push(q); continue; } // nearly straight: no corner to cut
      C.push([q[0] - (q[0] - p[0]) / l1 * k1, q[1] - (q[1] - p[1]) / l1 * k1], [q[0] + (r[0] - q[0]) / l2 * k2, q[1] + (r[1] - q[1]) / l2 * k2]); }
    const m = C.length; if (m < 3) return this.prism(poly, y0, y1, col, o);
    // the roof, pulled in by b with mitred corners
    const ins = (C, b) => fold(C, C.map((q, i) => { const p = C[(i + m - 1) % m], r = C[(i + 1) % m]; let ax = q[0] - p[0], az = q[1] - p[1], bx = r[0] - q[0], bz = r[1] - q[1]; const la = Math.hypot(ax, az) || 1, lb = Math.hypot(bx, bz) || 1; ax /= la; az /= la; bx /= lb; bz /= lb;
      const nx = (az + bz), nz = -(ax + bx), ln = Math.hypot(nx, nz) || 1, cs = Math.max(.35, (az * nx - ax * nz) / ln); return [q[0] + nx / ln * b / cs, q[1] + nz / ln * b / cs]; })), fold = (A, R) => { for (let i = 0; i < m; i++) { const j = (i + 1) % m; if ((A[j][0] - A[i][0]) * (R[j][0] - R[i][0]) + (A[j][1] - A[i][1]) * (R[j][1] - R[i][1]) <= 0) R[i] = R[j] = [(R[i][0] + R[j][0]) / 2, (R[i][1] + R[j][1]) / 2]; } return R; }, I = ins(C, b); // an edge too short to survive the inset closes to a point
    const k = o.win || 0, cwf = o.cw ?? .1, cw = 2.9 + cwf * 2.6, s = Math.round(o.seed ?? Math.random() * 90) + cwf, ye = y1 - b; let cell = 0; // every wall gets a whole number of windows
    for (let i = 0; i < m; i++) { const [a1, b1] = C[i], [c1, d1] = C[(i + 1) % m], l = Math.hypot(c1 - a1, d1 - b1); if (l < .02) continue; const cc = typeof col === 'function' ? col(i) : col, wk = l > 1.6 ? k : 0, nc = Math.max(1, Math.round(l / cw)), u = cell * cw, u2 = (cell + nc) * cw; if (wk && o.out) o.out.push({ x: a1, z: b1, tx: (c1 - a1) / l, tz: (d1 - b1) / l, l, nc, cell });
      this.quad([a1, y0, b1], [c1, y0, d1], [c1, ye, d1], [a1, ye, b1], cc, { w: wk ? [[u, y0, s, wk], [u2, y0, s, wk], [u2, ye, s, wk], [u, ye, s, wk]] : null }); if (wk) cell += nc;
      const p = I[i], q = I[(i + 1) % m]; this.quad([a1, ye, b1], [c1, ye, d1], [q[0], y1, q[1]], [p[0], y1, p[1]], o.top || cc, {}); }
    if (o.top !== null) this.flat(I, y1, o.top || col, o.topW);
    if (o.par) { // a low parapet wall around the roof, inside face and cap
      const x0 = this.x.length, ph = o.par, J = ins(C, b + .24);
      for (let i = 0; i < m; i++) { const j = (i + 1) % m, p = I[i], q = I[j], P2 = J[i], Q2 = J[j]; this.quad([p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y1 + ph, q[1]], [p[0], y1 + ph, p[1]], o.top || col); this.quad([Q2[0], y1, Q2[1]], [P2[0], y1, P2[1]], [P2[0], y1 + ph, P2[1]], [Q2[0], y1 + ph, Q2[1]], o.top || col); this.quad([p[0], y1 + ph, p[1]], [q[0], y1 + ph, q[1]], [Q2[0], y1 + ph, Q2[1]], [P2[0], y1 + ph, P2[1]], o.cap || '#ffffff'); } this.fine.push([x0, this.x.length]); }
    return this;
  }
  prism(poly, y0, y1, col, o = {}) { // poly [[x,z]], any winding
    let A = 0; const n = poly.length; for (let i = 0; i < n; i++) { const [a, b] = poly[(i + n - 1) % n], [c, d] = poly[i]; A += a * d - c * b; } if (A > 0) poly = poly.slice().reverse(); // want walls facing out
    const k = o.win || 0, s = Math.round(o.seed ?? Math.random() * 90); let u = 0;
    for (let i = 0; i < n; i++) { const [a, b] = poly[i], [c, d] = poly[(i + 1) % n], l = Math.hypot(c - a, d - b); if (l < .05) continue; const cc = typeof col === 'function' ? col(i) : col;
      this.quad([a, y0, b], [c, y0, d], [c, y1, d], [a, y1, b], cc, { w: k ? [[u, y0, s, k], [u + l, y0, s, k], [u + l, y1, s, k], [u, y1, s, k]] : null }); u += Math.ceil(l / 3) * 3; }
    if (o.top !== null) this.flat(poly, y1, o.top || col, o.topW); return this;
  }
  court(poly, k, h, col, o = {}) { // block built around an open courtyard
    const c = cen(poly), Q = poly.map(([x, z]) => [c[0] + (x - c[0]) * k, c[1] + (z - c[1]) * k]), n = poly.length; let A = 0; for (let i = 0; i < n; i++) { const [a, b] = poly[(i + n - 1) % n], [e, d] = poly[i]; A += a * d - e * b; } this.prism(poly, 0, h, col, { ...o, top: null }); const id = nid(), id2 = nid(); this.flat(Q, .3, '#b9d29a');
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = poly[i], b = poly[j], p = Q[i], q = Q[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]); const T = [[a[0], h, a[1]], [b[0], h, b[1]], [q[0], h, q[1]], [p[0], h, p[1]]], W = [[q[0], 0, q[1]], [p[0], 0, p[1]], [p[0], h, p[1]], [q[0], h, q[1]]], w = [[0, 0, 44, 1], [l, 0, 44, 1], [l, h, 44, 1], [0, h, 44, 1]]; if (A > 0) { this.quad(T[1], T[0], T[3], T[2], o.top, { id }); this.quad(W[1], W[0], W[3], W[2], col, { w, id: id2 }); } else { this.quad(...T, o.top, { id }); this.quad(...W, col, { w, id: id2 }); } } return this; }
  flat(poly, y, col, w, id) { const f = poly.flat(), t = earcut(f); col = rgb(col); id = id ?? nid(); const b = this.p.length / 3; for (const [x, z] of poly) this.v(x, typeof y === 'function' ? y(x, z) : y, z, 0, 1, 0, col, id, w); 
    for (let i = 0; i < t.length; i += 3) { const [p, q, r] = [t[i], t[i + 1], t[i + 2]], [ax, az] = poly[p], [bx, bz] = poly[q], [cx, cz] = poly[r]; const s = (bx - ax) * (cz - az) - (bz - az) * (cx - ax); s < 0 ? this.x.push(b + p, b + q, b + r) : this.x.push(b + p, b + r, b + q); } return this; }
  cyl(x, y, z, r0, r1, h, n, col, o = {}) { col = rgb(col); const id = nid(), ax = o.axis; const P = (a, r, t) => { const c = Math.cos(a) * r, s = Math.sin(a) * r; return ax === 'z' ? [x + c, y + s, z + t] : ax === 'x' ? [x + t, y + c, z + s] : [x + c, y + t, z + s]; }; const N = a => { const c = Math.cos(a), s = Math.sin(a); return ax === 'z' ? [c, s, 0] : ax === 'x' ? [0, c, s] : [c, 0, s]; };
    const b = this.p.length / 3; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; this.v(...P(a, r0, 0), ...N(a), col, id); this.v(...P(a, r1, h), ...N(a), col, id); }
    for (let i = 0; i < n; i++) { const q = b + i * 2; ax ? this.x.push(q, q + 2, q + 1, q + 1, q + 2, q + 3) : this.x.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    if (o.cap !== false) { const cc = rgb(o.capCol || col), id2 = nid(); for (const [t, r, s] of ax ? [[0, r0, -1], [h, r1, 1]] : [[h, r1, 1]]) { if (r < .01) continue; const m = ax === 'z' ? [0, 0, s] : ax === 'x' ? [s, 0, 0] : [0, 1, 0]; const c0 = this.v(...P(0, 0, t), ...m, cc, id2); for (let i = 0; i <= n; i++) this.v(...P(i / n * Math.PI * 2, r, t), ...m, cc, id2); for (let i = 1; i <= n; i++) { const f = ax === 'z' ? s > 0 : ax === 'x' ? s > 0 : false; f ? this.x.push(c0, c0 + i, c0 + i + 1) : this.x.push(c0, c0 + i + 1, c0 + i); } } }
    return this; }
  blob(x, y, z, rx, ry, rz, col, seed = 1, det = 1) { col = rgb(col); const g = new THREE.IcosahedronGeometry(1, det), a = g.attributes.position, id = nid(), b = this.p.length / 3; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = seed === 0 ? 1 : 1 + .13 * Math.sin(X * 5 + seed) * Math.cos(Z * 4 + seed * 2) + .08 * Math.sin(Y * 7 + seed); this.v(x + X * rx * k, y + Y * ry * k, z + Z * rz * k, X, Y, Z, col, id); this.x.push(b + i); } return this; }
  ribbon(P, w, y, col, id, closed) { const L = offs(P, w / 2, closed), R = offs(P, -w / 2, closed); id = id ?? nid(); for (let i = 0; i < P.length - 1; i++) this.quad([L[i][0], y, L[i][1]], [R[i][0], y, R[i][1]], [R[i + 1][0], y, R[i + 1][1]], [L[i + 1][0], y, L[i + 1][1]], col, { n: [0, 1, 0], id }); return this; }
  disc(x, y, z, r, n, col, id) { const P = []; for (let i = 0; i < n; i++) P.push([x + Math.cos(i / n * 6.2832) * r, z + Math.sin(i / n * 6.2832) * r]); return this.flat(P, y, col, null, id); }
  build(inst) { const g = new THREE.BufferGeometry(), f = (n, a, s, T = Float32Array) => g.setAttribute(n, new THREE.BufferAttribute(new T(a), s)); f('position', this.p, 3); f('normal', this.n, 3); f('color', this.c, 3); f('aId', this.i, 1); if (inst) { f('aTint', this.t, 1); f('aSw', this.sw, 1); } else { f('aW', this.w, 4); f('aC', this.ct, 2); } g.setIndex(this.p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.x), 1) : new THREE.BufferAttribute(new Uint16Array(this.x), 1)); return g; }
}
export function offs(P, d, closed) { const n = P.length, o = []; for (let i = 0; i < n; i++) { const a = P[i ? i - 1 : (closed ? n - 2 : 0)], b = P[i], c = P[i < n - 1 ? i + 1 : (closed ? 1 : n - 1)]; let ax = b[0] - a[0], az = b[1] - a[1], bx = c[0] - b[0], bz = c[1] - b[1]; const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz); if (la < 1e-6) { ax = bx / lb; az = bz / lb; } else { ax /= la; az /= la; } if (lb < 1e-6) { bx = ax; bz = az; } else { bx /= lb; bz /= lb; } let tx = ax + bx, tz = az + bz; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const k = Math.min(1.8, 1 / Math.max(.3, tx * ax + tz * az)); o.push([b[0] + tz * d * k, b[1] - tx * d * k]); } return o; } // +d = left of travel
export const dec = a => { const o = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([x / 2, y / 2]); } return o; };
export const cen = P => { let A = 0, x = 0, y = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[(i + P.length - 1) % P.length], [c, d] = P[i], k = a * d - c * b; A += k; x += (a + c) * k; y += (b + d) * k; } return Math.abs(A) < 1e-6 ? P[0] : [x / (3 * A), y / (3 * A), Math.abs(A / 2)]; };
export const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 1 | s), s ^= s + Math.imul(s ^ s >>> 7, 61 | s), (s ^ s >>> 14) >>> 0) / 4294967296);
