// The rules of the fight. 60 steps a second, numbers only, no graphics, no chance: the same buttons always give the same fight.
// Only + - * / and sqrt are used, so every computer agrees to the last bit.
import { skillStep, skillStart, counterHit, entStep } from './skills.js';

export const BTN = { L: 1, R: 2, U: 4, D: 8, F: 16, H: 32, W: 64, G: 128, S: 256, V: 512, X: 1024 };
export const ACT = { IDLE: 0, WALKF: 1, WALKB: 2, CROUCH: 3, RISE: 4, DASH: 5, RUN: 6, BDASH: 7, STEPU: 8, STEPD: 9, ATK: 10, THROW: 11, THROWN: 12, BLOCK: 13, CBLOCK: 14, HURT: 15, AIR: 16, DOWN: 17, GETUP: 18, SPLAT: 19, WIN: 21, INTRO: 22, BREAK: 23, CAUGHT: 24, CINE: 25, VICTIM: 26, LOSE: 28 };
const A = ACT;
export const HK = { H1: 0, H2: 1, G1: 2, G2: 3, L1: 4, L2: 5, CR: 6, LA: 7, KB: 8, SP: 9, SL: 10, DN: 11, ST: 12 };
export const PH = { INTRO: 0, READY: 1, FIGHT: 2, KO: 3, OVER: 4, MATCH: 5, BREAK: 6 };
export const GET = { RISE: 0, ROLLU: 1, ROLLD: 2, KICKM: 3, KICKL: 4, TECH: 5 };

const BUF = 8; const MIND = 0.88; const GRAV = 0.0084; const { abs, sqrt, min, max, floor } = Math;
export const SCALE = [1, 1, 0.72, 0.6, 0.5, 0.44, 0.38, 0.33, 0.28, 0.24, 0.2, 0.18, 0.16];
export const JUGMAX = 8;
export const FURY_AT = 0.25;

const FK = ['x', 'z', 'y', 'vx', 'vy', 'vz', 'fx', 'fz', 'side', 'hp', 'act', 't', 'mv', 'stun', 'hit', 'conn', 'inp', 'pinp', 'bF', 'bH', 'bW', 'bG', 'bS', 'bX', 'fT', 'bT', 'dT', 'cr', 'ris', 'ssT', 'dshT', 'cmb', 'cdmg', 'jug', 'slam', 'wall', 'cd', 'fury', 'fin', 'inv', 'hk', 'hdir', 'hpow', 'htx', 'e0', 'e1', 'e2', 'e3', 'net', 'slow', 'nxt', 'gk', 'low', 'wins', 'push', 'pvx', 'pvz', 'ch', 'thb', 'wasB', 'wsh', 'hid', 'ink', 'lag'];
const SK = ['f', 'ph', 'pt', 'time', 'freeze', 'round', 'win', 'slowN', 'slowC', 'part', 'cx', 'last', 'last2', 'spl', 'gate'];
const EK = ['k', 'o', 'x', 'y', 'z', 'vx', 'vy', 'vz', 't', 'a', 'b', 'on'];
export const NENT = 10;

const newF = () => { const f = {}; for (const k of FK) f[k] = 0; return f; };
const newE = () => { const e = {}; for (const k of EK) e[k] = 0; return e; };

export function newState() { const s = {}; for (const k of SK) s[k] = 0; s.p = [newF(), newF()]; s.e = Array.from({ length: NENT }, newE); return s; }
export function copyState(d, s) {
  for (let i = 0; i < SK.length; i++) d[SK[i]] = s[SK[i]];
  for (let j = 0; j < 2; j++) { const a = d.p[j], b = s.p[j]; for (let i = 0; i < FK.length; i++) a[FK[i]] = b[FK[i]]; }
  for (let j = 0; j < NENT; j++) { const a = d.e[j], b = s.e[j]; for (let i = 0; i < EK.length; i++) a[EK[i]] = b[EK[i]]; }
  return d;
}
export function checksum(s) {
  let h = 2166136261; const add = (v) => { h ^= floor(v * 4096) | 0; h = Math.imul(h, 16777619); };
  for (const k of SK) add(s[k]); for (const p of s.p) { add(p.x); add(p.z); add(p.y); add(p.hp); add(p.act); add(p.t); add(p.mv); add(p.stun); add(p.cd); } for (const e of s.e) { add(e.k); add(e.x); add(e.t); }
  return h >>> 0;
}

// env: { ch: [fighter data, fighter data], stage: {half, depth, ...}, rounds, time, train }
export class Sim {
  constructor(env) { this.env = { rounds: 3, time: 60, intro: 1, ...env }; this.S = newState(); this.ev = []; this.loud = true; this.reset(); }

  emit(k, o) { if (this.loud) { o = o || {}; o.k = k; o.f = this.S.f; this.ev.push(o); } }
  ch(f) { return this.env.ch[f === this.S.p[0] ? 0 : 1]; }
  ix(f) { return f === this.S.p[0] ? 0 : 1; }
  opp(f) { return f === this.S.p[0] ? this.S.p[1] : this.S.p[0]; }
  get half() { const g = this.env.stage; return this.S.part && g.half2 ? g.half2 : g.half; }

  reset() { const s = this.S; s.round = 0; s.f = 0; s.part = 0; s.p[0].wins = s.p[1].wins = 0; this.newRound(true); }

  newRound(first) {
    const s = this.S; const { env } = this;
    for (let i = 0; i < 2; i++) {
      const f = s.p[i]; const w = f.wins; for (const k of FK) f[k] = 0;
      f.wins = w; f.x = i ? 1.1 : -1.1; f.side = i ? -1 : 1; f.fx = f.side; f.hp = env.ch[i].hp; f.mv = -1; f.nxt = -1; f.net = 0; f.fT = f.bT = f.dT = 99; f.ssT = f.dshT = 99; f.bF = f.bH = f.bW = f.bG = f.bS = f.bX = 99; f.act = first && env.intro ? A.INTRO : A.IDLE;
    }
    for (const e of s.e) for (const k of EK) e[k] = 0;
    s.round++; s.time = env.time * 60; s.freeze = 0; s.win = -1; s.slowN = 0; s.slowC = 0; s.cx = 0; s.spl = 0; s.gate = 0;
    s.ph = first && env.intro ? PH.INTRO : PH.READY; s.pt = 0;
    s.last = s.p[0].wins === env.rounds - 1 || s.p[1].wins === env.rounds - 1 ? 1 : 0;
    if (s.part) { for (const f of s.p) f.x += s.part * 0; }
    this.emit('round', { n: s.round, last: s.last });
  }

  // ---- one step
  step(i0, i1) {
    const s = this.S; s.f++;
    const raw = [i0, i1];
    for (let i = 0; i < 2; i++) this.read(s.p[i], raw[i]);
    if (s.freeze > 0) { s.freeze--; return; }
    if (s.slowN > 1) { s.slowC++; if (s.slowC < s.slowN) return; s.slowC = 0; }
    this.phase();
    if (s.ph === PH.MATCH && s.pt > 1) { this.anim(); return; }
    const a = s.p[0], b = s.p[1];
    // who is free turns to the other first, so both see the same picture
    for (const f of s.p) { const o = this.opp(f); if (this.canTurn(f)) this.face(f, o, 1); }
    this.act(a, b); this.act(b, a);
    this.move(a, b); this.move(b, a); this.unwind(a, b); this.collide(a, b); this.ahead(a, b); this.ahead(b, a);
    const ha = this.scan(a, b), hb = this.scan(b, a);
    if (ha) this.land(a, b, ha); if (hb) this.land(b, a, hb);
    entStep(this);
    if (s.ph === PH.FIGHT) this.after();
  }

