// Rollback: both sides run the whole fight, guess the other's buttons, and quietly go back and play it again when the guess was wrong.
import { newState, copyState, checksum, PH } from '../sim/sim.js';
const RB = 9, RBR = 20, RING = 256, FMAX = 6 * 60 * 60 * 60; const now = () => performance.now(); const HELD = new Set(['ko', 'match', 'win', 'timeup', 'round', 'ready', 'fight', 'gate', 'below', 'cine', 'cineend', 'finstart']);
const U = (n) => new Array(RING).fill(n);
export class Play {
  // room: { link, me }, fight number ep keeps old packets out
  constructor(link, me, ep, o = {}) { this.link = link; this.me = me; this.ep = ep & 255; this.o = o; this.dly = o.delay ?? 2; this.stats = { rb: 0, deep: 0, stall: 0, sync: 0 }; this.rtt = o.rtt ?? 60; this.clear(); }
  clear() { this.f = 0; this.acc = 0; this.loc = new Uint16Array(RING); this.rem = new Uint16Array(RING); this.used = new Uint16Array(RING); this.locN = this.dly; this.remN = this.dly; this.ack = 0; this.ring = Array.from({ length: RING }, newState); this.sent = new Set(); this.hold = []; this.sums = new Map(); this.theirs = new Map(); this.adv = 0; this.radv = 0; this.rcur = 0; this.rat = 0; this.te = 0; this.tt = 0; this.lastPkt = 0; this.checked = 0; this.good = 0; this.lag = 0; this.stallT = 0; this.sim = null; }
  // ---- called from the fight, in place of its own clock
  advance(dt, m) {
    if (m.sim !== this.sim) { const keep = this.pre; this.clear(); this.pre = null; this.sim = m.sim; if (keep) for (const p of keep) this.take(p); if (this.boot) { this.load(this.boot); this.boot = null; } }
    const sim = this.sim; const max = this.link.relay ? RBR : RB; if (this.gone) return 0;
    // pace: whoever is ahead waits a little
    const lead = (this.adv - this.radv) / 2; const pace = lead > 0.6 ? 1 - Math.min(0.08, (lead - 0.4) * 0.02) : lead < -0.6 ? 1 + Math.min(0.03, -lead * 0.008) : 1; this.acc = Math.min(4, this.acc + dt * pace); this.fix(); let n = 0; const ev = [];
    while (this.acc >= 0.999) { if (this.f - this.remN >= max || S_over(sim)) { if (!S_over(sim)) { this.stats.stall++; this.stallT += dt; } else this.stallT = 0; this.acc = Math.min(this.acc, 1); break; } this.acc -= 1; this.stallT = 0; const b = this.read(m); while (this.locN <= this.f + this.dly) { this.loc[this.locN % RING] = b; this.locN++; } this.step(true); n++; }
    void ev; this.settle(); this.post(); return this.stallT > 6 ? 0 : dt;
  }
  read(m) { const app = m.app; return m.bots?.[this.me] ? m.bots[this.me].think(this.sim.S, this.me) : app.scr ? 0 : app.input.get(0); }
  step(loud) {
    const { sim, f } = this; const k = f % RING; copyState(this.ring[k], sim.S); const mine = f < this.locN ? this.loc[k] : 0; const r = f < this.remN ? this.rem[k] : this.guess(); this.used[k] = r; sim.loud = true; sim.ev.length = 0; if (this.me === 0) sim.step(mine, r); else sim.step(r, mine); this.f++; this.sift(sim.ev.splice(0), loud);
  }
  guess() { return this.remN > 0 ? this.rem[(this.remN - 1) % RING] : 0; }
  // events seen before are not shown twice; great ones wait until they are certain
  sift(L) { for (const e of L) { const key = `${e.f}|${e.k}|${e.who ?? ''}|${e.d ?? ''}|${e.i ?? e.n ?? ''}`; if (HELD.has(e.k)) { if (!this.hold.some((h) => h.key === key)) this.hold.push({ key, e }); } else if (!this.sent.has(key)) { this.sent.add(key); (this.show ??= []).push(e); } } }
  fix() {
    const top = Math.min(this.remN, this.f); let bad = -1; for (let k = this.good; k < top; k++) if (this.used[k % RING] !== this.rem[k % RING]) { bad = k; break; } this.good = Math.max(this.good, bad < 0 ? top : bad); if (bad < 0) return;
    const to = this.f; this.stats.rb++; this.stats.deep = Math.max(this.stats.deep, to - bad); this.hold = this.hold.filter((h) => h.e.f <= bad); copyState(this.sim.S, this.ring[bad % RING]); this.f = bad; while (this.f < to) this.step(false); this.good = Math.min(this.remN, this.f);
  }
  settle() {
    const sure = Math.min(this.remN, this.f); const out = this.show ?? []; this.show = null; if (this.hold.length) { const keep = []; for (const h of this.hold) if (h.e.f <= sure) { if (!this.sent.has(h.key)) { this.sent.add(h.key); out.push(h.e); } } else keep.push(h); this.hold = keep; } this.sim.ev.push(...out); if (this.sent.size > 1500) { const L = [...this.sent]; this.sent = new Set(L.slice(-600)); }
    // both sides count the same frame and compare
    while (this.checked + 90 < sure) { this.checked += 90; const h = checksum(this.ring[this.checked % RING]); this.sums.set(this.checked, h); this.link.pktSum = [this.checked, h]; this.compare(this.checked); if (this.sums.size > 12) this.sums.delete(this.sums.keys().next().value); }
  }
  compare(f) { const a = this.sums.get(f), b = this.theirs.get(f); if (a === undefined || b === undefined) return; this.theirs.delete(f); if (a !== b) { this.stats.sync++; if (this.me === 0) this.giveState(); else this.link.say({ t: 'help', ep: this.ep }); } }
  giveState() { if (now() - (this.gave ?? 0) < 600) return; this.gave = now(); const f = Math.min(this.remN, this.f, Math.max(0, this.f - 1)); const base = f < this.f ? this.ring[f % RING] : this.sim.S; const L = [], R = []; for (let k = f; k < this.locN; k++) L.push(this.loc[k % RING]); for (let k = f; k < this.remN; k++) R.push(this.rem[k % RING]); this.link.say({ t: 'state', ep: this.ep, f, s: JSON.stringify(base), L, R, dly: this.dly }); }
  // take over the other side's truth from frame f on
  load(q) { const s = JSON.parse(q.s); const live = this.f; copyState(this.sim.S, s); this.f = q.f; this.good = q.f; q.L.forEach((v, i) => { this.rem[(q.f + i) % RING] = v; }); this.remN = Math.max(q.f + q.L.length, Math.min(this.remN, q.f + RING - 40)); if (live <= q.f || this.locN < q.f) { q.R.forEach((v, i) => { this.loc[(q.f + i) % RING] = v; }); this.locN = Math.max(q.f + q.R.length, q.f + this.dly); for (let k = q.f + q.R.length; k < this.locN; k++) this.loc[k % RING] = 0; this.ack = q.f; } this.hold = []; this.sums.clear(); this.theirs.clear(); this.checked = Math.floor(q.f / 90) * 90; this.sim.ev.length = 0; if (this.f > 0) for (let k = 0; k < Math.min(live, q.f + 20) - q.f; k++) this.step(false); this.stats.sync++; }

