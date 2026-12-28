// Unpacks the model: every number was stored as the difference from the one before it, so it downloads small.
import * as T from 'three';
export function unpack(u8) {
  const jl = new DataView(u8.buffer, u8.byteOffset).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(u8.subarray(4, 4 + jl))), B = 4 + jl, PN = meta.probe.n, np = PN[0] * PN[1] * PN[2] * 72; meta.probe.d = Float32Array.from(u8.subarray(B, B + np), v => (v / 255) ** 2);
  for (const p of meta.parts) { const n = p.n; let o = B + p.v0; const S16 = k => { const a = new Uint16Array(n * k); for (let c = 0; c < k; c++) { let l = 0; for (let i = 0; i < n; i++) { l = (l + u8[o + i] + (u8[o + n + i] << 8)) & 65535; a[i * k + c] = l; } o += 2 * n; } return a; }, S8 = (k, C = Uint8Array) => { const a = new Uint8Array(n * k); for (let c = 0; c < k; c++) { let l = 0; for (let i = 0; i < n; i++) { l = (l + u8[o + i]) & 255; a[i * k + c] = l; } o += n; } return C === Uint8Array ? a : new C(a.buffer); };
    const g = new T.BufferGeometry(), A = (k, a, s) => g.setAttribute(k, new T.BufferAttribute(a, s, true)); A('aP', S16(4), 4); A('aU', S16(2), 2); A('aR', S16(2), 2); A('aN', S8(4, Int8Array), 4); A('aC', S8(4), 4); A('aA', S8(4), 4); A('aB', S8(4), 4); A('aD', S8(4), 4); A('aE', S8(4), 4);
    const N = p.i, w = p.w, q = B + p.i0, I = w === 4 ? new Uint32Array(N) : new Uint16Array(N); let l = 0; for (let i = 0; i < N; i++) { let z = 0; for (let b = 0; b < w; b++) z |= u8[q + b * N + i] << (8 * b); z >>>= 0; l += (z >>> 1) ^ -(z & 1); I[i] = l; } g.setIndex(new T.BufferAttribute(I, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e4); p.g = g; }
  return meta;
}
