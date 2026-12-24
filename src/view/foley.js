// Small sounds of things: an umbrella snapping open, a book, a fan; and what each fighter handles while they walk in.
import { CH } from '../anim/rig.js';
// own number of the fighter → [opening: sound, loudness, rate, closing: loudness, rate]
const GEAR = { mae: [['umbrella', 0.85, 1, 0.45, 1.3], ['rustle', 0.7, 1.45, 0.4, 1.8]], calli: [['ui_page', 0.6, 0.85, 0.7, 0.6]] };
const IN = { // frame of the entrance, sound, loudness, rate
  kalpe: [[50, 'rustle', 0.6, 0.9], [64, 'draw', 0.7, 1], [82, 'swb0', 0.35, 1.2]], shade: [[22, 'crows', 0.7, 1], [40, 'rustle', 0.9, 0.8], [92, 'draw', 0.35, 1.3]], mae: [[52, 'spin', 0.8, 1]],
  bourbon: [[84, 'earth', 0.7, 0.9], [102, 'hit20', 0.4, 0.7]], emman: [[57, 'wood', 0.6, 1.1], [84, 'swb1', 0.5, 0.8], [90, 'draw', 0.3, 0.7]], ken: [[14, 'swc', 0.35, 0.8], [34, 'swc', 0.4, 0.9], [54, 'swc', 0.45, 1], [73, 'swc', 0.7, 1.2]],
  harry: [[42, 'reel', 0.6, 1], [62, 'swc', 0.7, 1]], william: [[12, 'st_wood1', 0.7, 1.4], [27, 'st_wood2', 0.7, 1.5], [84, 'swb1', 0.3, 1.3], [97, 'blkm0', 0.35, 1.4]], calli: [[106, 'swb2', 0.4, 1.1]],
  sniper: [[62, 'draw', 0.6, 1.15], [98, 'swb0', 0.35, 1.3]], henry: [[50, 'rustle', 0.8, 0.7], [82, 'blkm1', 0.6, 0.7], [82, 'deep', 0.4, 0.9]] };
export class Foley {
  constructor() { this.on = [[], []]; this.t = [-1, -1]; }
  gear(i, id, p, x, snd, mute) { const G = GEAR[id]; if (!G) return; G.forEach((g, k) => { const v = p[CH.x + k], w = this.on[i][k]; if (w === undefined || mute) this.on[i][k] = v > 0.3; else if (!w && v > 0.42) { this.on[i][k] = true; snd(g[0], { x, v: g[1], rate: g[2] }); } else if (w && v < 0.2) { this.on[i][k] = false; snd(g[0], { x, v: g[3], rate: g[4] }); } }); }
  intro(i, id, t, x, snd) { const a = this.t[i]; this.t[i] = t; if (t <= a || t - a > 12) return; for (const [f, n, v, rate] of IN[id] ?? []) if (a < f && t >= f) snd(n, { x, v, rate }); }
}
