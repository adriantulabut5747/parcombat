// The body: turns a pose (a flat list of numbers) into bones. Plain maths, no graphics, so the rules can use it too.
// Space: the fighter faces +x, y up, +z is their right. Metres, degrees.

const { sin, cos, sqrt, abs, max, min, atan2, acos, hypot, PI } = Math;
export const RAD = PI / 180;
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---- small vector and quaternion kit (arrays)
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  mad: (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]),
  dist: (a, b) => sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2),
  unit: (a) => { const l = sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
export const Q = {
  id: () => [0, 0, 0, 1],
  axis: (x, y, z, a) => { const s = sin(a / 2); return [x * s, y * s, z * s, cos(a / 2)]; },
  mul: (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]],
  inv: (a) => [-a[0], -a[1], -a[2], a[3]],
  rot: (q, v) => {
    const [x, y, z, w] = q; const tx = 2 * (y * v[2] - z * v[1]); const ty = 2 * (z * v[0] - x * v[2]); const tz = 2 * (x * v[1] - y * v[0]);
    return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx];
  },
  slerp: (a, b, t) => {
    let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; const s = d < 0 ? -1 : 1; d = abs(d);
    let k0 = 1 - t; let k1 = t;
    if (d < 0.9995) { const o = acos(d); const i = 1 / sin(o); k0 = sin((1 - t) * o) * i; k1 = sin(t * o) * i; }
    k1 *= s; const r = [a[0] * k0 + b[0] * k1, a[1] * k0 + b[1] * k1, a[2] * k0 + b[2] * k1, a[3] * k0 + b[3] * k1];
    const l = sqrt(r[0] ** 2 + r[1] ** 2 + r[2] ** 2 + r[3] ** 2) || 1; return [r[0] / l, r[1] / l, r[2] / l, r[3] / l];
  },
  // a frame from three axes given as columns
  cols: (x, y, z) => {
    const m00 = x[0], m10 = x[1], m20 = x[2], m01 = y[0], m11 = y[1], m21 = y[2], m02 = z[0], m12 = z[1], m22 = z[2];
    const t = m00 + m11 + m22; let s; let q;
    if (t > 0) { s = 0.5 / sqrt(t + 1); q = [(m21 - m12) * s, (m02 - m20) * s, (m10 - m01) * s, 0.25 / s]; }
    else if (m00 > m11 && m00 > m22) { s = 2 * sqrt(1 + m00 - m11 - m22); q = [0.25 * s, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]; }
    else if (m11 > m22) { s = 2 * sqrt(1 + m11 - m00 - m22); q = [(m01 + m10) / s, 0.25 * s, (m12 + m21) / s, (m02 - m20) / s]; }
    else { s = 2 * sqrt(1 + m22 - m00 - m11); q = [(m02 + m20) / s, (m12 + m21) / s, 0.25 * s, (m10 - m01) / s]; }
    const l = sqrt(q[0] ** 2 + q[1] ** 2 + q[2] ** 2 + q[3] ** 2) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
  },
  // yaw (left +), lean (forward +), roll (to the right +), degrees
  body: (yaw, lean, roll) => Q.mul(Q.mul(Q.axis(0, 1, 0, yaw * RAD), Q.axis(0, 0, 1, -lean * RAD)), Q.axis(1, 0, 0, roll * RAD)),
  between: (a, b) => { const c = V.cross(a, b); const w = 1 + V.dot(a, b); if (w < 1e-5) { const p = abs(a[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0]; const n = V.unit(V.cross(a, p)); return [n[0], n[1], n[2], 0]; } const l = sqrt(c[0] ** 2 + c[1] ** 2 + c[2] ** 2 + w * w); return [c[0] / l, c[1] / l, c[2] / l, w / l]; },
};