  anim() { for (const f of this.S.p) f.t++; }

  read(f, inp) {
    f.pinp = f.inp; f.inp = inp; const d = inp & ~f.pinp; const s = this.S;
    const st = s.freeze > 0 ? 0 : 1; f.bF += st; f.bH += st; f.bW += st; f.bG += st; f.bS += st; f.bX += st; f.fT += st; f.bT += st; f.dT += st;
    if (d & BTN.F) f.bF = 0; if (d & BTN.H) f.bH = 0; if (d & BTN.W) f.bW = 0; if (d & BTN.G) f.bG = 0; if (d & BTN.S) f.bS = 0; if (d & BTN.X) f.bX = 0;
    if (f.net > 0 && (d & (BTN.F | BTN.H | BTN.W | BTN.L | BTN.R))) f.net = max(0, f.net - 5);
  }
  fwd(f) { return (f.inp & (f.side > 0 ? BTN.R : BTN.L)) && !(f.inp & (f.side > 0 ? BTN.L : BTN.R)); }
  back(f) { return (f.inp & (f.side > 0 ? BTN.L : BTN.R)) && !(f.inp & (f.side > 0 ? BTN.R : BTN.L)); }
  tap(f, m) { return (f.inp & m) && !(f.pinp & m); }
  tapF(f) { return this.tap(f, f.side > 0 ? BTN.R : BTN.L); }
  tapB(f) { return this.tap(f, f.side > 0 ? BTN.L : BTN.R); }

  canTurn(f) { const a = f.act; return a <= A.RISE || a === A.RUN || a === A.BLOCK || a === A.CBLOCK || (a === A.GETUP && f.t > 10) || a === A.STEPU || a === A.STEPD || a === A.BREAK; }
  face(f, o, k) {
    let dx = o.x - f.x, dz = o.z - f.z; const l = sqrt(dx * dx + dz * dz); if (l < 0.02) return; dx /= l; dz /= l;
    if (dx * dx < 0.2) { const q = dx < 0 || (dx === 0 && f.side < 0) ? -1 : 1; dx = q * 0.45; dz = dz < 0 ? -0.893 : 0.893; }
    const sd = dx < 0 ? -1 : 1;
    if (sd !== f.side) { f.side = sd; f.fx = dx; f.fz = dz; return; }
    f.fx += (dx - f.fx) * k; f.fz += (dz - f.fz) * k; const m = sqrt(f.fx * f.fx + f.fz * f.fz) || 1; f.fx /= m; f.fz /= m;
  }
  // local (x forward, z toward the camera side) -> world
  wx(f, x, z) { return f.x + f.fx * x - f.fz * f.side * z; }
  wz(f, x, z) { return f.z + f.fz * x + f.fx * f.side * z; }

  set(f, act, stun = 0) { f.act = act; f.t = 0; f.stun = stun; f.mv = -1; f.nxt = -1; f.hit = 0; f.conn = 0; }
  crouching(f) { return f.act === A.CROUCH ? f.cr >= 4 : f.act === A.CBLOCK || (f.act === A.HURT && f.low === 1) || (f.act === A.RISE && f.t < 3); }
  airborne(f) { return f.act === A.AIR || f.y > 0.02; }
  free(f) { return f.act <= A.RISE; }

  phase() {
    const s = this.S; const { env } = this; s.pt++;
    if (s.ph === PH.INTRO) { const sk = s.p[0].inp & ~s.p[0].pinp & 0x7f0 || s.p[1].inp & ~s.p[1].pinp & 0x7f0; const n = env.introLen || 230; if (s.pt >= n || (sk && s.pt > 20 && !env.net)) { s.ph = PH.READY; s.pt = 0; for (const f of s.p) this.set(f, A.IDLE); } return; }
    if (s.ph === PH.READY) { if (s.pt === 1) this.emit('ready', { n: s.round, last: s.last }); if (s.pt >= (env.readyLen || 80)) { s.ph = PH.FIGHT; s.pt = 0; this.emit('fight'); } return; }
    if (s.ph === PH.FIGHT) { if (!env.train) { s.time--; if (s.time % 60 === 0 && s.time <= 600 && s.time > 0) this.emit('tick', { n: s.time / 60 }); } return; }
    if (s.ph === PH.KO) {
      if (s.pt === 26) s.slowN = 0;
      if (s.pt === 100) { for (let i = 0; i < 2; i++) { const f = s.p[i]; if (s.win === i || s.win === 2) { if (this.free(f) || f.act === A.ATK || f.act === A.BDASH || f.t > 150) { this.set(f, s.win === 2 ? A.IDLE : A.WIN); if (s.win !== 2) this.emit('win', { who: i, match: f.wins >= env.rounds ? 1 : 0 }); } else s.pt--; } } }
      if (s.pt >= 290 || (s.pt > 160 && !env.net && ((s.p[0].inp & ~s.p[0].pinp) & 0x7f0 || (s.p[1].inp & ~s.p[1].pinp) & 0x7f0))) {
        if (s.p[0].wins >= env.rounds || s.p[1].wins >= env.rounds) { s.ph = PH.MATCH; s.pt = 0; const w = s.p[0].wins >= env.rounds ? 0 : 1; s.win = w; this.emit('match', { who: w }); } else this.newRound(false);
      }
    }
    if (s.ph === PH.BREAK) { if (s.pt === 34) { const i = s.p[0].act === A.AIR && (s.gate === 1 ? s.p[0].x > s.p[1].x : s.p[0].x < s.p[1].x) ? 0 : 1; this.below(s.p[i], s.p[1 - i], s.gate === 1 ? 1 : -1); } if (s.pt >= 120) { s.ph = PH.FIGHT; s.pt = 0; } }
  }

