// Small modelling kit: everything becomes triangles with a colour, a shine, and a place to store baked light.
import * as T from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { D, P } from './atlas.js';
export { T };
export const parts = new Map(), tris = [], samples = [], rects = [], hits = [], nodes = {}, movs = {}, surfs = [], blocks = [];
export const DENS = +(process.env.DENS || 0.0115); const V = (x, y, z) => new T.Vector3(x, y, z);
export const S = { tag: 'base', node: '', mat: 'plain', occ: true, scene: 0, door: false, big: false, mv: '' };
let M = new T.Matrix4(); const stack = [];
export const push = (x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) => { stack.push(M.clone()); M.multiply(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), V(s, s, s))); };
export const pop = () => { M = stack.pop(); };
export const at = (x, y, z, ry, fn, rx = 0, rz = 0, s = 1) => { push(x, y, z, ry, rx, rz, s); fn(); pop(); };
export const using = (o, fn) => { const old = { ...S }; Object.assign(S, o); fn(); Object.assign(S, old); };
// a part that moves on its own, pivoting round a point given in the current frame
export const node = (name, x, y, z, fn, o = {}) => { const p = V(x, y, z).applyMatrix4(M); nodes[name] = { p: p.toArray(), tag: o.tag || S.tag }; if (S.mv && !o.first) movs[S.mv].parts.push(name); using({ node: name, ...o }, fn); };
// something a visitor can pick up. The current frame's origin is the middle of its base. r: half width and depth, h: height
export const mv = (id, o, fn) => { const p = V(0, 0, 0).applyMatrix4(M), q = new T.Quaternion(); const sc = V(0, 0, 0); M.decompose(V(0, 0, 0), q, sc); if (Math.abs(sc.x - 1) > .001) { o = { ...o, r: o.r.map(v => v * sc.x), h: o.h * sc.x }; if (o.rad) o.rad *= sc.x; } const e = new T.Euler().setFromQuaternion(q, 'YXZ'); movs[id] = { n: Object.keys(movs).length + 1, p: p.toArray(), ry: e.y, tag: S.tag, parts: [id], ...o }; using({ mv: id }, () => node(id, 0, 0, 0, fn, { first: 1 })); };
// a flat place where things can be put down, and a solid block that stops things on the floor (both in room space)
const span = (a, b) => { const bb = new T.Box3(); for (let i = 0; i < 8; i++) bb.expandByPoint(V(i & 1 ? a[0] : b[0], i & 2 ? a[1] : b[1], i & 4 ? a[2] : b[2]).applyMatrix4(M)); return [...bb.min.toArray(), ...bb.max.toArray()]; };
export const surf = (n, x0, x1, z0, z1, y, o = {}) => surfs.push({ n, b: span([x0, y, z0], [x1, y, z1]), tag: S.tag, mv: S.mv || undefined, ...o });
export const block = (x0, x1, z0, z1, y0, y1, o = {}) => blocks.push({ b: span([x0, y0, z0], [x1, y1, z1]), ...o });
export const hit = (id, a, b, o = {}) => { // box in the current frame, stored in room space
  const bb = new T.Box3(); for (let i = 0; i < 8; i++) bb.expandByPoint(V(i & 1 ? a[0] : b[0], i & 2 ? a[1] : b[1], i & 4 ? a[2] : b[2]).applyMatrix4(M));
  hits.push({ id, a: bb.min.toArray(), b: bb.max.toArray(), tag: S.tag, mv: S.mv || undefined, ...o }); };