  // ---- what goes over the road
  post() {
    const t = now(); const rl = this.link.relay; if (t - this.lastPkt < (rl ? 100 : 15)) return; this.lastPkt = t; const from = Math.max(this.ack, this.locN - 60); const n = Math.min(60, this.locN - from); const sum = this.link.pktSum; const u = new Uint8Array(24 + n * 2 + (sum ? 8 : 0)); const d = new DataView(u.buffer); u[0] = 1; u[1] = this.ep; d.setUint32(2, from); u[6] = n; d.setUint32(7, this.remN); d.setUint32(11, this.f); d.setInt8(15, Math.max(-100, Math.min(100, Math.round(this.adv * 4)))); d.setUint16(16, t & 65535); d.setUint16(18, this.te); d.setUint16(20, this.tt ? Math.min(65535, t - this.tt) : 65535); u[22] = sum ? 1 : 0; for (let i = 0; i < n; i++) d.setUint16(24 + i * 2, this.loc[(from + i) % RING]); if (sum) { d.setUint32(24 + n * 2, sum[0]); d.setUint32(28 + n * 2, sum[1]); this.sumN = (this.sumN ?? 0) + 1; if (this.sumN > (rl ? 2 : 6)) { this.link.pktSum = null; this.sumN = 0; } } this.link.pkt(u);
  }
  take(u) {
    if (u[0] !== 1 || u[1] !== this.ep) return; if (!this.sim) { (this.pre ??= []).push(u); if (this.pre.length > 40) this.pre.shift(); return; } const d = new DataView(u.buffer, u.byteOffset, u.byteLength); const t = now(); const from = d.getUint32(2), n = u[6], ack = d.getUint32(7), cur = d.getUint32(11); if (cur > FMAX) return; if (from <= this.remN) for (let i = 0; i < n; i++) { const k = from + i; if (k >= this.remN && k < this.good + RING - 30) { this.rem[k % RING] = d.getUint16(24 + i * 2); this.remN = k + 1; } } this.ack = Math.max(this.ack, Math.min(ack, this.locN));
    this.te = d.getUint16(16); this.tt = t; const h = d.getUint16(20); if (h < 60000) { const r = ((t & 65535) - d.getUint16(18) - h + 131072) & 65535; if (r < 5000) this.rtt += (r - this.rtt) * 0.1; } if (cur >= this.rcur) { this.rcur = cur; this.rat = t; } const est = this.rcur + this.rtt * 0.03; this.adv += (this.f - est - this.adv) * 0.08; this.radv = d.getInt8(15) / 4; if (u[22]) { const f = d.getUint32(24 + n * 2); this.theirs.set(f, d.getUint32(28 + n * 2)); if (this.theirs.size > 12) this.theirs.delete(this.theirs.keys().next().value); this.compare(f); }
  }
}
const S_over = (sim) => sim.S.ph === PH.MATCH && sim.S.pt > 2;
