// Training: a patient partner, frame numbers, what the hands did, five combos for everybody, and a first lesson for newcomers.
import { ACT as A, PH, HK, BTN as B } from './sim/sim.js';
import { Pilot } from './bot/pilot.js';
import { Bot } from './bot/bot.js';
import { combos } from './match.js';
import { el, icon } from './ui/kit.js';
import { keysOf, fr } from './moves.js';
import { keyName } from './input.js';
const HANDS = [[B.F, 'fast'], [B.H, 'heavy'], [B.W, 'low'], [B.G, 'grab'], [B.S, 'skill'], [B.X, 'finisher']];
const dirIcon = (v) => (v & B.U ? 'stepin' : v & B.V ? 'stepout' : v & B.D ? 'down' : v & B.L ? 'left' : v & B.R ? 'right' : '');
export const DUMMY = [['stand', 'Stands'], ['crouch', 'Crouches'], ['guard', 'Guards all'], ['first', 'Guards after the first hit'], ['jab', 'Strikes back'], ['step', 'Sidesteps'], ['copy', 'Copies you'], ['bot', 'Fights'] ];

// ---- the partner
export class Partner {
  constructor(F, G) { this.F = F; this.G = G; this.mode = 'stand'; this.rec = []; this.play = -1; this.p = new Pilot(F); this.n = 0; this.t = 0; }
  // S seen from fighter 1
  think(S, mine) {
    const f = S.p[1], o = S.p[0]; this.n++; const back = f.side > 0 ? B.L : B.R; const free = f.act <= A.RISE; const gap = Math.abs(o.x - f.x), fwd = f.side > 0 ? B.R : B.L; const walk = f.act === A.WALKF || f.act === A.WALKB; // far away, they come to you
    if (f.act === A.DOWN && f.stun <= 0 && f.t > 24) return back;
    switch (this.mode) {
      case 'crouch': return B.D; case 'guard': { const low = o.act === A.ATK && this.G.moves[o.mv].hits.some((h) => h.lv === 2 && h.i + h.a >= o.t); return low ? B.D | back : back; }
      case 'first': if (o.act === A.ATK || f.act === A.HURT) { this.g = 34; } if (f.act === A.HURT || (f.act <= A.RISE && this.hitOnce)) { this.hitOnce = 1; const low = o.act === A.ATK && this.G.moves[o.mv].hits.some((h) => h.lv === 2 && h.i + h.a >= o.t); if (--this.g > 0) return low ? B.D | back : back; this.hitOnce = 0; } return 0;
      case 'jab': if (this.p.busy) return this.p.step(S, 1); if (free && f.t > 26 && Math.abs(o.x - f.x) < 1.7) { this.p.set([['F', 'fF', 'H'][(this.n >> 6) % 3]]); return this.p.step(S, 1); } if (f.act === A.BLOCK || f.act === A.CBLOCK) this.jb = 1; if (this.jb && free) { this.jb = 0; return B.F; } return o.act === A.ATK ? back : gap > (walk ? 1.35 : 1.6) ? fwd : 0;
      case 'slow': if (this.p.busy) return this.p.step(S, 1); if (free && f.t > 44 && Math.abs(o.x - f.x) < 1.9 && o.act <= A.RISE) { this.p.set([this.slow ?? 'H']); return this.p.step(S, 1); } return free && gap > (walk ? 1.45 : 1.8) ? fwd : 0;
      case 'low': if (this.p.busy) return this.p.step(S, 1); if (free && f.t > 50 && gap < 1.45) { this.p.set(['L']); return this.p.step(S, 1); } return free && gap > (walk ? 1.1 : 1.4) ? fwd : 0;
      case 'grab': if (this.p.busy) return this.p.step(S, 1); if (free && f.t > 50 && Math.abs(o.x - f.x) < 1.2) { this.p.set(['T']); return this.p.step(S, 1); } return free && Math.abs(o.x - f.x) > 1 ? (f.side > 0 ? B.R : B.L) : 0;
      case 'step': return free && f.t > 40 ? (this.n % 2 ? B.U : 0) : 0;
      case 'copy': { // a mirror a second and a half behind
        const m = ((mine & B.L) ? B.R : 0) | ((mine & B.R) ? B.L : 0) | (mine & ~(B.L | B.R)); this.rec.push(m); return this.rec.length > 90 ? this.rec.shift() : 0; }
      case 'bot': return (this.bot ??= new Bot(this.F, this.G, this.lv ?? 1, combos, 5)).think(S, 1);
      default: return 0;
    }
  }
}

