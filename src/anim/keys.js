// Moves written as keys: K(frame, easing, { what changes }). Everything not named carries on from the key before.
import { CH, NCH, ANGLES, basePose, clamp } from './rig.js';

export const K = (t, e, o) => ({ t, e, o: o ?? {} });
export const FACES = { calm: [1, 0, 0], fierce: [1, 1, 0], shout: [1, 1, 1], strain: [0.75, 1, 0.55], hurt: [0.3, -0.8, 0.85], shut: [0.06, -0.6, 0], pain: [0.06, -1, 1], wide: [1.18, -0.7, 0.6], smile: [0.92, -0.06, -0.80], glad: [0.10, -0.04, -0.90], sly: [0.62, 0.55, -0.48], focus: [0.72, 0.7, 0] };

const E = {
  lin: (s) => s, io: (s) => s * s * (3 - 2 * s), io5: (s) => s * s * s * (s * (s * 6 - 15) + 10),
  in2: (s) => s * s, in3: (s) => s * s * s, in4: (s) => s ** 4, out2: (s) => 1 - (1 - s) ** 2, out3: (s) => 1 - (1 - s) ** 3, out4: (s) => 1 - (1 - s) ** 4,
  snap: (s) => 1 - Math.pow(1 - s, 5), hold: (s) => (s >= 1 ? 1 : 0),
  back: (s) => { const c = 1.4; const q = s - 1; return 1 + (c + 1) * q * q * q + c * q * q; }, // goes past, settles
  wind: (s) => { const c = 1.1; return (c + 1) * s * s * s - c * s * s; }, // pulls back first
};
export const EASE = E;

export function apply(p, o) {
  for (const k in o) {
    const v = o[k];
    switch (k) {
      case 'f': { const f = typeof v === 'string' ? FACES[v] : v; p[CH.eye] = f[0]; p[CH.brow] = f[1]; p[CH.mouth] = f[2]; break; }
      case 'rf': case 'lf': { const c = CH[k]; p[c] = v[0]; p[c + 1] = v[1]; p[c + 2] = v[2] ?? p[c + 2]; p[c + 3] = v[3] ?? 0; p[c + 4] = v[4] ?? 0; break; }
      case 'x': for (const q in v) p[CH.x + +q] = v[q]; break;
      case 'two': p[CH.two] = v[0]; if (v.length > 1) p[CH.two + 1] = v[1]; break;
      case 'two2': p[CH.two2] = v[0]; if (v.length > 1) p[CH.two2 + 1] = v[1]; break;
      default: {
        const c = CH[k]; if (c === undefined) throw new Error('no such pose part: ' + k);
        if (typeof v === 'number') p[c] = v; else for (let i = 0; i < v.length; i++) if (v[i] != null) p[c + i] = v[i];
      }
    }
  }
  return p;
}
export const pose = (base, ...os) => { const p = Float64Array.from(base ?? basePose()); for (const o of os) apply(p, o); return p; };
// shift: the same pose moved along the floor (feet and root), for the end of a move that travels
export function shifted(p, dx, dz = 0) { const q = Float64Array.from(p); q[CH.rf] += dx; q[CH.lf] += dx; q[CH.rf + 1] += dz; q[CH.lf + 1] += dz; q[CH.r] += dx; q[CH.r + 1] += dz; return q; }

