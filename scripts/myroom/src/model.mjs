// The room, piece by piece. Metres. x: 0 wardrobe wall to 3.75 bed wall. z: 0 desk wall to 4.4 window wall.
import { T, S, at, box, face, geo, cyl, ball, lathe, tube, rod, soft, patch, decal, photo, node, hit, using, holed, push, pop, duv } from './kit.mjs';
import { ROOM, WIN } from './atlas.js';
const { W, L, H } = ROOM, V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd();
const tag = (t, fn) => using({ tag: t }, fn);
const WALL = 0xf0e5cb, CHROME = 0xb9bec6, BLACK = 0x17181c, BRASS = 0xb98a3a, GOLD = 0xd9a93c, WHITE = 0xf1f0ec;
// tags: base stays, w1..w4 leave with their wall, s1 (tall shelf) and s2 (bed head things) leave when they would block

// ---------- shell ----------
for (const [tg, sc] of [['floorA', 0], ['floorB', 2]]) tag(tg, () => using({ scene: sc, occ: !sc }, () => {
  face(V(0, 0, L), V(W, 0, 0), V(0, 0, -L), { m: 'floor', c: 0xffffff, g: .5, uv: (s, t) => [s * W, t * L] });
}));
tag('ceil', () => face(V(0, H, 0), V(W, 0, 0), V(0, 0, L), { c: 0xd9dadf }));
const skirt = (len) => { box(len / 2, 0, .006, len, .1, .012, { c: 0xd8d2c4, g: .25, skip: ['back', 'bottom'] }); };
tag('w1', () => { face(V(0, 0, 0), V(W, 0, 0), V(0, H, 0), { c: WALL }); at(1.0, 0, 0, 0, () => skirt(W - 1.0)); });
tag('w2', () => { face(V(W, 0, 0), V(0, 0, L), V(0, H, 0), { c: WALL }); at(W, 0, 0, -PI / 2, () => skirt(2.2)); });
tag('w4', () => { face(V(0, 0, L), V(0, 0, -L), V(0, H, 0), { c: WALL }); at(0, 0, 2.08, PI / 2, () => skirt(2.0)); });
for (const [tg, sc] of [['w3a', 0], ['w3b', 2]]) tag(tg, () => using({ scene: sc, occ: !sc }, () => {
  holed(V(W, 0, L), V(-W, 0, 0), V(0, H, 0), [1 - WIN.x1 / W, 1 - WIN.x0 / W, WIN.y0 / H, WIN.y1 / H], { c: 0xefe6d2 });
  using({ occ: false }, () => box(W / 2, 2.6, L - .15, W, .35, .3, { c: 0xe9dfc8, skip: ['top', 'back', 'left', 'right'], back: 'bottom' }));
}));
tag('w3', () => { // the window itself
  const t = .14, a = { c: 0xdcd8ce }; // the reveal
  face(V(WIN.x0, WIN.y0, L), V(WIN.x1 - WIN.x0, 0, 0), V(0, 0, t), { c: 0xcfcac0, uv: undefined }); // sill, faces down in this winding, flipped below
  face(V(WIN.x0, WIN.y0, L + t), V(WIN.x1 - WIN.x0, 0, 0), V(0, 0, -t), { c: 0xd6d1c6, g: .3 });
  face(V(WIN.x0, WIN.y1, L), V(WIN.x1 - WIN.x0, 0, 0), V(0, 0, t), a);
  face(V(WIN.x0, WIN.y0, L), V(0, 0, t), V(0, WIN.y1 - WIN.y0, 0), a);
  face(V(WIN.x1, WIN.y0, L + t), V(0, 0, -t), V(0, WIN.y1 - WIN.y0, 0), a);
  const F = { c: 0xa6abb0, g: .3, vx: 1 }, z = L + .06, cx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0, hh = WIN.y1 - WIN.y0;
  box(cx, WIN.y0, z, ww, .035, .05, F); box(cx, WIN.y1 - .035, z, ww, .035, .05, F);
  for (const x of [WIN.x0 + .018, cx - .02, WIN.x1 - .018]) box(x, WIN.y0, z, .036, hh, .05, F);
  for (let i = 1; i < 6; i++) rod([WIN.x0, WIN.y0 + i * hh / 6, L + .115], [WIN.x1, WIN.y0 + i * hh / 6, L + .115], .006, { c: 0x5b5f66, n: 6 });
  for (let i = 1; i < 4; i++) rod([WIN.x0 + i * ww / 4, WIN.y0, L + .115], [WIN.x0 + i * ww / 4, WIN.y1, L + .115], .006, { c: 0x5b5f66, n: 6 });
  hit('window', [WIN.x0 + .1, WIN.y0, L - .02], [WIN.x1 - .1, WIN.y1, L + .1], { back: 1 });
  // curtain rod and curtain, gathered by the page
  rod([1.28, 2.36, L - .1], [3.42, 2.36, L - .1], .011, { c: CHROME, g: .7 }); ball(1.27, 2.36, L - .1, .02, { c: CHROME, g: .7 }); ball(3.43, 2.36, L - .1, .02, { c: CHROME, g: .7 });
  for (const x of [1.33, 3.37]) box(x, 2.35, L - .05, .02, .02, .1, { c: CHROME });
  using({ mat: 'curtain', occ: false, node: '' }, () => {
    for (const [x0, x1, nm] of [[1.34, 2.36, 'curL'], [2.34, 3.36, 'curR']]) node(nm, nm === 'curL' ? x0 : x1, 0, L - .1, () => {
      patch(84, 26, (s, t) => { const f = s * PI * 2 * 8, a = .022 + .012 * (1 - t); return [x1 + (x0 - x1) * s, .42 + t * 1.98 + .012 * Math.cos(f) * (t > .97 ? 1 : 0), L - .1 + Math.sin(f) * a + Math.sin(f * .5 + 1) * .01 * (1 - t)]; }, { c: 0xffffff, g: .14, two: 1, uvf: (s, t) => [s * 1.0 + (nm === 'curR' ? 1 : 0), t * 2] });
    });
  });
  hit('curtain', [1.3, .42, L - .18], [3.4, 2.44, L - .05]);
  // clock with a pendulum
  at(1.0, 1.98, L - .001, PI, () => {
    at(0, 0, 0, 0, () => { const d = new T.CylinderGeometry(.17, .17, .035, 40, 1); d.rotateX(PI / 2); at(0, 0, .018, 0, () => geo(d, { c: 0x0f3a2c, g: .3 })); });
    at(0, 0, .034, 0, () => geo(new T.TorusGeometry(.17, .009, 8, 44), { c: GOLD, g: .8 }));
    at(0, 0, .0365, 0, () => { const c = new T.CircleGeometry(.166, 40); geo(c, { m: 'decal', dec: 'clock', g: .35 }); });
    tube([[-.1, -.13, .02], [-.1, -.3, .02], [-.07, -.38, .02], [0, -.41, .02], [.07, -.38, .02], [.1, -.3, .02], [.1, -.13, .02]], .007, { c: GOLD, g: .8, n: 40 });
    node('pend', 0, -.1, .02, () => { rod([0, -.1, .02], [0, -.3, .02], .0035, { c: GOLD, g: .8 }); ball(0, -.31, .02, .028, { c: 0xc98b3a, g: .9 }); }, { occ: false });
    for (const [n, len, w, z] of [['hh', .085, .011, .043], ['hm', .125, .008, .046], ['hs', .135, .003, .049]]) node(n, 0, 0, z, () => box(0, -.02, z, w, len + .02, .002, { c: n === 'hs' ? 0xe06a4a : 0xf1d898, g: .4 }), { occ: false });
    hit('clock', [-.19, -.42, 0], [.19, .19, .06]);
  });
});