// ---- what is on the screen in training
export class Drill {
  constructor(app, m, o) { this.app = app; this.m = m; this.F = m.ch[0]; this.partner = new Partner(m.ch[1], m.ch[0]); this.o = o; this.log = []; this.adv = null; this.show = { keys: true, frames: true }; this.k = 0; this.last = 0; }
  start(m) { m.view.low = this.o.lesson !== undefined || this.o.first ? 1 : 0; const r = m.hud.root; this.fd = el('div', 'fd'); this.kl = el('div', 'keysl'); this.box = el('div', 'lesson'); this.box.style.display = 'none'; if (this.o.first) { this.fd.style.visibility = 'hidden'; if (this.app.ui.touchy) this.kl.style.visibility = 'hidden'; } r.append(this.fd, this.kl, this.box); this.frames(); if (this.o.lesson !== undefined) this.lesson(this.o.lesson); else if (this.o.first) this.firstLesson(); }
  input(m, go) { const I = go[0]; const c = I; if (c !== this.last) { this.last = c; this.log.unshift([c, 0]); if (this.log.length > 9) this.log.pop(); this.dirty = 1; } else if (this.log[0]) this.log[0][1]++; if (m.sim.S.ph === PH.FIGHT) go[1] = this.partner.think(m.sim.S, I); }
  step(m) { this.measure(m); this.check(m); }
  // who can move first, and by how much
  measure(m) {
    const S = m.sim.S; if (S.freeze > 0) return; const f = S.p[0], o = S.p[1]; const fb = f.act === A.ATK, ob = o.act === A.BLOCK || o.act === A.CBLOCK || o.act === A.HURT; if (this.wait && !fb && !ob) { if (this.fa !== undefined && this.oa !== undefined) { this.adv = this.oa - this.fa; this.dirty = 2; } this.wait = 0; } if (ob && fb) { this.wait = 1; this.fa = this.oa = undefined; } if (this.wait) { if (!fb && this.fa === undefined) this.fa = S.f; if (!ob && this.oa === undefined) this.oa = S.f; if (o.act === A.AIR || o.act === A.DOWN) { this.wait = 0; this.adv = 'down'; this.dirty = 2; } } }
  frames() { const v = this.mv; const L = ['High', 'Mid', 'Low']; const a = this.adv; const h = v?.hits[0]; this.fd.style.display = this.show.frames ? '' : 'none'; this.fd.innerHTML = v ? `<span>${v.nm ?? ''}</span><span>${v.thr ? 'Throw' : h ? L[h.lv] : ''}</span><span>Starts<b>${v.i0}</b></span><span>Damage<b>${this.dmg ?? (h ? h.d : '')}</b></span><span>You<b class="${a === null ? '' : a === 'down' || a >= 0 ? 'pos' : 'neg'}">${a === null ? '...' : a === 'down' ? 'floor them' : fr(a)}</b></span>` : '<span>Strike, and the numbers show here</span>'; }
  keys() { this.kl.style.display = this.show.keys ? '' : 'none'; this.kl.innerHTML = this.log.filter((q) => q[0]).slice(0, 8).map(([v, n]) => `<div><em>${Math.min(99, n + 1)}</em>${dirIcon(v) ? icon(dirIcon(v)) : ''}${HANDS.filter((h) => v & h[0]).map((h) => icon(h[1] === 'skill' ? this.F.id : h[1])).join('')}</div>`).join(''); }
  paint() { if (this.dirty) { if (this.dirty === 2) this.frames(); this.keys(); this.dirty = 0; } }
  event(e, m) {
    if (e.k === 'start' && e.who === 0) { this.mv = this.F.moves[e.m]; this.adv = null; this.dmg = null; this.dirty = 2; if (this.task?.start) this.task.start(e, m); }
    if (e.k === 'hit' && e.who === 0) { this.dmg = m.sim.S.p[1].cdmg; this.dirty = 2; this.combo(e, m); } if (this.task?.on?.(e, m)) this.done(); if (e.k === 'round') { this.partner.rec.length = 0; }
  }
  check(m) { this.paint(); if (this.task?.when?.(m)) this.done(); if (this.next > 0 && --this.next === 0) this.after(); if (this.back > 0 && --this.back === 0) this.place(); }