// ---- the pose: where each number lives
export const CH = {
  p: 0, // hips: x from the root, y above (below) standing height, z
  b: 3, // hips turn: yaw, lean, roll
  c: 6, // chest on the hips: yaw, lean, roll
  h: 9, // head: yaw, nod, roll
  hl: 12, // 1: the head keeps its eyes on the front, 0: it goes with the chest
  rh: 13, re: 16, rw: 19, rr: 22, rk: 23, // right hand place, elbow side, weapon direction, roll, 1 = the weapon leads the wrist
  lh: 24, le: 27, lw: 30, lr: 33, lk: 34,
  rf: 35, lf: 40, // feet: x, z, yaw, height, toe-down, in the floor's frame (the figure's own turn does not carry them)
  r: 45, // root travelled: forward, side
  turn: 47, // the whole figure turned (left +)
  air: 48, // 1: hands and feet follow the hips (tumbling), 0: they stay in the floor's frame
  g: 49, // grips right, left: 0 open, 1 fist
  two: 51, // left hand on the right hand's weapon: weight, place along it
  sl: 53, // right hand's place along its weapon
  eye: 54, brow: 55, mouth: 56, // eyes open, brows angry (+) or hurt (-), mouth open
  vr: 57, vl: 58, // weapon shown, right and left
  x: 59, // six numbers of the fighter's own (umbrella open, book open ...)
  gr: 65, gl: 66, // hands held on the other fighter (throws)
  kr: 67, kl: 68, // knees out
  two2: 69, // right hand on the left hand's weapon: weight, place
  y: 71, // how high the whole figure is off the floor (hops)
  N: 72,
};
export const NCH = CH.N;
const ANG = [3, 4, 5, 6, 7, 8, 9, 10, 11, 22, 33, 37, 39, 42, 44, 47];
export const ANGLES = ANG;

export function basePose() {
  const p = new Float64Array(NCH);
  p[CH.p + 1] = -0.07; p[CH.hl] = 1;
  p.set([0.28, -0.05, 0.12], CH.rh); p.set([-0.35, -1, 0.35], CH.re); p.set([0.4, 1, 0], CH.rw); p[CH.rk] = 1;
  p.set([0.34, -0.02, -0.08], CH.lh); p.set([-0.35, -1, -0.35], CH.le); p.set([0.4, 1, 0], CH.lw); p[CH.lk] = 0;
  p.set([-0.16, 0.13, -35, 0, 0], CH.rf); p.set([0.16, -0.10, 5, 0, 0], CH.lf);
  p[CH.g] = 1; p[CH.g + 1] = 1; p[CH.eye] = 1; p[CH.vr] = 1; p[CH.vl] = 1;
  return p;
}

const limbFrame = (dir, n) => { const y = V.cross(n, dir); return Q.cols(dir, y, n); };

