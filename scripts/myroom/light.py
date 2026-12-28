"""Cleans the baked light (noise, buried texels) and saves four pictures with three lights each."""
import numpy as np, json, sys, cv2, os
S = float(os.environ.get('BLUR', '3'))
W, OUT = sys.argv[1], sys.argv[2]; j = json.load(open(W + '/rects.json')); w, h = j['w'], j['h']
A = np.fromfile(W + '/atlas.f32', np.float32).reshape(h, w, 28); O = np.zeros((h, w, 12), np.uint8); C = np.full((h, w, 3), 128, np.uint8)
for x, y, n, m in j['r']:
    a = A[y:y+m, x:x+n, :12].copy(); d = A[y:y+m, x:x+n, 13:25].copy(); tn = A[y:y+m, x:x+n, 25:28].copy(); bad = (A[y:y+m, x:x+n, 12] > .5).astype(np.uint8)
    if bad.any() and not bad.all():
        for _ in range(60):
            if not bad.any(): break
            g = 1 - bad.astype(np.float32); s = cv2.blur(g, (3, 3), borderType=cv2.BORDER_REPLICATE).reshape(m, n); f = (s > 1e-4) & (bad > 0)
            for q in (a, d, tn):
                for c in range(q.shape[2]): b = cv2.blur(q[:, :, c] * g, (3, 3), borderType=cv2.BORDER_REPLICATE).reshape(m, n); q[:, :, c][f] = (b / np.maximum(s, 1e-4))[f]
            bad[f] = 0
    if n > 6 and m > 6:
        for c in range(12): # bounced light is noisy but smooth, direct light is clean but sharp
            t = np.ascontiguousarray(d[:, :, c], np.float32); t = cv2.medianBlur(t, 5); d[:, :, c] = cv2.GaussianBlur(t, (0, 0), S, borderType=cv2.BORDER_REPLICATE)
            if c != 11: a[:, :, c] = cv2.GaussianBlur(np.ascontiguousarray(a[:, :, c], np.float32), (0, 0), .8, borderType=cv2.BORDER_REPLICATE)
        for c in range(3): tn[:, :, c] = cv2.GaussianBlur(cv2.medianBlur(np.ascontiguousarray(tn[:, :, c], np.float32), 5), (0, 0), 5, borderType=cv2.BORDER_REPLICATE)
    a = np.sqrt(np.clip(a + d, 0, 1))
    O[y:y+m, x:x+n] = np.round(a * 255); C[y:y+m, x:x+n] = np.clip(np.round(tn * 127.5), 0, 255)
for i in range(4): cv2.imwrite(f'{OUT}{i}.webp', O[:, :, [i*3+2, i*3+1, i*3]], [cv2.IMWRITE_WEBP_QUALITY, 92])
cv2.imwrite(f'{OUT}-tint.webp', C[:, :, ::-1], [cv2.IMWRITE_WEBP_QUALITY, 90])
