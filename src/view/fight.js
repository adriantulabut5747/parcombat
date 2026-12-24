// One fight on screen: the stage, two bodies, the eye, and everything that flies when they meet.
import { Foley } from './foley.js';
import * as THREE from 'three';
import { FighterView, loadFighter } from '../render/fighter.js';
import { CH, clamp, lerp } from '../anim/rig.js';
import { sample } from '../anim/keys.js';
import { ACT as A, PH, HK } from '../sim/sim.js';
import { Actor, parted } from './actor.js';
import { Camera } from './camera.js';
import { Stage } from './stage.js';
import { Particles, Trail, Rope, C } from './fx.js';
import { Props } from './props.js';
export const BASE = { url: '', v: '' };
const STEEL = [1, 0.80, 0.48], AIRC = [1, 0.94, 0.84];

const BODY = [['head', null, 0], ['chest', [0, 0, 0], 0.17], ['spine', [0, 0, 0], 0.16], ['hips', [0, 0, 0], 0.17], ['thighR', [0, -0.12, 0], 0.09], ['thighL', [0, -0.12, 0], 0.09], ['shinR', [0, -0.1, 0], 0.07], ['shinL', [0, -0.1, 0], 0.07]]; // for the place where a blow meets a falling body
const TRUNK = [...BODY.slice(0, 4), ['chest', [0, 0.17, 0], 0.13]];
const WALLED = [['head', 0], ['hips', 0.13], ['chest', 0.13], ['footR', 0.05], ['footL', 0.05], ['shinR', 0.05], ['shinL', 0.05], ['foreR', 0.04], ['foreL', 0.04], ['handR', 0.03], ['handL', 0.03]]; // what may not go into a wall, and how thick it is
const HELD = new Set([A.THROW, A.THROWN, A.CINE, A.VICTIM, A.CAUGHT, A.BREAK, A.DOWN]);
const SEG = [['hips', 'chest', 0.12], ['thighR', 'shinR', 0.09], ['thighL', 'shinL', 0.09], ['shinR', 'footR', 0.065], ['shinL', 'footL', 0.065]], O0 = [0, 0, 0];
const capsules = (v) => { const L = SEG.map(([a, b, r]) => [v.world(a, O0), v.world(b, O0), r * v.size]); const h = v.world('head', v.rig.headOff); L.push([h, h, v.rig.headR * 0.92 * v.size]); return L; };
// how near two bones come, the first one moved by (mx, mz)
const between = (a, b, c, d, mx, mz) => { const ex = d[0] - c[0], ey = d[1] - c[1], ez = d[2] - c[2], L = ex * ex + ey * ey + ez * ez || 1; let m = 9; const n = a === b ? 0 : 5; for (let i = 0; i <= n; i++) { const t = n ? i / n : 0, x = a[0] + (b[0] - a[0]) * t + mx - c[0], y = a[1] + (b[1] - a[1]) * t - c[1], z = a[2] + (b[2] - a[2]) * t + mz - c[2]; let u = (x * ex + y * ey + z * ez) / L; u = u < 0 ? 0 : u > 1 ? 1 : u; const q = (x - ex * u) ** 2 + (y - ey * u) ** 2 + (z - ez * u) ** 2; if (q < m) m = q; } return Math.sqrt(m); };
const TOP = { henry: 0.18, william: 0.15, emman: 0.06, shade: 0.05, mae: 0.04 }; // what stands above the round head: crown, spikes, ears, feathers
export class FightView {
  constructor(gfx, sound) { this.g = gfx; this.snd = sound ?? (() => {}); this.L = gfx.L; this.cam = new Camera(); this.fx = new Particles(this.L); this.trails = [new Trail(), new Trail()]; this.V = []; this.A = []; this.flash = [0, 0]; this.foley = new Foley(); this.dim = 0; this.bars = 0; this.zoom = 0; this.black = 0; this.q = gfx.q; this.ev = []; this.t = 0; this.shotSide = 1; this.kills = 0; }
  get soft() { return this.calm ? 0.18 : 1; }
  sound(n, o) { this.snd(n, o ?? {}); }