export class Rig {
  constructor(data, size = 1) {
    this.size = size;
    this.names = data.bones.map((b) => b[0]);
    this.ix = Object.fromEntries(this.names.map((n, i) => [n, i]));
    this.parent = data.bones.map((b) => (b[1] == null ? -1 : this.ix[b[1]]));
    this.bind = data.bones.map((b) => b[2]);
    this.n = this.names.length;
    this.P = Array.from({ length: this.n }, () => [0, 0, 0]);
    this.R = Array.from({ length: this.n }, () => [0, 0, 0, 1]);
    this.S = new Float64Array(this.n).fill(1);
    this.dyn = new Uint8Array(this.n); // bones moved by cloth, set by the drawer
    const B = (n) => this.bind[this.ix[n]];
    this.off = this.bind.map((p, i) => (this.parent[i] < 0 ? p : V.sub(p, this.bind[this.parent[i]])));
    this.hipY = B('hips')[1];
    this.anchor = [0, B('armR')[1] - B('chest')[1], 0];
    this.arm = {}; this.leg = {};
    for (const [k, z] of [['R', 1], ['L', -1]]) {
      const s = B('arm' + k), e = B('fore' + k), w = B('hand' + k);
      const d1 = V.unit(V.sub(e, s)), d2 = V.unit(V.sub(w, e));
      const pole = [-1, 0, 0]; const n = V.unit(V.cross(d1, pole));
      const X = d2; const Y = V.unit(V.mul(V.cross([1, 0, 0], X), z)); const T = V.mul(V.unit(V.cross(X, Y)), -z);
      this.arm[k] = {
        z, l1: V.dist(s, e), l2: V.dist(e, w), f1: Q.inv(limbFrame(d1, n)), f2: Q.inv(limbFrame(d2, V.unit(V.sub(n, V.mul(d2, V.dot(n, d2)))))),
        hf: Q.inv(Q.cols(X, T, V.cross(X, T))), X, T, Y,
        i: ['clav', 'arm', 'fore', 'hand', 'fA', 'fB', 'th', 'wpn'].map((q) => this.ix[q + k]), curl: V.mul(T, z),
        gripOff: V.sub(B('wpn' + k), w),
      };
      const h = B('thigh' + k), kn = B('shin' + k), a = B('foot' + k);
      const e1 = V.unit(V.sub(kn, h)), e2 = V.unit(V.sub(a, kn)); const m = V.unit(V.cross(e1, [1, 0, 0]));
      this.leg[k] = {
        z, l1: V.dist(h, kn), l2: V.dist(kn, a), f1: Q.inv(limbFrame(e1, m)), f2: Q.inv(limbFrame(e2, V.unit(V.sub(m, V.mul(e2, V.dot(m, e2)))))),
        ankle: a[1], i: ['thigh', 'shin', 'foot', 'toe'].map((q) => this.ix[q + k]), toe: V.sub(B('toe' + k), a),
      };
    }
    this.core = ['hips', 'spine', 'chest', 'neck', 'head'].map((q) => this.ix[q]);
    this.face = { eR: this.ix.eyeR, eL: this.ix.eyeL, bR: this.ix.browR, bL: this.ix.browL, m: this.ix.mouth };
    const coreset = new Set([...this.core, ...this.arm.R.i, ...this.arm.L.i, ...this.leg.R.i, ...this.leg.L.i, ...Object.values(this.face).filter((q) => q != null)]);
    this.rest = this.names.map((_, i) => i).filter((i) => !coreset.has(i)); // hats, tails, straps
    this.drive = {}; for (const [n, x, y, z, ch, a0, a1] of data.meta?.drive ?? []) this.drive[this.ix[n]] = { ax: [x, y, z], ch, a0: a0 * RAD, d: (a1 - a0) * RAD }; // ribs of an umbrella, a book's covers: turned by one of the six own numbers
    this.hide = {}; for (const [n, ch] of data.meta?.hide ?? []) this.hide[this.ix[n]] = ch;
    this.hold = { R: null, L: null };
    const M = data.meta?.S; this.headR = M?.headR ?? 0.27; this.headOff = [0.012, M?.headUp ?? 0.21, 0]; this.floor = null; this.wall = null; this.hc = [0, 9, 0]; this.give = [0, 0, 0.3]; this.pull = { R: 0, L: 0 }; this.ran = { R: 0, L: 0 };
    const w = data.meta?.wpn ?? {}; this.wlen = {}; for (const k of ['R', 'L']) if (w[k]) this.wlen[k] = [w[k].y1, ...(w[k].tail ? [w[k].tail] : [])]; this.staff = (w.R?.tail ?? 0) < -0.5 ? w.R.y0 - 0.12 : 0; // a long shaft runs through the hands, a hilt does not
  }

  child(i, q) {
    const p = this.parent[i];
    this.P[i] = V.add(this.P[p], Q.rot(this.R[p], this.off[i]));
    this.R[i] = q ? Q.mul(this.R[p], q) : this.R[p];
  }

