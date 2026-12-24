// Sparks, dust, feathers, splashes, blade trails, marks on the floor, ropes and chains.
import * as THREE from 'three';
import { COMMON, LIGHT } from '../render/shaders.js';
import { loadTexture } from '../render/fighter.js';
const R = Math.random; const rr = (a, b) => a + (b - a) * R(); const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const C = { SMOKE: 0, SPARK: 4, FLARE: 5, RING: 6, BURST: 7, FEATHER: 8, LEAF: 9, DROP: 10, INK: 11, CRACK: 12, CHIP: 13, WISP: 14, GLOW: 15 };
const PVS = /* glsl */`precision highp float; precision highp int;
in vec3 position; in vec4 iA,iB,iC,iD; uniform mat4 viewMatrix,projectionMatrix; uniform vec3 uEye; out vec2 vUv; out vec4 vC; out float vG,vLit,vS; out vec3 vP;
void main(){ // iA xyz size · iB vel dir xyz stretch · iC rgba · iD cell rot glow mode
  vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vec2 q=position.xy; vec3 p=iA.xyz; float c=cos(iD.y),s=sin(iD.y);
  if(iD.w>1.5){ vec2 k=vec2(q.x*c-q.y*s,q.x*s+q.y*c); p+=vec3(k.x,0.,-k.y)*iA.w; }           // flat on the floor
  else if(iB.w>0.){ vec3 d=normalize(iB.xyz); vec3 n=normalize(cross(d,uEye-p)); p+=d*q.x*iA.w*(1.+iB.w)+n*q.y*iA.w; } // drawn out along its flight
  else { vec2 k=vec2(q.x*c-q.y*s,q.x*s+q.y*c); if(iD.w>.5) k.x*=cos(iB.x); p+=(r*k.x+u*k.y)*iA.w; }
  float ce=iD.x; vec2 uv=q*vec2(.5,-.5)+.5; vUv=(vec2(mod(ce,4.),floor(ce/4.))+clamp(uv,.01,.99))/4.; vC=iC; vG=iD.z; vP=p; vS=(iD.x<3.5&&iD.w<1.5)?clamp(iA.w*.55,.04,.22):0.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(vG<=0.) vC.a*=smoothstep(.45,1.15,gl_Position.w);
}`;
const PFS = COMMON + LIGHT + /* glsl */`in vec2 vUv; in vec4 vC; in float vG,vS; in vec3 vP; out vec4 o; uniform sampler2D uAtlas;
void main(){ vec4 t=texture(uAtlas,vUv); float a=t.a*vC.a; if(vS>0.) a*=smoothstep(-.01,vS,vP.y); if(a<.004) discard; // smoke thins out towards the floor instead of being cut by it
  vec3 c=vC.rgb*t.r;
  if(vG<=0.){ vec3 amb=mix(uGround,uSky,.7)+uKeyCol*.42+uRimCol*.10; for(int i=0;i<3;i++){ vec3 d=uPL[i].xyz-vP; float q=dot(d,d); if(uPL[i].w>0.) amb+=uPC[i]*sat(1.-q/(uPL[i].w*uPL[i].w))/(q+.6)*.5; } amb+=uFlash*uFlashCol*.5; c=film(c*amb*(.5+t.r)); c=pow(c,vec3(1./2.2)); o=vec4(c*a,a); }
  else { c=pow(c,vec3(1./1.6)); o=vec4(c*a,0.); }
}`;

