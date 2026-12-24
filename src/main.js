// Parcombat. Opens the hall, walks between rooms, starts the fights.
import { Gfx, TIERS } from './view/gfx.js';
import { FightView, BASE } from './view/fight.js';
import { Show } from './view/show.js';
import { loadFighter, dropFighter, loadedFighters } from './render/fighter.js';
import { ALL, ORDER } from './fighters/index.js';
import { STAGES, STAGE_ORDER } from './stages/index.js';
import { snd } from './audio.js';
import { Input, Touch } from './input.js';
import { Hud } from './ui/hud.js';
import { el, icon, portrait, Focus, $ } from './ui/kit.js';
import * as SCR from './ui/screens.js';
import { Match } from './match.js';
import { Drill } from './teach.js';
import { Room, saved, newCode, clean } from './net/room.js';
import { Ending } from './ending.js';
import { ROAD, HERO } from './text.js';
import { ACT as A, PH } from './sim/sim.js';
const store = (k, d) => { try { return JSON.parse(localStorage.getItem('parcombat.' + k)) ?? d; } catch { return d; } }; const put = (k, v) => { try { localStorage.setItem('parcombat.' + k, JSON.stringify(v)); } catch { /* private window: nothing is kept */ } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export class App {
  constructor(v) {
    this.v = v; BASE.v = v; loadFighter.v = v; portrait.v = v; snd.v = v; this.snd = snd; this.save = store('save', {}); this.set = store('set', { vib: 1 }); if (this.set.vol) Object.assign(snd.vol, this.set.vol);
    const c = $('#gl'); this.canvas = c; const q = new URLSearchParams(location.search); this.q = q; const tier = q.has('tier') ? +q.get('tier') : this.set.tier ?? -1; this.g = new Gfx(c, { tier: tier < 0 ? undefined : tier, auto: tier < 0, keep: q.has('keep') }); this.view = new FightView(this.g, (n, o) => snd.fight(n, o)); this.show = new Show(this.g); this.show.light();
    this.input = new Input(); if (this.set.keys) this.input.keys = this.set.keys; this.touch = new Touch(this.input, $('#touch'), icon, this.set.touch); this.hud = new Hud($('#hud')); this.ui = { root: $('#ui'), touchy: matchMedia('(pointer: coarse)').matches }; this.focus = new Focus((n) => snd.ui(n)); this.input.nav = (w, c2, e) => this.word(w, c2, e); this.applySet(); this.where = ''; this.mode = 'hall'; this.t0 = 0;
    addEventListener('resize', () => this.resize()); addEventListener('orientationchange', () => setTimeout(() => this.resize(), 200)); this.resize(); const wake = (e) => { snd.wake(); if (e?.pointerType === 'touch') this.input.last = 'touch'; if (e?.type === 'touchend') this.wide(); }; for (const n of ['pointerdown', 'touchend', 'keydown']) addEventListener(n, wake, { passive: true });
    addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') { const n = e.target.closest?.('.nav'); if (n && this.ui.root.contains(n)) this.focus.to(n, true); } }); this.ui.root.addEventListener('click', (e) => { if (e.target.closest('.btn,.tile,.card,.back') && false) snd.ui('ok'); });
    document.addEventListener('visibilitychange', () => { snd.hush(document.hidden); if (document.hidden && this.match && !this.match.paused && !this.match.over && this.match.o.mode !== 'online' && this.match.o.mode !== 'show') this.pause(); }); addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (this.lost) return; this.lost = true; this.mark(); clearTimeout(this.lt); this.lt = setTimeout(() => location.reload(), 4000); }); c.addEventListener('webglcontextrestored', () => location.reload()); requestAnimationFrame((t) => this.loop(t));
  }
  resize() { const w = innerWidth, h = innerHeight; this.g.size(w, h, Math.min(devicePixelRatio || 1, 3)); this.touch.place(); const s = document.documentElement.style; const p = getComputedStyle(document.documentElement); void p; const probe = $('#safe'); if (probe) { const cs = getComputedStyle(probe); s.setProperty('--sl', cs.paddingLeft); s.setProperty('--sr', cs.paddingRight); } }
  // phones: the first touch takes the browser's bars away and keeps the picture sideways, where the phone allows it
  wide(on = this.set.full !== 0 && !this.asked) { if (!on || document.fullscreenElement || !document.fullscreenEnabled || matchMedia('(display-mode: standalone)').matches) return; this.asked = true; document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); }
  setTier(i) { this.g.auto = i < 0; this.g.setTier(i < 0 ? this.g.guess() : i); this.resize(); }
  applySet() { this.g.q.calm = !!this.set.calm; this.view.cam.calm = this.set.calm ? 0.25 : 1; this.view.calm = !!this.set.calm; this.touch.vib = !!this.set.vib; $('#fps').style.display = this.set.fps ? '' : 'none'; }
  // the picture was taken away by the phone: write down where we were, so the page can come back to the same round
  mark() { const m = this.match; try { if (m?.sim && !m.over && ['bots', 'arcade', 'two', 'train'].includes(m.o.mode)) sessionStorage.setItem('parcombat.back', JSON.stringify({ at: Date.now(), o: { mode: m.o.mode, ids: m.o.ids, stage: m.o.stage, lv: m.o.lv, first: m.o.first }, wins: m.sim.S.p.map((f) => f.wins) })); } catch { /* nothing kept */ } }
  async back() { let b; try { b = JSON.parse(sessionStorage.getItem('parcombat.back')); sessionStorage.removeItem('parcombat.back'); } catch { return; } if (!b || Date.now() - b.at > 18e5 || !b.o.ids.every((i) => ALL[i])) return; if (b.o.mode === 'arcade') { if (!this.save.run) return; this.run = this.save.run; } await this.startFight({ ...b.o, wins: b.wins, intro: false }); this.toast('The picture was lost for a moment. The round starts again.'); }
  keep() { put('save', this.save); } keepSet() { put('set', this.set); }

  loop(t) {
    requestAnimationFrame((q) => this.loop(q)); if (this.lost || this.hold) return; let ms = t - this.t0; this.t0 = t; if (ms <= 0) return; if (ms > 250) ms = 16.7; this.input.poll(); if (this.g.w === 0 || this.g.w === undefined) this.resize(); const m = this.match; const T = performance.now();
    if (this.mode === 'fight' && m?.sim) { m.frame(ms); this.view.render(); } else if (this.mode === 'hall') { this.show.update(Math.min(4, ms * 0.06)); this.show.render(); } else if (this.mode === 'scene') { this.scene(ms * 0.06); }
    if (this.mode !== 'wait' && this.g.watch(ms)) this.resize(); if (this.g.w === 0) this.resize(); this.fr = (this.fr ?? 0) + 1; this.ft = (this.ft ?? 0) + ms; this.cpu = (this.cpu ?? 0) * 0.95 + (performance.now() - T) * 0.05; if (this.ft > 500) { if (this.set.fps) $('#fps').textContent = `${Math.round(this.fr * 1000 / this.ft)} · ${TIERS[this.g.ti].n} ${Math.round(this.g.w)}×${this.g.h}`; this.fr = this.ft = 0; }
  }

  // for checks: runs n frames at once and draws the last one
  adv(n, f) { this.hold = true; const m = this.match; for (let i = 0; i < n; i++) { f?.(m, i); if (this.mode === 'fight') m.frame(1000 / 60); else if (this.mode === 'scene') this.tale.frame(1); else this.show.update(1); } if (this.mode !== 'hall') this.view.render(); else this.show.render(); return m?.sim?.S.ph; }

  // ---- between rooms
  word(w, code, e) {
    if (!w) return false; const s = this.scr; if (this.mode === 'fight' && this.match && !s) { if (w === 'pause' || (w === 'back' && code === 'Escape')) { this.pause(); return true; } return false; } if (!s) return false; if (w === 'pause') { if (this.where === 'pause') this.resume(); return true; }
    if (w === 'back') { this.snd.ui('back'); s.back ? s.back() : null; return true; } if (w === 'ok') { return this.focus.ok(); } if (w === 'tab') { s.tabs?.(e?.shiftKey ? -1 : 1); return true; } if ((w === 'left' || w === 'right') && s.side && this.focus.cur?.step) { s.side(w === 'left' ? -1 : 1); return true; } if (s.scroll && (w === 'up' || w === 'down')) { s.scroll.scrollBy({ top: w === 'up' ? -90 : 90 }); return true; } if (s.tabs && (w === 'left' || w === 'right')) { s.tabs(w === 'left' ? -1 : 1); return true; } this.focus.go(w); return true;
  }
  go(name, o = {}) { if (this.touch.edit) this.touch.done(); const s = SCR[name](this, o); this.where = name; this.ui.root.replaceChildren(s.root); this.scr = s; this.touch.show(false); this.focus.set(s.root, s.first); s.after?.(); if (s.music) { this.snd.music(s.music); this.snd.amb(null); } if (!s.keep && this.match && name !== 'versus') this.drop(); this.canvas.focus?.(); return s; }
  close() { this.ui.root.replaceChildren(); this.scr = null; this.where = ''; }
  drop() { if (this.match) { this.match.end(); this.match = null; } this.view.dispose(); if (this.mode !== 'hall') { this.mode = 'hall'; } this.show.light(); }
  async fade(f) { const d = $('#fade'); d.classList.add('on'); await wait(290); await f(); d.classList.remove('on'); }
  toast(t) { const e = el('div', 'panel toast', t); document.body.append(e); setTimeout(() => e.remove(), 2600); }

  hallHero() { return ALL[this.save.hero] ? this.save.hero : ORDER[0]; }
  introAt(id) { const F = ALL[id]; return Math.round((F.A.intro?.len ?? 100) * 0.42); }
  hall(L, cam) { this.mode = this.match ? this.mode : 'hall'; this.show.cam = cam; for (let i = 0; i < 2; i++) this.show.set(i, L[i] ? ALL[L[i].id] : null, 0, { x: L[i]?.x ?? 0, side: L[i]?.side ?? 1, act: L[i]?.act ?? A.IDLE }); }

  pickFighter(o) { this.go('select', o); }
  picked(o, ids) { if (o.mode === 'arcade') return this.arcadeNew(ids[0]); if (o.mode === 'online') return o.done(ids[0]); this.go('stage', { ...o, ids }); }

  // ---- a fight
  async startFight(o) {
    if (this.busy) return; this.busy = true; const alts = [0, o.ids[0] === o.ids[1] ? 1 : 0]; const vs = this.go('versus', o); this.snd.music('hall'); this.snd.p('counter', { v: 0.4, at: 0.35 }); for (let i = 0; i < 2; i++) this.show.set(i, null); if (this.match) { this.match.end(); this.match = null; } this.view.dispose(); await wait(60); this.mode = 'wait'; for (const k of loadedFighters()) { const n = k.replace(/\d+$/, ''); if (!o.ids.includes(n)) dropFighter(n); }
    const m = new Match(this, { alts, ...o, train: o.mode === 'train' ? { hp: 1, cd: 1, fury: 0 } : null }); if (o.mode === 'train') m.drill = new Drill(this, m, o); const t = performance.now(); try { await m.load((p) => vs.prog(p)); } catch (e) { console.error(e); this.busy = false; this.toast('That did not load. Check the connection and try again.'); this.go('home'); return; } vs.prog(1); if (o.net) await o.net.ready_(); const left = (this.q.has('fast') ? 0 : 2100) - (performance.now() - t); if (left > 0) await wait(left);
    await this.fade(async () => { this.match = m; this.close(); this.mode = 'fight'; this.input.two = o.mode === 'two'; m.begin(); this.touchOn(); this.focus.set(null); }); this.busy = false; return m;
  }
  touchOn() { const m = this.match; this.input.lat[0] = this.input.lat[1] = 0; this.view.thumbs = this.ui.touchy; this.touch.hero(m.o.ids[m.me], icon); this.touch.show(this.ui.touchy && m.o.mode !== 'show' && !m.paused); this.touch.place(); }
  pause() { const m = this.match; if (!m || m.over || m.o.mode === 'show' || this.scr) return; if (m.o.mode !== 'online') m.pause(true); this.snd.ui('page'); this.go('pause'); }
  resume() { this.close(); this.match.pause(false); this.touchOn(); this.match.acc = 0; }
  restart() { this.close(); this.match.begin(); this.touchOn(); }
  rematch() { this.fade(async () => { this.close(); this.match.begin(); this.touchOn(); }); }
  leave() { this.room?.leave(); this.fade(async () => { this.input.two = false; this.go('home'); }); }
  finished(m) { m.net?.over(m); this.touch.show(false); this.hud.show(false); this.save.wins ??= {}; const w = m.sim.S.win; if ((m.o.mode === 'bots' || m.o.mode === 'online') && w === m.me) this.save.wins[m.o.ids[m.me]] = (this.save.wins[m.o.ids[m.me]] ?? 0) + 1; this.keep(); this.go('results', m); }

  // ---- arcade: seven on the road, then the King
  arcadeNew(id) { const L = ROAD.filter((x) => x !== id && ALL[x]); const foes = L.sort(() => Math.random() - 0.5).slice(0, 7); foes.push(ALL.henry ? 'henry' : foes[0] ?? ORDER[1]); while (foes.length < 8) foes.unshift(L[(Math.random() * L.length) | 0]); const st = STAGE_ORDER.filter((x) => x !== 'falls').sort(() => Math.random() - 0.5); /* the palace is kept for the King */ this.run = { id, foes, at: 0, st: foes.map((f, i) => (f === 'henry' && STAGES.falls ? 'falls' : st[i % st.length])) }; this.save.run = this.run; this.keep(); this.go('road', this.run); }
  // a road begun before is still there
  arcade() { const r = this.save.run; if (r && r.at > 0 && ALL[r.id] && r.foes?.every((f) => ALL[f])) { this.run = r; this.go('road', r); } else this.pickFighter({ mode: 'arcade' }); }
  arcadeFight() { const r = this.run; const lv = Math.min(3, [0, 0, 1, 1, 1, 2, 2, 2][r.at] + (this.save.hard ?? 0)); this.startFight({ mode: 'arcade', ids: [r.id, r.foes[r.at]], stage: r.st[r.at], lv }); }
  arcadeWon() { const r = this.run; r.at++; this.save.run = r.at >= r.foes.length ? null : r; if (r.at < r.foes.length) this.keep(); if (r.at >= r.foes.length) { this.save.done = { ...(this.save.done ?? {}), [r.id]: 1 }; this.keep(); this.ending(r.id); } else this.fade(async () => this.go('road', r)); }
  arcadeRetry() { this.rematch(); }
  async ending(id) { this.snd.music('hall'); const e = new Ending(this, id); await this.fade(async () => { this.close(); this.drop(); this.mode = 'wait'; await e.load(); this.tale = e; this.mode = 'scene'; this.go('ending', e); }); }
  scene(dt) { if (!this.tale || this.tale.off) return; this.tale.frame(Math.min(4, dt)); if (this.mode === 'scene') this.view.render(); }
  // ---- a friend, by room code
  enter(role, code, back) { this.room?.leave(); this.room = new Room(this, role, code, back); this.go('room', this.room); }
  firstLesson() { const a = this.hallHero(); const b = a === 'shade' ? 'kalpe' : 'shade'; this.startFight({ mode: 'train', first: 1, ids: [a, b], stage: 'keep' }); }
  taught() { setTimeout(() => { if (this.match?.o.first) this.leave(); }, 3200); }
}
async function boot() {
  const v = document.documentElement.dataset.v ?? ''; const b = $('#boot'); try { await Promise.all([document.fonts.load('20px Parcombat'), document.fonts.load('16px "Parcombat Text"')]); } catch { /* system letters until they arrive */ } const app = window.app = new App(v ? '?' + v : ''); app.go('home'); const q = app.q.get('room'); const s = saved(); if (s && (s.live || !q || q === s.code)) app.enter(s.role, s.code, s); else if (q && clean(q).length === 5) app.enter(1, clean(q)); else app.back(); b.classList.add('off'); setTimeout(() => b.remove(), 700); window.ready = 1;
}
void HERO; void PH; void newCode; boot().catch((e) => { console.error(e); window.bad?.(/webgl|context/i.test(e?.message ?? '') ? 'This browser gives no 3D picture. Try Chrome, Edge, Firefox or Safari, up to date.' : ''); });