  // ---- what a fighter does this step
  act(f, o) {
    const s = this.S; const c = this.ch(f); f.t++;
    if (f.cd > 0) f.cd--; if (f.inv > 0) f.inv--; if (f.ssT < 99) f.ssT++; if (f.dshT < 99) f.dshT++; if (f.ris > 0) f.ris--; if (f.slow > 0) f.slow--; if (f.ink > 0) f.ink--; if (f.wsh > 0) f.wsh--;
    if (f.net > 0 && f.act !== A.THROWN) { f.net--; if (f.net === 0) this.emit('netoff', { who: this.ix(f) }); }
    const go = s.ph === PH.FIGHT || s.ph === PH.KO; const a = f.act;
    if (this.tapF(f)) { f.wasB = f.fT < 14 ? 1 : 0; f.fT = 0; } if (this.tapB(f)) { f.wasB = f.bT < 14 ? 2 : 0; f.bT = 0; }
    if (a === A.INTRO || a === A.WIN || a === A.LOSE) return;
    if (a <= A.RISE) { if (go && s.ph === PH.FIGHT) this.freeAct(f, o); else { this.set0(f, A.IDLE); f.cr = 0; } return; }
    switch (a) {
      case A.DASH:
        if (this.guardNow(f) && f.t > 3) { this.set(f, A.IDLE); return; }
        if (f.t >= 5 && this.command(f, o)) return;
        if (f.t >= c.dash.len) { if (this.fwd(f) && s.ph === PH.FIGHT) this.set(f, A.RUN); else this.set(f, A.IDLE); f.dshT = 0; }
        break;
      case A.RUN: f.dshT = 0; if (this.command(f, o)) return; if (!this.fwd(f) || abs(o.x - f.x) < 0.95 || s.ph !== PH.FIGHT) this.set(f, A.IDLE); break;
      case A.BDASH: if (f.t >= 9 && this.command(f, o)) return; if (f.t >= c.bdash.len) this.set(f, A.IDLE); break;
      case A.STEPU: case A.STEPD: f.ssT = 0; if (f.t >= 7 && this.command(f, o)) return; if (f.t >= 9 && (this.back(f) || (f.inp & BTN.D))) { this.set(f, A.IDLE); f.ssT = 1; return; } if (f.t >= c.step.len) this.set(f, A.IDLE); break;
      case A.ATK: this.attack(f, o, c); break;
      case A.THROW: this.throwing(f, o, c); break;
      case A.THROWN: case A.VICTIM: break;
      case A.CINE: this.cine(f, o, c); break;
      case A.BLOCK: case A.CBLOCK: if (f.t >= f.stun) { this.set(f, a === A.CBLOCK ? A.CROUCH : A.IDLE); if (a === A.CBLOCK) f.cr = 10; this.freeAct(f, o); } break;
      case A.HURT: if (f.t >= f.stun) { if (f.hk === HK.CR) { this.set(f, A.DOWN); f.stun = 26; f.gk = 1; } else { f.cmb = 0; f.cdmg = 0; const low = f.low; this.set(f, low ? A.CROUCH : A.IDLE); if (low) f.cr = 10; this.freeAct(f, o); } } break;
      case A.BREAK: if (f.t >= f.stun) this.set(f, A.IDLE); break;
      case A.CAUGHT: if (f.t >= f.stun) { f.cmb = 0; f.cdmg = 0; this.set(f, A.IDLE); f.inv = 12; } break;
      case A.SPLAT: if (f.t > 8 && f.y > 0) f.y = max(0, f.y - 0.012); if (f.t >= f.stun) { f.act = A.AIR; f.t = 0; f.hk = HK.CR; f.vx = 0; f.vz = 0; f.vy = 0; f.y = max(f.y, 0.06); f.jug = JUGMAX; } break;
      case A.DOWN: this.down(f, o); break;
      case A.GETUP: this.getup(f, o, c); break;
    }
  }
  set0(f, act) { if (f.act !== act) { f.act = act; f.t = 0; f.stun = 0; } }

  guardNow(f) { return this.back(f); }

  freeAct(f, o) {
    const c = this.ch(f); f.jug = 0; f.slam = 0; f.wall = 0; f.mv = -1;
    if (f.act !== A.HURT) { f.cmb = 0; f.cdmg = 0; }
    if (this.command(f, o)) return;
    const dn = f.inp & BTN.D; const s = this.S;
    if (f.net <= 0) {
      if (this.tap(f, BTN.U) && !dn) { this.set(f, A.STEPU); this.emit('step', { who: this.ix(f) }); return; }
      if (this.tap(f, BTN.V)) { this.set(f, A.STEPD); this.emit('step', { who: this.ix(f) }); return; }
      if (this.tap(f, BTN.D)) { if (f.dT < 13) { this.set(f, A.STEPD); this.emit('step', { who: this.ix(f) }); return; } f.dT = 0; }
      if (this.tapF(f) && f.wasB === 1 && !dn) { this.set(f, A.DASH); this.emit('dash', { who: this.ix(f), b: 0 }); return; }
      if (this.tapB(f) && f.wasB === 2 && !dn) { this.set(f, A.BDASH); this.emit('dash', { who: this.ix(f), b: 1 }); return; }
    }
    if (dn) { if (f.act !== A.CROUCH) { this.set0(f, A.CROUCH); f.cr = 0; } f.cr = min(10, f.cr + 1); return; }
    if (f.act === A.CROUCH) { this.set0(f, A.RISE); f.ris = f.cr >= 6 ? 11 : 0; f.cr = 0; return; }
    if (f.act === A.RISE && f.t < 9) return;
    if (this.fwd(f)) this.set0(f, A.WALKF); else if (this.back(f)) this.set0(f, A.WALKB); else this.set0(f, A.IDLE);
  }

  // the newest press wins; returns true when a move begins
  command(f, o) {
    const s = this.S; if (s.ph !== PH.FIGHT || f.net > 0) return false;
    const c = this.ch(f); const b = min(f.bF, f.bH, f.bW, f.bG, f.bS, f.bX); if (b > BUF) return false;
    if ((f.bX <= BUF || (f.bH <= 4 && f.bS <= 4)) && f.fury && !f.fin && c.cmd.FIN !== undefined) { this.eat(f); f.fin = 1; this.start(f, c.cmd.FIN, o); this.emit('finstart', { who: this.ix(f) }); return true; }
    if (f.bX === b && f.bX <= BUF) { f.bX = 99; return false; }
    const F = this.fwd(f), B = this.back(f), D = f.inp & BTN.D;
    if (f.bG === b) { const m = F ? c.cmd.TF : B ? c.cmd.TB : c.cmd.T; this.eat(f); this.start(f, m, o); return true; }
    if (f.bS === b) { if (f.cd > 0) { f.bS = 99; this.emit('nocd', { who: this.ix(f) }); return false; } this.eat(f); this.start(f, c.cmd.S, o); skillStart(this, f, o, c); return true; }
    const k = f.bF === b ? 'F' : f.bH === b ? 'H' : 'L'; let m;
    if (f.act === A.DASH || f.act === A.RUN || f.dshT < 5) m = c.cmd['r' + k];
    if (m === undefined && f.ris > 0 && !D) m = c.cmd['w' + k];
    if (m === undefined && f.ssT < 9 && !D) m = c.cmd['s' + k];
    if (m === undefined && D) m = c.cmd['d' + k];
    if (m === undefined && F) m = c.cmd['f' + k];
    if (m === undefined && B) m = c.cmd['b' + k];
    if (m === undefined) m = c.cmd[k];
    this.eat(f); this.start(f, m, o); return true;
  }
  eat(f) { f.bF = f.bH = f.bW = f.bG = f.bS = f.bX = 99; }

  start(f, m, o) {
    const cr = this.crouching(f); f.act = A.ATK; f.t = 0; f.mv = m; f.hit = 0; f.conn = 0; f.nxt = -1; f.stun = 0; f.ris = 0; f.ssT = 99; f.dshT = 99; f.low = cr ? 1 : 0; f.cr = 0; f.e3 = 0;
    this.emit('start', { who: this.ix(f), m });
  }

