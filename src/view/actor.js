// From the rules to a living body: picks the motion, blends it, plants the feet, bends where it was hit.
import { CH, NCH, clamp, lerp, V } from '../anim/rig.js';
import { sample, Blend, track, pose, K } from '../anim/keys.js';
import { ACT as A, HK, GET } from '../sim/sim.js';
import { part, at as partAt, spare } from './part.js';

const hkn = ['H1', 'H2', 'G1', 'G2', 'L1', 'L1', 'CR', 'H2', 'G2', 'H2', 'G2', 'H1', 'ST'];
const ease = (s) => s * s * (3 - 2 * s);
const vtr = new Map(); // how the thrown one moves: made for each pair
function victimTrack(F, m, G) { const k = F.id + m.id + G.id; if (!vtr.has(k)) { const src = m.thr ?? m.cine; vtr.set(k, track(src.vkeys.map((q) => K(...q)), G.st, G.st)); } return vtr.get(k); }
// the two bodies kept apart: worked out once for each pair and hold
const prt = new Map(); export function parted(F, m, G, va, vb) { const k = F.id + m.id + G.id; if (!prt.has(k)) prt.set(k, part(spare(va), cineTrack(F, m), spare(vb), victimTrack(F, m, G), (m.thr ?? m.cine).len)); return prt.get(k); }
const ctr = new Map(); function cineTrack(F, m) { const k = F.id + m.id; if (!ctr.has(k)) { const src = m.cine ?? m.thr; ctr.set(k, track(src.keys.map((q) => K(...q)), F.st, F.st)); } return ctr.get(k); }

class Foot { constructor() { this.x = 0; this.z = 0; this.yaw = 0; this.h = 0; this.pt = 0; this.s = -1; this.n = 8; this.fx = 0; this.fz = 0; this.fy = 0; this.ox = 0; this.oz = 0; this.air = false; this.lift = 0.06; } }

export class Actor {
  constructor(F, view, i) {
    this.F = F; this.v = view; this.i = i; this.pose = new Float64Array(NCH); this.tmp = new Float64Array(NCH); this.blend = new Blend(); this.key = ''; this.clock = Math.random() * 60; this.walk = 0; this.feet = [new Foot(), new Foot()]; this.first = true;
    this.sp = new Float64Array(6); this.sv = new Float64Array(6); this.guard = 0; this.side = 0; this.flip = 0; this.lx = 0; this.lz = 0; this.gaze = 0; this.dust = []; this.shake = 0; this.landY = 0; this.hitN = 0; this.pt = 0; this.pa = -1; this.flipE = 0; this.flipN = 11; this.cx = 1; this.cz = 0; this.px = 1; this.pz = 0; this.rek = this.swap = false; this.off = [0, 0]; this.wal = 0; this.mag = [0, 0, 0];
  }
  reset() { this.first = true; this.key = ''; this.blend = new Blend(); this.sp.fill(0); this.sv.fill(0); this.flip = 0; this.guard = 0; }

  // a blow: push the spring that carries chest and head
  kick(dir, lv, pow) { const k = 2.2 + pow * 1.7; this.sv[0] += dir * k * (lv === 1 ? 0.5 : 1); this.sv[1] += (lv === 1 ? 1 : -1) * k * 0.8; this.sv[2] += dir * k * 0.35; this.sv[3] += dir * k * (lv === 0 ? 1.3 : 0.4); this.sv[4] += (lv === 0 ? -1 : 0.6) * k; this.shake = Math.max(this.shake, pow); }