// ---------- desk wall ----------
tag('w1', () => {
  box(.06, 0, .03, .07, 2.14, .06, { m: 'honey', c: 0xe2c8b0, g: .25 }); box(.94, 0, .03, .07, 2.14, .06, { m: 'honey', c: 0xe2c8b0, g: .25 }); box(.5, 2.14, .03, .95, .07, .06, { m: 'honey', c: 0xe2c8b0, g: .25, rot: 1 });
  node('door', .095, 0, .03, () => {
    box(.5, .012, .03, .81, 2.125, .04, { m: 'honey', c: 0xeed6bd, g: .3 });
    box(.83, 1.82, .056, .018, .2, .012, { c: CHROME, g: .6 }); box(.86, .5, .056, .09, .02, .012, { c: CHROME, g: .6 });
    ball(.85, 1.0, .1, .032, { c: 0x4a4038, g: .8 }); rod([.85, 1, .05], [.85, 1, .09], .014, { c: 0x4a4038, g: .8 });
    box(.53, 1.66, .06, .56, .07, .02, { m: 'dark', c: 0x9a6a5a, rot: 1 });
    for (let i = 0; i < 5; i++) tube([[.3 + i * .115, 1.71, .07], [.3 + i * .115, 1.69, .11], [.3 + i * .115, 1.655, .11], [.3 + i * .115, 1.65, .085]], .005, { c: CHROME, g: .7, n: 10 });
    const cloth = (x, y, w, h, d, c, k, two) => { // shirt or trousers on a hook
      const g = new T.CylinderGeometry(1, 1, 1, 36, 14, true), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), t = p.getY(i) + .5, wd = w / 2 * (1 - .72 * Math.pow(t, 3.5)), f = 1 + .1 * Math.sin(a * 5 + k + t * 2) + .05 * Math.sin(a * 9 + k * 3), hem = t < .01 ? .02 * Math.sin(a * 3 + k) : 0; p.setXYZ(i, Math.cos(a) * wd * f + .015 * Math.sin(t * 5 + k), t * h + hem, .5 * d + Math.sin(a) * d / 2 * f * (1 - .45 * t)); }
      g.computeVertexNormals(); at(x, y - h, .055, 0, () => geo(g, { c, two: 1, g: .02 }));
    };
    cloth(.33, 1.68, .3, .92, .13, 0xc9bfae, 1); cloth(.52, 1.69, .28, .84, .16, 0x7c6a42, 2.4); cloth(.685, 1.68, .2, .78, .12, 0x2a2d3c, 4);
    tube([[.76, 1.67, .1], [.765, 1.3, .09], [.755, .9, .09], [.76, .72, .085]], .012, { c: BLACK, g: .25, n: 20, k: 4 });
    hit('door', [.1, .02, 0], [.92, 2.12, .2]);
  });
  face(V(.13, .01, .001), V(.75, 0, 0), V(0, 2.1, 0), { c: 0x2a211c, l: .02 });
  // switches, charger and phone holder
  at(1.29, 1.27, .008, 0, () => { box(0, -.045, 0, .27, .09, .016, { c: 0x9b9994, g: .3 }); at(0, 0, .009, 0, () => decal('switch', .264, .086, { g: .25 })); hit('switches', [-.15, -.06, 0], [.15, .06, .05]); });
  box(1.385, 1.215, .04, .045, .055, .05, { c: WHITE, g: .4, b: .006 });
  tube([[1.385, 1.215, .06], [1.39, 1.1, .075], [1.42, .98, .1], [1.5, .82, .13], [1.55, .765, .16]], .0035, { c: 0xe9e3cf, n: 40 });
  at(1.6, 1.24, .02, 0, () => { box(-.055, 0, 0, .05, .075, .03, { c: 0xe07fb4, b: .005 }); box(.0, 0, 0, .05, .075, .03, { c: 0xe07fb4, b: .005 }); box(-.03, -.01, -.008, .14, .06, .02, { c: 0x8b8d90 }); });
  // television
  at(1.56, 1.42, .035, 0, () => {
    box(0, 0, 0, .99, .575, .045, { c: BLACK, g: .5, b: .005 }); box(0, -.012, .004, .99, .014, .05, { c: 0x8d9198, g: .7 }); box(0, -.02, .02, .05, .008, .015, { c: 0x54575c });
    box(-.42, .575, .0, .05, .035, .04, { c: BLACK, g: .4 }); hit('tv', [-.5, -.02, 0], [.5, .6, .05]);
  });
  tube([[1.75, 2.0, .03], [1.95, 2.04, .03], [2.1, 2.02, .03], [2.14, 1.99, .03]], .005, { c: BLACK, n: 20 });
  // his GT-R artwork on five boards
  const px = [2.105, 2.327, 2.497, 2.667], pw = [.22, .168, .168, .168], ph = [.315, .366, .41, .315], pt = [1.985, 2.012, 2.045, 1.978];
  for (let i = 0; i < 4; i++) at(px[i] + pw[i] / 2, pt[i] - ph[i] / 2, .012, 0, () => { box(0, -ph[i] / 2, -.006, pw[i], ph[i], .012, { c: 0xc24b82, skip: ['front'] }); photo('p' + (i + 1), pw[i], ph[i], { g: .12, dens: .01 }); });
  hit('poster', [2.1, 1.6, 0], [2.83, 2.05, .03]);
  // lanyards on a nail beside the poster
  at(2.78, 1.42, .015, 0, () => {
    ball(0, .02, .005, .006, { c: CHROME });
    [['lanA', 'cardT', -.05, .0, .26], ['lanB', 'cardB', .0, .004, .3], ['lanC', 'cardR', .052, .008, .24]].forEach(([l, c, x, z, len], i) => {
      at(x * .5, .02 - len / 2, z, 0, () => decal(l, .02, len, {}), 0, x * 1.9); at(x * 1.5, .02 - len - .045, z + .002, 0, () => { decal(c, .066, .09, { g: .3 }); }, 0, x * .8);
    });
    hit('lanyards', [-.12, -.36, 0], [.12, .04, .04]);
  });
  // tube light
  at(1.7, 2.36, .03, 0, () => { box(0, -.035, 0, 1.24, .07, .05, { c: WHITE, g: .3 }); hit('tube', [-.63, -.07, -.02], [.63, .07, .07]); });
});
tag('w1', () => using({ mat: 'glow', occ: false }, () => { box(1.7, 2.333, .066, 1.2, .054, .03, { c: 0xffffff, g: 0 }); }));

// desk
tag('base', () => {
  at(2.1, 0, .33, 0, () => {
    box(0, .725, 0, 1.32, .03, .62, { c: 0x1b1c20, g: .22, skip: ['top'] }); face(V(-.66, .755, .31), V(1.32, 0, 0), V(0, 0, -.62), { m: 'decal', uv: duv('desk'), g: .2, l: .03, dens: .01 });
    box(-.645, 0, 0, .03, .725, .6, { c: 0x1b1c20, g: .15 }); box(.645, 0, 0, .03, .725, .6, { c: 0x1b1c20, g: .15 }); box(0, .3, -.28, 1.26, .425, .02, { c: 0x1b1c20 });
    box(0, .625, .27, 1.26, .1, .02, { c: 0x1d1e23, g: .2 }); at(-.42, .672, .281, 0, () => photo('kanji', .07, .07, { g: .1 }));
    at(.1, .757, .1, 0, () => face(V(-.33, 0, .16), V(.66, 0, 0), V(0, 0, -.32), { m: 'decal', uv: duv('pad'), l: .06, g: .04, dens: .01 }));
    // keyboard
    at(.02, .757, .13, .1, () => {
      box(0, 0, 0, .3, .022, .11, { c: 0x15161a, g: .3, b: .004 }); const rows = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]], u = .0192;
      node('keys', 0, 0, 0, () => rows.forEach((r, j) => { let x = -7.5 * u; r.forEach((w, i) => { const wh = i === 0 || i === r.length - 1 || (j === 0 && i > 4 && i < 9) || (j === 4 && i !== 3); box(x + w * u / 2, .02, (j - 2) * u, w * u - .0025, .012, u - .0025, { c: wh ? 0xe6e6e3 : 0x24262c, g: .2, skip: ['bottom'], seg: 1 }); x += w * u; }); }), { occ: false });
      hit('keyboard', [-.16, 0, -.06], [.16, .05, .06], { shot: 'monitor' });
    });
    node('mouse', .27, .757, .12, () => { soft(.27, .757 + .016, .12, .058, .038, .1, .75, { c: 0x16171b, g: .5, n: 20, n2: 10 }); box(.27, .789, .095, .006, .006, .016, { c: 0x44474f, seg: 1 }); }, { occ: false });
    hit('mouse', [.22, .75, .05], [.32, .81, .19], { shot: 'monitor' });
    tube([[.27, .765, .07], [.29, .763, -.02], [.22, .763, -.12], [.12, .763, -.2]], .0022, { c: BLACK, n: 30, k: 4 });
    // monitor
    at(.1, .755, -.16, 0, () => {
      box(0, 0, 0, .24, .01, .16, { c: BLACK, g: .4 }); box(0, .01, -.03, .045, .2, .025, { c: BLACK, g: .4 });
      node('mon', 0, .335, .0, () => { box(0, .15, 0, .625, .372, .03, { c: 0x131418, g: .35, b: .004 }); box(0, .152, .015, .1, .006, .004, { c: 0x33363d }); });
      hit('monitor', [-.31, .15, -.02], [.31, .53, .03]);
    });
    // laptop, a little turned
    at(-.42, .757, .02, .28, () => {
      box(0, .02, 0, .355, .016, .24, { c: 0x9a9ca1, g: .35, b: .003, skip: ['top'] }); at(0, .0365, 0, 0, () => face(V(-.175, 0, .118), V(.35, 0, 0), V(0, 0, -.236), { m: 'decal', uv: duv('lapkeys'), g: .25, l: .3, dens: .008 }));
      box(-.1, 0, -.03, .02, .02, .18, { c: 0x5a5d63 }); box(.1, 0, -.03, .02, .02, .18, { c: 0x5a5d63 });
      at(-.115, .0372, .075, 0, () => photo('sushi', .085, .055, { g: .2 }), -PI / 2, .1); at(.12, .0372, .07, 0, () => photo('rome', .06, .044, { g: .2 }), -PI / 2);
      node('lid', 0, .036, -.118, () => { at(0, .036, -.118, 0, () => { box(0, 0, -.004, .355, .235, .008, { c: 0x8d8f95, g: .4 }); box(0, .002, .0005, .35, .231, .002, { c: 0x0c0d10, g: .3 }); }); });
      hit('laptop', [-.18, 0, -.2], [.18, .27, .12]);
    });
    at(-.44, .756, .24, .5, () => face(V(-.1, .001, .07), V(.21, 0, 0), V(0, 0, -.14), { c: 0xf0efeb }));
    at(-.2, .757, .16, -.3, () => { box(0, 0, 0, .08, .018, .12, { c: 0x2b2c33, b: .005, g: .1 }); box(0, .018, .005, .062, .001, .09, { c: 0x6a5bd0, g: .3 }); });
    // speakers
    at(.52, .757, -.14, -.25, () => { for (const x of [-.045, .05]) { lathe(x, 0, x * .3, [[0, 0], [.045, 0], [.046, .02], [.03, .035], [0, .038]], { c: BLACK, g: .4 }); box(x, .03, x * .3, .048, .24, .045, { c: 0x1a1b1f, g: .35, b: .005 }); }
      node('cones', 0, .14, 0, () => { for (const x of [-.045, .05]) for (const y of [.08, .14, .21]) { const g = new T.CylinderGeometry(.014, .017, .005, 16); g.rotateX(PI / 2); at(x, y, x * .3 + .0245, 0, () => geo(g, { c: 0x3b3e46, g: .5 })); } }, { occ: false });
      hit('speakers', [-.08, 0, -.05], [.09, .29, .06]); });
    // headphones
    at(.5, .757, .12, -.5, () => { tube([[-.08, .05, 0], [-.085, .1, -.03], [-.045, .14, -.05], [0, .15, -.055], [.045, .14, -.05], [.085, .1, -.03], [.08, .05, 0]], .012, { c: 0x1c1d22, g: .3, n: 30 }); for (const s of [-1, 1]) { soft(s * .072, .05, .005, .04, .09, .08, .8, { c: 0x202127, g: .3, ey: .9, n: 18, n2: 12 }); ball(s * .092, .05, .005, .018, { c: 0x4a4d57, g: .5 }); } hit('headphones', [-.11, 0, -.08], [.11, .17, .06]); });
    // bin and cable under the desk
    at(-.78, 0, .12, 0, () => { box(0, 0, 0, .17, .24, .2, { c: 0x34363c, b: .01 }); });
  });
});