  attack(f, o, c) {
    const m = c.moves[f.mv]; const t = f.t;
    // following hits: the press may come any time after the start
    if (m.next) for (const n of m.next) {
      const age = n.b === 0 ? f.bF : n.b === 1 ? f.bH : n.b === 2 ? f.bW : n.b === 3 ? f.bG : f.bS;
      if (f.nxt < 0 && age < t && age <= 24 && t <= n.at + 6 && (!n.d || (n.d === 1 ? this.fwd(f) : n.d === 2 ? this.back(f) : f.inp & BTN.D))) { f.nxt = n.i; f.stun = n.at; if (n.b === 0) f.bF = 99; else if (n.b === 1) f.bH = 99; else if (n.b === 2) f.bW = 99; }
    }
    if (t <= 5 && f.fury && !f.fin && f.bS <= 5 && m.btn === 1 && c.cmd.FIN !== undefined) { this.eat(f); f.fin = 1; this.start(f, c.cmd.FIN, o); this.emit('finstart', { who: this.ix(f) }); return; }
    if (f.nxt >= 0 && t >= f.stun && (!m.onHit || f.conn)) { const n = f.nxt; const k = f.conn; this.start(f, n, o); f.e3 = k ? 1 : 0; this.emit('chain', { who: this.ix(f) }); this.face(f, o, 0.6); return; }
    if (t < m.i - 2) this.face(f, o, m.track ? 0.35 : t < 4 ? 0.3 : m.slack || 0.07);
    // a short lean of the step so the blow arrives where it is aimed; more when it follows a blow that landed
    if (!m.thr && m.hits.length && t < m.i0 && t > 1 && o.hid <= 0) {
      const h = m.hits[0]; const R = m.root; const n = R.length / 2 - 1; const adv = (R[min(m.i0, n) * 2] - R[min(t, n) * 2]) / 1000; const d = (o.x - f.x) * f.fx + (o.z - f.z) * f.fz; const need = d - (h.far + adv + 0.12);
      if (need > 0 && need < (f.e3 ? 0.55 : 0.16)) { const q = min(0.05, need / (m.i0 - t)); f.x += f.fx * q; f.z += f.fz * q; }
    }
    if (m.inv && t >= m.inv[0] && t <= m.inv[1]) f.inv = max(f.inv, 1);
    if (m.sk) skillStep(this, f, o, c, m, t);
    if (m.thr && t >= m.i && t < m.i + m.a && !f.conn) this.tryThrow(f, o, m);
    if (f.act !== A.ATK) return;
    if (t >= (f.conn === 1 && m.quick && o.act === A.AIR ? m.quick : m.tot)) { const k = m.endLow; this.set(f, k ? A.CROUCH : A.IDLE); if (k) f.cr = 10; f.y = 0; if (o) this.freeAct(f, o); }
  }

  tryThrow(f, o, m) {
    const dx = o.x - f.x, dz = o.z - f.z; const along = dx * f.fx + dz * f.fz; const off = abs(-dx * f.fz + dz * f.fx);
    const ok = (o.act <= A.RISE || o.act === A.DASH || o.act === A.RUN || o.act === A.BDASH || o.act === A.ATK || o.act === A.STEPU || o.act === A.STEPD) && !this.crouching(o) && o.y < 0.02 && o.inv <= 0 && !(o.act === A.ATK && this.moveOf(o).crushT && o.t < this.moveOf(o).i + 4);
    if (!ok || along > m.reach || along < 0 || off > 0.42 || o.hid > 0) return;
    if (o.act === A.ATK && this.moveOf(o).thr && !o.conn && o.t >= this.moveOf(o).i) { for (const q of [f, o]) { this.set(q, A.BREAK, 26); q.hdir = 1; } this.emit('break', { who: this.ix(o), x: (f.x + o.x) / 2, z: (f.z + o.z) / 2 }); f.pvx = -f.side * 0.055; o.pvx = -o.side * 0.055; return; }
    const ct = o.act === A.ATK && o.t < this.moveOf(o).i + 2 ? 1 : 0;
    f.act = A.THROW; f.t = 0; f.conn = 1; f.hit = 0; f.thb = ct ? 0 : m.thr.brk; f.e3 = ct;
    f.side = o.x < f.x ? -1 : 1; o.side = -f.side; o.mv = f.mv; o.act = A.THROWN; o.t = 0; o.stun = 0; o.cmb = 1; o.cdmg = 0; o.net = 0; o.bG = o.bG <= 6 && !ct ? 0 : 99; o.y = 0;
    // stand square on: straight along the floor
    f.fx = f.side * sqrt(max(0, 1 - f.fz * f.fz)); o.fx = -f.fx; o.fz = -f.fz; this.emit('grab', { who: this.ix(f), m: f.mv, ch: ct });
  }

  throwing(f, o, c) {
    const m = c.moves[f.mv]; const T = m.thr; const t = f.t; o.t = t;
    if (o.act !== A.THROWN) { this.set(f, A.IDLE); return; }
    if (t <= f.thb && o.bG < t + 7 && o.bG <= 20) { for (const q of [f, o]) { this.set(q, A.BREAK, q === f ? 28 : 24); q.hdir = q === f ? 0 : 1; q.cmb = 0; q.y = 0; } f.pvx = -f.side * 0.05; o.pvx = -o.side * 0.05; f.bG = o.bG = 99; this.emit('break', { who: this.ix(o), x: (f.x + o.x) / 2, z: (f.z + o.z) / 2 }); return; }
    for (const h of T.hits) if (t === h[0]) { this.hurt(o, f, h[1] * (f.e3 ? 1.2 : 1), 0); this.emit('hit', { who: this.ix(f), d: this.ix(o), thr: 1, x: o.x, y: 0.9 + o.y, z: o.z, pow: h[2] ?? 2, m: f.mv, dmg: h[1] }); this.S.freeze = h[2] > 2 ? 7 : 3; }
    const v = T.vic; const j = min(t, T.len) * 3; const vx = v[j] / 1000, vz = v[j + 1] / 1000, vy = v[j + 2] / 1000;
    o.x = this.wx(f, vx, vz); o.z = this.wz(f, vx, vz); o.y = vy; o.fx = -f.fx; o.fz = -f.fz; const H = this.half;
    if (abs(o.x) > H) { const d = abs(o.x) - H; const q = o.x > 0 ? -d : d; o.x += q; f.x += q; }
    if (t >= T.len) {
      const dead = o.hp <= 0; o.mv = -1; o.act = A.DOWN; o.t = 0; o.stun = T.down ?? 30; o.y = 0; o.gk = T.face ? 1 : 0; o.inv = 0; o.vx = 0;
      if (T.swap) { f.side = -f.side; f.fx = -f.fx; f.fz = -f.fz; o.side = -f.side; o.fx = -f.fx; o.fz = -f.fz; }
      this.set(f, A.IDLE); f.inv = 0; if (dead) this.kill(o, f);
    }
  }

  cine(f, o, c) {
    const m = c.moves[f.mv]; const C = m.cine; const t = f.t; o.t = t;
    for (const h of C.hits) if (t === h[0]) { this.hurt(o, f, h[1], 0); this.emit('hit', { who: this.ix(f), d: this.ix(o), cine: 1, x: o.x, y: 1 + o.y, z: o.z, pow: h[2] ?? 3, m: f.mv, dmg: h[1] }); }
    const j = min(t, C.len) * 6; const v = C.path; f.x = f.e0 + f.side * v[j] / 1000; f.z = f.e1 + v[j + 1] / 1000; f.y = v[j + 2] / 1000; o.x = f.e0 + f.side * v[j + 3] / 1000; o.z = f.e1 + v[j + 4] / 1000; o.y = v[j + 5] / 1000;
    f.fx = f.side; f.fz = 0; o.side = -f.side; o.fx = -f.side; o.fz = 0;
    if (t >= C.len) { const dead = o.hp <= 0; o.mv = -1; o.act = A.DOWN; o.t = 0; o.stun = 40; o.y = 0; o.gk = C.face ? 1 : 0; f.y = 0; if (o.x * f.side < f.x * f.side) { f.side = -f.side; f.fx = -f.fx; o.side = -f.side; o.fx = -f.fx; } this.set(f, A.IDLE); this.emit('cineend', { who: this.ix(f) }); if (dead) this.kill(o, f); }
  }