  // ---- five combos
  static lessons(F) { return lessonsFor(F); }
  lesson(i) { this.m.view.low = 1; const L = lessonsFor(this.F); this.li = i; const l = this.L = L[i]; this.k = 0; this.times = 0; this.partner.mode = l.dummy; this.partner.slow = l.slow; this.place(); this.draw(); }
  place() { const S = this.m.sim.S; const w = this.L?.wall; const [a, b] = S.p; const x = w ? this.m.sim.half - 1.7 : -1.1; if (a.act === A.ATK) { this.back = 20; return; } a.x = x; b.x = w ? this.m.sim.half - 0.5 : 1.0; a.z = b.z = 0; for (const f of S.p) { f.hp = this.m.sim.ch(f).hp; this.m.sim.set(f, A.IDLE); f.y = 0; f.vx = f.vy = f.vz = f.pvx = f.pvz = 0; f.cd = 0; f.net = 0; f.cmb = 0; f.cdmg = 0; f.inv = 0; } a.side = 1; b.side = -1; a.fx = 1; b.fx = -1; a.fz = b.fz = 0; }
  draw() { const l = this.L; const { F } = this; this.box.style.display = ''; this.box.innerHTML = `<h3>${this.li + 1}. ${l.nm}</h3><p>${l.tip}</p><div class="rr"><div class="route">${l.route.map((id, i) => `<span class="cmd ${i < this.k ? 'ok' : i === this.k ? 'now' : ''}">${pretty(F, id, l.route[i - 1])}</span>`).join('')}</div><div class="dots">${[0, 1, 2].map((i) => `<i class="${i < this.times ? 'on' : ''}"></i>`).join('')}</div></div>`; }
  combo(e, m) {
    const l = this.L; if (!l || this.next > 0) return; const id = this.F.moves[e.m].id; const n = e.n; const prev = this.k; if (n <= 1 || this.k === 0) this.k = id === l.route[0] && (!l.ctr || e.ctr) ? 1 : 0; else if (id === l.route[this.k]) this.k++; else if (id !== l.route[this.k - 1]) this.k = id === l.route[0] ? 1 : 0;
    if (this.k >= l.route.length) { this.times++; this.draw(); this.box.classList.add('good'); this.app.snd.p('ui_ok', { v: 1 }); this.next = 70; void m; return; } if (prev !== this.k) this.draw();
  }
  after() { this.box.classList.remove('good'); if (this.task) { this.ti++; this.stepTo(); return; } if (this.times >= 3) { this.app.save.lessons ??= {}; const k = this.F.id; this.app.save.lessons[k] = [...new Set([...(this.app.save.lessons[k] ?? []), this.li])]; this.app.keep(); if (this.li < 4) this.lesson(this.li + 1); else { this.box.innerHTML = `<h3>All five</h3><p>That is ${this.F.name}’s hand. Now use it on somebody who moves.</p>`; this.L = null; } } else { this.k = 0; this.place(); this.draw(); } }