export class Particles {
  constructor(light, max = 900) {
    this.max = max; this.p = []; this.light = light; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.at = ['iA', 'iB', 'iC', 'iD'].map((n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }); g.instanceCount = 0; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
    this.u = { uAtlas: { value: null } }; const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: PVS, fragmentShader: PFS, uniforms: { ...light, ...this.u }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 10; this.g = g; this.scale = 1;
  }
  async load(base) { this.u.uAtlas.value = await loadTexture(base + 'assets/fx/atlas.webp', false); }
  // o: c cell, x y z, vx vy vz, g gravity, d drag, s size, gs growth, col [r,g,b], a alpha, l life, rot, vr, glow 1 = light, st stretch, m 1 flutter 2 flat, fl floor bounce
  add(o) { if (this.p.length >= this.max) { this.p.shift(); } this.p.push({ c: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, d: 0, s: 0.1, gs: 0, col: [1, 1, 1], a: 1, l: 20, t: 0, rot: 0, vr: 0, glow: 0, st: 0, m: 0, fi: 0.1, fl: null, tw: R() * 6, ...o }); }
  step(dt, wind = 0) {
    const P = this.p; let n = 0;
    for (let i = 0; i < P.length; i++) { const p = P[i]; p.t += dt; if (p.t >= p.l) continue; const k = Math.pow(1 - p.d, dt); p.vx *= k; p.vy = p.vy * k - p.g * dt; p.vz *= k; if (p.m === 1) { p.tw += 0.16 * dt; p.vx += Math.sin(p.tw) * 0.0009 * dt; } p.x += (p.vx + wind * (p.w ?? 0)) * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.vr * dt; p.s += p.gs * dt; p.gs *= Math.pow(0.95, dt); if (p.fl !== null && p.y < p.fl) { p.y = p.fl; p.vy *= -0.34; p.vx *= 0.6; p.vz *= 0.6; p.vr *= 0.5; } P[n++] = p; }
    P.length = n; const [A, B, D, E] = this.at; const N = Math.min(n, this.max);
    for (let i = 0; i < N; i++) { const p = P[i], j = i * 4; const s = p.t / p.l; const f = (s < p.fi ? s / p.fi : 1) * (p.glow > 0 ? 1 - s * s : 1 - s * s * s); A.array[j] = p.x; A.array[j + 1] = p.y; A.array[j + 2] = p.z; A.array[j + 3] = p.s * (p.sh ? 1 - s : 1); B.array[j] = p.m === 1 ? p.tw : p.vx; B.array[j + 1] = p.vy; B.array[j + 2] = p.vz; B.array[j + 3] = p.st * Math.min(3, Math.hypot(p.vx, p.vy, p.vz) * 18); D.array[j] = p.col[0]; D.array[j + 1] = p.col[1]; D.array[j + 2] = p.col[2]; D.array[j + 3] = p.a * f; E.array[j] = p.c; E.array[j + 1] = p.rot; E.array[j + 2] = p.glow; E.array[j + 3] = p.m; }
    for (const a of this.at) { a.clearUpdateRanges(); a.addUpdateRange(0, N * 4); a.needsUpdate = true; } this.g.instanceCount = N;
  }
  n(k) { return Math.max(1, Math.round(k * this.scale)); }
  sparks(x, y, z, dir, pow, col = [1, 0.72, 0.36]) {
    for (let i = 0, n = this.n(5 + pow * 7); i < n; i++) { const a = rr(-1.2, 1.2), v = rr(0.03, 0.09 + pow * 0.02); this.add({ c: C.SPARK, x, y, z, vx: dir * Math.cos(a) * v + rr(-0.02, 0.02), vy: Math.sin(a) * v + 0.02, vz: rr(-0.05, 0.05), g: 0.0028, d: 0.05, s: rr(0.018, 0.034), st: 2.2, col, a: 1, l: rr(9, 20 + pow * 4), glow: 1, fi: 0, fl: 0.02 }); }
    this.add({ c: C.FLARE, x, y, z, s: 0.20 + pow * 0.10, gs: 0.02, col, a: 0.9, l: 5 + pow, glow: 1, rot: R() * 3, fi: 0 }); this.add({ c: C.GLOW, x, y, z, s: 0.32 + pow * 0.16, col: [col[0], col[1] * 0.8, col[2] * 0.7], a: 0.4, l: 8 + pow * 2, glow: 1, fi: 0 });
  }
  blow(x, y, z, dir, pow, col = [1, 0.93, 0.8]) { // fist, foot, shaft: air and dust knocked out of cloth
    this.add({ c: C.BURST, x, y, z, s: 0.15 + pow * 0.10, gs: 0.03 + pow * 0.012, col, a: 0.95, l: 5 + pow * 1.5, glow: 1, rot: R() * 6, fi: 0 }); if (pow > 1) this.add({ c: C.RING, x, y, z, s: 0.10 + pow * 0.03, gs: 0.035 + pow * 0.022, col, a: 0.5, l: 8 + pow * 2, glow: 1, fi: 0 });
    for (let i = 0, n = this.n(3 + pow * 2); i < n; i++) this.add({ c: C.SMOKE + (i & 3), x: x + rr(-0.06, 0.06), y: y + rr(-0.06, 0.06), z: z + rr(-0.05, 0.1), vx: dir * rr(0, 0.03 + pow * 0.008), vy: rr(-0.005, 0.018), vz: rr(-0.012, 0.012), d: 0.09, s: rr(0.06, 0.12), gs: 0.012, col: [0.8, 0.77, 0.72], a: 0.34, l: rr(16, 30), rot: R() * 6, vr: rr(-0.03, 0.03) });
    for (let i = 0, n = this.n(pow * 4); i < n; i++) { const a = rr(-1.3, 1.3), v = rr(0.03, 0.06 + pow * 0.014); this.add({ c: C.SPARK, x, y, z, vx: dir * Math.cos(a) * v, vy: Math.sin(a) * v, vz: rr(-0.04, 0.04), g: 0.001, d: 0.1, s: rr(0.012, 0.022), st: 1.8, col, l: rr(7, 14), glow: 1, fi: 0 }); }
  }
  dust(x, z, dir, k = 1, col = [0.62, 0.58, 0.52], y = 0.04) { for (let i = 0, n = this.n(3 + 5 * k); i < n; i++) this.add({ c: C.SMOKE + (i & 3), x: x + rr(-0.12, 0.12) * k, y: y + rr(0, 0.05), z: z + rr(-0.1, 0.14), vx: (dir ? -dir * rr(0, 0.02) : rr(-0.022, 0.022)) * k, vy: rr(0.001, 0.008) * k, vz: rr(-0.008, 0.012) * k, d: 0.06, s: rr(0.06, 0.13) * (0.7 + k * 0.4), gs: 0.007, col, a: 0.36, l: rr(24, 48), rot: R() * 6, vr: rr(-0.02, 0.02), w: 0.4 }); }
  // a body goes into deep water: a column, a crown leaning outward, spray that hangs, rings that run
  plunge(x, y, z) {
    for (let i = 0, n = this.n(120); i < n; i++) { const a = R() * 6.28, col = i % 3 === 0, v = col ? rr(0.002, 0.012) : rr(0.016, 0.034), s = rr(0.006, 0.020) * (col ? 1.1 : 1); this.add({ c: C.DROP, x: x + Math.cos(a) * (col ? 0.12 : 0.34), y, z: z + Math.sin(a) * (col ? 0.1 : 0.28), vx: Math.cos(a) * v, vy: col ? rr(0.07, 0.15) : rr(0.045, 0.085), vz: Math.sin(a) * v, g: 0.0050, d: 0.012, s, st: rr(1.6, 3.4), col: [1.5, 1.75, 2.0], a: rr(0.55, 0.95), l: rr(24, 48) }); }
    for (let i = 0, n = this.n(18); i < n; i++) { const a = R() * 6.28; this.add({ c: C.SMOKE + (i & 3), x: x + Math.cos(a) * 0.22, y: y + R() * 0.25, z: z + Math.sin(a) * 0.2, vx: Math.cos(a) * 0.010, vy: rr(0.012, 0.045), vz: Math.sin(a) * 0.008, g: 0.0010, d: 0.04, s: rr(0.10, 0.22), gs: 0.010, col: [0.9, 1.05, 1.2], a: 0.34, l: rr(26, 46), rot: R() * 6 }); }
    for (let i = 0; i < 3; i++) this.add({ c: C.RING, x, y: y + 0.03, z, s: 0.2 + i * 0.12, gs: 0.045 - i * 0.012, col: [0.55, 0.7, 0.9], a: 0.5 - i * 0.12, l: 46 + i * 12, glow: 1, m: 2 });
  }
  splash(x, z, k = 1, y = 0.02) { for (let i = 0, n = this.n(5 + 9 * k); i < n; i++) { const a = R() * 6.28, v = rr(0.008, 0.03) * (0.6 + k * 0.7); this.add({ c: C.DROP, x: x + Math.cos(a) * 0.06, y, z: z + Math.sin(a) * 0.05, vx: Math.cos(a) * v, vy: rr(0.02, 0.055) * (0.6 + k * 0.5), vz: Math.sin(a) * v, g: 0.0042, d: 0.02, s: rr(0.008, 0.022), st: 0.8, col: [1.5, 1.7, 2.0], a: 0.75, l: rr(14, 28) }); } this.add({ c: C.RING, x, y: 0.015, z, s: 0.10, gs: 0.02 * (0.5 + k), col: [0.5, 0.62, 0.8], a: 0.35, l: 22, glow: 1, m: 2 }); }
  feathers(x, y, z, n, col = [0.10, 0.11, 0.16], sp = 0.05) { for (let i = 0; i < this.n(n); i++) this.add({ c: C.FEATHER, x: x + rr(-0.2, 0.2), y: y + rr(-0.4, 0.4), z: z + rr(-0.2, 0.2), vx: rr(-sp, sp), vy: rr(-0.01, sp), vz: rr(-sp, sp) * 0.7, g: 0.0009, d: 0.06, s: rr(0.045, 0.09), col, a: 1, l: rr(50, 110), rot: R() * 6, vr: rr(-0.07, 0.07), m: 1, fl: 0.02, w: 0.6 }); }
  smoke(x, y, z, n, s = 0.25, col = [0.55, 0.57, 0.62], sp = 0.03, a = 0.6, l = 50) { for (let i = 0; i < this.n(n); i++) this.add({ c: C.SMOKE + (i & 3), x: x + rr(-0.2, 0.2), y: y + rr(-0.5, 0.5), z: z + rr(-0.15, 0.2), vx: rr(-sp, sp), vy: rr(-0.004, sp * 0.6), vz: rr(-sp, sp) * 0.6, d: 0.07, s: rr(s * 0.6, s), gs: s * 0.045, col, a, l: rr(l * 0.6, l), rot: R() * 6, vr: rr(-0.03, 0.03), w: 0.5 }); }
  chips(x, y, z, dir, n, col = [0.5, 0.46, 0.4], s = 0.035, up = 0.05) { for (let i = 0; i < this.n(n); i++) this.add({ c: C.CHIP, x: x + rr(-0.15, 0.15), y: y + rr(-0.2, 0.2), z: z + rr(-0.25, 0.25), vx: dir * rr(0.005, 0.07), vy: rr(0, up), vz: rr(-0.03, 0.05), g: 0.0045, d: 0.015, s: rr(s * 0.4, s), col: col.map((c) => c * rr(0.7, 1.2)), a: 1, l: rr(40, 80), rot: R() * 6, vr: rr(-0.2, 0.2), fl: 0.02, fi: 0 }); }
}