  down(f, o) {
    const s = this.S; if (f.hp <= 0) return; if (s.ph !== PH.FIGHT) { if (s.ph === PH.KO && f.t > 24) this.rise(f, GET.RISE); return; } f.stun--; if (f.t < 4) return;
    // the landing may be caught: a quick press just as the back meets the floor
    if (f.t < 9 && f.gk < 2 && f.wsh === 0 && (f.bF < 10 || f.bH < 10 || f.bG < 10 || f.bW < 10)) { this.eat(f); this.rise(f, GET.TECH); return; }
    if (f.stun > 0) return;
    if (f.bH <= BUF) { this.eat(f); this.rise(f, GET.KICKM); return; }
    if (f.bW <= BUF || f.bF <= BUF) { this.eat(f); this.rise(f, GET.KICKL); return; }
    if (f.inp & BTN.U) { this.rise(f, GET.ROLLU); return; }
    if (f.inp & BTN.V || (f.inp & BTN.D && f.t > 40)) { this.rise(f, GET.ROLLD); return; }
    if (this.back(f) || this.fwd(f) || f.t > 70 || (f.inp & 0x1f0)) this.rise(f, GET.RISE);
  }
  rise(f, k) { f.act = A.GETUP; f.t = 0; f.gk = k; f.hit = 0; f.cmb = 0; f.cdmg = 0; f.jug = 0; f.slam = 0; f.wall = 0; f.conn = 0; f.mv = -1; f.wsh = 0; f.inv = k === GET.TECH ? 20 : k === GET.RISE ? 14 : 12; this.emit('getup', { who: this.ix(f), g: k }); }
  getup(f, o, c) {
    const k = f.gk; const L = c.get[k];
    if (k === GET.TECH && f.t >= 20 && this.S.ph === PH.FIGHT && (this.back(f) || (f.inp & BTN.D))) { this.set(f, A.IDLE); this.freeAct(f, o); return; }
    if (f.t >= L.len) this.set(f, A.IDLE);
  }

  // ---- moving
  move(f, o) {
    const c = this.ch(f); const s = this.S; let lx = 0, lz = 0; const a = f.act; const sl = f.slow > 0 ? 0.62 : 1;
    if (a === A.WALKF) lx = c.walkF * sl; else if (a === A.WALKB) lx = -c.walkB * sl;
    else if (a === A.DASH) lx = this.curve(c.dash.dist, c.dash.len, f.t) * sl; else if (a === A.BDASH) lx = -this.curve(c.bdash.dist, c.bdash.len, f.t) * sl;
    else if (a === A.RUN) lx = c.run * sl; else if (a === A.STEPU || a === A.STEPD) lz = this.curve(c.step.dist, c.step.len - 5, f.t) * (a === A.STEPU ? -1 : 1) * sl;
    else if (a === A.ATK) { const m = c.moves[f.mv]; const R = m.root; const n = R.length / 2 - 1; const i = min(f.t, n), j = min(f.t - 1, n); lx = (R[i * 2] - R[j * 2]) / 1000; lz = (R[i * 2 + 1] - R[j * 2 + 1]) / 1000; if (m.stop && f.conn) lx *= 0.06; if (m.steer) lx *= this.fwd(f) ? 1.25 : this.back(f) ? 0.55 : 1; if (m.ry) f.y = m.ry[min(f.t, m.ry.length - 1)] / 1000; }
    else if (a === A.GETUP) { const G = c.get[f.gk]; lz = f.gk === GET.ROLLU ? -this.curve(0.95, G.len - 8, f.t) : f.gk === GET.ROLLD ? this.curve(0.95, G.len - 8, f.t) : 0; if (f.gk === GET.TECH) lx = -this.curve(0.7, 22, f.t); if (f.gk === GET.KICKM) lx = this.curve(0.35, 18, f.t); }
    if (lx || lz) { f.x += f.fx * lx - f.fz * f.side * lz; f.z += f.fz * lx + f.fx * f.side * lz; }
    if (f.y > 0 && a !== A.AIR && a !== A.SPLAT && a !== A.THROWN && a !== A.CINE && a !== A.VICTIM && a !== A.CAUGHT && !(a === A.ATK && c.moves[f.mv].ry)) { f.vy = min(f.vy, 0) - GRAV; f.y += f.vy; if (f.y <= 0) f.y = f.vy = 0; } // whatever stops a hop, nobody stays up there
    if (a <= A.WALKB && a > 0) f.z -= f.z * 0.012;
    // knocked along the floor
    if (f.pvx || f.pvz) { f.x += f.pvx; f.z += f.pvz; f.pvx *= 0.80; f.pvz *= 0.80; if (abs(f.pvx) < 0.001) f.pvx = 0; if (abs(f.pvz) < 0.001) f.pvz = 0; }
    if (a === A.AIR) {
      f.vy -= GRAV * (1 + 0.055 * f.jug); f.y += f.vy; f.x += f.vx; f.z += f.vz;
      if (f.y <= 0 && !(s.ph === PH.BREAK && s.pt < 34)) {
        f.y = 0; const hard = f.vy < -0.1 || f.slam === 2;
        if (f.slam === 2) { f.slam = 3; f.vy = 0.105; f.vx *= 0.35; f.vz = 0; f.y = 0.01; f.t = 0; f.hk = HK.SL; this.emit('land', { who: this.ix(f), x: f.x, z: f.z, hard: 2 }); }
        else { this.emit('land', { who: this.ix(f), x: f.x, z: f.z, hard: hard ? 1 : 0 }); f.act = A.DOWN; f.t = 0; f.stun = 22; f.gk = f.hk === HK.L2 || f.hk === HK.SP || f.hk === HK.CR ? 1 : 0; f.pvx = f.vx * 0.6; f.vx = f.vy = f.vz = 0; }
      }
    }
    if (a === A.THROWN || a === A.VICTIM || a === A.CINE) return;
    this.walls(f, o);
  }
  curve(dist, len, t) { if (t > len || len < 1) return 0; const a = (t - 1) / len, b = t / len; const e = (q) => 1 - (1 - q) * (1 - q) * (1 - q * 0.4); return dist * (e(b) - e(a)); }

