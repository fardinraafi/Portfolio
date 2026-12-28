export * from '../kit.mjs'; import { T, S, using, tube, rod, geo, at, ball, cyl, lathe, soft, box, patch } from '../kit.mjs'; import { ROOM, WIN } from '../atlas.js';
export const { W, L, H } = ROOM, V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI; export { WIN };
let seed = 7; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd(), reseed = n => { seed = n; };
export const tag = (t, fn) => using({ tag: t }, fn);
export const WALL = 0xf0e5cb, CHROME = 0xb9bec6, BLACK = 0x1a1b20, BRASS = 0xb98a3a, GOLD = 0xd9a93c, WHITE = 0xf1f0ec;
export const cable = (pts, r = .003, c = BLACK, n) => tube(pts, r, { c, g: .2, n: n || pts.length * 7, k: 5 });
export const screw = (x, y, z, r = .003) => { const g = new T.CylinderGeometry(r, r, .0015, 8); g.rotateX(PI / 2); at(x, y, z, 0, () => geo(g, { c: 0x8f949c, g: .8 })); };
// a sewn cushion with piping round the edge
export function cushion(w, h, d, e, o, pipe) { soft(0, h / 2, 0, w, h, d, e, { n: 44, n2: 20, ...o }); if (pipe) { const p = []; for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2, c = Math.cos(a), s = Math.sin(a); p.push([Math.sign(c) * Math.pow(Math.abs(c), e) * w / 2, h / 2, Math.sign(s) * Math.pow(Math.abs(s), e) * d / 2]); } tube(p, pipe, { closed: 1, ...o, n: 70, k: 5 }); } }
// cloth on a hanger or hook, w wide at the hem
export function garment(w, h, d, c, k, o = {}) { const g = new T.CylinderGeometry(1, 1, 1, 44, 14, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), t = p.getY(i) + .5, wd = w / 2 * (1 - .74 * Math.pow(t, 3.5)), f = 1 + .11 * Math.sin(a * 5 + k + t * 2) * (1.2 - t) + .06 * Math.sin(a * 11 + k * 3 + t * 5), hem = t < .01 ? .018 * Math.sin(a * 3 + k) : 0; p.setXYZ(i, Math.cos(a) * wd * f + .015 * Math.sin(t * 5 + k), t * h + hem, .5 * d + Math.sin(a) * d / 2 * f * (1 - .45 * t)); } g.computeVertexNormals(); geo(g, { m: 'cloth', c, two: 1, ...o }); }