  // pose -> bones, in the fighter's own space with the root on the floor at 0,0,0. o.grabR/o.grabL: points held by the hands.
  solve(s, o = {}) {
    const { P, R, S, core } = this; const [H, SP, C, N, HD] = core;
    const at = (i) => [s[i], s[i + 1], s[i + 2]];
    const turn = Q.axis(0, 1, 0, s[CH.turn] * RAD);
    const T = (v) => Q.rot(turn, v);
    P[H] = T([s[0], this.hipY + s[1], s[2]]);
    R[H] = Q.mul(turn, Q.body(s[3], s[4], s[5]));
    const cy = s[6], cl = s[7], cr = s[8];
    P[SP] = V.add(P[H], Q.rot(R[H], this.off[SP])); R[SP] = Q.mul(R[H], Q.body(cy * 0.38, cl * 0.45, cr * 0.45));
    const gv = this.give, gl = Math.hypot(gv[0], gv[1]); // room for the other one's head: hips give a little, the back bends the rest
    if (gl > 0.002) { const w = gv[2]; P[H] = [P[H][0] + gv[0] * w, P[H][1], P[H][2] + gv[1] * w]; P[SP] = V.add(P[H], Q.rot(R[H], this.off[SP])); if (w < 0.99) R[SP] = Q.mul(Q.axis(gv[1] / gl, 0, -gv[0] / gl, min(0.5, gl * (1 - w) / 0.66)), R[SP]); }
    P[C] = V.add(P[SP], Q.rot(R[SP], this.off[C])); R[C] = Q.mul(R[SP], Q.body(cy * 0.62, cl * 0.55, cr * 0.55));
    // head: looks to the front whatever the chest does, by hl
    const hw = s[CH.hl];
    const want = Q.mul(Q.mul(turn, Q.axis(0, 1, 0, 0)), Q.body(s[9], s[10], s[11]));
    const with_ = Q.mul(R[C], Q.body(s[9], s[10], s[11]));
    const hd = hw >= 1 ? want : hw <= 0 ? with_ : Q.slerp(with_, want, hw);
    P[N] = V.add(P[C], Q.rot(R[C], this.off[N])); R[N] = Q.slerp(R[C], hd, 0.45);
    P[HD] = V.add(P[N], Q.rot(R[N], this.off[HD])); R[HD] = hd; this.hc = V.add(P[HD], Q.rot(hd, this.headOff));
    // A big round head needs room on the ground: the back bends until it rests there; upside down, where bending does not help, the whole body rises.
    const fl = this.floor;
    if (fl != null && this.hc[1] < fl + this.headR - 0.02) {
      const a = P[SP], d = V.sub(this.hc, a), l = V.len(d), want = fl + this.headR - 0.02 - this.hc[1], flat = hypot(d[0], d[2]) / l;
      const now = Math.asin(clamp(d[1] / l, -1, 1)), to = Math.asin(clamp((d[1] + want) / l, -1, 1)); const th = min(to - now, 0.75) * smooth(0.4, 1, flat);
      if (th > 1e-4) {
        const n = V.unit([-d[2], 0, d[0]]); const q = Q.axis(n[0], n[1], n[2], th); // d x up: turns d towards up
        for (const i of [C, N, HD]) { P[i] = V.add(a, Q.rot(q, V.sub(P[i], a))); R[i] = Q.mul(q, R[i]); } R[SP] = Q.mul(Q.axis(n[0], n[1], n[2], th * 0.5), R[SP]); this.hc = V.add(P[HD], Q.rot(R[HD], this.headOff));
      }
      const up = fl + this.headR - 0.02 - this.hc[1]; if (up > 1e-4) { for (const i of [H, SP, C, N, HD]) P[i] = [P[i][0], P[i][1] + up, P[i][2]]; this.hc[1] += up; }
    }
    const air = s[CH.air];
    const frame = air > 0 ? Q.slerp(turn, R[H], air) : turn;
    const anchor = V.add(P[C], Q.rot(R[C], this.anchor));
    this.anchorNow = anchor;
    // right hand first, then the left if it holds the same shaft
    const first = s[CH.two2] > 0 ? 'L' : 'R'; const second = first === 'R' ? 'L' : 'R';
    this.armSolve(first, s, frame, anchor, o, null);
    const tw = first === 'R' ? CH.two : CH.two2; let hold = null;
    if (s[tw] > 0) {
      const f = this.arm[first]; const wi = f.i[7]; const ax = Q.rot(R[f.i[3]], f.T);
      const at = s[tw + 1] + this.ran[first]; hold = { w: s[tw], p: V.mad(P[wi], ax, at), ax, at };
    }
    this.armSolve(second, s, frame, anchor, o, hold);
    for (const k of ['R', 'L']) this.legSolve(k, s, turn, air);
    // face
    const f = this.face; const eye = s[CH.eye]; const br = s[CH.brow];
    this.blink = eye;
    if (f.eR != null) for (const i of [f.eR, f.eL]) this.child(i);
    if (f.bR != null) for (const [i, z] of [[f.bR, 1], [f.bL, -1]]) {
      this.child(i, Q.axis(1, 0, 0, -z * br * 0.42)); // angry: the inner ends go down
      P[i] = V.add(P[i], Q.rot(R[HD], [0, -0.012 * abs(br) - (1 - eye) * 0.012, 0]));
    }
    if (f.m != null) { this.child(f.m); const o = s[CH.mouth]; S[f.m] = max(0.001, abs(o) * 1.5); this.grin = o < 0 ? min(1, -o * 3) : 0; } // below nought: open in a smile
    for (const i of this.rest) if (!this.dyn[i]) { const d = this.drive[i]; this.child(i, d ? Q.axis(...d.ax, d.a0 + d.d * s[CH.x + d.ch]) : undefined); const hd = this.hide[i]; if (hd !== undefined) S[i] = max(0.0001, 1 - s[CH.x + hd]); }
    return this;
  }

