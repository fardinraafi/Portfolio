"""Cuts the poster, the frame and the stickers out of his phone photos. Usage: photos.py <folder with the photos> <out.webp>"""
import cv2, numpy as np, sys
U, OUT = sys.argv[1], sys.argv[2]
R = lambda n: cv2.imread(f'{U}/{n}-image.jpg')
def rect(im, q, w, h):
    return cv2.warpPerspective(im, cv2.getPerspectiveTransform(np.float32(q), np.float32([[0, 0], [w, 0], [w, h], [0, h]])), (w, h), flags=cv2.INTER_AREA)
S = np.zeros((1100, 1100, 4), np.uint8)
def put(im, x, y, a=None):
    h, w = im.shape[:2]; S[y:y+h, x:x+w, :3] = im; S[y:y+h, x:x+w, 3] = 255 if a is None else a
p = R('79378943')
for q, w, h, x in [([(296, 427), (759, 461), (741, 1153), (241, 1182)], 300, 430, 0), ([(771, 389), (1158, 420), (1165, 1228), (753, 1258)], 230, 500, 306),
                   ([(1165, 341), (1496, 376), (1533, 1269), (1178, 1302)], 230, 560, 542), ([(1508, 452), (1793, 481), (1838, 1166), (1541, 1188)], 230, 430, 778)]:
    put(rect(p, q, w, h), x, 0)
m = np.zeros((560, 1008), np.uint8); m[135:180, 965:1008] = 255; S[:560, :1008, :3] = cv2.inpaint(S[:560, :1008, :3].copy(), m, 5, cv2.INPAINT_TELEA)  # the suitcase corner
f = R('e6ea58da'); put(rect(f, [(1764, 362), (2056, 319), (2036, 446), (1756, 469)], 560, 220), 0, 570)
def sticker(im, x, y, w, h, fn):
    im = cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA if im.shape[1] > w else cv2.INTER_CUBIC); put(im, x, y, fn(im))
def hull(im, poly):
    m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.int32(np.float32(poly) * [im.shape[1], im.shape[0]])], 255, cv2.LINE_AA); return m
e = R('7ad532cb')
sticker(e[1130:1455, 385:890], 0, 800, 260, 170, lambda i: hull(i, [(.02, .22), (.09, .16), (.19, .2), (.22, .34), (.3, .38), (.42, .3), (.55, .16), (.72, .1), (.82, .03), (.93, .06), (.98, .2), (.97, .42), (.86, .5), (.8, .6), (.64, .72), (.5, .72), (.38, .86), (.2, .94), (.05, .86), (.03, .72), (.07, .55)]))
sticker(e[625:798, 1555:1868], 270, 800, 230, 170, lambda i: hull(i, [(.05, .2), (.22, .03), (.38, .1), (.46, .32), (.62, .27), (.8, .33), (.97, .72), (.96, .8), (.3, .98), (.18, .8)]))
def disc(im, r=.485):
    n = im.shape[0]; m = np.zeros((n, n), np.uint8); cv2.circle(m, (n // 2, n // 2), int(n * r), 255, -1, cv2.LINE_AA); return m
k = rect(R('b54c12ad'), [(760, 1441), (822, 1431), (833, 1483), (771, 1493)], 160, 160); put(k, 510, 800, disc(k, .46))
b = rect(R('b77898f3'), [(1455, 846), (1486, 847), (1487, 885), (1456, 884)], 210, 210); put(b, 690, 570, disc(b))
cv2.imwrite(OUT, S, [cv2.IMWRITE_WEBP_QUALITY, 88])
prev = S[:, :, :3].copy(); prev[S[:, :, 3] < 128] = (180, 200, 120); cv2.imwrite('/tmp/ph.png', prev)