// office chair
tag('base', () => at(2.2, 0, 1.12, 0, () => {
  for (let i = 0; i < 5; i++) { const a = i * PI * .4 + .2, x = Math.sin(a), z = Math.cos(a); rod([0, .1, 0], [x * .27, .07, z * .27], .018, { r2: .014, c: 0xc3c8cf, g: .8 }); at(x * .28, .032, z * .28, a, () => { const g = new T.CylinderGeometry(.03, .03, .035, 14); g.rotateZ(PI / 2); geo(g, { c: BLACK, g: .3 }); }); }
  cyl(0, .08, 0, .03, .1, { c: 0xc3c8cf, g: .8 }); cyl(0, .16, 0, .02, .24, { c: 0x3a3d44, g: .4 });
  node('chair', 0, 0, 0, () => at(0, 0, 0, PI + .35, () => {
    soft(0, .445, 0, .5, .09, .48, .45, { c: 0x1d1e23, g: .06 });
    const B = (s, t) => { const x = (s - .5) * .46, y = .56 + t * .5; return [x * (1 - .12 * t), y, -.23 - .05 * Math.sin(t * 2.6) + x * x * .55 - .06 * t]; };
    patch(14, 14, B, { c: 0x24262c, g: .04, two: 1 }); const e = []; for (let i = 0; i <= 10; i++) e.push(B(i / 10, 1)); for (let i = 1; i <= 10; i++) e.push(B(1, 1 - i / 10)); for (let i = 1; i <= 10; i++) e.push(B(1 - i / 10, 0)); for (let i = 1; i < 10; i++) e.push(B(0, i / 10)); tube(e, .011, { closed: 1, c: BLACK, g: .3, n: 60 });
    tube([[0, .4, -.05], [0, .4, -.28], [0, .55, -.33], [0, .85, -.34], [0, 1.1, -.36]], .02, { c: BLACK, g: .3, n: 24 });
    soft(0, 1.17, -.3, .28, .15, .06, .6, { c: 0x1d1e23, g: .08, wob: (x, y) => [0, 0, x * x * .9] });
    for (const s of [-1, 1]) tube([[s * .2, .42, -.05], [s * .29, .43, -.05], [s * .3, .58, -.13], [s * .3, .655, -.05], [s * .295, .66, .14]], .016, { c: 0x23252b, g: .25, n: 26 });
  }));
  hit('chair', [-.3, .38, -.3], [.3, 1.24, .35]);
}));

// ---------- corner shelf ----------
tag('s1', () => at(3.24, 0, .18, 0, () => {
  const w = .6, d = .33, O = { m: 'oak', c: 0xf2e6d2, g: .08 }, ys = [.5, .72, 1.0, 1.29, 1.58, 1.86];
  box(-w / 2 + .01, 0, 0, .02, 1.86, d, O); box(w / 2 - .01, 0, 0, .02, 1.86, d, O); box(0, 0, -d / 2 + .006, w - .04, 1.86, .012, { ...O, c: 0xe6d6bd, back: 'back' }); box(0, 0, 0, w - .04, .06, d - .02, O);
  ys.forEach((y, i) => box(0, y, i === 5 ? .005 : 0, i === 5 ? w + .04 : w - .04, .02, i === 5 ? d + .03 : d - .01, { ...O, rot: 1 }));
  for (const s of [-1, 1]) { box(s * .142, .065, d / 2 - .012, .276, .43, .018, O); tube([[s * .03, .36, d / 2], [s * .03, .36, d / 2 + .02], [s * .03, .28, d / 2 + .02], [s * .03, .28, d / 2]], .005, { c: CHROME, g: .7, n: 14 }); }
  hit('shelf', [-.3, .72, -.16], [.3, 1.86, .17], { back: 1 });
  const z = .0;
  // books and folders (72 cm)
  let y = .74; for (const [k, bw, bh] of [['bI1', .24, .022], ['bI2', .23, .018], ['bI3', .245, .026]]) { box(-.13, y, .02, bw, bh, .19, { c: 0xeeeae0, dec: { front: k }, cs: { top: 0x2c4f8f } }); y += bh; }
  box(-.12, y, .015, .23, .02, .2, { c: 0x2b5ea6 }); box(-.12, y + .02, .01, .25, .015, .2, { c: 0xe9e9ee }); at(.13, .741, .03, .2, () => { box(0, 0, 0, .2, .012, .26, { c: 0x2d62ad }); box(0, .012, 0, .19, .008, .25, { c: 0xf3f2ee }); });
  hit('ielts', [-.26, .73, -.1], [.0, .88, .15], { in: 'shelf' });
  // cubes, books, mug (1 m)
  y = 1.02; box(-.245, y, -.02, .022, .21, .15, { c: 0xe9e2d3, dec: { front: 'bTiny' } }); box(-.218, y, -.02, .026, .2, .15, { c: 0xe8cf52, dec: { front: 'b100', right: 'b100c' } });
  hit('books', [-.27, 1.02, -.1], [-.19, 1.24, .08], { in: 'shelf' });
  cyl(-.14, y, -.06, .026, .17, { c: 0x17181b, g: .4 }); box(-.05, y, .0, .16, .035, .1, { c: 0xf0eef0, cs: { front: 0xd5418d } }); box(-.03, y + .035, -.02, .15, .03, .1, { c: 0xb72a35 });
  at(-.04, y + .065, -.02, .2, () => { for (let i = 0; i < 2; i++) box(0, i * .0, 0, .055, .055, .055, { c: 0xf2b51d, cs: { top: 0x1c1c1f } }); });
  soft(-.12, y + .015, .06, .05, .034, .036, .9, { c: 0xc93434, g: .3, n: 14, n2: 8 }); for (const p of [[-.13, .07], [-.11, .066], [-.12, .052]]) ball(p[0], y + .033, p[1], .005, { c: BLACK, n: 6, n2: 5 });
  at(.1, y, .03, -.4, () => { lathe(0, 0, 0, [[0, .005], [.036, .005], [.036, 0], [.04, .003], [.041, .092], [.038, .094], [.037, .01], [0, .009]], { c: 0xf4f4f2, g: .5, n: 24 }); tube([[.04, .075, 0], [.065, .072, 0], [.068, .035, 0], [.04, .022, 0]], .0055, { c: 0xf4f4f2, g: .5, n: 16 }); });
  hit('mug', [.05, 1.02, -.02], [.17, 1.12, .08], { in: 'shelf' });
  // a tower of cubes with a watermelon on top
  at(.215, y, .03, .5, () => { box(0, 0, 0, .062, .062, .062, { c: 0x1a1a1c, cs: { front: 0xe9df2c, left: 0xe03a3a, top: 0x33b36a, right: 0xe03a3a } }); });
  at(.215, y + .062, .03, .1, () => box(0, 0, 0, .05, .05, .05, { c: 0xdfe4e6, g: .7 }));
  node('cube', .215, y + .14, .03, () => at(.215, y + .112, .03, .4, () => { box(0, 0, 0, .056, .056, .056, { c: 0x111113, g: .4 }); const C = [[0, 0, 1, 0xf2f2f0], [1, 0, 0, 0xd8332f], [-1, 0, 0, 0xef8a22], [0, 0, -1, 0xf1d931], [0, 1, 0, 0x2f63c9]]; for (const [a, b, c, k] of C) at(a * .0285, .028 + b * .0285, c * .0285, Math.atan2(a, c), () => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) face(V(i * .0178 - .0077, j * .0178 - .0077, 0), V(.0154, 0, 0), V(0, .0154, 0), { c: k, g: .4, seg: 1 }); }, b ? -PI / 2 : 0); }));
  at(.215, y + .168, .03, .3, () => { const s = new T.Shape(); s.moveTo(-.03, 0); s.quadraticCurveTo(0, -.012, .03, 0); s.lineTo(0, .05); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: .014, bevelEnabled: false }); at(0, .008, 0, 0, () => geo(g, { cf: p => p.y < .004 ? 0x2f8f43 : 0xe23b46 })); });
  hit('cube', [.17, 1.13, -.01], [.26, 1.25, .07], { in: 'shelf' });
  // toys (1.29 m)
  y = 1.31; lathe(-.235, y, .02, [[0, 0], [.028, 0], [.038, .075], [.04, .078], [.036, .08], [.03, .02], [0, .02]], { c: 0xc4622c });
  for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .02; rod([-.235 + Math.cos(a) * r * .5, y + .02, .02 + Math.sin(a) * r * .5], [-.235 + Math.cos(a) * r * 1.6, y + rr(.12, .16), .02 + Math.sin(a) * r * 1.6], .0035, { c: [0x3bb54a, 0xf04a3a, 0xe8e8e8, 0x2b7bd0, 0xf08a28, 0x222226][i % 6], n: 6 }); }
  cyl(-.165, y, -.04, .034, .1, { c: 0x1b1b1f }); for (let i = 0; i < 6; i++) rod([-.165 + rr(-.02, .02), y + .05, -.04 + rr(-.02, .02)], [-.165 + rr(-.03, .03), y + rr(.13, .17), -.04 + rr(-.03, .03)], .004, { c: [0x1f1f22, 0x24a08e, 0xd23030][i % 3], n: 6 });
  box(-.085, y, -.03, .1, .055, .08, { c: 0x1d1d22 }); box(-.085, y + .055, -.03, .1, .045, .06, { c: 0x3b2a7c, dec: { front: 't20' } });
  for (const [x, yy, r] of [[-.105, .125, .03], [-.055, .118, .026]]) at(x, y + yy, -.03, 0, () => { const s = new T.Shape(); s.moveTo(0, -r); s.bezierCurveTo(-r * 1.5, 0, -r * 1.1, r * 1.1, 0, r * .55); s.bezierCurveTo(r * 1.1, r * 1.1, r * 1.5, 0, 0, -r); geo(new T.ExtrudeGeometry(s, { depth: .014, bevelSize: .006, bevelThickness: .006, bevelSegments: 2, curveSegments: 10 }), { c: 0xc9242c, g: .15 }); });
  at(-.005, y, -.02, 0, () => { box(0, 0, 0, .042, .085, .03, { c: 0x141416, g: .6, b: .006 }); at(0, .042, .0155, 0, () => decal('perf', .03, .05, { g: .4 })); cyl(0, .085, 0, .009, .018, { c: GOLD, g: .8 }); cyl(0, .103, 0, .016, .014, { c: 0x141416, g: .6 }); }); hit('perfume', [-.03, 1.31, -.05], [.02, 1.43, .02], { in: 'shelf' });
  for (const [x, zz, c] of [[-.1, .1, 0xe8e6e1], [-.045, .075, 0xf2f0ea], [-.015, .08, 0x8d97a6]]) at(x, y, zz, x * 9, () => { const g = new T.SphereGeometry(.018, 18, 8, 0, PI * 2, 0, PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)); const k = 1 + .09 * Math.sin(a * 12); p.setXYZ(i, p.getX(i) * k, p.getY(i) * .75, p.getZ(i) * k); } g.computeVertexNormals(); geo(g, { c }); });
  for (const [x, k] of [[.03, 'cubeA'], [.055, 'cubeB']]) at(x, y, .06, .1, () => box(0, 0, 0, .023, .023, .023, { c: 0xcaa868, dec: { front: k, top: 'cubeB', right: 'cubeA' } }));
  box(-.13, y, .08, .026, .026, .026, { c: 0xdddddd, dec: { front: 'cat', top: 'cat', right: 'cat' }, g: .5 });
  at(-.175, y + .004, .105, 0, () => { node('spin', 0, 0, 0, () => { for (let i = 0; i < 5; i++) { const a = i * PI * .4; soft(Math.cos(a) * .018, .004, Math.sin(a) * .018, .018, .009, .018, .8, { c: 0x2447c8, g: .8, n: 10, n2: 6 }); ball(Math.cos(a) * .02, .007, Math.sin(a) * .02, .005, { c: CHROME, g: .8, n: 8, n2: 6 }); } cyl(0, 0, 0, .012, .009, { c: 0x2447c8, g: .8 }); }, { occ: false }); ball(0, .02, 0, .013, { c: 0xf1efe9, g: .6 }); ball(.002, .024, .0085, .006, { c: 0x3fa7a5, g: .6, n: 10, n2: 8 }); ball(.0025, .0255, .0122, .003, { c: 0x111111, n: 8, n2: 6 }); hit('spinner', [-.035, 0, -.035], [.035, .04, .035], { in: 'shelf' }); });
  node('cars', .115, y, .05, () => { const car = (x, z, r, c, c2, tall) => at(x, y, z, r, () => { box(0, .008, 0, .06, .014, .026, { c, g: .6, b: .003 }); box(-.004, .022, 0, .036, tall, .022, { c: c2, g: .7, b: .003 }); for (const a of [-.019, .019]) for (const b of [-.013, .013]) { const g = new T.CylinderGeometry(.008, .008, .006, 12); g.rotateX(PI / 2); at(a, .008, b, 0, () => geo(g, { c: 0x101012 })); } }); car(.105, .03, .3, 0x16171a, 0x222329, .016); car(.135, .075, -.35, 0xb9242c, 0x17181b, .009); }, { occ: false });
  hit('cars', [.06, 1.31, .0], [.175, 1.36, .11], { in: 'shelf' });
  at(.215, y, -.01, -.15, () => { const g = new T.CylinderGeometry(.055, .055, .035, 32); g.rotateX(PI / 2); box(0, 0, 0, .06, .012, .035, { c: 0xe9e4d2 }); at(0, .058, 0, 0, () => geo(g, { c: 0xe9e4d2, g: .4 })); at(0, .058, .0182, 0, () => geo(new T.CircleGeometry(.049, 32), { m: 'decal', dec: 'alarm', g: .3 }));
    for (const [n, l, w] of [['ah', .024, .004], ['am', .036, .0028]]) node(n, 0, .058, .02, () => box(0, .056, .02, w, l, .001, { c: 0x202024, seg: 1 }), { occ: false }); });
  hit('alarm', [.155, 1.31, -.04], [.275, 1.43, .03], { in: 'shelf' });
  // lamp shelf (1.58 m)
  y = 1.6; at(-.245, y, .06, 0, () => { lathe(0, 0, 0, [[0, 0], [.018, 0], [.019, .06], [.012, .075], [.01, .09], [0, .09]], { c: 0x3f7fc4, g: .4 }); cyl(0, .085, 0, .01, .03, { c: WHITE }); });
  cyl(-.165, y, -.02, .034, .085, { c: 0xe0832a, g: .3 }); for (let i = 0; i < 5; i++) rod([-.165 + rr(-.015, .015), y + .07, -.02], [-.165 + rr(-.04, .04), y + rr(.14, .18), -.02 + rr(-.03, .03)], .005, { c: [0x1c1c1f, 0xc2272d, 0x8a8d92][i % 3], n: 6 });
  lathe(-.085, y, -.03, [[0, 0], [.028, 0], [.036, .06], [.038, .062], [.036, .068], [0, .069]], { c: 0xe9e9ea }); at(-.12, y + .014, .08, 0, () => { const g = new T.TorusGeometry(.03, .011, 8, 24); g.rotateX(PI / 2); geo(g, { c: 0x1c6b4a, g: .4 }); });
  box(.0, y, .06, .07, .022, .035, { c: 0xe4e6e9, g: .4 }); { const g = new T.CylinderGeometry(.01, .01, .035, 12); g.rotateZ(PI / 2); at(-.05, y + .01, .1, 0, () => geo(g, { c: 0x17181d })); }
  at(.09, y, .02, 0, () => { soft(0, .04, 0, .08, .085, .065, .5, { c: 0xf4f4f3, g: .35, ey: .5 }); tube([[0, .08, -.01], [.002, .13, -.012], [-.005, .18, -.01], [.02, .215, .0]], .005, { c: 0xf4f4f3, n: 20 }); at(.035, .222, .0, 0, () => cyl(0, 0, 0, .042, .009, { c: 0xf6f6f5, g: .3, n: 28 }), .1, .15); });
  hit('study', [.04, 1.6, -.04], [.18, 1.84, .07], { in: 'shelf' });
  at(.215, y, -.02, -.15, () => { at(0, .058, .012, 0, () => { box(0, -.055, 0, .085, .11, .002, { c: 0xf4f4f2 }); at(0, .003, .0015, 0, () => decal('cal', .082, .1)); }, -.22); at(0, .055, -.02, PI, () => box(0, -.055, 0, .085, .11, .002, { c: 0xeeeeea }), -.22); });
  hit('calendar', [.17, 1.6, -.06], [.27, 1.73, .03], { in: 'shelf' });
  // on top: briefcase and first aid box
  y = 1.88; at(-.02, y, .0, 0, () => { node('case', 0, 0, 0, () => { box(0, .002, 0, .46, .1, .3, { c: 0x1c1d21, g: .35, b: .012 }); box(0, .048, 0, .466, .008, .306, { c: 0xcfd2c4, g: .5 }); tube([[-.06, .05, .155], [-.05, .05, .175], [.05, .05, .175], [.06, .05, .155]], .007, { c: BLACK, n: 16 }); for (const x of [-.14, .14]) box(x, .04, .152, .03, .02, .006, { c: CHROME, g: .7 }); }); hit('case', [-.24, 0, -.15], [.24, .11, .19]);
    box(.02, .102, -.02, .22, .11, .17, { c: 0xf2f2f3, g: .35, b: .012 }); box(.02, .165, .067, .036, .042, .006, { c: 0xd4212b, g: .4, b: .002 }); });
}));
tag('s1', () => using({ mat: 'glow', occ: false }, () => at(3.24 + .09 + .035, 1.6 + .2205, .2, 0, () => { const g = new T.CylinderGeometry(.036, .036, .002, 24); geo(g, { c: 0xffffff, g: 9 / 255 }); }, .1, .15)));

