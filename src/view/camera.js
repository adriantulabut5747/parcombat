// The eye of the fight: breathes, follows, leans in on heavy blows, takes its own shots for finishers, entrances and wins.
import { clamp, lerp } from '../anim/rig.js';
const mix3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export class Camera {
  constructor() { this.eye = [0, 1.3, 6]; this.at = [0, 1, 0]; this.fov = 30; this.ang = 0; this.t = 0; this.mx = 0; this.mz = 0; this.d = 5; this.y = 0; this.push = 0; this.pv = 0; this.sh = 0; this.sx = 0; this.sy = 0; this.shT = 0; this.cut = true; this.roll = 0; this.rv = 0; this.shot = null; this.bias = 0; this.side = 1; }
  kick(pow, dir = 1) { pow *= this.calm ?? 1; this.pv += 0.012 * pow; this.sh = Math.max(this.sh, 0.012 * pow); this.shDir = dir; this.rv += dir * 0.0016 * pow; }
  reset() { this.cut = true; this.shot = null; this.push = this.pv = this.sh = 0; }
  // a list of keys: [t, {eye, at, fov, cut}] along the line from `o` (x) facing `side`
  keyed(keys, t, o, side) {
    let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; let a = keys[i], b = keys[i + 1]; if (b && b[1].cut) b = null; const s = b ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0; const k = s * s * (3 - 2 * s);
    const E = b ? mix3(a[1].eye, b[1].eye, k) : a[1].eye, T = b ? mix3(a[1].at, b[1].at, k) : a[1].at, f = b ? lerp(a[1].fov, b[1].fov, k) : a[1].fov;
    return { eye: [o[0] + E[0] * side, E[1], o[1] + E[2]], at: [o[0] + T[0] * side, T[1], o[1] + T[2]], fov: f, free: a[1].free };
  }
  // a shot may lean, but it never cuts the head off the one who acts
  headroom(shot, h) { const e = shot.eye; const v = shot.at.map((q, i) => q - e[i]), w = h.map((q, i) => q - e[i]); const p = Math.atan2(v[1], Math.hypot(v[0], v[2])), q = Math.atan2(w[1], Math.hypot(w[0], w[2])); const lim = shot.fov * 0.5 * 0.0174533 * 0.70; const over = clamp(q - p - lim, 0, 0.5); if (over > 0) shot.at[1] = e[1] + Math.tan(p + over) * Math.hypot(v[0], v[2]); return shot; }
  update(dt, a, b, o) { // o: {aspect, shot, tight, half, low}
    this.t += dt / 60; const t = this.t; const L = a.x <= b.x ? a : b, R = L === a ? b : a; let dx = R.x - L.x, dz = R.z - L.z; const la = o.lead?.[0] ?? 0, lb = o.lead?.[1] ?? 0; const sep = Math.max(Math.hypot(dx, dz), Math.abs(a.x + la - b.x - lb)), far = la || lb; // one who is thrown: look where he will land
    const want = Math.atan2(dz, Math.max(dx, 0.3)) * 0.84; const sm = (k) => 1 - Math.pow(1 - k, dt); const cut = this.cut;
    this.ang = cut ? want : lerp(this.ang, want, sm(0.12)); const air = Math.max(a.y, b.y);
    const mx = (a.x + la + b.x + lb) / 2, mz = (a.z + b.z) / 2; const asp = o.aspect; const wide = clamp(1.95 / asp, 0.92, 2.2);
    const dd = (clamp(3.9 + Math.max(0, sep - 1.3) * 1.02, 3.9, 9) + air * 0.55) * (asp < 1.95 ? wide : 0.985) * (o.tight ?? 1) + clamp(Math.abs(dz * Math.cos(this.ang) - dx * Math.sin(this.ang)) * 0.5, 0, 0.6); // the nearer one stands closer to the lens
    if (cut) { this.mx = mx; this.mz = mz; this.d = dd; this.y = air; } else { this.mx = lerp(this.mx, mx, sm(0.11)); this.mz = lerp(this.mz, mz, sm(0.08)); this.d = lerp(this.d, dd, sm(dd > this.d ? (far ? 0.15 : 0.10) : 0.045)); this.y = lerp(this.y, air, sm(0.10)); }
    // springs: lean in on a blow
    const n = 2; for (let i = 0; i < n; i++) { const h = dt / n; this.pv += (-this.push * 0.05 - this.pv * 0.22) * h; this.push += this.pv * h; this.rv += (-this.roll * 0.06 - this.rv * 0.2) * h; this.roll += this.rv * h; } this.sh *= Math.pow(0.86, dt);
    const lim = (o.half ?? 6) - 0.55 * this.d * 0.32; const cx = clamp(this.mx, -Math.max(0.5, lim), Math.max(0.5, lim));
    const still = (this.calm ?? 1) < 1 ? 0.2 : 1; const br = (Math.sin(t * 0.9) * 0.022 + Math.sin(t * 0.37) * 0.03) * still; const d = this.d * (1 - this.push) ; const an = this.ang + Math.sin(t * 0.31) * 0.012 * still; const s = Math.sin(an), c = Math.cos(an);
    // a foot under the lower edge: the picture dips by what is missing (dip)
    let eye = [cx - s * d + br, 1.18 + (this.d - 3.7) * 0.10 + this.y * 0.45 + Math.sin(t * 0.7) * 0.012, this.mz + c * d]; this.lift = lerp(this.lift ?? 0, o.lift ?? 0, sm(0.06)); { const want = clamp((this.dip ?? 0) + (o.feet ?? 0), 0, 0.11); this.dip = lerp(this.dip ?? 0, want, sm(want > (this.dip ?? 0) ? 0.34 : 0.05)); } let at = [cx, 0.925 + (this.d - 3.7) * 0.035 + this.y * 0.5 + this.lift - this.dip, this.mz]; let fov = 30;
    if (o.shot) { if (this.shotOn !== o.shot.id) { this.shotOn = o.shot.id; } eye = o.shot.eye; at = o.shot.at; fov = o.shot.fov * (asp < 1.6 ? 1.6 / asp : 1); this.blendOut = 1; } else if (this.blendOut > 0) { this.blendOut = 0; this.cut = true; }
    const k = this.sh; const sx = (Math.sin(t * 91) + Math.sin(t * 57 + 1)) * 0.5 * k, sy = (Math.sin(t * 83 + 2) + Math.sin(t * 47)) * 0.5 * k * 1.3;
    this.eye = [eye[0] + sx, eye[1] + sy, eye[2]]; this.at = [at[0] + sx * 0.8, at[1] + sy * 0.8, at[2]]; this.fov = fov; if (!o.shot) this.cut = false;
  }
  apply(cam, aspect) { cam.fov = this.fov; cam.aspect = aspect; cam.position.set(...this.eye); cam.up.set(Math.sin(this.roll), Math.cos(this.roll), 0); cam.lookAt(...this.at); if (this.shift) cam.setViewOffset(1000, 1000 / aspect, this.shift * 1000, 0, 1000, 1000 / aspect); else if (cam.view) cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
}