  // These heads are big. A point that would lie inside one is laid on its skin; near the middle it is led round the front, on the arm's own side.
  clear(p, m, z) {
    const r = this.headR + m, d = V.sub(p, this.hc), l = V.len(d); if (l > r + 0.09) return p;
    const s = 0.016, to = r + s * Math.log(1 + Math.exp((l - r) / s)); const b = max(0, 1 - l / r) * r; const e = V.unit([d[0] + b * 0.7, d[1] - b * 0.25, d[2] + b * 0.7 * z]);
    return V.mad(this.hc, e, to);
  }

  armSolve(k, s, frame, anchor, o, hold) {
    const { P, R, S } = this; const A = this.arm[k]; const [ic, ia, iff, ih, fa, fb, th, wp] = A.i; const C = this.core[2];
    const c0 = k === 'R' ? CH.rh : CH.lh; const cp = k === 'R' ? CH.re : CH.le; const cw = k === 'R' ? CH.rw : CH.lw;
    const roll = s[k === 'R' ? CH.rr : CH.lr]; const wk = s[k === 'R' ? CH.rk : CH.lk]; const grip = s[CH.g + (k === 'R' ? 0 : 1)];
    const pl = this.pull[k], ran = this.ran[k] = k === 'R' && this.staff && pl ? clamp(pl, -0.4, this.staff) : 0; const slide = (k === 'R' ? s[CH.sl] : 0) + ran; const show = s[k === 'R' ? CH.vr : CH.vl];
    const sc = this.size;
    let wdir = V.unit(Q.rot(frame, [s[cw], s[cw + 1], s[cw + 2]]));
    let target = V.add(anchor, Q.rot(frame, [s[c0] , s[c0 + 1], s[c0 + 2]]));
    const wl = this.wlen?.[k]; if (wl && !hold && (k === 'R' ? s[CH.rk] : s[CH.lk]) > 0.5) { const low = 0.035 - s[CH.y] - target[1]; for (const e of wl) { const m = low / e; if (e > 0 ? wdir[1] < m : wdir[1] > m) { const ny = clamp(m, -0.98, 0.98); const h = sqrt(max(1e-6, 1 - ny * ny)) / (sqrt(wdir[0] * wdir[0] + wdir[2] * wdir[2]) || 1e-3); wdir = [wdir[0] * h, ny, wdir[2] * h]; } } }
    const own = !hold && !(k === 'R' ? o.grabR && s[CH.gr] : o.grabL && s[CH.gl]); if (own) target = this.clear(target, 0.045, A.z);
    if (wl && !hold && show > 0.5) for (const e of wl) { const y = clamp(V.dot(V.sub(this.hc, target), wdir), min(0, e), max(0, e)); if (abs(y) > 0.09) { const p = V.mad(target, wdir, y); wdir = V.unit(V.mad(wdir, V.sub(this.clear(p, 0.012, A.z), p), 1 / y)); } }
    if (pl !== ran && !hold) target = V.mad(target, wdir, ran - pl); // the blow stops where it lands: what the shaft cannot give, the arm does
    // shoulder: rolls forward and up with the reach
    const base = V.add(P[C], Q.rot(R[C], V.add(this.off[ic], this.off[ia])));
    const reach = A.l1 + A.l2;
    let gripW = null; // where the fist's middle must be
    if (hold) {
      const w = hold.w; wdir = V.unit(V.lerp(wdir, hold.ax, w));
      gripW = hold.p; target = V.lerp(target, gripW, w); // the shoulder reaches for it too
    }
    const grab = k === 'R' ? o.grabR : o.grabL; const gw = s[k === 'R' ? CH.gr : CH.gl];
    if (grab && gw > 0) target = V.lerp(target, grab, gw);
    else if (this.floor != null && !hold && target[1] < this.floor + 0.05) target = [target[0], this.floor + 0.05, target[2]]; // the palm stops at the ground
    const to0 = V.sub(target, base); const d0 = V.len(to0) || 1e-6; const u0 = V.mul(to0, 1 / d0);
    const q = clamp(d0 / reach, 0, 1.25); const up = V.dot(u0, Q.rot(R[C], [0, 1, 0]));
    const sh = V.add(V.mad(base, u0, 0.05 * q * q), Q.rot(R[C], [0, 0.032 * smooth(-0.35, 0.8, up), 0]));
    P[ic] = V.add(P[C], Q.rot(R[C], this.off[ic]));
    const cr = Q.between(V.unit(V.sub(base, P[ic])), V.unit(V.sub(sh, P[ic]))); R[ic] = Q.mul(cr, R[C]);
    P[ia] = sh;
    let pole = V.unit(Q.rot(Q.slerp(frame, R[C], 0.6), [s[cp], s[cp + 1], s[cp + 2]]));
    // wrist: solve once for the hand's turn, then again so the grip lands exactly
    let hq = null; let wrist = target;
    for (let pass = 0; pass < 3; pass++) {
      this.limb(sh, wrist, A.l1, A.l2, pole, ia, iff, A, false);
      { const e = this.clear(this.mid, 0.035, A.z), dv = V.sub(e, this.mid), q = V.len(dv); if (q > 0.004) { const u = V.unit(V.sub(this.end, sh)); let sd = V.sub(this.mid, sh); sd = V.unit(V.mad(sd, u, -V.dot(sd, u))); const pu = V.mad(dv, u, -V.dot(dv, u)); pole = V.unit(V.mad(sd, pu, 22)); this.limb(sh, wrist, A.l1, A.l2, pole, ia, iff, A, false); } } // an elbow in the head swings round
      const f = this.fdir;
      // the weapon leads: thumb side along it, knuckles (edge) to the way the forearm points
      let X = V.sub(f, V.mul(wdir, V.dot(f, wdir))); let l = V.len(X);
      const alt = V.sub([0, -1, 0], V.mul(wdir, -wdir[1])); const al = V.len(alt) || 1;
      const w = smooth(0.12, 0.45, l); X = V.unit(V.add(V.mul(X, w / (l || 1)), V.mul(alt, (1 - w) / al)));
      if (roll) { const rq = Q.axis(wdir[0], wdir[1], wdir[2], roll * RAD); X = Q.rot(rq, X); }
      const lead = Q.mul(Q.cols(X, wdir, V.cross(X, wdir)), A.hf);
      // the bare hand: goes with the forearm, a little turn by roll
      const fr = Q.axis(f[0], f[1], f[2], wk < 1 ? roll * RAD : 0);
      const loose = Q.mul(fr, R[iff]);
      hq = wk >= 1 ? lead : wk <= 0 ? loose : Q.slerp(loose, lead, wk);
      const go = Q.rot(hq, V.mad(A.gripOff, A.T, 0));
      if (gripW) { // out of reach: the hand slides along the shaft to the nearest place it can hold, but never past the other hand
        const c = V.sub(gripW, go), d = V.sub(c, sh), L = reach * 0.992, b = V.dot(d, hold.ax), e = V.dot(d, d) - L * L; let k2 = 0; if (e > 0) { const D = b * b - e; k2 = D > 0 ? -b + (b < 0 ? -sqrt(D) : sqrt(D)) : -b; const q2 = hold.at + k2; k2 = (hold.at > 0 ? max(q2, min(hold.at, 0.10)) : min(q2, max(hold.at, -0.10))) - hold.at; }
        wrist = V.lerp(target, V.mad(c, hold.ax, k2), hold.w); hold.k = k2;
      }
      else if (wk > 0 && slide) wrist = target;
      if (!gripW) { if (pass || !own) break; const pl = V.add(wrist, Q.rot(hq, V.mul(A.X, 0.055))), e = V.sub(this.clear(pl, 0.028, A.z), pl); if (V.len(e) < 0.002) break; wrist = V.add(wrist, e); } // the palm too stays outside
    }
    if (wl && !hold && show > 0.5 && this.wall) for (const e of wl) { // a wall beside him: { n: the way into it, d: how far it is, w: how much it counts }
      const { n: N, d, w } = this.wall, ax = Q.rot(hq, A.T), at = V.dot(N, V.add(this.end, Q.rot(hq, V.mad(this.off[wp], A.T, -slide)))), c = V.dot(ax, N), room = Math.max(0, d - at); if (c * e <= room) continue;
      const y = clamp((c + (room / e - c) * w), -0.985, 0.985); let s = V.mad(ax, N, -c); const h = V.len(s); s = h > 0.05 ? V.mul(s, 1 / h) : [0, ax[1] < 0 ? -1 : 1, 0]; hq = Q.mul(Q.between(ax, V.add(V.mul(N, y), V.mul(s, sqrt(1 - y * y)))), hq);
    }
    if (wl && !hold && show > 0.5 && this.floor != null) for (const e of wl) { // the floor has the last word about a weapon: both ends stay on it
      const ax = Q.rot(hq, A.T), piv = this.end[1] + Q.rot(hq, V.mad(this.off[wp], A.T, -slide))[1], need = this.floor - 0.015 - piv; if (ax[1] * e >= need) continue;
      const y = clamp(need / e, -0.985, 0.985), h = hypot(ax[0], ax[2]), k = sqrt(1 - y * y); const to = h > 1e-3 ? [ax[0] / h * k, y, ax[2] / h * k] : [k, y, 0]; hq = Q.mul(Q.between(ax, to), hq);
    }
    P[iff] = this.mid; P[ih] = this.end; R[ih] = hq;
    // half the wrist's twist goes up the forearm
    const rel = Q.mul(Q.inv(R[iff]), hq); const ax = A.X; const td = rel[0] * ax[0] + rel[1] * ax[1] + rel[2] * ax[2];
    let ang = 2 * atan2(td, rel[3]); if (ang > PI) ang -= 2 * PI; if (ang < -PI) ang += 2 * PI;
    R[iff] = Q.mul(R[iff], Q.axis(ax[0], ax[1], ax[2], clamp(ang, -2.2, 2.2) * 0.55));
    const cu = A.curl; const g1 = grip * 1.38 + 0.10; const g2 = grip * 1.62 + 0.14;
    P[fa] = V.add(P[ih], Q.rot(hq, this.off[fa])); R[fa] = Q.mul(hq, Q.axis(cu[0], cu[1], cu[2], g1));
    P[fb] = V.add(P[fa], Q.rot(R[fa], this.off[fb])); R[fb] = Q.mul(R[fa], Q.axis(cu[0], cu[1], cu[2], g2));
    P[th] = V.add(P[ih], Q.rot(hq, this.off[th])); R[th] = Q.mul(hq, Q.mul(Q.axis(A.X[0], A.X[1], A.X[2], A.z * -grip * 0.95), Q.axis(A.Y[0], A.Y[1], A.Y[2], A.z * grip * -0.55)));
    P[wp] = V.add(P[ih], Q.rot(hq, V.mad(this.off[wp], A.T, -slide))); R[wp] = hq; S[wp] = max(0.0001, show);
  }