const col = c => typeof c === 'number' ? [c >> 16 & 255, c >> 8 & 255, c & 255] : c;
const lin = v => Math.pow(v / 255, 2.2), lum = c => .3 * lin(c[0]) + .55 * lin(c[1]) + .15 * lin(c[2]);
const part = mat => { const k = [S.node, S.tag, mat].join('|'); if (!parts.has(k)) parts.set(k, { node: S.node, tag: S.tag, mat, v: [], i: [] }); return parts.get(k); };
const texCol = { wood: [.055, .014, .009], dark: [.02, .009, .007], honey: [.36, .13, .055], oak: [.6, .48, .31], floor: [.75, .72, .66], sheet: [.38, .47, .34], curtain: [.16, .008, .04], decal: [.3, .3, .3], decalA: [.3, .3, .3], photo: [.3, .12, .2], photoA: [.3, .2, .2] };
const alb = (mat, c, l) => { const t = texCol[mat] || [1, 1, 1], r = [0, 1, 2].map(i => lin(c[i]) * t[i]), m = .3 * r[0] + .55 * r[1] + .15 * r[2] || 1; return r.map(v => Math.min(.92, v / m * l)); };
const texLum = { decal: .3, decalA: .3, photoA: .3, photo: .22, wood: .07, dark: .02, honey: .16, oak: .52, floor: .74, sheet: .33, curtain: .08 };
export const uvScale = m => /^(decal|photo)/.test(m) ? 1 : 16;
let FLAT = false, TWO = false;
function vert(p, q, n, c, g, u, v, rect, s, t) {
  const pv = S.node ? nodes[S.node].p : [0, 0, 0], smp = rect ? -1 : samples.length;
  if (!rect && !FLAT && p.mat !== 'glow') samples.push([q.x + n.x * .003, q.y + n.y * .003, q.z + n.z * .003, n.x, n.y, n.z, S.scene + (S.mv ? movs[S.mv].n << 4 : 0)]);
  p.v.push({ p: [q.x - pv[0], q.y - pv[1], q.z - pv[2]], n: [n.x, n.y, n.z], c, g, u, v, rect, s, t, smp: p.mat === 'glow' ? -2 : FLAT ? -3 : smp }); return p.v.length - 1;
}
function tri(p, a, b, c, l) {
  p.i.push(a, b, c); if (!S.occ || p.mat === 'glass' || p.mat === 'glow' || p.mat === 'mesh') return; const rgb = Array.isArray(l) ? l : [l, l, l];
  const pv = S.node ? nodes[S.node].p : [0, 0, 0], t = []; for (const i of [a, b, c]) for (let k = 0; k < 3; k++) t.push(p.v[i].p[k] + pv[k]);
  tris.push([...t, ...rgb, (S.door ? 2 : 1) + (S.big ? 4 : 0) + (TWO ? 8 : 0) + (S.mv ? movs[S.mv].n << 4 : 0)]);
}
// a flat rectangle: corner o, sides u and v, facing u x v
export function face(o, u, v, opt = {}) {
  o = o.clone().applyMatrix4(M); const o4 = new T.Matrix3().setFromMatrix4(M); u = u.clone().applyMatrix3(o4); v = v.clone().applyMatrix3(o4);
  const n = u.clone().cross(v).normalize(), U = u.length(), W = v.length(), mat = opt.m || S.mat, p = part(mat), c = col(opt.c ?? 0xffffff), g = opt.g ?? 0;
  const l = alb(mat, c, opt.l ?? (texLum[mat] ?? 1) * lum(c)), uv = opt.uv || ((s, t) => [s * U, t * W]);
  FLAT = !!opt.flat; const big = !FLAT && !opt.vx && U * W > .012 && Math.min(U, W) > .03 && !S.node && mat !== 'glow' && mat !== 'glass' && mat !== 'mesh';
  if (big) {
    const d = opt.dens || DENS, R = { n: Math.max(3, Math.round(U / d) + 1), m: Math.max(3, Math.round(W / d) + 1), o, u, v, nn: n, scene: S.scene }; rects.push(R);
    const id = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => vert(p, o.clone().addScaledVector(u, s).addScaledVector(v, t), n, c, g, ...uv(s, t), R, s, t));
    tri(p, id[0], id[1], id[2], l); tri(p, id[0], id[2], id[3], l); return;
  }
  const nx = opt.seg || Math.max(1, Math.min(24, Math.round(U / .09))), ny = opt.seg || Math.max(1, Math.min(24, Math.round(W / .09))), id = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const s = i / nx, t = j / ny; id.push(vert(p, o.clone().addScaledVector(u, s).addScaledVector(v, t), n, c, g, ...uv(s, t))); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1; tri(p, id[a], id[b], id[e], l); tri(p, id[a], id[e], id[d], l); } FLAT = false;
}
// a big wall with a rectangular hole, lit as one piece so no seams show. hole: [s0, s1, t0, t1]
export function holed(o, u, v, [s0, s1, t0, t1], opt) {
  const n = u.clone().cross(v).normalize(), p = part(opt.m || S.mat), c = col(opt.c), l = alb('', c, lum(c)), R = { n: Math.round(u.length() / DENS) + 1, m: Math.round(v.length() / DENS) + 1, o, u, v, nn: n, scene: S.scene }; rects.push(R);
  for (const [a, b, e, f] of [[0, 1, 0, t0], [0, 1, t1, 1], [0, s0, t0, t1], [s1, 1, t0, t1]]) { const id = [[a, e], [b, e], [b, f], [a, f]].map(([s, t]) => vert(p, o.clone().addScaledVector(u, s).addScaledVector(v, t), n, c, 0, 0, 0, R, s, t)); tri(p, id[0], id[1], id[2], l); tri(p, id[0], id[2], id[3], l); }
}
const sheetUV = (r, N) => (s, t) => [(r[0] + 1 + s * (r[2] - 2)) / N, (r[1] + 1 + (1 - t) * (r[3] - 2)) / N];
export const duv = k => sheetUV(D[k], 2048), puv = k => sheetUV(P[k], 1100);
// box: centre x, bottom y, centre z. dec: {front:'name'} puts a decal on a side. rot: grain sideways. skip: sides not needed
const SIDES = { front: 1, back: 1, left: 1, right: 1, top: 1, bottom: 1 };
export function box(x, y, z, w, h, d, o = {}) {
  const X = w / 2, Z = d / 2, b = o.b || 0; const F = {
    front: [V(-X + b, b, Z), V(w - 2 * b, 0, 0), V(0, h - 2 * b, 0)], back: [V(X - b, b, -Z), V(-w + 2 * b, 0, 0), V(0, h - 2 * b, 0)],
    right: [V(X, b, Z - b), V(0, 0, -d + 2 * b), V(0, h - 2 * b, 0)], left: [V(-X, b, -Z + b), V(0, 0, d - 2 * b), V(0, h - 2 * b, 0)],
    top: [V(-X + b, h, Z - b), V(w - 2 * b, 0, 0), V(0, 0, -d + 2 * b)], bottom: [V(-X + b, 0, -Z + b), V(w - 2 * b, 0, 0), V(0, 0, d - 2 * b)] };
  push(x, y, z);
  for (const k in SIDES) {
    if (o.skip && o.skip.includes(k)) continue; const [p, u, v] = F[k], U = u.length(), W = v.length();
    const q = { ...o, flat: o.back === k, c: (o.cs && o.cs[k] !== undefined) ? o.cs[k] : o.c };
    if (o.dec && o.dec[k]) { q.m = 'decal'; q.uv = duv(o.dec[k]); q.c = 0xffffff; }
    else { const side = k === 'top' || k === 'bottom', turn = side ? w > d : o.rot, off = ((x * 7.3 + y * 3.1 + z * 5.7) % 1 + 1) % 1; q.uv = turn ? (s, t) => [t * W + off, s * U + off] : (s, t) => [s * U + off, t * W + off]; }
    face(p, u, v, q);
  }
  if (b) { // small flat bevels
    const m = o.m || S.mat, P0 = [], e = [[-1, -1], [1, -1], [1, 1], [-1, 1]], q = { ...o, m, uv: (s, t) => [s * .02 + .3, t * .5 + .1], seg: 1 };
    const E = (p, u, v) => face(p, u, v, q);
    for (const [ya, yb, s] of [[h - b, h, 1], [b, 0, -1]]) { // top and bottom rims
      const r = (ax, az, bx, bz, ox, oz) => { const a = V(ax + ox * b, ya, az + oz * b), B = V(bx + ox * b, ya, bz + oz * b), c = V(ax, yb, az); s > 0 ? E(a, B.sub(a), c.sub(a)) : E(c, V(bx, yb, bz).sub(c), a.sub(c)); };
      const x1 = X - b, z1 = Z - b; r(-x1, z1, x1, z1, 0, 1); r(x1, z1, x1, -z1, 1, 0); r(x1, -z1, -x1, -z1, 0, -1); r(-x1, -z1, -x1, z1, -1, 0);
    }
    const x1 = X - b, z1 = Z - b, up = V(0, h - 2 * b, 0);
    E(V(x1, b, Z), V(b, 0, -b), up); E(V(X, b, -z1), V(-b, 0, -b), up); E(V(-x1, b, -Z), V(-b, 0, b), up); E(V(-X, b, z1), V(b, 0, b), up);
    const pt = part(m), n4 = new T.Matrix3().setFromMatrix4(M); for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const t of [0, 1]) { const P3 = [V(sx * x1, t ? h : 0, sz * z1), V(sx * X, t ? h - b : b, sz * z1), V(sx * x1, t ? h - b : b, sz * Z)].map(a => a.applyMatrix4(M)), N = V(sx, t ? 1 : -1, sz).normalize().applyMatrix3(n4), I3 = P3.map(a => vert(pt, a, N, col(o.c ?? 0xffffff), o.g ?? 0, .3, .1)); (sx * sz * (t ? 1 : -1) > 0) ? tri(pt, I3[0], I3[2], I3[1], .3) : tri(pt, I3[0], I3[1], I3[2], .3); }
  }
  pop();
}
// any three.js geometry
export function geo(g, o = {}) {
  const mat = o.m || S.mat, p = part(o.two && mat !== 'mesh' && mat !== 'glow' && mat !== 'glass' ? mat + '2' : mat), c = col(o.c ?? 0xffffff), nm = new T.Matrix3().getNormalMatrix(M), a = g.attributes, id = [], k = o.uvs || [1, 1], l = alb(mat, c, o.l ?? (texLum[mat] ?? 1) * lum(c)), sides = 1; TWO = !!o.two;
  for (let z = 0; z < sides; z++) {
    const f = z ? -1 : 1;
    for (let i = 0; i < a.position.count; i++) {
      const q = V(0, 0, 0).fromBufferAttribute(a.position, i), n = V(0, 0, 0).fromBufferAttribute(a.normal, i), cc = o.cf ? col(o.cf(q, n, i)) : c; n.applyMatrix3(nm).normalize().multiplyScalar(f);
      const w = q.applyMatrix4(M); let u = a.uv ? a.uv.getX(i) : 0, v = a.uv ? a.uv.getY(i) : 0; if (o.dec) [u, v] = duv(o.dec)(u, v); else { u *= k[0]; v *= k[1]; }
      id[i] = vert(p, w, n, cc, o.g ?? 0, u, v);
    }
    const ix = g.index ? g.index.array : [...Array(a.position.count).keys()];
    for (let i = 0; i < ix.length; i += 3) z ? tri(p, id[ix[i]], id[ix[i + 2]], id[ix[i + 1]], l) : tri(p, id[ix[i]], id[ix[i + 1]], id[ix[i + 2]], l);
  } TWO = false;
}
export const cyl = (x, y, z, r, h, o = {}) => at(x, y + h / 2, z, 0, () => geo(new T.CylinderGeometry(o.r2 ?? r, r, h, o.n || 14, o.hs || 1, !!o.open, 0), o));
export const ball = (x, y, z, r, o = {}) => at(x, y, z, 0, () => geo(new T.SphereGeometry(r, o.n || 14, o.n2 || 10), o));
export const lathe = (x, y, z, pts, o = {}) => at(x, y, z, 0, () => geo(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), o.n || 18), o));
export const tube = (pts, r, o = {}) => geo(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p)), !!o.closed, 'catmullrom', o.ten ?? .5), o.n || pts.length * 5, r, o.k || 6, !!o.closed), o);
export const rod = (a, b, r, o = {}) => { const A = V(...a), B = V(...b), d = B.clone().sub(A), m = A.clone().add(B).multiplyScalar(.5), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), g = new T.CylinderGeometry(o.r2 ?? r, r, d.length(), o.n || 8); g.applyQuaternion(q); g.translate(m.x, m.y, m.z); geo(g, o); };
// a puffy cushion shape: e is how square it is (1 round, .3 boxy)
export function soft(x, y, z, w, h, d, e, o = {}) {
  const cap = (v, d) => Math.max(2, Math.min(v, Math.ceil(d / .0085) + 1)), s = Math.round((o.n || 28) / 4), g0 = new T.BoxGeometry(2, 2, 2, cap(s, w), cap(Math.round((o.n2 || 16) / 4), h), cap(Math.round(s * Math.min(2.2, Math.max(1, d / w))), d)); g0.deleteAttribute('uv'); g0.deleteAttribute('normal');
  const g = mergeVertices(g0, 1e-4), p = g.attributes.position, f = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e), uv = new Float32Array(p.count * 2), tn = v => Math.tan(v * Math.PI / 4), q = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) { q.set(tn(p.getX(i)), tn(p.getY(i)), tn(p.getZ(i))).normalize(); let X = f(q.x, e), Y = f(q.y, o.ey || .8), Z = f(q.z, e); if (o.wob) { const r = o.wob(X, Y, Z); X += r[0]; Y += r[1]; Z += r[2]; } p.setXYZ(i, X * w / 2, Y * h / 2, Z * d / 2); uv[i * 2] = X * w / 2 + w; uv[i * 2 + 1] = Z * d / 2 + d + Y * h * .5; }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.computeVertexNormals(); at(x, y, z, 0, () => geo(g, o));
}
// a sheet of points: fn(s, t) gives [x, y, z]
export function patch(nx, ny, fn, o = {}) {
  const g = new T.PlaneGeometry(1, 1, nx, ny), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const s = p.getX(i) + .5, t = p.getY(i) + .5, q = fn(s, t); p.setXYZ(i, ...q); if (o.uvf) uv.setXY(i, ...o.uvf(s, t)); }
  g.computeVertexNormals(); geo(g, o);
}
export const decal = (k, w, h, o = {}) => face(V(-w / 2, -h / 2, 0), V(w, 0, 0), V(0, h, 0), { m: 'decal', uv: duv(k), ...o });
export const photo = (k, w, h, o = {}) => face(V(-w / 2, -h / 2, 0), V(w, 0, 0), V(0, h, 0), { m: 'photo', uv: puv(k), ...o });

// box that gets narrower towards the top, for key caps and pots
export const taper = (x, y, z, w, h, d, t, o = {}) => { const g = new T.BoxGeometry(w, h, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setXYZ(i, p.getX(i) * t, p.getY(i), p.getZ(i) * t); g.computeVertexNormals(); at(x, y + h / 2, z, 0, () => geo(g, o)); };
// a strip with a drawn profile, [out, up] points, running along x and centred
export const mould = (len, pts, o = {}) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; face(V(-len / 2, a[1], a[0]), V(len, 0, 0), V(0, b[1] - a[1], b[0] - a[0]), { vx: 1, ...o, uv: (s, t) => [t * .05 + i * .07, s * len] }); for (const e of [-1, 1]) patch(1, 1, (s, t) => { const pr = a[0] + (b[0] - a[0]) * t; return [e * len / 2, a[1] + (b[1] - a[1]) * t, (e > 0 ? 1 - s : s) * pr]; }, o); } };
// carving: a flat panel pushed in and out by h(s, t) in metres
export const relief = (w, h, nx, ny, f, o = {}) => patch(nx, ny, (s, t) => [(s - .5) * w, (t - .5) * h, f(s, t)], { uvf: (s, t) => [s * w + .3, t * h + .2], ...o });