  // which motion, at what time, how quickly to blend into it, how the feet behave
  pick(f, o, frac, sim) {
    const { F } = this; const An = F.A; const t = f.t + frac; const c = this.clock;
    const R = (k, tr, tt, bl = 6, feet = 'lock', hard = 0) => ({ k, tr, t: tt, bl, feet, hard }); const N = this.hitN;
    switch (f.act) {
      case A.INTRO: return R('intro', An.intro, Math.max(0, t - (this.i ? (sim.env.introLen || 230) / 2 : 0)), 0);
      case A.WIN: return R('win', An.win, t, 14); case A.LOSE: return R('lose', An.lose, t, 14);
      case A.IDLE: if (f.net > 0) return R('net', An.net, c, 5, 'step'); return R('idle', An.idle, c * (f.fury ? 1.5 : 1), 10, 'step');
      case A.WALKF: return R('wf', f.net > 0 ? An.net : An.walkF, f.net > 0 ? c : this.walk, 9, 'walk'); case A.WALKB: return R('wb', An.walkB, this.walk, 9, 'walk');
      case A.CROUCH: return f.t < 8 ? R('ci', An.crouchIn, t, 3, 'step') : R('cr', An.crouch, c, 6, 'step'); case A.RISE: return R('ri', An.rise, t, 4, 'step');
      case A.DASH: return R('df', An.dashF, t * (18 / F.dash.len), 4, 'walk'); case A.BDASH: return R('db', An.dashB, t * (22 / F.bdash.len), 4, 'hop'); case A.RUN: return R('run', An.run, this.walk, 8, 'walk');
      case A.STEPU: return R('su', An.stepU, t * (22 / F.step.len), 4, 'side'); case A.STEPD: return R('sd', An.stepD, t * (22 / F.step.len), 4, 'side');
      case A.ATK: { const m = F.moves[f.mv]; return R('a' + f.mv + (f.t < 2 ? 'x' : ''), F.T[m.id], t, 4); }
      case A.THROW: { const m = F.moves[f.mv]; return R('T' + f.mv, cineTrack(F, m), t, 4); }
      case A.CINE: { const m = F.moves[f.mv]; return R('C' + f.mv, cineTrack(F, m), t, 0); }
      case A.THROWN: case A.VICTIM: { const G = sim.env.ch[1 - this.i]; const m = G.moves[f.mv]; return { ...R('V' + f.mv, victimTrack(G, m, F), t, 4), vic: 1, by: [G, m] }; }
      case A.BLOCK: return R('bl' + N, An.block, t < 7 ? t : Math.max(7, 16 - (f.stun - t)), 3, 'step', 1); case A.CBLOCK: return R('bc' + N, An.blockL, t < 7 ? t : Math.max(7, 16 - (f.stun - t)), 3, 'step', 1);
      case A.HURT: { let n = hkn[f.hk] ?? 'H1'; if (f.low && n === 'H1') n = 'H1c'; const tr = An[n + (f.hdir < 0 ? 'b' : 'a')]; const left = f.stun - t; let tt; if (n === 'CR') tt = t; else { const h = tr.hold; tt = t < h ? t : left < tr.out ? h + (100 - h) * ease(1 - left / tr.out) : h; } return R('h' + n + f.hdir + N, tr, tt, 5, 'step', 1); }
      case A.AIR: if (f.hk === HK.CR) return R('sp' + N, An.splat, 99, 4, 'free', 1); return { // from the wall he goes on sagging
        ...R('air' + f.hk + '.' + f.jug, null, t, 5, 'free', 1), air: 1 };
      case A.DOWN: return R('dn' + (f.gk ? 1 : 0), f.gk ? An.downF : An.down, Math.min(59, t), f.gk && f.hk === HK.CR ? 11 : 6, 'free');
      case A.GETUP: { const n = f.gk; const face = this.face ? 1 : 0; if (n === GET.KICKM || n === GET.KICKL) { const m = F.moves[F.ix[n === GET.KICKM ? 'KM' : 'KL']]; return R('gk' + n, F.T[m.id], t, 8, f.t < 9 ? 'free' : 'lock'); } return R('gu' + n, An['get' + n + face], t, 5, f.t < 12 ? 'free' : 'lock'); }
      case A.SPLAT: return R('sp' + N, An.splat, f.wall === 2 && f.t < 2 ? 1 : t, 4, 'free', 1);
      case A.BREAK: return R('br', An.breakA, t, 2, 'step');
      case A.CAUGHT: return R('ca', An.caught, Math.min(47, f.stun > 100 ? 4 + (t % 8) * 0.4 : t), 5, 'step', 1);
      default: return R('idle', An.idle, c, 8, 'step');
    }
  }

