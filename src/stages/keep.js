// Storm Keep, alive: rain, lightning, lamps that gutter, banners, tiles that shatter, and in the last round the tower burns.
import * as THREE from 'three';
import { C } from '../view/fx.js';
const RVS = `precision highp float;in vec3 position;in vec4 iR;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uEye;uniform float uTime,uK;out vec2 v;out float a;
void main(){float t=fract(iR.w+uTime*(1.55+iR.w*.5));vec3 dir=normalize(vec3(-.20,-1.,.05));vec3 p=vec3(iR.x*9.,0.,iR.z*5.5+1.2);p.x+=floor(uEye.x)*.5;p-=dir*(6.5*(1.-t));vec3 n=normalize(cross(dir,uEye-p));float L=.30+.18*iR.y;p+=dir*position.y*L+n*position.x*(.0032+.0016*iR.y)*(.6+length(uEye-p)*.13);v=position.xy;a=(.35+.65*iR.y)*step(iR.w,uK);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const RFS = `precision highp float;in vec2 v;in float a;out vec4 o;uniform float uFlash;void main(){float k=(1.-abs(v.x))*smoothstep(1.,-.2,abs(v.y));o=vec4(vec3(.42,.50,.64)*k*a*(.26+uFlash*.8),0.);}`;
export const rainMesh = (light, n, k = 0.75) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set([Math.random() * 2 - 1, Math.random(), Math.random() * 2 - 1, Math.random()], i * 4); g.setAttribute('iR', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n; const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: RVS, fragmentShader: RFS, uniforms: { ...light, uK: { value: k } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor })); m.frustumCulled = false; m.renderOrder = 12; return m; };
const LAMPS = [[-4.7, 2.36, -3.45], [0, 2.36, -3.45], [4.7, 2.36, -3.45]];
export default {
  name: 'Storm Keep', place: 'The high terrace, midnight', half: 6.0, depth: 1.45, wet: 1, rain: 1, floor: 'stone', step: 'wet', music: 'keep', wall: 'tile', amb: 'rain',
  light: { uKeyDir: [-0.42, 0.74, 0.60], uKeyCol: [1.75, 1.95, 2.35], uSky: [0.24, 0.30, 0.42], uGround: [0.13, 0.115, 0.11], uSide: [0.05, 0.03, 0.02], uRimDir: [-0.55, 0.45, -0.72], uRimCol: [1.0, 1.45, 2.3], uRim2Dir: [0.65, 0.35, -0.70], uRim2Col: [2.5, 1.25, 0.42], uFogCol: [0.050, 0.066, 0.098], uFog: [7, 0.018, 1.0, 0.16], uExpo: 1.18, uEnvK: 0.95, uFlashCol: [1.5, 1.8, 2.4], uFlashDir: [-0.3, 0.75, -0.5] },
  grade: { lift: [0.004, 0.008, 0.020], gain: [1.0, 1.0, 1.05], bloom: 0.9, sat: 1.08, con: 0.26 },
  setup(s) { s.rain = rainMesh(s.L, 900); s.root.add(s.rain); s.dep.push(s.rain.geometry, s.rain.material); s.next = 6; s.fl = 0; s.flq = []; s.shared.uWind.value = 1.1; },
  update(s, dt, sim, F) {
    const t = s.time; const last = sim && sim.S.last; s.heat = (s.heat ?? 0) + ((last ? 1 : 0) - (s.heat ?? 0)) * 0.02 * dt; const h = s.heat; s.shared.uWind.value = 1.1 + h * 0.7; s.rain.material.uniforms.uK.value = 0.62 + h * 0.38; s.rain.geometry.instanceCount = Math.round(900 * (F?.q?.rain ?? 1));
    // lightning: a double beat, then the dark comes back
    s.next -= dt / 60; if (s.next <= 0) { s.next = (last ? 3.5 : 7) + Math.random() * (last ? 5 : 10); s.flq = [[0, 1], [0.09, 0.15], [0.16, 0.8 + Math.random() * 0.5], [0.6, 0]]; s.fq = 0; s.L.uFlashDir.value.set(Math.random() - 0.5, 0.8, -0.55).normalize(); F?.sound?.('thunder', { d: 0.4 + Math.random() * 1.1, v: last ? 1 : 0.7 }); }
    if (s.flq.length) { s.fq += dt / 60; let v = 0; for (let i = 0; i < s.flq.length - 1; i++) if (s.fq >= s.flq[i][0]) { const a = s.flq[i], b = s.flq[i + 1]; const k = Math.min(1, (s.fq - a[0]) / (b[0] - a[0])); v = a[1] + (b[1] - a[1]) * k; } if (s.fq > 0.6) s.flq = []; s.fl = v; } else s.fl *= 0.8; s.L.uFlash.value = s.fl * (F?.q?.calm ? 0.35 : 1) * 0.8;
    const pl = s.L.uPL.value, pc = s.L.uPC.value; for (let i = 0; i < 3; i++) { const f = 0.86 + 0.10 * Math.sin(t * 9 + i * 4) + 0.08 * Math.sin(t * 23 + i * 7) + 0.05 * Math.sin(t * 41 + i); const [x, y, z] = LAMPS[i]; pl[i].set(x, y - 0.35, z + 0.5, 6.0); pc[i].setRGB(3.6 * f, 1.85 * f, 0.66 * f); } s.shared.uGlowK.value = 0.92 + 0.08 * Math.sin(t * 13);
    if (h > 0.05) { // the keep is burning: sparks on the wind and a red light from the right
      s.L.uRim2Col.value.setRGB(2.5 + 2.2 * h * (0.8 + 0.2 * Math.sin(t * 7)), 1.25 + 0.5 * h, 0.42); if (F && Math.random() < 0.28 * h * dt) F.fx.add({ c: C.SPARK, x: (Math.random() - 0.3) * 9, y: 0.4 + Math.random() * 2.4, z: -3 + Math.random() * 2.5, vx: -0.016 - Math.random() * 0.018, vy: 0.004 + Math.random() * 0.01, vz: 0.004, d: 0.004, s: 0.013, st: 0.6, col: [1, 0.46, 0.12], glow: 1, l: 90 });
    }
    if (F && Math.random() < 0.5 * dt) F.fx.add({ c: C.RING, x: (Math.random() - 0.5) * 9, y: 0.012, z: -2.4 + Math.random() * 4, s: 0.02, gs: 0.006, col: [0.36, 0.44, 0.58], a: 0.30, l: 14, glow: 1, m: 2 });
  },
  event(s, e, F) {
    if (e.k === 'splat' && !e.ent && Math.abs(e.x) > 5) { const n = (e.dir < 0 ? 'L' : 'R'); s.broke ??= {}; const i = s.broke[n] ?? 0; const m = s.parts['tile' + n + (2 - i)]; F.fx.chips(e.x + e.dir * 0.3, 1.5, -0.1 - i * 1.2, -e.dir, 34, [0.16, 0.36, 0.50], 0.05, 0.07); F.sound('tiles', { v: 1 }); if (m) { m.visible = false; s.broke[n] = i + 1; } }
    if (e.k === 'round') { if (e.n === 1) { s.broke = {}; for (const k in s.parts) s.parts[k].visible = true; } }
    if (e.k === 'ko') { s.next = 0; }
  },
};