// microphone on its arm
tag('mic', () => { const A = [2.86, .76, .5], m = [3.28, 1.24, .62], C = { c: 0x17181c, g: .35 };
  box(2.72, .72, .5, .05, .06, .05, C); tube([[2.72, .78, .5], [2.72, .86, .5]], .011, C);
  for (const o of [-.012, .012]) { rod([2.72 + o, .86, .5], [2.8 + o, 1.28, .48], .006, C); rod([2.8, 1.28 + o, .48], [3.18, 1.2 + o, .62], .006, C); }
  ball(2.8, 1.28, .48, .016, C); ball(3.18, 1.2, .62, .014, C); tube([[2.8, 1.29, .48], [2.92, 1.35, .53], [3.08, 1.31, .6], [3.2, 1.2, .64], [3.17, 1.0, .72], [3.12, .8, .8], [3.05, .4, .75], [3.0, .02, .6]], .0035, { ...C, n: 60 });
  at(3.23, 1.2, .64, -.4, () => { cyl(0, -.09, 0, .022, .1, { c: 0x3b3e45, g: .7 }); soft(0, .05, 0, .075, .1, .075, .9, { c: 0x131417, n: 18, n2: 12 }); at(0, 0, 0, 0, () => geo(new T.TorusGeometry(.045, .004, 6, 24), { ...C })); at(0, .04, .075, 0, () => { geo(new T.TorusGeometry(.062, .004, 6, 30), C); const d = new T.CircleGeometry(.062, 30); geo(d, { c: 0x1b1c20, two: 1 }); }); rod([0, -.02, .02], [0, -.02, .075], .003, C); });
  hit('mic', [3.13, 1.08, .55], [3.33, 1.33, .78]);
});