  update(f, o, sim, frac, dt) {
    const { F, v, tmp } = this; const S = sim.S; this.clock += dt; if (f.act === A.DOWN) this.face = f.gk; else if (f.act !== A.GETUP) this.face = 0;
    if (f.t < 2 && (this.pt >= 2 || this.pa !== f.act)) this.hitN = (this.hitN + 1) % 1000; this.pt = f.t; this.pa = f.act;
    // place: the root, a little smoothing against 60 steps on other screens
    let X = f.x, Z = f.z, Y = f.y; if (this.first) { this.lx = X; this.lz = Z; this.yy = Y; }
    const jump = Math.abs(X - this.lx) + Math.abs(Z - this.lz) > 0.6; const vx = jump ? 0 : (X - this.lx) / Math.max(dt, 0.2), vz = jump ? 0 : (Z - this.lz) / Math.max(dt, 0.2); if (dt > 0) { this.vx = lerp(this.vx || 0, vx, 0.5); this.vz = lerp(this.vz || 0, vz, 0.5); this.lx = X; this.lz = Z; }
    const over = this.side && f.side !== this.side && !this.first; this.side = f.side;
    const along = (this.vx || 0) * f.fx + (this.vz || 0) * f.fz; this.walk += (Math.abs(along) * dt * 60) / (F.style.stride ?? 1.25);
    const q = this.pick(f, o, frac, sim); const p = this.pose;
    if (q.air) this.airPose(p, f, q.t); else sample(q.tr, q.t, p);
    if (q.vic) { if (this.mate) { const d = partAt(parted(q.by[0], q.by[1], F, this.mate.v, v), q.t); X += o.fx * d[0] - o.fz * o.side * d[1]; Z += o.fz * d[0] + o.fx * o.side * d[1]; } } else { const x = p[CH.r], z = p[CH.r + 1]; p[CH.rf] -= x; p[CH.lf] -= x; p[CH.rf + 1] -= z; p[CH.lf + 1] -= z; }
    p[CH.r] = p[CH.r + 1] = 0;
    // changed places: the body is mirrored, so it starts turned the way it was and comes round by way of the camera
    if (over) { const L = this.blend.last, Pv = this.blend.prev; const old = L ? L[CH.turn] : p[CH.turn]; let e = (-180 - old - p[CH.turn]) % 360; if (e < -215) e += 360; if (e > 145) e -= 360; this.flipE = e; this.flip = 1; this.flipN = f.act === A.DOWN || f.act === A.GETUP ? 17 : 12; if (L) L[CH.turn] = p[CH.turn]; if (Pv) Pv[CH.turn] = p[CH.turn]; this.rek = this.swap = true; this.feet.reverse(); }
    // the rules may face the foe in one step: the body comes round over a few
    else if (!this.first) { const c = f.fx * this.px + f.fz * this.pz, s = (this.pz * f.fx - this.px * f.fz) * f.side; const d = -Math.atan2(s, c) * 57.29578; if (Math.abs(d) > 2.5) { this.flipE = this.flipE * ease(this.flip) + d; this.flip = 1; this.flipN = 8; } }
    this.px = f.fx; this.pz = f.fz;
    { const e = this.flip > 0 ? this.flipE * ease(this.flip) / 57.29578 : 0, c = Math.cos(e), s = Math.sin(e); this.cx = f.fx * c + f.fz * f.side * s; this.cz = f.fz * c - f.fx * f.side * s; if (f.act !== A.DOWN || Math.abs(this.flipE) < 60) this.flip = Math.max(0, this.flip - dt / this.flipN); } // who lies the other way round stays so, and turns when rising
    // guard comes up as soon as a blow is on its way
    const threat = o && o.act === A.ATK && Math.abs(o.x - f.x) < 2.4 && o.t < (sim.env.ch[1 - this.i].moves[o.mv].i0 ?? 0) + 4; const back = f.act === A.WALKB || (f.act === A.CROUCH && f.t > 6);
    const gw = threat && back ? 1 : 0; this.guard += (gw - this.guard) * Math.min(1, 0.4 * dt); if (this.guard > 0.01) { const g = f.act === A.CROUCH ? F.A.guardLP : F.A.guardP; for (let j = 0; j < NCH; j++) if (j < CH.rf || j >= CH.g) p[j] += (g[j] - p[j]) * this.guard; }
    if (q.k !== this.key) { if (!this.first && q.bl > 0) this.blend.start(p, q.bl, q.hard); else { this.blend.last = null; this.blend.t = this.blend.len; } this.key = q.k; this.rek = true; for (const c of [CH.rf, CH.lf]) if (q.feet !== 'free') for (let j = 0; j < 3; j++) { this.blend.off[c + j] = 0; this.blend.vel[c + j] = 0; } }
    this.blend.run(p, dt);
    // spring
    const { sp, sv } = this; const n = Math.max(1, Math.round(dt * 2)); const h = dt / n; for (let k = 0; k < n; k++) for (let j = 0; j < 6; j++) { sv[j] += (-sp[j] * 0.10 - sv[j] * 0.24) * h; sp[j] += sv[j] * h; }
    p[CH.c] += sp[0]; p[CH.c + 1] += sp[1]; p[CH.c + 2] += sp[2]; p[CH.h] += sp[3]; p[CH.h + 1] += sp[4];
    // eyes: on the other fighter, and a little to us
    const hl = p[CH.hl]; if (o && hl > 0) { const dy = (o.y + (o.act === A.DOWN ? -0.9 : 0)) * 0.7; const d = Math.max(0.8, Math.abs(o.x - f.x)); this.gaze = lerp(this.gaze, clamp(-Math.atan2(dy, d) * 57, -38, 26), 0.12 * dt); p[CH.h] += (F.style.look ?? -27) * hl; p[CH.h + 1] += this.gaze * hl; }
    // blinks
    const bl = (this.clock * 1 + this.i * 77) % 210; if (bl < 7) p[CH.eye] = Math.min(p[CH.eye], Math.abs(bl - 3.5) / 3.5);
    if (f.hid > 0) this.first = true;
    const yaw = Math.atan2(-this.cz, this.cx * f.side); const w0 = S.freeze > 0 && this.shake > 0 && (f.act === A.HURT || f.act === A.AIR || f.act === A.SPLAT || f.act === A.BLOCK || f.act === A.CBLOCK) ? Math.sin(S.freeze * 2.6) * 0.004 * this.shake : 0; if (S.freeze <= 0) this.shake = 0;
    X += this.off[0] + this.wal; Z += this.off[1]; this.stand(p, q, f, X, Z, dt);
    const g = this.mag; if (this.first || (g[1] === 0 && g[0] === 0 && g[2] === 0)) g.fill(0); else { const k = Math.pow(f.act === A.AIR ? 0.90 : 0.62, dt); for (let j = 0; j < 3; j++) g[j] = Math.abs(g[j]) < 0.002 ? 0 : g[j] * k; }
    v.place(X + w0 + g[0], Y >= 0 ? Math.max(0, Y + g[1]) : Y + g[1], Z + g[2], yaw, f.side); this.first = false; return p;
  }

