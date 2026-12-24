// Hands: keys, pads and glass all end up as the same small number the rules read sixty times a second.
import { BTN as B } from './sim/sim.js';
export const ACTS = ['left', 'right', 'in', 'crouch', 'out', 'fast', 'heavy', 'low', 'grab', 'skill', 'finisher'];
export const BIT = { left: B.L, right: B.R, in: B.U, crouch: B.D, out: B.V, fast: B.F, heavy: B.H, low: B.W, grab: B.G, skill: B.S, finisher: B.X };
export const KEYS = [{ left: 'KeyA', right: 'KeyD', in: 'KeyW', crouch: 'KeyS', out: 'KeyE', fast: 'KeyJ', heavy: 'KeyK', low: 'KeyL', grab: 'KeyU', skill: 'KeyI', finisher: 'KeyO' }, { left: 'ArrowLeft', right: 'ArrowRight', in: 'ArrowUp', crouch: 'ArrowDown', out: 'ShiftRight', fast: 'Numpad1', heavy: 'Numpad2', low: 'Numpad3', grab: 'Numpad4', skill: 'Numpad5', finisher: 'Numpad6' }];
export const ALT = [{}, { fast: 'Comma', heavy: 'Period', low: 'Slash', grab: 'Semicolon', skill: 'Quote', finisher: 'Enter' }];
export const PADS = { fast: 2, heavy: 3, low: 0, grab: 1, skill: 5, finisher: 7, in: 4, out: 6 };
export const keyName = (c) => ({ ArrowLeft: 'Left', ArrowRight: 'Right', ArrowUp: 'Up', ArrowDown: 'Down', Comma: ',', Period: '.', Slash: '/', Semicolon: ';', Quote: "'", ShiftRight: 'R Shift', ShiftLeft: 'L Shift', Space: 'Space', Enter: 'Enter' }[c] ?? c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Num '));

export class Input {
  constructor() {
    this.down = new Set(); this.keys = KEYS.map((k) => ({ ...k })); this.touch = 0; this.two = false; this.last = 'keys'; this.on = true; this.pads = []; this.nav = null; this.lat = [0, 0]; this.hit = new Set(); this.padPrev = [];
    addEventListener('keydown', (e) => { if (e.target.closest?.('input,textarea')) return; if (e.repeat) { if (this.block(e.code)) e.preventDefault(); return; } this.last = 'keys'; this.down.add(e.code); this.hit.add(e.code); this.keys.forEach((m, i) => { for (const k of ACTS) if (m[k] === e.code || ALT[i][k] === e.code) this.lat[i] |= BIT[k]; }); if (this.capture) { const f = this.capture; this.capture = null; e.preventDefault(); f(e.code); return; } if (this.nav?.(this.word(e.code), e.code, e)) e.preventDefault(); else if (this.block(e.code)) e.preventDefault(); });
    addEventListener('keyup', (e) => this.down.delete(e.code)); addEventListener('blur', () => { this.down.clear(); this.touch = 0; }); addEventListener('gamepadconnected', () => { this.onpad?.(true); }); addEventListener('gamepaddisconnected', () => this.onpad?.(false));
  }
  block(c) { return /^Arrow|^Space|^Numpad|^Slash|^Quote/.test(c); }
  // menus speak in words
  word(c) { return { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down', Enter: 'ok', Space: 'ok', KeyJ: 'ok', NumpadEnter: 'ok', Numpad1: 'ok', Escape: 'back', Backspace: 'back', KeyP: 'pause', Tab: 'tab' }[c]; }
  key(i) { const m = this.keys[i], a = ALT[i]; let v = 0; for (const k of ACTS) if (this.down.has(m[k]) || (a[k] && this.down.has(a[k]))) v |= BIT[k]; if (v & B.X || !(v & B.V)) return v; return v; }
  pad(g) { if (!g) return 0; let v = 0; const b = (i) => g.buttons[i]?.pressed || g.buttons[i]?.value > 0.45; const x = g.axes[0] ?? 0, y = g.axes[1] ?? 0; if (b(14) || x < -0.45) v |= B.L; if (b(15) || x > 0.45) v |= B.R; if (b(12) || (y < -0.65 && Math.abs(x) < 0.6)) v |= B.U; if (b(13) || y > 0.5) v |= B.D; for (const k in PADS) if (b(PADS[k])) v |= BIT[k]; return v; }
  poll() { // once a frame: pads, also as words for menus
    const L = navigator.getGamepads ? [...navigator.getGamepads()].filter((g) => g && g.connected) : []; this.pads = L.map((g) => this.pad(g)); L.forEach((g, i) => { const v = this.pads[i], p = this.padPrev[i] ?? 0; const d = v & ~p; if (d) this.last = 'pad'; const st = g.buttons[9]?.pressed, ps = this.padSt?.[i]; if (this.nav) { if (d & B.L) this.nav('left', '', i); if (d & B.R) this.nav('right', '', i); if (d & B.U) this.nav('up', '', i); if (d & B.D) this.nav('down', '', i); if (d & B.W) this.nav('ok', '', i); if (d & B.G) this.nav('back', '', i); if (st && !ps) this.nav('pause', '', i); } (this.padSt ??= [])[i] = st; this.padPrev[i] = v; });
  }
  // the buttons of player i; alone, every device is yours
  // a tap shorter than one frame still counts: it waits in `lat` for the next step of the rules
  get(i) { const l = this.two ? this.lat[i] : i ? 0 : this.lat[0] | this.lat[1]; if (this.two) this.lat[i] = 0; else if (!i) this.lat[0] = this.lat[1] = 0; return this.on ? l | this.held(i) : 0; }
  held(i) { if (!this.two) return i ? 0 : this.key(0) | this.key(1) | this.touch | (this.pads[0] ?? 0) | (this.pads[1] ?? 0); const p = this.pads; return this.key(i) | (i ? (p.length > 1 ? p[1] : 0) : (p[0] ?? 0) | this.touch); }
}

// ---------------------------------------------------------------- glass
// Every finger is matched to the nearest button under it, may slide from one to the next, and counts from the first touch.
export const LAYOUT = { // centre from the left or right lower corner, and size, in hundredths of the screen's height
  pad: { side: 0, x: 28, y: 29, r: 23.5 }, fast: { side: 1, x: 41, y: 18, r: 11.5 }, heavy: { side: 1, x: 17, y: 28, r: 11.5 }, low: { side: 1, x: 63, y: 12, r: 9 }, grab: { side: 1, x: 41, y: 42.5, r: 9 }, skill: { side: 1, x: 17.5, y: 53, r: 9.5 }, finisher: { side: 1, x: 62.5, y: 34.5, r: 9.5 } };
export class Touch {
  constructor(input, root, icon, saved) {
    this.input = input; this.root = root; this.L = JSON.parse(JSON.stringify(LAYOUT)); this.scale = 1; this.alpha = 0.85; if (saved) this.restore(saved); this.f = new Map(); this.el = {}; this.vib = true; const mk = (k, c, h) => { const d = document.createElement('div'); d.className = 'tb ' + c; d.innerHTML = h; root.append(d); this.el[k] = d; return d; };
    mk('pad', 'tpad', `<i class="hub"></i>${['left', 'right', 'down', 'stepin', 'stepout'].map((n) => `<b class="z ${n}">${icon(n)}</b>`).join('')}`); for (const k of ['fast', 'heavy', 'low', 'grab', 'skill', 'finisher']) mk(k, 't' + k, `<span>${icon(k === 'skill' ? 'kalpe' : k)}</span><em>${k[0].toUpperCase() + k.slice(1)}</em>${k === 'skill' ? '<u></u>' : ''}`);
    const on = (e) => { if (this.edit) return this.editing(e); if (!this.live) return; e.preventDefault(); this.input.last = 'touch'; const w = innerWidth, h = innerHeight; const seen = new Set(); for (const t of e.touches) { seen.add(t.identifier); const z = this.find(t.clientX, t.clientY, w, h, this.f.get(t.identifier)); if (z) this.f.set(t.identifier, z); else this.f.delete(t.identifier); } for (const k of [...this.f.keys()]) if (!seen.has(k)) this.f.delete(k); this.sum(); };
    for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) root.addEventListener(n, on, { passive: false }); this.place();
  }
  restore(s) { for (const k in s.L ?? {}) if (this.L[k]) Object.assign(this.L[k], s.L[k]); this.scale = s.scale ?? 1; this.alpha = s.alpha ?? 0.85; }
  save() { return { L: Object.fromEntries(Object.entries(this.L).map(([k, q]) => [k, { x: +q.x.toFixed(1), y: +q.y.toFixed(1), r: +q.r.toFixed(1) }])), scale: this.scale, alpha: this.alpha }; }
  reset() { this.L = JSON.parse(JSON.stringify(LAYOUT)); this.scale = 1; this.alpha = 0.85; this.place(); }
  at(k, w = innerWidth, h = innerHeight) { const q = this.L[k]; const u = Math.min(h, w * 0.56) / 100; const s = getComputedStyle(document.documentElement); const il = parseFloat(s.getPropertyValue('--sl')) || 0, ir = parseFloat(s.getPropertyValue('--sr')) || 0; const r = q.r * u * this.scale; return [q.side ? w - ir - q.x * u : il + q.x * u, h - q.y * u, r]; }
  place() { const w = innerWidth, h = innerHeight; this.spot = {}; for (const k in this.el) { const [x, y, r] = this.spot[k] = this.at(k, w, h); const e = this.el[k]; e.style.cssText = `width:${r * 2}px;height:${r * 2}px;transform:translate(${x - r}px,${y - r}px);--r:${r}px`; } this.root.style.setProperty('--ta', this.alpha); }
  find(x, y, w, h, was) {
    const [px, py, pr] = this.at('pad', w, h); const dx = x - px, dy = y - py; const inPad = Math.hypot(dx, dy) < pr * (was?.pad ? 2.2 : 1.35) && x < w * 0.55; if (inPad && !(was && !was.pad)) { const a = dx / pr, b = dy / pr; let m = 0; const dead = 0.16; if (b < -0.42 && Math.abs(a) < -b * 1.25) { m = a < 0 ? B.U : B.V; if (was?.pad && was.m & (B.U | B.V)) m = was.m & (B.U | B.V); } else { if (a < -dead) m |= B.L; else if (a > dead) m |= B.R; if (b > 0.34 && b > Math.abs(a) * 0.55) m |= B.D; if (b > 0.5 && Math.abs(a) < b * 0.5) m = B.D; } return { pad: 1, m }; }
    let best = null, bd = 1e9; for (const k of ['fast', 'heavy', 'low', 'grab', 'skill', 'finisher']) { if (k === 'finisher' && !this.fin) continue; const [bx, by, r] = this.at(k, w, h); const d = Math.hypot(x - bx, y - by) - r; if (d < bd) { bd = d; best = [k, r]; } } if (best && bd < best[1] * 0.42 && !(was?.pad)) return { k: best[0], m: BIT[best[0]] }; return null;
  }
  sum() { let m = 0; for (const z of this.f.values()) m |= z.m; const d = m & ~this.input.touch; this.input.touch = m; this.input.lat[0] |= d; if (d && this.vib) navigator.vibrate?.(8); for (const k of ['fast', 'heavy', 'low', 'grab', 'skill', 'finisher']) this.el[k].classList.toggle('on', !!(m & BIT[k])); const p = this.el.pad.children; [[1, B.L], [2, B.R], [3, B.D], [4, B.U], [5, B.V]].forEach(([i, b]) => p[i].classList.toggle('on', !!(m & b))); }
  done() { this.edit = false; this.onsel = this.sel = null; this.fin = 0; this.root.onpointerdown = this.root.onpointerup = this.root.onpointermove = null; this.root.classList.remove('edit'); this.el.finisher.classList.remove('ready'); for (const k in this.el) this.el[k].classList.remove('sel'); }
  show(on) { this.live = on; this.root.classList.toggle('show', on || !!this.edit); if (!on) { this.f.clear(); this.input.touch = 0; this.sum(); } }
  scene(on) { if (on !== this.sc) { this.sc = on; this.root.classList.toggle('scene', on); } } // while a scene plays the buttons step back, but still answer
  // a button in front of a fighter turns to glass: P is a list of points on the screen, 0 to 1 from the lower left
  under(P) { const w = innerWidth, h = innerHeight; for (const k in this.el) { const [x, y, r] = this.spot[k]; const on = !!this.live && P.some((q) => Math.hypot(q[0] * w - x, (1 - q[1]) * h - y) < r * (k === 'pad' ? 0.96 : 1.12)); const e = this.el[k]; if (e.gl !== on) { e.gl = on; e.classList.toggle('glass', on); } } }
  hero(id, icon) { this.el.skill.querySelector('span').innerHTML = icon(id); }
  state(cd, fin) { const s = this.el.skill; if (cd !== this.cd) { this.cd = cd; s.style.setProperty('--cd', cd.toFixed(3)); s.classList.toggle('wait', cd > 0); } if (fin !== this.fin) { this.fin = fin; this.el.finisher.classList.toggle('ready', !!fin); } }
  // moving and sizing the buttons by hand: drag one, or two fingers to size it
  editing(e) { e.preventDefault(); const w = innerWidth, h = innerHeight; const u = Math.min(h, w * 0.56) / 100; const T = [...e.touches]; if (e.type === 'touchstart' && T.length === 1) this.pickAt(T[0].clientX, T[0].clientY); if (!this.sel || e.type === 'touchend') { this.pg = null; return; } if (T.length === 1 && this.grab) this.moveTo(T[0].clientX, T[0].clientY); if (T.length === 2) { const d = Math.hypot(T[0].clientX - T[1].clientX, T[0].clientY - T[1].clientY); const q = this.L[this.sel]; if (this.pg) q.r = Math.min(38, Math.max(6, this.pr * d / this.pg)); else { this.pg = d; this.pr = q.r; } this.place(); this.onsel?.(this.sel); } void u; }
  pickAt(x, y) { let b = null, m = 1e9; for (const k in this.el) { const [bx, by, r] = this.at(k); const d = Math.hypot(x - bx, y - by) / r; if (d < m) { m = d; b = k; } } if (m > 1.3) return; const [bx, by] = this.at(b); this.sel = b; this.grab = [x - bx, y - by]; for (const k in this.el) this.el[k].classList.toggle('sel', k === b); this.onsel?.(b); }
  moveTo(x, y) { const w = innerWidth, h = innerHeight; const u = Math.min(h, w * 0.56) / 100; const q = this.L[this.sel]; const X = Math.min(w - 10, Math.max(10, x - this.grab[0])), Y = Math.min(h - 10, Math.max(10, y - this.grab[1])); const s = getComputedStyle(document.documentElement); const il = parseFloat(s.getPropertyValue('--sl')) || 0, ir = parseFloat(s.getPropertyValue('--sr')) || 0; q.x = (q.side ? w - ir - X : X - il) / u; q.y = (h - Y) / u; this.place(); }
}