// the bright cut a weapon leaves in the air
const TVS = `precision highp float;in vec3 position;in vec3 uv;uniform mat4 viewMatrix,projectionMatrix;out vec3 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const TFS = `precision highp float;in vec3 v;out vec4 o;uniform vec3 col;uniform float k,time;float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float a=1.-v.x;float s=n(v.y*34.)*.5+n(v.y*90.+7.)*.3+n(v.y*13.)*.2;float e=smoothstep(0.,.10,v.y)*smoothstep(1.0,.93,v.y);float edge=smoothstep(.72,.96,v.y)*smoothstep(1.,.965,v.y);float st=smoothstep(0.,.05,v.x)*smoothstep(0.,.16,v.z+.03*s)*smoothstep(1.,.62,v.z);float b=a*a*(.05+.62*pow(s,1.6)*(.3+.7*v.y)+edge*1.4)*e*v.y*st;o=vec4(col*b*k+vec3(1.)*edge*a*a*a*.5*k*st,0.);}`;
export class Trail {
  constructor(n = 26) { this.n = n; const g = new THREE.BufferGeometry(); this.pos = new THREE.BufferAttribute(new Float32Array(n * 2 * 3), 3).setUsage(THREE.DynamicDrawUsage); this.uv = new THREE.BufferAttribute(new Float32Array(n * 2 * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pos); g.setAttribute('uv', this.uv); const ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix); this.u = { col: { value: new THREE.Color(0.8, 0.9, 1) }, k: { value: 1 }, time: { value: 0 } };
    this.mesh = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TVS, fragmentShader: TFS, uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; this.h = []; this.mesh.visible = false; }
  // a: near end, b: tip; on: how bright
  push(a, b, on, dt) { const H = this.h; if (dt === 0 && H.length) { this.draw(); return; } for (const q of H) q.t += dt; while (H.length && H[H.length - 1].t > 10) H.pop(); if (on > 0) { H.unshift({ a, b, t: 0, on }); if (H.length > 14) H.pop(); } this.draw(); }
  draw() {
    const H = this.h; this.mesh.visible = H.length > 1; if (H.length < 2) return; const n = this.n; const m = H.length - 1; const cr = (p, i, f, k) => { const g = (j) => p[clamp(j, 0, m)][k]; const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f)); };
    for (let i = 0; i < n; i++) { const s = (i / (n - 1)) * m; const j = Math.min(m - 1, Math.floor(s)), f = s - j; const A = cr(H, j, f, 'a'), B = cr(H, j, f, 'b'); const t = (H[j].t + (H[j + 1].t - H[j].t) * f) / 10; const on = H[j].on + (H[j + 1].on - H[j].on) * f; const u = i / (n - 1), w = 0.75 * u * u; for (let q = 0; q < 3; q++) A[q] += (B[q] - A[q]) * w; this.pos.array.set(A, i * 6); this.pos.array.set(B, i * 6 + 3); const e = 1 - (1 - clamp(t, 0, 1)) * on; this.uv.array.set([e, 0, u, e, 1, u], i * 6); } this.u.k.value = Math.min(1, m / 3);
    this.pos.needsUpdate = this.uv.needsUpdate = true;
  }
  clear() { this.h.length = 0; this.mesh.visible = false; }
}

// a rope, line or chain between two points, heavy and loose
const RVS = `precision highp float;in vec3 position,nrm;in vec2 uv;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP,vN;out vec2 v;void main(){vP=position;vN=nrm;v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const RFS = COMMON + LIGHT + `in vec3 vP,vN;in vec2 v;out vec4 o;uniform float kind;uniform vec3 col;
void main(){ vec3 n=normalize(vN); vec3 V=normalize(uEye-vP); vec3 a=col; float me=0.,r=.7; 
 if(kind<.5){ float t=fract(v.y); float side=v.x*2.-1.; float odd=mod(floor(v.y),2.); float hole=smoothstep(.55,.4,abs(side))*smoothstep(.36,.26,abs(t-.5)); if(odd<.5&&hole>.5) discard; if(odd>.5&&abs(side)>.42) discard; me=1.; r=.35; }
 else { float s=fract(v.y*1.6+v.x*1.5); a*=.45+.7*sqrt(max(0.,1.-pow(2.*s-1.,2.))); n=normalize(n+vec3(0.,(s-.5)*.7,0.)); }
 float sh=shadowAt(vP,n); vec3 c=a*(1.-me)*(uKeyCol*sat(dot(n,uKeyDir))*sh+ambient(n)); vec3 h=normalize(uKeyDir+V); c+=uKeyCol*sh*pow(sat(dot(n,h)),mix(12.,50.,me))*mix(.04,.9,me)*mix(vec3(1.),a*2.,me); c+=me*a*envTex(reflect(-V,n),r)*1.6; c+=uRimCol*pow(1.-sat(dot(n,V)),2.5)*.3*(a+.1); o=finish(c,0.); }`;
export class Rope {
  constructor(light, n = 14, r = 0.012, kind = 0, col = [0.36, 0.38, 0.42]) {
    this.n = n; this.r = r; this.kind = kind; this.p = Array.from({ length: n }, () => [0, 0, 0]); this.o = this.p.map((q) => q.slice()); this.first = true; const S = 6; this.S = S; const g = new THREE.BufferGeometry(); this.P = new THREE.BufferAttribute(new Float32Array(n * (S + 1) * 3), 3).setUsage(THREE.DynamicDrawUsage); this.N = new THREE.BufferAttribute(new Float32Array(n * (S + 1) * 3), 3).setUsage(THREE.DynamicDrawUsage); this.U = new THREE.BufferAttribute(new Float32Array(n * (S + 1) * 2), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.P); g.setAttribute('nrm', this.N); g.setAttribute('uv', this.U); const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } g.setIndex(ix);
    this.mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: RVS, fragmentShader: RFS, uniforms: { ...light, kind: { value: kind }, col: { value: new THREE.Color(...col) } }, side: THREE.DoubleSide }); this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.visible = false;
  }
  // slack 1 = just as long as the gap
  set(a, b, slack, dt, wall = false, grav = 0.006) {
    const { n, p, o } = this; if (this.first) { for (let i = 0; i < n; i++) { const s = i / (n - 1); p[i] = a.map((v, k) => v + (b[k] - v) * s); o[i] = p[i].slice(); } this.first = false; }
    const D = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); const L = (D * slack) / (n - 1); const st = dt > 0 ? 2 : 0;
    for (let s = 0; s < st; s++) { for (let i = 1; i < n - 1; i++) { const q = p[i], v = [0, 1, 2].map((k) => (q[k] - o[i][k]) * 0.92); o[i] = q; p[i] = [q[0] + v[0], Math.max(0.015, q[1] + v[1] - grav * 0.5), q[2] + v[2]]; } p[0] = a.slice(); p[n - 1] = b.slice(); for (let it = 0; it < 5; it++) for (let i = 0; i < n - 1; i++) { const A = p[i], B = p[i + 1]; const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]]; const l = Math.hypot(...d) || 1e-6; const f = (l - L) / l; const wa = i === 0 ? 0 : i === n - 2 ? 1 : 0.5; for (let k = 0; k < 3; k++) { A[k] += d[k] * f * wa; B[k] -= d[k] * f * (1 - wa); } } }
    if (wall) { // the end has struck: nothing flies on past it
      const over = (q) => (q[0] - b[0]) * wall[0] + (q[1] - b[1]) * wall[1] + (q[2] - b[2]) * wall[2]; let far = !this.was; for (let i = 1; i < n - 1; i++) if (over(p[i]) > 0.10) far = true;
      for (let i = 1; i < n - 1; i++) { const s = i / (n - 1); if (far) { const sag = Math.sin(s * 3.1416) * 0.05 * D; p[i] = [a[0] + (b[0] - a[0]) * s, Math.max(0.015, a[1] + (b[1] - a[1]) * s - sag), a[2] + (b[2] - a[2]) * s]; o[i] = p[i].slice(); } else { const e = over(p[i]) + 0.005; if (e > 0) { for (let k = 0; k < 3; k++) { p[i][k] -= wall[k] * e; o[i][k] = p[i][k]; } } } }
    } this.was = !!wall;
    p[0] = a.slice(); p[n - 1] = b.slice(); this.build();
  }
  build() {
    const { n, p, S, r } = this; let acc = 0; let up = [0, 1, 0];
    for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)]; let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t) || 1; t = t.map((v) => v / l); if (Math.abs(t[1]) > 0.95) up = [1, 0, 0]; let x = [up[1] * t[2] - up[2] * t[1], up[2] * t[0] - up[0] * t[2], up[0] * t[1] - up[1] * t[0]]; const xl = Math.hypot(...x) || 1; x = x.map((v) => v / xl); const y = [t[1] * x[2] - t[2] * x[1], t[2] * x[0] - t[0] * x[2], t[0] * x[1] - t[1] * x[0]]; if (i) acc += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]);
      for (let j = 0; j <= S; j++) { const an = (j / S) * 6.2832; const c = Math.cos(an), s = Math.sin(an); const k = i * (S + 1) + j; for (let q = 0; q < 3; q++) { const nn = x[q] * c + y[q] * s; this.P.array[k * 3 + q] = p[i][q] + nn * r; this.N.array[k * 3 + q] = nn; } this.U.array[k * 2] = (j / S) * 2 % 1; this.U.array[k * 2 + 1] = acc / (r * 3.1); } }
    this.P.needsUpdate = this.N.needsUpdate = this.U.needsUpdate = true;
  }
}
