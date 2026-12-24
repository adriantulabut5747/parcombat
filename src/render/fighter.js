// A fighter on screen: mesh, textures, bones to the graphics card, cloth.
import * as THREE from 'three';
import { Rig } from '../anim/rig.js';
import { Cloth } from './cloth.js';
import { FIGHTER_VS, FIGHTER_FS, DEPTH_FS } from './shaders.js';

export async function inflate(buf) {
  const ds = new DecompressionStream('deflate'); const r = new Response(new Blob([buf]).stream().pipeThrough(ds)); return r.arrayBuffer();
}
const TYPES = { uint16: Uint16Array, int8: Int8Array, uint8: Uint8Array, uint32: Uint32Array, float32: Float32Array };
export function unpack(ab) {
  const n = new DataView(ab).getUint32(0, true); const head = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))); const o = 4 + n; const A = {};
  for (const [k, t, off, size, w] of head.arr) A[k] = { a: new TYPES[t](ab, o + off, size), w };
  return { head, A };
}
export async function loadTexture(url, srgb, max = 4096, wrap = THREE.ClampToEdgeWrapping) {
  const b = await (await fetch(url)).blob();
  let im = await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  if (im.width > max) { const k = max / im.width; const s = await createImageBitmap(im, { resizeWidth: max, resizeHeight: Math.round(im.height * k), resizeQuality: 'medium', premultiplyAlpha: 'none' }); im.close(); im = s; }
  const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.wrapS = t.wrapT = wrap; t.needsUpdate = true;
  t.onUpdate = () => { im.close?.(); t.onUpdate = null; };
  return t;
}

