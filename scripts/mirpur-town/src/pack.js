// The dogs of Mirpur 10. Nine live here all the time; thirty more, each with a title, come out for Kutta Khoj.
// They walk, run, sniff, sleep, eat, chase each other and spin after their own tails. A mother leads two pups.
import * as THREE from 'three';
import { shade } from './shade.js';
import { Geo } from './geo.js';
import { inst, place } from './town.js';
const r01 = Math.random, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
// name bn, en, coat, role, what it wears (1 crown 2 turban 3 sunglasses 4 gamcha 5 marigolds 6 bow 7 hat 8 cape), a line about it
export const ROYAL = [
  ['নবাব বাঘা', 'Nawab Bagha', '#b8713a', 'walk', 2, 'ফ্রি বিস্কুট ছাড়া কারও সালাম নেন না', 'accepts greetings only with a free biscuit'],
  ['বাদশাহ মফিজ', 'Badshah Mofiz', '#d9b98c', 'eat', 1, 'রাজ্য ছোট, খিদে বড়', 'small kingdom, large appetite'],
  ['জমিদার কালু', 'Zamindar Kalu', '#4a4452', 'walk', 4, 'এই গলির খাজনা মাছের কাঁটায়', 'collects the lane tax in fish bones'],
  ['রাজা ভোম্বল', 'Raja Bhombol', '#efe3cc', 'sleep', 1, 'দিনে ষোলো ঘণ্টা রাজকার্য, মানে ঘুম', 'sixteen hours of royal duty a day, all of it sleep'],
  ['সুলতান টমি', 'Sultan Tommy', '#8c6a4f', 'walk', 3, 'রোদ না থাকলেও চশমা থাকে', 'keeps the shades on, sun or no sun'],
  ['বেগম পুটি', 'Begum Puti', '#e9cfa6', 'mum', 5, 'দুই বাচ্চার মা, পুরো গলির অভিভাবক', 'mother of two, guardian of the whole lane'],
  ['শাহজাদা টুনু', 'Shahzada Tunu', '#d9a56a', 'pup', 0, 'মায়ের লেজ ধরে দুনিয়া দেখছেন', 'seeing the world from behind his mother\'s tail'],
  ['শাহজাদি মিনি', 'Shahzadi Mini', '#f4ecdc', 'pup', 6, 'সবচেয়ে ছোট, সবচেয়ে জোরে ঘেউ', 'the smallest, with the loudest bark'],
  ['কোতোয়াল বুলেট', 'Kotowal Bullet', '#6e5a52', 'lead', 0, 'চোর ধরেন না, নিজেই দৌড়ান', 'catches no thieves, just loves the running'],
  ['রাজা রকেট', 'Raja Rocket', '#c98a52', 'tail', 8, 'বুলেটের সঙ্গে পুরনো হিসাব', 'has an old score to settle with Bullet'],
  ['রাজকুমার বাবলু', 'Rajkumar Bablu', '#a86a3c', 'tail', 0, 'কেন দৌড়াচ্ছেন নিজেও জানেন না', 'has no idea why everyone is running'],
  ['সম্রাট লালু', 'Shomrat Lalu', '#c4783f', 'lead', 1, 'রিকশা দেখলেই রেস লাগান', 'races every rickshaw he sees'],
  ['সেনাপতি ডলার', 'Senapoti Dollar', '#3a3440', 'tail', 2, 'সম্রাটের ঠিক এক লেজ পেছনে', 'always exactly one tail behind the emperor'],
  ['উজির ভুলু', 'Uzir Bhulu', '#d9b98c', 'eat', 7, 'পরামর্শ দেন, বিনিময়ে হাড্ডি নেন', 'gives advice, charges in bones'],
  ['মহারাজ গুল্লু', 'Moharaj Gullu', '#f0dcb8', 'spin', 5, 'নিজের লেজকে শত্রু ভাবেন', 'considers his own tail an enemy'],
  ['রানী চমচম', 'Rani Chomchom', '#e8b98a', 'walk', 6, 'মিষ্টির দোকানের সামনে দরবার', 'holds court outside the sweet shop'],
  ['খাজাঞ্চি পটল', 'Khajanchi Potol', '#8c6a4f', 'eat', 0, 'হাড্ডি কোথায় পুঁতেছেন, ভুলে গেছেন', 'has forgotten where he buried the treasury'],
  ['বাহাদুর চান্দু', 'Bahadur Chandu', '#4a4452', 'run', 8, 'বিড়াল দেখলে অবশ্য অন্য রাস্তা', 'brave, but takes another road if there is a cat'],
  ['রাজকুমারী ফুচকা', 'Rajkumari Fuchka', '#d98f5a', 'run', 6, 'ঝাল খেয়ে দৌড় দেন', 'one spicy bite and off she goes'],
  ['মহারানী জিলাপি', 'Moharani Jilapi', '#c98a52', 'spin', 1, 'সোজা পথে হাঁটা ওনার স্বভাব নয়', 'has never walked in a straight line'],
  ['নায়েব ঝন্টু', 'Nayeb Jhontu', '#6e5a52', 'walk', 4, 'চায়ের দোকানে হাজিরা দেন রোজ', 'reports to the tea stall every day'],
  ['গোমস্তা সিঙ্গারা', 'Gomosta Shingara', '#b8713a', 'sleep', 0, 'গরম তেলের গন্ধে ঘুম ভাঙে', 'wakes only for the smell of hot oil'],
  ['পেশকার মন্টু', 'Peshkar Montu', '#efe3cc', 'walk', 7, 'সবার নামে নালিশ আছে', 'has a complaint about everyone'],
  ['নবাবজাদা পিন্টু', 'Nawabzada Pintu', '#2f2a30', 'run', 3, 'স্টাইল আগে, ব্রেক পরে', 'style first, brakes later'],
  ['বাদশাহ বোতল', 'Badshah Botol', '#a86a3c', 'sleep', 1, 'ঘুমের মধ্যেও পা চলে', 'his legs keep running in his sleep'],
  ['সুবেদার বিস্কুট', 'Subedar Biscuit', '#e0b478', 'eat', 0, 'নামের মর্যাদা রাখেন', 'lives up to the name'],
  ['বেগম মালাই', 'Begum Malai', '#fbf6ea', 'walk', 5, 'ধুলায় বসেন না, শুয়ে পড়েন', 'never sits in the dust, only lies in it'],
  ['মহারাজা মুড়ি', 'Moharaja Muri', '#f4ecdc', 'eat', 2, 'ঝাল কম, চানাচুর বেশি', 'easy on the chilli, more chanachur'],
  ['লাট সাহেব লাড্ডু', 'Laat Saheb Laddu', '#e2a44e', 'walk', 7, 'ফুটপাত ছাড়া হাঁটেন না', 'walks on the footpath and nowhere else'],
  ['মহামান্য মোটু', 'Mohamanno Motu', '#8c6a4f', 'sleep', 1, 'ওঠার কথা ভাবছেন, পরশু থেকে', 'has been thinking of getting up since yesterday']];
