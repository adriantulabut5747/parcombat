// What happened after: three moving pictures and three lines for each of the eleven.
import { Sim, ACT as A, PH } from './sim/sim.js';
import { ALL } from './fighters/index.js';
import { HERO } from './text.js';
import { C } from './view/fx.js';
const R = Math.random;
// what hangs in the air
const AIR = {
  petal: (v) => v.fx.add({ c: C.LEAF, x: (R() - 0.5) * 7, y: 3 + R(), z: -1.5 + R() * 3.5, vx: 0.008 + R() * 0.01, vy: -0.010 - R() * 0.006, vz: (R() - 0.5) * 0.008, s: 0.030 + R() * 0.02, col: [0.95, 0.62, 0.66], a: 0.95, l: 260, rs: 0.05 }),
  ember: (v, S) => v.fx.add({ c: C.SPARK, x: S.p[0].x + 0.25 + (R() - 0.5) * 0.3, y: 0.9 + R() * 0.3, z: 0.3, vx: (R() - 0.3) * 0.01, vy: 0.012 + R() * 0.02, s: 0.010 + R() * 0.012, col: [1, 0.5, 0.15], glow: 1, l: 70 }),
  snow: (v) => v.fx.add({ c: C.GLOW, x: (R() - 0.5) * 8, y: 3.2, z: -2 + R() * 4, vx: 0.004, vy: -0.012 - R() * 0.006, s: 0.014 + R() * 0.014, col: [0.95, 0.97, 1], a: 0.9, l: 300 }),
  dust: (v) => v.fx.add({ c: C.SPARK, x: (R() - 0.5) * 6, y: 0.3 + R() * 2, z: -1.5 + R() * 3, vx: 0.002, vy: 0.002, s: 0.006 + R() * 0.006, col: [1, 0.8, 0.5], glow: 1, a: 0.5, l: 160 }),
  spray: (v) => v.fx.add({ c: C.DROP, x: (R() - 0.5) * 7, y: 0.3 + R() * 2.2, z: -2 + R() * 2.5, vx: 0.006, vy: 0.004, g: 0.0002, s: 0.010 + R() * 0.012, st: 1, col: [0.9, 0.95, 0.96], a: 0.5, l: 90 }),
};
// second place, what is in the air for each picture, how they stand
const PLAY = { kalpe: ['keep', ['ember', 'spray', ''], A.WIN], shade: ['hush', ['spray', '', 'dust'], A.WIN], mae: ['eaves', ['spray', 'petal', 'petal'], A.WIN], bourbon: ['gorge', ['spray', '', 'snow'], A.IDLE], emman: ['killpit', ['spray', '', 'dust'], A.WIN], ken: ['gorge', ['spray', '', 'dust'], A.WIN], harry: ['eaves', ['spray', 'spray', 'dust'], A.WIN], william: ['gorge', ['spray', '', 'dust'], A.WIN], calli: ['hush', ['spray', '', 'dust'], A.WIN], sniper: ['keep', ['spray', '', ''], A.IDLE], henry: ['gorge', ['spray', 'spray', 'dust'], A.WIN] };
const LEN = 400;
export class Ending {
  constructor(app, id) { this.app = app; this.id = id; this.F = ALL[id]; this.k = -1; const [st, air, act] = PLAY[id] ?? ['keep', ['', '', ''], A.WIN]; const king = id === 'henry'; const L = HERO[id].end;
    this.shots = [
      { st: 'falls', air: air[0], act: A.IDLE, foe: king ? null : A.DOWN, text: L[0], last: 0, x: -0.35, cam: [[-1.9, 0.55, 3.9, 0.15, 0.95, 28], [-0.9, 0.85, 3.3, 0.05, 1.02, 28]] },
      { st: 'falls', air: air[1], act, foe: null, text: L[1], last: 0, x: 0, cam: [[1.7, 0.95, 2.4, 0.0, 1.10, 26], [0.95, 1.22, 2.0, 0.02, 1.18, 26]] },
      { st, air: air[2], act: A.WALKF, foe: null, text: L[2], last: st === 'eaves' || st === 'gorge' ? 1 : 0, x: -1.5, walk: 0.0042, cam: [[0.2, 1.0, 4.2, -0.9, 1.0, 30], [0.0, 1.9, 6.6, 0.2, 1.5, 32]] }]; this.other = king ? 'kalpe' : 'henry'; this.text = ''; this.big = ''; }
  async load() { await this.set(0); }
  async set(n) {
    const s = this.shots[n]; const { app } = this; const v = app.view; if (this.st !== s.st) { this.off = true; if (this.st) v.dispose(); await v.load([this.F, ALL[this.other]], [0, 0], s.st); this.st = s.st; this.off = false; app.snd.voice(this.id); }
    const sim = this.sim = new Sim({ ch: [this.F, ALL[this.other]], stage: { half: 6, depth: 1.4 }, rounds: 3, time: 60, intro: 0 }); sim.ev.length = 0; const [a, b] = sim.S.p; sim.S.ph = PH.FIGHT; sim.S.last = s.last; a.x = s.x; a.z = 0; a.act = s.act; a.t = 0; b.x = s.foe ? s.x + 1.55 : 60; b.z = s.foe ? -0.55 : 0; b.act = s.foe ?? A.IDLE; b.t = s.foe ? 60 : 0; b.hp = s.foe ? 0 : 100; b.stun = 9999; v.attach(sim); if (v.V[1]) v.V[1].mesh.visible = !!s.foe; if (s.last && v.stage.k !== undefined) v.stage.k = 1; this.k = n; this.t = 0; this.text = s.text; this.big = ''; this.on?.(this.text, ''); if (n === 1) app.snd.say(this.id, 'win', { v: 0.8, force: 1, at: 0.6 }); app.snd.lastRound(n === 2 ? 1 : 0);
  }
  frame(dt) {
    if (this.busy) return; const s = this.shots[this.k]; const { sim } = this; const v = this.app.view; this.t += dt; const [a, b] = sim.S.p; for (const f of [a, b]) f.t = Math.floor(this.t * (f === a ? 1 : 0)) + (f === b && s.foe ? 60 : 0); if (s.walk) { a.x += s.walk * dt * 1.6; if (this.t > 330 && a.act === A.WALKF) { a.act = A.IDLE; this.t1 = this.t; } if (a.act === A.IDLE) a.t = Math.floor(this.t - this.t1); }
    const k0 = Math.min(1, this.t / (LEN + 120)); const k = 1 - (1 - k0) ** 2; const [p, q] = s.cam; const m = p.map((x, i) => x + (q[i] - x) * k); const h = this.F.hgt ?? 1; v.force = { id: 'e' + this.k, eye: [m[0] + a.x * (s.walk ? 0 : 1), m[1], m[2]], at: [m[3] + a.x * (s.walk ? 0.45 : 1), m[4] * (s.walk ? 1 : h), 0], fov: m[5], bars: 0.11 }; if (!s.walk) v.force = v.head(0, v.force);
    if (s.air && R() < 0.4 * dt) AIR[s.air](v, sim.S); sim.S.f++; v.update(dt, 0); if (!s.foe) v.V[1].mesh.visible = false; if (this.k === 2 && this.t > 210 && !this.big) { this.big = this.F.name; this.on?.(this.text, this.F.name); } if (this.t > LEN + (this.k === 2 ? 160 : 0)) this.turn();
  }
  turn() { if (this.busy || this.t < 40) return false; this.busy = true; const { app } = this; app.snd.ui('page'); if (this.k >= 2) { app.fade(async () => { this.end(); }); return true; } app.fade(async () => { await this.set(this.k + 1); this.busy = false; this.frame(1); }); return true; }
  end() { const { app } = this; app.view.force = null; app.view.dispose(); app.tale = null; app.mode = 'hall'; app.show.light(); app.go('home'); app.toast(`${this.F.name}'s story is told`); }
}
