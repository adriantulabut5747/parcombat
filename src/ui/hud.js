// What is written over the fight: life, time, rounds, the skill coming back, combos at the edges, great words up high.
import { el, icon, portrait } from './kit.js';
import { ACT as A, PH } from '../sim/sim.js';
const SIDE = (s, F, pips) => `<div class="side ${s}"><div class="bar"><div class="in"><b class="lag"></b><b class="hp"></b><b class="hit"></b></div></div><div class="port"><img alt="" src="${portrait(F.art ?? F.id)}"></div><div class="nm">${F.name}<small></small></div><div class="pips">${'<i></i>'.repeat(pips)}</div><div class="cd full">${icon(F.id)}</div><div class="fr">${icon('finisher')}</div></div><div class="combo ${s}"><b></b><span>hits</span><em></em></div><div class="word ${s}"></div>`;
export class Hud {
  constructor(root, o) { this.root = root; this.o = o; }
  build(chars, rounds, o = {}) {
    this.ch = chars; this.clean = true; const r = this.root; r.className = 'clean'; // bars come in when the fight does
    r.innerHTML = SIDE('l', chars[0], rounds) + SIDE('r', chars[1], rounds) + `<div class="clock"></div><div class="ann"></div><div class="sub"></div><div class="net"></div>${o.pause ? `<div class="pz">${icon('pause')}</div>` : ''}`;
    const q = (s, k) => r.querySelector(`.side.${s} ${k}`); this.s = ['l', 'r'].map((s, i) => ({ hp: q(s, '.hp'), lag: q(s, '.lag'), bar: q(s, '.bar'), hit: q(s, '.hit'), port: q(s, '.port'), pips: [...r.querySelectorAll(`.side.${s} .pips i`)], cd: q(s, '.cd'), fr: q(s, '.fr'), tag: q(s, '.nm small'), combo: r.querySelector('.combo.' + s), word: r.querySelector('.word.' + s), v: 1, l: 1, w: 0, hold: 0, cdv: -1, n: 0, off: 0, max: chars[i].hp, fury: 0, fin: 0 }));
    this.clock = r.querySelector('.clock'); this.ann_ = r.querySelector('.ann'); this.sub_ = r.querySelector('.sub'); this.net_ = r.querySelector('.net'); this.pz = r.querySelector('.pz'); if (this.pz) this.pz.onclick = o.pause; this.t = -1; this.show(true);
  }
  show(on) { this.root.classList.toggle('on', on); }
  tag(i, t) { this.s[i].tag.textContent = t; }
  set(e, v) { e.style.transform = `scaleX(${v.toFixed(4)})`; }
  update(S, dt, sim) {
    const clean = S.ph === PH.INTRO || S.ph === PH.MATCH || S.p[0].act === A.CINE || S.p[1].act === A.CINE; if (clean !== this.clean) { this.clean = clean; this.root.classList.toggle('clean', clean); }
    for (let i = 0; i < 2; i++) {
      const q = this.s[i], f = S.p[i], o = S.p[1 - i]; const v = Math.max(0, f.hp / q.max);
      if (Math.abs(v - q.v) > 1e-4) { if (v < q.v) { q.hold = 26; q.fl = 5; q.hit.style.transformOrigin = '100% 50%'; } else if (v > q.l) q.l = v; q.v = v; this.set(q.hp, v); } if (q.fl > 0) { q.fl -= dt; q.hit.style.opacity = q.fl > 0 ? 0.75 : 0; this.set(q.hit, v); }
      const busy = f.cmb > 0 && (f.act === A.HURT || f.act === A.AIR || f.act === A.SPLAT || f.act === A.THROWN || f.act === A.VICTIM || f.act === A.CAUGHT); if (!busy) q.hold -= dt; if (q.l > q.v && q.hold <= 0) { q.l = Math.max(q.v, q.l - 0.011 * dt); this.set(q.lag, q.l); } else if (q.l !== q.lp) { this.set(q.lag, q.l); } q.lp = q.l;
      if (f.wins !== q.w) { q.w = f.wins; q.pips.forEach((e, k) => e.classList.toggle('on', k < f.wins)); }
      const fy = f.fury && f.hp > 0 ? 1 : 0; if (fy !== q.fury) { q.fury = fy; q.port.classList.toggle('fury', !!fy); q.bar.classList.toggle('low', !!fy); } const fin = fy && !f.fin ? 1 : 0; if (fin !== q.fin) { q.fin = fin; q.fr.classList.toggle('on', !!fin); }
      const cm = sim.env.ch[i].cdMax || 720; const c = 1 - f.cd / cm; const cs = Math.round(c * 60); if (cs !== q.cdv) { if (cs >= 60 && q.cdv >= 0 && q.cdv < 60) { q.cd.classList.remove('full'); void q.cd.offsetWidth; q.cd.classList.add('full'); } q.cdv = cs; q.cd.style.setProperty('--v', (cs / 60).toFixed(3)); }
      // the count belongs to the one who strikes
      const n = o.cmb; if (n >= 2 && busyOf(o)) { if (n !== q.n) { q.n = n; q.combo.children[0].textContent = n; q.combo.classList.remove('pop'); void q.combo.offsetWidth; q.combo.classList.add('on', 'pop'); } q.combo.children[2].textContent = `${o.cdmg} damage`; q.off = 70; } else if (q.off > 0) { q.off -= dt; if (q.off <= 0) { q.combo.classList.remove('on'); q.n = 0; } } else q.n = 0;
    }
    const t = sim.env.train ? -2 : Math.ceil(S.time / 60); if (t !== this.t) { this.t = t; this.clock.textContent = t === -2 ? '–' : t; this.clock.classList.toggle('hot', t >= 0 && t <= 10); }
  }
  word(i, t, hue) { const e = this.s[i].word; e.textContent = t; e.style.color = hue ?? ''; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }
  say(t, small = '', d = 1.3, slam = false) { const e = this.ann_; e.innerHTML = `<span>${t}</span>${small ? `<small>${small}</small>` : ''}`; e.style.setProperty('--d', d + 's'); e.className = 'ann'; void e.offsetWidth; e.className = `ann ${slam ? 'slam' : 'go'}${this.close ? ' low' : ''}`; }
  near(on) { if (on === this.close) return; this.close = on; this.ann_.classList.add('gone'); } // the picture cuts to a face or away from it: the big word makes room
  quiet() { this.ann_.className = 'ann'; this.sub_.classList.remove('on'); }
  sub(who, t) { if (!t) { this.sub_.classList.remove('on'); return; } this.sub_.innerHTML = `<b>${who}</b>${t}`; this.sub_.classList.add('on'); }
  net(t, bad) { this.net_.textContent = t; this.net_.classList.toggle('bad', !!bad); }
}
const busyOf = (o) => o.act === A.HURT || o.act === A.AIR || o.act === A.SPLAT || o.act === A.THROWN || o.act === A.VICTIM || o.act === A.CAUGHT || o.act === A.DOWN || o.hp <= 0;
void el;