const LOCAL = [['লালু', 'Lalu', '#c98a52', 'walk'], ['কালু', 'Kalu', '#4a4452', 'lead'], ['ভুলু', 'Bhulu', '#d9b98c', 'eat'], ['টাইগার', 'Tiger', '#b8713a', 'run'], ['বাঘা', 'Bagha', '#a86a3c', 'walk'], ['মিঠু', 'Mithu', '#efe3cc', 'sleep'], ['টমি', 'Tommy', '#8c6a4f', 'tail'], ['ঝন্টু', 'Jhontu', '#6e5a52', 'spin'], ['পুটি', 'Puti', '#f4ecdc', 'walk']];
const HOME = [[-20, -58], [150, -372], [104, 262], [-150, 24], [-405, 128], [30, -320], [150, -372], [240, 126], [12, 262]];
export const DOING = [['ঘুমাচ্ছে', 'fast asleep'], ['হেঁটে বেড়াচ্ছে', 'out for a stroll'], ['দৌড়াচ্ছে', 'running'], ['কিছু একটা শুঁকছে', 'sniffing at something'], ['খাচ্ছে', 'eating'], ['নিজের লেজ ধরার চেষ্টায়', 'chasing its own tail']];
// what each kind of dog does, and for how long: [state, least seconds, most seconds, how often]
const PLAN = { walk: [[1, 8, 18, 6], [3, 2, 5, 3], [2, 2, 5, 1], [0, 4, 8, 1]], sleep: [[0, 12, 22, 6], [1, 6, 10, 3], [3, 2, 4, 1]], eat: [[4, 10, 17, 6], [1, 7, 12, 4], [3, 2, 3, 1]], run: [[2, 7, 14, 6], [1, 3, 6, 3], [3, 2, 3, 1]], spin: [[5, 3, 6, 4], [1, 6, 10, 5], [3, 2, 3, 1]], lead: [[2, 8, 15, 8], [1, 2, 5, 2]], mum: [[1, 9, 16, 6], [3, 3, 5, 2], [0, 7, 11, 2]] };
const SPEED = [0, 1.25, 5.4, 0, 0, 0];

