"""Cleans the baked light (noise, buried texels) and saves four pictures with three lights each."""
import numpy as np, json, sys, cv2
W, OUT = sys.argv[1], sys.argv[2]; j = json.load(open(W + '/rects.json')); w, h = j['w'], j['h']
A = np.fromfile(W + '/atlas.f32', np.float32).reshape(h, w, 25); O = np.zeros((h, w, 12), np.uint8)
for x, y, n, m in j['r']:
    a = A[y:y+m, x:x+n, :12].copy(); d = A[y:y+m, x:x+n, 13:].copy(); bad = (A[y:y+m, x:x+n, 12] > .5).astype(np.uint8)
    if bad.any() and not bad.all():
        for _ in range(60):
            if not bad.any(): break
            g = 1 - bad.astype(np.float32); s = cv2.blur(g, (3, 3), borderType=cv2.BORDER_REPLICATE).reshape(m, n); f = (s > 1e-4) & (bad > 0)
            for q in (a, d):
                for c in range(12): b = cv2.blur(q[:, :, c] * g, (3, 3), borderType=cv2.BORDER_REPLICATE).reshape(m, n); q[:, :, c][f] = (b / np.maximum(s, 1e-4))[f]
            bad[f] = 0
    if n > 6 and m > 6:
        for c in range(12): # bounced light is noisy but smooth, direct light is clean but sharp
            t = np.ascontiguousarray(d[:, :, c], np.float32); t = cv2.medianBlur(t, 5); d[:, :, c] = cv2.GaussianBlur(t, (0, 0), 3.2, borderType=cv2.BORDER_REPLICATE)
            if c != 11: a[:, :, c] = cv2.GaussianBlur(np.ascontiguousarray(a[:, :, c], np.float32), (0, 0), .8, borderType=cv2.BORDER_REPLICATE)
    a = np.sqrt(np.clip(a + d, 0, 1))
    O[y:y+m, x:x+n] = np.round(a * 255)
for i in range(4): cv2.imwrite(f'{OUT}{i}.webp', O[:, :, [i*3+2, i*3+1, i*3]], [cv2.IMWRITE_WEBP_QUALITY, 92])