  walls(f, o) {
    const g = this.env.stage; const H = this.half; const s = this.S; const d = g.depth ?? 1.5; if (s.ph === PH.BREAK && s.pt < 34 && f.act === A.AIR) return;
    if (f.z > d) f.z = d; if (f.z < -d) f.z = -d;
    let hitx = 0; if (f.x > H) { f.x = H; hitx = 1; } else if (f.x < -H) { f.x = -H; hitx = -1; }
    // a raised wall of earth holds like the edge does
    let ew = null; for (const e of s.e) if (e.k === 4 && e.on === 1 && abs(e.z - f.z) < 1.1) { const dd = f.x - e.x; if (abs(dd) < 0.36) { const from = f.x - f.vx - f.pvx * 2 < e.x ? -1 : 1; if (f.act === A.AIR || f.act === A.HURT || f.pvx) { f.x = e.x + from * 0.36; hitx = -from; ew = e; } } }
    if (!hitx) return;
    const v = f.act === A.AIR ? f.vx : f.pvx; const into = v * hitx;
    if (into > 0.034 && (f.act === A.AIR || (f.act === A.HURT && f.hpow >= 3)) && f.hp > 0) {
      const hgt = f.y;
      if (g.breaks && !ew && s.gate === 0 && s.part === 0 && f.act === A.AIR && f.hpow >= 3 && s.ph === PH.FIGHT) { this.breakWall(f, o, hitx); return; }
      if (!f.wall) { f.wall = 1; this.set(f, A.SPLAT, 46); f.y = min(hgt, 0.45); f.vx = f.vz = f.vy = 0; f.pvx = 0; f.jug = max(f.jug, 3); f.hdir = hitx; this.hurt(f, o, 6 * SCALE[min(12, f.cmb)], 1); s.spl++; this.emit('splat', { who: this.ix(f), x: f.x + hitx * 0.2, y: 1 + f.y, z: f.z, dir: hitx, ent: ew ? 1 : 0 }); if (ew) { ew.on = 2; ew.t = 0; } s.freeze = 6; } else if (f.act === A.AIR) { f.vx = -f.vx * 0.15; } else f.pvx = 0;
    } else { if (f.act === A.AIR) f.vx = 0; f.pvx = 0; }
    if (f.hp <= 0 && f.act === A.AIR && into > 0.05) { this.emit('splat', { who: this.ix(f), x: f.x + hitx * 0.2, y: 1 + f.y, z: f.z, dir: hitx, ko: 1 }); f.vx = -hitx * 0.008; }
  }
  // the railing gives way: over the edge first, and then the fight goes on below
  breakWall(f, o, dir) {
    const s = this.S; s.gate = dir > 0 ? 1 : 2; s.ph = PH.BREAK; s.pt = 0; this.hurt(f, o, 10, 1); for (const e of s.e) { for (const k in e) e[k] = 0; }
    this.emit('gate', { who: this.ix(f), dir, x: f.x, z: f.z, y: f.y }); s.freeze = 9; f.vx = dir * 0.085; f.vz = 0; f.vy = max(f.vy, 0.055); f.jug = 0; f.slam = 0; f.hk = HK.KB; f.act = A.AIR; f.t = 0; o.net = 0; if (o.act !== A.ATK) this.set(o, A.IDLE);
  }
  below(f, o, dir) {
    const s = this.S; s.part = 1; for (const q of s.p) { q.hid = 0; q.net = 0; q.pvx = q.pvz = 0; }
    f.x = dir * 0.6; f.z = 0; f.act = A.AIR; f.t = 0; f.y = 3.4; f.vy = -0.02; f.vx = dir * 0.004; f.vz = 0; f.jug = JUGMAX; f.slam = 0; f.hk = HK.KB; this.set(o, A.IDLE); o.x = f.x - dir * 1.9; o.z = 0; o.y = 0; o.side = dir; o.fx = dir; o.fz = 0; f.side = -dir; f.fx = -dir; f.fz = 0; this.emit('below', { who: this.ix(f), dir });
  }

  // the pair turns slowly back to a clean side view; everything about them turns together, so nothing between them changes
  unwind(a, b) {
    const no = (f) => f.act === A.THROW || f.act === A.THROWN || f.act === A.CINE || f.act === A.VICTIM || f.hid > 0; if (no(a) || no(b)) return; const dx = b.x - a.x, dz = b.z - a.z; const ax = abs(dx), az = abs(dz); if (az < 0.02 || ax + az < 0.3) return;
    const w = az > 1.05 * ax ? 0.055 : az > 0.10 * ax ? 0.009 : 0.004 * az / (0.10 * ax + 1e-6); const s = (dx < 0 ? -w : w) * (dz < 0 ? -1 : 1); const c = sqrt(1 - s * s); const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
    const rot = (o, i, j) => { const x = o[i], z = o[j]; o[i] = x * c + z * s; o[j] = z * c - x * s; }; for (const f of [a, b]) { f.x -= mx; f.z -= mz; rot(f, 'x', 'z'); f.x += mx; f.z += mz; rot(f, 'fx', 'fz'); rot(f, 'vx', 'vz'); rot(f, 'pvx', 'pvz'); }
  }

  // a blow on its way never carries its owner past the other body
  ahead(f, o) {
    if (f.act !== A.ATK || f.hid > 0 || o.hid > 0 || o.act === A.DOWN || o.y > 0.9 || f.conn) return; const m = this.moveOf(f); if (m.thr || !m.hits.length || f.t > m.i0 + m.hits[0].a) return;
    const d = (o.x - f.x) * f.fx + (o.z - f.z) * f.fz; if (d >= 0.16 || d < -0.45 || abs((o.x - f.x) * f.fz - (o.z - f.z) * f.fx) > 0.4) return; const q = min(0.16 - d, 0.2), H = this.half; f.x = max(-H, min(H, f.x - f.fx * q)); f.z -= f.fz * q;
  }

  collide(a, b) {
    const no = (f) => f.act === A.THROW || f.act === A.THROWN || f.act === A.CINE || f.act === A.VICTIM || f.y > 0.75 || f.hid > 0; if (no(a) || no(b)) return;
    const down = a.act === A.DOWN || b.act === A.DOWN; let D = down ? 0.55 : MIND; for (const f of [a, b]) if (f.act === A.ATK) { const n = this.moveOf(f).near; if (n && f.t < this.moveOf(f).i0 + 16) D = min(D, n); } let dx = b.x - a.x, dz = b.z - a.z; let l = sqrt(dx * dx + dz * dz); if (l >= D) return; if (l < 1e-4) { dx = a.side; dz = 0; l = 1; }
    let ux = dx / l, uz = dz / l; if (abs(ux) < 0.75) { ux = (b.x === a.x ? a.side : dx > 0 ? 1 : -1) * 0.8; uz = dz > 0 ? 0.6 : -0.6; } const q = D - l > 0.09 ? 0.06 : D - l; const H = this.half; let wa = 0.5; if (abs(a.x) >= H - 0.01 && a.x * ux < 0) wa = 0; else if (abs(b.x) >= H - 0.01 && b.x * ux > 0) wa = 1; else if (a.act === A.DOWN) wa = 0.2; else if (b.act === A.DOWN) wa = 0.8;
    a.x -= ux * q * wa; a.z -= uz * q * wa; b.x += ux * q * (1 - wa); b.z += uz * q * (1 - wa);
  }

  moveOf(f) { return this.ch(f).moves[f.mv]; }

