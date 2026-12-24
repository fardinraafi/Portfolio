/* Viral Rush: a 3D endless runner starring Fifi. fardinraafi.com/projects/viral-rush
   Three.js r160, original art made from code, original music and sound made with Web Audio. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/* ================= helpers ================= */
const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const LS = { get(k, d) { try { const v = localStorage.getItem('vr-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('vr-' + k, JSON.stringify(v)); } catch (e) {} } };
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nf = n => Math.floor(n).toLocaleString('en-US');

/* ================= renderer, scene, camera ================= */
const canvas = $('cv');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isTouch, powerPreference: 'high-performance' });
let low = LS.get('low', false);
let pixelRatio = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
renderer.setPixelRatio(low ? 1 : pixelRatio);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !low;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const BG = new THREE.Color('#070b1f');
const scene = new THREE.Scene();
scene.background = BG.clone();
scene.fog = new THREE.Fog(BG.clone(), 70, 150); // light fog: only the far end fades

const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 220);
camera.position.set(0, 3.8, 7.5);

const hemi = new THREE.HemisphereLight(0xb9c6ff, 0x1a1033, 1.15);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.5);
sun.position.set(-6, 12, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 12, bottom: -6, near: 1, far: 40 });
scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0xdb2777, 0.6); rim.position.set(6, 4, -10); scene.add(rim);

function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 74 : 62; // portrait phones see a bit wider
    camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

/* ================= materials (shared, reused) ================= */
const M = {};
const mat = (k, o) => M[k] || (M[k] = new THREE.MeshStandardMaterial(o));
const glow = (k, c, i = 1.6) => mat(k, { color: c, emissive: c, emissiveIntensity: i, roughness: .4 });
const C = { navy: 0x0b1226, panel: 0x141c3a, blue: 0x2563eb, violet: 0x7c3aed, pink: 0xdb2777, lblue: 0x60a5fa, lviolet: 0xa78bfa, lpink: 0xf472b6, gold: 0xfbbf24, white: 0xe2e8f0, red: 0xe62b1e, green: 0x22c55e };
const G = {}; // shared geometries
const geo = (k, f) => G[k] || (G[k] = f());

