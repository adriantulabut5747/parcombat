// The Five Eaves, alive: a pond that carries the moon, lanterns on their hooks, a boat; in the last round the whole pond fills with lights let go.
import * as THREE from 'three';
import { C } from '../view/fx.js';
import { halos, mist, water, motes, tip, lerp, flick } from './live.js';
const LAN = [1.0, 0.58, 0.24]; const W = -1.15;
// lanterns set free: they lift off the water and climb, each with its double below
function loose(s, n) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(n * 2 * 4), b = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const q = [Math.random(), Math.random(), Math.random(), Math.random()]; a.set(q, i * 8); a.set(q, i * 8 + 4); b[i * 2 + 1] = 1; }
  g.setAttribute('iR', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iM', new THREE.InstancedBufferAttribute(b, 1)); g.instanceCount = n * 2;
  const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...s.L, uK: { value: 0 }, uT: { value: 0 }, uW: { value: W } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `precision highp float;in vec3 position;in vec4 iR;in float iM;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uEye;uniform float uTime,uT,uW;out vec2 v;out float k,sd;void main(){v=position.xy;sd=iR.w;float z=-4.2-iR.z*iR.z*34.;float w=6.+(-z)*.75;float t=max(0.,uT-iR.y*9.);float up=t*(.10+.14*iR.w)*(1.+(-z)*.03);float y=uW+.16+up;float X=(iR.x*2.-1.)*w+sin(uTime*.3+iR.x*30.)*.4+t*.05;float S=.16+.05*iR.w;k=smoothstep(0.,2.5,t)*smoothstep(13.,9.,y);if(iM>.5){y=2.*uW-y;X+=sin(uTime*2.+y*4.)*.04;k*=.42*smoothstep(7.,1.,uW-y);S*=1.2;}vec3 p=vec3(X,y,z);vec3 f=normalize(uEye-p);vec3 r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);p+=(r*position.x*1.9+u*position.y*1.9)*S;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `precision highp float;in vec2 v;in float k,sd;out vec4 o;uniform float uK,uTime;void main(){vec2 q=v*1.9;float w=.62+.16*smoothstep(-.9,.7,q.y);float d=max(abs(q.x)-w,abs(q.y)-.82);float b=smoothstep(.04,-.06,d);float rib=.85+.15*smoothstep(.35,.5,abs(fract(q.y*4.)-.5));float g=(.55+.45*smoothstep(.9,-.7,q.y))*(.9+.1*sin(uTime*7.+sd*40.));float h=max(0.,1.-length(v));vec3 c=mix(vec3(1.,.42,.10),vec3(1.,.82,.45),g*b)*b*g*rib+vec3(1.,.50,.18)*h*h*.42;float a=b*.95;o=vec4(c*k*uK,a*k*uK*.8);}` })); m.frustumCulled = false; m.renderOrder = 3; s.root.add(m); s.dep.push(g, m.material); m.u = m.material.uniforms; return m;
}
export default {
  name: 'The Five Eaves', place: 'A bridge under the moon', half: 6.0, half2: 4.8, low: 0.88, breaks: true, depth: 1.45, wet: 0.35, rain: 0, floor: 'wood', step: 'wood', music: 'eaves', amb: 'pond', wall: 'wood', dust: [0.36, 0.33, 0.30], chip: [0.42, 0.15, 0.09],
  light: { uKeyDir: [-0.48, 0.70, 0.53], uKeyCol: [1.75, 2.05, 2.55], uSky: [0.19, 0.25, 0.34], uGround: [0.13, 0.085, 0.06], uSide: [0.09, 0.04, 0.015], uRimDir: [-0.60, 0.38, -0.70], uRimCol: [1.5, 2.0, 2.9], uRim2Dir: [0.62, 0.30, -0.72], uRim2Col: [3.0, 1.45, 0.50], uFogCol: [0.046, 0.074, 0.105], uFog: [9, 0.014, 1.0, 0.14], uExpo: 1.22, uEnvK: 1.0, uFlashCol: [1.5, 1.8, 2.3], uFlashDir: [0, 0.8, -0.4] },
  grade: { lift: [0.003, 0.008, 0.016], gain: [1.02, 1.0, 1.02], bloom: 1.0, sat: 1.10, con: 0.25 },
  setup(s) {
    s.water = water(s, { y: W, z1: 4.8, z0: -41, x0: -60, x1: 60, ripple: 0.24, deep: [0.012, 0.030, 0.038], far: 34, spec: 1.3, moon: [-0.392, 0.147, -0.908], moonC: [2.6, 2.7, 2.6] }); s.mist = mist(s, [[-6, W + 0.35, -9, 18, 1.5, 0.22, 0.05], [7, W + 0.4, -12, 22, 1.8, 0.24, -0.04], [0, W + 0.6, -20, 44, 2.6, 0.30, 0.03]], [0.16, 0.24, 0.32]);
    s.lanA = s.meta.lan; s.lanB = s.meta.blan; s.ha = halos(s, [...s.lanA, ...s.lanB].map((q) => [...q, 0.95]), LAN, 0.30); s.fire = motes(s, { n: 46, box: [-8, 8, -0.7, 2.4, -7, 1.5], size: 0.022, col: [0.75, 1.0, 0.30], kind: 1, vel: [0.05, 0.02, 0], sway: 0.6 }); s.leaf = motes(s, { n: 26, box: [-8, 8, -1.0, 3.8, -4.5, 2.2], size: 0.034, col: [0.50, 0.44, 0.20], kind: 2, vel: [0.35, -0.26, 0.05], sway: 0.35, glow: 0, windy: 0.6 });
    s.free = loose(s, 70); s.k = 0; s.sp = s.lanA.map(() => [0, 0]);
    // which of the two places is in front of the camera
    s.split = (b) => { s.now = b; for (const n in s.parts) { const lo = n.startsWith('b_'); s.parts[n].visible = lo === (b === 1); } s.water.position.y = b ? 0.80 : 0; s.water.position.z = b ? -7.6 : 0; s.free.u.uW.value = b ? W + 0.8 : W; s.mist.position.y = b ? 0.6 : 0; s.def.step = b ? 'soft' : 'wood'; s.def.wall = b ? 'stone' : 'wood'; s.shared.uWetF.value = b ? 0.45 : 0.35; const n = s.lanA.length; for (let i = 0; i < n + s.lanB.length; i++) s.ha.set(i, (i >= n) === (b === 1) ? 1 : 0); }; s.split(0);
  },
  update(s, dt, sim, F) {
    const S = sim?.S; const t = s.time; const last = S?.last ? 1 : 0; const part = S?.part ? 1 : 0; if (part !== s.now) s.split(part); s.k += ((last ? 1 : 0) - s.k) * 0.02 * dt; if (last) s.ft = (s.ft ?? 0) + dt / 60; else s.ft = 0; s.free.u.uT.value = s.ft; s.free.u.uK.value = Math.min(1, s.k * 1.6); const gust = 0.5 + 0.5 * Math.sin(t * 0.31) * Math.sin(t * 0.17); s.shared.uWind.value = 0.35 + gust * 0.45 + s.k * 0.2; s.shared.uGlowK.value = 0.62;
    s.lanA.forEach((q, i) => { const p = s.sp[i]; const a = Math.sin(t * 1.35 + i * 1.7) * (0.03 + 0.05 * gust) + 0.02; p[1] += (-(p[0]) * 0.012 - p[1] * 0.03) * dt; p[0] += p[1] * dt; if (!part) tip(s.parts['lan' + i], s.parts['lan' + i].userData.pivot, 'z', a + p[0]); });
    const b = s.parts.boat; if (b && !part) tip(b, b.userData.pivot, 'z', Math.sin(t * 0.8) * 0.03, [Math.sin(t * 0.21) * 0.15, Math.sin(t * 1.05) * 0.018, 0]);
    if (s.fall) { const q = s.fall; q.t += dt; const m = s.parts['gate' + q.n]; const k = q.t; tip(m, m.userData.pivot, 'z', -q.d * Math.min(1.9, k * 0.055), [q.d * k * 0.045, Math.max(-3, 0.03 * k - 0.0042 * k * k), 0]); if (k > 40) m.visible = false; }
    const L = s.L; const pl = L.uPL.value, pc = L.uPC.value; const list = part ? [s.lanB[1], s.lanB[2], [-3.05, 1.05, -2.2]] : [s.lanA[0], s.lanA[1], s.lanA[2]]; const near = part ? list : [...s.lanA].sort((x, y) => Math.abs(x[0] - (F?.cam?.mx ?? 0)) - Math.abs(y[0] - (F?.cam?.mx ?? 0))).slice(0, 3); near.forEach((q, i) => { const f = flick(t * 0.4, q[0]) * 1.0; pl[i].set(q[0], q[1], q[2] + 0.1, 5.5); pc[i].setRGB(3.2 * f, 1.65 * f, 0.62 * f); });
    L.uRim2Col.value.setRGB(3.0 + s.k * 1.0, 1.45 + s.k * 0.4, 0.50); L.uGround.value.setRGB(0.13 + 0.07 * s.k, 0.085 + 0.035 * s.k, 0.06); s.water.u.uStir.value = lerp(s.water.u.uStir.value, 0.15 * gust, 0.02 * dt);
    if (F && part && Math.random() < 0.02 * dt) F.fx.add({ c: C.RING, x: (Math.random() - 0.5) * 9, y: -0.30, z: -4 - Math.random() * 2, s: 0.05, gs: 0.012, col: [0.40, 0.52, 0.62], a: 0.4, l: 60, glow: 1, m: 2 });
  },
  event(s, e, F) {
    if (e.k === 'gate') { s.fall = { n: e.dir < 0 ? 'L' : 'R', d: e.dir, t: 0 }; }
    if (e.k === 'below') { s.fall = null; }
    if (e.k === 'splat' && !e.ent && !s.now) { const i = e.dir < 0 ? 0 : 3; s.sp[i][1] += 0.05; }
    if (e.k === 'hit' && e.pow >= 3 && !s.now) for (const p of s.sp) p[1] += (Math.random() - 0.5) * 0.012;
    if (e.k === 'round' && e.n === 1) { s.fall = null; for (const n of ['gateL', 'gateR']) { const m = s.parts[n]; tip(m, m.userData.pivot, 'z', 0); m.visible = true; } }
  },
};
