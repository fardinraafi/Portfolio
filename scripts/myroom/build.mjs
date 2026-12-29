// Turns the model into what the page loads: projects/myroom-data.bin (gzipped geometry) and myroom-light.webp (baked light).
// node build.mjs [rays] [direct samples]   needs three, the compiled bake.c and python with opencv
import fs from 'fs'; import { execFileSync } from 'child_process'; import zlib from 'zlib';
import { parts, tris, samples, rects, hits, nodes, movs, surfs, blocks, uvScale } from './src/kit.mjs'; import { KEYS } from './src/model.mjs'; import { WIN, ROOM, LIGHTS, TZ, SCZ, RING, SHELF } from './src/atlas.js';
const WORK = process.env.WORK || '/tmp/myroom', OUT = process.env.OUT || new URL('../../projects/', import.meta.url).pathname, RAYS = process.argv[2] || '8', DIR = process.argv[3] || '4'; fs.mkdirSync(WORK, { recursive: true });
// pack the light rectangles
const AW = 1536; const sorted = [...rects].sort((a, b) => b.m - a.m); let x = 0, y = 0, rowH = 0;
for (const r of sorted) { if (r.n > AW) throw Error('rect too wide'); if (r.n > r.m) { } if (x + r.n > AW) { x = 0; y += rowH; rowH = 0; } r.x = x; r.y = y; x += r.n; rowH = Math.max(rowH, r.m); }
const AH = Math.ceil((y + rowH) / 4) * 4; const own = samples.length; const all = samples;
for (const r of rects) { r.base = all.length; const nx = r.nn.x * .002, ny = r.nn.y * .002, nz = r.nn.z * .002; for (let j = 0; j < r.m; j++) for (let i = 0; i < r.n; i++) { const s = .002 + .996 * i / (r.n - 1), t = .002 + .996 * j / (r.m - 1); all.push([r.o.x + r.u.x * s + r.v.x * t + nx, r.o.y + r.u.y * s + r.v.y * t + ny, r.o.z + r.u.z * s + r.v.z * t + nz, r.nn.x, r.nn.y, r.nn.z, r.scene]); } }
// light probes: how bright it is in the open air, seen from six sides, for things that get carried around
const PG = [11, 8, 13], P0 = [.14, .06, .14], P1 = [ROOM.W - .14, 2.8, ROOM.L - .14], pbase = all.length, DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
for (let z = 0; z < PG[2]; z++) for (let y = 0; y < PG[1]; y++) for (let x = 0; x < PG[0]; x++) for (const d of DIRS) all.push([...[x, y, z].map((v, i) => P0[i] + (P1[i] - P0[i]) * v / (PG[i] - 1)), ...d, 0]);
// where the light comes from. [group, type(0 rect,1 ball,2 sun), o, u, v, radius]
const q = (g, o, u, v) => [g, 0, ...o, ...u, ...v, 0], b = (g, c, r) => [g, 1, ...c, 0, 0, 0, 0, 0, 0, r], Ls = [];
Ls.push(q(0, [1.1, 2.335, .083], [1.2, 0, 0], [0, .05, 0]), q(0, [1.1, 2.388, .083], [1.2, 0, 0], [0, 0, -.03]), q(0, [1.1, 2.332, .053], [1.2, 0, 0], [0, 0, .03]));
Ls.push(b(1, [.125, 2.42, 2.62], .037)); for (const s of [-1, 1]) Ls.push(b(2, [ROOM.W - .1, 2.42, SCZ + s * .1], .05));
{ const a = RING.a, n = [Math.sin(a), 0, Math.cos(a)], r = [Math.cos(a), 0, -Math.sin(a)]; for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3, c = [RING.x + n[0] * .05 + r[0] * Math.cos(t) * RING.r, RING.y + Math.sin(t) * RING.r, RING.z + n[2] * .05 + r[2] * Math.cos(t) * RING.r]; Ls.push(q(3, [c[0] - r[0] * .03, c[1] - .03, c[2] - r[2] * .03], [r[0] * .06, 0, r[2] * .06], [0, .06, 0])); } }
Ls.push(b(4, [3.6, 1.015, 1.24 + TZ], .038)); Ls.push(q(5, [3.53, .717 + .288, 1.1 + TZ], [0, 0, -.34], [.04, 0, 0])); Ls.push(b(5, [3.44, .9, .85 + TZ], .02), b(5, [3.44, .9, 1.02 + TZ], .02));
for (const z of [2.68, 4.12]) Ls.push(q(5, [1.45, .337, z + .0035], [0, 0, -.007], [1.88, 0, 0])); // the strips under the bed
Ls.push(q(6, [1.9, .93, .19], [.6, 0, 0], [0, .338, 0])); Ls.push(q(7, [1.085, 1.44, .062], [.95, 0, 0], [0, .535, 0]));
Ls.push(q(8, [WIN.x1, WIN.y0, ROOM.L + .16], [WIN.x0 - WIN.x1, 0, 0], [0, WIN.y1 - WIN.y0, 0])); { const s = SHELF.s, lx = .125, lz = .02, X = SHELF.x - lz * s, Z = SHELF.z + lx * s, l = q(9, [X - .03, (1.6 + .2175) * s, Z - .03], [.06, 0, 0], [0, 0, .06]); Ls.push(l); }
{ const c = Math.cos(.28), s = Math.sin(.28), px = 1.68 - .118 * s, pz = .35 - .118 * c; Ls.push(q(10, [px - .165 * c + .02 * s, .81, pz + .165 * s + .02 * c], [.33 * c, 0, -.33 * s], [0, .2, 0])); }
Ls.push([11, 2, .18, .62, .76, 0, 0, 0, 0, 0, 0, 0]);
const f32 = a => Buffer.from(new Float32Array(a).buffer), head = Buffer.from(new Int32Array([tris.length, all.length, Ls.length]).buffer);
const flat = (a, n) => { const o = new Float32Array(a.length * n); a.forEach((r, i) => o.set(r, i * n)); return Buffer.from(o.buffer); };
fs.writeFileSync(WORK + '/in.bin', Buffer.concat([head, flat(tris, 13), flat(all, 7), flat(Ls, 12)]));
if (all.some(s => s.some(v => !Number.isFinite(v)))) { const c = {}; for (const p of parts.values()) p.v.forEach(v => { if (![...v.p, ...v.n].every(Number.isFinite)) c[p.node + '/' + p.tag + '/' + p.mat] = (c[p.node + '/' + p.tag + '/' + p.mat] || 0) + 1; }); console.log('broken points', c); }
console.log('triangles', tris.length, 'samples', all.length, 'atlas', AW, AH, 'vertices', [...parts.values()].reduce((s, p) => s + p.v.length, 0));
execFileSync(process.env.BAKE || './bake', [WORK + '/in.bin', WORK + '/out.bin', process.env.THREADS || '2', RAYS, DIR], { stdio: 'inherit' });
const raw = fs.readFileSync(WORK + '/out.bin'), R = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), G = 12, ST = 29;
// scale of each light: the bright end becomes 1
const scale = []; for (let g = 0; g < G; g++) { const v = []; for (let i = own; i < pbase; i += 7) v.push(R[i * ST + g] + R[i * ST + 13 + g]); v.sort((a, b) => a - b); scale.push(Math.max(1e-6, v[Math.floor(v.length * .997)])); }
// light atlas as floats, python cleans and saves it
const A = new Float32Array(AW * AH * ST).fill(0); for (let i = 0; i < AW * AH; i++) A[i * ST + G] = 2;
for (const r of rects) for (let j = 0; j < r.m; j++) for (let i = 0; i < r.n; i++) { const s = (r.base + j * r.n + i) * ST, d = ((r.y + j) * AW + r.x + i) * ST; for (let g = 0; g < G; g++) { A[d + g] = R[s + g] / scale[g]; A[d + 13 + g] = R[s + 13 + g] / scale[g]; } A[d + G] = R[s + G]; for (let k = 0; k < 4; k++) A[d + 25 + k] = R[s + 25 + k]; }
fs.writeFileSync(WORK + '/atlas.f32', Buffer.from(A.buffer)); fs.writeFileSync(WORK + '/rects.json', JSON.stringify({ w: AW, h: AH, r: rects.map(r => [r.x, r.y, r.n, r.m]) }));
execFileSync('python3', [new URL('light.py', import.meta.url).pathname, WORK, OUT + 'myroom-light'], { stdio: 'inherit' });
// bounced light is soft, so neighbouring points that face the same way may share it
function smooth(p, bad, f, n, G = 12) {
  const nb = Array.from({ length: n }, () => []), key = new Map(); for (let t = 0; t < p.i.length; t += 3) for (let a = 0; a < 3; a++) for (let k = 1; k < 3; k++) nb[p.i[t + a]].push(p.i[t + (a + k) % 3]);
  p.v.forEach((v, i) => { const k = v.p.map(q => Math.round(q * 2000)).join(); (key.get(k) || key.set(k, []).get(k)).push(i); }); for (const g of key.values()) if (g.length > 1 && g.length < 9) for (const a of g) for (const c of g) if (a !== c) nb[a].push(c);
  for (let it = 0; it < 7; it++) { const o = f.slice(); for (let i = 0; i < n; i++) { if (p.v[i].smp < 0 || bad[i]) continue; const a = p.v[i].n; let w = 1.2; const s = new Float32Array(G); for (let g = 0; g < G; g++) s[g] = o[i * G + g] * 1.2; for (const j of nb[i]) { const v = p.v[j]; if (v.smp < 0 || bad[j]) continue; const d = v.n[0] * a[0] + v.n[1] * a[1] + v.n[2] * a[2]; if (d < .5) continue; w += d; for (let g = 0; g < G; g++) s[g] += o[j * G + g] * d; } for (let g = 0; g < G; g++) f[i * G + g] = s[g] / w; } }
}
// geometry
const meta = { parts: [], hits, nodes, movs, surfs, blocks, keys: KEYS, probe: { n: PG, a: P0, b: P1 } }, bufs = []; let off = 0;
{ const N = PG[0] * PG[1] * PG[2], F = new Float32Array(N * 72), ok = new Uint8Array(N); for (let i = 0; i < N; i++) { let bad = 0; for (let d = 0; d < 6; d++) { const s = (pbase + i * 6 + d) * ST; bad += R[s + G]; for (let g = 0; g < G; g++) F[i * 72 + d * 12 + g] = (R[s + g] + R[s + 13 + g]) / scale[g]; } ok[i] = bad < 3 ? 1 : 0; }
  for (let it = 0; it < 4; it++) { const o2 = ok.slice(); for (let i = 0; i < N; i++) if (!ok[i]) { const x = i % PG[0], y = (i / PG[0] | 0) % PG[1], z = i / PG[0] / PG[1] | 0, a = []; for (const [dx, dy, dz] of DIRS) { const X = x + dx, Y = y + dy, Z = z + dz; if (X < 0 || Y < 0 || Z < 0 || X >= PG[0] || Y >= PG[1] || Z >= PG[2]) continue; const j = (Z * PG[1] + Y) * PG[0] + X; if (ok[j]) a.push(j); } if (a.length) { for (let k = 0; k < 72; k++) F[i * 72 + k] = a.reduce((q, j) => q + F[j * 72 + k], 0) / a.length; o2[i] = 1; } } ok.set(o2); }
  const B = Buffer.from(Uint8Array.from(F, v => Math.round(Math.sqrt(Math.min(1, v)) * 255))), pad = Buffer.alloc((4 - B.length % 4) % 4); bufs.push(B, pad); off = B.length + pad.length; }
