// The Kill Pit, alive: crocodiles that watch and snap, a fire, steam and leaves; in the last round the sun goes and only the fires are left.
import { C } from '../view/fx.js';
import { flames, halos, mist, rays, motes, tip, lerp, mix3, flick } from './live.js';
const FIRE = [1.0, 0.45, 0.14]; const FX = [[-4.05, 1.0, -2.45], [4.15, 1.0, -2.45]];
export default {
  name: 'The Kill Pit', place: 'A hole in the jungle', half: 6.0, depth: 1.45, wet: 0.42, rain: 0, floor: 'mud', step: 'mud', music: 'killpit', amb: 'swamp', wall: 'wood', dust: [0.36, 0.27, 0.18], chip: [0.42, 0.29, 0.17],
  light: { uKeyDir: [0.42, 0.80, 0.42], uKeyCol: [2.95, 2.65, 1.95], uSky: [0.25, 0.32, 0.20], uGround: [0.17, 0.12, 0.07], uSide: [0.05, 0.03, 0.01], uRimDir: [-0.55, 0.45, -0.70], uRimCol: [1.7, 2.1, 1.3], uRim2Dir: [0.62, 0.34, -0.72], uRim2Col: [2.6, 1.55, 0.70], uFogCol: [0.24, 0.34, 0.24], uFog: [8, 0.018, 1.4, 0.10], uExpo: 1.05, uEnvK: 0.8, uFlashCol: [1.5, 1.6, 1.4], uFlashDir: [0, 0.9, -0.3] },
  grade: { lift: [0.004, 0.006, 0.000], gain: [1.02, 1.0, 0.94], bloom: 0.85, sat: 1.06, con: 0.26 },
  setup(s) {
    s.fl = flames(s, s.meta.flames, { fat: 0.62, wild: 0.62, sp: 2.6, inn: [1.0, 0.86, 0.45], out: [1.0, 0.36, 0.06] }); s.ha = halos(s, FX.map((q) => [q[0], q[1] + 0.12, q[2], 1.9]), FIRE, 0.30);
    s.ray = rays(s, [[3.2, 6, -0.6, -0.2, -2.2, 0.7, 1.7, 0.42], [4.6, 6, 1.1, -0.2, -3.2, 0.5, 1.2, 0.36], [0.4, 6, -3.2, -0.2, -2.6, 0.6, 1.3, 0.34], [6.8, 6, 3.6, -0.2, -2.9, 0.6, 1.5, 0.30], [-2.0, 6, -5.8, -0.2, -3.4, 0.5, 1.2, 0.28], [2.6, 6, -1.2, 0.2, 1.4, 0.3, 0.9, 0.10]], [0.72, 0.68, 0.36]);
    s.mist = mist(s, [[0, 0.55, -5.6, 9, 1.2, 0.20, 0.05], [-5, 2.9, -7.5, 18, 2.6, 0.24, 0.04], [6, 3.1, -9, 20, 3.0, 0.26, -0.03]], [0.42, 0.52, 0.36]); s.gnat = motes(s, { n: 90, box: [-7, 7, 0.1, 3.4, -3.6, 2.4], size: 0.010, col: [0.62, 0.58, 0.34], vel: [0.04, 0.015, 0], sway: 0.4 }); s.leaf = motes(s, { n: 20, box: [-7, 7, 0, 4.2, -3.4, 2.2], size: 0.036, col: [0.36, 0.42, 0.14], kind: 2, vel: [0.12, -0.36, 0.02], sway: 0.4, glow: 0 }); s.fly = motes(s, { n: 40, box: [-7, 7, 0.3, 3.0, -4.5, 1.5], size: 0.022, col: [0.70, 1.0, 0.25], kind: 1, vel: [0.05, 0.03, 0], sway: 0.6 }); s.fly.material.uniforms.uK.value = 0;
    s.cr = [0, 1, 2, 3].map((i) => ({ j: 0, jt: 0, n: 2 + i * 1.7, a: 0, lx: 0, x: 0 })); s.k = 0; s.down = {}; s.shared.uWind.value = 0.4;
  },
  update(s, dt, sim, F) {
    const last = sim?.S.last ? 1 : 0; const t = s.time; s.k += (last - s.k) * 0.014 * dt; const k = s.k, L = s.L; const mx = F?.cam?.mx ?? 0;
    // they drift, breathe, turn after the fight, and gape
    s.cr.forEach((c, i) => { const p = s.parts['croc' + i], j = s.parts['jaw' + i]; if (!p) return; const pv = p.userData.pivot, jp = j.userData.pivot, d = p.userData.part.dir; c.n -= dt / 60; if (c.n <= 0) { c.n = (last ? 2.2 : 4.5) + Math.random() * 5; if (Math.random() < 0.6) { c.jt = 0.35 + Math.random() * 0.25; c.hold = 0.8 + Math.random() * 1.6; } } if (c.snap > 0) { c.snap -= dt / 60; c.jt = c.snap > 0.42 ? 0.75 : 0; c.a += ((c.snap > 0.42 ? 0.10 : 0) - c.a) * 0.3 * dt; } else { c.a += (0 - c.a) * 0.06 * dt; if (c.hold > 0) { c.hold -= dt / 60; if (c.hold <= 0) { c.jt = 0; if (F) F.sound('bite', { x: jp[0], v: 0.25 }); } } }
      c.j += (c.jt - c.j) * (c.jt > c.j ? (c.snap > 0 ? 0.35 : 0.04) : 0.45) * dt; c.x = Math.sin(t * 0.17 + i * 2) * (i < 2 ? 0.16 : 0.05) + c.a * 2.4 * d; const lk = i < 2 ? Math.max(-0.22, Math.min(0.22, (mx - pv[0]) * -0.05 * d)) : 0; c.lx += (lk - c.lx) * 0.02 * dt; const br = Math.sin(t * 1.3 + i) * 0.006; const mv = [c.x, br + c.a * 0.5, 0]; tip(p, pv, 'y', c.lx + Math.sin(t * 0.4 + i) * 0.02, mv); const sn = Math.sin(c.lx), cs = Math.cos(c.lx); const q = [jp[0] - pv[0], jp[2] - pv[2]]; tip(j, jp, 'z', c.j * d, [mv[0] + q[0] * cs + q[1] * sn - q[0], mv[1], q[1] * cs - q[0] * sn - q[1]]); });
    tip(s.parts.bait, [0.80, 3.50, -4.1], 'z', Math.sin(t * 0.9) * 0.05 + Math.sin(t * 0.37) * 0.03);
    for (const n of ['L', 'R']) { const q = s.down[n]; if (!q) continue; q.t = Math.min(1, q.t + dt / 34); const p = s.parts['stk' + n]; const e = 1 - (1 - q.t) ** 3; tip(p, p.userData.pivot, 'z', (n === 'L' ? 1 : -1) * 0.62 * e, [(n === 'L' ? -0.22 : 0.22) * e, -0.18 * e, 0]); }
    s.shared.uLT.value.setRGB(...mix3([1, 1, 1], [0.22, 0.23, 0.28], k)); s.bt.uBT.value.setRGB(...mix3([1, 1, 1], [0.15, 0.23, 0.27], k)); s.ray.material.uniforms.uK.value = 1 - 0.75 * Math.min(1, k * 1.5); s.ray.material.uniforms.uC.value.setRGB(...mix3([0.72, 0.68, 0.36], [1.0, 0.34, 0.10], Math.min(1, k * 2))); s.fly.material.uniforms.uK.value = k; s.gnat.material.uniforms.uK.value = 1 - k * 0.7; s.mist.material.uniforms.uC.value.setRGB(...mix3([0.42, 0.52, 0.36], [0.10, 0.15, 0.17], k));
    L.uKeyCol.value.setRGB(...mix3([2.75, 2.45, 1.75], [1.45, 1.20, 1.15], k)); L.uKeyDir.value.set(0.42, lerp(0.80, 0.52, k), lerp(0.42, 0.62, k)).normalize(); L.uSky.value.setRGB(...mix3([0.25, 0.32, 0.20], [0.10, 0.14, 0.18], k)); L.uFogCol.value.setRGB(...mix3([0.24, 0.34, 0.24], [0.04, 0.07, 0.08], k)); L.uRimCol.value.setRGB(...mix3([1.7, 2.1, 1.3], [2.8, 1.2, 0.45], k)); L.uRim2Col.value.setRGB(...mix3([2.6, 1.55, 0.7], [3.4, 1.45, 0.4], k));
    const pl = L.uPL.value, pc = L.uPC.value; FX.forEach((q, i) => { const f = flick(t * 1.2, i * 3) * (1 + 0.9 * k); pl[i].set(q[0], q[1] + 0.35, q[2] + 0.35, 6.5); pc[i].setRGB(4.2 * f, 1.85 * f, 0.52 * f); s.ha.set(i, flick(t * 1.2, i * 3)); }); pl[2].w = 0; s.ha.m.material.uniforms.uK.value = 0.26 + 0.22 * k; s.shared.uGlowK.value = 0.9 + 0.15 * Math.sin(t * 5);
    if (F && Math.random() < (0.10 + 0.25 * k) * dt) { const q = FX[Math.random() < 0.5 ? 0 : 1]; F.fx.add({ c: C.SPARK, x: q[0] + (Math.random() - 0.5) * 0.3, y: q[1] + 0.2, z: q[2], vx: (Math.random() - 0.5) * 0.01, vy: 0.014 + Math.random() * 0.012, vz: 0.003, d: 0.006, s: 0.012, st: 0.6, col: [1, 0.5, 0.14], glow: 1, l: 60 }); }
  },
  event(s, e, F) {
    const snap = (i, d = 0) => { const c = s.cr[i]; c.snap = 0.85 + d; c.hold = 0; F.sound('bite', { x: e.x ?? 0, v: 0.8, at: 0.42 + d }); };
    if (e.k === 'splat' && !e.ent) { const n = e.dir < 0 ? 'L' : 'R'; if (!s.down[n]) { s.down[n] = { t: 0 }; F.fx.chips(e.x + e.dir * 0.2, 0.9, 0, -e.dir, 30, [0.55, 0.38, 0.22], 0.05, 0.07); F.sound('crack', { x: e.x }); } snap(e.dir < 0 ? 2 : 3); }
    if (e.k === 'land' && e.hard >= 1 || e.k === 'ko') { snap(0, 0.1); if (e.k === 'ko') snap(1, 0.3); }
    if (e.k === 'round' && e.n === 1) { for (const n in s.down) tip(s.parts['stk' + n], s.parts['stk' + n].userData.pivot, 'z', 0); s.down = {}; }
  },
};