// ---------- aquarium table, stool, bag ----------
tag('base', () => {
  at(3.46, 0, 1.0, 0, () => {
    box(0, .665, 0, .52, .05, .72, { c: 0xf0f0f1, g: .08, b: .012 }); box(0, .6, 0, .48, .065, .68, { c: 0x201a1c, g: .3 });
    for (const zz of [-.29, .29]) { for (const [a, b] of [[-1, 1], [1, -1]]) { const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10; p.push([a * .2 * Math.cos(t * PI) + b * .0, .6 * (1 - t) + .01, zz]); } for (let i = 0; i < 10; i++) { const A = p[i], B = p[i + 1]; const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); at((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, zz, 0, () => box(0, -l / 2 - .004, 0, .045, l + .008, .035, { c: 0x201a1c, g: .35 }), 0, Math.atan2(-dx, dy) + (dy < 0 ? PI : 0)); } } }
    box(0, .14, 0, .34, .015, .58, { c: 0x2a2224, g: .2 }); box(.0, .155, .05, .22, .06, .3, { c: 0x27323a, cs: { top: 0x3c5764 } }); box(0, .215, .06, .2, .012, .26, { c: 0xf2f4f7 });
  });
  // the tank
  at(3.55, .717, .93, 0, () => {
    const w = .25, d = .42, h = .29;
    box(0, 0, 0, w + .01, .008, d + .01, { c: 0x0e2f2c, g: .4 });
    patch(12, 20, (s, t) => [(.5 - s) * (w - .012) * -1, .034 + .012 * Math.sin(s * 5 + t * 7) + .006 * Math.sin(t * 23 + s * 9), (.5 - t) * (d - .012)], { cf: () => [0x2b2a25, 0x3a372c, 0x1f1f1c, 0x4a4530][Math.floor(rnd() * 4)] });
    for (let i = 0; i < 70; i++) soft(rr(-.11, .11), .045 + rr(-.004, .008), rr(-.195, .195), rr(.006, .02), rr(.006, .013), rr(.006, .02), .9, { c: [0xe6cf7a, 0xd9b85a, 0x8d8468, 0xf0e6bd][i % 4], n: 6, n2: 4 });
    face(V(w / 2 - .008, .01, -d / 2 + .006), V(0, 0, d - .012), V(0, .272, 0), { c: 0x33444c, two: 1 }); face(V(w / 2 - .008, .01, -d / 2 + .006), V(0, 0, d - .012), V(0, .272, 0), { c: 0x33444c });
    box(0, .009, 0, w - .014, .026, d - .014, { c: 0x2a2822, skip: ['bottom', 'top'] });
    // driftwood
    const w1 = { c: 0x3b2a22, n: 14 }; tube([[.02, .04, .0], [.0, .12, .01], [.02, .2, -.01], [.01, .235, -.02]], .014, w1); tube([[.01, .15, 0], [.0, .165, .06], [.02, .2, .12]], .007, w1); tube([[.01, .15, 0], [.0, .16, -.06], [.0, .165, -.1]], .007, w1); tube([[.0, .06, .02], [-.04, .05, .07]], .01, w1);
    const weed = (x, z, h2, n, c) => { for (let i = 0; i < n; i++) { const a = i * 2.4, y = .05 + h2 * (i / n), r = .032 * (1 - .4 * i / n); at(x, y, z, a, () => patch(2, 4, (s, t) => [(s - .5) * .03 * Math.sin(PI * Math.min(1, t * .85 + .12)), t * .024 + .008 * Math.sin(t * 3), t * r], { c, two: 1 })); } rod([x, .04, z], [x, .05 + h2, z], .002, { c: 0x6a9a3a, n: 5 }); };
    weed(-.03, .1, .1, 13, 0x8fd23a); weed(.04, -.13, .13, 15, 0xa8dc48); weed(-.07, -.04, .05, 8, 0x79bf35);
    soft(-.05, .06, .15, .05, .04, .05, .9, { c: 0xd9b468, n: 12, n2: 8 }); soft(.05, .055, .16, .06, .035, .04, .9, { c: 0xcfa24e, n: 12, n2: 8 }); soft(-.06, .055, -.12, .055, .03, .04, .9, { c: 0xe4c98a, n: 12, n2: 8 });
    for (const [x, y, z] of [[-.118, .14, -.15], [-.119, .2, .11]]) node('snail' + (z > 0 ? 1 : 2), x, y, z, () => { soft(x, y, z, .012, .02, .016, .9, { c: 0x2c2620, g: .5, n: 10, n2: 8 }); soft(x - .003, y - .012, z, .005, .02, .009, .9, { c: 0x6a5a44, n: 8, n2: 6 }); }, { occ: false });
    using({ occ: false }, () => { for (const [n, len, ht, c, c2] of [['fishW', .052, .034, 0xf3f3f6, 0xffffff], ['fishS', .036, .013, 0x6a8a6a, 0x2f4a3a]]) node(n, 0, .15, 0, () => { // looks along +z
      soft(0, .15, 0, ht * .5, ht, len, .95, { cf: (p) => n === 'fishS' && Math.abs((p.y * 900) % 6) < 2.4 ? c2 : c, g: .3, n: 16, n2: 12 });
      for (const s of [-1, 1]) { ball(s * ht * .2, .15 + ht * .12, len * .33, .003, { c: 0x111114, n: 6, n2: 5 }); at(s * ht * .22, .147, len * .08, s * .9, () => patch(1, 2, (a, t) => [0, (a - .5) * .008, -t * .012], { c, two: 1 })); }
      patch(1, 4, (a, t) => [0, .15 + ht * .4 + a * ht * .35 * Math.sin(t * PI), (t - .5) * len * .5], { c, two: 1 }); });
      for (const [n, len, ht, c] of [['tailW', .052, .034, 0xf3f3f6], ['tailS', .036, .013, 0x9ab08a]]) node(n, 0, .15, -len * .44, () => patch(2, 3, (a, t) => [0, .15 + (a - .5) * ht * (.3 + t * .9), -len * .44 - t * len * .34], { c, two: 1 })); });
    box(0, h + .004, 0, .05, .012, d * .86, { c: 0xe8ebef });
    box(0, h + .017, 0, w + .02, .004, d + .02, { m: 'glass', c: 0xdfe8f2, g: .25 });
    hit('tank', [-.13, 0, -.22], [.13, h + .02, .22]);
    using({ mat: 'glow', occ: false }, () => { face(V(-.02, h + .003, .17), V(0, 0, -.34), V(.04, 0, 0), { c: 0xffffff, g: 5 / 255 }); });
    using({ mat: 'water', occ: false }, () => { box(0, .01, 0, w - .008, .228, d - .008, { c: 0x9fc8d8, g: .16, skip: ['bottom', 'back'] }); });
    using({ mat: 'glass', occ: false }, () => { box(0, .006, 0, w, h, d, { c: 0xcfe6ea, g: .1, skip: ['top', 'bottom'] }); for (const a of [-1, 1]) for (const b of [-1, 1]) box(a * w / 2, .006, b * d / 2, .006, h, .006, { c: 0x7fc4b8, g: .55, seg: 1 }); });
  });
  // pothos in a white pot, between shelf and tank
  node('plant', 3.6, .717, .69, () => at(3.6, .717, .69, 0, () => { lathe(0, 0, 0, [[0, 0], [.04, 0], [.05, .09], [.045, .09], [.042, .07], [0, .07]], { c: 0xeceae4, g: .3 }); for (let i = 0; i < 46; i++) { const a = i * 2.4, el = rr(.15, 1.25), r = rr(.06, .15), x = Math.cos(a) * r * Math.sin(el) * .8 - .02, y = .1 + r * Math.cos(el) * 1.5, z = Math.sin(a) * r * Math.sin(el) * .75; at(x, y, z, -a + PI / 2 + rr(-.4, .4), () => patch(2, 4, (s, t) => { const w = .042 * Math.sin(PI * Math.pow(t, .75)); return [(s - .5) * w, .012 * Math.sin(t * PI) - Math.abs(s - .5) * -.012, (t - .3) * .062]; }, { cf: (p) => Math.abs(p.x) < .002 ? 0xb9cf4e : rnd() > .35 ? 0x3f8a38 : 0xa5c545, two: 1, g: .15 }), rr(.0, .7)); } }), {});
  hit('plant', [3.48, .72, .57], [3.73, 1.0, .74]);
  // crystal lamp
  at(3.6, .717, 1.24, 0, () => {
    lathe(0, 0, 0, [[0, 0], [.055, 0], [.055, .012], [.04, .022], [.036, .035], [.018, .05], [.012, .07], [0, .07]], { c: 0x9a8560, g: .75, n: 24 }); ball(0, .083, 0, .016, { c: 0xe8ecf2, g: .9 });
    for (const s of [-1, 1]) tube([[0, .095, 0], [0, .13, s * .028], [0, .175, s * .034], [0, .22, s * .012], [0, .245, 0]], .0055, { c: BRASS, g: .8, n: 20 });
    for (let i = 0; i < 4; i++) soft(0, .205 - i * .018, 0, .009, .013, .009, .9, { c: 0xe9eef6, g: .9, n: 8, n2: 6 });
    for (let j = 0; j < 5; j++) { const el = .35 + j * .45, r = .055, n = Math.max(5, Math.round(16 * Math.sin(Math.min(el, 1.6)))); for (let i = 0; i < n; i++) { const a = (i + j * .5) / n * PI * 2; at(Math.cos(a) * r * Math.sin(el), .3 - Math.cos(el) * r, Math.sin(a) * r * Math.sin(el), 0, () => { const g = new T.TorusGeometry(.0095, .0022, 5, 10); g.lookAt(V(Math.cos(a) * Math.sin(el), -Math.cos(el), Math.sin(a) * Math.sin(el))); using({ occ: false }, () => geo(g, { c: 0xc9b48a, g: .9 })); }); } }
    hit('lamp', [-.07, 0, -.07], [.07, .37, .07]);
  });
  using({ mat: 'glow', occ: false }, () => ball(3.6, 1.015, 1.24, .038, { c: 0xffffff, g: 4 / 255 }));
  // bottles and the cap with keys
  at(3.29, .717, .69, 0, () => { lathe(0, 0, 0, [[0, 0], [.03, 0], [.032, .01], [.032, .1], [.026, .14], [.013, .17], [0, .17]], { c: 0xf2a21c, g: .55 }); at(0, .06, 0, -PI / 2, () => geo(new T.CylinderGeometry(.0328, .0328, .06, 18, 1, true), { m: 'decal', dec: 'mango', g: .3 })); cyl(0, .17, 0, .014, .016, { c: 0xf3c21e }); hit('juice', [-.035, 0, -.035], [.035, .19, .035]); });
  at(3.33, .717, 1.235, -.5, () => { const g = new T.SphereGeometry(.085, 24, 10, 0, PI * 2, 0, PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), p.getY(i) * 1.05, p.getZ(i) * 1.12); g.computeVertexNormals(); node('cap', 0, 0, 0, () => { geo(g, { c: 0x202126, two: 1 }); patch(14, 4, (s, t) => { const a = (s - .5) * 2.1; return [Math.sin(a) * (.084 + t * .012), .012 - t * .012 + .012 * Math.cos(a * 1.4) * t, Math.cos(a) * (.09 + t * .075)]; }, { c: 0x1a1b1f, two: 1 }); ball(0, .09, 0, .006, { c: 0x202126 }); }); hit('cap', [-.09, 0, -.09], [.09, .1, .18]); });
  // red stool with a folder of papers, and the backpack
  at(2.93, 0, .86, .2, () => {
    lathe(0, .4, 0, [[0, .03], [.13, .03], [.145, .02], [.15, 0], [.14, 0], [.13, .012], [0, .012]], { c: 0xc81e26, g: .35, n: 28 }); at(0, .4315, 0, 0, () => { const g = new T.CircleGeometry(.128, 28); g.rotateX(-PI / 2); geo(g, { m: 'decal', dec: 'stool', g: .3 }); });
    for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; at(0, 0, 0, a, () => { const g = new T.BoxGeometry(.09, .4, .022, 1, 6, 1), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = p.getY(k) / .4 + .5; p.setXYZ(k, p.getX(k) * (1 + .15 * (1 - t)), t * .41, p.getZ(k) + .17 - t * .045); } g.computeVertexNormals(); geo(g, { c: 0xc81e26, g: .35 }); }); }
    at(.01, .433, .0, -.35, () => { box(0, 0, 0, .23, .012, .3, { c: 0x2f64ad, g: .3 }); box(.004, .012, 0, .215, .02, .29, { c: 0xf0eee8 }); box(0, .032, 0, .225, .003, .295, { c: 0xdfe6ee, g: .4 }); }); hit('folder', [-.16, .4, -.17], [.16, .48, .17]);
  });
  at(2.78, 0, 1.28, -.2, () => { soft(0, .22, 0, .3, .44, .19, .42, { c: 0x202126, g: .04, ey: .5 }); soft(0, .15, .085, .24, .22, .08, .4, { c: 0x26282e, ey: .4 }); box(0, .3, .1, .012, .11, .003, { c: 0x9fa3aa, g: .5 }); tube([[-.04, .44, -.02], [-.03, .48, -.02], [.03, .48, -.02], [.04, .44, -.02]], .008, { c: 0x17181c, n: 12 }); hit('bag', [-.15, 0, -.1], [.15, .46, .13]); });
});