  limb(a, t, l1, l2, pole, i1, i2, A) {
    const { R } = this; let d = V.sub(t, a); let L = V.len(d) || 1e-6; const u = V.mul(d, 1 / L); const full = l1 + l2;
    // soft stop so elbows and knees never snap straight
    const soft = full * 0.94; if (L > soft) L = soft + (full * 0.998 - soft) * (1 - Math.exp(-(L - soft) / (full * 0.998 - soft)));
    L = max(L, abs(l1 - l2) + 0.02);
    let n = V.cross(u, pole); if (V.len(n) < 1e-3) n = V.cross(u, [0.01, 0, 1]); n = V.unit(n);
    const ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1); const sa = sqrt(1 - ca * ca);
    let side = V.cross(n, u), m = V.add(V.mad(a, u, l1 * ca), V.mul(side, l1 * sa)); const e = V.mad(a, u, L);
    if (this.floor != null && m[1] < this.floor + 0.05 && sa > 0.05) { // a knee or an elbow in the ground swings out to its side
      const up = V.sub([0, 1, 0], V.mul(u, u[1])), h = V.len(up); if (h > 0.05) { const e1 = V.mul(up, 1 / h), e2 = V.cross(u, e1), c = clamp((this.floor + 0.05 - a[1] - u[1] * l1 * ca) / (l1 * sa * h), -1, 1), s = V.dot(side, e2) < 0 ? -sqrt(1 - c * c) : sqrt(1 - c * c); side = V.add(V.mul(e1, c), V.mul(e2, s)); n = V.cross(u, side); m = V.add(V.mad(a, u, l1 * ca), V.mul(side, l1 * sa)); }
    }
    const d1 = V.unit(V.sub(m, a)); const d2 = V.unit(V.sub(e, m));
    R[i1] = Q.mul(limbFrame(d1, n), A.f1); R[i2] = Q.mul(limbFrame(d2, n), A.f2);
    this.mid = m; this.end = e; this.fdir = d2; return L;
  }

  legSolve(k, s, turn, air) {
    const { P, R } = this; const A = this.leg[k]; const [ih, ik, ifo, it] = A.i; const H = this.core[0]; const c = k === 'R' ? CH.rf : CH.lf;
    P[ih] = V.add(P[H], Q.rot(R[H], this.off[ih]));
    const x = s[c], z = s[c + 1], yaw = s[c + 2], y = s[c + 3]; let pitch = s[c + 4];
    const full = A.l1 + A.l2; let ank; let fq;
    const place = (pt) => {
      const yq = Q.axis(0, 1, 0, yaw * RAD); const q = Q.mul(yq, Q.axis(0, 0, 1, -pt * RAD));
      const pv = pt > 0 ? [A.toe[0] * 0.9, 0, 0] : [-0.05, 0, 0]; const al = [0, A.ankle, 0];
      return [q, V.add(V.add([x, y, z], Q.rot(yq, pv)), Q.rot(q, V.sub(al, pv)))];
    };
    [fq, ank] = place(pitch);
    if (air < 1 && y < 0.02) { // on the floor and too far: up on the toes before anything slides
      for (let i = 0; i < 7 && V.dist(P[ih], ank) > full * 0.985 && pitch < 62; i++) { pitch = max(pitch, 0) + 9; [fq, ank] = place(pitch); }
    }
    if (air > 0) { // tumbling: feet are set from the hips
      const aq = Q.mul(R[H], Q.body(yaw - s[CH.turn], pitch, 0)); const ap = V.add(P[H], Q.rot(R[H], [x, y - this.hipY, z]));
      ank = V.lerp(ank, ap, air); fq = Q.slerp(fq, aq, air);
      if (this.floor != null) { const lo = min(Q.rot(fq, [-0.05, -A.ankle, 0])[1], Q.rot(fq, [A.toe[0] + 0.05, -A.ankle, 0])[1]) + ank[1]; if (lo < this.floor) ank = [ank[0], ank[1] + this.floor - lo, ank[2]]; } // and so does the sole
    }
    const kn = s[k === 'R' ? CH.kr : CH.kl]; const fw = Q.rot(fq, [1, 0, 0]);
    const hf = Q.rot(R[H], [1, 0, 0]); const out = Q.rot(air > 0.5 ? R[H] : turn, [0, 0, A.z]);
    let pole = V.unit(V.add(V.add(V.mul([fw[0], fw[1] * 0.2 + 0.05, fw[2]], 0.75), V.mul(hf, 0.45)), V.mul(out, 0.16 + kn)));
    this.limb(P[ih], ank, A.l1, A.l2, pole, ih, ik, A);
    P[ik] = this.mid; P[ifo] = this.end;
    R[ifo] = fq; P[it] = V.add(P[ifo], Q.rot(fq, A.toe));
    const bend = clamp(pitch, 0, 65) * (air > 0 ? 0.15 : 0.9); R[it] = Q.mul(fq, Q.axis(0, 0, 1, bend * RAD));
  }

  point(name, off = [0, 0, 0]) { const i = this.ix[name]; return V.add(this.P[i], Q.rot(this.R[i], off)); }
}