  // ---- does anything touch? returns the hit that does
  scan(f, o) {
    const s = this.S; if (s.ph !== PH.FIGHT) return null; let hits, t = f.t;
    if (f.act === A.ATK) hits = this.moveOf(f).hits; else if (f.act === A.GETUP && f.gk >= GET.KICKM && f.gk <= GET.KICKL) hits = this.ch(f).get[f.gk].hits; else return null;
    if (!hits) return null;
    for (let i = 0; i < hits.length; i++) {
      const h = hits[i]; if (t < h.i || t >= h.i + h.a || (f.hit >> i) & 1) continue;
      const p = this.touch(f, o, h.caps[t - h.i], h); if (p) return { h, i, p, m: f.act === A.ATK ? this.moveOf(f) : this.ch(f).get[f.gk], mv: f.mv };
    }
    return null;
  }
  // body of the one being hit: an upright line with some width
  body(o) {
    const c = this.ch(o); let y0 = 0.1, y1 = 1.62, r = 0.21, ox = 0.02;
    if (o.act === A.AIR) { y0 = o.y + 0.12; y1 = o.y + 0.75; r = 0.34; } else if (o.act === A.DOWN) { y0 = 0.08; y1 = 0.26; r = 0.42; } else if (this.crouching(o)) { y1 = 1.18; r = 0.24; } else if (o.act === A.SPLAT) { y0 = o.y; y1 = o.y + 1.5; r = 0.26; } else { y0 += o.y; y1 += o.y; }
    if (o.act === A.ATK) { const m = this.moveOf(o); const q = min(o.t, m.lean ? m.lean.length - 1 : 0); if (m.lean) ox = m.lean[q] / 1000; if (m.crH && o.t >= m.crH[0] && o.t <= m.crH[1]) y1 = min(y1, 1.12); }
    return { y0, y1, r: r * (c.wide ?? 1), x: this.wx(o, ox, 0), z: this.wz(o, ox, 0) };
  }
  touch(f, o, caps, h) {
    const B = this.body(o); let best = null; let bd = 1e9; const pad = h.wide ?? 0;
    for (let k = 0; k + 6 < caps.length + 0; k += 7) {
      const ax = this.wx(f, caps[k] / 1000, caps[k + 2] / 1000), az = this.wz(f, caps[k] / 1000, caps[k + 2] / 1000), ay = caps[k + 1] / 1000, bx = this.wx(f, caps[k + 3] / 1000, caps[k + 5] / 1000), bz = this.wz(f, caps[k + 3] / 1000, caps[k + 5] / 1000), by = caps[k + 4] / 1000; const r = caps[k + 6] / 1000 + pad;
      // closest approach on the floor plan (height is judged by high, mid, low)
      const dx = bx - ax, dz = bz - az; const L = dx * dx + dz * dz; let u = L > 1e-6 ? ((B.x - ax) * dx + (B.z - az) * dz) / L : 0; u = u < 0 ? 0 : u > 1 ? 1 : u;
      const px = ax + dx * u - B.x, pz = az + dz * u - B.z; const d = sqrt(px * px + pz * pz) - r - B.r; const y = ay + (by - ay) * u;
      let dy = 0; if (o.act === A.AIR || o.act === A.DOWN || o.y > 0.02) { dy = y < B.y0 ? B.y0 - y : y > B.y1 ? y - B.y1 : 0; if (dy > (o.act === A.DOWN ? 0.3 : 0.42)) continue; }
      if (d < 0 && d < bd) { bd = d; const l = sqrt(px * px + pz * pz) || 1; const q = min(l, B.r * 0.8) / l; best = { x: B.x + px * q, y: max(B.y0, min(B.y1 + 0.05, y)), z: B.z + pz * q, hy: y }; }
    }
    return best;
  }

  guard(o, lv) {
    if (o.net > 0 || this.S.ph !== PH.FIGHT) return 0;
    const st = o.act <= A.RISE || o.act === A.BLOCK || o.act === A.CBLOCK || (o.act === A.GETUP && o.t >= 14 && o.gk !== GET.KICKM && o.gk !== GET.KICKL); if (!st) return 0;
    const D = o.inp & BTN.D, B = this.back(o); let g = D ? 2 : B ? 1 : o.act === A.BLOCK ? 1 : o.act === A.CBLOCK ? 2 : 0; if (o.wsh > 0) g = 0;
    if (g === 1) return lv <= 1 ? 1 : 0; if (g === 2) return lv === 2 ? 2 : 0; return 0;
  }

