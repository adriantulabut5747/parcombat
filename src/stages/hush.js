// The Hush, alive: hundreds of small flames, veils that breathe, black water; in the last round the candles go out one crowd after another.
import { C } from '../view/fx.js';
import { flames, halos, mist, rays, water, motes, tip, lerp, mix3, flick } from './live.js';
const WARM = [1.0, 0.56, 0.22];
export default {
  name: 'The Hush', place: 'A drowned hall of veils', half: 6.0, depth: 1.45, wet: 0.55, rain: 0, floor: 'stone', step: 'stone', music: 'hush', amb: 'hush', wall: 'stone', dust: [0.42, 0.37, 0.30], chip: [0.40, 0.34, 0.27],
  light: { uKeyDir: [0.25, 0.70, 0.66], uKeyCol: [2.35, 1.72, 1.05], uSky: [0.20, 0.17, 0.14], uGround: [0.14, 0.095, 0.06], uSide: [0.10, 0.05, 0.02], uRimDir: [-0.55, 0.40, -0.73], uRimCol: [2.7, 1.50, 0.62], uRim2Dir: [0.65, 0.35, -0.70], uRim2Col: [1.9, 1.35, 0.85], uFogCol: [0.032, 0.032, 0.032], uFog: [7, 0.030, 1.0, 0.16], uExpo: 1.25, uEnvK: 1.0, uFlashCol: [1.5, 1.7, 2.0], uFlashDir: [0, 0.9, -0.3] },
  grade: { lift: [0.010, 0.007, 0.004], gain: [0.99, 1.0, 1.02], bloom: 1.05, sat: 0.93, con: 0.24 },
  setup(s) {
    const fl = s.meta.flames; s.fl = flames(s, fl, { fat: 0.36, wild: 0.16, sp: 1.3 }); s.grp = fl.map((q) => q[4]); s.gs = [...new Set(s.grp)]; const cen = s.gs.map((g) => { const L = fl.filter((q) => q[4] === g); const m = [0, 1, 2].map((k) => L.reduce((a, q) => a + q[k], 0) / L.length); return [m[0], m[1] + 0.05, m[2] + 0.08, g >= 30 && g < 50 ? 1.5 : 0.85]; }); s.cen = cen; s.ha = halos(s, cen, WARM, 0.34); s.on = s.gs.map(() => 1); s.want = s.gs.map(() => 1);
    s.water = water(s, { y: -0.95, z1: -2.9, ripple: 0.22, deep: [0.004, 0.005, 0.006], far: 22, spec: 1.6 }); s.mist = mist(s, [[-3, 0.1, -6.2, 14, 1.8, 0.16, 0.05], [4, 0.4, -7.5, 16, 2.4, 0.14, -0.04], [0, 0.0, -9, 26, 3.0, 0.20, 0.03]], [0.10, 0.075, 0.05]);
    s.ray = rays(s, [[1.6, 7, 0.0, 0.0, -1.3, 0.7, 2.6, 0.5], [2.1, 7, 0.9, 0.0, -2.2, 0.4, 1.3, 0.35], [1.0, 7, -1.0, 0.0, -2.0, 0.3, 1.0, 0.3]], [0.55, 0.68, 0.90]); s.ray.material.uniforms.uK.value = 0; s.dust = motes(s, { n: 110, box: [-6.5, 6.5, 0.1, 3.6, -3.4, 2.6], size: 0.011, col: [0.42, 0.30, 0.17], vel: [0.03, 0.02, 0.01], sway: 0.25 }); s.shared.uWind.value = 0.35; s.k = 0; s.down = {};
  },
  update(s, dt, sim, F) {
    const last = sim?.S.last ? 1 : 0; const t = s.time; if (!last) { s.lt = 0; s.want.fill(1); } else { s.lt = (s.lt ?? 0) + dt / 60; s.gs.forEach((g, i) => { if (g === 9) return; s.want[i] = s.lt > 1.0 + i * 0.34 ? 0 : 1; }); }
    for (const n of ['L', 'R']) { const q = s.down[n]; if (!q) continue; q.t = Math.min(1, q.t + dt / 26); const e = q.t < 0.8 ? (q.t / 0.8) ** 2 : 1 - 0.05 * Math.sin((q.t - 0.8) * 15.7); const p = s.parts['can' + n]; tip(p, p.userData.pivot, 'z', (n === 'L' ? -1 : 1) * -1.42 * e, [0, 0.03 * e, 0]); const i = s.gs.indexOf(n === 'L' ? 40 : 41); s.want[i] = 0; if (q.t > 0.1) s.on[i] = 0; }
    let sum = 0; s.gs.forEach((g, i) => { const w = s.want[i]; if (s.on[i] > 0.02 && w === 0 && F && Math.random() < 0.08 * dt) { const c = s.cen[i]; F.fx.add({ c: C.SMOKE, x: c[0], y: c[1] + 0.1, z: c[2], vy: 0.008, s: 0.05, gs: 0.004, col: [0.20, 0.18, 0.16], a: 0.35, l: 80 }); } s.on[i] += (w - s.on[i]) * (w ? 0.05 : 0.11) * dt; sum += s.on[i]; s.ha.set(i, s.on[i] * flick(t, i)); }); for (let j = 0; j < s.grp.length; j++) s.fl.set(j, s.on[s.gs.indexOf(s.grp[j])]);
    const lit = sum / s.gs.length; s.k += ((1 - lit) - s.k) * 0.05 * dt; const k = s.k; const L = s.L; s.shared.uLT.value.setRGB(...mix3([1, 1, 1], [0.24, 0.30, 0.42], k)); s.bt.uBT.value.setRGB(...mix3([1, 1, 1], [0.30, 0.38, 0.52], k)); s.ray.material.uniforms.uK.value = k * 0.9; s.shared.uGlowK.value = 1 - 0.7 * k; s.ha.m.material.uniforms.uK.value = 0.34;
    L.uKeyCol.value.setRGB(...mix3([2.35, 1.72, 1.05], [1.55, 1.95, 2.55], k)); L.uKeyDir.value.set(lerp(0.25, 0.28, k), lerp(0.70, 0.90, k), lerp(0.66, 0.34, k)).normalize(); L.uSky.value.setRGB(...mix3([0.20, 0.17, 0.14], [0.10, 0.13, 0.19], k)); L.uGround.value.setRGB(...mix3([0.14, 0.095, 0.06], [0.03, 0.035, 0.05], k)); L.uRimCol.value.setRGB(...mix3([2.7, 1.5, 0.62], [1.5, 2.1, 3.1], k)); L.uRim2Col.value.setRGB(...mix3([1.9, 1.35, 0.85], [1.6, 0.85, 0.35], k)); s.shared.uWind.value = 0.35 + 0.5 * Math.max(0, Math.sin(t * 0.23)) ** 6 + k * 0.35;
    const pl = L.uPL.value, pc = L.uPC.value; const P = [[-1.95, 2.9, -3.6, s.gs.indexOf(31)], [2.05, 3.0, -3.8, s.gs.indexOf(32)], [0, 0.9, -4.6, s.gs.indexOf(9)]]; P.forEach(([x, y, z, i], n) => { const f = flick(t, n) * (i >= 0 ? s.on[i] : 1); pl[n].set(x, y, z, 7); { const q = n === 2 ? 0.40 : 1; pc[n].setRGB(3.0 * f * q, 1.55 * f * q, 0.58 * f * q); }; });
  },
  event(s, e, F) {
    if (e.k === 'splat' && !e.ent) { const n = e.dir < 0 ? 'L' : 'R'; if (!s.down[n]) { s.down[n] = { t: 0 }; F.fx.sparks(e.x, 1.6, -1.6, -e.dir, 3, [1, 0.6, 0.25]); F.fx.chips(e.x, 1.4, -1.6, -e.dir, 16, [0.75, 0.66, 0.46], 0.035, 0.05); F.sound('blkm1', { x: e.x, v: 0.8 }); F.sound('crack', { x: e.x, v: 0.5 }); } }
    if (e.k === 'round' && e.n === 1) { for (const n in s.down) { const p = s.parts['can' + n]; tip(p, p.userData.pivot, 'z', 0); } s.down = {}; }
  },
};
