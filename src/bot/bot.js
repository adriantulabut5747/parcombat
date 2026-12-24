// A player made of habits, patience and reaction time. It sees the fight a little late, like we do, and it never sees a button.
import { BTN as B, ACT as A, PH, HK, GET } from '../sim/sim.js';
import { Pilot, btnOf } from './pilot.js';
import { SKILL } from './skills.js';
const { abs, max, min } = Math;
export const LEVELS = [
  { n: 'Easy', delay: 30, guard: 0.30, low: 0.04, pun: 0.10, brk: 0.10, combo: 0, act: 0.030, idle: 34, err: 0.30, adapt: 0.0, tech: 0.1, whiff: 0.03, step: 0.05, fin: 0.1, dmg: 1 },
  { n: 'Normal', delay: 21, guard: 0.60, low: 0.18, pun: 0.44, brk: 0.30, combo: 0.42, act: 0.062, idle: 18, err: 0.13, adapt: 0.4, tech: 0.4, whiff: 0.18, step: 0.12, fin: 0.35, dmg: 1 },
  { n: 'Hard', delay: 17, guard: 0.76, low: 0.34, pun: 0.70, brk: 0.50, combo: 0.75, act: 0.080, idle: 12, err: 0.07, adapt: 0.8, tech: 0.7, whiff: 0.45, step: 0.18, fin: 0.7, dmg: 1 },
  { n: 'Master', delay: 13, guard: 0.90, low: 0.52, pun: 0.92, brk: 0.68, combo: 1, act: 0.105, idle: 7, err: 0.025, adapt: 1, tech: 0.88, whiff: 0.72, step: 0.22, fin: 0.9, dmg: 1 },
];
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// what a fighter can do, read once from their own move list
const books = new Map();
export function book(F, combos) {
  if (books.has(F.id)) return books.get(F.id); const M = {}; const par = {}; for (const m of F.moves) if (m.next) for (const n of m.next) par[n.id] = m.id;
  for (const m of F.moves) { const h = m.hits[0]; const gain = m.root ? m.root[Math.min(m.i0, m.root.length / 2 - 1) * 2] / 1000 : 0; M[m.id] = { id: m.id, i: m.i0, lv: h?.lv ?? 1, reach: m.thr ? m.reach : h ? h.far + gain + 0.20 : 0, ob: h?.ob ?? 0, oh: h?.oh ?? 0, d: h?.d ?? 0, k: h?.k, chk: h?.chk, tot: m.tot, thr: !!m.thr, sk: m.sk, par: par[m.id], track: m.track, crH: m.crH, crL: m.crL, next: (m.next ?? []).map((n) => n.id) }; }
  const strike = Object.values(M).filter((m) => m.d && !m.par && !m.sk && !['S2', 'FIN', 'KM', 'KL'].includes(m.id)); const poke = strike.filter((m) => !/^[rws]/.test(m.id)); const byI = [...poke].filter((m) => m.lv < 2 && !/^d/.test(m.id)).sort((a, b) => a.i - b.i);
  const best = (from) => combos?.find((c) => c.from === from); const launch = ['dH', 'wH', 'sH', 'LH', ...poke.filter((m) => m.k === HK.LA).map((m) => m.id)].filter((n, i, a) => M[n] && M[n].k === HK.LA && a.indexOf(n) === i && !M[n].par); 
  const b = { M, strike, poke, byI, combos: combos ?? [], best, launch, lows: poke.filter((m) => m.lv === 2), mids: poke.filter((m) => m.lv === 1), highs: poke.filter((m) => m.lv === 0), far: strike.filter((m) => /^r/.test(m.id) || m.reach > 1.9), safe: poke.filter((m) => m.ob >= -8 && m.lv < 2), strings: poke.filter((m) => m.next.length) }; books.set(F.id, b); return b;
}
const LAG = 40;
export class Bot {
  constructor(F, G, level, combos, seed = 1) { this.F = F; this.G = G; this.lv = LEVELS[level]; this.level = level; this.b = book(F, combos?.[F.id]); this.g = book(G, combos?.[G.id]); this.p = new Pilot(F); this.r = rng(seed * 7919 + 13); this.h = Array.from({ length: LAG }, () => ({})); this.n = 0; this.reset(); this.mem = { hi: 1, lo: 1, thr: 1, blk: 1, crb: 1, act: 1, jump: 1, brk: 1, atkOnWake: 1, len: 0 }; }
  reset() { this.wait = 20; this.plan = 'neutral'; this.planT = 0; this.hold = 0; this.holdT = 0; this.p.set([]); this.seen = -1; this.last = ''; this.react = -1; this.moveSeen = ''; this.dropped = 0; this.tapN = 0; }
  chance(p) { return this.r() < p; } pick(a, w) { if (!a.length) return null; let s = 0; const W = a.map((x) => { const v = max(0, w ? w(x) : 1); s += v; return v; }); let q = this.r() * s; for (let i = 0; i < a.length; i++) { q -= W[i]; if (q <= 0) return a[i]; } return a[a.length - 1]; }
  dirs(f) { return f.side > 0 ? [B.R, B.L] : [B.L, B.R]; }

