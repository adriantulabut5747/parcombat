// Coats, tails, hair, ropes, chains: points on strings, pulled by weight, wind and the body, pushed out of the body.
import { V, Q, clamp } from '../anim/rig.js';

export class Cloth {
  constructor(rig, chains) {
    this.rig = rig; this.t = 0; this.first = true;
    this.ch = chains.map((c) => {
      const n = c.b.length; const rest = c.b.map((i) => rig.bind[i]); const len = rest.map((p, i) => (i ? V.dist(p, rest[i - 1]) : 0));
      for (let i = 1; i < n; i++) rig.dyn[c.b[i]] = 1;
      rig.dyn[c.b[0]] = 1;
      return { ...c, n, rest, len, x: rest.map((p) => p.slice()), o: rest.map((p) => p.slice()), par: rig.parent[c.b[0]], tgt: rest.map((p) => p.slice()), dir: rest.map((p, i) => (i < n - 1 ? V.unit(V.sub(rest[i + 1], p)) : null)), dead: false };
    });
    for (const c of this.ch) { const p = c.par; c.arm = p === rig.ix.wpnR || p === rig.ix.wpnL; } this.foe = null; // what hangs on a weapon feels the other's body: [x, y, z, r] in the world
    for (const c of this.ch) if (c.link != null) { const m = this.ch[c.link]; c.side = c.rest.map((p, i) => (m.rest[i] ? V.dist(p, m.rest[i]) : 0)); }
    const I = rig.ix; const B = (a, b, r, e = 0) => ({ a: I[a], b: I[b], r, e });
    const lb = rig.legR ?? 1;
    this.caps = [B('hips', 'chest', 0.125), B('thighR', 'shinR', 0.112 * lb), B('thighL', 'shinL', 0.112 * lb), B('shinR', 'footR', 0.082 * lb), B('shinL', 'footL', 0.082 * lb), B('armR', 'foreR', 0.07), B('armL', 'foreL', 0.07)];
    this.headR = (rig.headR ?? 0.27) + 0.01; this.headOff = rig.headOff ?? [0.012, 0.225, 0];
  }

  reset() { this.first = true; }
  carry(x0, y0, z0, a0, x1, y1, z1, a1) { // the body was mirrored: the cloth keeps its place on it
    if (this.first) return; const s = this.rig.size; const q = Q.axis(0, 1, 0, a1 - a0); const o0 = [x0 / s, y0 / s, z0 / s], o1 = [x1 / s, y1 / s, z1 / s]; const m = (p) => V.add(Q.rot(q, V.sub(p, o0)), o1);
    for (const c of this.ch) for (let i = 0; i < c.n; i++) { c.x[i] = m(c.x[i]); c.o[i] = m(c.o[i]); }
  }