function dogGeo() { // legs swing at the shoulder, the head nods, the tail wags: aSw says which part a corner belongs to
  const g = new Geo(), W = '#ffffff', D = '#2b2530', acc = []; g.bev = .05; const as = (sw, tint) => { g.swing = sw; g.tint = tint; }, wear = (n, f) => { const a = g.p.length / 3; f(); acc.push([n, a, g.p.length / 3]); };
  as(0, 1); g.box(.14, .32, 0, .32, .27, .25, W); g.box(-.15, .345, 0, .34, .225, .205, W); as(0, .35); g.box(.285, .33, 0, .06, .19, .17, W);
  as(10, 1); g.box(.31, .47, 0, .15, .2, .15, W); g.box(.42, .6, 0, .235, .2, .215, W); as(10, .4); g.box(.585, .605, 0, .15, .105, .13, W); as(10, 0); g.box(.655, .67, 0, .04, .05, .06, D); for (const z of [.062, -.062]) { g.box(.535, .715, z, .022, .055, .045, D); g.box(.545, .745, z + .008, .01, .018, .014, W); }
  as(10, .82); for (const s of [1, -1]) { g.box(.385, .74, s * .105, .085, .13, .035, '#e6d9cc', { sh: -.03 }); }
  as(20, 1); g.box(-.325, .5, 0, .07, .16, .065, W, { sh: -.05 }); g.box(-.355, .64, 0, .06, .13, .055, W, { sh: .06 }); as(20, .3); g.box(-.305, .75, 0, .055, .07, .05, W);
  [[.235, .085, 1], [.235, -.085, 2], [-.235, .075, 3], [-.235, -.075, 4]].forEach(([x, z, c]) => { as(c, 1); g.box(x, .06, z, .08, .33, .075, W); as(c, .25); g.box(x + .015, 0, z, .115, .075, .085, W); });
  const Y = '#f2bf2e'; as(10, 0);
  wear(1, () => { g.cyl(.41, .79, 0, .1, .115, .07, 9, Y); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.2832; g.box(.41 + Math.cos(a) * .1, .85, Math.sin(a) * .1, .035, .07, .035, Y); } g.box(.52, .81, 0, .02, .04, .04, '#d8433a'); });
  wear(2, () => { g.blob(.4, .84, 0, .15, .085, .14, '#d8433a', 0, 1); g.blob(.4, .9, 0, .1, .06, .1, '#ef8a45', 0, 1); g.box(.535, .84, 0, .03, .06, .05, Y); g.box(.53, .9, 0, .015, .12, .03, '#ffffff'); });
  wear(3, () => { for (const s of [1, -1]) { g.box(.55, .7, s * .06, .02, .08, .1, '#17151c'); g.box(.47, .74, s * .113, .15, .02, .012, '#17151c'); } g.box(.552, .745, 0, .018, .02, .05, '#17151c'); });
  wear(7, () => { g.cyl(.41, .79, 0, .185, .185, .025, 12, '#2b2530'); g.cyl(.41, .81, 0, .115, .105, .13, 12, '#2b2530'); g.cyl(.41, .815, 0, .119, .117, .035, 12, '#d8433a', { cap: false }); });
  wear(6, () => { for (const s of [1, -1]) g.blob(.4, .84, s * .065, .035, .05, .065, '#ec5f94', 0, 1); g.blob(.4, .84, 0, .035, .035, .03, '#ffd1e2', 0, 1); });
  as(0, 0); wear(4, () => { g.box(.3, .5, 0, .13, .09, .2, '#d8433a'); g.box(.36, .32, .03, .03, .2, .1, '#d8433a'); for (const q of [.35, .42, .49]) g.box(.362, q, .03, .032, .025, .102, '#fff6e6'); });
  wear(5, () => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832; g.blob(.31 + Math.cos(a) * .03, .49 + Math.cos(a) * .12, Math.sin(a) * .13, .04, .04, .04, i % 2 ? '#f39a1f' : '#f6c42f', 0, 1); } });
  wear(8, () => { g.box(-.04, .585, 0, .46, .025, .27, '#c5283d'); for (const s of [1, -1]) g.box(-.06, .4, s * .135, .42, .2, .02, '#c5283d'); g.box(.2, .56, 0, .05, .05, .27, Y); });
  const b = g.build(1), A = new Float32Array(g.p.length / 3); for (const [n, a, z] of acc) A.fill(n, a, z); b.setAttribute('aAc', new THREE.BufferAttribute(A, 1)); return b;
}
const foodGeo = () => { const g = new Geo(); g.bev = .02; g.box(0, 0, 0, .78, .025, .5, '#6fae52', { r: .3 }); g.box(.05, .02, 0, .5, .02, .07, '#8cc46a', { r: .3 }); g.blob(0, .05, 0, .19, .09, .16, '#fff8e8', 3, 1); g.blob(.12, .07, .06, .06, .05, .06, '#e59a3c', 2, 1); g.blob(-.1, .08, -.05, .05, .04, .05, '#c4512f', 5, 1); return g.build(1); };