  airPose(p, f, t) { // rises folded, hangs, drops shoulders first; turned over by the speed it has
    const An = this.F.A; const k = f.hk; const vy = f.vy; const a = clamp((vy + 0.02) / 0.13, 0, 1), b = clamp(-(vy - 0.01) / 0.12, 0, 1);
    const top = k === HK.KB ? An.airKB : k === HK.SP || k === HK.L2 ? An.airSP : An.airTop; const hit = clamp(1 - t / 9, 0, 1);
    for (let j = 0; j < NCH; j++) { let q = top[j]; q += (An.airUp[j] - q) * ease(a) * (k === HK.KB ? 0.4 : 1); q += (An.airDn[j] - q) * ease(b); p[j] = q; }
    if (hit > 0 && f.jug > 1) for (let j = 0; j < NCH; j++) p[j] += (An.airHit[j] - p[j]) * ease(hit) * 0.9;
    if (f.slam >= 2) p[CH.b + 1] += f.slam === 2 ? 26 : -8;
    if (k === HK.SP || k === HK.L2) { const s = clamp(t / 22, 0, 1); p[CH.b + 2] += f.hdir * 180 * ease(s); p[CH.b + 1] = lerp(p[CH.b + 1], -84, 0); }
    // nothing goes through the floor: lift what hangs low
    const low = clamp(1 - f.y / 0.35, 0, 1); p[CH.p + 1] -= low * 0.30 * ease(b); const fl = low * low * ease(b); if (p[CH.b + 1] < -86) p[CH.b + 1] = lerp(p[CH.b + 1], -86, fl); p[CH.c + 1] = lerp(p[CH.c + 1], Math.max(p[CH.c + 1], 4), fl); p[CH.p + 1] += 0.04 * fl;
  }

  near(a) { return ((a % 360) + 540) % 360 - 180; }