// ---------- bed wall ----------
tag('w2', () => {
  for (const [k, z, y, w, h] of [['cactus', .66, 1.24, .085, .104], ['heart', .8, 1.36, .075, .075], ['blocks', 1.13, 1.19, .1, .07]]) at(W - .0025, y, z, -PI / 2, () => decal(k, w, h, { m: 'decalA' }));
  at(W - .0025, 1.22, .95, -PI / 2, () => photo('ball', .095, .095, { m: 'photoA' })); hit('stickers', [W - .02, 1.12, .6], [W, 1.42, 1.2]);
  at(W - .013, 1.74, 1.98, -PI / 2, () => { const w = .62, h = .47, f = .045; box(0, -h / 2, 0, w, h, .02, { c: 0x17181c, g: .3, skip: ['front'] }); for (const s of [-1, 1]) { box(s * (w / 2 - f / 2), -h / 2, .013, f, h, .026, { c: 0x1a191b, g: .4 }); box(0, s > 0 ? h / 2 - f : -h / 2, .013, w - 2 * f, f, .026, { c: 0x1a191b, g: .4 }); } at(0, 0, .011, 0, () => { box(0, -h / 2 + f, -.003, w - 2 * f, h - 2 * f, .003, { c: 0x141518 }); at(0, 0, .002, 0, () => decal('paint', w - .15, h - .15, { g: .15, dens: .01 })); }); hit('painting', [-.31, -.24, 0], [.31, .24, .04]); });
  at(W - .001, 2.24, 2.1, -PI / 2, () => { // double wall lamp
    box(0, -.05, .008, .27, .085, .016, { c: 0xe9e4d6, g: .5 }); box(0, -.038, .02, .24, .06, .008, { c: 0xc79a3c, g: .9 });
    for (const s of [-1, 1]) { tube([[s * .06, -.01, .02], [s * .1, -.03, .06], [s * .1, .0, .1], [s * .1, .07, .1]], .009, { c: 0xe8ecf0, g: .9, n: 18 }); ball(s * .1, .075, .1, .014, { c: 0xe8ecf0, g: .9 }); cyl(s * .1, .085, .1, .012, .03, { c: 0xc79a3c, g: .8 }); at(s * .1, .115, .1, 0, () => { const t = new T.TorusGeometry(.052, .0035, 6, 28); t.rotateX(PI / 2); geo(t, { c: 0xc79a3c, g: .9 }); }); soft(s * .1, -.06, .1, .014, .03, .014, .9, { c: 0xeef2f8, g: .95, n: 8, n2: 6 }); }
    hit('sconce', [-.17, -.1, 0], [.17, .28, .17]);
    using({ mat: 'glow', occ: false }, () => { for (const s of [-1, 1]) lathe(s * .1, .115, .1, [[.052, 0], [.041, .125]], { c: 0xffffff, g: 2 / 255, n: 28, two: 1 }); });
  });
});
// bed
tag('base', () => {
  const Z0 = 2.22, Z1 = 4.22, X0 = 1.3, X1 = 3.48, cz = (Z0 + Z1) / 2, HW = { m: 'honey', c: 0xc79c82, g: .4 };
  box((X0 + X1) / 2, .02, cz, X1 - X0, .38, Z1 - Z0, { ...HW, rot: 1, b: .012 });
  box((X0 + X1) / 2, 0, cz, X1 - X0 - .06, .03, Z1 - Z0 - .06, { c: 0x2a1a12 });
  for (let i = 0; i < 3; i++) node('drawer' + i, X0 + .36 + i * .72, 0, Z0, () => { const x = X0 + .36 + i * .72; box(x, .09, Z0 - .003, .62, .24, .022, { m: 'honey', c: 0xc09478, g: .45, rot: 1 }); box(x, .1, Z0 + .22, .56, .16, .42, { m: 'honey', c: 0x94705c, skip: ['top', 'front'] }); for (const s of [-1, 1]) tube([[x + s * .15 - .04, .22, Z0 - .014], [x + s * .15 - .03, .215, Z0 - .035], [x + s * .15 + .03, .215, Z0 - .035], [x + s * .15 + .04, .22, Z0 - .014]], .005, { c: CHROME, g: .8, n: 12 }); soft(x, .23, Z0 + .2, .5, .1, .34, .4, { c: [0x7d8f78, 0xc9a9ad, 0x5a6f96][i] }); hit('drawer' + i, [x - .31, .09, Z0 - .05], [x + .31, .33, Z0 + .02]); }, {});
  for (let i = 0; i < 3; i++) box(X0 - .006, .1 + i * .075, cz, .012, .018, 1.6, { m: 'honey', c: 0x8c6650, g: .4 });
  box(W - .14, .0, cz + .02, .25, .52, 2.08, { ...HW, back: 'right' });
  tag('s2', () => {
  // headboard with its shelf
  const hx = W - .14; box(W - .02, 0, cz + .02, .03, 1.1, 2.08, { ...HW, c: 0xd6ab90 });  box(hx - .005, .74, cz + .02, .27, .025, 2.08, HW); for (const z of [Z0 - .01, cz - .33, cz + .35, Z1 + .05]) box(hx, .52, z, .24, .22, .025, HW);
  box(W - .03, 1.07, cz + .02, .06, .05, 2.12, HW); for (const z of [Z0 - .02, Z1 + .06]) box(W - .03, .765, z, .05, .31, .04, HW);
  for (let i = 0; i < 3; i++) for (const s of [0, 1]) rod([W - .04, .84 + i * .07, s ? cz + .42 : cz - .9], [W - .04, .84 + i * .07, s ? cz + .85 : cz - .28], .006, { ...HW, c: 0xffe0c4 });
  rod([W - .04, .8, cz - .2], [W - .04, 1.04, cz + .08], .006, { ...HW, c: 0xffe0c4 }); rod([W - .04, 1.04, cz + .08], [W - .04, .8, cz + .34], .006, { ...HW, c: 0xffe0c4 });
  });
  // mattress and sheet
  const sh = { m: 'sheet', c: 0xffffff, g: .01 };
  box((X0 + X1) / 2 - .005, .385, cz, X1 - X0 + .02, .185, Z1 - Z0 + .03, { ...sh, b: .045 });
  patch(60, 3, (s, t) => { const x = X0 + (X1 - X0) * (1 - s) * .985, d = .015 * Math.sin(s * 40) * (1 - t); return [x, .37 + .1 * t + .012 * Math.sin(s * 17) * (1 - t), Z0 - .018 - d * .4 - .004]; }, { ...sh, two: 1, uvf: (s, t) => [s * 2, t * .12] });
  // pillows, folded blanket and bolster, all tidy
  const pil = { ...sh, n: 36, n2: 18, flat: 1, wob: (x, y, z) => [0, .12 * Math.sin(x * 4 + z * 3) * (1 - x * x) * (1 - z * z), 0] };
  at(3.2, .625, 2.72, .04, () => { node('pillow', 0, 0, 0, () => soft(0, 0, 0, .42, .15, .66, .5, { ...pil, g: .01 }), {}); hit('pillow', [-.21, -.05, -.33], [.21, .1, .33]); }, 0, .14); at(3.2, .625, 3.5, -.03, () => soft(0, 0, 0, .42, .15, .66, .5, pil), 0, .14);
  at(2.4, .66, 4.03, 0, () => { const g = new T.CylinderGeometry(1, 1, 1, 30, 24), p = g.attributes.position, uv = g.attributes.uv; g.rotateZ(PI / 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x), 9))); p.setXYZ(i, p.getX(i) * 1.15, p.getY(i) * .125 * (.3 + .7 * e), p.getZ(i) * .14 * (.3 + .7 * e)); uv.setXY(i, 1 - uv.getY(i), uv.getX(i)); } g.computeVertexNormals(); geo(g, { m: 'decal', dec: 'bolster', l: .15 }); hit('bolster', [-.58, -.12, -.14], [.58, .14, .14]); });
  at(1.72, .572, 3.1, 0, () => { const c = 0xe0d3d6; for (let i = 0; i < 3; i++) soft(rr(-.005, .005), .032 + i * .056, 0, .52 - i * .012, .066, 1.35 - i * .03, .14, { c, n: 60, n2: 24, ey: .5, wob: (x, y, z) => [0, .05 * Math.sin(x * 3 + z * 4 + i * 2) * (1 - z * z), 0] }); hit('blanket', [-.25, 0, -.67], [.25, .21, .67]); });
  // remote on the bed
  at(2.42, .5775, 2.62, .5, () => { node('remote', 0, 0, 0, () => { box(0, 0, 0, .044, .016, .165, { c: 0x17181c, g: .35, b: .004 }); face(V(-.02, .0166, .079), V(.04, 0, 0), V(0, 0, -.158), { m: 'decal', uv: duv('remote'), g: .2 }); }); hit('remote', [-.035, 0, -.095], [.035, .04, .095]); });
});
// headboard things
tag('s2', () => {
  const y = .766, x = W - .14; at(x, y, 4.0, 0, () => { lathe(0, 0, 0, [[0, 0], [.05, 0], [.045, .012], [.02, .025], [0, .025]], { c: 0xf4f3f0, g: .5 }); tube([[0, .03, -.085], [0, .035, -.05], [0, .025, 0], [0, .035, .05], [0, .03, .085]].map(p => [p[0], p[1] + Math.abs(p[2]) * .9, p[2]]), .016, { c: 0xf4f3f0, g: .5, n: 24 }); soft(0, .075, 0, .075, .075, .1, .9, { c: 0xd61f2a, g: .6 });
    for (let i = 0; i < 44; i++) { const a = i * 2.4, el = rr(.1, 1.2), len = rr(.09, .16); at(0, .11, 0, a, () => patch(2, 5, (s, t) => { const q = len * t; return [(s - .5) * .016 * Math.sin(PI * (t * .9 + .08)), q * Math.cos(el) * (1 - .35 * t * t) , q * Math.sin(el) + .02 * t * t]; }, { cf: p => Math.abs(p.x) > .004 ? 0xcfd9b8 : 0x3d6b3a, two: 1 })); } hit('vase', [-.1, 0, -.12], [.1, .26, .12]); });
  at(x, y, 3.62, .0, () => { box(0, 0, 0, .11, .075, .22, { c: 0xf3f2f0, dec: { left: 'tissue' }, g: .15 }); node('tissue', 0, .075, 0, () => at(0, .075, 0, 0, () => patch(8, 6, (s, t) => { const a = s * PI * 2; return [Math.cos(a) * (.012 + t * .035), t * (.055 + .02 * Math.sin(a * 2)), Math.sin(a) * (.03 + t * .02 + .01 * Math.sin(a * 3))]; }, { c: 0xffffff, two: 1 }))); hit('tissue', [-.06, 0, -.11], [.06, .15, .11]); });
  at(x, y, 3.2, 0, () => { lathe(0, 0, 0, [[0, 0], [.044, 0], [.05, .015], [.05, .2], [.042, .25], [.016, .31], [.016, .325], [0, .325]], { c: 0x2c9a4b, g: .7, n: 24 }); at(0, .15, 0, -PI / 2, () => geo(new T.CylinderGeometry(.0508, .0508, .075, 24, 1, true), { m: 'decal', dec: 'lemon', g: .3 })); cyl(0, .325, 0, .017, .02, { c: 0xf0a81f }); hit('soda', [-.055, 0, -.055], [.055, .35, .055]); });
  at(x + .02, y, 2.75, 0, () => { using({ mat: 'glass', occ: false }, () => { cyl(0, 0, 0, .036, .085, { open: 1, c: 0xe9f2f5, g: .28, n: 20 }); cyl(0, 0, 0, .036, .006, { c: 0xe9f2f5, g: .5, n: 20 }); }); cyl(.01, 0, .09, .013, .08, { c: 0x17181c, g: .5 }); cyl(-.03, 0, -.1, .024, .03, { c: 0x2c56b4, g: .3 }); });
  at(x - .02, y, 2.45, .2, () => { box(0, 0, 0, .09, .002, .055, { c: 0xf2f1ec }); });
});

