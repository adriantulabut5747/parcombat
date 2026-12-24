// A room for two: who is here, whom they chose, when both are ready, and the way back in when somebody drops.
import { Link, newCode, clean } from './link.js';
import { Play } from './play.js';
import { ALL } from '../fighters/index.js';
import { STAGE_ORDER } from '../stages/index.js';
import { PH } from '../sim/sim.js';
export { newCode, clean };
const KEY = 'parcombat.room'; const put = (v) => { try { v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY); } catch { /* no memory in private windows */ } };
export const saved = () => { try { const q = JSON.parse(sessionStorage.getItem(KEY)); return q && Date.now() - q.at < 45000 ? q : null; } catch { return null; } };
export class Room {
  constructor(app, role, code, back) {
    this.app = app; this.role = role; this.me = role; this.code = code; this.pick = [null, null]; this.ok = [0, 0]; this.stage = STAGE_ORDER[0]; this.ep = 0; this.score = [0, 0]; this.err = ''; this.here = false; this.play = null; this.early = []; this.back = back; this.pid = null; const v = String(document.documentElement.dataset.v ?? '0');
    this.link = new Link(role, code, v, { peer: () => this.met(), gone: (by) => this.gone(by), ctl: (m) => this.heard(m), pkt: (u) => { if (this.play) this.play.take(u); else { this.early.push(u); if (this.early.length > 30) this.early.shift(); } }, state: () => this.draw(), error: (t, hard) => { this.err = t; if (hard) this.dead = true; this.draw(); } }, back?.pid);
    if (back) { this.pick = back.ids; this.stage = back.stage; this.ep = back.ep; this.score = back.score; }
  }
  draw() { this.on?.(); }
  get other() { return 1 - this.me; }
  met() { this.here = true; this.left = false; this.err = ''; this.app.snd.ui('ok'); this.tell(); if (this.back) { const b = this.back; this.back = null; if (b.live) this.resume(b); } this.draw(); this.app.met?.(this); }
  tell() { this.link.say({ t: 'me', id: this.pick[this.me], ok: this.ok[this.me], st: this.me === 0 ? this.stage : null }); }
  choose(id) { this.pick[this.me] = id; this.ok[this.me] = 0; this.tell(); this.draw(); }
  place(st) { if (this.me !== 0) return; this.stage = st; this.ok = [0, 0]; this.tell(); this.draw(); }
  ready() { if (!this.pick[this.me]) return; this.ok[this.me] = this.ok[this.me] ? 0 : 1; this.tell(); this.draw(); this.both(); }
  both() { if (this.me === 0 && this.ok[0] && this.ok[1] && this.pick[0] && this.pick[1] && !this.fighting) { const ep = (this.ep + 1) % 250 || 1; const q = { t: 'go', ep, ids: [...this.pick], stage: this.stage }; this.link.say(q); this.start(q); } }
  heard(m) {
    switch (m.t) {
      case 'me': if (m.id && !ALL[m.id]) return; this.pick[this.other] = m.id; this.ok[this.other] = m.ok; if (m.st && this.me === 1) { if (m.st !== this.stage) this.ok[1] = 0; this.stage = STAGE_ORDER.includes(m.st) ? m.st : this.stage; } this.draw(); this.both(); break;
      case 'go': if (this.me === 1 && !this.fighting && m.ids.every((i) => ALL[i]) && STAGE_ORDER.includes(m.stage)) this.start(m); break;
      case 'up': this.up = m.ep; this.upF?.(); break;
      case 'help': if (this.play && m.ep === this.ep && this.play.sim) this.play.giveState(); break;
      case 'state': if (m.ep !== this.ep) return; if (this.wantState) { this.wantState(m); } else if (this.play?.sim) this.play.load(m); break;
      case 'quit': this.gone(true); break;
    }
  }
  // ---- a fight
  start(q, boot) { this.fighting = true; this.ep = q.ep; this.pick = [...q.ids]; this.stage = q.stage; this.ok = [0, 0]; this.up = -1; const n = (s) => (s === this.me ? 'You' : 'Friend'); this.play = new Play(this.link, this.me, q.ep, { rtt: this.play?.rtt }); this.play.boot = boot ?? null; for (const u of this.early.splice(0)) this.play.take(u); this.save(true); this.app.close(); this.app.startFight({ mode: 'online', ids: q.ids, stage: q.stage, net: this, me: this.me, names: [n(0), n(1)] }).then((m) => { if (!m) this.fighting = false; }); }
  resume(b) { this.app.toast('Finding your way back into the fight'); this.fighting = true; this.play = null; const t = setTimeout(() => { this.wantState = null; this.fighting = false; this.app.go('room', this); }, 12000); this.wantState = (m) => { clearTimeout(t); this.wantState = null; this.start({ ep: b.ep, ids: b.ids, stage: b.stage }, m); this.backIn = true; }; this.link.say({ t: 'help', ep: b.ep }); }
  save(live) { this.live = live; put({ code: this.code, role: this.role, pid: this.link.pid, ids: this.pick, stage: this.stage, ep: this.ep, score: this.score, live, at: Date.now() }); }
  // both have it loaded before the first bow
  async ready_() { if (this.backIn) return; this.link.say({ t: 'up', ep: this.ep }); if (this.up === this.ep) return; await new Promise((r) => { const t = setTimeout(r, 45000); this.upF = () => { if (this.up === this.ep) { clearTimeout(t); this.upF = null; r(); } }; this.upF(); }); }
  advance(dt, m) {
    const p = this.play; const { hud } = this.app; if (this.backIn) { this.backIn = false; this.link.say({ t: 'help', ep: this.ep }); } const out = p.advance(dt, m); this.k = (this.k ?? 0) + dt; const L = this.link; const rl = L.mode === 'relay';
    const one = p.rtt / 33.4; p.dly = rl ? 5 : one > 6 ? 3 : 2;
    if (this.k > 20) { this.k = 0; const over = m.sim.S.ph === PH.MATCH; const wait = p.stallT > 36 || L.mode === 'lost'; if (wait && !over) { this.w0 ??= performance.now(); const s = Math.max(0, 30 - Math.floor((performance.now() - this.w0) / 1000)); hud.net(`Waiting for your friend. ${s}`, true); if (s <= 0) { this.w0 = null; this.end('Your friend did not come back.'); } } else { this.w0 = null; const ms = Math.round(p.rtt); hud.net(rl ? `Shared line · ${ms} ms · ${Math.round(p.dly * 16.7)} ms added` : `Direct · ${ms} ms`, rl || ms > 180); if (!over && performance.now() - (this.sv ?? 0) > 3000) { this.sv = performance.now(); this.save(true); } } }
    return out;
  }
  over(m) { const w = m.sim.S.win; if (w === 0 || w === 1) this.score[w]++; this.fighting = false; this.save(false); }
  again() { this.fighting = false; this.ok[this.me] = 1; this.app.go('room', this); this.tell(); this.both(); }
  close() { this.play = null; this.fighting = false; }
  end(text) { this.fighting = false; const { app } = this; app.hud.net('', false); app.fade(async () => { app.go('room', this); app.toast(text); }); this.here = false; this.save(false); }
  gone(by) { if (!this.here) return; this.here = false; this.left = true; this.pick[this.other] = null; this.ok = [0, 0]; if (this.fighting && this.app.match && !this.app.match.over) this.end('Your friend left the fight.'); else { this.draw(); } void by; }
  leave() { put(null); this.on = null; this.link.close(); if (this.app.room === this) this.app.room = null; }
}
