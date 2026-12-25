// Painted boards. signMesh: many fixed boards in one mesh. LiveBoard: one canvas shown in several places, redrawn while you watch.
import * as THREE from 'three';
import { inkMat } from './ink.js';
import { Geo } from './geo.js';
const FD = '"Hind Siliguri",sans-serif';
const face = (g, s) => { const nx = Math.sin(s.r), nz = Math.cos(s.r), tx = nz, tz = -nx, w = s.w / 2, h = s.h / 2, W = [0, 0, 1, s.dim ? 0 : 5]; g.quad([s.x - tx * w, s.y - h, s.z - tz * w], [s.x + tx * w, s.y - h, s.z + tz * w], [s.x + tx * w, s.y + h, s.z + tz * w], [s.x - tx * w, s.y + h, s.z - tz * w], '#ffffff', { w: [W, W, W, W] }); };
const mesh = (g, uv, cv) => { const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; const m = inkMat({ defs: { WIN: 1, ROOM: 1 } }); m.map = t; const q = g.build(); q.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2)); const o = new THREE.Mesh(q, m); o.frustumCulled = false; return o; };
export function fit(g, t, x, y, w, size, weight = 700) { g.font = `${weight} ${size}px ${FD}`; const m = g.measureText(t).width; if (m > w) g.font = `${weight} ${size * w / m}px ${FD}`; g.fillText(t, x, y); }
export function signMesh(list, W = 1024, H = 1024, rh = 90) { // each: x y z w h r t [e] bg fg [both]
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; const G = new Geo(), uv = [], seen = {}; let X = 0, Y = 0;
  for (const s of list) { const w = Math.min(W - 4, Math.round(rh * s.w / s.h)), k = [s.t, s.e, s.bg, w].join(); let q = seen[k]; if (!q) { if (X + w > W - 2) { X = 0; Y += rh + 2; } if (Y + rh > H) { console.warn('sign sheet full', s.t); continue; } g.save(); g.beginPath(); g.rect(X, Y, w, rh); g.clip(); g.fillStyle = s.bg; g.fillRect(X, Y, w, rh); g.fillStyle = s.fg; if (s.draw) s.draw(g, X, Y, w, rh); else { fit(g, s.t, X + w / 2, Y + rh * (s.e ? .38 : .54), w - rh * .3, rh * (s.e ? .5 : .62)); if (s.e) fit(g, s.e, X + w / 2, Y + rh * .78, w - rh * .3, rh * .24, 600); } g.restore(); q = seen[k] = [X / W, 1 - (Y + rh) / H, (X + w) / W, 1 - Y / H]; X += w + 2; }
    for (const r of s.both ? [s.r, s.r + Math.PI] : [s.r]) { const n = s.both ? .06 : .0; face(G, { ...s, r, x: s.x + Math.sin(r) * n, z: s.z + Math.cos(r) * n }); uv.push(q[0], q[1], q[2], q[1], q[2], q[3], q[0], q[3]); } }
  return mesh(G, uv, c); }
export class LiveBoard { constructor(W, H, places) { const c = this.c = document.createElement('canvas'); c.width = W; c.height = H; this.g = c.getContext('2d'); this.g.textBaseline = 'middle'; const G = new Geo(), uv = []; for (const p of places) { face(G, p); uv.push(0, 0, 1, 0, 1, 1, 0, 1); } this.mesh = mesh(G, uv, c); this.k = ''; }
  set(key, draw) { if (key === this.k) return; this.k = key; this.g.save(); draw(this.g, this.c.width, this.c.height); this.g.restore(); this.mesh.material.map.needsUpdate = true; } }