  // feet: planted ones stay where they are; others step, never slide
  stand(p, q, f, X, Z, dt) {
    const sd = f.side, cx = this.cx, cz = this.cz; const rate = Math.max(dt, 0); const ya = Math.atan2(-cz, cx * sd) * 57.29578; this.stepped = 0;
    const free = q.feet === 'free' || p[CH.air] > 0.5 || f.y > 0.03 || p[CH.y] > 0.03; const loco = q.feet === 'walk'; const vx = this.vx || 0, vz = this.vz || 0; const sp = Math.hypot(vx, vz);
    for (let i = 0; i < 2; i++) {
      const c = i ? CH.lf : CH.rf; const F = this.feet[i], G = this.feet[1 - i];
      const lx = p[c], lz = p[c + 1]; const tx = X + cx * lx - cz * sd * lz, tz = Z + cz * lx + cx * sd * lz; const ty = p[c + 2] + ya; const h = p[c + 3];
      const near = this.near; if (this.swap) { F.yaw = ty + near(180 - F.yaw - ty); F.fy = ty + near(180 - F.fy - ty); } if (this.first || q.feet === 'free' || (f.act === A.GETUP && this.flip > 0 && f.t < 30)) { F.x = tx; F.z = tz; F.yaw = ty; F.s = -1; F.air = true; F.ox = F.oz = F.oy = 0; continue; }
      if (free || (h > 0.012 && !loco)) { if (!F.air || this.rek) { F.ox = F.x - tx; F.oz = F.z - tz; F.oy = near(F.yaw - ty); F.air = true; F.s = -1; } const k = Math.pow(0.68, rate); F.ox *= k; F.oz *= k; F.oy = (F.oy || 0) * k; F.x = tx + F.ox; F.z = tz + F.oz; F.yaw = ty + F.oy; } else {
        if (F.air) { F.air = false; F.s = -1; if (Math.hypot(F.x - tx, F.z - tz) < 0.05) { F.x = tx; F.z = tz; F.yaw = ty; } this.stepped = 1; }
        const lead = F.s >= 0 ? 0.5 * F.n : 1.5 * F.n; const gx = loco || q.feet === 'side' || q.feet === 'hop' ? tx + clamp(vx * lead, -0.34, 0.34) : tx, gz = loco || q.feet === 'side' || q.feet === 'hop' ? tz + clamp(vz * lead, -0.34, 0.34) : tz;
        if (F.s < 0) {
          const d = Math.hypot(tx - F.x, tz - F.z), dy = Math.abs(ty - F.yaw); const thr = loco ? 0.07 + sp * 1.6 : q.feet === 'step' ? 0.085 : q.feet === 'lock' ? 0.035 : 0.09; const od = G.s >= 0;
          const worse = d >= Math.hypot(G.lastd || 0) - 0.01 || !loco; F.lastd = d;
          if ((d > thr || dy > 28) && (!od || d > 0.42 || (q.feet === 'lock' && d > 0.1)) && worse) { F.s = 0; F.ox = F.oz = F.oy = 0; F.n = loco ? clamp(12.5 - sp * 70, 5.5, 12) : q.feet === 'lock' ? 5 : clamp(6 + d * 8, 6, 10); F.fx = F.x; F.fz = F.z; F.fy = F.yaw; F.lift = loco ? 0.045 + sp * 1.1 : 0.03 + Math.min(0.06, d * 0.2); }
        }
        if (F.s >= 0) {
          const ox = F.x, oz = F.z, oy = F.yaw; F.s += rate / F.n; const s = Math.min(1, F.s); const w = ease(s); F.x = F.fx + (gx - F.fx) * w; F.z = F.fz + (gz - F.fz) * w; F.yaw = F.fy + (ty - F.fy) * w;
          // the aim may change in the middle of a step
          if (this.rek) { F.ox = ox - F.x; F.oz = oz - F.z; F.oy = near(oy - F.yaw); } { const k = Math.pow(0.70, rate); F.ox *= k; F.oz *= k; F.oy = (F.oy || 0) * k; F.x += F.ox; F.z += F.oz; F.yaw += F.oy; }
          const up = Math.sin(Math.PI * s); p[c + 3] = Math.max(h, F.lift * up); p[c + 4] += (28 * Math.sin(Math.PI * 2 * s) * (s < 0.5 ? 1 : 0.5)) * Math.min(1, F.lift * 14);
          if (loco) p[CH.p + 1] += 0.008 * up; if (s >= 1) { F.s = -1; this.stepped = 1; this.stepAt = [F.x, F.z, sp]; }
        }
      }
      const dx = F.x - X, dz = F.z - Z; const ax = dx * cx + dz * cz, az = (-dx * cz + dz * cx) * sd; p[c] = ax; p[c + 1] = az; p[c + 2] = F.yaw - ya;
    }
    this.rek = this.swap = false;
  }
}