export class Pack {
  constructor(scene, sim, list, game) { this.sim = sim; this.game = game; const n = list.length, geo = dogGeo(); this.big = 2;
    this.po = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.po.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('iPo', this.po); const ac = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); geo.setAttribute('iAc', ac);
    this.m = inst(geo, n, scene, { defs: { INST: 1, DOG: 1, CLIPR: 1 }, dyn: 1 }); shade(this.m, { INST: 1, DOG: 1, CLIPR: 1 }, scene); this.L = []; const c = new THREE.Color();
    list.forEach((q, i) => { c.set(q[2]); geo.attributes.iCol.setXYZ(i, c.r, c.g, c.b); ac.array[i] = q[4] || 0; this.L.push({ kind: game ? 'g' : 'd', i, id: i, n: q, role: q[3], acts: DOING, home: game ? null : HOME[i], sc: q[3] === 'pup' ? .56 : q[0] === 'মহামান্য মোটু' ? 1.12 : 1, x: 0, z: 0, h: 0, st: 1, sp: 1.25, trip: 0, ph: r01() * 6, am: 0, hd: 0, ly: 0, bk: 0, ox: 0, oz: 0, oy: 0, tr: [], gone: 0, jt: 0 }); });
    let boss = null, k = 0; for (const p of this.L) { if (p.role === 'lead' || p.role === 'mum') { boss = p; k = 0; } else if (p.role === 'tail' || p.role === 'pup') { p.boss = game ? boss : this.L.find(q => q.role === 'lead'); p.k = ++k; } }
    const eaters = this.L.filter(p => p.role === 'eat'); eaters.forEach((p, i) => { p.food = i; }); this.fm = inst(foodGeo(), Math.max(1, eaters.length), scene, { defs: { INST: 1, CLIPR: 1 }, dyn: 1 }); this.fm.count = eaters.length; this.scatter(); }
  // spread them over the whole map, away from each other
  scatter() { const put = [], T = this.sim.T; for (const p of this.L) { Object.assign(p, { gone: 0, jt: 0, tr: [], ox: 0, oz: 0, oy: 0, st: 1, tm: 1 + r01() * 5, wait: 0 }); if (p.boss) continue; if (p.home) { this.sim.stroll(p, p.home); } else { let best = null, bd = -1; for (let t = 0; t < 9; t++) { this.sim.stroll(p, null, 1); const d = Math.min(...put.map(q => Math.hypot(q[0] - p.x, q[1] - p.z)), 400), in_ = p.x > -615 && p.x < 475 && p.z > -545 && p.z < 475 && !T.inB(p.x, p.z) ? 1 : .05; if (d * in_ > bd) { bd = d * in_; best = [p.d, p.s, p.dir, p.side, p.off, p.x, p.z, p.h]; } } [p.d, p.s, p.dir, p.side, p.off, p.x, p.z, p.h] = best; } put.push([p.x, p.z]); this.turn(p); }
    for (const p of this.L) if (p.boss) { const b = p.boss; p.x = b.x - Math.cos(b.h) * 2 * p.k; p.z = b.z + Math.sin(b.h) * 2 * p.k; p.h = b.h; p.st = b.st; } }
  turn(p) { const A = PLAN[p.role]; if (!A) return; let s = 0; for (const a of A) if (a[0] !== p.st) s += a[3]; let r = r01() * s; for (const a of A) { if (a[0] === p.st) continue; r -= a[3]; if (r <= 0) { p.st = a[0]; p.tm = a[1] + r01() * (a[2] - a[1]); break; } } p.sp = p.role === 'mum' ? .95 : SPEED[p.st]; if (p.st === 4) p.fresh = 1; }
  swap(a, b) { // the chased turns round and becomes the chaser
    Object.assign(b, { role: 'lead', d: a.d, dir: -a.dir, side: a.side, off: a.off, boss: null, st: 2, sp: 5.4, tm: 6 + r01() * 8, tr: [] }); b.s = Math.max(0, Math.min(a.d.len, a.s)); a.role = 'tail'; a.boss = b; a.k = 1; a.tr = []; for (const q of this.L) if (q !== a && q.boss === a) { q.boss = b; q.k = 2; } }
  step(dt) { const S = this.sim, near = (p, x, z, sp) => { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz); if (l > 26) { p.x = x; p.z = z; return 0; } if (l < .25) return 0; const v = Math.min(sp, l * 2.4), w = wrap(Math.atan2(-dz, dx) - p.h); p.h += w * (1 - Math.exp(-dt * 7)); p.x += dx / l * v * dt; p.z += dz / l * v * dt; return v; };
    for (const p of this.L) { if (p.gone) { p.jt += dt; if (!p.boss && !(p.role === 'lead' || p.role === 'mum')) continue; } const X = p.x, Z = p.z; p.tm -= dt; let st = p.st;
      if (p.boss) { const b = p.boss, T = b.tr; // follow the trail the leader left
        if (p.role === 'pup' && b.st === 0) { p.a = (p.a || p.k * 3.14) + dt * (p.k === 1 ? 1.5 : 1.42); near(p, b.x + Math.cos(p.a) * 2.7, b.z + Math.sin(p.a) * 2.1, 4.4); st = 2; }
        else { const q = T[Math.max(0, T.length - 1 - Math.round((p.role === 'pup' ? 1.7 + p.k * 1.25 : 2.4 + p.k * 2.7) / .5))] || [b.x, b.z], w = p.role === 'pup' ? Math.sin(S.time * 1.7 + p.k * 2) * .5 : Math.sin(S.time * 2.3 + p.k) * .35; const v = near(p, q[0] + Math.sin(b.h) * w, q[1] + Math.cos(b.h) * w, p.role === 'pup' ? 4.6 : 6.4); st = v < .25 ? (p.role === 'pup' ? 3 : b.st === 2 ? 1 : 3) : v > 2.6 ? 2 : 1; }
        p.st = st; p.vis = Math.hypot(p.x - X, p.z - Z) / Math.max(dt, .001);
      } else { if (p.tm < 0) { const f = p.role === 'lead' && !p.gone && r01() < .55 && this.L.find(q => q.boss === p && !q.gone && Math.hypot(q.x - p.x, q.z - p.z) < 9); if (f) this.swap(p, f); else this.turn(p); st = p.st; }
        if (st === 1 || st === 2) { S.stepWalk(p, dt); if ((p.x < -628 || p.x > 488 || p.z < -558 || p.z > 488) && !p.wait) { p.dir *= -1; p.wait = 3; } p.wait = Math.max(0, (p.wait || 0) - dt); } else if (st === 5) p.h += dt * 6.4; p.vis = Math.hypot(p.x - X, p.z - Z) / Math.max(dt, .001); const T = p.tr, e = T[T.length - 1]; if (!e || Math.hypot(e[0] - p.x, e[1] - p.z) > .5) { T.push([p.x, p.z]); if (T.length > 40) T.shift(); } }
      const run = p.st === 2, k = 1 - Math.exp(-dt * 7), go = st === 5 ? 1 : Math.min(1, p.vis / (run ? 2 : .7)); p.am += ((run ? 1 + go : go) - p.am) * k; p.ph += dt * (st === 5 ? 13 : run ? 6 + p.vis * 1.5 : 1.5 + p.vis * 5.4 * (p.sc < .8 ? 1.5 : 1)) * (go > .1 ? 1 : 0); p.bk = Math.max(0, p.bk - dt); const hd = st === 4 ? 1.24 : st === 3 ? .86 + Math.sin(S.time * 1.4 + p.i) * .22 : st === 0 ? .42 : p.bk > 0 ? -.5 * Math.abs(Math.sin(p.bk * 11)) : run ? -.05 : .08 * Math.sin(S.time * .9 + p.i * 2); p.hd += (hd - p.hd) * (1 - Math.exp(-dt * (p.bk > 0 ? 20 : 5))); p.ly += ((st === 0 ? 1 : 0) - p.ly) * (1 - Math.exp(-dt * 3.4)); S.dodge(p, dt); } }
  sync(k, y) { const A = this.po.array; for (const p of this.L) { const j = p.gone ? Math.min(1, p.jt * 2.2) : 0, s = k * p.sc * (1 - j * .7), x = p.x + p.ox, z = p.z + p.oz; place(this.m, p.i, x, j >= 1 ? -99 : y + p.oy + Math.sin(j * Math.PI) * 3.4, z, p.h + j * 9, s); const o = p.i * 4; A[o] = p.ph; A[o + 1] = p.am; A[o + 2] = p.hd; A[o + 3] = p.ly; if (p.food !== undefined) { if (p.st === 4 && !p.gone) { const q = .72 * s; if (p.fresh || !p.fx) { p.fresh = 0; p.fx = 1; } place(this.fm, p.food, x + Math.cos(p.h) * q, y, z - Math.sin(p.h) * q, p.h, s * .72); p.fs = 0; } else if (!p.fs) { p.fs = 1; place(this.fm, p.food, 0, -99, 0, 0, .001); } } }
    this.m.instanceMatrix.needsUpdate = this.po.needsUpdate = this.fm.instanceMatrix.needsUpdate = true; }
  show(v) { this.m.visible = this.fm.visible = v; }
}
export const localPack = (scene, sim) => new Pack(scene, sim, LOCAL, 0);
