// Turns the model into what the page loads: projects/myroom-data.bin (gzipped geometry) and myroom-light.webp (baked light).
// node build.mjs [rays] [direct samples]   needs three, the compiled bake.c and python with opencv
import fs from 'fs'; import { execFileSync } from 'child_process'; import zlib from 'zlib';
import { parts, tris, samples, rects, hits, nodes, uvScale } from './src/kit.mjs'; import './src/model.mjs'; import { WIN, ROOM, LIGHTS } from './src/atlas.js';
const WORK = process.env.WORK || '/tmp/myroom', OUT = new URL('../../projects/', import.meta.url).pathname, RAYS = process.argv[2] || '8', DIR = process.argv[3] || '4'; fs.mkdirSync(WORK, { recursive: true });
// pack the light rectangles
const AW = 1024; const sorted = [...rects].sort((a, b) => b.m - a.m); let x = 0, y = 0, rowH = 0;
for (const r of sorted) { if (r.n > AW) throw Error('rect too wide'); if (r.n > r.m) { } if (x + r.n > AW) { x = 0; y += rowH; rowH = 0; } r.x = x; r.y = y; x += r.n; rowH = Math.max(rowH, r.m); }
const AH = Math.ceil((y + rowH) / 4) * 4; const own = samples.length; const all = samples;
for (const r of rects) { r.base = all.length; const nx = r.nn.x * .002, ny = r.nn.y * .002, nz = r.nn.z * .002; for (let j = 0; j < r.m; j++) for (let i = 0; i < r.n; i++) { const s = .002 + .996 * i / (r.n - 1), t = .002 + .996 * j / (r.m - 1); all.push([r.o.x + r.u.x * s + r.v.x * t + nx, r.o.y + r.u.y * s + r.v.y * t + ny, r.o.z + r.u.z * s + r.v.z * t + nz, r.nn.x, r.nn.y, r.nn.z, r.scene]); } }
// where the light comes from. [group, type(0 rect,1 ball,2 sun), o, u, v, radius]
const q = (g, o, u, v) => [g, 0, ...o, ...u, ...v, 0], b = (g, c, r) => [g, 1, ...c, 0, 0, 0, 0, 0, 0, r], Ls = [];
Ls.push(q(0, [1.1, 2.335, .083], [1.2, 0, 0], [0, .05, 0]), q(0, [1.1, 2.388, .083], [1.2, 0, 0], [0, 0, -.03]), q(0, [1.1, 2.332, .053], [1.2, 0, 0], [0, 0, .03]));
Ls.push(b(1, [.125, 2.42, 2.62], .037)); for (const s of [-1, 1]) Ls.push(b(2, [ROOM.W - .1, 2.42, 2.1 + s * .1], .05));
{ const a = Math.PI / 2 - .25, n = [Math.sin(a), 0, Math.cos(a)], r = [Math.cos(a), 0, -Math.sin(a)]; for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3, c = [.42 + n[0] * .05 + r[0] * Math.cos(t) * .155, 1.47 + Math.sin(t) * .155, 1.55 + n[2] * .05 + r[2] * Math.cos(t) * .155]; Ls.push(q(3, [c[0] - r[0] * .03, c[1] - .03, c[2] - r[2] * .03], [r[0] * .06, 0, r[2] * .06], [0, .06, 0])); } }
Ls.push(b(4, [3.6, 1.015, 1.24], .038)); Ls.push(q(5, [3.53, .717 + .288, 1.1], [0, 0, -.34], [.04, 0, 0])); Ls.push(b(5, [3.44, .9, .85], .02), b(5, [3.44, .9, 1.02], .02));
Ls.push(q(6, [1.9, .93, .19], [.6, 0, 0], [0, .338, 0])); Ls.push(q(7, [1.085, 1.44, .062], [.95, 0, 0], [0, .535, 0]));
Ls.push(q(8, [WIN.x1, WIN.y0, ROOM.L + .16], [WIN.x0 - WIN.x1, 0, 0], [0, WIN.y1 - WIN.y0, 0])); Ls.push(q(9, [3.33, 1.817, .24], [.06, 0, 0], [0, 0, .06].map(v => -v)).map((v, i) => i === 10 ? .06 : v)); { const l = Ls[Ls.length - 1]; if (l[5] * l[10] < 0) l[10] *= -1; }
{ const c = Math.cos(.28), s = Math.sin(.28), px = 1.68 - .118 * s, pz = .35 - .118 * c; Ls.push(q(10, [px - .165 * c + .02 * s, .81, pz + .165 * s + .02 * c], [.33 * c, 0, -.33 * s], [0, .2, 0])); }
Ls.push([11, 2, .18, .62, .76, 0, 0, 0, 0, 0, 0, 0]);
const f32 = a => Buffer.from(new Float32Array(a).buffer), head = Buffer.from(new Int32Array([tris.length, all.length, Ls.length]).buffer);
const flat = (a, n) => { const o = new Float32Array(a.length * n); a.forEach((r, i) => o.set(r, i * n)); return Buffer.from(o.buffer); };
fs.writeFileSync(WORK + '/in.bin', Buffer.concat([head, flat(tris.map(t => t.map(Number)), 11), flat(all, 7), flat(Ls, 12)]));
if (all.some(s => s.some(v => !Number.isFinite(v)))) { const c = {}; for (const p of parts.values()) p.v.forEach(v => { if (![...v.p, ...v.n].every(Number.isFinite)) c[p.node + '/' + p.tag + '/' + p.mat] = (c[p.node + '/' + p.tag + '/' + p.mat] || 0) + 1; }); console.log('broken points', c); }
console.log('triangles', tris.length, 'samples', all.length, 'atlas', AW, AH, 'vertices', [...parts.values()].reduce((s, p) => s + p.v.length, 0));
execFileSync(process.env.BAKE || './bake', [WORK + '/in.bin', WORK + '/out.bin', process.env.THREADS || '2', RAYS, DIR], { stdio: 'inherit' });
const raw = fs.readFileSync(WORK + '/out.bin'), R = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), G = 12, ST = 25;
// scale of each light: the bright end becomes 1
const scale = []; for (let g = 0; g < G; g++) { const v = []; for (let i = own; i < all.length; i += 7) v.push(R[i * ST + g] + R[i * ST + 13 + g]); v.sort((a, b) => a - b); scale.push(Math.max(1e-6, v[Math.floor(v.length * .997)])); }
// light atlas as floats, python cleans and saves it
const A = new Float32Array(AW * AH * ST).fill(0); for (let i = 0; i < AW * AH; i++) A[i * ST + G] = 2;
for (const r of rects) for (let j = 0; j < r.m; j++) for (let i = 0; i < r.n; i++) { const s = (r.base + j * r.n + i) * ST, d = ((r.y + j) * AW + r.x + i) * ST; for (let g = 0; g < G; g++) { A[d + g] = R[s + g] / scale[g]; A[d + 13 + g] = R[s + 13 + g] / scale[g]; } A[d + G] = R[s + G]; }
fs.writeFileSync(WORK + '/atlas.f32', Buffer.from(A.buffer)); fs.writeFileSync(WORK + '/rects.json', JSON.stringify({ w: AW, h: AH, r: rects.map(r => [r.x, r.y, r.n, r.m]) }));
execFileSync('python3', [new URL('light.py', import.meta.url).pathname, WORK, OUT + 'myroom-light'], { stdio: 'inherit' });
// bounced light is soft, so neighbouring points that face the same way may share it
function smooth(p, bad, f, n) {
  const nb = Array.from({ length: n }, () => []), key = new Map(); for (let t = 0; t < p.i.length; t += 3) for (let a = 0; a < 3; a++) for (let k = 1; k < 3; k++) nb[p.i[t + a]].push(p.i[t + (a + k) % 3]);
  p.v.forEach((v, i) => { const k = v.p.map(q => Math.round(q * 2000)).join(); (key.get(k) || key.set(k, []).get(k)).push(i); }); for (const g of key.values()) if (g.length > 1 && g.length < 9) for (const a of g) for (const c of g) if (a !== c) nb[a].push(c);
  for (let it = 0; it < 7; it++) { const o = f.slice(); for (let i = 0; i < n; i++) { if (p.v[i].smp < 0 || bad[i]) continue; const a = p.v[i].n; let w = 1.2; const s = new Float32Array(G); for (let g = 0; g < G; g++) s[g] = o[i * G + g] * 1.2; for (const j of nb[i]) { const v = p.v[j]; if (v.smp < 0 || bad[j]) continue; const d = v.n[0] * a[0] + v.n[1] * a[1] + v.n[2] * a[2]; if (d < .5) continue; w += d; for (let g = 0; g < G; g++) s[g] += o[j * G + g] * d; } for (let g = 0; g < G; g++) f[i * G + g] = s[g] / w; } }
}
// geometry
const meta = { parts: [], hits, nodes, atlas: [AW, AH] }, bufs = []; let off = 0;
for (const p of parts.values()) {
  const n = p.v.length, B = Buffer.alloc(n * 36), us = uvScale(p.mat), W = 16 / 65535;
  // buried vertices borrow light from their neighbours
  const bad = new Uint8Array(n), li = new Float32Array(n * G), ind = new Float32Array(n * G); p.v.forEach((v, i) => { if (v.smp >= 0) { bad[i] = R[v.smp * ST + G]; for (let g = 0; g < G; g++) { li[i * G + g] = R[v.smp * ST + g] / scale[g]; ind[i * G + g] = R[v.smp * ST + 13 + g] / scale[g]; } } });
  smooth(p, bad, ind, n); for (let i = 0; i < n * G; i++) li[i] += ind[i];
  for (let it = 0; it < 6; it++) { const s = new Map(); for (let t = 0; t < p.i.length; t += 3) for (let a = 0; a < 3; a++) { const i = p.i[t + a]; if (bad[i]) for (let k = 1; k < 3; k++) { const j = p.i[t + (a + k) % 3]; if (!bad[j]) (s.get(i) || s.set(i, []).get(i)).push(j); } } if (!s.size) break; for (const [i, js] of s) { for (let g = 0; g < G; g++) li[i * G + g] = js.reduce((q, j) => q + li[j * G + g], 0) / js.length; bad[i] = 0; } }
  p.v.forEach((v, i) => { const o = i * 36, u16 = (a, z) => B.writeUInt16LE(Math.max(0, Math.min(65535, Math.round(a))), o + z);
    for (let k = 0; k < 3; k++) u16((v.p[k] + 4) / 12 * 65535, k * 2); u16(0, 6); for (let k = 0; k < 3; k++) B.writeInt8(Math.max(-127, Math.min(127, Math.round(v.n[k] * 127))), o + 8 + k); B.writeInt8(v.rect ? 127 : 0, o + 11);
    B[o + 12] = v.c[0]; B[o + 13] = v.c[1]; B[o + 14] = v.c[2]; B[o + 15] = Math.round(Math.min(1, v.g) * 255); u16(v.u / us * 65535, 16); u16(v.v / us * 65535, 18);
    if (v.rect) { u16((v.rect.x + .5 + v.s * (v.rect.n - 1)) / AW * 65535, 20); u16((v.rect.y + .5 + v.t * (v.rect.m - 1)) / AH * 65535, 22); }
    for (let g = 0; g < G; g++) B[o + 24 + g] = v.smp === -3 ? 78 : v.smp >= 0 ? Math.round(Math.sqrt(Math.min(1, li[i * G + g])) * 255) : 0; });
  const I = n > 65535 ? Buffer.from(new Uint32Array(p.i).buffer) : Buffer.from(new Uint16Array(p.i.length % 2 ? [...p.i, 0] : p.i).buffer);
  const PL = Buffer.alloc(n * 36); { let o = 0; for (const [a, l] of [[0, 8], [8, 4], [12, 4], [16, 4], [20, 4], [24, 4], [28, 4], [32, 4]]) { for (let i = 0; i < n; i++) B.copy(PL, o + i * l, i * 36 + a, i * 36 + a + l); o += n * l; } } // one list per kind, packs smaller
  meta.parts.push({ node: p.node, tag: p.tag, mat: p.mat, n, i: p.i.length, w: n > 65535 ? 4 : 2, v0: off, i0: off + B.length }); bufs.push(PL, I); off += B.length + I.length;
}
const js = Buffer.from(JSON.stringify(meta, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(4) : v)), pad = Buffer.alloc((4 - js.length % 4) % 4, 32), h = Buffer.alloc(4); h.writeUInt32LE(js.length + pad.length);
const gz = zlib.gzipSync(Buffer.concat([h, js, pad, ...bufs]), { level: 9 }); fs.writeFileSync(OUT + 'myroom-data.bin', gz); console.log('data', (gz.length / 1024 | 0) + ' KB', 'parts', meta.parts.length, 'scales', scale.map(s => +s.toFixed(4)).join(' '));
