// Dev page: one fighter, any pose, any side. window.shot(...) for stills.
import * as THREE from 'three';
import { FighterView, loadFighter } from './render/fighter.js';
import { makeLight, setLight, Shadow } from './render/lights.js';
import { basePose, CH } from './anim/rig.js';
import { pose, track, sample } from './anim/keys.js';
import { COMMON, LIGHT } from './render/shaders.js';
const q = new URLSearchParams(location.search); loadFighter.base = '../'; loadFighter.v = '?' + Date.now();
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(+(q.get('dpr') ?? 1)); r.setSize(innerWidth, innerHeight); r.outputColorSpace = THREE.LinearSRGBColorSpace; document.body.append(r.domElement); r.autoClear = false;
const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(24, innerWidth / innerHeight, 0.1, 60); const L = makeLight();
setLight(L, { uKeyDir: [0.35, 0.75, 0.62], uKeyCol: [2.3, 2.05, 1.75], uSky: [0.20, 0.24, 0.33], uGround: [0.08, 0.065, 0.055], uRimDir: [-0.6, 0.35, -0.7], uRimCol: [1.7, 2.1, 3.0], uRim2Dir: [0.85, 0.2, -0.5], uRim2Col: [2.2, 1.3, 0.55], uFog: [40, 0.02, 1, 1] });
{ const w = 128, h = 64, d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, u = x / w; let k = 0.25 + 0.55 * (1 - v); const s1 = Math.exp(-(((u - 0.68) / 0.06) ** 2) - ((v - 0.28) / 0.12) ** 2), s2 = Math.exp(-(((u - 0.2) / 0.05) ** 2) - ((v - 0.4) / 0.2) ** 2); const i = (y * w + x) * 4; d[i] = Math.min(255, 255 * (k * 0.2 + s1 + s2 * 0.4)); d[i + 1] = Math.min(255, 255 * (k * 0.23 + s1 * 0.95 + s2 * 0.5)); d[i + 2] = Math.min(255, 255 * (k * 0.3 + s1 * 0.8 + s2 * 0.8)); d[i + 3] = 255; } const t = new THREE.DataTexture(d, w, h); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; L.uEnv.value = t; L.uEnvK.value = 1.2; }
const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30).rotateX(-Math.PI / 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: L, vertexShader: `precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`, fragmentShader: COMMON + LIGHT + `in vec3 vP;out vec4 o;void main(){vec2 g=abs(fract(vP.xz*2.)-.5);float l=smoothstep(.49,.5,max(g.x,g.y));vec3 c=vec3(.055,.058,.065)*(1.+l*.5);c*=uKeyCol*.75*shadowAt(vP,vec3(0,1,0))+.5;float d=length(vP.xz);c=mix(c,vec3(.016,.018,.024),smoothstep(2.,8.,d));o=finish(c,0.);}` }));
scene.add(floor); r.setClearColor(new THREE.Color(0.13, 0.14, 0.165), 1);
const sh = new Shadow(L, 2048); const views = [];
window.CH = CH; window.lib = { basePose, pose, track, sample, THREE };
window.setup = async (names, o = {}) => { for (const v of views) { scene.remove(v.mesh); v.dispose(); } views.length = 0; let i = 0; for (const n of names) { const d = await loadFighter(n); const v = new FighterView(d, L, { size: o.size ?? 1 }); scene.add(v.mesh); views.push(v); v.place((i - (names.length - 1) / 2) * (o.gap ?? 1.3), 0, 0, 0, 1); i++; } window.views = views; return views.map((v) => [v.data.tris, v.rig.n]); };
window.draw = (c) => { // c: {eye, at, fov}
  cam.fov = c.fov ?? 24; cam.aspect = innerWidth / innerHeight; cam.position.set(...c.eye); cam.lookAt(...c.at); cam.updateProjectionMatrix(); L.uEye.value.copy(cam.position); L.uTime.value += 0.016;
  sh.render(r, views.map((v) => ({ mesh: v.mesh, mat: v.dmat })), 0, 0.9, 0, 2.2); r.setRenderTarget(null); r.clear(); r.render(scene, cam);
};
window.ready = 1;