  // px,pz,yaw: where the fighter stands (already turned to face +x); wind: [x,y,z]
  step(px, py, pz, yaw, wind, dt = 1, ground = 0) {
    const { rig, ch } = this; const { P, R } = rig; const size = rig.size; this.t += dt / 60;
    const yq = Q.axis(0, 1, 0, yaw); const o = [px / size, py / size, pz / size]; const W = (p) => V.add(Q.rot(yq, p), o); const D = (v) => Q.rot(yq, v);
    const caps = this.caps.map((c) => ({ a: W(P[c.a]), b: W(P[c.b]), r: c.r })); const I = rig.ix;
    const hd = W(V.add(P[I.head], Q.rot(R[I.head], this.headOff)));
    const foe = this.foe; const steps = this.first ? 40 : 2; const h = 1 / 60 / 2;
    for (const c of ch) { const rp = P[c.par], rr = R[c.par], bp = rig.bind[c.par]; for (let i = 0; i < c.n; i++) c.tgt[i] = W(V.add(rp, Q.rot(rr, V.sub(c.rest[i], bp)))); if (this.first) for (let i = 0; i < c.n; i++) { c.x[i] = c.tgt[i].slice(); c.o[i] = c.tgt[i].slice(); } }
    // a jump across the stage: carry the cloth along, do not stretch it
    if (!this.first) for (const c of ch) { const d = V.sub(c.tgt[0], c.x[0]); if (V.len(d) > 0.55) for (let i = 0; i < c.n; i++) { c.x[i] = V.add(c.x[i], d); c.o[i] = V.add(c.o[i], d); } }
    for (let s = 0; s < steps; s++) {
      const k = (s + 1) / steps; const gust = 0.6 + 0.5 * Math.sin(this.t * 1.7 + s * 0.02) + 0.35 * Math.sin(this.t * 4.3);
      for (let q = 0; q < ch.length; q++) {
        const c = ch[q]; const x = c.x, od = c.o; const damp = 1 - c.damp;
        const root = this.first ? c.tgt[0] : V.lerp(x[0], c.tgt[0], 1 / (steps - s)); od[0] = x[0]; x[0] = root;
        for (let i = 1; i < c.n; i++) {
          const p = x[i], q0 = od[i]; const wv = c.wind * gust; const fl = Math.sin(this.t * 7.1 + q * 1.3 + i * 0.9) * 0.35 + Math.sin(this.t * 11.7 + q * 2.1 - i) * 0.2;
          const vx = clamp((p[0] - q0[0]) * damp, -0.12, 0.12), vy = clamp((p[1] - q0[1]) * damp, -0.12, 0.12), vz = clamp((p[2] - q0[2]) * damp, -0.12, 0.12);
          const nx = [p[0] + vx + wind[0] * wv * h * h * (1 + fl), p[1] + vy + (-9.8 * c.grav + wind[1] * wv) * h * h, p[2] + vz + (wind[2] * wv + wind[0] * fl * wv * 0.4) * h * h];
          const st = c.stiff * (1 - 0.6 * (i - 1) / c.n) * 0.25; const g = c.tgt[i];
          nx[0] += (g[0] - nx[0]) * st; nx[1] += (g[1] - nx[1]) * st; nx[2] += (g[2] - nx[2]) * st;
          od[i] = p; x[i] = nx;
        }
        for (let it = 0; it < 2; it++) {
          for (let i = 1; i < c.n; i++) {
            const a = x[i - 1], b = x[i]; const d = V.sub(b, a); const l = V.len(d) || 1e-6; const L = c.len[i]; const f = (L - l) / l;
            if (i === 1) { b[0] += d[0] * f; b[1] += d[1] * f; b[2] += d[2] * f; } else { const e = f * 0.5; b[0] += d[0] * e * 1.5; b[1] += d[1] * e * 1.5; b[2] += d[2] * e * 1.5; a[0] -= d[0] * e * 0.5; a[1] -= d[1] * e * 0.5; a[2] -= d[2] * e * 0.5; }
          }
          if (c.link != null) { const m = ch[c.link]; for (let i = 1; i < c.n; i++) { const a = m.x[i], b = x[i]; if (!a) continue; const d = V.sub(b, a); const l = V.len(d) || 1e-6; const L = c.side[i]; if (l > L * 1.04 || l < L * 0.55) { const f = ((l > L ? L * 1.04 : L * 0.55) - l) / l * 0.5; b[0] += d[0] * f; b[1] += d[1] * f; b[2] += d[2] * f; a[0] -= d[0] * f; a[1] -= d[1] * f; a[2] -= d[2] * f; } } }
        }
        for (let i = 1; i < c.n; i++) {
          const p = x[i]; if (p[1] < ground / size + c.rad) { p[1] = ground / size + c.rad; const o1 = od[i]; o1[0] += (p[0] - o1[0]) * 0.4; o1[2] += (p[2] - o1[2]) * 0.4; }
          if (foe && c.arm) for (const f of foe) { const e = [p[0] - f[0], p[1] - f[1], p[2] - f[2]], l = V.len(e), r = f[3] + c.rad; if (l < r) { const b = (1 - l / r) * r; e[1] += b * 0.55; e[2] += b * 0.75; const m = V.len(e) || 1e-6, g = Math.min(r / m, 6); p[0] = f[0] + e[0] * g; p[1] = f[1] + e[1] * g; p[2] = f[2] + e[2] * g; const o1 = od[i]; for (let k = 0; k < 3; k++) o1[k] += (p[k] - o1[k]) * 0.8; } }
          if (c.nohit) continue;
          for (const cp of caps) {
            const ab = V.sub(cp.b, cp.a); const t = clamp(V.dot(V.sub(p, cp.a), ab) / (V.dot(ab, ab) || 1), 0, 1); const e = [p[0] - cp.a[0] - ab[0] * t, p[1] - cp.a[1] - ab[1] * t, p[2] - cp.a[2] - ab[2] * t];
            const l = V.len(e), r = cp.r + c.rad; if (l < r && l > 1e-6) { const f = (r - l) / l; p[0] += e[0] * f; p[1] += e[1] * f; p[2] += e[2] * f; const o1 = od[i]; o1[0] += (p[0] - o1[0]) * 0.12; o1[2] += (p[2] - o1[2]) * 0.12; }
          }
          const e = V.sub(p, hd); const l = V.len(e), r = this.headR + c.rad; if (l < r && l > 1e-6) { const f = (r - l) / l; p[0] += e[0] * f; p[1] += e[1] * f; p[2] += e[2] * f; }
        }
      }
    }
    this.first = false;
    // points -> bones, back in the fighter's own space
    const iq = Q.inv(yq); const L = (p) => Q.rot(iq, V.sub(p, o));
    for (const c of ch) {
      const pr = R[c.par]; let q = pr;
      for (let i = 0; i < c.n; i++) {
        const b = c.b[i]; P[b] = L(c.x[i]);
        if (i < c.n - 1) { const want = V.unit(Q.rot(iq, V.sub(c.x[i + 1], c.x[i]))); const now = Q.rot(q, c.dir[i]); q = Q.mul(Q.between(now, want), q); }
        R[b] = q;
      }
    }
  }
}