  async load(chars, alts, stageId, onprog) {
    this.dispose(); const p = [0, 0, 0, 0]; const up = (i) => (x) => { p[i] = x; onprog?.((p[0] + p[1] + p[2] * 1.4 + p[3] * 0.4) / 3.8); }; const tex = this.g.q.tex; loadFighter.base = BASE.url; loadFighter.v = BASE.v; Stage.v = BASE.v; Props.v = BASE.v;
    const st = new Stage(stageId, this.L, this.g); const [a, b] = await Promise.all([loadFighter(chars[0].art ?? chars[0].id, Math.min(2048, tex), up(0)), loadFighter(chars[1].art ?? chars[1].id, Math.min(2048, tex), up(1)), st.load(BASE.url, up(2), tex), this.fx.u.uAtlas.value ? 1 : this.fx.load(BASE.url).then(() => up(3)(1)), Props.load(BASE.url, tex, chars)]);
    this.chars = chars; this.stage = st; const S = this.g.scene; S.add(st.root); this.V = [a, b].map((d, i) => new FighterView(d, this.L, { size: chars[i].size ?? 1, alt: alts[i] ?? 0 })); this.A = this.V.map((v, i) => new Actor(chars[i], v, i)); this.lean = [[0, 0], [0, 0]]; this.A.forEach((a, i) => { a.mate = this.A[1 - i]; }); for (const i of [0, 1]) for (const m of chars[i].moves) if (m.thr || m.cine) parted(chars[i], m, chars[1 - i], this.V[i], this.V[1 - i]); for (const v of this.V) S.add(v.mesh); for (const t of this.trails) S.add(t.mesh); S.add(this.fx.mesh); this.ropes = this.V.map((v, i) => { const r = chars[i].rope ?? {}; const q = new Rope(this.L, r.n ?? 16, r.r ?? 0.013, r.kind ?? 0, r.col); S.add(q.mesh); return q; });
    this.props = new Props(this, S); const G = st.def.grade ?? {}; const F = this.g.post.final.uniforms; F.bloom.value = G.bloom ?? 0.85; F.sat_.value = G.sat ?? 1.06; F.con.value = G.con ?? 0.22; F.lift.value.set(...(G.lift ?? [0, 0, 0])); F.gain.value.set(...(G.gain ?? [1, 1, 1])); this.sat = F.sat_.value; for (const v of this.V) v.u.uWet.value = (st.def.wet ?? 0) * 0.45; this.ready = true; this.warm();
  }
  // a dress rehearsal behind the loading picture: everything this fight can ever show is built, sent to the card and drawn once, so nothing has to be fetched in the middle of a blow
  warm() {
    const { g } = this, s = g.scene, r = g.r; const was = []; this.props.stock(this.chars); this.fx.g.instanceCount = 1;
    s.traverse((o) => { was.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
    try { r.compile(s, g.cam); g.shadow.render(r, [...this.V.map((v) => ({ mesh: v.mesh, mat: v.dmat })), ...this.props.casters()], 0, 0.8, 0, 4); r.setRenderTarget(g.post.main); r.clear(true, true, false); r.render(s, g.cam); } catch (e) { console.warn('warm', e.message); }
    r.setRenderTarget(null); for (const [o, v, f] of was) { o.visible = v; o.frustumCulled = f; }
    for (const t of this.trails) t.mesh.visible = true;
  }
  dispose() { if (!this.stage) return; const S = this.g.scene; S.remove(this.stage.root, this.fx.mesh); for (const v of this.V) { S.remove(v.mesh); v.dispose(); } for (const t of this.trails) { S.remove(t.mesh); t.clear(); } for (const r of this.ropes) { S.remove(r.mesh); r.mesh.geometry.dispose(); } this.props.dispose(); this.stage.dispose(); this.stage = null; this.fx.p.length = 0; this.ready = false; }
  attach(sim) { this.sim = sim; this.low = 0; this.aside = 0; for (const a of this.A) a.reset(); this.cam.reset(); this.fx.p.length = 0; for (const t of this.trails) t.clear(); this.catch_ = null; this.dim = 0; this.bars = 0; this.shot = null; this.hits = 0; }

  // ends of the blade (or limb) in the world
  seg(i, at, p) {
    const v = this.V[i], rig = v.rig; const W = (q) => v.toWorld(q); if (at === 'tip') { const t = [p[CH.x], p[CH.x + 1] + p[CH.y], p[CH.x + 2]]; const h = rig.P[rig.ix[this.chars[i].rope?.from ?? 'handL']]; const from = W(h), to = W(t); if (this.sim.S.p[i].act === A.ATK) this.halt(1 - i, v.world('chest', [0, 0, 0]), to); return [from.map((q, k) => q + (to[k] - q) * 0.62), to]; }
    if (at.startsWith('wpn')) { const k = at[3]; const w = v.data.head.meta.wpn?.[at.length > 4 ? at.slice(3) : k]; if (!w) return null; const T = rig.arm[k].T, X = rig.arm[k].X; const o = (y) => W(rig.point('wpn' + k, [T[0] * y + X[0] * w.x, T[1] * y + X[1] * w.x, T[2] * y + X[2] * w.x])); return [o(w.y0 + (w.y1 - w.y0) * (w.tr ?? 0.25)), o(w.y1)]; }
    const k = at[at.length - 1]; if (at.startsWith('foot') || at.startsWith('shin')) { const f = rig.point('foot' + k, [0.12, -0.04, 0]); return [W(rig.point('shin' + k, [0, -0.12, 0])), W(f)]; } if (at.startsWith('hand') || at.startsWith('fore')) { return [W(rig.point('fore' + k, [0, 0, 0])), W(rig.point('wpn' + k, [0.06, 0, 0]))]; } return [W(rig.point('chest')), W(rig.point('head', [0.1, 0.25, 0]))];
  }

  // Two big heads cannot be in one place. The upper bodies make room, the one who is hit more; feet stay where they are.
  room(dt, S) {
    const { V } = this; const [a, b] = V; const c = [0, 1].map((i) => { const g = V[i].rig, w = V[i].world('head', g.headOff), l = this.lean[i]; return [w[0] - l[0], w[1], w[2] - l[1]]; }); const held = S.p.some((f) => f.act === A.THROW || f.act === A.THROWN || f.act === A.CINE || f.act === A.VICTIM || f.act === A.CAUGHT || f.act === A.BREAK || f.hid > 0) || !a.mesh.visible || !b.mesh.visible;
    const dx = c[1][0] - c[0][0], dy = c[1][1] - c[0][1], dz = c[1][2] - c[0][2]; const R = a.rig.headR * a.size + b.rig.headR * b.size + 0.015; let need = 0, nx = 1, nz = 0;
    if (!held && Math.abs(dy) < R) { const ux = dx + (b.x - a.x) * 0.35, uz = dz + (b.z - a.z) * 0.35, l = Math.hypot(ux, uz) || 1e-3; nx = ux / l; nz = uz / l; const want = Math.sqrt(R * R - dy * dy); need = clamp(want - (dx * nx + dz * nz), 0, 0.46); if (Math.hypot(dx, dz) >= want) need = 0; }
    const soft = (f) => (f.act === A.HURT || f.act === A.AIR || f.act === A.BLOCK || f.act === A.CBLOCK || f.act === A.SPLAT ? 1.7 : f.act === A.DOWN ? 0.4 : 1); const s0 = soft(S.p[0]), s1 = soft(S.p[1]);
    for (let i = 0; i < 2; i++) {
      const f = S.p[i], v = V[i], l = this.lean[i]; const k = need * (i ? s1 : -s0) / (s0 + s1); const tx = nx * k, tz = nz * k; const e = 1 - Math.pow(need > 0.001 ? 0.42 : 0.84, dt); l[0] += (tx - l[0]) * e; l[1] += (tz - l[1]) * e;
      const g = v.rig.give; g[2] += ((f.y > 0.05 || f.act === A.DOWN || f.act === A.GETUP ? 1 : 0.3) - g[2]) * Math.min(1, 0.25 * dt);
    }
  }

  // A falling body that is struck is caught by the blow: it goes to the blade or fist in the stop of the hit and is let go again.
  // Who lies on the floor does not lie inside the other's legs: the body slides out by the shortest way, and comes back while it gets up.
  floor(i, dt, S) {
    const f = S.p[i], e = S.p[1 - i], a = this.A[i], v = this.V[i], o = this.V[1 - i], w = (this.out ??= [[0, 0, 0], [0, 0, 0]])[i], off = a.off; const lies = f.act === A.DOWN || (f.act === A.HURT && f.hk === HK.CR && f.t > 16) || (f.act === A.AIR && f.vy < 0 && f.y < 0.3);
    if (!lies || HELD.has(e.act) && e.act !== A.DOWN || e.hid > 0 || !o.mesh.visible || e.y > 0.4) { w[0] = w[1] = 0; w[2] = 0; if (HELD.has(f.act) && f.act !== A.DOWN) off[0] = off[1] = 0; else if (f.act === A.ATK && !HELD.has(e.act) && !(e.hid > 0) && !(f.hid > 0) && Math.abs(f.x - e.x) < 1 && this.sunk(i, off, dt)) return; else { const k = Math.pow(f.act === A.IDLE || f.act === A.GETUP ? 0.90 : 0.86, dt); for (const j of [0, 1]) off[j] = Math.abs(off[j]) < 0.003 ? 0 : off[j] * k; } return; }
    if (Math.abs(f.x - e.x) < 2.2 && (w[2] -= dt) <= 0) { w[2] = 3; const B = capsules(v), L = capsules(o), H = this.sim.half; let best = 1e9, bx = w[0], bz = w[1];
      const cost = (x, z) => { let s = 0; const dx = x - off[0], dz = z - off[1]; for (const p of B) for (const q of L) { const d = p[2] + q[2] + 0.01 - between(p[0], p[1], q[0], q[1], dx, dz); if (d > 0) s += d * d * 30 + d; } return s * 3 + Math.hypot(x, z) * 0.22 + Math.hypot(x - w[0], z - w[1]) * 0.10; };
      for (const m of [0, 0.12, 0.24, 0.36, 0.48]) for (let k = 0; k < (m ? 12 : 1); k++) { const x = m * Math.cos(k * 0.5236), z = m * Math.sin(k * 0.5236) * 0.85; if (Math.abs(f.x + x) > H + 0.02 && x * f.x > 0) continue; const c = cost(x, z); if (c < best) { best = c; bx = x; bz = z; } } if (best < cost(w[0], w[1]) - 1e-6) { w[0] = bx; w[1] = bz; } }
    const x = w[0] - off[0], z = w[1] - off[1], l = Math.hypot(x, z), k = Math.min(1, 0.05 * dt / Math.max(l, 1e-4), 0.22 * dt); off[0] += x * k; off[1] += z * k;
  }

  // The wall is a wall: who is thrown at it, lies or gets up beside it stays in front of it with head, hands and feet, and what he carries leans along it.
  wall(i, p, g, dt) {
    const S = this.sim.S, f = S.p[i], a = this.A[i], v = this.V[i], r = v.rig, d = this.stage.def, s = Math.sign(v.x) || 1, W = this.sim.half + 0.47; const held = f.act === A.THROWN || f.act === A.VICTIM, holds = f.act === A.THROW || f.act === A.CINE, need = (this.need ??= [0, 0]); // the two go together: who is held moves both
    v.cloth.wall = d.low && S.part !== 1 || S.ph === PH.BREAK ? 1e3 : (W + 0.03) / v.size;
    const free = S.ph === PH.BREAK || f.y < -0.05 || (HELD.has(f.act) && f.act !== A.DOWN && !held && !holds);
    const h = f.act === A.ATK ? this.chars[i].moves[f.mv]?.hits : null, lean = !free && (f.act !== A.ATK || (h?.length && (f.t < h[0].i - 12 || f.t > h[h.length - 1].i + h[h.length - 1].a + 5))) ? 1 : 0; this.lw ??= [0, 0]; this.lw[i] += (lean - this.lw[i]) * Math.min(1, 0.22 * dt); if (Math.abs(v.x) < W - 3.2) { r.wall = null; need[i] = 0; if (!held && !holds) a.wal = 0; else if (held) this.A[1 - i].wal = a.wal; return; }
    const c = Math.cos(v.yaw), q = Math.sin(v.yaw), k = s * v.side; r.wall = this.lw[i] > 0.02 && !(d.low && S.part !== 1 && v.y > d.low) ? { n: [k * c, 0, k * q], d: (W - s * v.x) / v.size, w: this.lw[i] } : null; if (free) { a.wal = Math.abs(a.wal) < 0.004 ? 0 : a.wal * Math.pow(0.8, dt); return; }
    const loose = f.act === A.AIR || f.act === A.DOWN || f.act === A.GETUP || f.act === A.SPLAT || held || holds, top = d.low && S.part !== 1 && !loose ? d.low : 9; let deep = -9; for (const [j, rr] of WALLED) { const w = v.world(j, j === 'head' ? r.headOff : O0), R = (j === 'head' ? r.headR - 0.03 : rr) * v.size; if (w[1] - R * 0.5 < top) deep = Math.max(deep, s * w[0] + R - W); }
    const now = -a.wal * s; need[i] = Math.max(0, now + deep); if (holds) return; const to = held ? Math.max(need[0], need[1]) : need[i], m = to > now ? Math.min(to - now, (f.act === A.AIR || f.act === A.SPLAT ? 0.3 : (f.act === A.DOWN && f.t < 8) || held ? 0.15 : 0.07) * dt) : Math.max(to - now, -0.03 * dt); if (Math.abs(m) >= 1e-4) a.wal = -(now + m) * s; if (held) this.A[1 - i].wal = a.wal; if (Math.abs(m) < 1e-4) return;
    if (m > 0.015) { v.place(v.x - m * s, v.y, v.z, v.yaw, v.side); if (r.wall) r.wall.d += m / v.size; v.update(p, 0, g); }
  }

  // Who runs into a blow does not end up inside the other: trunk and head are held back by as much as they would sink in.
  sunk(i, off, dt) {
    const S = this.sim.S, f = S.p[i], e = S.p[1 - i], B = capsules(this.V[i]), L = capsules(this.V[1 - i]), n = Math.hypot(f.fx, f.fz) || 1, ux = -f.fx / n, uz = -f.fz / n, now = off[0] * ux + off[1] * uz; let k = 0;
    const deep = (m) => { const x = ux * m - off[0], z = uz * m - off[1]; for (const [p, q, free] of [[0, 0, 0.09], [0, 5, 0.09], [5, 0, 0.09], [5, 5, 0.10]]) if (B[p][2] + L[q][2] - between(B[p][0], B[p][1], L[q][0], L[q][1], x, z) > free) return true; return false; };
    while (k < 0.44 && deep(k)) k += 0.04; if (k === 0 && now < 0.01) return false; const h = now + (k - now) * (1 - Math.pow(k > now ? 0.45 : 0.94, dt)); off[0] = ux * h; off[1] = uz * h; return true;
  }

  caught(c) {
    const v = this.V[c.d], a = this.A[c.d]; if (this.sim.S.p[c.d].act !== A.AIR) { this.catch_ = null; return; } const s = this.seg(c.w, c.at, this.A[c.w].pose); let P = [c.x, c.y, c.z]; if (s && c.at !== 'chest') { let u = 0, bd = 9; for (let i = 0; i <= 8; i++) { const q = s[0].map((x, k) => x + (s[1][k] - x) * i / 8), d = Math.hypot(q[0] - c.x, q[1] - c.y, q[2] - c.z); if (d < bd) { bd = d; u = i / 8; } } if (bd < 0.8) P = s[0].map((x, k) => x + (s[1][k] - x) * u); }
    let b = 9, g = null; for (const [j, o, r] of BODY) { const q = v.world(j, j === 'head' ? v.rig.headOff : o), R = (j === 'head' ? v.rig.headR : r) * v.size, d = [P[0] - q[0], P[1] - q[1], P[2] - q[2]], l = Math.hypot(d[0], d[1], d[2]) || 1e-3; if (l - R < b) { b = l - R; g = d.map((x) => x / l); } }
    if (b > 0.02) { const k = Math.min(b, 0.6) * (c.n > 2 ? 0.7 : 1), m = g.map((x) => x * k); if (v.y >= 0) m[1] = Math.max(m[1], -v.y); for (let i = 0; i < 3; i++) a.mag[i] += m[i]; v.place(v.x + m[0], v.y + m[1], v.z + m[2], v.yaw, v.side); } if (--c.n <= 0) this.catch_ = null;
  }

  // A blow ends where it lands. A blade or shaft that would come out behind the other is drawn back along itself, so its end stays just under the surface; one that is only held stays outside.
  stop(i, p, g, dt, again = 0) {
    const S = this.sim.S, f = S.p[i], e = S.p[1 - i], v = this.V[i], o = this.V[1 - i], r = v.rig, W = v.data.head.meta.wpn, w0 = r.pull.R, w1 = r.pull.L, want = { R: 0, L: 0 }; let now_ = false; if (!W || (!W.R && !W.L)) return;
    if (!HELD.has(f.act) && !HELD.has(e.act) && !(f.hid > 0) && !(e.hid > 0) && v.mesh.visible && o.mesh.visible && Math.abs(f.x - e.x) < 2.6) {
      const hits = f.act === A.ATK ? this.chars[i].moves[f.mv]?.hits : null; const at = new Set(['wpnR', 'wpnL']); const own = new Set(); if (hits) for (const h of hits) for (const q of h.at) if (q.startsWith('wpn') && !q.endsWith('o')) { at.add(q); own.add(q); } let B = null; now_ = !!hits?.some((h) => f.t >= h.i - 2 && f.t <= h.i + h.a + 1);
      for (const q of at) {
        const k = q[3], w = W[q.length > 4 ? q.slice(3) : k]; if (!w || p[k === 'R' ? CH.vr : CH.vl] < 0.5) continue; const T = r.arm[k].T, G = v.toWorld(r.point('wpn' + k, [0, 0, 0])), E = v.toWorld(r.point('wpn' + k, [T[0] * w.y1, T[1] * w.y1, T[2] * w.y1])); const ux = E[0] - G[0], uy = E[1] - G[1], uz = E[2] - G[2], L = Math.hypot(ux, uy, uz) || 1e-3, sg = Math.sign(w.y1), now = r.pull[k] * sg * v.size, hot = own.has(q);
        B ??= BODY.slice(0, 4).map(([j, of, rr]) => [...o.world(j, j === 'head' ? o.rig.headOff : of), (j === 'head' ? o.rig.headR : rr) * o.size, j === 'head' ? 0.08 : 0.11]);
        for (const [x, y, z, R, sink] of B) {
          const a = x - G[0], b = y - G[1], c = z - G[2], d = (a * ux + b * uy + c * uz) / L, l2 = a * a + b * b + c * c, pp = l2 - d * d, R2 = R * R * 0.9; if (d <= 0 || pp >= R2) continue; const en = d - Math.sqrt(R2 - pp); if (en > L) continue;
          const s = clamp((d / Math.sqrt(l2) - 0.4) / 0.35, 0, 1), m = clamp((now + L - en - (hot ? sink : 0.02)) * s * s * (3 - 2 * s), 0, hot ? 0.7 : 0.6) / v.size; if (m > Math.abs(want[k])) want[k] = m * sg;
        }
      }
    }
    let big = 0; for (const k of ['R', 'L']) { const a = r.pull[k], b = want[k], w = k === 'R' ? w0 : w1; r.pull[k] = Math.abs(b) > Math.abs(a) ? (now_ ? w + clamp(b - w, -0.2 * dt, 0.2 * dt) : again ? a : a + (b - a) * (1 - Math.pow(0.62, dt))) : again ? a : a + (b - a) * (1 - Math.pow(0.84, dt)); if (Math.abs(r.pull[k]) < 0.002) r.pull[k] = 0; big = Math.max(big, Math.abs(r.pull[k] - w)); } if (big > 0.012) { this.bow(i); v.update(p, 0, g); if (big > 0.06 && !again) this.stop(i, p, g, dt, 1); }
  }

  // chain, line or rope; its end stops in the one it hits
  line(i, f, p, dt, live) {
    const v = this.V[i]; const R = this.ropes[i]; const show = p[CH.x + 3]; const rp = this.chars[i].rope; if (show > 0.02 && v.mesh.visible) { const t = v.toWorld([p[CH.x], p[CH.x + 1] + p[CH.y], p[CH.x + 2]]); const h = v.world(rp?.from ?? 'handL', rp?.off ?? [0, 0, 0]); const c0 = f.act === A.ATK && v.world('chest', [0, 0, 0]), wall = c0 && this.halt(1 - i, c0, t); if (c0 && /^(wpn|rod)/.test(rp?.from)) this.halt(1 - i, c0, h); if (!R.mesh.visible) R.first = true; const tip = h.map((q, k) => q + (t[k] - q) * Math.min(1, show)); R.set(h, tip, rp?.slack ?? 1.04, dt * (live || 0.1), wall); R.mesh.visible = true; } else { R.mesh.visible = false; }
  }
  halt(k, h, t) {
    const o = this.V[k]; if (!o.mesh.visible || this.sim.S.p[k].hid > 0) return null; let ux = t[0] - h[0], uy = t[1] - h[1], uz = t[2] - h[2]; const L = Math.hypot(ux, uy, uz); if (L < 0.2) return null; ux /= L; uy /= L; uz /= L; let best = L;
    for (const [j, of, rr] of TRUNK) { const c = o.world(j, j === 'head' ? o.rig.headOff : of), R = (j === 'head' ? o.rig.headR : rr + 0.05) * o.size, a = c[0] - h[0], b = c[1] - h[1], e = c[2] - h[2], d = a * ux + b * uy + e * uz, q = a * a + b * b + e * e - d * d; if (d > 0 && q < R * R * 0.95) best = Math.min(best, Math.max(0.2, d - Math.sqrt(R * R - q) + (j === 'head' ? 0.03 : 0.08))); }
    { const p = o.world('hips', [0, 0, 0]), q = o.world('head', o.rig.headOff), w = Math.hypot(ux, uz); if (w > 0.3 && q[1] - p[1] > 0.35) for (let s = 0; s <= 4; s++) { const f = s / 4, x = p[0] + (q[0] - p[0]) * f - h[0], z = p[2] + (q[2] - p[2]) * f - h[2], y = p[1] + (q[1] - p[1]) * f; const d = (x * ux + z * uz) / w, lat = Math.abs(x * uz - z * ux) / w; if (d <= 0 || lat > 0.17 * o.size) continue; const at = d / w, yy = h[1] + uy * at; if (at < L && Math.abs(yy - y) < (q[1] - p[1]) / 8 + 0.03) best = Math.min(best, Math.max(0.2, at - 0.10 / w)); } } // and the whole upright column between them
    const f = this.sim.S.p[1 - k], m = (this.struck ??= [])[k]; if (best < L) this.struck[k] = { mv: f.mv, t: f.t, d: best }; else if (m && m.mv === f.mv && f.t >= m.t && f.t < m.t + 40) best = Math.min(best, m.d); // once it has struck it drops, it does not sweep on
    if (best < L) { t[0] = h[0] + ux * best; t[1] = h[1] + uy * best; t[2] = h[2] + uz * best; } return best < L ? [ux, uy, uz] : null;
  }

  // the other's head and trunk, for a rod or a tassel that meets them; in the cloth's own measure
  near(i) { const a = this.V[i], o = this.V[1 - i], S = this.sim.S; if (!a || !o || !o.mesh.visible || S.p[1 - i].hid > 0 || Math.abs(S.p[0].x - S.p[1].x) > 2.8) return null; const s = a.size; return TRUNK.map(([j, of, rr]) => { const q = o.world(j, j === 'head' ? o.rig.headOff : of); return [q[0] * S.p[i].side / s, q[1] / s, q[2] / s, (j === 'head' ? o.rig.headR + 0.01 : rr) * o.size / s]; }); }

  // blade or limb in flight
  streak(i, f, p, dt, live) {
    const T = this.trails[i]; let on = 0, sg = null; if (f.act === A.ATK || f.act === A.GETUP) { const m = f.act === A.ATK ? this.chars[i].moves[f.mv] : (f.gk === 3 || f.gk === 4) ? this.chars[i].get[f.gk] : null; if (m?.hits) for (const h of m.hits) { const lead = h.wpn || h.at[0] === 'tip' ? 6 : 4; if (f.t >= h.i - lead && f.t <= h.i + h.a + 2) { on = (h.wpn ? 1 : h.at[0] === 'tip' ? 0.8 : 0.42) * Math.min(1, (f.t - h.i + lead + 1) / lead); sg = this.seg(i, h.at[0], p); } } } else if (f.act === A.CINE) { sg = this.seg(i, this.chars[i].moves[f.mv].hits[0].at[0], p); on = 0.7; }
      if (sg && this.V[i].mesh.visible) { const c = this.chars[i].glow ?? [0.7, 0.85, 1]; T.u.col.value.setRGB(c[0], c[1], c[2]); T.push(sg[0], sg[1], on, live ? dt * live : 0.0); } else if (T.h.length) T.push(null, null, 0, dt);
  }

  bow(i) { const v = this.V[i], l = this.lean[i], g = v.rig.give, q = Math.cos(v.yaw), r = Math.sin(v.yaw); g[0] = (v.side * q * l[0] - r * l[1]) / v.size; g[1] = (v.side * r * l[0] + q * l[1]) / v.size; }

  update(dt, frac = 0) { // dt in steps of 1/60
    const { sim, V, stage, fx } = this; const S = sim.S; this.t += dt; const slow = S.slowN > 1 ? 1 / S.slowN : 1; const live = S.freeze > 0 ? 0.0 : slow; const bd = dt * (S.freeze > 0 ? 0.12 : slow);
    this.fx.scale = this.g.q.parts; const evs = sim.ev.splice(0); for (const e of evs) this.event(e);
    const order = S.p[0].act === A.THROW || S.p[0].act === A.CINE ? [1, 0] : [0, 1]; const poses = [];
    for (const i of order) {
      const f = S.p[i], o = S.p[1 - i]; const a = this.A[i], v = V[i]; const was = v.side, wx = v.x, hw = v.rig.P[v.rig.ix.head] ? v.world('head', [0, 0, 0]) : null; const p = a.update(f, o, sim, live ? frac * live : 0, live ? dt * live : 0); poses[i] = p; this.foley.gear(i, this.chars[i].id, p, f.x, this.say_ ??= (n, o) => this.sound(n, o), S.ph === PH.INTRO && S.pt < (i ? sim_len(sim) / 2 : 0) + 3); if (S.ph === PH.INTRO) this.foley.intro(i, this.chars[i].id, S.pt - (i ? sim_len(sim) / 2 : 0), f.x, this.say_);
      const hr = f.act === A.CINE ? this.chars[i].moves[f.mv].cine.hide : null; const vis = !(f.hid > 0 && f.act === A.ATK) && !(hr && hr.some((h) => f.t >= h[0] && f.t < h[1])) && !(S.ph === PH.INTRO && i !== (S.pt < sim_len(sim) / 2 ? 0 : 1)); v.mesh.visible = vis; /* each entrance is one fighter's: no loose blade of the other in the picture */ const g = {}; if (f.act === A.THROW || f.act === A.CINE) { const m = this.chars[i].moves[f.mv]; const h = m.hold ?? {}; const T = V[1 - i]; g.grabL = v.toLocal(T.world(...(h.L ?? ['chest', [0.12, 0.06, 0.06]]))); g.grabR = v.toLocal(T.world(...(h.R ?? ['armL', [0, -0.08, 0]]))); }
      v.wind[0] = 0.5 * stage.shared.uWind.value * v.side; this.bow(i); v.cloth.foe = this.near(i); v.update(p, bd, g); this.wall(i, p, g, bd);
      if (hw && v.side !== was && Math.abs(v.x - wx) < 0.4) { const n = v.world('head', [0, 0, 0]), dx = hw[0] - n[0], dz = hw[2] - n[2], d = Math.hypot(dx, dz); if (d > 0.03 && d < 0.8) { const l = this.lean[i], k = Math.min(1, 0.45 / d); l[0] += dx * k; l[1] += dz * k; this.bow(i); v.update(p, 0, g); } } // mirrored: the head starts where it was
      if (this.chars[i].live) this.chars[i].live(this, i, f, p, bd);
      this.flash[i] = Math.max(0, this.flash[i] - (S.freeze > 0 ? 0.06 : 0.09) * dt); const u = v.u; u.uHit.value = this.flash[i]; u.uFury.value = lerp(u.uFury.value, f.fury && f.hp > 0 && S.ph === PH.FIGHT ? 1 : 0, 0.05 * dt); u.uInk.value = lerp(u.uInk.value, f.ink > 0 ? 1 : 0, 0.06 * dt);
      if (f.fury && f.hp > 0 && S.ph === PH.FIGHT && Math.random() < 0.35 * dt) fx.add({ c: C.SPARK, x: f.x + (Math.random() - 0.5) * 0.6, y: f.y + 0.2 + Math.random() * 1.2, z: f.z + (Math.random() - 0.3) * 0.4, vy: 0.012 + Math.random() * 0.012, d: 0.01, s: 0.014, st: 0.9, col: this.chars[i].glow ?? [1, 0.62, 0.2], glow: 1, l: 36 });
      // steps
      if (a.stepped && f.y < 0.02 && vis && S.ph !== PH.MATCH) { const q = a.stepAt ?? [f.x, f.z, 0]; this.step(q[0], q[1], q[2] > 0.045 ? 1 : 0.5, i); }
      if (i === order[1]) { this.room(dt, S); for (const j of [0, 1]) this.floor(j, bd, S); for (const j of [0, 1]) { this.stop(j, poses[j], {}, S.freeze > 0 ? dt : bd); this.streak(j, S.p[j], poses[j], dt, live); this.line(j, S.p[j], poses[j], dt, live); } if (this.catch_) this.caught(this.catch_); }
      for (let k = 0; k < 2; k++) { const ft = v.world(k ? 'footL' : 'footR', [0.04, -0.06, 0]); const q = stage.shared.uFoot.value[i * 2 + k]; q.set(ft[0], ft[2], 0.13 + clamp(ft[1], 0, 1) * 0.3, vis ? clamp(1 - ft[1] * 1.6, 0, 1) * 0.9 : 0); }
    }
    this.props.update(dt * (S.freeze > 0 ? 0.1 : slow), S); fx.step(dt * (S.freeze > 0 ? 0.35 : slow), 0.01 * stage.shared.uWind.value); stage.update(dt, sim, this); this.camera(dt, S);
  }
  step(x, z, k, i) { const st = this.stage.def; this.sound('step', { x, v: k * 0.5 * (this.chars[i].style.weight ?? 1), k: st.step }); if (st.rain || st.step === 'mud' || st.step === 'wet') this.fx.splash(x, z + 0.05, 0.25 * k); else if (k > 0.8) this.fx.dust(x, z, 0, 0.4, st.dust); }

  camera(dt, S) {
    const [a, b] = S.p; let shot = null; const F = this.g.post.final.uniforms; let bars = 0, dim = 0, tight = S.ph === PH.READY ? 1.08 : 1; const asp = this.g.aspect || 2;
    const face = (i, id, d, h, ty, yaw, fov = 26) => { const f = S.p[i]; const sd = f.side; return { id, eye: [f.x + sd * Math.cos(yaw) * d, h, f.z + Math.sin(yaw) * d], at: [f.x + sd * 0.05, ty, f.z], fov }; };
    if (this.force) { shot = this.force; bars = this.force.bars ?? 0.1; this.bars = Math.max(this.bars, bars * 0.99); }
    else if (S.ph === PH.INTRO) { const n = sim_len(this.sim) / 2; const i = S.pt < n ? 0 : 1; const t = (S.pt - i * n) / n; const e = 1 - (1 - t) * (1 - t); bars = 0.09; const h = this.chars[i].hgt ?? 1; shot = t < 0.42 ? { ...face(i, 'i' + i, 3.5 - e * 0.45, 0.42 + e * 0.35, 0.80 * h + e * 0.06, 0.95 - e * 0.25, 30) } : { ...face(i, 'j' + i, 3.35 - e * 0.45, 1.0 * h + 0.1, 1.06 * h, 0.55 + e * 0.35, 27) }; shot = this.head(i, shot); }
    else if (S.p.some((f) => f.act === A.CINE)) { const i = a.act === A.CINE ? 0 : 1; const f = S.p[i]; const m = this.chars[i].moves[f.mv]; bars = 0.10; dim = 0.62; if (m.cine.cam) { shot = { id: 'c' + i, ...this.cam.keyed(m.cine.cam, f.t, [f.e0, f.e1], f.side) }; if (!shot.free) shot = this.room4(1 - i, this.head(i, shot)); } }
    else if (S.ph === PH.BREAK && this.gate) { const g = this.gate; const f = S.p[g.who]; const k = clamp(S.pt / 40, 0, 1); bars = 0.08; if (f.y < -0.92 && !g.wet) { g.wet = 1; this.fx.plunge(f.x + g.dir * 0.22, -1.08, f.z + 0.1); this.sound('splash', { x: f.x, v: 1 }); } shot = { id: 'gate', eye: [g.x + g.dir * (1.5 + k * 0.5), 1.05 + k * 0.10, 4.4 - k * 0.2], at: [f.x * 0.75 + g.x * 0.25, 0.70 + Math.min(0, f.y) * 0.85, 0], fov: 34 }; }
    else if (S.p.some((f) => f.act === A.THROW)) { tight = 0.87 + Math.min(0.14, Math.max(a.y, b.y) * 0.5); }
    else if (S.ph === PH.KO || S.ph === PH.OVER || S.ph === PH.MATCH) { const w = S.p.findIndex((f) => f.act === A.WIN); if (w >= 0) { const f = S.p[w]; const t = clamp(f.t / 170, 0, 1); const e = 1 - (1 - t) ** 3; const h = this.chars[w].hgt ?? 1; shot = this.head(w, face(w, 'w', 3.5 - e * 0.95, 0.72 + e * 0.35, 0.86 * h + e * 0.14, 1.25 - e * 0.30, 28)); bars = S.p[w].wins >= this.sim.env.rounds ? 0.07 : 0.0; } else if (S.slowN > 1 || S.pt < 26) tight = 0.72; else tight = 0.9; }
    else if (a.act === A.IDLE && a.fin && a.t < 5) tight = 1;
    this.bars += (bars - this.bars) * Math.min(1, 0.12 * dt); this.dim += (dim - this.dim) * Math.min(1, 0.10 * dt); this.stage.shared.uDim.value = 1 - this.dim; F.bars.value = this.bars > 0.002 ? this.bars : 0; F.hit.value = Math.max(0, F.hit.value - 0.10 * dt); F.flash.value = Math.max(0, F.flash.value - 0.05 * dt); F.dark.value = this.black; F.time.value = this.t / 60;
    this.tight = lerp(this.tight ?? 1, tight * (1 + Math.max(0, Math.max(...this.chars.map((c) => c.hgt ?? 1)) - 1.0) * 0.85) * (this.low ? 1.1 : 1) * (this.thumbs ? 1.06 : 1), Math.min(1, 0.10 * dt)); const lim = this.sim.half; if (shot) shot = this.within(shot); this.close = !!shot; this.cam.update(dt, a, b, { feet: shot ? 0 : this.feetOut(S), lead: S.p.map((f) => f.act === A.AIR && Math.abs(f.vx) > 0.03 ? clamp(f.x + clamp(f.vx * 13, -1.3, 1.3), -lim, lim) - f.x : 0), aspect: asp, shot, tight: this.tight, half: this.sim.half, lift: S.ph === PH.READY || (S.ph === PH.FIGHT && S.pt < 34) ? 0.27 : (this.low ? 0.20 : 0) + Math.max(0, Math.max(...this.chars.map((c) => c.hgt ?? 1)) - 1.0) * 0.55 }); this.off = lerp(this.off ?? 0, this.aside ? -0.11 : this.thumbs && !shot ? 0.035 : 0, Math.min(1, 0.08 * dt)); this.cam.shift = Math.abs(this.off) > 0.001 ? this.off : 0; this.cam.apply(this.g.cam, asp); this.L.uEye.value.copy(this.g.cam.position);
  }
  feetOut(S) { // how far the lowest standing foot is under the edge of the last picture, in metres; less than nothing when there is room
    let m = 1; for (const i of [0, 1]) { const f = S.p[i], v = this.V[i]; if (f.hid > 0 || f.y > 0.1 || f.act === A.DOWN || !v.mesh.visible) continue; for (const j of ['footR', 'footL']) { const q = v.world(j, O0); if (q[1] > 0.3) continue; const n = this.project(q[0], q[1] - 0.05, q[2]); m = Math.min(m, n[1]); } } return m > 0.9 ? -0.1 : (0.012 - m) * 2 * Math.tan(this.g.cam.fov * 0.00873) * this.cam.d; }
  within(shot) { // no shot from inside or behind a wall: the eye stays in the arena and swings round its subject, as far away as before
    const d = this.stage.def, low = d.low && this.sim.S.part !== 1 ? d.low : 9, e = shot.eye, a = shot.at, W = this.sim.half + 0.12; if (Math.abs(e[0]) <= W || e[1] > low + 0.25) return shot;
    const x = Math.sign(e[0]) * W, l = Math.hypot(e[0] - a[0], e[2] - a[2]), dx = x - a[0]; shot.eye = [x, e[1], a[2] + (e[2] < a[2] ? -1 : 1) * Math.max(0.5, Math.sqrt(Math.max(0, l * l - dx * dx)))]; return shot; }
  head(i, shot) { const v = this.V[i]; const m = v.data.head.meta.S ?? {}; const hd = v.world('head', [0, 0, 0]); return this.cam.headroom(shot, [hd[0], hd[1] + ((m.headUp ?? 0.21) + (m.headR ?? 0.27)) * 1.02 + 0.07 + (TOP[this.chars[i].id] ?? 0) * 0.6, hd[2]]); }
  room4(i, shot) { // a tall one opposite keeps the crown in the picture: the camera tilts up, then the lens opens a little
    const v = this.V[i], S = v.data.head.meta.S ?? {}, h = v.world('head', [0, 0, 0]), e = shot.eye, y = h[1] + ((S.headUp ?? 0.21) + (S.headR ?? 0.27)) * v.size + 0.06 + (TOP[this.chars[i].id] ?? 0); const a = shot.at.map((q, k) => q - e[k]), b = [h[0] - e[0], y - e[1], h[2] - e[2]], la = Math.hypot(a[0], a[2]) || 1e-3, lb = Math.hypot(b[0], b[2]) || 1e-3;
    const side = Math.acos(clamp((a[0] * b[0] + a[2] * b[2]) / (la * lb), -1, 1)), up = Math.atan2(b[1], lb) - Math.atan2(a[1], la), half = shot.fov * 0.00873; const near = 1 - clamp((side / (half * (this.g.aspect || 2)) - 0.8) / 0.3, 0, 1), over = clamp(up / (half * 0.78) - 1, 0, 0.75) * near * (1 - clamp((y - 3.0) / 0.5, 0, 1)); const up2 = Math.min(over * half * 0.78, 0.16); shot.at[1] += Math.tan(up2) * la; shot.fov *= 1 + Math.min(Math.max(0, over - up2 / (half * 0.78)), 0.1); return shot; }
  // where the two bodies are on the screen, for the buttons in front of them
  seen() { const o = []; for (const v of this.V) if (v?.mesh.visible) for (const j of ['head', 'chest', 'hips', 'shinR', 'shinL', 'footR', 'footL']) o.push(this.project(...v.world(j, j === 'head' ? v.rig.headOff : O0))); return o; }
  project(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.g.cam); return [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5]; }

  event(e) {
    const { fx, cam, V, chars, stage } = this; const F = this.g.post.final.uniforms; const st = stage.def; const nm = (i) => chars[i];
    switch (e.k) {
      case 'hit': {
        const w = e.who, d = e.d, S = this.sim.S; if (S.p[w].act === A.ATK && !e.thr) { const h = chars[w].moves[S.p[w].mv]?.hits; const at = h?.find((q) => S.p[w].t >= q.i && S.p[w].t <= q.i + q.a)?.at[0]; if (at) this.catch_ = { w, d, at, x: e.x, y: e.y, z: e.z, n: 3 }; } const dir = e.nx ?? S.p[w].side; const pow = e.pow; this.flash[d] = pow >= 3 ? 0.24 : 0.14; this.A[d].kick((e.dir ?? 1) * 1, e.lv ?? 1, pow); if (e.wpn) fx.sparks(e.x - dir * 0.06, e.y, e.z + 0.12, dir, pow, chars[w].spark ?? STEEL); if (!e.wpn || pow >= 3) fx.blow(e.x - dir * 0.04, e.y, e.z + 0.14, dir, pow, AIRC);
        cam.kick(pow, dir); if (pow >= 3 || e.ctr) { F.hit.value = pow >= 4 ? 1 : 0.55; const q = this.project(e.x, e.y, e.z); F.hitP.value.set(q[0], q[1]); } if (e.ko || e.cine && pow >= 5) { F.flash.value = 0.55 * this.soft; } if (e.ctr) fx.add({ c: C.RING, x: e.x, y: e.y, z: e.z + 0.15, s: 0.15, gs: 0.09, col: [1, 0.45, 0.15], a: 0.9, l: 14, glow: 1, fi: 0 });
        if (st.wet && pow >= 2) for (let i = 0; i < 8 * pow; i++) { const a = Math.random() * 6.3; fx.add({ c: C.DROP, x: e.x, y: e.y, z: e.z + 0.1, vx: Math.cos(a) * 0.03 + dir * 0.02, vy: Math.sin(a) * 0.03 + 0.02, vz: 0.01, g: 0.003, s: 0.008 + Math.random() * 0.012, st: 1, col: [1.3, 1.5, 1.8], a: 0.7, l: 20 }); } if (nm(d).shed) nm(d).shed(fx, e, dir); this.sound('hit', { x: e.x, pow, w: e.wpn, lv: e.lv, ctr: e.ctr, ko: e.ko, by: chars[w].id, on: chars[d].id, thr: e.thr }); if (!e.ko) this.sound('hurt', { x: e.x, id: chars[d].id, pow }); break; }
      case 'block': { const dir = this.sim.S.p[e.who].side; fx.sparks(e.x - dir * 0.18, e.y, e.z + 0.14, -dir, e.wpn ? 1.4 : 0.6, e.wpn ? [0.8, 0.9, 1] : [0.9, 0.85, 0.75]); this.A[e.d].shake = 1; cam.kick(e.pow * 0.45, dir); this.sound('block', { x: e.x, pow: e.pow, w: e.wpn }); break; }
      case 'armor': fx.blow(e.x, e.y, e.z + 0.15, 1, 2, [1, 0.8, 0.45]); this.flash[e.who] = 0.25; cam.kick(1.5); this.sound('block', { x: e.x, pow: 3 }); break;
      case 'land': { const k = e.hard; fx.dust(e.x, e.z, 0, 0.8 + k * 0.7, st.dust ?? [0.5, 0.52, 0.56]); if (st.wet) fx.splash(e.x, e.z, 0.9 + k * 0.7); if (k >= 1) cam.kick(1 + k, 1); if (k >= 2) { fx.add({ c: C.CRACK, x: e.x, y: 0.013, z: e.z, s: 0.75, col: [0.03, 0.03, 0.035], a: 0.85, l: 320, m: 2, rot: Math.random() * 6, fi: 0.004 }); fx.chips(e.x, 0.1, e.z, 0, 12, st.chip ?? [0.45, 0.46, 0.5], 0.03, 0.08); } this.sound('land', { x: e.x, v: 0.6 + k * 0.3, k: st.step }); break; }
      case 'splat': cam.kick(4, e.dir); fx.dust(e.x - e.dir * 0.25, e.z, e.dir, 1.2, st.dust, 1.0); fx.chips(e.x - e.dir * 0.2, e.y, e.z, -e.dir, 14, st.chip ?? [0.45, 0.46, 0.5], 0.03); this.flash[e.who] = 0.4; this.sound('wall', { x: e.x, k: st.wall }); break;
      case 'grab': this.sound('grab', { x: this.sim.S.p[e.who].x }); break; case 'break': fx.blow(e.x, 1.1, e.z + 0.1, 1, 2, [0.8, 0.9, 1]); cam.kick(1.5); this.sound('break', { x: e.x }); break;
      case 'dash': case 'step': { const f = this.sim.S.p[e.who]; fx.dust(f.x, f.z, e.b ? -f.side : f.side, 0.6, st.dust); if (st.rain || st.step === 'mud' || st.step === 'wet') fx.splash(f.x, f.z, 0.5); this.sound('dash', { x: f.x, k: st.step }); break; }
      case 'start': { const m = chars[e.who].moves[e.m]; const h = m.hits?.[0]; if (h) this.sound('swing', { x: this.sim.S.p[e.who].x, id: chars[e.who].id, w: h.wpn, pow: h.pow, at: Math.max(0, h.i - 5) / 60, tip: h.at[0] === 'tip' }); if (h && h.pow >= 2 || m.sk || m.thr) this.sound('shout', { x: this.sim.S.p[e.who].x, id: chars[e.who].id, pow: h?.pow ?? 2, at: Math.max(0, (h?.i ?? 10) - 7) / 60, sk: m.sk }); break; }
      case 'gate': { cam.kick(5, e.dir); F.hit.value = 1; this.gate = { ...e, t: this.t }; for (let q = 0; q < 3; q++) fx.chips(e.x + e.dir * 0.45, 0.3 + q * 0.35, e.z, e.dir * (0.6 + q * 0.4), 18, st.chip ?? [0.45, 0.2, 0.12], 0.05, 0.10); fx.dust(e.x, e.z, e.dir, 1.6, st.dust, 0.8); this.sound('wall', { x: e.x, k: 'wood' }); this.sound('crack', { x: e.x, v: 1 }); break; }
      case 'below': { this.gate = null; for (const a of this.A) a.reset(); for (const t of this.trails) t.clear(); fx.p.length = 0; cam.reset(); F.flash.value = 0.25 * this.soft; const f = this.sim.S.p[e.who]; for (let q = 0; q < 16; q++) fx.add({ c: C.CHIP, x: f.x + (Math.random() - 0.5) * 1.6, y: 3 + Math.random() * 1.6, z: f.z + (Math.random() - 0.5), vy: -0.03, vx: (Math.random() - 0.5) * 0.02, g: 0.004, s: 0.04 + Math.random() * 0.07, col: st.chip ?? [0.45, 0.2, 0.12], a: 1, l: 60, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, fi: 0 }); break; }
      case 'fury': { const f = this.sim.S.p[e.who]; const g = chars[e.who].glow ?? [1, 0.6, 0.2]; fx.add({ c: C.RING, x: f.x, y: 0.9, z: f.z, s: 0.3, gs: 0.10, col: g, a: 0.8, l: 26, glow: 1 }); fx.add({ c: C.GLOW, x: f.x, y: 0.9, z: f.z, s: 1.1, col: g, a: 0.6, l: 30, glow: 1 }); this.sound('fury', { x: f.x, id: chars[e.who].id }); break; }
      case 'ko': F.flash.value = 0.5 * this.soft; cam.kick(5); this.sound('ko', e); break;
      case 'shot': { const d = Math.sign(e.fx) || 1; const f = this.sim.S.p[e.who]; for (let i = 0; i < 6; i++) fx.add({ c: C.SPARK, x: e.x + d * (0.6 + i * 0.5), y: 1.02 + (i % 3 - 1) * 0.05, z: e.z + 0.02, vx: d * 0.30, vz: e.fz * 0.3, d: 0.03, s: 0.03 - (i % 3) * 0.008, st: 26, col: [0.85, 0.95, 1.1], a: 0.8, l: 11 + i, glow: 1, fi: 0 }); fx.add({ c: C.RING, x: e.x + d * 0.5, y: 1.0, z: e.z, s: 0.12, gs: 0.07, col: [0.8, 0.9, 1], a: 0.8, l: 13, glow: 1, fi: 0 }); fx.dust(e.x, e.z, d, 1.6, this.stage.def.dust); if (this.stage.def.wet) for (let i = 0; i < 5; i++) fx.splash(e.x + d * i * 0.55, e.z, 0.7); cam.kick(2.2, d); this.sound('dash', { x: f.x }); this.sound('sw2', { x: f.x }); break; }
      case 'cine': F.flash.value = 0.7 * this.soft; this.sound('finish', e); break; case 'finstart': { const f = this.sim.S.p[e.who]; fx.add({ c: C.FLARE, x: f.x + f.side * 0.1, y: 1.45, z: f.z + 0.3, s: 0.6, gs: 0.03, col: chars[e.who].glow ?? [1, 0.8, 0.4], a: 1, l: 20, glow: 1 }); this.sound('finready', { x: f.x }); break; }
      case 'round': for (const a of this.A) a.reset(); this.cam.reset(); fx.p.length = 0; for (const t of this.trails) t.clear(); this.props.reset(); break;
    }
    this.props.event(e); stage.event(e, this); this.on?.(e);
  }

  render() {
    for (const v of this.V) v.thin(this.g.q.few);
    const { g, stage, V } = this; const r = g.r; const L = this.L; r.info.reset(); const S = this.sim.S; const vis = V.filter((v) => v.mesh.visible); const mx = (S.p[0].x + S.p[1].x) / 2, mz = (S.p[0].z + S.p[1].z) / 2; const span = clamp(1.5 + Math.abs(S.p[0].x - S.p[1].x) * 0.5, 1.9, 5);
    g.shadow.render(r, [...vis.map((v) => ({ mesh: v.mesh, mat: v.dmat })), ...this.props.casters()], mx, 0.8, mz, span);
    const wet = stage.def.wet > 0 && g.q.refl > 0; stage.shared.uReflOn.value = wet ? 1 : 0;
    if (wet) { const rt = g.reflRT; r.setRenderTarget(rt); r.clear(true, true, false); L.uCov.value = 1; L.uRefY.value = -1; const ey = L.uEye.value.y; L.uEye.value.y = -ey; stage.shared.uReflOn.value = 0; const keep = stage.shared.uRefl.value; stage.shared.uRefl.value = L.uEnv.value; if (g.q.reflSet) for (const m of stage.root.children) if (m.userData.part && !m.name.endsWith('floor') && m.visible) r.render(m, g.cam); for (const v of vis) { v.mesh.material = v.rmat; r.render(v.mesh, g.cam); v.mesh.material = v.mat; } L.uCov.value = 0; L.uRefY.value = 1; L.uEye.value.y = ey; stage.shared.uReflOn.value = 1; stage.shared.uRefl.value = keep; }
    r.setRenderTarget(g.post.main); r.clear(true, true, false); r.render(g.scene, g.cam); g.post.run(null); this.calls = r.info.render.calls; this.tris = r.info.render.triangles;
  }
}
const sim_len = (s) => s.env.introLen || 230;