const cache = new Map();
export function loadFighter(name, texMax = 2048, onprog) {
  const key = name + texMax;
  if (!cache.has(key)) cache.set(key, (async () => {
    const base = `${loadFighter.base}assets/f/${name}/`; const v = loadFighter.v; let done = 0; const tick = (x) => { done++; onprog?.(done / 4); return x; };
    const [mesh, a, n, m] = await Promise.all([
      fetch(base + 'mesh.bin' + v).then((r) => { if (!r.ok) throw new Error('no ' + name); return r.arrayBuffer(); }).then(inflate).then(unpack).then(tick),
      loadTexture(base + (texMax <= 1024 ? 'a-s.webp' : 'a.webp') + v, true, texMax).then(tick), loadTexture(base + (texMax <= 1024 ? 'n-s.webp' : 'n.webp') + v, false, texMax).then(tick), loadTexture(base + 'm.webp' + v, false, texMax / 2).then(tick)]);
    const g = new THREE.BufferGeometry(); const { A, head } = mesh;
    g.setAttribute('position', new THREE.BufferAttribute(A.pos.a, 3, true)); g.setAttribute('normal', new THREE.BufferAttribute(A.nor.a, 3, true)); g.setAttribute('tangent', new THREE.BufferAttribute(A.tan.a, 4, true));
    g.setAttribute('uv', new THREE.BufferAttribute(A.uv.a, 2, true)); g.setAttribute('aB', new THREE.BufferAttribute(A.b.a, 4, false)); g.setAttribute('aW', new THREE.BufferAttribute(A.w.a, 4, true));
    g.setIndex(new THREE.BufferAttribute(A.i.a, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 3);
    return { id: name, head, g, a, n, m, tris: head.t };
  })().catch((e) => { cache.delete(key); throw e; }));
  return cache.get(key);
}
loadFighter.base = ''; loadFighter.v = '';
export function dropFighter(name) { for (const [k, p] of cache) if (k.startsWith(name)) { cache.delete(k); p.then((d) => { d.g.dispose(); d.a.dispose(); d.n.dispose(); d.m.dispose(); }); } }
export const loadedFighters = () => [...cache.keys()];

// The second outfit, when both pick the same fighter. r y g b: what the reds, browns and yellows, greens and blues become; a number after it: how much lighter or darker
const ALT = {
  kalpe: { b: ['#a02a22', 1.0], r: ['#d8a23c', 1.3] },
  shade: { b: ['#a8402a', .95], r: ['#2f8f8a', 1.3], t: [1.25, 1.2, 1.15] },
  mae: { r: ['#d9a540', 1.35], g: ['#2c5f9e', 1.0] },
  bourbon: { y: ['#6d7886', 1.15], g: ['#c08a2c', 1.5] },
  emman: { y: ['#d6c39c', 2.3], r: ['#2f6ea8', 1.3], g: ['#5a4a38', .9] },
  ken: { y: ['#6a6258', .62], r: ['#54504c', .6] },
  harry: { y: ['#c9502a', .8], g: ['#2f4f78', .9], r: ['#e0b84c', 1.8] },
  william: { b: ['#b9682c', .95], r: ['#2f9aa0', 1.5] },
  calli: { b: ['#a8283a', 1.0], r: ['#3a9c98', 1.4] },
  sniper: { b: ['#a08a58', 1.7], y: ['#5a5f68', 1], t: [1.5, 1.36, 1.1] },
  henry: { b: ['#a82428', 1.05] },
};
const outfit = (o) => { const u = {}; for (const [k, n] of [['r', 'uAR'], ['y', 'uAY'], ['g', 'uAG'], ['b', 'uAB']]) { const v = new THREE.Vector4(0, 0, 0, 0); if (o?.[k]) { const c = new THREE.Color(o[k][0]); const l = (c.r * 0.3 + c.g * 0.59 + c.b * 0.11) || 1; const q = o[k][1] / l; v.set(c.r * q, c.g * q, c.b * q, 1); } u[n] = { value: v }; } return u; };
const MOUTH = { calli: 0.022, mae: 0.024 }; // half the width of a mouth
export class FighterView {
  constructor(data, light, opt = {}) {
    this.data = data; const size = (opt.size ?? 1); this.size = size;
    this.rig = new Rig(data.head, size);
    this.cloth = new Cloth(this.rig, data.head.chains);
    const nb = this.rig.n; this.buf = new Float32Array(nb * 3 * 4); this.tex = new THREE.DataTexture(this.buf, nb * 3, 1, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true;
    this.u = {
      uBones: { value: this.tex }, uLo: { value: new THREE.Vector3(...data.head.lo) }, uExt: { value: data.head.ext }, uMir: { value: 1 }, uGrow: { value: 0 }, uA: { value: data.a }, uN: { value: data.n }, uM: { value: data.m },
      uWet: { value: 0 }, uHit: { value: 0 }, uHitCol: { value: new THREE.Color(1, 0.96, 0.88) }, uFury: { value: 0 }, uDark: { value: 0 }, uFade: { value: 1 }, uAlt: { value: opt.alt ? 1 : 0 }, uTint: { value: new THREE.Color(...(ALT[data.id]?.t ?? [1, 1, 1])) }, ...outfit(ALT[data.id]), uInk: { value: 0 }, uDirt: { value: 0 }, uGrin: { value: new THREE.Vector4(-1, 0, 0.03, 0) },
    };
    { const m = this.rig.ix.mouth; if (m != null) { const B = this.rig.bind[m]; this.u.uGrin.value.set(m, B[1], MOUTH[data.id] ?? 0.030, 0); } }
    this.mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FIGHTER_VS, fragmentShader: FIGHTER_FS, uniforms: { ...light, ...this.u } });
    this.rmat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FIGHTER_VS, fragmentShader: FIGHTER_FS, uniforms: this.mat.uniforms, side: THREE.BackSide });
    this.mesh = new THREE.Mesh(data.g, this.mat); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.name = data.head.name;
    this.dmat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FIGHTER_VS, fragmentShader: DEPTH_FS, uniforms: { ...this.u, uRefY: { value: 1 } }, side: THREE.DoubleSide, colorWrite: false });
    this.x = 0; this.y = 0; this.z = 0; this.yaw = 0; this.side = 1; this.wind = [0.6, 0, 0.1];
  }
  thin(few) { const h = this.data.head; this.data.g.setDrawRange(0, few && h.few ? h.few * 3 : Infinity); } // weak phones leave out loose strands and tufts

  place(x, y, z, yaw, side) {
    if (side !== this.side) this.cloth.carry(this.x * this.side, this.y, this.z, this.yaw, x * side, y, z, yaw); this.x = x; this.y = y; this.z = z; this.yaw = yaw; this.side = side; const s = this.size; const c = Math.cos(yaw), q = Math.sin(yaw);
    // turn in the fighter's own space, then mirror for the one on the right
    this.mesh.matrix.set(c * s * side, 0, q * s * side, x, 0, s, 0, y, -q * s, 0, c * s, z, 0, 0, 0, 1); this.mesh.matrixWorldNeedsUpdate = true; this.u.uMir.value = side;
  }

  update(pose, dt = 1, o = {}, ground = this.y < -0.15 ? -50 : 0) { // over the edge there is no floor to lie on
    const { rig } = this; rig.floor = ground < -9 ? null : (ground - this.y) / this.size; rig.solve(pose, o); if (o.after) o.after(rig);
    if (dt > 0 || this.cloth.first) this.cloth.step(this.x * this.side, this.y, this.z, this.yaw, [this.wind[0] * this.side, this.wind[1], this.wind[2]], dt, ground);
    this.upload();
  }

  upload() {
    const { rig, buf } = this; const { P, R, S, bind, n } = rig; const e = rig.blink ?? 1; this.u.uGrin.value.w = rig.grin ?? 0; const eR = rig.ix.eyeR, eL = rig.ix.eyeL;
    for (let i = 0; i < n; i++) {
      const [x, y, z, w] = R[i]; const s = S[i]; const sy = i === eR || i === eL ? Math.max(0.07, e) : 1; const sx = sy < 1 ? 1 + (1 - sy) * 0.35 : 1; const b = bind[i], p = P[i]; const k = i * 12;
      const m00 = (1 - 2 * (y * y + z * z)) * s, m01 = 2 * (x * y - w * z) * s * sy, m02 = 2 * (x * z + w * y) * s * sx, m10 = 2 * (x * y + w * z) * s, m11 = (1 - 2 * (x * x + z * z)) * s * sy, m12 = 2 * (y * z - w * x) * s * sx, m20 = 2 * (x * z - w * y) * s, m21 = 2 * (y * z + w * x) * s * sy, m22 = (1 - 2 * (x * x + y * y)) * s * sx;
      buf[k] = m00; buf[k + 1] = m01; buf[k + 2] = m02; buf[k + 3] = p[0] - m00 * b[0] - m01 * b[1] - m02 * b[2];
      buf[k + 4] = m10; buf[k + 5] = m11; buf[k + 6] = m12; buf[k + 7] = p[1] - m10 * b[0] - m11 * b[1] - m12 * b[2];
      buf[k + 8] = m20; buf[k + 9] = m21; buf[k + 10] = m22; buf[k + 11] = p[2] - m20 * b[0] - m21 * b[1] - m22 * b[2];
    }
    this.tex.needsUpdate = true;
  }

  // a point of the body in the world
  world(name, off) { const p = this.rig.point(name, off); return this.toWorld(p); }
  toWorld(p) { const c = Math.cos(this.yaw), q = Math.sin(this.yaw), s = this.size; return [(c * p[0] + q * p[2]) * s * this.side + this.x, p[1] * s + this.y, (-q * p[0] + c * p[2]) * s + this.z]; }
  toLocal(w) { const c = Math.cos(this.yaw), q = Math.sin(this.yaw), s = this.size; const x = (w[0] - this.x) * this.side / s, z = (w[2] - this.z) / s; return [c * x - q * z, (w[1] - this.y) / s, q * x + c * z]; }
  dispose() { this.mat.dispose(); this.rmat.dispose(); this.dmat.dispose(); this.tex.dispose(); }
}