for (const p of parts.values()) {
  const n = p.v.length, SZ = 40, B = Buffer.alloc(n * SZ), us = uvScale(p.mat), W = 16 / 65535;
  // buried vertices borrow light from their neighbours
  const bad = new Uint8Array(n), li = new Float32Array(n * G), ind = new Float32Array(n * G), tin = new Float32Array(n * 3).fill(1); p.v.forEach((v, i) => { if (v.smp >= 0) { bad[i] = R[v.smp * ST + G]; for (let g = 0; g < G; g++) { li[i * G + g] = R[v.smp * ST + g] / scale[g]; ind[i * G + g] = R[v.smp * ST + 13 + g] / scale[g]; } if (!bad[i]) for (let k = 0; k < 3; k++) tin[i * 3 + k] = R[v.smp * ST + 25 + k]; } });
  smooth(p, bad, tin, n, 3);
  smooth(p, bad, ind, n); for (let i = 0; i < n * G; i++) li[i] += ind[i];
  for (let it = 0; it < 6; it++) { const s = new Map(); for (let t = 0; t < p.i.length; t += 3) for (let a = 0; a < 3; a++) { const i = p.i[t + a]; if (bad[i]) for (let k = 1; k < 3; k++) { const j = p.i[t + (a + k) % 3]; if (!bad[j]) (s.get(i) || s.set(i, []).get(i)).push(j); } } if (!s.size) break; for (const [i, js] of s) { for (let g = 0; g < G; g++) li[i * G + g] = js.reduce((q, j) => q + li[j * G + g], 0) / js.length; bad[i] = 0; } }
  p.v.forEach((v, i) => { const o = i * SZ, u16 = (a, z) => B.writeUInt16LE(Math.max(0, Math.min(65535, Math.round(a))), o + z);
    for (let k = 0; k < 3; k++) u16((v.p[k] + 4) / 12 * 65535, k * 2); u16(0, 6); for (let k = 0; k < 3; k++) B.writeInt8(Math.max(-127, Math.min(127, Math.round(v.n[k] * 127))), o + 8 + k); B.writeInt8(v.rect ? 127 : 0, o + 11);
    B[o + 12] = v.c[0]; B[o + 13] = v.c[1]; B[o + 14] = v.c[2]; B[o + 15] = Math.round(Math.min(1, v.g) * 255); u16(v.u / us * 65535, 16); u16(v.v / us * 65535, 18);
    if (v.rect) { u16((v.rect.x + .5 + v.s * (v.rect.n - 1)) / AW * 65535, 20); u16((v.rect.y + .5 + v.t * (v.rect.m - 1)) / AH * 65535, 22); }
    for (let g = 0; g < G; g++) B[o + 24 + g] = v.smp === -3 ? 78 : v.smp >= 0 ? Math.round(Math.sqrt(Math.min(1, li[i * G + g])) * 255) : 0; for (let k = 0; k < 3; k++) B[o + 36 + k] = v.smp >= 0 ? Math.round(Math.max(0, Math.min(255, tin[i * 3 + k] * 127.5))) : 128; });
  const w = n > 65535 ? 4 : 2, NI = p.i.length, I = Buffer.alloc(NI * w); { let l = 0; for (let i = 0; i < NI; i++) { const d = p.i[i] - l; l = p.i[i]; const z = (d << 1) ^ (d >> 31); for (let b = 0; b < w; b++) I[b * NI + i] = (z >>> (8 * b)) & 255; } }
  const PL = Buffer.alloc(n * SZ); { let o = 0; const u16 = c => { let l = 0; for (let i = 0; i < n; i++) { const v = B.readUInt16LE(i * SZ + c), d = (v - l) & 65535; l = v; PL[o + i] = d & 255; PL[o + n + i] = d >> 8; } o += 2 * n; }, u8 = c => { let l = 0; for (let i = 0; i < n; i++) { const v = B[i * SZ + c]; PL[o + i] = (v - l) & 255; l = v; } o += n; }; for (const c of [0, 2, 4, 6, 16, 18, 20, 22]) u16(c); for (const c of [8, 9, 10, 11, 12, 13, 14, 15]) u8(c); for (let c = 24; c < 40; c++) u8(c); }
  meta.parts.push({ node: p.node, tag: p.tag, mat: p.mat, n, i: NI, w, v0: off, i0: off + B.length }); bufs.push(PL, I); off += B.length + I.length;
}
const js = Buffer.from(JSON.stringify(meta, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(4) : v)), pad = Buffer.alloc((4 - js.length % 4) % 4, 32), h = Buffer.alloc(4); h.writeUInt32LE(js.length + pad.length);
const gz = zlib.gzipSync(Buffer.concat([h, js, pad, ...bufs]), { level: 9 }); fs.writeFileSync(OUT + 'myroom-data.bin', gz); console.log('data', (gz.length / 1024 | 0) + ' KB', 'parts', meta.parts.length, 'scales', scale.map(s => +s.toFixed(4)).join(' '));