const FEET = [CH.rf, CH.lf];
// keys -> a track. from: the pose it starts in. Keys may carry S: true (back to stance, moved to where the root now is).
export function track(keys, stance, from) {
  const ks = []; let cur = Float64Array.from(from ?? stance);
  for (const k of keys) {
    let p = Float64Array.from(cur); let o = k.o;
    if (o.S) { const rx = o.r ? o.r[0] : p[CH.r]; const rz = o.r ? o.r[1] ?? 0 : p[CH.r + 1]; const t = p[CH.turn]; p = shifted(stance, rx, rz); p[CH.turn] = Math.round(t / 360) * 360; for (const c of [CH.rf + 2, CH.lf + 2]) p[c] += Math.round((cur[c] - p[c]) / 360) * 360; p[CH.b + 2] = Math.round(cur[CH.b + 2] / 360) * 360 + stance[CH.b + 2]; p[CH.b + 1] = Math.round(cur[CH.b + 1] / 360) * 360 + stance[CH.b + 1]; o = { ...o }; delete o.S; delete o.r; }
    apply(p, o); ks.push({ t: k.t, e: k.e ?? 'c', p }); cur = p;
  }
  if (ks[0].t > 0) ks.unshift({ t: 0, e: 'c', p: Float64Array.from(from ?? stance) });
  const n = ks.length; const len = ks[n - 1].t;
  // through-speeds for the 'c' keys, kept from overshooting
  for (let i = 0; i < n; i++) {
    const v = new Float64Array(NCH); const a = ks[i - 1], b = ks[i], c = ks[i + 1];
    if (a && c && b.t > a.t && c.t > b.t) for (let j = 0; j < NCH; j++) {
      const d0 = (b.p[j] - a.p[j]) / (b.t - a.t), d1 = (c.p[j] - b.p[j]) / (c.t - b.t);
      v[j] = d0 * d1 <= 0 ? 0 : (3 * (b.t - a.t + (c.t - b.t))) / ((2 * (c.t - b.t) + (b.t - a.t)) / d0 + ((c.t - b.t) + 2 * (b.t - a.t)) / d1);
    }
    b.v = v;
  }
  for (let i = 0; i < n - 1; i++) { // steps lift the foot by themselves
    const a = ks[i], b = ks[i + 1]; a.step = FEET.map((f) => { const d = Math.hypot(b.p[f] - a.p[f], b.p[f + 1] - a.p[f + 1]); const tw = Math.abs(b.p[f + 2] - a.p[f + 2]); return a.p[f + 3] < 0.01 && b.p[f + 3] < 0.01 && a.p[CH.air] < 0.5 && b.p[CH.air] < 0.5 && !(b.p[CH.x + 5] > 0) ? (d > 0.035 ? Math.min(0.11, 0.03 + d * 0.22) : tw > 30 ? 0.012 : 0) : 0; });
  }
  return { ks, len, loop: false };
}

