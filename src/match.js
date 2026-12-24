// A fight from the first bow to the last word: who presses the buttons, when the clock ticks, what is said.
import { Sim, PH, ACT as A, HK, BTN as B } from './sim/sim.js';
import { ALL } from './fighters/index.js';
import { STAGES } from './stages/index.js';
import { Bot } from './bot/bot.js';
import { HERO, LV } from './text.js';
import combos from './gen/combos.json';
export { combos };
const pick = (a) => a[(Math.random() * a.length) | 0];
export class Match {
  // o: ids, alts, stage, mode ('arcade' 'bots' 'two' 'train' 'online' 'show'), lv, rounds, time
  constructor(app, o) { this.app = app; this.o = { rounds: 3, time: 60, alts: [0, 0], lv: 1, ...o }; this.ch = o.ids.map((i) => ALL[i]); this.view = app.view; this.hud = app.hud; this.acc = 0; this.stats = [0, 1].map(() => ({ best: 0, long: 0, dmg: 0, hits: 0, pun: 0, thr: 0, ctr: 0, brk: 0, perfect: 0 })); this.paused = false; this.over = false; this.me = o.me ?? 0; this.net = o.net ?? null; }
  async load(prog) { const { o } = this; await this.view.load(this.ch, o.alts, o.stage, prog); for (const i of o.ids) this.app.snd.voice(i); }
  env() { const { o } = this; const st = STAGES[o.stage]; return { ch: this.ch, stage: { half: st.half, depth: st.depth, half2: st.half2, breaks: st.breaks ? 1 : 0 }, rounds: o.rounds, time: o.time, intro: o.intro === false || o.mode === 'train' ? 0 : 1, introLen: 230, train: o.train, net: o.mode === 'online' }; }
  begin() {
    const { o, app } = this; this.sim = new Sim(this.env()); if (o.wins) { const { S } = this.sim; S.p.forEach((f, i) => { f.wins = Math.min(o.rounds - 1, o.wins[i]); }); S.round = S.p[0].wins + S.p[1].wins; this.sim.ev.length = 0; this.sim.newRound(false); o.wins = null; o.intro = undefined; } this.view.attach(this.sim); this.bots = [null, null]; if (o.mode === 'bots' || o.mode === 'arcade') this.bots[1] = new Bot(this.ch[1], this.ch[0], o.lv, combos, (Math.random() * 1e6) | 0); if (o.mode === 'show') this.bots = [0, 1].map((i) => new Bot(this.ch[i], this.ch[1 - i], o.lv, combos, (Math.random() * 1e6) | 0));
    this.hud.build(this.ch, o.rounds, { pause: o.mode === 'show' ? null : () => app.pause() }); this.hud.show(o.mode !== 'show'); if (this.bots[1] && o.mode !== 'show') this.hud.tag(1, LV[o.lv]); if (o.mode === 'two') { this.hud.tag(0, '1'); this.hud.tag(1, '2'); } if (o.names) o.names.forEach((n, i) => this.hud.tag(i, n));
    this.view.on = (e) => this.event(e); this.acc = 0; this.over = false; this.paused = false; this.stats = [0, 1].map(() => ({ best: 0, long: 0, dmg: 0, hits: 0, pun: 0, thr: 0, ctr: 0, brk: 0, perfect: 0 })); app.snd.music(STAGES[o.stage].music, 0); app.snd.amb(STAGES[o.stage].amb ?? null); this.lines(); this.drill?.start?.(this);
  }
  lines() { const { o } = this; this.say_ = null; if (o.mode === 'train' || o.intro === false) return; const a = pick(HERO[o.ids[0]].says); let b = pick(HERO[o.ids[1]].says); if (a === b) b = HERO[o.ids[1]].says.find((x) => x !== a) ?? b; this.say_ = [a, b]; }
  inputs() {
    const { app, sim, o } = this; const I = app.input; const S = sim.S; const go = [0, 0];
    for (let i = 0; i < 2; i++) go[i] = this.bots[i] ? this.bots[i].think(S, i) : o.mode === 'two' ? I.get(i) : i === this.me ? I.get(0) : 0; if (this.drill) this.drill.input?.(this, go); return go;
  }
  // one twelfth of a breath: real time in, whole steps of the rules out
  frame(ms) {
    if (!this.sim) return; let dt = ms * 0.06; if (Math.abs(dt - 1) < 0.16) dt = 1; else if (Math.abs(dt - 0.5) < 0.06) dt = 0.5; else if (Math.abs(dt - 2) < 0.15) dt = 2; dt = Math.min(dt, 5); const { sim, app } = this;
    if (this.paused) { this.view.camera(0, sim.S); return; }
    if (this.net) dt = this.net.advance(dt, this); else { this.acc += dt; while (this.acc >= 0.999) { this.acc -= 1; const q = this.inputs(); sim.step(q[0], q[1]); this.drill?.step?.(this); } }
    const S = sim.S; app.snd.cx = this.view.cam.mx; this.view.update(dt, this.net ? 0 : Math.max(0, this.acc)); if (this.o.mode !== 'show') { this.hud.near(!!this.view.close); this.hud.update(S, dt, sim); } app.touch.scene(S.ph === PH.INTRO || S.ph === PH.MATCH || S.ph === PH.BREAK || S.p.some((f) => f.act === A.CINE) || this.view.close);
    if (S.ph === PH.INTRO && this.say_) { const n = (sim.env.introLen || 230) / 2; const i = S.pt < n ? 0 : 1; const t = S.pt - i * n; const on = t > 24 && t < n - 8; const k = on ? i : -1; if (k !== this.subK) { this.subK = k; this.hud.sub(k < 0 ? '' : this.ch[k].name, k < 0 ? '' : this.say_[k]); if (k >= 0) app.snd.say(this.o.ids[k], k ? 'a2' : 'a0', { v: 0.6, force: 1 }); } } else if (this.subK >= 0) { this.subK = -1; this.hud.sub(); }
    if (S.ph === PH.MATCH && !this.over) { this.over = true; app.finished(this); }
    const T = app.touch; if (T.live) { if ((this.look = (this.look ?? 0) + 1) % 5 === 0) T.under(this.view.seen()); const f = S.p[this.me]; T.state(f.cd / (this.ch[this.me].cdMax || 720), f.fury && !f.fin && f.hp > 0 ? 1 : 0); }
  }
  event(e) {
    const { hud, app, sim, stats, o } = this; const S = sim.S; this.drill?.event?.(e, this); if (o.mode === 'show') return; const st = (i) => stats[i];
    switch (e.k) {
      case 'round': hud.quiet(); app.snd.lastRound(e.last ? 1 : 0); this.r0 = 0; break;
      case 'ready': if (o.mode === 'train') break; hud.say(e.last ? 'Last Round' : `Round ${['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][e.n - 1] ?? e.n}`, '', 1.25); app.snd.p('gong', { v: 0.75 }); break;
      case 'fight': if (o.mode === 'train') break; hud.say('Fight', '', 0.8, true); app.snd.p('fightgo', { v: 0.85 }); break;
      case 'tick': if (e.n <= 10) app.snd.p('tick', { v: 0.35 + 0.04 * (10 - e.n), wet: 0 }); break;
      case 'hit': { const a = st(e.who); a.hits++; a.dmg += e.dmg; const n = S.p[e.d].cdmg; if (n > a.best) { a.best = n; a.long = S.p[e.d].cmb; } if (e.ctr) { a.ctr++; hud.word(e.who, 'Counter', '#ff9a4e'); } else if (e.pun) { a.pun++; hud.word(e.who, 'Punish', '#f1d49a'); } if (e.ground) hud.word(e.who, 'Ground hit'); break; }
      case 'splat': hud.word(1 - e.who, 'Wall', '#d9d2c4'); break; case 'grab': st(e.who).thr++; if (e.ch) hud.word(e.who, 'Caught', '#ff9a4e'); break; case 'break': st(e.who).brk++; hud.word(e.who, 'Escape', '#cfe0ea'); break; case 'getup': if (e.g === 5) hud.word(e.who, 'Quick rise', '#cfe0ea'); break;
      case 'fury': hud.word(e.who, 'Fury', '#ff7a3c'); break; case 'nocd': if (e.who === this.me) app.snd.p('ui_no', { v: 0.4 }); break;
      case 'ko': { const w = e.who; if (w === 2) hud.say('Double KO', '', 2, true); else { const close = S.p[w].hp <= this.ch[w].hp * 0.08; if (e.perfect) st(w).perfect++; hud.say('KO', e.perfect ? 'Untouched' : close ? 'By a breath' : '', 2.1, true); } app.snd.say(o.ids[w === 2 ? 0 : 1 - w], 'ko', { v: 1, force: 1 }); if (this.app.set.vib && this.me === 1 - w) navigator.vibrate?.(60); break; }
      case 'timeup': hud.say('Time', e.who === 2 ? 'Even' : '', 2, true); app.snd.p('gong', { v: 0.8 }); break;
      case 'win': app.snd.say(o.ids[e.who], 'win', { v: 0.9, force: 1, at: 0.25 }); if (!e.match) hud.sub(this.ch[e.who].name, pick(HERO[o.ids[e.who]].wins)); this.subW = 1; break;
      case 'finstart': app.snd.say(o.ids[e.who], 'b0', { v: 0.9, force: 1 }); break; case 'cine': { app.snd.say(o.ids[e.who], 'fin', { v: 1, force: 1, at: 0.15 }); const m = this.ch[e.who].moves[this.ch[e.who].ix.FIN]; hud.sub('', `<b>${m.nm}</b>`); this.fn = 1; break; }
      case 'cineend': hud.sub(); this.fn = 0; break;
    }
    if (e.k === 'round' && this.subW) { this.subW = 0; hud.sub(); }
  }
  pause(on) { this.paused = on; }
  end() { this.view.on = null; this.hud.show(false); this.hud.quiet(); this.app.snd.amb(null); this.hud.net('', false); this.net?.close(); }
}
export { PH, A, HK, B };
