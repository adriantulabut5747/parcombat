// Small helpers for the screens.
import icons from '../gen/icons.json';
export const $ = (s, r = document) => r.querySelector(s);
export const el = (tag, cls = '', html = '', at = {}) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; for (const k in at) { if (k.startsWith('on')) e.addEventListener(k.slice(2), at[k]); else if (k === 'data') Object.assign(e.dataset, at[k]); else e.setAttribute(k, at[k]); } return e; };
const at = Object.fromEntries(icons.names.map((n, i) => [n, [i % icons.col, (i / icons.col) | 0]]));
export const icon = (n) => { const p = at[n] ?? at.swords; return `<i class="ic" style="background-position:${(p[0] / (icons.col - 1)) * 100}% ${(p[1] / (icons.rows - 1)) * 100}%"></i>`; };
export const btn = (label, fn, cls = '', data = {}) => el('button', 'btn nav ' + cls, `<span>${label}</span>`, { type: 'button', onclick: fn, data });
export const portrait = (id, k = 'h') => `${portrait.base}assets/f/${id}/${k}.webp${portrait.v}`;
portrait.base = ''; portrait.v = '';
// moves the gold mark between things that can be chosen, by where they stand on the screen
export class Focus {
  constructor(sound) { this.root = null; this.cur = null; this.snd = sound; }
  list() { return this.root ? [...this.root.querySelectorAll('.nav')].filter((e) => !e.disabled && e.offsetParent !== null && !e.classList.contains('off')) : []; }
  set(root, first) { this.root = root; this.cur?.classList.remove('foc'); this.cur = null; const e = typeof first === 'string' ? root?.querySelector(first) : first; const L = this.list(); this.to(e ?? L[0], true); }
  to(e, quiet) { if (!e || e === this.cur) return; this.cur?.classList.remove('foc'); this.cur = e; e.classList.add('foc'); e.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); e.dispatchEvent(new CustomEvent('foc', { bubbles: true })); if (!quiet) this.snd('move'); }
  go(d) { const L = this.list(); if (!L.length) return; if (!this.cur || !L.includes(this.cur)) { this.to(L[0]); return; } const a = this.cur.getBoundingClientRect(); const ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, m = 1e9; for (const e of L) { if (e === this.cur) continue; const b = e.getBoundingClientRect(); const dx = b.left + b.width / 2 - ax, dy = b.top + b.height / 2 - ay; const f = d === 'left' ? -dx : d === 'right' ? dx : d === 'up' ? -dy : dy; const s = d === 'left' || d === 'right' ? Math.abs(dy) : Math.abs(dx); if (f < 4) continue; const over = d === 'left' || d === 'right' ? b.top < a.bottom - 2 && b.bottom > a.top + 2 : b.left < a.right - 2 && b.right > a.left + 2; const q = f + s * (over ? 0.4 : 2.4); if (q < m) { m = q; best = e; } } if (best) this.to(best); }
  ok() { if (this.cur) { this.cur.click(); return true; } return false; }
}