const arcs = [[CH.rh, 1], [CH.lh, -1]]; const dirs = [CH.rw, CH.lw];
export function sample(tr, t, out) {
  const { ks } = tr; out = out ?? new Float64Array(NCH);
  if (tr.loop) t = ((t % tr.len) + tr.len) % tr.len;
  let i = 0; while (i < ks.length - 2 && t >= ks[i + 1].t) i++;
  const a = ks[i], b = ks[i + 1];
  if (!b || t <= a.t) { out.set(a.p); if (t <= a.t || !b) return out; }
  if (t >= b.t) { out.set(b.p); return out; }
  const D = b.t - a.t; const s = (t - a.t) / D; const A = a.p, B = b.p; const f = E[b.e];
  if (f) { const k = f(s); for (let j = 0; j < NCH; j++) out[j] = A[j] + (B[j] - A[j]) * k; swing(out, A, B, k); } else {
    const s2 = s * s, s3 = s2 * s; const h0 = 2 * s3 - 3 * s2 + 1, h1 = s3 - 2 * s2 + s, h2 = -2 * s3 + 3 * s2, h3 = s3 - s2;
    // leaving a hard key keeps no speed; arriving at one neither
    for (let j = 0; j < NCH; j++) out[j] = h0 * A[j] + h1 * D * a.v[j] + h2 * B[j] + h3 * D * b.v[j];
    swing(out, A, B, h2);
  }
  // feet: always from plant to plant
  for (let q = 0; q < 2; q++) {
    const c = FEET[q]; const lift = a.step?.[q] ?? 0;
    if (lift > 0) {
      const w = E.io(clamp(s * 1.12 - 0.06, 0, 1));
      for (let j = 0; j < 3; j++) out[c + j] = A[c + j] + (B[c + j] - A[c + j]) * w;
      out[c + 3] = lift * Math.sin(Math.PI * clamp(s * 1.12 - 0.06, 0, 1)); out[c + 4] = A[c + 4] + (B[c + 4] - A[c + 4]) * w + 26 * Math.sin(Math.PI * 2 * s) * (s < 0.5 ? 1 : 0.55);
    } else if (A[c + 3] < 0.01 && B[c + 3] < 0.01 && A[CH.air] < 0.5 && B[CH.air] < 0.5) { const w = E.io(s); for (let j = 0; j < 3; j++) out[c + j] = A[c + j] + (B[c + j] - A[c + j]) * w; out[c + 3] = 0; }
  }
  return out;
}
// hands travel in arcs round the shoulder, not straight lines; weapon directions turn, they do not shrink
function swing(out, A, B, k) {
  for (const [c, z] of arcs) {
    const sx = 0, sy = 0, sz = 0.19 * z;
    const ax = A[c] - sx, ay = A[c + 1] - sy, az = A[c + 2] - sz, bx = B[c] - sx, by = B[c + 1] - sy, bz = B[c + 2] - sz;
    const la = Math.hypot(ax, ay, az), lb = Math.hypot(bx, by, bz); const d = (ax * bx + ay * by + az * bz) / (la * lb + 1e-9);
    if (d < 0.95 && d > -0.97 && la > 0.05 && lb > 0.05) {
      const o = Math.acos(clamp(d, -1, 1)); const so = Math.sin(o); const kk = clamp(k, -0.25, 1.25); const w0 = Math.sin((1 - kk) * o) / so / la, w1 = Math.sin(kk * o) / so / lb; const l = la + (lb - la) * kk;
      const wide = Math.min(1, (0.95 - d) * 4); // small moves stay straight
      out[c] += (sx + (ax * w0 + bx * w1) * l - out[c]) * wide; out[c + 1] += (sy + (ay * w0 + by * w1) * l - out[c + 1]) * wide; out[c + 2] += (sz + (az * w0 + bz * w1) * l - out[c + 2]) * wide;
    }
  }
  for (const c of dirs) {
    const la = Math.hypot(A[c], A[c + 1], A[c + 2]) || 1, lb = Math.hypot(B[c], B[c + 1], B[c + 2]) || 1;
    const d = clamp((A[c] * B[c] + A[c + 1] * B[c + 1] + A[c + 2] * B[c + 2]) / (la * lb), -1, 1); if (d > 0.9995) continue;
    let o = Math.acos(d); if (o > 3.05) o = 3.05; const so = Math.sin(o); const w0 = Math.sin((1 - k) * o) / so / la, w1 = Math.sin(k * o) / so / lb;
    for (let j = 0; j < 3; j++) out[c + j] = A[c + j] * w0 + B[c + j] * w1;
  }
}

// Smooth hand-over between any two motions: the difference at the change dies away.
export class Blend {
  constructor() { this.off = new Float64Array(NCH); this.vel = new Float64Array(NCH); this.k = 0; this.last = null; this.prev = null; this.t = 0; this.len = 0; }
  start(pose, len, hard = 0) { // pose: what the new motion shows now; hard: a blow, most of the way at once
    if (!this.last) return; const { off, last, prev } = this;
    for (let i = 0; i < NCH; i++) { let d = last[i] - pose[i]; off[i] = d; this.vel[i] = prev ? clamp(last[i] - prev[i], -0.5, 0.5) : 0; }
    for (const i of ANGLES) { off[i] = ((off[i] % 360) + 540) % 360 - 180; this.vel[i] = prev ? clamp(((last[i] - prev[i]) % 360 + 540) % 360 - 180, -14, 14) : 0; }
    off[CH.r] = off[CH.r + 1] = 0; this.t = 0; this.len = len; this.hard = hard;
  }
  run(pose, dt = 1) {
    if (this.t < this.len) {
      const T = this.len; const s = this.t / T; const w = this.hard ? (1 - s) ** 2.3 : 1 - s * s * s * (s * (s * 6 - 15) + 10); const vw = this.hard ? 0 : this.t * (1 - s) * (1 - s) * (1 - s);
      for (let i = 0; i < NCH; i++) pose[i] += this.off[i] * w + this.vel[i] * vw * 0.6;
      this.t += dt;
    }
    if (!this.last) { this.last = new Float64Array(NCH); this.prev = null; } else { this.prev = this.prev ?? new Float64Array(NCH); this.prev.set(this.last); }
    this.last.set(pose); return pose;
  }
}