function gradTex(w = 256, h = 16, stops = ['#2563eb', '#7c3aed', '#db2777']) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, w, 0); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const GRAD = gradTex();
function textTex(text, opts = {}) {
    const c = document.createElement('canvas'); c.width = opts.w || 512; c.height = opts.h || 128; const x = c.getContext('2d');
    if (opts.bg) { x.fillStyle = opts.bg; x.fillRect(0, 0, c.width, c.height); }
    x.font = `800 ${opts.size || 64}px Syne, DM Sans, system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = opts.color || '#fff';
    x.fillText(text, c.width / 2, c.height / 2 + 4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ================= ground & lanes ================= */
const LANES = [-2.4, 0, 2.4];
const groundTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#0a1028'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(124,58,237,.55)'; x.lineWidth = 2; x.strokeRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(96,165,250,.18)'; x.lineWidth = 1; x.beginPath(); x.moveTo(128, 0); x.lineTo(128, 256); x.moveTo(0, 128); x.lineTo(256, 128); x.stroke();
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 60); t.anisotropy = 4; return t;
})();
const ground = new THREE.Mesh(new THREE.PlaneGeometry(9, 240), new THREE.MeshStandardMaterial({ map: groundTex, roughness: .85, metalness: .1 }));
ground.rotation.x = -Math.PI / 2; ground.position.z = -100; ground.receiveShadow = true; scene.add(ground);
const sideTex = groundTex.clone(); sideTex.repeat.set(6, 60); sideTex.needsUpdate = true;
const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, color: 0x5560a0, roughness: .95 });
const side = new THREE.Mesh(new THREE.PlaneGeometry(80, 240), sideMat);
side.rotation.x = -Math.PI / 2; side.position.set(0, -0.02, -100); side.receiveShadow = true; scene.add(side);
// lane edges: two glowing strips on the road borders + lane dividers
[-4.5, 4.5].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(.12, .08, 240), glow('edge', C.violet, 2.2)); s.position.set(x, .04, -100); scene.add(s); });
[-1.2, 1.2].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(.05, .02, 240), mat('div', { color: 0x3b3f7a, emissive: 0x2a2f6a, emissiveIntensity: .8 })); s.position.set(x, .02, -100); scene.add(s); });

// distant skyline of data nodes: built once, never moves
const sky = new THREE.Group(); scene.add(sky);
{
    const pts = []; for (let i = 0; i < 26; i++) pts.push(new THREE.Vector3(rand(-90, 90), rand(14, 46), rand(-175, -150)));
    const nodeG = new THREE.SphereGeometry(.55, 10, 8);
    pts.forEach((p, i) => { const m = new THREE.Mesh(nodeG, glow('node' + (i % 3), [C.lblue, C.lviolet, C.lpink][i % 3], 2)); m.position.copy(p); sky.add(m); });
    const lp = []; pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && a.distanceTo(b) < 30) lp.push(a, b); }));
    sky.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lp), new THREE.LineBasicMaterial({ color: 0x4c3a9a, transparent: true, opacity: .55, fog: false })));
    const moon = new THREE.Mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({ map: gradTex(256, 256, ['#2563eb', '#7c3aed', '#db2777']), fog: false, transparent: true, opacity: .85 }));
    moon.position.set(28, 30, -178); sky.add(moon);
    sky.children.forEach(c => { if (c.material) c.material.fog = false; });
}

/* ================= Fifi, the player ================= */
function makeFaceTex(mode) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.fillStyle = '#060a1a'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill();
    x.fillStyle = mode === 'hit' ? '#f87171' : '#7dd3fc'; x.shadowColor = x.fillStyle; x.shadowBlur = 14;
    if (mode === 'zzz') { x.font = '800 42px system-ui'; x.textAlign = 'center'; x.fillText('zzz', 64, 76); }
    else if (mode === 'happy') { x.lineWidth = 9; x.strokeStyle = '#7dd3fc'; [44, 84].forEach(cx => { x.beginPath(); x.arc(cx, 64, 11, Math.PI, 0); x.stroke(); }); }
    else if (mode === 'hit') { x.lineWidth = 8; x.strokeStyle = '#f87171'; [44, 84].forEach(cx => { x.beginPath(); x.moveTo(cx - 9, 54); x.lineTo(cx + 9, 72); x.moveTo(cx + 9, 54); x.lineTo(cx - 9, 72); x.stroke(); }); }
    else { [44, 84].forEach(cx => { x.beginPath(); x.ellipse(cx, 62, 9, 13, 0, 0, 7); x.fill(); }); x.fillRect(52, 88, 24, 5); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const FACES = { idle: makeFaceTex('idle'), happy: makeFaceTex('happy'), hit: makeFaceTex('hit'), zzz: makeFaceTex('zzz') };
const fifi = new THREE.Group(); scene.add(fifi);
const fifiBody = new THREE.Group(); fifi.add(fifiBody);
const shellMat = new THREE.MeshStandardMaterial({ color: 0xf1f5ff, roughness: .35, metalness: .15, emissive: 0x7c3aed, emissiveIntensity: 0 });
const accentMat = new THREE.MeshStandardMaterial({ map: GRAD, roughness: .4, emissive: 0x7c3aed, emissiveIntensity: .35 });
const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.42, .38, 6, 14), shellMat); torso.position.y = .95; torso.castShadow = true; fifiBody.add(torso);
const belt = new THREE.Mesh(new THREE.TorusGeometry(.43, .06, 8, 24), accentMat); belt.rotation.x = Math.PI / 2; belt.position.y = .85; fifiBody.add(belt);
const head = new THREE.Group(); head.position.y = 1.72; fifiBody.add(head);
const skull = new THREE.Mesh(new THREE.SphereGeometry(.5, 24, 18), shellMat); skull.scale.set(1.1, .92, 1); skull.castShadow = true; head.add(skull);
const faceMat = new THREE.MeshBasicMaterial({ map: FACES.idle });
const face = new THREE.Mesh(new THREE.CircleGeometry(.38, 28), faceMat); face.position.set(0, 0, .47); head.add(face); // faces the camera (+z)
const back = new THREE.Mesh(new THREE.CircleGeometry(.3, 24), accentMat); back.position.set(0, .02, -.47); back.rotation.y = Math.PI; head.add(back);
const pack = new THREE.Mesh(new THREE.BoxGeometry(.5, .45, .2), accentMat); pack.position.set(0, 1.05, -.42); fifiBody.add(pack);
const ant = new THREE.Group(); ant.position.y = .45; head.add(ant);
ant.add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .35, 6), shellMat).translateY(.17));
const antTip = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), glow('anttip', C.lpink, 2.5)); antTip.position.y = .38; ant.add(antTip);
const limbs = {};
['L', 'R'].forEach((s, i) => {
    const sx = i ? 1 : -1;
    const arm = new THREE.Group(); arm.position.set(sx * .55, 1.18, 0); fifiBody.add(arm);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(.11, .34, 4, 8), shellMat); a.position.y = -.24; a.castShadow = true; arm.add(a);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), accentMat); hand.position.y = -.5; arm.add(hand);
    const leg = new THREE.Group(); leg.position.set(sx * .22, .55, 0); fifiBody.add(leg);
    const l = new THREE.Mesh(new THREE.CapsuleGeometry(.13, .28, 4, 8), shellMat); l.position.y = -.25; l.castShadow = true; leg.add(l);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(.24, .12, .34), accentMat); foot.position.set(0, -.5, .05); leg.add(foot);
    limbs['arm' + s] = arm; limbs['leg' + s] = leg;
});
// shield bubble and comet glow, hidden until needed
const bubble = new THREE.Mesh(new THREE.SphereGeometry(1.25, 24, 16), new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: .18, depthWrite: false }));
bubble.position.y = 1.1; bubble.visible = false; fifi.add(bubble);
const comet = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.6, 16, 1, true), new THREE.MeshBasicMaterial({ map: GRAD, transparent: true, opacity: .4, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
comet.rotation.x = -Math.PI / 2; comet.position.set(0, 1.05, 1.5); comet.visible = false; fifi.add(comet);
const blob = new THREE.Mesh(new THREE.CircleGeometry(.6, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .35, depthWrite: false }));
blob.rotation.x = -Math.PI / 2; blob.position.y = .03; scene.add(blob);

/* ================= biomes & scenery ================= */
const BIOMES = [
    { name: 'Dhaka nights', bg: '#0a0e26', ground: 0x5560a0 },
    { name: 'The office floor', bg: '#0b1030', ground: 0x4b5a8c },
    { name: 'The social feed', bg: '#120a2a', ground: 0x6a4fa0 },
    { name: 'The data center', bg: '#061224', ground: 0x3d6a9a },
    { name: 'The stage', bg: '#14060f', ground: 0x8a3a5a }
];
function box(w, h, d, m, x = 0, y = 0, z = 0) { const b = new THREE.Mesh(geo(`b${w}_${h}_${d}`, () => new THREE.BoxGeometry(w, h, d)), m); b.position.set(x, y, z); return b; }
function cyl(r, h, m, x = 0, y = 0, z = 0, seg = 10) { const c = new THREE.Mesh(geo(`c${r}_${h}_${seg}`, () => new THREE.CylinderGeometry(r, r, h, seg)), m); c.position.set(x, y, z); return c; }
const heartShape = (() => { const s = new THREE.Shape(); s.moveTo(0, -.9); s.bezierCurveTo(-1.4, 0, -1, 1.1, 0, .55); s.bezierCurveTo(1, 1.1, 1.4, 0, 0, -.9); return s; })();
const heartGeo = new THREE.ExtrudeGeometry(heartShape, { depth: .3, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 });
heartGeo.center();
const BILLBOARDS = ['GO VIRAL', 'B2B LEADS', 'FRKR', 'HOOK LAB', 'MARTECH', '17K+', 'NO SPAM', 'CONTENT'];
const billTex = {};
const billMat = t => M['bill' + t] || (M['bill' + t] = new THREE.MeshBasicMaterial({ map: billTex[t] || (billTex[t] = textTex(t, { bg: '#1b0f3d', color: '#f472b6', size: 70 })) }));

const PROPS = [
    // 0 Dhaka nights: buildings with lit windows, rickshaws, tea stalls, billboards
    [() => { const g = new THREE.Group(); const h = rand(6, 16), w = rand(3, 5); g.add(box(w, h, 4, mat('bld', { color: 0x161d3e, roughness: .9 }), 0, h / 2, 0));
        for (let y = 1.5; y < h - 1; y += 1.8) g.add(box(w * .8, .35, .05, glow('win' + ((y | 0) % 3), [C.gold, C.lpink, C.lblue][(y | 0) % 3], .9), 0, y, 2.03)); return g; },
     () => { const g = new THREE.Group(); g.add(box(1.4, .6, 1, mat('rk', { color: 0x22c55e, roughness: .6 }), 0, .9, 0)); g.add(box(1.5, .9, .1, mat('rkh', { color: 0xdb2777 }), 0, 1.6, -.4));
        [-0.6, 0.6].forEach(x => g.add(cyl(.38, .1, mat('wheel', { color: 0x111111 }), x, .38, .55, 12).rotateZ(Math.PI / 2).rotateY(Math.PI / 2))); g.rotation.y = Math.PI / 2; return g; },
     () => { const g = new THREE.Group(); g.add(box(2.2, 1, 1.4, mat('stall', { color: 0x7c4a2a }), 0, .5, 0)); g.add(box(2.6, .12, 1.8, glow('awn', C.pink, .5), 0, 2.2, 0)); g.add(cyl(.05, 1.2, mat('pole', { color: 0x888888 }), -1.1, 1.6, .7)); g.add(cyl(.05, 1.2, M.pole, 1.1, 1.6, .7)); g.add(cyl(.12, .25, glow('tea', C.gold, 1), 0, 1.15, .3)); return g; },
     () => { const g = new THREE.Group(); g.add(cyl(.12, 6, mat('pole', { color: 0x888888 }), 0, 3, 0)); const b = new THREE.Mesh(geo('bill', () => new THREE.PlaneGeometry(5, 1.6)), billMat(pick(BILLBOARDS))); b.position.y = 6.5; g.add(b); return g; }],
    // 1 office: desks with monitors, whiteboards, plants
    [() => { const g = new THREE.Group(); g.add(box(2.4, .1, 1.2, mat('desk', { color: 0xcbd5e1 }), 0, 1, 0)); [-1, 1].forEach(x => g.add(box(.08, 1, 1, M.desk, x, .5, 0)));
        g.add(box(1.1, .7, .06, mat('mon', { color: 0x111827 }), 0, 1.55, -.2)); g.add(box(1, .6, .02, glow('scr', C.lblue, 1.1), 0, 1.55, -.16)); return g; },
     () => { const g = new THREE.Group(); g.add(box(3.4, 2, .1, mat('wb', { color: 0xf8fafc }), 0, 2, 0)); [[-1, 2.4, C.gold], [0, 1.8, C.lpink], [1, 2.3, C.lblue]].forEach(([x, y, c], i) => g.add(box(.45, .45, .03, glow('note' + i, c, .6), x, y, .07))); g.add(cyl(.05, 1, M.pole || mat('pole', { color: 0x888888 }), 0, .5, 0)); return g; },
     () => { const g = new THREE.Group(); g.add(cyl(.35, .6, mat('pot', { color: 0xdb2777 }), 0, .3, 0)); const l = new THREE.Mesh(geo('ico', () => new THREE.IcosahedronGeometry(.8, 0)), mat('leaf', { color: 0x16a34a, flatShading: true })); l.position.y = 1.2; g.add(l); return g; }],
    // 2 social feed: giant phones, like hearts, comment bubbles
    [() => { const g = new THREE.Group(); g.add(box(2.6, 5, .3, mat('phone', { color: 0x0f172a, metalness: .4, roughness: .3 }), 0, 3, 0)); const s = new THREE.Mesh(geo('pscr', () => new THREE.PlaneGeometry(2.3, 4.5)), new THREE.MeshBasicMaterial({ map: GRAD })); s.position.set(0, 3, .16); g.add(s);
        g.add(box(1.6, .3, .02, mat('pbar', { color: 0xffffff }), 0, 4.4, .18)); g.add(box(1.8, .9, .02, mat('pcard', { color: 0x1e1b4b }), 0, 2.6, .18)); return g; },
     () => { const h = new THREE.Mesh(heartGeo, glow('heart', C.lpink, 1)); h.scale.setScalar(rand(1.2, 1.8)); h.position.y = rand(3, 5); h.rotation.z = Math.PI; const g = new THREE.Group(); g.add(h); return g; },
     () => { const g = new THREE.Group(); g.add(box(2.4, 1.2, .3, mat('bub', { color: 0xf1f5f9 }), 0, 3.6, 0)); g.add(box(.4, .4, .3, M.bub, -.8, 2.9, 0).rotateZ(.8)); [-0.6, 0, .6].forEach(x => g.add(box(.25, .25, .05, mat('bdot', { color: 0x7c3aed }), x, 3.6, .17))); return g; }],
    // 3 data center: server racks, charts
    [() => { const g = new THREE.Group(); g.add(box(1.6, 4.4, 1.4, mat('rack', { color: 0x111827, metalness: .5, roughness: .4 }), 0, 2.2, 0)); for (let y = .6; y < 4.2; y += .45) g.add(box(1.3, .06, .02, glow('led' + ((y * 10 | 0) % 2), (y * 10 | 0) % 2 ? C.lblue : C.green, 1.8), 0, y, .72)); return g; },
     () => { const g = new THREE.Group(); [1.2, 2.4, 1.8, 3.4, 4.2].forEach((h, i) => g.add(box(.5, h, .5, glow('bar' + i, [C.blue, C.violet, C.pink, C.lviolet, C.lblue][i], .7), i * .7 - 1.4, h / 2, 0))); return g; },
     () => { const g = new THREE.Group(); g.add(box(.3, 3, .3, mat('cab', { color: 0x334155 }), 0, 1.5, 0)); g.add(box(.3, .3, 5, M.cab, 0, 3, -2.3)); return g; }],
    // 4 stage: the giant red X, spotlights, crowd
    [() => { const g = new THREE.Group(); const m = glow('redx', C.red, 1.3); const a = box(1.1, 7, .8, m, 0, 3.6, 0); a.rotation.z = .55; const b = box(1.1, 7, .8, m, 0, 3.6, 0); b.rotation.z = -.55; g.add(a, b); return g; },
     () => { const g = new THREE.Group(); g.add(cyl(.15, 7, mat('truss', { color: 0x334155 }), 0, 3.5, 0)); const cone = new THREE.Mesh(geo('spot', () => new THREE.ConeGeometry(1.4, 6, 16, 1, true)), new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
        cone.position.set(0, 4, 0); g.add(cone); return g; },
     () => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(geo('crowd', () => new THREE.CapsuleGeometry(.28, .6, 3, 6)), mat('crowdm', { color: 0x1e1b4b })); p.position.set(i * .7 - 1.4, .7 + Math.random() * .2, Math.random() * .6); g.add(p); } return g; }]
];

/* ================= world objects ================= */
const ents = [];   // obstacles, walls, items, power ups, guests' hazards
const props = [];  // side scenery
const bolts = [];  // Fifi's sparks
const fx = [];     // short particle bursts
const H = 'obstacle';

const orbGeo = new THREE.IcosahedronGeometry(.32, 1);
const orbMat = new THREE.MeshStandardMaterial({ map: GRAD, emissive: 0x7c3aed, emissiveIntensity: 1.1, roughness: .2, metalness: .3 });
const ITEM_DEFS = {
    heart: { pts: 100, make: () => { const m = new THREE.Mesh(heartGeo, glow('iheart', C.lpink, 1.4)); m.scale.setScalar(.42); m.rotation.z = Math.PI; return m; }, label: '+100 ♥' },
    gold: { pts: 1000, make: () => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo('star', () => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .25 : .6, a = i / 10 * Math.PI * 2 - Math.PI / 2; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .15, bevelEnabled: false }).center(); }), glow('gold', C.gold, 2))); return g; }, label: '+1000 VIRAL ★' },
    lead: { pts: 50, make: () => { const g = new THREE.Group(); g.add(box(.7, .45, .05, mat('card', { color: 0xf8fafc })), box(.2, .2, .06, glow('cav', C.blue, 1), -.18, .03, .01), box(.25, .05, .06, mat('cl', { color: 0x7c3aed }), .14, .07, .01)); return g; }, label: '+50 lead' },
    cert: { pts: 50, make: () => { const g = new THREE.Group(); g.add(cyl(.12, .8, mat('scroll', { color: 0xfef3c7 }), 0, 0, 0).rotateZ(Math.PI / 2)); g.add(cyl(.13, .12, glow('seal', C.red, .9))); return g; }, label: '+50 certificate' },
    shoe: { pts: 50, make: () => { const g = new THREE.Group(); g.add(box(.7, .25, .3, mat('sole', { color: 0xffffff }), 0, -.1, 0), box(.5, .3, .3, glow('upper', C.violet, .6), -.08, .15, 0)); return g; }, label: '+50 sneaker' },
    coffee: { pts: 50, make: () => { const g = new THREE.Group(); g.add(cyl(.2, .45, mat('cup', { color: 0xf8fafc }), 0, 0, 0, 12), cyl(.21, .1, glow('sleeve', C.pink, .5), 0, 0, 0, 12)); return g; }, label: '+50 coffee' },
    play: { pts: 50, make: () => { const g = new THREE.Group(); g.add(box(.7, .5, .12, glow('yt', C.pink, .8))); const t = new THREE.Mesh(geo('tri', () => new THREE.ConeGeometry(.16, .25, 3)), mat('tri', { color: 0xffffff })); t.rotation.z = -Math.PI / 2; t.position.z = .07; g.add(t); return g; }, label: '+50 content' },
    trophy: { pts: 50, make: () => { const g = new THREE.Group(); const m = glow('troph', C.gold, 1); g.add(cyl(.22, .3, m, 0, .15, 0, 12), cyl(.05, .25, m, 0, -.12, 0), box(.35, .08, .2, m, 0, -.27, 0)); return g; }, label: '+50 trophy' }
};
const POWERS = {
    shield: { icon: '🛡', name: 'Firewall shield', dur: 0, color: C.lblue },
    magnet: { icon: '🧲', name: 'Algorithm magnet', dur: 8, color: C.lviolet },
    x2: { icon: '🚀', name: 'Boosted post x2', dur: 10, color: C.lpink },
    auto: { icon: '🤖', name: 'AI autopilot', dur: 6, color: C.gold }
};
const powerTex = {};
function makePower(k) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(geo('pring', () => new THREE.TorusGeometry(.5, .07, 8, 24)), glow('pr' + k, POWERS[k].color, 2));
    const t = powerTex[k] || (powerTex[k] = textTex(POWERS[k].icon, { w: 128, h: 128, size: 80 }));
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false })); s.scale.setScalar(.8);
    g.add(ring, s); return g;
}

// obstacles: low = jump, high = slide, block = change lane, wall = shoot or change lane
const OB_TEX = {};
const obLabel = (t, bg, col) => M['obl' + t] || (M['obl' + t] = new THREE.MeshBasicMaterial({ map: OB_TEX[t] || (OB_TEX[t] = textTex(t, { bg, color: col, size: 46, w: 512, h: 128 })) }));
function makeObstacle(kind, variant) {
    const g = new THREE.Group(); let w = 1.9, h, top, bottom = 0, label;
    if (kind === 'low') {
        h = .95; top = .95;
        if (variant === 0) { // cold email pile
            for (let i = 0; i < 4; i++) g.add(box(1.5, .2, 1, mat('env' + (i % 2), { color: i % 2 ? 0xe2e8f0 : 0xcbd5e1 }), rand(-.1, .1), .12 + i * .21, 0).rotateY(rand(-.15, .15)));
            g.add(box(.5, .5, .02, glow('envx', C.lblue, .8), 0, .95, .5)); label = 'COLD EMAILS';
        } else if (variant === 1) { // paywall barrier
            g.add(box(1.9, .7, .25, glow('paywall', C.gold, .6), 0, .45, 0)); g.add(box(.16, .9, .16, mat('post', { color: 0x334155 }), -.95, .45, 0), box(.16, .9, .16, M.post, .95, .45, 0)); label = 'PAYWALL';
        } else { // ringing phone
            g.add(box(.9, .2, 1.5, mat('ph', { color: 0x111827 }), 0, .12, 0).rotateX(-.2)); g.add(box(.8, .02, 1.3, glow('phs', C.lpink, 1.2), 0, .24, 0).rotateX(-.2)); g.add(box(1.9, .5, .3, mat('phb', { color: 0x1e293b }), 0, .55, .2)); label = 'RINGING';
        }
    } else if (kind === 'high') {
        bottom = 1.15; top = 3.4; h = top;
        g.add(box(.16, 3.4, .16, mat('post', { color: 0x334155 }), -.95, 1.7, 0), box(.16, 3.4, .16, M.post, .95, 1.7, 0));
        const banner = new THREE.Mesh(geo('bannerG', () => new THREE.PlaneGeometry(1.9, .9)), obLabel(variant ? 'SPAM CLOUD' : 'SEEN, NO REPLY', variant ? '#3b0d2e' : '#1e1b4b', variant ? '#f9a8d4' : '#c4b5fd'));
        banner.position.set(0, 1.85, 0); g.add(banner); g.add(box(1.9, .05, .05, glow('cable', C.lviolet, 1.4), 0, 1.4, 0));
        label = variant ? 'SPAM' : 'NO REPLY';
    } else if (kind === 'block') {
        h = 3; top = 3;
        g.add(box(1.9, 2.8, 1.2, mat('blk', { color: 0x2a1446, roughness: .7 }), 0, 1.4, 0));
        const f = new THREE.Mesh(geo('blkf', () => new THREE.PlaneGeometry(1.7, .8)), obLabel(variant ? '404 BROKEN LINK' : 'JUNK MAIL', '#140a26', '#f472b6')); f.position.set(0, 1.6, .61); g.add(f);
    } else { // wall
        h = 3; top = 3;
        const name = ['CREATIVE BLOCK', 'NO BUDGET', 'AD FATIGUE'][variant];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) g.add(box(.6, .66, .45, mat('brick' + ((r + c) % 2), { color: (r + c) % 2 ? 0x4c1d95 : 0x5b21b6, roughness: .8 }), (c - 1) * .63 + (r % 2 ? .1 : 0), .35 + r * .7, 0));
        const f = new THREE.Mesh(geo('wallf', () => new THREE.PlaneGeometry(1.9, .5)), obLabel(name, '#0f0a1e', '#fde68a')); f.position.set(0, 1.5, .24); g.add(f);
    }
    g.traverse(o => { if (o.isMesh) o.castShadow = !low; });
    return { mesh: g, w, top, bottom };
}

/* ================= bosses & guests ================= */
const BOSSES = [
    { name: 'THE SPAM KRAKEN', sub: 'An inbox monster', hp: 26, color: C.pink, attacks: ['low', 'high', 'block'] },
    { name: 'THE ALGORITHM OVERLORD', sub: 'It sees everything', hp: 32, color: C.lviolet, attacks: ['block', 'high', 'beam'] },
    { name: 'THE AD BLOCKER WALL', sub: 'Shoot the weak spots', hp: 38, color: C.lblue, attacks: ['low', 'block', 'wallrow'] },
    { name: 'THE FINAL PITCH', sub: 'Close the deal', hp: 44, color: C.gold, attacks: ['high', 'low', 'block', 'beam'] }
];
function makeBoss(i) {
    const g = new THREE.Group(), c = BOSSES[i].color;
    const core = glow('bcore' + i, c, 1.2), dark = mat('bdark', { color: 0x140b2e, roughness: .6 });
    if (i === 0) { // kraken: an envelope head with tentacles
        g.add(box(4, 2.6, 1.4, mat('benv', { color: 0xe2e8f0 }), 0, 4.5, 0));
        const flap = box(4, 2.2, .1, mat('bflap', { color: 0xcbd5e1 }), 0, 5.2, .72); flap.rotation.x = .5; g.add(flap);
        [-1, 1].forEach(x => g.add(box(.7, .7, .1, core, x, 4.6, .76)));
        for (let k = 0; k < 6; k++) { const t = cyl(.28, 3.2, core, (k - 2.5) * .75, 1.8, 0, 8); t.rotation.z = (k - 2.5) * .12; g.add(t); }
    } else if (i === 1) { // overlord: one huge eye made of screens
        const eye = new THREE.Mesh(new THREE.SphereGeometry(2.3, 24, 18), dark); eye.position.y = 4.4; g.add(eye);
        const iris = new THREE.Mesh(new THREE.CircleGeometry(1.1, 28), core); iris.position.set(0, 4.4, 2.31); g.add(iris);
        const pupil = new THREE.Mesh(new THREE.CircleGeometry(.45, 20), new THREE.MeshBasicMaterial({ color: 0x000000 })); pupil.position.set(0, 4.4, 2.33); g.add(pupil);
        for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const s = box(1, .7, .1, glow('bscr', C.lblue, 1), Math.cos(a) * 3.3, 4.4 + Math.sin(a) * 3.3, 0); s.rotation.z = a; g.add(s); }
    } else if (i === 2) { // ad blocker fortress
        g.add(box(8, 4.4, 1.6, dark, 0, 2.2, 0));
        for (let k = -3; k <= 3; k += 2) g.add(box(1.2, 1, 1.6, dark, k, 4.9, 0));
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), obLabel('SKIP AD ▶', '#0f172a', '#93c5fd')); sign.position.set(0, 2.8, .81); g.add(sign);
        [-2.4, 0, 2.4].forEach(x => g.add(new THREE.Mesh(new THREE.CircleGeometry(.45, 16), core).translateX(x).translateY(1.2).translateZ(.82)));
    } else { // final pitch boardroom screen
        g.add(box(7.5, 4.4, .4, mat('bframe', { color: 0x0f172a, metalness: .5 }), 0, 4, 0));
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.9), new THREE.MeshBasicMaterial({ map: GRAD })); scr.position.set(0, 4, .21); g.add(scr);
        const t = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.2), new THREE.MeshBasicMaterial({ map: textTex('CONVINCE ME.', { color: '#ffffff', size: 74 }), transparent: true })); t.position.set(0, 4, .23); g.add(t);
        g.add(cyl(.25, 2, dark, 0, 1, 0));
    }
    g.userData.core = core; return g;
}
function makeKai() {
    const g = new THREE.Group();
    const suit = new THREE.MeshStandardMaterial({ map: GRAD, roughness: .5 }), skin = mat('skin', { color: 0xf1c27d });
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(.38, .7, 4, 10), suit); b.position.y = 1.1; g.add(b);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.32, 14, 10), skin); hd.position.y = 1.95; g.add(hd);
    const hair = mat('hair', { color: 0x111827, flatShading: true });
    for (let k = 0; k < 7; k++) { const sp = new THREE.Mesh(geo('spike', () => new THREE.ConeGeometry(.12, .5, 5)), hair); const a = k / 7 * Math.PI - Math.PI / 2; sp.position.set(Math.sin(a) * .22, 2.2 + Math.cos(a) * .05, -.05); sp.rotation.z = -a * .9; g.add(sp); }
    const aura = new THREE.Mesh(new THREE.SphereGeometry(1.1, 18, 12), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); aura.position.y = 1.3; g.add(aura);
    g.userData.aura = aura; return g;
}
function makeTitan() {
    const g = new THREE.Group(), skin = mat('tskin', { color: 0x3b2a5a, roughness: .6 }), m = glow('tg', C.green, 1.2);
    g.add(box(3.2, 3, 1.8, skin, 0, 4.5, 0)); g.add(box(1.4, 1.2, 1.2, skin, 0, 6.6, 0)); [-0.35, .35].forEach(x => g.add(box(.25, .14, .05, m, x, 6.7, .62)));
    [-2.2, 2.2].forEach(x => { g.add(box(1.1, 3, 1.1, skin, x, 4.2, 0)); g.add(box(1.3, 1.2, 1.3, m, x, 2.5, 0)); });
    [-0.8, .8].forEach(x => g.add(box(1.1, 3, 1.2, skin, x, 1.5, 0)));
    const aura = new THREE.Mesh(new THREE.SphereGeometry(4.2, 18, 12), new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending })); aura.position.y = 4; g.add(aura);
    g.traverse(o => { if (o.isMesh) o.castShadow = !low; }); return g;
}
const CREW_COLORS = [0x60a5fa, 0xf472b6, 0xfbbf24, 0x22c55e, 0xa78bfa];
function makeCrewbot(color, impostor) {
    const g = new THREE.Group(), m = mat('crew' + color, { color, roughness: .45 });
    const b = new THREE.Mesh(geo('crewb', () => new THREE.BoxGeometry(.7, .6, .6)), m); b.position.y = .55; g.add(b);
    const scr = new THREE.Mesh(geo('crews', () => new THREE.PlaneGeometry(.5, .3)), new THREE.MeshBasicMaterial({ color: impostor ? 0xef4444 : 0x0f172a })); scr.position.set(0, .6, .31); g.add(scr);
    [-0.12, .12].forEach(x => { const e = new THREE.Mesh(geo('crewe', () => new THREE.CircleGeometry(.05, 8)), new THREE.MeshBasicMaterial({ color: impostor ? 0xfde047 : 0x7dd3fc })); e.position.set(x, .62, .32); g.add(e); });
    const ant2 = new THREE.Mesh(geo('crewa', () => new THREE.SphereGeometry(.07, 8, 6)), glow('crewant' + (impostor ? 'i' : ''), impostor ? C.red : C.lviolet, 2)); ant2.position.y = 1.05; g.add(ant2);
    g.add(cyl(.02, .2, mat('pole', { color: 0x888888 }), 0, .93, 0));
    [-0.2, .2].forEach(x => g.add(box(.18, .25, .2, mat('crewf', { color: 0x1e293b }), x, .12, 0)));
    return g;
}

/* ================= audio: original music + sound effects ================= */
const audio = {
    ctx: null, master: null, music: null, sfx: null, on: LS.get('mute', false) ? false : true, musicOn: LS.get('music', true), sfxOn: LS.get('sfx', true),
    step: 0, next: 0, timer: null, mode: 'run', intensity: 0,
    init() {
        if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
        this.music = this.ctx.createGain(); this.sfx = this.ctx.createGain(); this.music.connect(this.master); this.sfx.connect(this.master);
        const comp = this.ctx.createDynamicsCompressor(); this.master.disconnect(); this.master.connect(comp); comp.connect(this.ctx.destination);
        this.noiseBuf = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate); const d = this.noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        this.apply(); this.next = this.ctx.currentTime + .1; this.timer = setInterval(() => this.schedule(), 25);
    },
    apply() { if (!this.ctx) return; this.master.gain.value = this.on ? .9 : 0; this.music.gain.value = this.musicOn ? .32 : 0; this.sfx.gain.value = this.sfxOn ? .55 : 0; },
    tone(f, t, dur, type = 'sine', vol = .3, dest = this.sfx, f2) {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .02);
    },
    noise(t, dur, vol = .2, freq = 2000, dest = this.sfx, type = 'bandpass') {
        const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain(); s.buffer = this.noiseBuf; f.type = type; f.frequency.value = freq;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(g); g.connect(dest); s.start(t); s.stop(t + dur + .02);
    },
    // a synthwave groove: four-on-the-floor kick, offbeat hats, bass, and an arp that joins as you speed up
    schedule() {
        if (!this.ctx || !this.musicOn || !this.on) { if (this.ctx) this.next = this.ctx.currentTime + .05; return; }
        const bpm = this.mode === 'boss' ? 128 + this.intensity * 14 : 104 + this.intensity * 30, sp = 60 / bpm / 4;
        const RUN = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]], BOSS = [[45, 48, 52, 57], [44, 47, 52, 56], [42, 45, 49, 54], [44, 47, 50, 56]];
        while (this.next < this.ctx.currentTime + .12) {
            const t = this.next, s = this.step % 16, bar = Math.floor(this.step / 16) % 4, ch = (this.mode === 'boss' ? BOSS : RUN)[bar], mt = n => 440 * Math.pow(2, (n - 69) / 12), m = this.music;
            if (this.mode === 'calm') { if (s % 8 === 0) ch.forEach((n, i) => this.tone(mt(n + 12), t + i * .02, 1.6, 'triangle', .05, m)); }
            else {
                if (s % 4 === 0) { this.tone(120, t, .18, 'sine', .55, m, 40); }
                if (s % 4 === 2) this.noise(t, .05, .08, 8000, m, 'highpass');
                if (this.mode === 'boss' && s % 8 === 4) this.noise(t, .12, .16, 1800, m);
                if (s % 2 === 0) this.tone(mt(ch[0] - 12 + (s % 8 === 6 ? 7 : 0)), t, sp * 1.8, 'sawtooth', .09, m);
                if (this.intensity > .25 || this.mode === 'boss') { const n = ch[[0, 1, 2, 3, 2, 1, 3, 2][s % 8]] + 12; this.tone(mt(n), t, sp * 1.5, 'square', .028, m); }
                if (s === 0 && bar % 2 === 0) ch.slice(1).forEach(n => this.tone(mt(n + 12), t, sp * 14, 'triangle', .03, m));
            }
            this.step++; this.next += sp;
        }
    },
    play(name, p = 0) {
        if (!this.ctx || !this.on || !this.sfxOn) return; const t = this.ctx.currentTime;
        switch (name) {
            case 'jump': this.tone(380, t, .18, 'sine', .25, this.sfx, 760); break;
            case 'jump2': this.tone(560, t, .2, 'sine', .25, this.sfx, 1200); break;
            case 'slide': this.noise(t, .25, .18, 900); break;
            case 'slam': this.tone(300, t, .22, 'sawtooth', .18, this.sfx, 60); break;
            case 'land': this.tone(110, t, .08, 'sine', .25, this.sfx, 60); break;
            case 'lane': this.noise(t, .07, .06, 3000); break;
            case 'shoot': this.tone(1200, t, .1, 'square', .07, this.sfx, 500); break;
            case 'break': this.noise(t, .35, .35, 700); this.tone(160, t, .25, 'sawtooth', .15, this.sfx, 50); break;
            case 'orb': this.tone(660 * Math.pow(2, Math.min(p, 24) / 24), t, .12, 'sine', .14); break;
            case 'heart': this.tone(880, t, .1, 'triangle', .18); this.tone(1320, t + .07, .16, 'triangle', .16); break;
            case 'gold': [880, 1100, 1320, 1760].forEach((f, i) => this.tone(f, t + i * .06, .25, 'triangle', .16)); break;
            case 'item': this.tone(990, t, .12, 'triangle', .15); break;
            case 'power': [523, 659, 784, 1046].forEach((f, i) => this.tone(f, t + i * .05, .2, 'square', .07)); break;
            case 'skill': this.tone(740, t, .1, 'triangle', .14); this.tone(988, t + .06, .14, 'triangle', .14); break;
            case 'viral': this.tone(200, t, .9, 'sawtooth', .16, this.sfx, 1600); [523, 659, 784].forEach(f => this.tone(f * 2, t + .3, .9, 'triangle', .08)); break;
            case 'hit': this.tone(140, t, .35, 'sawtooth', .3, this.sfx, 40); this.noise(t, .2, .25, 400); break;
            case 'shieldpop': this.tone(900, t, .3, 'sine', .2, this.sfx, 200); break;
            case 'bosshit': this.tone(220, t, .12, 'square', .1, this.sfx, 120); break;
            case 'bossin': this.tone(80, t, 1.2, 'sawtooth', .2, this.sfx, 55); this.noise(t, 1.2, .1, 300); break;
            case 'win': [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, t + i * .09, .5, 'triangle', .16)); break;
            case 'banner': this.noise(t, .4, .08, 1500); break;
            case 'over': [392, 330, 262, 196].forEach((f, i) => this.tone(f, t + i * .14, .4, 'triangle', .16)); break;
            case 'guest': this.tone(330, t, .15, 'square', .08); this.tone(495, t + .12, .25, 'square', .08); break;
        }
    }
};

/* ================= game state ================= */
const S = {};
function resetState() {
    Object.assign(S, {
        mode: 'menu', t: 0, dist: 0, speed: 14, baseSpeed: 14, score: 0, orbs: 0, leads: 0, walls: 0, bosses: 0, rivals: 0,
        lane: 1, x: 0, y: 0, vy: 0, air: 0, jumps: 0, slide: 0, slam: false, laneT: 0, lastLane: 1,
        chain: 0, chainT: 0, meter: 0, viral: 0, inv: 0, hitT: 0, shoot: 0,
        p: { shield: 0, magnet: 0, x2: 0, auto: 0 }, nextRow: 30, level: 1, biome: 0, nextProp: 0,
        boss: null, guest: null, guestCd: 32, neon: 0, bonus: 0, run: null, startedAt: 0, pausedAt: 0, coach: 0, tips: 0
    });
    S.best = LS.get('best', 0);
}
resetState();

/* ================= UI helpers ================= */
const ui = {
    show(id) { ['menu', 'pause', 'over', 'boardScr', 'loading'].forEach(s => $(s).hidden = s !== id); },
    banner(big, small = '', ms = 1600) { const b = $('banner'); b.innerHTML = big + (small ? `<small>${small}</small>` : ''); b.classList.add('on'); clearTimeout(this.bt); this.bt = setTimeout(() => b.classList.remove('on'), ms); audio.play('banner'); },
    toast(t, ms = 2200) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), ms); },
    pop(text, wpos, color = '#fff') {
        if ($('pops').childElementCount > 14) return;
        const v = wpos.clone().project(camera); if (v.z > 1) return;
        const d = document.createElement('div'); d.className = 'pop'; d.textContent = text; d.style.color = color;
        d.style.left = (v.x * .5 + .5) * innerWidth + 'px'; d.style.top = (-v.y * .5 + .5) * innerHeight + 'px';
        $('pops').appendChild(d); setTimeout(() => d.remove(), 900);
    },
    pills() {
        const el = $('pills'); let h = '';
        for (const k in S.p) { const v = S.p[k]; if (!v) continue; const P = POWERS[k]; h += `<div class="pill">${P.icon} ${P.name}${P.dur ? `<i style="width:${v / P.dur * 100}%"></i>` : ''}</div>`; }
        if (S.viral > 0) h += `<div class="pill">⚡ GOING VIRAL<i style="width:${S.viral / 6 * 100}%"></i></div>`;
        if (S.neon > 0) h += `<div class="pill">🌈 Neon mode<i style="width:${S.neon / 10 * 100}%"></i></div>`;
        if (S.bonus > 0) h += `<div class="pill">🪝 Hook Lab bonus<i style="width:${S.bonus / 6 * 100}%"></i></div>`;
        if (el._h !== h) { el.innerHTML = h; el._h = h; }
    }
};
const mult = () => Math.min(5, 1 + Math.floor(S.chain / 8));
function addScore(n, pos, label, color) { const v = n * (S.p.x2 ? 2 : 1); S.score += v; if (label && pos) ui.pop(label || '+' + v, pos, color); return v; }
function fillMeter(n) { if (S.viral > 0) return; const was = S.meter >= 100; S.meter = Math.min(100, S.meter + n); if (!was && S.meter >= 100) { ui.toast(isTouch ? 'Go Viral is ready! Tap ⚡' : 'Go Viral is ready! Press E'); audio.play('skill'); } }
function skill(name, pts, pos) { addScore(pts, pos, name + ' +' + pts * (S.p.x2 ? 2 : 1), '#a78bfa'); fillMeter(16); audio.play('skill'); }

/* ================= spawning ================= */
const SPAWN_Z = -120;
function spawn(e, lane, z, y = 0) { e.lane = lane; e.z = z; e.mesh.position.set(LANES[lane], y, z); scene.add(e.mesh); ents.push(e); return e; }
function spawnObstacle(kind, lane, z) {
    const variant = kind === 'wall' ? (Math.random() * 3) | 0 : kind === 'low' ? (Math.random() * 3) | 0 : (Math.random() * 2) | 0;
    const o = makeObstacle(kind, variant);
    return spawn({ type: H, kind, mesh: o.mesh, top: o.top, bottom: o.bottom, hp: kind === 'wall' ? 2 : 0, passed: false }, lane, z);
}
function spawnOrbLine(lane, z, n = 6, arc = false) {
    for (let i = 0; i < n; i++) {
        const m = new THREE.Mesh(orbGeo, orbMat), y = arc ? 1 + Math.sin(i / (n - 1) * Math.PI) * 2.2 : 1;
        spawn({ type: 'orb', mesh: m, r: .9 }, lane, z - i * 2.2, y);
    }
}
function spawnItem(kind, lane, z, y = 1.1) { const m = ITEM_DEFS[kind].make(); return spawn({ type: 'item', kind, mesh: m, r: 1 }, lane, z, y); }
function spawnPower(k, lane, z) { return spawn({ type: 'power', kind: k, mesh: makePower(k), r: 1.1 }, lane, z, 1.3); }

function spawnRow() {
    const z = SPAWN_Z, lvl = S.level, density = Math.min(.85, .42 + lvl * .05);
    if (S.boss) return; // the boss controls spawning
    if (S.coach > 0 && S.coach < 5) { coachRow(z); return; }
    const free = [0, 1, 2]; const used = [];
    // obstacles: never block all three lanes with things you cannot jump, slide or shoot
    const nOb = Math.random() < density ? (Math.random() < .25 + lvl * .03 ? 2 : 1) : 0;
    for (let i = 0; i < nOb; i++) {
        const lane = free.splice((Math.random() * free.length) | 0, 1)[0]; used.push(lane);
        const r = Math.random(); const kind = r < .32 ? 'low' : r < .58 ? 'high' : r < .8 ? 'block' : 'wall';
        spawnObstacle(kind, lane, z);
    }
    // orbs in a free lane, sometimes arcing over a low obstacle
    if (Math.random() < .8) { const lane = free.length ? pick(free) : pick(used); spawnOrbLine(lane, z - 2, 5 + ((Math.random() * 4) | 0), Math.random() < .2); }
    else if (used.length) { const lane = used[0]; const ob = ents[ents.length - 1]; if (ob && ob.kind === 'low') spawnOrbLine(lane, z + 4, 5, true); }
    // items and power ups
    const r2 = Math.random(), lane2 = free.length ? pick(free) : 1;
    if (r2 < .004 + (S.bonus ? .05 : 0)) spawnItem('gold', lane2, z - 8, 1.4);
    else if (r2 < .07) spawnItem('heart', lane2, z - 8);
    else if (r2 < .16) spawnItem(pick(['lead', 'lead', 'cert', 'shoe', 'coffee', 'play', 'trophy']), lane2, z - 8);
    else if (r2 < .195) spawnPower(pick(['shield', 'magnet', 'x2', 'auto']), lane2, z - 8);
    else if (r2 < .198 && S.level > 1) spawnPortal(lane2, z - 10);
}
function spawnPortal(lane, z) {
    const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(1.2, .12, 10, 32), glow('portal', C.lpink, 2.4)));
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .4), new THREE.MeshBasicMaterial({ map: textTex('HOOK LAB', { color: '#fff', size: 60 }), transparent: true })); s.position.y = 1.6; g.add(s);
    spawn({ type: 'portal', mesh: g, r: 1.3 }, lane, z, 1.4);
}
function spawnProp(z) {
    const list = PROPS[S.biome];
    [-1, 1].forEach(sd => {
        if (Math.random() < .25) return;
        const p = pick(list)(); p.position.set(sd * rand(6.5, 10), 0, z + rand(-2, 2)); p.rotation.y = sd > 0 ? -Math.PI / 2 + rand(-.3, .3) : Math.PI / 2 + rand(-.3, .3);
        if (p.children[0] && p.children[0].geometry && p.children[0].geometry.type === 'PlaneGeometry') p.rotation.y = 0;
        p.traverse(o => { if (o.isMesh && !low) o.castShadow = false; });
        scene.add(p); props.push(p);
    });
}

/* ================= first-run coach ================= */
const COACH = isTouch
    ? [['👆', 'Swipe left or right to switch lanes', 'lane'], ['☝️', 'Tap or swipe up to jump. Tap again to double jump', 'jump'], ['👇', 'Swipe down to slide under banners', 'slide'], ['✦', 'Tap ✦ to shoot walls', 'shoot']]
    : [['⬅️➡️', 'Press ← → (or A D) to switch lanes', 'lane'], ['⎵', 'Press Space to jump. Twice to double jump', 'jump'], ['⬇️', 'Press ↓ (or S) to slide under banners', 'slide'], ['F', 'Press F (or J) to shoot walls', 'shoot']];
function coachShow() { if (S.coach < 1 || S.coach > 4) { $('coach').hidden = true; return; } const c = COACH[S.coach - 1]; $('coach').hidden = false; $('coach').innerHTML = `<span class="hand">${c[0]}</span>${c[1]}`; }
function coachDid(act) { if (S.coach >= 1 && S.coach <= 4 && COACH[S.coach - 1][2] === act) { S.coach++; audio.play('skill'); if (S.coach > 4) { LS.set('coached', true); ui.toast('You are ready. Go viral! 🚀'); } coachShow(); } }
function coachRow(z) {
    const step = COACH[S.coach - 1][2];
    if (step === 'jump') spawnObstacle('low', S.lane, z);
    else if (step === 'slide') spawnObstacle('high', S.lane, z);
    else if (step === 'shoot') spawnObstacle('wall', S.lane, z);
    else spawnOrbLine((S.lane + 1) % 3, z, 6);
}

/* ================= actions ================= */
function setLane(d) {
    const n = clamp(S.lane + d, 0, 2); if (n === S.lane) return;
    S.lastLane = S.lane; S.lane = n; S.laneT = .35; audio.play('lane'); coachDid('lane');
}
function jump() {
    if (S.mode !== 'run') return;
    if (S.air === 0 || S.y < .05) { S.vy = 13.2; S.air = 1; S.jumps = 1; S.slide = 0; audio.play('jump'); coachDid('jump'); }
    else if (S.jumps < 2) { S.vy = 11.5; S.jumps = 2; audio.play('jump2'); coachDid('jump'); }
}
function slide() {
    if (S.mode !== 'run') return;
    if (S.y > .3) { S.vy = -32; S.slam = true; audio.play('slam'); }
    else { S.slide = .75; audio.play('slide'); }
    coachDid('slide');
}
function shoot() {
    if (S.mode !== 'run' || S.shoot > 0) return;
    S.shoot = .22; audio.play('shoot'); coachDid('shoot');
    const m = new THREE.Mesh(geo('bolt', () => new THREE.SphereGeometry(.18, 10, 8)), glow('boltm', C.lpink, 3));
    m.position.set(fifi.position.x + .4, fifi.position.y + (S.slide > 0 ? .6 : 1.15), -.5); scene.add(m); bolts.push({ mesh: m, life: 1.4 });
    limbs.armR.rotation.x = -1.6;
}
function goViral() {
    if (S.mode !== 'run' || S.meter < 100 || S.viral > 0) return;
    S.meter = 0; S.viral = 6; audio.play('viral'); ui.banner('<span class="g">GOING VIRAL</span>', 'Invincible · everything is yours');
    ['+1K likes', 'Shared!', 'Trending', '+5K views', 'Reposted'].forEach((t, i) => setTimeout(() => S.mode === 'run' && ui.pop(t, fifi.position.clone().add(new THREE.Vector3(rand(-2.5, 2.5), rand(2, 3.5), -2)), ['#60a5fa', '#a78bfa', '#f472b6'][i % 3]), i * 450));
}

/* ================= collisions & effects ================= */
function burst(pos, color, n = 10, spd = 6) {
    if (low) n = Math.ceil(n / 2);
    const m = glow('fx' + color, color, 2.2);
    for (let i = 0; i < n; i++) { const p = new THREE.Mesh(geo('fxg', () => new THREE.BoxGeometry(.14, .14, .14)), m); p.position.copy(pos); scene.add(p); fx.push({ mesh: p, v: new THREE.Vector3(rand(-1, 1), rand(.2, 1.4), rand(-1, 1)).multiplyScalar(spd), life: rand(.35, .6) }); }
}
let shake = 0;
function crash(e) {
    if (S.inv > 0 || S.viral > 0 || S.p.auto > 0) return false;
    if (S.p.shield) { S.p.shield = 0; S.inv = 1.2; audio.play('shieldpop'); ui.toast('Firewall blocked it 🛡'); burst(fifi.position.clone().setY(1.2), C.lblue, 14); if (e) removeEnt(e, true); return true; }
    audio.play('hit'); shake = .5; faceMat.map = FACES.hit; S.hitT = .5;
    gameOver(); return true;
}
function removeEnt(e, broken) {
    scene.remove(e.mesh); const i = ents.indexOf(e); if (i > -1) ents.splice(i, 1);
    if (broken) burst(e.mesh.position.clone().setY(1.2), e.kind === 'wall' ? C.lviolet : C.lpink, 12, 7);
}

/* ================= boss & guests ================= */
function startBoss() {
    const tier = Math.floor(S.level / 3) - 1, i = tier % 4, B = BOSSES[i];
    // clear what's on the road so the arena is fair
    ents.slice().forEach(e => { if (e.type === H && e.mesh.position.z < -20) removeEnt(e); });
    const mesh = makeBoss(i); mesh.position.set(0, -8, -34); scene.add(mesh);
    S.boss = { i, mesh, hp: B.hp + tier * 6, max: B.hp + tier * 6, t: 0, atk: 2.4, intro: 2.2, flash: 0, tier };
    $('bossbar').hidden = false; $('bossName').textContent = B.name; $('bossHp').style.width = '100%';
    audio.mode = 'boss'; audio.play('bossin'); ui.banner(`<span class="g">BOSS</span><br>${B.name}`, B.sub + ' · shoot it with ✦', 2400);
}
function bossAttack() {
    const b = S.boss, B = BOSSES[b.i], a = pick(B.attacks), lanes = [0, 1, 2];
    const safe = pick(lanes);
    if (a === 'beam') { // slowdown beam: covers two lanes, leave the safe one
        lanes.filter(l => l !== safe).forEach(l => spawn({ type: H, kind: 'block', mesh: makeBeam(B.color), top: 4, bottom: 0, passed: false }, l, -30));
        ui.toast('Beam incoming! Find the open lane');
    } else if (a === 'wallrow') {
        lanes.forEach(l => { const o = spawnObstacle(l === safe ? 'wall' : 'block', l, -30); o.mesh.position.z = -30; });
    } else {
        lanes.forEach(l => { if (l !== safe || Math.random() < .5) { const o = spawnObstacle(l === safe ? 'low' : a, l, -30); } });
    }
    b.mesh.position.y = .6; // the boss lunges a little when attacking
}
function makeBeam(c) { const g = new THREE.Group(); const m = new THREE.Mesh(geo('beam', () => new THREE.BoxGeometry(1.8, 3.6, .6)), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .55, depthWrite: false })); m.position.y = 1.8; g.add(m); return g; }
function hitBoss(dmg, pos) {
    const b = S.boss; b.hp -= dmg; b.flash = .12; audio.play('bosshit'); addScore(25 * dmg, pos, '+' + 25 * dmg, '#f472b6');
    $('bossHp').style.width = Math.max(0, b.hp / b.max * 100) + '%';
    if (b.hp <= 0) endBoss();
}
function endBoss() {
    const b = S.boss, bonus = 1500 + b.tier * 750;
    burst(b.mesh.position.clone().setY(4), BOSSES[b.i].color, 30, 12); scene.remove(b.mesh);
    S.bosses++; addScore(bonus, fifi.position.clone().setY(3), '+' + bonus + ' BOSS DOWN', '#fbbf24'); fillMeter(50);
    audio.play('win'); audio.mode = 'run'; shake = .4;
    ui.banner(`<span class="g">${BOSSES[b.i].name.replace('THE ', '')}</span><br>DEFEATED`, b.i === 3 ? 'Deal closed. The client signed! ✍️' : 'The run speeds up…', 2400);
    $('bossbar').hidden = true; S.boss = null; S.baseSpeed += 2; S.nextRow = S.dist + 26;
}
function startGuest() {
    const opts = ['crew']; if (S.level >= 2) opts.push('kai', 'kai'); if (S.level >= 3) opts.push('titan');
    const k = pick(opts); audio.play('guest');
    if (k === 'kai') {
        const lane = S.lane === 1 ? pick([0, 2]) : 1, mesh = makeKai(); mesh.position.set(LANES[lane], 0, -6); scene.add(mesh);
        S.guest = { k, mesh, lane, t: 9, clean: true }; ui.banner('<span class="g">KAI</span> wants a race', 'Stay clean for 9 seconds to beat him', 1800); ui.toast('Kai: "Try to keep up!"');
    } else if (k === 'titan') {
        const mesh = makeTitan(); mesh.position.set(0, 0, -40); scene.add(mesh);
        S.guest = { k, mesh, t: 10, hp: 10, smash: 1.4 }; ui.banner('<span class="g">TITAN</span> crashed the track!', 'Shoot him 10 times or survive', 1800); shake = .6; audio.play('bossin');
    } else {
        const bots = []; for (let i = 0; i < 5; i++) { const sd = i % 2 ? 1 : -1, m = makeCrewbot(CREW_COLORS[i], false); m.position.set(sd * 5.4, 0, -30 - i * 9); scene.add(m); bots.push(m); }
        const lane = pick([0, 1, 2]), imp = makeCrewbot(0xa78bfa, true); spawn({ type: 'impostor', mesh: imp, r: 1, top: 1.2, bottom: 0 }, lane, -70);
        S.guest = { k: 'crew', bots, t: 8, drop: .6 }; ui.banner('<span class="g">CREWBOTS</span> are here!', 'One of them is an impostor. Shoot it!', 1800);
    }
}
function updateGuest(dt) {
    const g = S.guest; if (!g) return; g.t -= dt;
    if (g.k === 'kai') {
        g.mesh.position.z = lerp(g.mesh.position.z, -3 + Math.sin(S.t * 1.3) * 2.5, dt * 2); g.mesh.position.x = LANES[g.lane];
        const legs = Math.sin(S.t * 18); g.mesh.rotation.x = legs * .05;
        if (g.t <= 0) {
            if (g.clean) { S.rivals++; g.mesh.userData.aura.material.opacity = .35; S.meter = 100; ui.banner('You beat <span class="g">KAI!</span>', '"Not bad! Again next time!" · Go Viral filled', 1800); addScore(800, fifi.position.clone().setY(3), '+800 RIVAL', '#fbbf24'); audio.play('win'); }
            else ui.toast('Kai: "Again!" He won this one.');
            setTimeout(() => scene.remove(g.mesh), 900); S.guest = null;
        }
    } else if (g.k === 'titan') {
        g.mesh.position.z = lerp(g.mesh.position.z, -26, dt * 1.5); g.mesh.position.x = Math.sin(S.t * .8) * 2; g.mesh.rotation.z = Math.sin(S.t * 3) * .04;
        g.smash -= dt; if (g.smash <= 0) { g.smash = 1.6; const l = pick([0, 1, 2]); spawnObstacle(pick(['block', 'low']), l, -24); shake = .25; audio.play('land'); }
        if (g.t <= 0 || g.hp <= 0) {
            if (g.hp <= 0) { addScore(1500, fifi.position.clone().setY(3), '+1500 TITAN DOWN', '#22c55e'); burst(g.mesh.position.clone().setY(4), C.green, 24, 10); ui.banner('<span class="g">TITAN</span> retreats!', 'Big bonus', 1500); audio.play('win'); fillMeter(40); }
            else ui.toast('You outran Titan 💨');
            scene.remove(g.mesh); S.guest = null;
        }
    } else if (g.k === 'crew') {
        g.bots.forEach((b, i) => { b.position.z += S.speed * dt * .55; b.rotation.z = Math.sin(S.t * 10 + i) * .12; b.children[3] && (b.rotation.y = Math.sin(S.t * 3 + i) * .4); });
        g.drop -= dt; if (g.drop <= 0) { g.drop = 1.1; spawnOrbLine(pick([0, 2]), -40, 4); }
        if (g.t <= 0) { g.bots.forEach(b => scene.remove(b)); S.guest = null; }
    }
}

/* ================= game flow ================= */
function clearWorld() { [...ents].forEach(e => scene.remove(e.mesh)); ents.length = 0; props.forEach(p => scene.remove(p)); props.length = 0; bolts.forEach(b => scene.remove(b.mesh)); bolts.length = 0; fx.forEach(f => scene.remove(f.mesh)); fx.length = 0; if (S.boss) scene.remove(S.boss.mesh); if (S.guest) { if (S.guest.mesh) scene.remove(S.guest.mesh); (S.guest.bots || []).forEach(b => scene.remove(b)); } }
function applyBiome() {
    const B = BIOMES[S.biome]; const c = new THREE.Color(B.bg); scene.background.copy(c); scene.fog.color.copy(c); sideMat.color.setHex(B.ground);
}
function startRun() {
    audio.init(); clearWorld(); const best = S.best; resetState(); S.best = best; S.mode = 'run'; S.startedAt = performance.now();
    S.coach = LS.get('coached', false) ? 0 : 1; coachShow(); applyBiome();
    for (let z = -10; z > -140; z -= 7) spawnProp(z); S.nextProp = 7;
    S.nextRow = 34; audio.mode = 'run'; audio.intensity = 0;
    ui.show(null); $('hud').hidden = false; $('touch').hidden = !isTouch; faceMat.map = FACES.idle;
    ui.banner('Level 1', BIOMES[0].name, 1300);
    fetch('/api/fifi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ runStart: true, game: 'viralrush' }) }).then(r => r.json()).then(d => { S.run = d.run || null; }).catch(() => {});
    try { if (/fardinraafi\.com$/.test(location.hostname)) navigator.sendBeacon('/api/track', new Blob([JSON.stringify({ e: 'tool:viral-rush' })], { type: 'application/json' })); } catch (e) {}
}
function gameOver() {
    S.mode = 'over'; audio.mode = 'calm'; setTimeout(() => audio.play('over'), 250);
    const best = Math.max(S.best, Math.floor(S.score)); const isBest = best > S.best; S.best = best; LS.set('best', best);
    const s = S.score, rank = s < 3000 ? 'Intern energy' : s < 10000 ? 'Content creator' : s < 25000 ? 'Growth hacker' : s < 50000 ? 'Marketing executive' : s < 100000 ? 'Head of growth' : 'Viral legend';
    const titles = ['Campaign ended.', 'That one flopped.', 'Back to the drawing board.', 'Algorithm said no.', 'Inbox zero. Run zero.'];
    setTimeout(() => {
        $('hud').hidden = true; $('touch').hidden = true; $('coach').hidden = true; $('bossbar').hidden = true;
        $('oTitle').textContent = isBest ? 'New personal best! 🎉' : pick(titles);
        $('oRank').textContent = rank;
        $('oStats').innerHTML = [['Score', nf(s)], ['Best', nf(best)], ['Orbs', S.orbs], ['Leads', S.leads], ['Walls broken', S.walls], ['Bosses beaten', S.bosses], ['Rivals beaten', S.rivals], ['Distance', nf(S.dist) + 'm'], ['Level', S.level]].map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('');
        $('oForm').hidden = s < 50; $('oMsg').textContent = ''; $('oName').value = LS.get('name', '');
        loadBoard($('oBoard')); ui.show('over');
        if (!isTouch && !$('oForm').hidden) $('oName').focus();
    }, 900);
}
function pause(on) {
    if (on && S.mode === 'run') { S.mode = 'pause'; S.pausedAt = performance.now(); $('pauseNote').textContent = 'Take a breath. Fifi is waiting.'; ui.show('pause'); audio.mode = 'calm'; }
    else if (!on && S.mode === 'pause') { S.mode = 'run'; ui.show(null); audio.mode = S.boss ? 'boss' : 'run'; faceMat.map = FACES.idle; S.startedAt += performance.now() - S.pausedAt; }
}

/* ================= leaderboard ================= */
async function loadBoard(el, highlight) {
    el.innerHTML = '<li><span>Loading…</span></li>';
    let list = [];
    try { const r = await fetch('/api/fifi?board&game=viralrush', { cache: 'no-store' }); if (r.ok) list = (await r.json()).board || []; } catch (e) {}
    const local = LS.get('scores', []);
    const online = list.length > 0;
    const rows = online ? list : local;
    el.innerHTML = rows.length ? rows.slice(0, 10).map(x => `<li class="${highlight && x.name === highlight ? 'me' : ''}"><span>${escapeHtml(x.name)}</span><b>${nf(x.s)}</b></li>`).join('') : '<li><span>No scores yet. Be the first!</span></li>';
    return online;
}
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
$('oForm').addEventListener('submit', async e => {
    e.preventDefault(); const name = $('oName').value.trim().slice(0, 14); if (name.length < 2) { $('oMsg').textContent = 'Use at least 2 characters.'; return; }
    LS.set('name', name); const s = Math.floor(S.score);
    const local = LS.get('scores', []); local.push({ name, s }); local.sort((a, b) => b.s - a.s); LS.set('scores', local.slice(0, 10));
    $('oMsg').textContent = 'Saving…';
    try {
        const r = await fetch('/api/fifi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ game: 'viralrush', score: { name, s, run: S.run } }) });
        const d = await r.json().catch(() => ({}));
        if (r.ok) { $('oMsg').textContent = 'Saved to the global leaderboard ✓'; $('oForm').hidden = true; } else $('oMsg').textContent = d.error === 'pick another name' ? 'Pick another name, please.' : 'Saved on this device (global board said: ' + (d.error || 'no') + ').';
    } catch (er) { $('oMsg').textContent = 'Saved on this device. The global board is offline.'; }
    loadBoard($('oBoard'), name);
});

/* ================= input ================= */
let typed = '';
addEventListener('keydown', e => {
    if (e.target && e.target.tagName === 'INPUT') return;
    const k = e.key.toLowerCase();
    if (/^[a-z]$/.test(k)) { typed = (typed + k).slice(-4); if (typed === 'frkr' && S.mode === 'run') { S.neon = 10; ui.banner('<span class="g">NEON MODE</span>', 'You found the FRKR secret', 1500); audio.play('gold'); } }
    if (k === 'm') { audio.on = !audio.on; LS.set('mute', !audio.on); audio.apply(); $('bMute').textContent = audio.on ? '🔊' : '🔇'; return; }
    if (S.mode === 'menu' && (k === 'enter' || k === ' ')) { e.preventDefault(); startRun(); return; }
    if (S.mode === 'pause' && (k === 'p' || k === 'escape' || k === ' ')) { e.preventDefault(); pause(false); return; }
    if (S.mode !== 'run') return;
    if (['arrowleft', 'a'].includes(k)) setLane(-1);
    else if (['arrowright', 'd'].includes(k)) setLane(1);
    else if ([' ', 'arrowup', 'w'].includes(k)) { e.preventDefault(); jump(); }
    else if (['arrowdown', 's'].includes(k)) { e.preventDefault(); slide(); }
    else if (k === 'f' || k === 'j') shoot();
    else if (k === 'e') goViral();
    else if (k === 'p' || k === 'escape') pause(true);
});
let tStart = null;
canvas.addEventListener('touchstart', e => { audio.init(); const t = e.changedTouches[0]; tStart = { x: t.clientX, y: t.clientY, t: performance.now() }; }, { passive: true });
canvas.addEventListener('touchend', e => {
    if (!tStart || S.mode !== 'run') return; const t = e.changedTouches[0], dx = t.clientX - tStart.x, dy = t.clientY - tStart.y, ad = Math.max(Math.abs(dx), Math.abs(dy));
    if (ad < 24) jump();
    else if (Math.abs(dx) > Math.abs(dy)) setLane(dx > 0 ? 1 : -1);
    else if (dy < 0) jump(); else slide();
    tStart = null;
}, { passive: true });
canvas.addEventListener('mousedown', () => { audio.init(); });
const tap = (id, fn) => { const b = $(id); b.addEventListener('touchstart', e => { e.preventDefault(); audio.init(); fn(); }, { passive: false }); b.addEventListener('click', fn); };
tap('tShoot', shoot); tap('tViral', goViral);
$('bPause').addEventListener('click', () => pause(true));
$('bMute').addEventListener('click', () => { audio.on = !audio.on; LS.set('mute', !audio.on); audio.apply(); $('bMute').textContent = audio.on ? '🔊' : '🔇'; });
$('bMute').textContent = audio.on ? '🔊' : '🔇';
$('mStart').onclick = startRun; $('oAgain').onclick = startRun;
$('pResume').onclick = () => pause(false); $('pQuit').onclick = () => { S.mode = 'menu'; clearWorld(); $('hud').hidden = true; $('touch').hidden = true; $('bossbar').hidden = true; openMenu(); };
$('oMenu').onclick = openMenu;
$('mBoard').onclick = async () => { ui.show('boardScr'); const online = await loadBoard($('bList')); $('bNote').textContent = online ? 'Global leaderboard' : 'Showing scores saved on this device'; };
$('bBack').onclick = openMenu;
$('mMusic').checked = audio.musicOn; $('mSfx').checked = audio.sfxOn; $('mLow').checked = low;
$('mMusic').onchange = e => { audio.musicOn = e.target.checked; LS.set('music', audio.musicOn); audio.apply(); };
$('mSfx').onchange = e => { audio.sfxOn = e.target.checked; LS.set('sfx', audio.sfxOn); audio.apply(); };
$('mLow').onchange = e => setLow(e.target.checked);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
function openMenu() { S.mode = 'menu'; audio.mode = 'calm'; $('mBest').textContent = nf(LS.get('best', 0)); ui.show('menu'); }
function setLow(v) { low = v; LS.set('low', v); renderer.setPixelRatio(v ? 1 : pixelRatio); renderer.shadowMap.enabled = !v; sun.castShadow = !v; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); }

/* ================= main loop ================= */
const clock = new THREE.Clock();
let fpsAcc = 0, fpsN = 0, slowFor = 0;
const tmp = new THREE.Vector3();
function update(dt) {
    S.t += dt;
    const viral = S.viral > 0;
    // speed and levels
    S.baseSpeed = Math.min(36, S.baseSpeed + dt * .085);
    S.speed = lerp(S.speed, S.baseSpeed * (viral ? 1.3 : 1) * (S.boss ? .92 : 1), dt * 2);
    const step = S.speed * dt; S.dist += step;
    addScore(step * .8);
    audio.intensity = clamp((S.speed - 14) / 20, 0, 1);
    const lvl = 1 + Math.floor(S.dist / 650);
    if (lvl !== S.level && !S.boss) {
        S.level = lvl; const nb = Math.floor((lvl - 1) / 2) % 5;
        if (nb !== S.biome) { S.biome = nb; applyBiome(); }
        $('hLvl').textContent = `Level ${lvl} · ${BIOMES[S.biome].name}`;
        if (lvl % 3 === 0) startBoss(); else ui.banner('Level ' + lvl, BIOMES[S.biome].name, 1300);
    }
    // timers
    for (const k in S.p) if (S.p[k] && POWERS[k].dur) { S.p[k] = Math.max(0, S.p[k] - dt); if (!S.p[k]) ui.toast(POWERS[k].name + ' ended'); }
    S.viral = Math.max(0, S.viral - dt); S.inv = Math.max(0, S.inv - dt); S.laneT = Math.max(0, S.laneT - dt); S.shoot = Math.max(0, S.shoot - dt);
    S.neon = Math.max(0, S.neon - dt); S.bonus = Math.max(0, S.bonus - dt); S.chainT += dt; if (S.chainT > 2.2 && S.chain) { S.chain = 0; }
    if (S.hitT > 0) { S.hitT -= dt; if (S.hitT <= 0) faceMat.map = FACES.idle; }
    // autopilot: steer to the safest lane
    if (S.p.auto > 0) {
        const danger = l => ents.some(e => e.type === H && e.lane === l && e.mesh.position.z > -16 && e.mesh.position.z < 0);
        if (danger(S.lane)) { const opts = [S.lane - 1, S.lane + 1].filter(l => l >= 0 && l <= 2 && !danger(l)); if (opts.length) setLane(opts[0] - S.lane); else if (S.y < .05) jump(); }
    }
    // player physics
    S.x = lerp(S.x, LANES[S.lane], Math.min(1, dt * 14));
    if (S.air) { S.vy -= 38 * dt; S.y += S.vy * dt; if (S.y <= 0) { S.y = 0; S.vy = 0; S.air = 0; S.jumps = 0; if (S.slam) { S.slam = false; S.slide = .5; shake = .15; } audio.play('land'); } }
    S.slide = Math.max(0, S.slide - dt);
    fifi.position.set(S.x, S.y, 0);
    // animate Fifi
    const run = S.t * (8 + S.speed * .35), sl = S.slide > 0;
    limbs.legL.rotation.x = S.air ? -.6 : Math.sin(run) * .9; limbs.legR.rotation.x = S.air ? .4 : -Math.sin(run) * .9;
    limbs.armL.rotation.x = Math.sin(run + Math.PI) * .7; limbs.armR.rotation.x = lerp(limbs.armR.rotation.x, S.shoot > 0 ? -1.6 : Math.sin(run) * .7, dt * 12);
    fifiBody.rotation.x = lerp(fifiBody.rotation.x, sl ? -1.15 : S.air ? -.15 : -.08, dt * 14);
    fifiBody.position.y = sl ? -.35 : Math.abs(Math.sin(run)) * .08;
    fifiBody.rotation.z = lerp(fifiBody.rotation.z, (S.x - LANES[S.lane]) * .25, dt * 10);
    fifiBody.rotation.y = lerp(fifiBody.rotation.y, S.hitT > 0 ? 0 : Math.PI, dt * 10);
    ant.rotation.z = Math.sin(run * .5) * .3; ant.rotation.x = -.2 + Math.sin(run) * .15;
    bubble.visible = !!S.p.shield || S.inv > 0; bubble.material.opacity = S.inv > 0 ? .1 + Math.abs(Math.sin(S.t * 20)) * .2 : .18;
    comet.visible = viral || S.p.auto > 0; comet.material.opacity = .22 + Math.sin(S.t * 30) * .06;
    shellMat.emissiveIntensity = viral ? .9 + Math.sin(S.t * 20) * .3 : S.neon > 0 ? .5 : 0;
    blob.position.set(S.x, .03, 0); blob.scale.setScalar(clamp(1 - S.y * .15, .4, 1));
    if (faceMat.map !== FACES.hit) faceMat.map = viral || S.chain > 16 ? FACES.happy : FACES.idle;

    // spawning
    if (S.dist >= S.nextRow) { spawnRow(); S.nextRow = S.dist + clamp(24 - S.level * 1.1, 13, 24) * (S.coach > 0 && S.coach < 5 ? 1.6 : 1) * (S.speed / 18); }
    if (S.dist >= S.nextProp) { spawnProp(SPAWN_Z - 10); S.nextProp = S.dist + 8; }
    if (!S.boss && !S.guest && (S.coach === 0 || S.coach > 4)) { S.guestCd -= dt; if (S.guestCd <= 0) { S.guestCd = rand(35, 50); startGuest(); } }

    // move world
    groundTex.offset.y += step / 4; sideTex.offset.y += step / 4;
    const magnet = S.p.magnet > 0 || viral || S.bonus > 0;
    for (let i = ents.length - 1; i >= 0; i--) {
        const e = ents[i], p = e.mesh.position; p.z += step;
        if (e.type === 'orb' || e.type === 'item' || e.type === 'power' || e.type === 'portal') { e.mesh.rotation.y += dt * 3; if (e.type === 'item' || e.type === 'power') p.y = 1.15 + Math.sin(S.t * 3 + p.z) * .12; }
        if (e.type === 'impostor') { p.x = LANES[e.lane] + Math.sin(S.t * 9) * .15; e.mesh.rotation.y = Math.PI + Math.sin(S.t * 6) * .4; }
        // magnet pulls collectibles in
        if (magnet && (e.type === 'orb' || (e.type === 'item' && e.kind !== 'gold')) && p.z > -22 && p.z < 2) { p.x = lerp(p.x, S.x, dt * 8); p.y = lerp(p.y, S.y + 1, dt * 8); p.z = lerp(p.z, 0, dt * 5); }
        const dz = Math.abs(p.z), dx = Math.abs(p.x - S.x);
        if (e.type === H) {
            const hitLane = dx < 1.05, py0 = S.y, py1 = S.y + (S.slide > 0 ? .75 : 1.65);
            if (hitLane && dz < .75 && !e.broken) {
                const overlap = py1 > e.bottom + .05 && py0 < e.top - .05;
                if (overlap) {
                    if (viral || S.p.auto > 0) { removeEnt(e, true); addScore(50, p.clone().setY(2), 'SMASH +50', '#f472b6'); shake = .12; continue; }
                    crash(e); if (S.mode !== 'run') return; continue;
                }
            }
            if (!e.passed && p.z > .8) {
                e.passed = true;
                if (Math.abs(LANES[e.lane] - S.x) < 1.1) {
                    if (e.kind === 'low' && S.y > .5) skill('Clean jump', 40, fifi.position.clone().setY(2.4));
                    else if (e.kind === 'high' && S.slide > 0) skill('Smooth slide', 40, fifi.position.clone().setY(1.8));
                } else if (e.lane === S.lastLane && S.laneT > 0 && (e.kind === 'block' || e.kind === 'wall')) skill('Close call', 60, fifi.position.clone().setY(2.4));
            }
        } else if (e.type === 'impostor') {
            if (dx < 1 && dz < .7 && S.y < 1.1) { if (viral || S.p.auto > 0) { removeEnt(e, true); addScore(300, p.clone().setY(2), 'IMPOSTOR SMASHED +300', '#f472b6'); continue; } crash(e); if (S.mode !== 'run') return; continue; }
        } else if (dz < 1.1 && dx < (magnet ? 1.6 : 1.05) && Math.abs(p.y - (S.y + .9)) < 1.4) {
            if (e.type === 'orb') { S.orbs++; S.chain++; S.chainT = 0; const v = 5 * mult() * (S.bonus ? 2 : 1); addScore(v); fillMeter(.7); audio.play('orb', S.chain); if (S.chain % 8 === 0 && mult() > 1) ui.pop('x' + mult() + ' CHAIN', p.clone().setY(2.4), '#a78bfa'); }
            else if (e.type === 'item') { const d = ITEM_DEFS[e.kind]; addScore(d.pts, p.clone().setY(2.2), d.label, e.kind === 'gold' ? '#fbbf24' : '#f472b6'); audio.play(e.kind === 'gold' ? 'gold' : e.kind === 'heart' ? 'heart' : 'item'); if (e.kind === 'lead') S.leads++; if (e.kind === 'gold') { ui.banner('<span class="g">GOLDEN VIRAL BADGE</span>', 'One in a thousand', 1500); burst(p.clone(), C.gold, 16); } }
            else if (e.type === 'power') { const P = POWERS[e.kind]; S.p[e.kind] = P.dur || 1; audio.play('power'); ui.toast(P.icon + ' ' + P.name + (e.kind === 'shield' ? ': survive one hit' : '')); }
            else if (e.type === 'portal') { S.bonus = 6; ui.banner('<span class="g">HOOK LAB</span> bonus round', 'Every orb counts double', 1500); audio.play('gold'); for (let k = 0; k < 3; k++) spawnOrbLine(k, -30, 10); }
            removeEnt(e); continue;
        }
        if (p.z > 10) { if (e.type === 'orb' && S.chain && Math.abs(LANES[e.lane] - S.x) < 1) S.chain = 0; removeEnt(e); }
    }
    for (let i = props.length - 1; i >= 0; i--) { const p = props[i]; p.position.z += step; if (p.position.z > 14) { scene.remove(p); props.splice(i, 1); } }

    // bolts
    for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]; b.mesh.position.z -= 60 * dt; b.life -= dt; let gone = b.life <= 0;
        if (!gone) for (const e of ents) {
            if ((e.type === H && (e.kind === 'wall' || e.kind === 'block' || e.kind === 'low' || e.kind === 'high')) || e.type === 'impostor') {
                const p = e.mesh.position; if (Math.abs(p.z - b.mesh.position.z) < 1 && Math.abs(p.x - b.mesh.position.x) < 1.1) {
                    if (e.type === 'impostor') { removeEnt(e, true); addScore(500, p.clone().setY(2), 'IMPOSTOR CAUGHT +500', '#fbbf24'); audio.play('break'); fillMeter(20); gone = true; break; }
                    if (e.kind === 'wall') { e.hp--; if (e.hp <= 0) { removeEnt(e, true); S.walls++; audio.play('break'); skill('Wall break', 75, p.clone().setY(2.4)); shake = .15; } else { e.mesh.position.y = .1; audio.play('bosshit'); } }
                    gone = true; break;
                }
            }
        }
        if (!gone && S.boss && S.boss.intro <= 0 && b.mesh.position.z < S.boss.mesh.position.z + 1.5) { hitBoss(viral ? 3 : 1, b.mesh.position.clone()); gone = true; }
        if (!gone && S.guest && S.guest.k === 'titan' && b.mesh.position.z < S.guest.mesh.position.z + 1.5 && Math.abs(b.mesh.position.x - S.guest.mesh.position.x) < 3) { S.guest.hp--; audio.play('bosshit'); ui.pop('HIT', b.mesh.position.clone(), '#22c55e'); gone = true; }
        if (gone) { scene.remove(b.mesh); bolts.splice(i, 1); }
    }
    // boss
    if (S.boss) {
        const b = S.boss; b.t += dt;
        if (b.intro > 0) { b.intro -= dt; b.mesh.position.y = lerp(b.mesh.position.y, 0, dt * 3); }
        else {
            b.mesh.position.y = lerp(b.mesh.position.y, Math.sin(b.t * 1.5) * .4, dt * 4); b.mesh.position.x = Math.sin(b.t * .7) * 1.6;
            b.atk -= dt; if (b.atk <= 0) { b.atk = Math.max(1.05, 2.1 - b.tier * .2 - (1 - b.hp / b.max) * .5); bossAttack(); }
        }
        b.flash = Math.max(0, b.flash - dt); b.mesh.userData.core.emissiveIntensity = b.flash > 0 ? 4 : 1.2;
    }
    updateGuest(dt);
    if (S.guest && S.guest.k === 'kai' && S.inv > 0) S.guest.clean = false;
    // particles
    for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.life -= dt; f.v.y -= 18 * dt; f.mesh.position.addScaledVector(f.v, dt); f.mesh.position.z += step; f.mesh.scale.setScalar(Math.max(.01, f.life * 2)); if (f.life <= 0) { scene.remove(f.mesh); fx.splice(i, 1); } }

    // neon mode: shift the sky colour
    if (S.neon > 0) { const h = (S.t * .15) % 1; scene.background.setHSL(h, .7, .12); scene.fog.color.copy(scene.background); }
    else if (scene.userData.wasNeon) applyBiome();
    scene.userData.wasNeon = S.neon > 0;

    // HUD
    $('hScore').textContent = nf(S.score); $('hBest').textContent = nf(Math.max(S.best, S.score)); $('hOrbs').textContent = S.orbs;
    $('hMeter').style.width = (viral ? S.viral / 6 * 100 : S.meter) + '%'; $('hMeter').parentElement.classList.toggle('full', S.meter >= 100);
    $('hMeterT').textContent = viral ? 'GOING VIRAL' : S.meter >= 100 ? (isTouch ? 'TAP ⚡' : 'PRESS E') : 'GO VIRAL';
    $('tViral').classList.toggle('ready', S.meter >= 100);
    const c = $('combo'); if (mult() > 1) { c.textContent = `x${mult()} CHAIN · ${S.chain}`; c.classList.add('on'); } else c.classList.remove('on');
    ui.pills();
    // occasional tips
    if (S.coach === 0 && S.t > 8 && S.tips === 0) { S.tips = 1; ui.toast('Tip: chain orbs without missing to reach x5'); }
    if (S.t > 40 && S.tips === 1) { S.tips = 2; ui.toast('Tip: shoot ✦ walls for a Wall break bonus'); }
}

function cameraUpdate(dt) {
    const viral = S.viral > 0, boss = !!S.boss || (S.guest && S.guest.k === 'titan');
    const tx = S.x * .55, ty = 3.6 + (boss ? 1.2 : 0) + (viral ? .6 : 0) - (S.slide > 0 ? .45 : 0) + S.y * .35, tz = 7.4 + (boss ? 2.2 : 0) + (viral ? 1.5 : 0);
    camera.position.x = lerp(camera.position.x, tx, dt * 5); camera.position.y = lerp(camera.position.y, ty, dt * 5); camera.position.z = lerp(camera.position.z, tz, dt * 3);
    if (shake > 0 && !reduced) { camera.position.x += rand(-1, 1) * shake * .4; camera.position.y += rand(-1, 1) * shake * .4; shake = Math.max(0, shake - dt * 1.8); }
    camera.lookAt(S.x * .7, 1.3 + S.y * .3, -7);
    camera.rotation.z = lerp(camera.rotation.z, (S.x - LANES[S.lane]) * -.035, dt * 6);
    sun.position.set(S.x - 6, 12, 8); sun.target.position.set(S.x, 0, -2);
}

function menuIdle(dt) {
    S.t += dt; groundTex.offset.y += dt * 2; sideTex.offset.y += dt * 2;
    fifi.position.set(0, 0, 0); fifiBody.rotation.set(-.05, Math.sin(S.t * .6) * .5, 0); fifiBody.position.y = Math.abs(Math.sin(S.t * 2)) * .06;
    limbs.armR.rotation.x = Math.sin(S.t * 3) * .3 - .3; limbs.armL.rotation.x = 0; limbs.legL.rotation.x = limbs.legR.rotation.x = 0;
    ant.rotation.z = Math.sin(S.t * 2) * .3;
    camera.position.set(Math.sin(S.t * .2) * 1.2, 2.6, 5.5); camera.lookAt(0, 1.3, 0); camera.rotation.z = 0;
}

function loop() {
    requestAnimationFrame(loop);
    let dt = Math.min(clock.getDelta(), 1 / 20);
    if (S.mode === 'run') { update(dt); if (S.mode === 'run' || S.mode === 'over') cameraUpdate(dt); }
    else if (S.mode === 'over') cameraUpdate(dt * .3);
    else if (S.mode === 'menu') menuIdle(dt);
    else if (S.mode === 'pause' && performance.now() - S.pausedAt > 8000 && faceMat.map !== FACES.zzz) { faceMat.map = FACES.zzz; $('pauseNote').textContent = 'Fifi fell asleep. Resume to wake it up 😴'; }
    renderer.render(scene, camera);
    // adaptive quality: drop to battery saver if the phone struggles
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 2) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; if (S.mode === 'run' && fps < 42 && !low) { slowFor++; if (slowFor >= 2) { setLow(true); $('mLow').checked = true; ui.toast('Switched to battery saver graphics for smoother play'); } } else slowFor = 0; }
}

/* ================= boot ================= */
$('mBest').textContent = nf(S.best);
ui.show('menu');
S.mode = 'menu';
loop();
window.__vr = { S, startRun, scene, spawnOrbLine, spawnObstacle, spawnItem, spawnPower }; // handy for testing
