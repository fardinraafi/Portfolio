// Fingers on the map, the way people already know from phone maps: one finger drags, two pinch, twist and tilt, a double tap comes closer.
import * as THREE from 'three';
const UP = new THREE.Vector3(0, 1, 0), PL = new THREE.Plane(UP, 0);
export class Fingers {
  constructor(canvas, cam, ctl, o) { Object.assign(this, { cam, ctl, o, F: new Map(), g: null, vx: 0, vy: 0, last: null }); ctl.touches = { ONE: -1, TWO: -1 }; this.ray = new THREE.Raycaster(); this.n = new THREE.Vector2();
    const on = (t, f) => canvas.addEventListener(t, e => { if (e.pointerType !== 'touch') return; const r = canvas.getBoundingClientRect(); f.call(this, e, e.clientX - r.left, e.clientY - r.top); }); on('pointerdown', this.down); on('pointermove', this.move); on('pointerup', this.up); on('pointercancel', this.up); }
  size() { return this.o.size(); }
  at(x, y) { const [W, H] = this.size(), D = this.cam.position.distanceTo(this.ctl.target); this.cam.updateMatrixWorld(); this.n.set(x / W * 2 - 1, 1 - y / H * 2); this.ray.setFromCamera(this.n, this.cam); const p = this.ray.ray.intersectPlane(PL, new THREE.Vector3()); return p && p.distanceTo(this.cam.position) < D * 4 ? p : null; }
  start() { if (this.live) return; this.live = 1; this.ctl.dispatchEvent({ type: 'start' }); }
  // carry the ground along under the finger
  slide(x0, y0, x1, y1) { const a = this.at(x0, y0), b = this.at(x1, y1); if (!a || !b) return; const D = this.cam.position.distanceTo(this.ctl.target), d = a.sub(b); d.y = 0; if (d.length() > D * .5) d.setLength(D * .5); this.ctl.target.add(d); this.cam.position.add(d); }
  zoom(k, x, y) { const c = this.ctl, D = this.cam.position.distanceTo(c.target); k = Math.max(c.minDistance / D, Math.min(c.maxDistance / D, k)); const g = this.at(x, y) || c.target.clone(); this.cam.position.sub(g).multiplyScalar(k).add(g); const y0 = c.target.y; c.target.sub(g).multiplyScalar(k).add(g); const dy = y0 * k - c.target.y; c.target.y += dy; this.cam.position.y += dy; }
  turn(a, x, y) { const g = (x === undefined ? null : this.at(x, y)) || this.ctl.target.clone(); for (const v of [this.cam.position, this.ctl.target]) v.sub(g).applyAxisAngle(UP, a).add(g); }
  tilt(a) { const c = this.ctl, v = this.cam.position.clone().sub(c.target), s = new THREE.Spherical().setFromVector3(v); s.phi = Math.max(c.minPolarAngle, Math.min(c.maxPolarAngle, s.phi + a)); this.cam.position.setFromSpherical(s).add(c.target); }
  down(e, x, y) { this.F.set(e.pointerId, { x, y, x0: x, y0: y, t: e.timeStamp }); this.vx = this.vy = 0; if (this.F.size > 2) return; if (this.F.size === 2) { this.last = null; this.two(); } else this.g = null; }
  pair() { const [a, b] = [...this.F.values()]; return { d: Math.max(20, Math.hypot(b.x - a.x, b.y - a.y)), a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  two() { const p = this.pair(); this.g = { ...p, s: p, how: '', tw: 0 }; }
  move(e, x, y) { const f = this.F.get(e.pointerId); if (!f) return; const px = f.x, py = f.y; f.x = x; f.y = y; if (this.o.busy()) return;
    if (this.F.size === 1) { if (!f.go) { if (Math.hypot(x - f.x0, y - f.y0) < 7) return; f.go = 1; this.start(); f.t = e.timeStamp; return; } const dt = Math.max(1, e.timeStamp - f.t); f.t = e.timeStamp; if (this.o.orbit()) { this.turn(-(x - px) * .006); this.tilt(-(y - py) * .005); } else { this.slide(px, py, x, y); this.vx += ((x - px) / dt - this.vx) * .4; this.vy += ((y - py) / dt - this.vy) * .4; } }
    else if (this.F.size === 2 && this.g) { const g = this.g, p = this.pair(), da = Math.atan2(Math.sin(p.a - g.s.a), Math.cos(p.a - g.s.a)); if (!g.how) { const z = Math.abs(Math.log(p.d / g.s.d)), dx = Math.abs(p.x - g.s.x), dy = Math.abs(p.y - g.s.y); if (dy > 16 && dy > dx * 1.6 && z < .1 && Math.abs(da) < .16) g.how = 'tilt'; else if (z > .07 || Math.abs(da) > .2 || dx > 18) g.how = 'pinch'; else return; this.start(); Object.assign(g, p); return; }
      if (g.how === 'tilt') this.tilt(-(p.y - g.y) * .006); else { if (!this.o.orbit()) this.slide(g.x, g.y, p.x, p.y); this.zoom(g.d / p.d, p.x, p.y); if (g.tw || Math.abs(da) > .2) { if (g.tw) this.turn(Math.atan2(Math.sin(p.a - g.a), Math.cos(p.a - g.a)), p.x, p.y); g.tw = 1; } } g.d = p.d; g.a = p.a; g.x = p.x; g.y = p.y; } }
  up(e, x, y) { const f = this.F.get(e.pointerId); this.F.delete(e.pointerId); if (!f) return; if (this.F.size === 1) { const r = [...this.F.values()][0]; r.go = 1; r.t = e.timeStamp; this.vx = this.vy = 0; this.g = null; return; } if (this.F.size) return; this.live = 0; if (e.timeStamp - f.t > 70 || this.g) this.vx = this.vy = 0; this.g = null;
    if (e.type === 'pointerup' && !f.go && !this.o.busy()) { const L = this.last; if (L && e.timeStamp - L.t < 330 && Math.hypot(x - L.x, y - L.y) < 44) { this.last = null; this.o.double(x, y, this.at(x, y)); } else this.last = { t: e.timeStamp, x, y }; } else this.last = null; }
  // a flick keeps gliding and settles
  tick(dt) { if (this.F.size || Math.hypot(this.vx, this.vy) < .03) return; const [W, H] = this.size(); this.slide(W / 2, H * .55, W / 2 + this.vx * dt * 1000, H * .55 + this.vy * dt * 1000); const k = Math.exp(-dt * 4.2); this.vx *= k; this.vy *= k; }
}
