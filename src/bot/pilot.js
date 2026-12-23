// Hands that can press any move by its name. Used by bots, by the lessons, and by the tests: all of them only press buttons.
import { BTN as B, ACT as A } from '../sim/sim.js';
const K = { F: B.F, H: B.H, L: B.W, G: B.G, S: B.S };
export const btnOf = (id) => (id === 'S' ? B.S : id === 'FIN' ? B.X : id[0] === 'T' && id !== 'T' ? B.G : id === 'T' ? B.G : K[id.replace(/[0-9]/g, '').slice(-1)]);
export class Pilot {
  constructor(F) { this.F = F; this.q = []; this.t = 0; this.fail = 0; }
  set(route) { this.q = route.slice(); this.t = 0; this.st = 0; this.fail = 0; this.stepped = 0; }
  get busy() { return this.q.length > 0; }
  // the buttons for this step; dir words are turned into left and right by the side the fighter is on
  step(S, me) {
    if (!this.q.length) return 0; const f = S.p[me]; const F = this.F; let id = this.q[0]; const fw = f.side > 0 ? B.R : B.L, bk = f.side > 0 ? B.L : B.R; this.t++; const up = id.endsWith('^'); id = id.replace('^', '');
    if (id[0] === '~') { const n = +id.slice(2) || 1; const m = { w: 0, f: fw, b: bk, d: B.D, u: B.U, D: B.D | bk }[id[1]]; if (this.t > n) { this.next(); return this.step(S, me); } return m; }
    const ix = F.ix[id]; const cur = f.act === A.ATK || f.act === A.THROW || f.act === A.CINE ? f.mv : -1;
    if (cur === ix && this.st > 0 && f.t <= 2 + (this.st === 9 ? 99 : 0)) { this.next(); return 0; }
    if (this.t > 110) { this.fail = 1; this.q = []; return 0; }
    const par = cur >= 0 ? F.moves[cur].next?.find((n) => n.i === ix) : null; const b = btnOf(id);
    if (par) { if (f.t < 3 || this.wait) { this.wait = 0; return par.d === 3 ? B.D : par.d === 1 ? fw : par.d === 2 ? bk : 0; } if (this.st !== 5) { this.st = 5; return b | (par.d === 3 ? B.D : par.d === 1 ? fw : par.d === 2 ? bk : 0); } if (f.t % 9 === 0) this.st = 1; return par.d === 3 ? B.D : par.d === 1 ? fw : par.d === 2 ? bk : 0; }
    const free = f.act <= A.RISE; const left = f.act === A.ATK ? F.moves[f.mv].tot - f.t : f.act === A.BLOCK || f.act === A.CBLOCK || f.act === A.HURT || f.act === A.CAUGHT ? f.stun - f.t : f.act === A.GETUP ? F.get[f.gk].len - f.t : free ? 0 : 99; const pre = id.length > 1 && /^[fbdrsw]/.test(id) ? id[0] : id === 'TF' ? 'f' : id === 'TB' ? 'b' : ''; const tap = (m, hold = m & ~0x7f0) => { if (this.st >= 2 && this.st < 9) { this.st++; if (this.st > 7) this.st = 1; return hold; } this.st = 2; return m; };
    if (pre === 'w') { if (f.ris > 0 || (f.act === A.RISE && this.st === 8)) { this.st = 2; return b; } if (free && f.act === A.CROUCH && f.cr >= 7) { this.st = 8; return 0; } return B.D; }
    if (pre === 'r') { if (f.act === A.DASH || f.act === A.RUN) { if (f.t >= (up ? 9 : 4)) return tap(b | fw, fw); return fw; } if (!free) return 0; this.w = (this.w ?? 0) + 1; const k = this.w % 4; return k === 1 || k === 3 ? fw : 0; }
    if (pre === 's') { if (f.act === A.STEPU || f.act === A.STEPD) { return f.t >= 6 ? tap(b, 0) : 0; } if (f.ssT < 6 && free) return tap(b, 0); if (!free) return 0; this.w = (this.w ?? 0) + 1; return this.w % 3 === 1 ? (this.dn ? B.V : B.U) : 0; }
    const d = pre === 'f' ? fw : pre === 'b' ? bk : pre === 'd' ? B.D : 0; if (left > 6) return 0; return tap(b | d, d);
  }
  next() { this.q.shift(); this.t = 0; this.st = 0; this.w = 0; }
}
