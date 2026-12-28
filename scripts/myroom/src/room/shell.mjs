// Floor, walls, window wall, ceiling fan, and everything fixed to them.
import { T, S, at, box, face, geo, cyl, ball, lathe, tube, rod, soft, patch, decal, photo, node, hit, using, holed, taper, relief, mould, surf, block, duv, tag, V, PI, W, L, H, WIN, WALL, CHROME, BLACK, BRASS, GOLD, WHITE, rr, cable, screw, garment } from './base.mjs';
for (const [tg, sc] of [['floorA', 0], ['floorB', 2]]) tag(tg, () => using({ scene: sc, occ: !sc }, () => face(V(0, 0, L), V(W, 0, 0), V(0, 0, -L), { m: 'floor', c: 0xffffff, g: .62, uv: (s, t) => [s * W, t * L] })));
tag('floorA', () => surf('floor', 0, W, 0, L, 0, { h: 3 }));
tag('ceil', () => face(V(0, H, 0), V(W, 0, 0), V(0, 0, L), { m: 'wall', c: 0xdfe0e3 }));
const skirt = len => { at(len / 2, 0, 0, 0, () => mould(len, [[.012, 0], [.012, .088], [.006, .1], [0, .102]], { c: 0xdad4c7, g: .35 })); };
tag('w1', () => { face(V(0, 0, 0), V(W, 0, 0), V(0, H, 0), { m: 'wall', c: WALL }); at(1.0, 0, 0, 0, () => skirt(W - 1.0)); });
tag('w2', () => { face(V(W, 0, 0), V(0, 0, L), V(0, H, 0), { m: 'wall', c: WALL }); at(W, 0, 0, -PI / 2, () => skirt(2.2)); });
tag('w4', () => { face(V(0, 0, L), V(0, 0, -L), V(0, H, 0), { m: 'wall', c: WALL }); at(0, 0, 2.08, PI / 2, () => skirt(2.0)); });
for (const [tg, sc] of [['w3a', 0], ['w3b', 2]]) tag(tg, () => using({ scene: sc, occ: !sc }, () => {
  holed(V(W, 0, L), V(-W, 0, 0), V(0, H, 0), [1 - WIN.x1 / W, 1 - WIN.x0 / W, WIN.y0 / H, WIN.y1 / H], { m: 'wall', c: 0xefe6d2 });
  using({ occ: false }, () => box(W / 2, 2.6, L - .15, W, .35, .3, { m: 'wall', c: 0xe9dfc8, skip: ['top', 'back', 'left', 'right'], back: 'bottom' })); at(W, 0, L, PI, () => at(.0, 0, 0, 0, () => skirt(W)));
}));
tag('w3', () => {
  const t = .14, a = { c: 0xe2ddd0, m: 'wall' }, cx = (WIN.x0 + WIN.x1) / 2, ww = WIN.x1 - WIN.x0, hh = WIN.y1 - WIN.y0, z = L + .06;
  face(V(WIN.x0, WIN.y0, L + t), V(ww, 0, 0), V(0, 0, -t), { c: 0xd9d4c8, g: .4 }); face(V(WIN.x0, WIN.y1, L), V(ww, 0, 0), V(0, 0, t), a); face(V(WIN.x0, WIN.y0, L), V(0, 0, t), V(0, hh, 0), a); face(V(WIN.x1, WIN.y0, L + t), V(0, 0, -t), V(0, hh, 0), a);
  box(cx, WIN.y0 - .025, L - .012, ww + .08, .028, .05, { c: 0xe4e0d5, g: .45, b: .005 });
  const F = { c: 0xb0b5ba, g: .5, vx: 1, b: .004 };
  box(cx, WIN.y0, z, ww, .03, .075, F); box(cx, WIN.y1 - .03, z, ww, .03, .075, F); for (const x of [WIN.x0 + .015, WIN.x1 - .015]) box(x, WIN.y0, z, .03, hh, .075, F);
  // two sliding panes, one track behind the other
  for (const [x0, x1, dz] of [[WIN.x0 + .03, cx + .025, -.016], [cx - .025, WIN.x1 - .03, .016]]) { const w = x1 - x0, m = (x0 + x1) / 2; box(m, WIN.y0 + .03, z + dz, w, .045, .024, F); box(m, WIN.y1 - .07, z + dz, w, .04, .024, F); for (const x of [x0 + .02, x1 - .02]) box(x, WIN.y0 + .03, z + dz, .04, hh - .06, .024, F); box(x1 - .02 * (dz > 0 ? 1 : 1), WIN.y0 + .55, z + dz - .015, .014, .09, .01, { c: 0x2a2c30, g: .4, vx: 1 }); using({ mat: 'glass', occ: false }, () => face(V(x1 - .04, WIN.y0 + .07, z + dz), V(-(w - .08), 0, 0), V(0, hh - .13, 0), { c: 0xe6f1f5, g: .05 })); }
  // iron grille, a pattern with diamonds in the middle band
  const G = { c: 0x474b52, n: 6, g: .3 }, gz = L + .118; for (let i = 1; i < 7; i++) if (i !== 3 && i !== 4) rod([WIN.x0, WIN.y0 + i * hh / 7, gz], [WIN.x1, WIN.y0 + i * hh / 7, gz], .006, G); for (const y of [3, 4]) rod([WIN.x0, WIN.y0 + y * hh / 7, gz], [WIN.x1, WIN.y0 + y * hh / 7, gz], .006, G);
  for (let i = 1; i < 6; i++) rod([WIN.x0 + i * ww / 6, WIN.y0, gz], [WIN.x0 + i * ww / 6, WIN.y1, gz], .006, G); for (let i = 0; i < 6; i++) { const x = WIN.x0 + (i + .5) * ww / 6, y = WIN.y0 + 3.5 * hh / 7, u = ww / 13, v = hh / 15; const p = [[x - u, y, gz], [x, y + v, gz], [x + u, y, gz], [x, y - v, gz]]; for (let k = 0; k < 4; k++) rod(p[k], p[(k + 1) % 4], .004, { ...G, n: 5 }); }
  hit('window', [WIN.x0 + .1, WIN.y0, L - .02], [WIN.x1 - .1, WIN.y1, L + .1], { back: 1 }); surf('sill', WIN.x0 + .05, WIN.x1 - .05, L + .0, L + .02, WIN.y0, { h: .8 });
  // rod, brackets and the two satin curtains with eyelets
  rod([1.28, 2.36, L - .1], [3.42, 2.36, L - .1], .012, { c: CHROME, g: .85, n: 12 }); for (const x of [1.262, 3.438]) { ball(x, 2.36, L - .1, .022, { c: CHROME, g: .85 }); cyl(x + (x < 2 ? .02 : -.02), 2.349, L - .1, .016, .022, { c: CHROME, g: .85 }); } for (const x of [1.33, 3.37]) { box(x, 2.33, L - .006, .03, .07, .012, { c: CHROME, g: .7, vx: 1 }); rod([x, 2.36, L - .01], [x, 2.36, L - .1], .007, { c: CHROME, g: .7 }); }
  using({ occ: false }, () => {
    for (const [x0, x1, nm] of [[1.34, 2.36, 'curL'], [2.34, 3.36, 'curR']]) node(nm, nm === 'curL' ? x0 : x1, 0, L - .1, () => using({ mat: 'curtain' }, () => {
      const zf = (s, t) => { const f = s * PI * 2 * 8, a = .024 + .016 * (1 - t); return Math.sin(f) * a + Math.sin(f * 2 + 1.3 + t * 3) * .005 * (1.1 - t) + Math.sin(f * .5 + 1 + t * 2) * .012 * (1 - t); };
      patch(128, 26, (s, t) => [x1 + (x0 - x1) * s, .4 + t * 2.0 + (t < .001 ? .008 * Math.sin(s * 30) : 0), L - .1 + zf(s, t)], { c: 0xffffff, g: .26, two: 1, uvf: (s, t) => [s * 1.0 + (nm === 'curR' ? 1 : 0), t * 2] });
      for (const [t, w] of [[.925, .005], [.03, .004]]) patch(128, 1, (s, q) => [x1 + (x0 - x1) * s, .4 + (t + q * w) * 2.0, L - .1015 + zf(s, t)], { c: 0x30101c, uvf: (s, t) => [s, t * .01] });
      for (let i = 0; i < 16; i++) { const s = (i + .5) / 16; at(x1 + (x0 - x1) * s, 2.36, L - .1 + zf(s, .98) * .3, PI / 2 + (i % 2 ? .5 : -.5), () => geo(new T.TorusGeometry(.021, .0045, 5, 14), { c: 0xffffff, g: .9, uvs: [0, 0] })); }
    }));
  });
  hit('curtain', [1.3, .42, L - .18], [3.4, 2.44, L - .05]);
  // clock with a pendulum
  at(1.0, 1.98, L - .001, PI, () => {
    { const d = new T.CylinderGeometry(.17, .172, .035, 56, 1); d.rotateX(PI / 2); at(0, 0, .018, 0, () => geo(d, { c: 0x0f3a2c, g: .3 })); }
    at(0, 0, .033, 0, () => { geo(new T.TorusGeometry(.17, .0095, 12, 64), { c: GOLD, g: .88 }); geo(new T.TorusGeometry(.158, .002, 6, 64), { c: GOLD, g: .8 }); }); at(0, 0, .0365, 0, () => geo(new T.CircleGeometry(.166, 56), { m: 'decal', dec: 'clock', g: .3 }));
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; if (i % 3) at(Math.sin(a) * .138, Math.cos(a) * .138, .039, 0, () => box(0, -.011, 0, .005, .022, .003, { c: GOLD, g: .85, seg: 1 }), 0, -a); }
    tube([[-.1, -.13, .02], [-.1, -.3, .02], [-.07, -.38, .02], [0, -.41, .02], [.07, -.38, .02], [.1, -.3, .02], [.1, -.13, .02]], .0072, { c: GOLD, g: .88, n: 56, k: 9 });
    node('pend', 0, -.1, .02, () => { rod([0, -.1, .02], [0, -.3, .02], .0035, { c: GOLD, g: .85 }); ball(0, -.31, .02, .028, { c: 0xc98b3a, g: .92, n: 24, n2: 18 }); at(0, -.31, .02, 0, () => geo(new T.TorusGeometry(.0285, .002, 6, 28), { c: GOLD, g: .85 })); }, { occ: false });
    for (const [n, len, w, z] of [['hh', .085, .011, .043], ['hm', .125, .008, .046], ['hs', .135, .003, .049]]) node(n, 0, 0, z, () => { box(0, -.02, z, w, len + .02, .002, { c: n === 'hs' ? 0xe06a4a : 0xf6dea2, g: .5 }); }, { occ: false }); ball(0, 0, .05, .008, { c: GOLD, g: .9 });
    using({ mat: 'glass', occ: false }, () => { const g = new T.SphereGeometry(.42, 30, 8, 0, PI * 2, 0, .4); g.rotateX(PI / 2); g.translate(0, 0, -.42 + .072); geo(g, { c: 0xffffff, g: .03 }); });
    hit('clock', [-.19, -.42, 0], [.19, .19, .06]);
  });

});
// door with the clothes behind it
tag('w1', () => {
  const FR = { m: 'honey', c: 0xe2c8b0, g: .3 }; for (const x of [.06, .94]) { box(x, 0, .028, .075, 2.14, .056, { ...FR, b: .008 }); } box(.5, 2.14, .028, .955, .075, .056, { ...FR, rot: 1, b: .008 });
  node('door', .095, 0, .03, () => {
    box(.5, .012, .03, .81, 2.125, .04, { m: 'honey', c: 0xeed6bd, g: .36 }); for (const y of [.35, 1.05, 1.8]) { rod([.097, y, .054], [.097, y + .09, .054], .007, { c: CHROME, g: .8 }); box(.115, y, .0515, .03, .09, .002, { c: CHROME, g: .7, seg: 1 }); }
    // tower bolt, latch and knob
    box(.83, 1.8, .053, .034, .24, .004, { c: CHROME, g: .75, seg: 1 }); rod([.83, 1.82, .061], [.83, 2.08, .061], .0055, { c: CHROME, g: .85 }); for (const y of [1.83, 1.92, 2.01]) box(.83, y, .06, .026, .02, .014, { c: CHROME, g: .75, b: .003 }); rod([.83, 1.88, .064], [.83, 1.88, .09], .004, { c: CHROME, g: .85 }); ball(.83, 1.88, .092, .007, { c: CHROME, g: .85 });
    box(.86, .49, .053, .1, .03, .004, { c: CHROME, g: .75, seg: 1 }); rod([.8, .505, .061], [.905, .505, .061], .005, { c: CHROME, g: .85 }); { const g = new T.CylinderGeometry(.032, .034, .006, 26); g.rotateX(PI / 2); at(.85, 1.0, .054, 0, () => geo(g, { c: 0x5a4c40, g: .85 })); } rod([.85, 1, .05], [.85, 1, .085], .012, { c: 0x5a4c40, g: .85 }); soft(.85, 1.0, .1, .06, .06, .036, .9, { c: 0x5a4c40, g: .88, n: 24, n2: 24 });
    box(.5, .0, .054, .8, .022, .012, { c: 0x4a4c52 }); // draught strip
    box(.53, 1.655, .058, .58, .075, .018, { m: 'dark', c: 0xb0887a, rot: 1, b: .004, g: .3 });
    for (let i = 0; i < 5; i++) { const x = .3 + i * .115; tube([[x, 1.715, .066], [x, 1.7, .098], [x, 1.665, .1], [x, 1.65, .078]], .0045, { c: CHROME, g: .85, n: 14 }); ball(x, 1.717, .064, .006, { c: CHROME, g: .85 }); tube([[x, 1.68, .068], [x, 1.665, .085], [x, 1.675, .096]], .0035, { c: CHROME, g: .85, n: 8 }); }
    at(.33, 1.68 - .92, .055, 0, () => garment(.3, .92, .13, 0xcfc5b4, 1)); at(.52, 1.69 - .84, .055, 0, () => { garment(.28, .84, .17, 0x7c6a42, 2.4); soft(.05, .42, .165, .1, .12, .02, .4, { m: 'cloth', c: 0x75643d, n: 16, n2: 10 }); box(.05, .47, .175, .1, .03, .006, { m: 'cloth', c: 0x6d5c38, b: .002 }); }); at(.685, 1.68 - .78, .055, 0, () => garment(.2, .78, .12, 0x2d3143, 4)); at(.4, 1.69 - .5, .05, 0, () => garment(.17, .5, .11, 0x1f2026, 6));
    const belt = []; for (let i = 0; i <= 14; i++) { const t = i / 14; belt.push([.758 + .008 * Math.sin(t * 7), 1.68 - t * .98, .088 + .008 * Math.sin(t * 5)]); } for (let i = 0; i < 14; i++) { const a = belt[i], b = belt[i + 1]; patch(1, 1, (s, t) => [a[0] + (b[0] - a[0]) * (1 - t) + (s - .5) * .03, a[1] + (b[1] - a[1]) * (1 - t), a[2] + (b[2] - a[2]) * (1 - t)], { c: 0x15151a, g: .4, two: 1 }); } box(.758, 1.655, .094, .04, .045, .004, { c: CHROME, g: .85, seg: 1 }); box(.758, 1.663, .097, .026, .029, .003, { c: 0x15151a, seg: 1 });
    hit('door', [.1, .02, 0], [.92, 2.12, .2]);
  });
  face(V(.13, .01, .001), V(.75, 0, 0), V(0, 2.1, 0), { c: 0x2a211c, l: .02 });
  // switchboard with a fan regulator, charger and phone holder
  at(1.29, 1.27, 0, 0, () => { box(0, -.05, .008, .285, .1, .016, { c: 0xaaa8a2, g: .4, b: .004 }); for (let i = 0; i < 3; i++) box((i - 1) * .092, -.042, .017, .086, .084, .003, { c: 0xc2bfb8, g: .45, b: .001 }); for (const x of [-.114, -.07, .07, .114]) { at(x, 0, .021, 0, () => box(0, -.024, 0, .036, .048, .007, { c: 0xd5d2cb, g: .55, b: .002 }), x < 0 ? .1 : -.1); }
    node('reg', 0, 0, .02, () => { const g = new T.CylinderGeometry(.021, .024, .014, 28); g.rotateX(PI / 2); at(0, 0, .027, 0, () => geo(g, { c: 0xdad7d0, g: .55 })); box(0, .003, .035, .003, .017, .002, { c: 0x44464c, seg: 1 }); }, { occ: false }); for (let i = 0; i < 6; i++) { const a = -2.2 + i * .88; ball(Math.sin(a) * .033, Math.cos(a) * .033, .0195, .0016, { c: 0x55585e, n: 6, n2: 5 }); } hit('switches', [-.15, -.06, 0], [.15, .06, .05]); });
  box(1.385, 1.212, .042, .046, .056, .046, { c: WHITE, g: .5, b: .007 }); box(1.385, 1.255, .0655, .012, .003, .001, { c: 0xe23a3a, seg: 1 });
  cable([[1.385, 1.212, .06], [1.39, 1.1, .078], [1.42, .98, .1], [1.5, .82, .13], [1.55, .765, .16]], .0032, 0xe9e3cf, 44);
  at(1.6, 1.24, .02, 0, () => { for (const x of [-.055, 0]) box(x, 0, 0, .05, .075, .03, { c: 0xe07fb4, b: .007, g: .35 }); box(-.03, -.012, -.008, .15, .06, .022, { c: 0x8b8d90, b: .004, g: .3 }); rod([-.06, .08, .0], [.06, .078, .004], .003, { c: 0xb98a58 }); });
  for (const [x, y] of [[1.02, 2.3], [2.2, 1.42], [2.62, 2.24], [1.9, 2.18]]) { const g = new T.CylinderGeometry(.003, .003, .02, 7); g.rotateX(PI / 2); at(x, y, .01, 0, () => geo(g, { c: 0x8a8f96, g: .7 })); }
  // television
  at(1.56, 1.42, .035, 0, () => {
    box(0, 0, 0, .99, .575, .04, { c: BLACK, g: .5, b: .006 }); box(0, .02, .0, .978, .55, .046, { c: 0x050507, g: .85, vx: 1 }); box(0, -.012, .004, .99, .014, .05, { c: 0x9aa0a8, g: .82, b: .003 }); box(0, -.021, .02, .055, .009, .015, { c: 0x54575c, g: .5, b: .002 }); box(0, .12, -.03, .5, .3, .03, { c: 0x111216 });
    at(-.42, .575, .0, 0, () => { box(0, 0, 0, .075, .03, .035, { c: BLACK, g: .5, b: .006 }); const g = new T.CylinderGeometry(.009, .01, .01, 16); g.rotateX(PI / 2); at(0, .016, .02, 0, () => geo(g, { c: 0x2c3f66, g: .9 })); box(0, -.02, -.01, .03, .02, .03, { c: BLACK }); }); hit('tv', [-.5, -.02, 0], [.5, .6, .05]);
  });
  cable([[1.75, 2.0, .03], [1.95, 2.045, .03], [2.1, 2.02, .03], [2.14, 1.99, .03]], .0045, BLACK, 24); box(2.145, 1.968, .03, .018, .03, .01, { c: 0xc3c7cd, g: .7, b: .002 }); cable([[1.4, 2.0, .025], [1.5, 2.03, .025], [1.62, 2.0, .025]], .004);
  // his GT-R artwork on boards
  const px = [2.105, 2.327, 2.497, 2.667], pw = [.22, .168, .168, .168], ph = [.315, .366, .41, .315], pt = [1.985, 2.012, 2.045, 1.978];
  for (let i = 0; i < 4; i++) at(px[i] + pw[i] / 2, pt[i] - ph[i] / 2, .014, 0, () => { box(0, -ph[i] / 2, -.006, pw[i] - .0015, ph[i], .012, { c: 0xe8d8d0, skip: ['front'] }); photo('p' + (i + 1), pw[i] - .0015, ph[i], { g: .2, dens: .009 }); }); hit('poster', [2.1, 1.6, 0], [2.83, 2.05, .03]);
  // lanyards: cards to be replaced later
  at(2.78, 1.42, .015, 0, () => { ball(0, .02, .005, .006, { c: CHROME, g: .8 });
    [['lanA', 'cardT', -.05, .0, .26], ['lanB', 'cardB', .0, .004, .3], ['lanC', 'cardR', .052, .008, .24]].forEach(([l, c, x, z, len]) => { node('ln' + c, 0, .02, z, () => { at(x * .5, .02 - len / 2, z, 0, () => decal(l, .018, len, { seg: 8 }), 0, x * 1.9); at(x * .95, .02 - len - .004, z + .003, 0, () => { box(0, -.008, 0, .008, .014, .004, { c: CHROME, g: .85, seg: 1 }); }); at(x * 1.5, .02 - len - .062, z + .002, 0, () => { decal(c, .066, .09, { g: .5, seg: 4 }); box(0, -.047, -.002, .07, .094, .002, { c: 0xe9eef2, g: .5, seg: 1 }); }, 0, x * .8); }, { occ: false }); });
    hit('lanyards', [-.12, -.38, 0], [.12, .04, .04]); });
  // tube light in its batten
  at(1.7, 2.36, .03, 0, () => { box(0, -.038, -.004, 1.25, .076, .042, { c: WHITE, g: .4, b: .005 }); for (const s of [-1, 1]) box(s * .614, -.036, .03, .022, .072, .046, { c: 0xe4e4e2, g: .4, b: .004 }); hit('tube', [-.63, -.07, -.02], [.63, .07, .07]); });
  using({ mat: 'glow', occ: false }, () => { const g = new T.CylinderGeometry(.024, .024, 1.206, 18, 1, true); g.rotateZ(PI / 2); at(1.7, 2.36, .066, 0, () => geo(g, { c: 0xffffff, g: 0 })); });
});
// ceiling fan
tag('ceil', () => { const x = 1.9, z = 2.25, C = { c: 0xf4f4f1, g: .5 }; at(x, 0, z, 0, () => { lathe(0, 2.86, 0, [[0, 0], [.026, 0], [.03, .004], [.055, .055], [.066, .075], [.066, .09], [0, .09]], { ...C, n: 32 }); cyl(0, 2.7, 0, .011, .17, C); lathe(0, 2.63, 0, [[0, 0], [.04, 0], [.05, .03], [.046, .036], [.02, .07], [0, .07]], { ...C, n: 30 });
  using({ occ: false }, () => node('fan', 0, 0, 0, () => { lathe(0, 2.535, 0, [[0, 0], [.055, .0], [.07, .004], [.074, .01], [.098, .02], [.106, .036], [.107, .06], [.1, .078], [.085, .092], [0, .095]], { ...C, n: 44 }); for (const y of [2.552, 2.558]) at(0, y, 0, 0, () => { const g = new T.TorusGeometry(.094, .0018, 6, 48); g.rotateX(PI / 2); geo(g, { c: 0xb9bcc2, g: .8 }); }); for (let i = 0; i < 3; i++) at(0, 2.585, 0, i * PI * 2 / 3 + .5, () => { box(.14, -.006, 0, .1, .006, .045, { ...C, b: .002 }); box(.21, -.009, 0, .07, .004, .075, { ...C, b: .0015 }); for (const [a, b] of [[.19, -.024], [.19, .024], [.23, -.024], [.23, .024]]) ball(a, -.0095, b, .0035, { c: 0x9a9fa6, g: .8, n: 8, n2: 6 }); patch(20, 5, (s, t) => { const r = .19 + s * .45, w = .062 + .013 * s, e = s > .92 ? Math.sqrt(Math.max(0, 1 - Math.pow((s - .92) / .08, 2))) : 1; return [r, (t - .5) * -.026 + .006 * Math.sin(t * PI), (.5 - t) * w * 2 * (.35 + .65 * e)]; }, { ...C, two: 1 }); }); }));
  hit('fan', [-.35, 2.5, -.35], [.35, 2.8, .35]); }); });
