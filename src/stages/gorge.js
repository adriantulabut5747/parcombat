// The Gorge Rig, alive: rivers of mist, a wind that swings the hung walks and the load on the hook; in the last round the sun comes over the ridge.
import { C } from '../view/fx.js';
import { halos, mist, rays, motes, tip, lerp, mix3, flick } from './live.js';
const LAN = [1.0, 0.62, 0.30]; const SUN = [-0.287, 0.057, -0.956];
export default {
  name: 'The Gorge Rig', place: 'Timber and rope, first light', half: 6.0, low: 1.2, depth: 1.45, wet: 0.16, rain: 0, floor: 'wood', step: 'wood', music: 'gorge', amb: 'wind', wall: 'wood', dust: [0.60, 0.50, 0.42], chip: [0.56, 0.42, 0.28],
  light: { uKeyDir: [0.40, 0.66, 0.63], uKeyCol: [2.05, 1.95, 1.95], uSky: [0.34, 0.33, 0.36], uGround: [0.24, 0.17, 0.13], uSide: [0.16, 0.08, 0.04], uRimDir: [-0.62, 0.34, -0.70], uRimCol: [4.0, 2.25, 1.15], uRim2Dir: [0.66, 0.36, -0.66], uRim2Col: [1.5, 1.45, 1.6], uFogCol: [0.42, 0.40, 0.38], uFog: [9, 0.012, 0.6, 0.12], uExpo: 1.0, uEnvK: 1.0, uFlashCol: [1.6, 1.4, 1.2], uFlashDir: [0, 0.8, -0.4] },
  grade: { lift: [0.010, 0.005, 0.004], gain: [1.03, 0.99, 0.96], bloom: 0.9, sat: 1.04, con: 0.24 },
  setup(s) {
    s.mist = mist(s, [[-8, -1.9, -7.5, 26, 3.4, 0.36, 0.09], [7, -1.6, -10, 30, 4.0, 0.36, 0.07], [0, -1.6, -16, 50, 5.4, 0.40, 0.05], [0, -0.6, -26, 80, 8, 0.36, 0.035], [-4, 1.6, -13, 26, 2.2, 0.16, 0.12], [3, -1.7, 5.4, 22, 1.5, 0.16, 0.14]], [0.80, 0.62, 0.52]);
    s.ray = rays(s, [[-6, 6.4, 0.6, -0.8, -2.8, 0.7, 2.0, 0.34], [-7.5, 6.0, -2.2, -0.8, -3.6, 0.6, 1.9, 0.32], [-4.4, 6.8, 3.0, -0.8, -3.2, 0.5, 1.7, 0.28], [-9, 5.0, -4.6, -0.8, -4.4, 0.6, 1.8, 0.30]], [1.0, 0.66, 0.34]); s.ray.material.uniforms.uK.value = 0.12;
    s.lan = s.meta.lan; s.ha = halos(s, s.lan.map((q) => [...q, 0.65]), LAN, 0.30); s.leaf = motes(s, { n: 34, box: [-8, 8, -0.4, 4.0, -4.5, 2.4], size: 0.032, col: [0.62, 0.36, 0.16], kind: 2, vel: [1.1, -0.18, 0.08], sway: 0.5, glow: 0, windy: 0.8 }); s.dust = motes(s, { n: 70, box: [-7, 7, 0, 3.6, -3.4, 2.4], size: 0.010, col: [0.75, 0.55, 0.38], vel: [0.35, 0.03, 0.02], sway: 0.3, windy: 0.7 });
    s.sw = [0, 1, 2].map((i) => ({ a: 0, v: 0, b: 0, w: 0, i })); s.ld = { a: 0, v: 0 }; s.gust = 0; s.k = 0; s.down = {}; s.snap = null;
  },
  update(s, dt, sim, F) {
    const last = sim?.S.last ? 1 : 0; const t = s.time; s.k += (last - s.k) * 0.010 * dt; const k = s.k, L = s.L; const g = 0.5 + 0.5 * Math.sin(t * 0.41) * Math.sin(t * 0.23 + 1) + 0.25 * Math.sin(t * 1.1) * Math.sin(t * 0.13); s.gust += (g - s.gust) * 0.03 * dt; const w = s.gust * (1 + 0.6 * k); s.shared.uWind.value = 0.55 + w * 1.1;
    for (const q of s.sw) { const p = s.parts['sw' + q.i]; if (!p || p.visible === false) continue; q.v += ((w * 0.05 - 0.012) * (1 + Math.sin(t * 2 + q.i)) * 0.0034 - q.a * 0.0011 - q.v * 0.004) * dt; q.a += q.v * dt; q.b += (Math.sin(t * 0.9 + q.i * 2) * 0.028 * w - q.b) * 0.04 * dt; let mv = [0, 0, 0]; if (s.snap && q.i === 1) { const n = s.snap.t; if (n > 0) { mv = [-0.02 * n, -0.0042 * n * n, 0]; q.w = Math.min(1.2, n * 0.03); if (n > 90) p.visible = false; } } tip(p, p.userData.pivot, 'z', q.a + (q.w ?? 0), mv); }
    if (last && !s.snap && s.k > 0.35) { s.snap = { t: 0 }; F?.sound?.('crack', { x: -1, v: 0.7 }); F?.sound?.('wood', { x: -1, v: 0.6 }); } if (s.snap) s.snap.t += dt; if (!last && s.snap) { s.snap = null; const p = s.parts.sw1; p.visible = true; s.sw[1].w = 0; }
    s.ld.v += (w * 0.0003 - s.ld.a * 0.0016 - s.ld.v * 0.006) * dt; s.ld.a += s.ld.v * dt; const ld = s.parts.load; tip(ld, ld.userData.pivot, 'z', s.ld.a + Math.sin(t * 0.8) * 0.02); s.lan.forEach((q, i) => { const p = s.parts['lan' + i]; tip(p, p.userData.pivot, 'z', Math.sin(t * 1.9 + i * 2) * 0.05 * (0.4 + w) + w * 0.05); });
    for (const n of ['L', 'R']) { const q = s.down[n]; if (!q) continue; q.t += dt; const p = s.parts['end' + n], d = n === 'L' ? -1 : 1; const m = q.t; tip(p, p.userData.pivot, 'z', -d * Math.min(2.4, m * 0.040), [d * m * 0.018, m > 16 ? -0.0042 * (m - 16) ** 2 : 0, 0]); if (m > 80) p.visible = false; }
    // the sun
    const e = k * k * (3 - 2 * k); const B = s.bt; const y = lerp(0.015, 0.105, e); const n = Math.hypot(SUN[0], y, SUN[2]); B.uSun.value.set(SUN[0] / n, y / n, SUN[2] / n, 0.036); B.uSunC.value.setRGB(2.6 * e, 1.75 * e, 0.85 * e); B.uBT.value.setRGB(...mix3([0.90, 0.98, 1.08], [1.10, 0.86, 0.62], e)); s.shared.uLT.value.setRGB(...mix3([0.92, 1.0, 1.12], [1.32, 1.08, 0.84], e)); s.ray.material.uniforms.uK.value = 0.12 + 0.62 * e; s.mist.material.uniforms.uC.value.setRGB(...mix3([0.62, 0.68, 0.72], [0.84, 0.57, 0.35], e));
    L.uRimCol.value.setRGB(...mix3([4.2, 2.9, 1.9], [6.8, 3.9, 1.7], e)); L.uRimDir.value.set(lerp(-0.62, -0.50, e), lerp(0.34, 0.42, e), -0.72).normalize(); L.uKeyCol.value.setRGB(...mix3([2.05, 1.95, 1.95], [2.75, 2.25, 1.75], e)); L.uSky.value.setRGB(...mix3([0.30, 0.35, 0.42], [0.40, 0.33, 0.28], e)); L.uFogCol.value.setRGB(...mix3([0.36, 0.42, 0.46], [0.64, 0.46, 0.31], e));
    const pl = L.uPL.value, pc = L.uPC.value; s.lan.forEach((q, i) => { const f = flick(t, i) * (1 - 0.6 * e); pl[i].set(q[0], q[1], q[2] + 0.1, 4.5); pc[i].setRGB(2.0 * f, 1.15 * f, 0.50 * f); s.ha.set(i, f); }); s.shared.uGlowK.value = 0.55 - 0.25 * e;
    if (F && Math.random() < 0.02 * dt * (1 + w)) F.fx.add({ c: C.SMOKE, x: -7, y: 0.1 + Math.random() * 0.4, z: -1.5 + Math.random() * 3, vx: 0.05 + 0.04 * w, vy: 0.001, s: 0.5, gs: 0.006, col: [0.62, 0.48, 0.40], a: 0.10, l: 200 });
  },
  event(s, e, F) {
    if (e.k === 'splat' && !e.ent) { const n = e.dir < 0 ? 'L' : 'R'; if (!s.down[n]) { s.down[n] = { t: 0 }; F.fx.chips(e.x + e.dir * 0.2, 0.7, -1.7, -e.dir, 26, [0.56, 0.42, 0.28], 0.05, 0.07); F.sound('wood', { x: e.x }); F.sound('crack', { x: e.x, v: 0.7 }); } s.ld.v += 0.004 * e.dir; }
    if (e.k === 'hit' && e.pow >= 3) { s.ld.v += (Math.random() - 0.5) * 0.004; for (const q of s.sw) q.v += (Math.random() - 0.5) * 0.002; }
    if (e.k === 'round' && e.n === 1) { for (const n in s.down) { const p = s.parts['end' + n]; p.visible = true; tip(p, p.userData.pivot, 'z', 0); } s.down = {}; }
  },
};