  land(f, o, H) {
    const { h, i, p, m, mv } = H; const s = this.S; const c = this.ch(f); if (h.cine && f.act !== A.ATK) return; const wf = this.ix(f), wo = this.ix(o);
    if (o.inv > 0 || o.hid > 0 || o.act === A.THROWN || o.act === A.VICTIM || o.act === A.CINE || o.act === A.THROW) return;
    const air = this.airborne(o); const om = o.act === A.ATK ? this.moveOf(o) : null;
    if (o.act === A.GETUP && o.t < 10) return;
    if (!air && o.act !== A.DOWN) {
      if (h.lv === 0 && (this.crouching(o) || (om && om.crH && o.t >= om.crH[0] && o.t <= om.crH[1]))) return;
      if (h.lv === 2 && om && om.crL && o.t >= om.crL[0] && o.t <= om.crL[1]) return;
      if (h.lv === 2 && o.act === A.SPLAT) return;
    }
    if (o.act === A.DOWN && (!(h.gnd || h.lv === 2) || o.hp <= 0 || o.t < 6 || o.wsh > 0)) return;
    if (o.act === A.AIR && (o.jug >= JUGMAX || (h.lv === 0 && o.y < 0.16) || (h.lv === 2 && o.y > 0.5))) return;
    f.hit |= 1 << i; const same = f.conn === 0; const pow = h.pow;
    if (om && om.ctr && counterHit(this, o, f, om, h, p)) return;
    if (om && om.arm && o.t >= om.arm[0] && o.t <= om.arm[1] && h.lv !== 2 && !h.unb) { this.hurt(o, f, h.d * 0.7, 1); s.freeze = 7; f.conn = 1; this.emit('armor', { who: wo, x: p.x, y: p.y, z: p.z }); return; }
    const g = h.unb ? 0 : this.guard(o, h.lv); const rem = m.tot - m.i0; const push = h.push;
    const nx = f.fx, nz = f.fz;
    if (g) {
      const st = max(6, rem + h.ob); this.set(o, g === 2 ? A.CBLOCK : A.BLOCK, st); o.hpow = pow; o.hdir = h.dir; o.pvx = nx * push * 0.20; o.pvz = nz * push * 0.20; if (abs(o.x) >= this.half - 0.02) f.pvx = -nx * push * 0.16; f.conn = max(f.conn, 2); s.freeze = pow >= 3 ? 5 : 3;
      if (h.chip) this.hurt(o, f, min(h.d * h.chip, o.hp - 1), 1);
      this.emit('block', { who: wf, d: wo, x: p.x, y: p.y, z: p.z, pow, lv: h.lv, m: mv, adv: h.ob, wpn: h.wpn }); return;
    }
    const start = om && o.t < om.i0 + (om.a0 ?? 2); const ctr = start ? 1 : 0; const pun = om && !start ? 1 : 0; const ground = o.act === A.DOWN;
    const jug = air || ground || o.act === A.SPLAT || (o.act === A.HURT && o.hk === HK.CR); if (jug) o.jug++;
    const n = o.cmb; o.cmb++; let d = h.d * (jug || n > 3 ? SCALE[min(12, n)] : 1) * (ctr ? 1.2 : 1) * (f.fury ? 1.1 : 1); if (ground) d *= 0.6; if (h.pun && (pun || ctr)) d *= h.pun; d = max(1, floor(d + 0.5));
    f.conn = 1; this.hurt(o, f, d, 0); if (f.cd > 0) f.cd = max(0, f.cd - 12);
    let k = ctr && h.chk !== undefined ? h.chk : h.k; const ko = o.hp <= 0; let vx = h.vx, vy = h.vy;
    o.hpow = pow; o.hdir = h.dir; o.htx = p.y; o.net = 0; o.nxt = -1; const kb = ctr ? 1 : 0;
    s.freeze = ko ? 14 : pow >= 4 ? 11 : pow === 3 ? 8 : pow === 2 ? 5 : 3; if (ctr) s.freeze += 3;
    const adv = ctr ? h.ch : h.oh; let st = rem + adv + (f.act === A.ATK ? 0 : 0);
    if (h.cine && !air && !ground) { this.beginCine(f, o, c); this.emit('cine', { who: wf }); return; }
    this.emit('hit', { who: wf, d: wo, x: p.x, y: o.act === A.AIR ? p.hy ?? p.y : p.y, z: p.z, pow, lv: h.lv, kind: k, ctr, pun, jug: jug ? o.jug : 0, m: mv, dmg: d, adv, ko: ko ? 1 : 0, wpn: h.wpn, dir: h.dir, n: o.cmb, tot: o.cdmg, nx, nz });
    if (ko) { this.kill(o, f, h, nx, nz); return; }
    if (ground) { o.act = A.DOWN; o.t = 6; o.stun = max(o.stun, 16); o.wsh = 250; o.pvx = nx * 0.03; o.pvz = nz * 0.03; return; }
    if (o.act === A.SPLAT && k !== HK.KB && o.jug < JUGMAX) { o.t = 0; o.stun = max(14, 34 - o.jug * 4); o.wall = 2; return; }
    if (air || (o.act === A.HURT && o.hk === HK.CR)) {
      this.set(o, A.AIR); o.y = max(o.y, 0.12); const sl = h.slam && !o.slam; const q = max(0.050, (h.jy ?? 0.104) - 0.0048 * o.jug);
      if (sl) { o.slam = 2; o.vy = -0.16; o.vx = nx * 0.02; o.vz = nz * 0.02; o.hk = HK.SL; } else { o.vy = q; const w = h.jx ?? 0.024; o.vx = nx * w; o.vz = nz * w; o.hk = k === HK.KB || pow >= 4 ? HK.KB : HK.LA; if (k === HK.KB) { o.vx = nx * max(w, vx || 0.075); o.vz = nz * max(w, vx || 0.075); o.vy = 0.075; } }
      return;
    }
    const lo = this.crouching(o);
    if (k === HK.LA || k === HK.KB || k === HK.L2 || k === HK.SP || k === HK.DN) {
      this.set(o, A.AIR); o.hk = k; o.y = 0.03; o.jug = o.jug || (k === HK.LA ? 0 : 4); const e = k === HK.LA ? [0.160, 0.011] : k === HK.KB ? [0.084, 0.082] : k === HK.L2 ? [0.068, 0.018] : k === HK.SP ? [0.078, 0.045] : [0.02, 0.01];
      if (k !== HK.LA) o.jug = max(o.jug, 5); o.vy = vy ?? e[0]; const w = vx ?? e[1]; o.vx = nx * w; o.vz = nz * w; return;
    }
    if (n > 0 && (k === HK.ST || k === HK.CR)) k = HK.G2; // a stagger or a crumple only once in a string
    if (n > 2) st -= (n - 2) * 3; if (k === HK.CR) st = 58; if (k === HK.ST) st = max(st, 40);
    this.set(o, A.HURT, max(8, st)); o.hk = k; o.low = lo && h.lv === 2 ? 1 : 0; o.cr = 0; o.pvx = nx * push * 0.22; o.pvz = nz * push * 0.22; if (abs(o.x) >= this.half - 0.02) f.pvx = -nx * push * 0.16;
  }

  beginCine(f, o, c) {
    const m = c.moves[f.mv]; const s = this.S; f.act = A.CINE; f.t = 0; o.act = A.VICTIM; o.mv = f.mv; o.t = 0; o.net = 0; const R = m.cine.room; const H = this.half; let x = f.x; const a = x + f.side * R[1], b = x + f.side * R[0]; const hi = max(a, b, x), lo = min(a, b, x); if (hi > H) x -= hi - H; if (lo < -H) x += -H - lo;
    f.e0 = x; f.e1 = f.z * 0.4; f.pvx = o.pvx = f.pvz = o.pvz = 0; s.freeze = 10; for (const e of s.e) if (e.k === 5 || e.k === 4) e.on = e.k === 4 ? 2 : 0;
  }

  hurt(o, f, d, quiet) {
    const s = this.S; if (this.env.train && this.env.train.hp) { o.cdmg += d; o.hp = max(o.hp - d, 1); if (this.env.train.fury) o.fury = 1; return; }
    if (s.ph !== PH.FIGHT && s.ph !== PH.BREAK) return; o.hp = max(0, o.hp - d); o.cdmg += d; const c = this.ch(o);
    if (!o.fury && o.hp > 0 && o.hp <= c.hp * FURY_AT) { o.fury = 1; this.emit('fury', { who: this.ix(o) }); }
    if (quiet && o.hp <= 0) o.hp = 1;
  }
  kill(o, f, h, nx = 0, nz = 0) {
    const s = this.S; if (s.ph !== PH.FIGHT) return; const both = f && f.hp <= 0;
    if (h) { this.set(o, A.AIR); o.hk = h.k === HK.LA || h.k === HK.L2 ? h.k : h.pow >= 3 ? HK.KB : HK.SP; o.y = max(o.y, 0.03); o.vy = h.k === HK.LA ? 0.17 : 0.105; const v = h.pow >= 3 ? 0.07 : 0.045; o.vx = nx * v; o.vz = nz * v; o.jug = JUGMAX; }
    s.ph = PH.KO; s.pt = 0; s.slowN = 3; s.slowC = 0; s.win = both ? 2 : this.ix(f); if (both) { s.p[0].wins = min(s.p[0].wins + 1, this.env.rounds - (s.p[0].wins === s.p[1].wins ? 1 : 0)); s.p[1].wins = min(s.p[1].wins + 1, this.env.rounds - (s.p[0].wins >= this.env.rounds ? 1 : 0)); } else f.wins++;
    this.emit('ko', { who: s.win, x: o.x, z: o.z, perfect: !both && f.hp >= this.ch(f).hp ? 1 : 0, match: s.p[0].wins >= this.env.rounds || s.p[1].wins >= this.env.rounds ? 1 : 0 });
  }

  after() {
    const s = this.S; const [a, b] = s.p; const { env } = this;
    if (s.time <= 0 && !env.train) { // time: the healthier one takes the round
      const pa = a.hp / env.ch[0].hp, pb = b.hp / env.ch[1].hp; s.ph = PH.KO; s.pt = 30; s.win = pa > pb ? 0 : pb > pa ? 1 : 2; if (s.win === 2) { if (a.wins < env.rounds - 1) a.wins++; if (b.wins < env.rounds - 1) b.wins++; } else s.p[s.win].wins++;
      this.emit('timeup', { who: s.win });
    }
    if (env.train) { // training: life comes back once the combo is over
      for (const f of s.p) if (env.train.hp && f.act <= A.RISE) { const c = this.ch(f); if (f.hp < c.hp) f.hp = min(c.hp, f.hp + 3); if (env.train.cd) f.cd = min(f.cd, 30); if (env.train.fury) { f.fury = 1; f.fin = 0; } else { f.fury = 0; } }
    }
  }
}