  // ---- the first fight, for hands that never held this
  firstLesson() { const how = () => { const d = this.app.input.last; const K = this.app.input.keys[0]; return d === 'touch' ? (k) => '' : d === 'pad' ? () => '' : (k) => (K[k] ? ` <small>${keyName(K[k])}</small>` : ''); }; const b = (k) => `<span class="cmd now">${icon(k === 'skill' ? this.F.id : k)}${how()({ right: 'right', left: 'left', down: 'crouch', stepin: 'in', stepout: 'out' }[k] ?? k)}</span>`; const F = this.F; const P = this.partner;
    const hitBy = (test) => (e) => e.k === 'hit' && e.who === 0 && test(e, F.moves[e.m]); let c = 0;
    this.tasks = [
      { h: 'Walk', p: 'Go to them, then come back.', keys: () => b('right') + b('left'), mode: 'stand', init: () => { c = 0; }, when: (m) => { const f = m.sim.S.p[0]; if (f.act === A.WALKF) c |= 1; if (f.act === A.WALKB) c |= 2; return c === 3; } },
      { h: 'Fast', p: 'Press Fast three times. It becomes a combo.', keys: () => b('fast') + b('fast') + b('fast'), mode: 'stand', on: hitBy((e, m) => /3$/.test(m.id) || e.n >= 3) },
      { h: 'Heavy, with a direction', p: 'A direction changes the move. Try forward and Heavy.', keys: () => b('right') + b('heavy'), mode: 'stand', on: hitBy((e, m) => m.id === 'fH') },
      { h: 'Guard', p: 'Hold back and let three blows die on your guard.', keys: () => b('left'), mode: 'jab', init: () => { c = 0; }, on: (e) => e.k === 'block' && e.who === 1 && ++c >= 3 },
      { h: 'Guard low', p: 'Low blows go under. Crouch and hold back.', keys: () => b('down') + b('left'), mode: 'low', init: () => { c = 0; }, on: (e) => e.k === 'block' && e.who === 1 && e.lv === 2 && ++c >= 2 },
      { h: 'Low', p: 'They guard high now. Go underneath.', keys: () => b('low'), mode: 'high', on: hitBy((e) => e.lv === 2) },
      { h: 'Sidestep', p: 'Step around a slow blow, then hit them from the side.', keys: () => b('stepin') + b('stepout'), mode: 'slow', slow: 'fH', init: () => { c = 0; }, when: (m) => { const f = m.sim.S.p[0], o = m.sim.S.p[1]; if ((f.act === A.STEPU || f.act === A.STEPD) && o.act === A.ATK) c = 90; if (c > 0) c--; return false; }, on: (e) => e.k === 'hit' && e.who === 0 && c > 0 },
      { h: 'Grab', p: 'A guard cannot stop a throw. Get close.', keys: () => b('grab'), mode: 'guard', on: (e) => e.k === 'grab' && e.who === 0 },
      { h: 'Slip out', p: 'When they grab you, press Grab at once.', keys: () => b('grab'), mode: 'grab', init: () => { c = 0; }, on: (e) => e.k === 'break' },
      { h: 'Launch', p: 'Crouch and Heavy sends them up. Hit them again before they land.', keys: () => b('down') + b('heavy') + b('fast'), mode: 'stand', on: hitBy((e) => e.jug >= 1) },
      { h: 'Your skill', p: `Only ${F.name} has this one. It needs a moment to come back.`, keys: () => b('skill'), mode: F.id === 'kalpe' ? 'jab' : 'stand', when: (m) => { const f = m.sim.S.p[0]; return f.act === A.ATK && F.moves[f.mv].sk && f.t > 24; } },
      { h: 'The finisher', p: 'Close to defeat, Fury wakes. Once a fight it opens this.', keys: () => b('finisher'), mode: 'stand', fury: 1, on: (e) => e.k === 'cineend' && e.who === 0 },
    ]; this.ti = 0; this.stepTo(); }
  stepTo() { const t = this.task = this.tasks[this.ti]; const env = this.m.sim.env.train; if (!t) { this.app.save.taught = 1; this.app.keep(); this.box.innerHTML = '<h3>That is everything</h3><p>The rest is timing. Come and fight.</p>'; this.app.taught?.(); return; } env.fury = t.fury ?? 0; if (!t.fury) this.m.sim.S.p[0].fury = 0; this.partner.mode = t.mode === 'high' ? 'highg' : t.mode; this.partner.slow = t.slow; t.init?.(); this.place(); const back = this.partner; if (t.mode === 'high') { back.mode = 'x'; const F = this.m.ch[1]; void F; back.think0 ??= back.think; back.think = (S) => (S.p[1].side > 0 ? B.L : B.R); } else if (back.think0) { back.think = back.think0; back.think0 = null; } this.box.style.display = ''; this.box.innerHTML = `<h3>${t.h} <small>${this.ti + 1} of ${this.tasks.length}</small></h3><p>${t.p}</p><div class="rr"><div class="route">${t.keys()}</div></div>`; }
  done() { if (this.next > 0) return; this.box.classList.add('good'); this.app.snd.p('ui_ok', { v: 1 }); this.next = 64; }
}
export const pretty = (F, id, prev) => keysOf(F, id, prev && F.moves[F.ix[prev]].next?.some((n) => n.id === id)).map((k) => (k === '·' ? '<small>release</small>' : icon(k === 'skill' ? F.id : k))).join('');
// chosen from the strings and juggles the finder proved to work, one of each kind
function lessonsFor(F) {
  if (F.lessons_) return F.lessons_; const C = combos[F.id] ?? []; const has = (id) => F.ix[id] !== undefined; const out = []; const used = new Set(); const add = (o) => { const k = o.route.join(); if (used.has(k) || o.route.some((r) => !has(r))) return; used.add(k); out.push(o); }; const by = (t) => C.filter(t).sort((a, b) => b.dmg - a.dmg);
  add({ nm: 'Three quick ones', tip: 'The string everyone should know first. Press as each blow lands.', route: ['F', 'F2', 'F3'], dummy: 'stand' }); const la = by((c) => !/ /.test(c.from) && F.moves[F.ix[c.from]].hits[0]?.k === HK.LA && c.route.length >= 2); if (la[0]) add({ nm: 'Up they go', tip: 'Launch, then keep them off the floor.', route: la[0].route, dummy: 'stand' }); const fl = by((c) => !/ /.test(c.from) && F.moves[F.ix[c.from]].hits[0]?.k !== HK.LA && c.route.length >= 2 && !/^F/.test(c.from)); for (const c of fl.slice(0, 1)) add({ nm: 'Straight through', tip: 'No launch needed. The first blow opens the second.', route: c.route, dummy: 'stand' });
  const ct = by((c) => /^counter/.test(c.from) && c.route.length >= 2); if (ct[0]) add({ nm: 'Beat them to it', tip: 'Strike while they swing. A counter opens much more.', route: ct[0].route, dummy: 'slow', ctr: 1 }); const wl = by((c) => /^wall/.test(c.from) && c.route.length >= 2); if (wl[0]) add({ nm: 'Nowhere to go', tip: 'Knock them into the wall, then stay on them.', route: wl[0].route, dummy: 'stand', wall: 1 });
  for (const c of [...la.slice(1), ...fl.slice(1), ...ct.slice(1)]) if (out.length < 5) add({ nm: 'One more way in', tip: 'Another door to the same room.', route: c.route, dummy: /^counter/.test(c.from) ? 'slow' : 'stand', ctr: /^counter/.test(c.from) ? 1 : 0 }); return (F.lessons_ = out.slice(0, 5));
}
