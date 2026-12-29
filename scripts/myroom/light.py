"""Cleans the baked light (noise, buried texels) and saves four pictures with three lights each.
Bounced light far from any corner is smooth, so it is blurred wide there and barely at all where two surfaces meet."""
import numpy as np, json, sys, cv2, os
W, OUT = sys.argv[1], sys.argv[2]; j = json.load(open(W + '/rects.json')); w, h = j['w'], j['h']; TX = float(os.environ.get('DENS', '.0115'))
A = np.fromfile(W + '/atlas.f32', np.float32).reshape(h, w, 29); O = np.zeros((h, w, 12), np.uint8); C = np.full((h, w, 3), 128, np.uint8)
SG = [0, 1.2, 2.4, 4.8, 9.6, 17]; BR = cv2.BORDER_REPLICATE; rng = np.random.default_rng(3)
g_ = lambda q, s: cv2.GaussianBlur(np.ascontiguousarray(q, np.float32), (0, 0), s, borderType=BR)
def level(q, L): # q blurred by a different amount at every point
    st = [q] + [g_(q, s) for s in SG[1:]]; o = np.zeros_like(q)
    for i, b in enumerate(st): o += b * np.clip(1 - np.abs(L - i), 0, 1)
    return o
for x, y, n, m in j['r']:
    a = A[y:y+m, x:x+n, :12].copy(); d = A[y:y+m, x:x+n, 13:25].copy(); tn = A[y:y+m, x:x+n, 25:28].copy(); ds = A[y:y+m, x:x+n, 28].copy(); bad = (A[y:y+m, x:x+n, 12] > .5).astype(np.uint8)
    if bad.any() and not bad.all():
        for _ in range(60):
            if not bad.any(): break
            g = 1 - bad.astype(np.float32); s = cv2.blur(g, (3, 3), borderType=BR).reshape(m, n); f = (s > 1e-4) & (bad > 0)
            for q in (a, d, tn, ds[:, :, None]):
                for c in range(q.shape[2]): b = cv2.blur(q[:, :, c] * g, (3, 3), borderType=BR).reshape(m, n); q[:, :, c][f] = (b / np.maximum(s, 1e-4))[f]
            bad[f] = 0
    if n > 6 and m > 6:
        L = np.interp(np.log(np.clip(cv2.medianBlur(np.ascontiguousarray(ds), 5) * .13 / TX, .6, 17)), np.log([.6] + SG[1:]), range(6)).astype(np.float32); L = np.maximum(g_(L, 2.5), 1)
        for c in range(12): # bounced light is noisy but smooth, direct light is clean but sharp
            t = np.ascontiguousarray(d[:, :, c], np.float32); d[:, :, c] = level(cv2.medianBlur(t, 3), L)
            if c != 11: a[:, :, c] = g_(a[:, :, c], .8)
        for c in range(3): tn[:, :, c] = level(cv2.medianBlur(np.ascontiguousarray(tn[:, :, c], np.float32), 5), np.minimum(L + 1, 5))
    a = np.sqrt(np.clip(a + d, 0, 1)) * 255
    O[y:y+m, x:x+n] = np.clip(np.round(a), 0, 255); C[y:y+m, x:x+n] = np.clip(np.round(tn * 127.5), 0, 255)
np.save(W + '/light.npy', O)
# three lights per picture, one above the other in grey: colour compression would let one lamp bleed into another. The page folds them back together
for i in range(4): cv2.imwrite(f'{OUT}{i}.webp', np.vstack([O[:, :, i*3+c] for c in range(3)]), [cv2.IMWRITE_WEBP_QUALITY, 96])
cv2.imwrite(f'{OUT}-tint.webp', C[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 90])