  think(S, me) {
    const f = S.p[me], o = S.p[1 - me]; const L = this.lv; const H = this.h[this.n % LAG]; H.act = o.act; H.t = o.t; H.mv = o.mv; H.x = o.x; H.z = o.z; H.y = o.y; H.cr = o.cr; H.conn = o.conn; H.gk = o.gk; this.n++;
    if (S.ph !== PH.FIGHT) { this.p.set([]); this.hold = 0; this.wait = 6 + this.r() * L.idle; return 0; }
    const D = min(LAG - 1, L.delay + ((this.n >> 5) % 3)); const v = this.h[((this.n - 1 - D) % LAG + LAG) % LAG]; const seen = v.act === undefined ? H : v; const [fw, bk] = this.dirs(f); const dist = Math.hypot(o.x - f.x, o.z - f.z); const M = this.b.M; const a = f.act;
    this.learn(f, o);
    if (f.net > 0) return this.n % 4 < 2 ? (this.level > 0 ? B.F | fw : fw) : 0;
    // lying down
    if (a === A.DOWN) { if (f.t >= 4 && f.t < 9 && f.gk < 2 && f.wsh === 0 && f.t === 5 && this.chance(L.tech * 0.7)) return B.F; if (f.stun <= 0) { if (this.wake === undefined || f.t < 8) this.wake = this.r(); const w = this.wake; if (f.t < 24 + w * 30) return 0; return w < 0.34 ? fw : w < 0.5 ? B.U : w < 0.64 ? B.V : w < 0.82 ? B.H : B.W; } return 0; }
    // held: try to slip out
    if (a === A.THROWN) { if (f.t < 2) this.brk = this.chance(L.brk) ? 5 + this.r() * 12 : -1; return this.brk > 0 && f.t >= this.brk && f.t < this.brk + 3 ? B.G : 0; }
    if (a === A.AIR || a === A.SPLAT || a === A.CAUGHT || a === A.CINE || a === A.VICTIM) { this.p.set([]); return 0; }
    // my string goes on, or stops when it was guarded and the rest would be punished
    if (this.p.busy) { if (a === A.HURT || a === A.BLOCK) { this.p.set([]); } else { if (a === A.ATK && f.conn === 2 && this.p.q.length && !this.kept) { this.kept = 1; if (this.chance(0.35 + 0.5 * L.pun)) { this.p.set([]); this.wait = 4; } } const m = this.p.step(S, me); if (this.p.busy || m) return m; } }
    if (a !== A.ATK) this.kept = 0;
    // what is coming? seen late, so slow blows can be met and quick ones must be guessed
    let threat = null; if (seen.act === A.ATK && o.act === A.ATK && seen.mv >= 0) { const m = this.G.moves[seen.mv]; const now = seen.t + D; if (m && m.hits.length && o.mv === seen.mv) { const h = m.hits.find((q) => q.i + q.a > now); if (h && dist < (h.far ?? 1) + 0.75) threat = { m, h, in: h.i - now }; } else if (m?.thr) threat = { m, thr: 1, in: m.i0 - now }; }
    if (threat && this.moveSeen !== seen.mv + ':' + (this.n - D - seen.t)) { this.moveSeen = seen.mv + ':' + (this.n - D - seen.t); const lv = threat.h?.lv; this.ans = threat.thr ? (this.chance(L.brk * 0.6) ? 'duck' : '') : lv === 2 ? (this.chance(L.low) ? 'low' : 'stand') : this.chance(L.guard) ? 'stand' : this.chance(L.step) && !threat.m.track ? 'step' : ''; if (this.level >= 2 && M.S && SKILL[this.F.id]?.answer && f.cd <= 0 && this.chance(0.14 * this.level)) this.ans = 'skill'; }
    if (threat && threat.in > -4) { switch (this.ans) { case 'low': return B.D | bk; case 'duck': return B.D; case 'stand': return bk; case 'step': if (a <= A.RISE) { this.ans = ''; return B.U; } break; case 'skill': this.ans = ''; this.p.set(['S']); return this.p.step(S, me); default: } }
    // after guarding: hit back while they are still busy
    if (a === A.BLOCK || a === A.CBLOCK) { this.blocked = 1; this.lastO = o.mv; const left = f.stun - f.t; if (left === 5) { const m = o.act === A.ATK ? this.G.moves[o.mv] : null; const gap = m ? m.tot - o.t - left : 0; this.punish = gap; if (m && gap >= 9 && !(m.next && o.t < 26 && this.chance(0.5)) && this.chance(L.pun)) { const r = this.answer(gap, dist, a === A.CBLOCK, f); if (r) { this.go(r); return this.p.step(S, me); } } } return a === A.CBLOCK ? B.D | bk : bk; }
    if (a === A.ATK) this.after = f.conn === 2 ? 2 : f.conn === 1 ? 1 : 0; else if (a === A.HURT || a === A.GETUP) this.after = 3;
    if (a > A.RISE) { if (a === A.HURT && f.t > f.stun - 5 && this.chance(0.3)) return this.chance(L.guard) ? bk : 0; if (a === A.RUN || a === A.DASH) { return dist > 1.5 ? fw : 0; } return 0; }
    // it is their turn: keep the guard up instead of pressing on
    if (this.after >= 2) { this.after = 0; if (this.chance(0.25 + 0.75 * L.guard)) { this.respect = 10 + this.r() * 18; this.respLow = this.chance(0.10 + 0.12 * L.adapt); } }
    if (this.respect > 0) { this.respect--; if (dist < 2.3 && !(o.act === A.ATK && o.t > 26)) return this.respLow && this.respect < 9 ? B.D | bk : bk; this.respect = 0; }
    // somebody runs at me: guard, or meet them with a long poke, as people do
    if ((seen.act === A.RUN || (seen.act === A.DASH && seen.t > 5)) && dist < 3.3 && dist > 0.7) {
      const id = this.n - D - seen.t; if (Math.abs((this.rush ?? -99) - id) > 3) { this.rush = id; const q = this.r(); const know = L.guard * 0.9;
        if (q < know * 0.36 && dist > 1.5) { const r = [['fF'], ['bF'], ['dF']].filter(([m]) => M[m] && M[m].i0 <= 18 && (M[m].hits[0]?.far ?? 1.2) + 0.75 > dist); if (r.length) { this.go(r[Math.floor(this.r() * r.length)]); return this.p.step(S, me); } }
        if (q < know) this.respect = Math.max(this.respect, 16 + this.r() * 12); } }
    // they missed
    if (seen.act === A.ATK && o.act === A.ATK && seen.mv === o.mv && o.conn === 0) { const m = this.G.moves[o.mv]; const lh = m.hits.at(-1); const now = seen.t + D; const left = m.tot - now; if (lh && now > lh.i + lh.a && left > 11 && this.missed !== this.n - now) { this.missed = this.n - now; if (this.chance(L.whiff)) { const r = this.answer(left - 2, dist, false, f, 1); if (r) { this.go(r); return this.p.step(S, me); } } } }
    if (o.act === A.DOWN || o.act === A.GETUP) return this.okizeme(S, f, o, dist, fw, bk, me);
    if (o.act === A.AIR || o.act === A.CAUGHT || o.act === A.SPLAT) { if (this.chance(0.10 + 0.5 * L.combo)) { const near = dist < 1.3; if (o.act !== A.AIR || (o.jug < 6 && o.vy < 0.03 && near)) { const r = o.act === A.AIR ? this.pick([['F', 'F2'], ['fF'], ['F']], (q) => (M[q[0]].next.includes(q[1]) || q.length < 2 ? 1 : 0)) : this.pickStrike(dist, f, o); if (r) { this.go(r); return this.p.step(S, me); } } if (!near) return fw; } return dist > 1.2 ? fw : 0; }
    return this.neutral(S, f, o, dist, fw, bk, me);
  }
  go(r) { this.p.set(Array.isArray(r) ? r : [r]); this.last = this.p.q[0]; this.hold = 0; }
  // remembers how the other plays
  learn(f, o) { const m = this.mem; const k = 0.985; if (o.act === A.BLOCK && o.t === 1) m.hi += 1; if (o.act === A.CBLOCK && o.t === 1) m.lo += 1; if (o.act === A.THROWN && o.t === 1) m.thr += 0.5; if (o.act === A.BREAK && o.t === 1) m.brk += 1; if (o.act === A.ATK && o.t === 1) { m.act += 1; if (f.act === A.BLOCK || f.act === A.CBLOCK) m.act += 1; } if (o.act === A.CROUCH && o.t === 6) m.crb += 0.6; if (this.n % 60 === 0) for (const q in m) m[q] = 1 + (m[q] - 1) * k; }
  // a quick answer to an opening of `gap` frames
  answer(gap, dist, low, f, whiff) {
    const { b, lv } = this; const M = b.M; const P = low ? 'w' : ''; if (f.fury && !f.fin && M.FIN && M.FIN.i <= gap - 1 && M.FIN.reach > dist + 0.05 && this.chance(lv.fin)) return ['FIN'];
    const L = b.launch.filter((n) => (low ? /^w/.test(n) : !/^[ws]/.test(n)) && M[n].i <= gap && M[n].reach > dist); if (L.length && this.chance(0.35 + 0.6 * lv.combo)) return this.route(this.pick(L)); 
    const c = b.strike.filter((m) => (low ? /^[wd]/.test(m.id) : !/^[rsw]/.test(m.id)) && m.i <= gap && m.reach > dist + 0.02 && (m.lv < 2 || m.i < 16)); if (!c.length) { if (whiff && dist < 2.6 && gap > 15 && M.rF) return ['rF']; return null; } const m = this.pick(c, (q) => q.d * (q.next.length ? 1.6 : 1)); return this.string(m.id);
  }
  route(id) { const r = this.b.best(id); if (r && this.chance(this.lv.combo)) { const q = r.route.slice(); if (this.level < 3 && q.length > 3) q.length = 3 + (this.level === 2 ? 1 : 0); return q; } return [id]; }
  // go on with the string, more boldly the better it works
  string(id) { const out = [id]; let m = this.b.M[id]; let n = 0; while (m.next.length && n++ < 3) { if (!this.chance(0.45 + 0.13 * this.level)) break; const nx = this.pick(m.next, (q) => { const w = this.b.M[q]; return w.lv === 2 ? 0.5 + 0.8 * this.mem.hi / (this.mem.hi + this.mem.lo) : 1; }); out.push(nx); m = this.b.M[nx]; } return out; }
  pickStrike(dist, f, o) {
    const { b, mem, lv } = this; const st = mem.hi + 1, cr = mem.lo + mem.crb; const a = lv.adapt; const lowW = 0.7 + a * (st / (st + cr) - 0.4), midW = 1 + a * (cr / (st + cr) - 0.3) * 1.4;
    const c = b.strike.filter((m) => m.reach > dist - 0.05 && m.reach < dist + 1.4 && (!/^[r]/.test(m.id) || dist > 1.5) && !/^[ws]/.test(m.id)); if (!c.length) return null;
    const m = this.pick(c, (q) => (q.lv === 2 ? lowW * 0.6 : q.lv === 1 ? midW : 0.9) * (q.i < 13 ? 2.1 : q.i < 15 ? 1.5 : q.i < 18 ? 1 : 0.55) * (q.ob < -11 ? 0.55 - 0.1 * this.level : 1) * (q.id === this.last ? 0.35 : 1) * (q.k === HK.LA ? 0.5 : 1)); return m.k === HK.LA ? this.route(m.id) : this.string(m.id);
  }
  neutral(S, f, o, dist, fw, bk, me) {
    const L = this.lv, M = this.b.M, m = this.mem; if (this.wait > 0) { this.wait--; if (this.holdT > 0) { this.holdT--; return this.hold; } }
    if (--this.planT <= 0) { this.plan = this.pick(['press', 'patient', 'range', 'bait'], (p) => (p === 'press' ? 1 + (f.hp < o.hp ? 0.6 : 0) : p === 'patient' ? 0.7 + 0.5 * L.adapt * (m.act / (m.act + 6)) : p === 'range' ? 0.8 : 0.4 * (this.level > 0 ? 1 : 0))); this.planT = 120 + this.r() * 200; }
    const sk = f.cd <= 0 && SKILL[this.F.id]; if (sk && this.chance(0.05 + 0.02 * this.level) && sk.use(this, S, f, o, dist)) { this.go(['S']); return this.p.step(S, me); }
    if (f.fury && !f.fin && M.FIN && dist < M.FIN.reach - 0.1 && this.chance(0.006 * (1 + this.level))) { this.go(['FIN']); return this.p.step(S, me); }
    const near = this.F.near ?? 1.25; const eager = (this.plan === 'press' ? 1.5 : this.plan === 'patient' ? 0.55 : 1) * L.act * 1.5;
    if (this.holdT > 0 && this.wait > 0) return this.hold;
    if (dist < near + 0.35) {
      if (this.chance(eager)) {
        const thr = 0.16 + L.adapt * 0.14 * (m.hi / (m.hi + 4)) - L.adapt * 0.1 * (m.brk / (m.brk + 2)); if (dist < 1.12 && this.chance(thr)) { this.go([this.pick(['T', 'TF', 'TB'])]); this.wait = L.idle * 0.5; return this.p.step(S, me); }
        if (this.chance(L.step * 0.5)) { const s = this.b.strike.filter((q) => /^s/.test(q.id) && (q.reach > dist - 0.1 || q.id === 'sF')); this.p.dn = this.chance(0.5); this.go([this.pick(s).id]); return this.p.step(S, me); } if (dist < 1.45 && this.chance(0.10)) { const w = this.b.strike.filter((q) => /^w/.test(q.id) && q.reach > dist - 0.1); if (w.length) this.go([this.pick(w).id]); if (w.length) return this.p.step(S, me); }
        const r = this.pickStrike(dist, f, o); if (r) { this.go(r); this.wait = this.r() * L.idle; return this.p.step(S, me); }
      }
      if (this.holdT-- <= 0) { const q = this.r(); this.hold = q < 0.24 + 0.44 * L.guard ? bk : q < 0.72 ? 0 : q < 0.80 ? B.D | bk : q < 0.90 ? fw : 0; this.holdT = 8 + this.r() * 22; if (this.chance(0.07) && this.level > 0) { this.tapN = 0; this.go([this.chance(0.6) ? '~b3' : '~u1', '~w3', '~b10']); } } return this.hold;
    }
    // too far: come closer in more ways than one
    if (this.chance(eager * 0.45)) { const c = this.b.strike.filter((q) => (/^r/.test(q.id) ? q.reach + 0.7 : q.reach) > dist && q.reach > 1.3 && !/^[ws]/.test(q.id)); const q = this.pick(c, (z) => (/^r/.test(z.id) ? (dist > 1.9 ? 0.42 : 0.25) : 1) * (z.ob < -13 ? 0.5 : 1) * (z.id === this.last ? 0.4 : 1)); if (q) { this.go(this.string(q.id)); this.wait = this.r() * L.idle; return this.p.step(S, me); } }
    if (this.holdT-- <= 0) { const q = this.r(); const far = this.plan === 'range' ? 0.36 : this.plan === 'patient' ? 0.5 : 0.82; if (q < far) { this.hold = fw; if (this.level > 0 && dist > 2.2 && this.chance(0.4)) { this.go(['~f2', '~w2', '~f12']); return this.p.step(S, me); } } else if (q < far + 0.12) this.hold = 0; else if (q < far + 0.2 && this.level > 0) { this.go([this.chance(0.5) ? '~u2' : '~D8', '~w6']); return this.p.step(S, me); } else this.hold = bk; this.holdT = 10 + this.r() * 26; if (abs(f.x) > 4.6 && this.hold === bk) this.hold = fw; } return this.hold;
  }
  okizeme(S, f, o, dist, fw, bk, me) {
    const L = this.lv; if (o.act === A.DOWN && o.wsh <= 0 && o.t > 8 && dist < 1.3 && this.chance(0.012 + 0.03 * this.level)) { const l = this.b.lows.filter((q) => q.reach > dist && !/^r/.test(q.id)); const q = this.pick(l); if (q) { this.go([q.id]); return this.p.step(S, me); } }
    const want = this.plan === 'press' ? 1.15 : 1.7; if (this.holdT-- <= 0) { this.hold = dist > want + 0.2 ? fw : dist < want - 0.25 ? bk : this.chance(0.4) ? bk : 0; this.holdT = 6 + this.r() * 10; }
    if (o.act === A.GETUP && o.t > 14 && dist < 1.5 && this.chance(L.act * 0.8)) { const r = this.pickStrike(dist, f, o); if (r) { this.go(r); return this.p.step(S, me); } } if (o.act === A.GETUP && (o.gk === GET.KICKM || o.gk === GET.KICKL) && this.chance(L.guard)) return o.gk === GET.KICKL && this.level > 1 ? B.D | bk : bk; return this.hold;
  }
}