// ---------- wardrobe wall ----------
tag('w4', () => {
  const D0 = { m: 'wood', c: 0xffffff, g: .4 };
  using({ big: true }, () => { at(0, 0, 3.62, PI / 2, () => { // local x runs toward -z, front faces the bed
    const w = 1.46, d = .54, h = 1.92; push(0, 0, d / 2);
    box(-w / 2 + .012, 0, 0, .024, h, d, D0); box(w / 2 - .012, 0, 0, .024, h, d, D0); box(0, 0, -d / 2 + .008, w - .05, h, .016, { ...D0, c: 0xc0a090 }); box(0, 0, 0, w - .05, .07, d - .03, D0); box(0, h - .03, 0, w - .05, .03, d - .02, D0); box(w / 6, .07, -.01, .02, h - .1, d - .08, { ...D0, c: 0xc0a090 });
    box(0, h, .01, w + .07, .035, d + .05, { ...D0, rot: 1 }); box(0, h + .035, .015, w + .11, .03, d + .08, { ...D0, rot: 1 });
    const dw = (w - .02) / 3; for (let i = 0; i < 3; i++) { const cx = -w / 2 + .01 + dw * (i + .5), hinge = i === 2 ? cx + dw / 2 : cx - dw / 2;
      if (i === 1) continue; const wide = i === 0 ? 2 : 1, c0 = i === 0 ? cx + dw / 2 : cx;
      if (i === 0) for (const k of [0, 1]) { const c = cx + k * dw, hx2 = k ? c + dw / 2 : c - dw / 2; doorLeaf('wd' + k, c, k ? 1 : -1, hx2); } else doorLeaf('wd2', cx, 1, cx + dw / 2);
    }
    function doorLeaf(name, c, side, hx2) { node(name, hx2, 0, d / 2, () => { const z = d / 2 + .008; box(c, .075, z, dw - .006, h - .11, .02, { ...D0, g: .45 }); for (let k = 0; k < 3; k++) box(c - .05 + k * .04, .95 + k * .05, z + .0105, .006, .75 - k * .12, .003, { m: 'wood', c: 0x8a6a60, g: .3, seg: 1 }); for (const [a, b] of [[-.09, .78], [.02, .82], [-.06, .66], [.05, .69]]) { box(c + a + .03, b, z + .011, .085, .085, .004, { m: 'wood', c: 0xd8b0a0, g: .5, seg: 1 }); box(c + a + .03, b + .015, z + .0135, .055, .055, .004, { m: 'wood', c: 0xa88070, g: .5, seg: 1 }); } box(c - side * (dw / 2 - .035), .93, z + .02, .022, .13, .025, { m: 'wood', c: 0xffd0c0, g: .6, b: .006 }); }, { door: true }); }
    // what is inside: sneakers, t-shirts, panjabis and pyjamas
    using({ scene: 1 }, () => {
      const lx = -w / 6 * 1.0 - .08, wl = 1.46 * 2 / 3 - .06; box(lx - .0, .5, 0, wl, .018, d - .08, { ...D0, c: 0xc0a090, rot: 1 }); box(lx, .82, 0, wl, .018, d - .08, { ...D0, c: 0xc0a090, rot: 1 });
      rod([-w / 2 + .03, 1.76, 0], [w / 6 - .01, 1.76, 0], .011, { c: CHROME, g: .8 });
      const cols = [0xf3f1ea, 0x1f2a4a, 0x7c2230, 0xe9e2cf, 0x1c5a52, 0x24252b, 0xd8c7a0, 0x3a5fa8, 0xf5f5f5];
      for (let i = 0; i < 9; i++) at(-w / 2 + .1 + i * .098, 0, .02, PI / 2 - .25, () => { const c = cols[i], len = i < 5 ? .82 : .6, y1 = 1.68; tube([[0, 1.76, 0], [0, 1.79, .01], [0, 1.77, .025], [0, 1.72, 0]], .003, { c: CHROME, n: 10 }); rod([-.16, y1 - .03, 0], [0, y1 + .02, 0], .006, { c: 0xb98a58 }); rod([.16, y1 - .03, 0], [0, y1 + .02, 0], .006, { c: 0xb98a58 });
        const g = new T.CylinderGeometry(1, 1, 1, 26, 10, true), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.atan2(p.getZ(k), p.getX(k)), t = p.getY(k) + .5, ww = t > .9 ? .2 - (t - .9) * 1.2 : .19 + .02 * (1 - t); p.setXYZ(k, Math.cos(a) * ww, y1 + .02 - (1 - t) * len - (t > .9 ? Math.abs(Math.cos(a)) * .03 : 0), Math.sin(a) * (.022 + .008 * Math.sin(a * 4 + i)) * (t > .97 ? .6 : 1)); } g.computeVertexNormals(); geo(g, { c, two: 1 });
        if (i < 5) { box(0, y1 - .24, .028, .022, .22, .003, { c: [0xc9a24a, 0xd9c27a, 0xe0b85a, 0x9a7a3a, 0xd9c27a][i], seg: 1 }); } });
      for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) box(-w / 2 + .15 + c * .235, .838 + i * .026 - (0), .02, .2, .025, .3, { c: cols[(c * 3 + i * 2) % 9], b: .008 }); // folded t-shirts
      const shoe = (x, y, z, c, c2, ry = 0) => at(x, y, z, ry, () => { for (const s of [-.045, .045]) at(s, 0, 0, 0, () => { soft(0, .014, 0, .078, .028, .25, .5, { c: 0xf4f3ef, n: 22, n2: 8, ey: .5 }); soft(0, .045, .045, .068, .06, .14, .75, { c, g: .15, n: 20, n2: 10 }); soft(0, .062, -.055, .068, .085, .12, .6, { c, g: .15, n: 20, n2: 10 }); soft(0, .1, -.055, .045, .012, .085, .8, { c: 0x26262a, n: 14, n2: 6 }); for (const q of [-1, 1]) box(q * .0345, .038, -.0, .002, .022, .07, { c: c2, seg: 1 }); for (let i = 0; i < 4; i++) box(0, .073 + i * .0055, .055 - i * .021, .034, .004, .006, { c: 0xffffff, seg: 1 }); }); });
      shoe(-w / 2 + .15, .518, .08, 0xf4f4f2, 0xdb2777, .15); shoe(-w / 2 + .39, .518, .08, 0x1d1e24, 0x7c3aed, 0); shoe(-w / 2 + .63, .518, .08, 0xe5484d, 0xffffff, -.1); shoe(-w / 2 + .85, .518, .08, 0x2563eb, 0xf4f4f2, -.15);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) at(-w / 2 + .24 + i * .4, .072 + j * .125, .05, (i + j) % 2 * .05, () => { box(0, 0, 0, .34, .1, .23, { c: 0x15152a, dec: { front: 'shoebox' } }); box(0, .1, 0, .348, .022, .238, { c: 0x7c3aed, g: .2 }); });
      box(w / 3, .62, 0, w / 3 - .05, .018, d - .08, { ...D0, c: 0xc0a090, rot: 1 }); box(w / 3, 1.2, 0, w / 3 - .05, .018, d - .08, { ...D0, c: 0xc0a090, rot: 1 });
      for (const [yy, n] of [[.638, 8], [1.218, 7], [.072, 6]]) for (let i = 0; i < n; i++) soft(w / 3 + rr(-.01, .01), yy + .02 + i * .044, .02, .36, .05, .34, .25, { c: [0xf0ece2, 0x8d99ae, 0x2c3a5a, 0xc7b299, 0x6b7f6a, 0xe8d9d9][(i + n) % 6], n: 36, n2: 16 }); // pyjamas
    });
    hit('wardrobe', [-w / 2, .07, d / 2 - .02], [w / 2, h, d / 2 + .05]);
    // on top, tidy: two boxes, helmet, glider bag
    at(.12, h + .065, 0, .04, () => { box(0, 0, 0, .56, .07, .36, { c: 0x3b69b5, dec: { front: 'box1' } }); box(0, .07, 0, .5, .07, .34, { c: 0xb98a58 }); box(.12, .14, .02, .26, .055, .2, { c: 0xc9202c, dec: { front: 'box2' } }); });
    at(-.42, h + .065, .06, 0, () => { const g = new T.SphereGeometry(.12, 22, 12, 0, PI * 2, 0, PI * .56); at(0, .05, 0, 0, () => geo(g, { c: 0x9aa03c, g: .5, two: 1 })); for (let i = -2; i < 3; i++) soft(i * .035, .155 - Math.abs(i) * .012, 0, .012, .02, .17, .8, { c: 0x23252a, n: 12, n2: 6 }); hit('helmet', [-.13, 0, -.13], [.13, .18, .13]); });
    pop();
  });
  // mirror cabinet
  at(0, 0, 2.5, PI / 2, () => { const w = .8, d = .4, h = 1.86, K = { m: 'dark', c: 0xffffff, g: .35 }; push(0, 0, d / 2);
    box(0, 0, .02, w + .02, .06, d + .04, K); box(-.13, .06, .0, .52, .3, d - .02, K); box(.265, .06, 0, .27, .62, d - .02, K); box(.265, .68, .01, .31, .025, d + .03, { ...K, rot: 1 }); box(-.13, .36, .0, .54, .02, d, { ...K, rot: 1 });
    at(-.13, .21, d / 2 - .009, 0, () => { decal('carve', .42, .12, { g: .4 }); ball(0, .11, .006, .008, { c: BRASS, g: .8 }); }); at(.265, .37, d / 2 - .009, 0, () => decal('carve', .4, .13, { g: .4 }), 0, PI / 2);
    box(-.13, .38, -.02, .52, 1.42, d - .06, { ...K, skip: ['front'] }); // mirror body
    const z = d / 2 - .05; box(-.37, .38, z, .05, 1.42, .03, K); box(.11, .38, z, .05, 1.42, .03, K); box(-.13, .38, z, .43, .05, .03, { ...K, rot: 1 }); box(-.13, 1.6, z, .43, .2, .03, { ...K, rot: 1 }); at(-.13, 1.7, z + .016, 0, () => decal('carve', .38, .11, { g: .4 }));
    face(V(-.345, .43, z - .004), V(.43, 0, 0), V(0, 1.17, 0), { c: 0x9fb0b4, g: .9, l: .5 }); ball(.1, 1.0, z + .022, .011, { c: CHROME, g: .9 });
    // glass cabinet with his awards
    box(.145, .705, -.02, .02, 1.1, d - .06, K); box(.395, .705, -.02, .02, 1.1, d - .06, K); box(.27, .705, -d / 2 + .02, .24, 1.1, .015, K); for (const y of [1.06, 1.42]) box(.27, y, -.02, .23, .008, d - .08, { c: 0x9ab0b4, g: .5 });
    box(.27, 1.76, z, .25, .045, .03, K); box(.27, .705, z, .25, .04, .03, K);
    at(.27, .745, .02, 0, () => { box(0, 0, 0, .13, .03, .08, { c: 0x17181c, g: .5 }); at(0, .1, 0, 0, () => { box(0, -.07, 0, .12, .14, .014, { c: 0xc9e0ee, g: .8 }); at(0, 0, .009, 0, () => decal('plaque', .1, .037)); }); });
    at(.27, 1.07, .02, 0, () => { box(0, 0, 0, .07, .035, .07, { c: 0x23160f, g: .4 }); lathe(0, .035, 0, [[0, 0], [.028, 0], [.022, .01], [.007, .02], [.007, .06], [.02, .075], [.042, .12], [.046, .17], [.042, .17], [.036, .12], [0, .085]], { c: GOLD, g: .9, n: 26 }); for (const s of [-1, 1]) tube([[s * .042, .19, 0], [s * .072, .185, 0], [s * .068, .145, 0], [s * .036, .13, 0]], .004, { c: GOLD, g: .9, n: 16 }); });
    at(.27, 1.43, .0, 0, () => { box(0, 0, 0, .14, .02, .06, { c: 0x23160f, g: .4 }); at(0, .11, 0, 0, () => { const g = new T.CylinderGeometry(.075, .075, .01, 34); g.rotateX(PI / 2); geo(g, { c: GOLD, g: .9 }); at(0, 0, .006, 0, () => decal('medal', .12, .12, { m: 'decalA', g: .7 })); }); });
    hit('awards', [.15, .72, z - .05], [.39, 1.78, z + .03]); hit('mirror', [-.36, .42, z - .02], [.1, 1.6, z + .02]);
    using({ mat: 'glass', occ: false }, () => face(V(.155, .745, z + .005), V(.23, 0, 0), V(0, 1.015, 0), { c: 0xdfeef0, g: .1 }));
    box(0, 1.8, .0, w + .04, .03, d + .02, { ...K, rot: 1 }); box(0, 1.83, .01, w + .08, .03, d + .06, { ...K, rot: 1 });
    at(-.12, h, .0, 0, () => { soft(0, .07, 0, .4, .14, .22, .5, { c: 0x1d1d22, g: .1 }); tube([[-.07, .13, .0], [-.05, .17, 0], [.05, .17, 0], [.07, .13, 0]], .008, { c: 0x17181c, n: 12 }); });
    pop(); });
  });
  at(.001, 2.42, 2.62, PI / 2, () => { lathe(0, 0, 0, [[0, 0], [.075, .0], [.06, .02], [.035, .03], [0, .03]], { c: 0xd3d8de, g: .8, n: 12 }); }, 0, 0);
  at(.0, 2.42, 2.62, 0, () => { rod([.0, 0, 0], [.03, 0, 0], .06, { r2: .035, c: 0xd3d8de, g: .8, n: 16 }); rod([.03, 0, 0], [.09, 0, 0], .02, { r2: .028, c: WHITE, n: 14 }); hit('bulb', [0, -.09, -.09], [.17, .09, .09]); using({ mat: 'glow', occ: false }, () => ball(.12, 0, 0, .036, { c: 0xffffff, g: 1 / 255 })); });
  // framed calligraphy: looked at, never tapped
  at(.012, 2.08, 1.86, PI / 2, () => { box(0, -.11, 0, .56, .22, .02, { c: 0x17181b, g: .3, skip: ['front'] }); at(0, 0, .0105, 0, () => photo('frame', .56, .22, { g: .25, dens: .008 })); });
  // the hanging cord and hook
  tube([[.01, 1.95, 1.2], [.014, 1.5, 1.21], [.012, 1.0, 1.19], [.014, .6, 1.2]], .003, { c: 0xb8b3a4, n: 24, k: 4 });
  // ring light
  at(.42, 0, 1.55, PI / 2 - .25, () => { const B = { c: 0x17181c, g: .4 };
    for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + .4, x = Math.sin(a), z = Math.cos(a); rod([0, .42, 0], [x * .27, .01, z * .27], .008, B); rod([0, .16, 0], [x * .165, .17, z * .165], .005, B); }
    rod([0, .14, 0], [0, 1.0, 0], .011, B); rod([0, .9, 0], [0, 1.28, 0], .008, B); box(0, 1.26, 0, .03, .05, .03, B); box(0, 1.31, .012, .07, .012, .03, B);
    at(0, 1.47, .0, 0, () => { geo(new T.TorusGeometry(.155, .02, 10, 44), { c: 0x2a2b30, g: .3 }); hit('ring', [-.18, -.18, -.04], [.18, .18, .05]); using({ mat: 'glow', occ: false }, () => at(0, 0, .013, 0, () => geo(new T.TorusGeometry(.155, .0165, 10, 44), { c: 0xffffff, g: 3 / 255 }))); }, -.12);
    tube([[0, 1.28, -.01], [-.03, 1.1, -.03], [.02, .85, -.03], [-.03, .7, -.02]], .003, { ...B, n: 24, k: 4 });
  });
});
tag('base', () => { // woven rug beside the bed
  face(V(.62, .006, 3.45), V(.58, 0, 0), V(0, 0, -1.1), { m: 'decal', uv: (s, t) => duv('rug')(t, 1 - s), l: .1 }); for (let i = 0; i < 26; i++) for (const z of [2.35, 3.45]) rod([.63 + i * .0225, .006, z], [.63 + i * .0225 + rr(-.006, .006), .004, z + (z > 3 ? .035 : -.035)], .0025, { c: 0xcdbf9f, n: 4 });
  hit('rug', [.62, 0, 2.35], [1.2, .02, 3.45], { back: 1 });
});
// ceiling fan
tag('ceil', () => { const x = 1.9, z = 2.25, C = { c: 0xf1f1ef, g: .35 }; at(x, 0, z, 0, () => { lathe(0, 2.86, 0, [[0, 0], [.03, 0], [.06, .06], [.065, .09], [0, .09]], C); cyl(0, 2.7, 0, .011, .17, C); lathe(0, 2.63, 0, [[0, 0], [.04, 0], [.05, .03], [.02, .07], [0, .07]], C);
  using({ occ: false }, () => node('fan', 0, 0, 0, () => { lathe(0, 2.54, 0, [[0, 0], [.07, .0], [.1, .02], [.105, .06], [.09, .085], [0, .09]], { ...C, n: 28 }); for (let i = 0; i < 3; i++) at(0, 2.585, 0, i * PI * 2 / 3 + .5, () => { box(.15, -.004, 0, .12, .006, .04, C); patch(12, 3, (s, t) => { const r = .19 + s * .44, w = .062 + .012 * s, e = s > .93 ? Math.sqrt(Math.max(0, 1 - Math.pow((s - .93) / .07, 2))) : 1; return [r, (t - .5) * -.024, (.5 - t) * w * 2 * (.35 + .65 * e)]; }, { ...C, two: 1 }); }); }));
  hit('fan', [-.35, 2.5, -.35], [.35, 2.8, .35]); }); });
