import * as THREE from 'three';
// One set of light numbers shared by every material on screen.
export function makeLight() {
  const v = (x, y, z) => ({ value: new THREE.Vector3(x, y, z) }); const c = (r, g, b) => ({ value: new THREE.Color(r, g, b) }); const f = (x) => ({ value: x });
  const env = new THREE.DataTexture(new Uint8Array([90, 95, 110, 255]), 1, 1); env.needsUpdate = true;
  const sm = new THREE.DepthTexture(4, 4); sm.compareFunction = THREE.LessEqualCompare; sm.minFilter = sm.magFilter = THREE.LinearFilter;
  return {
    uKeyDir: v(0.4, 0.8, 0.45), uKeyCol: c(2, 1.9, 1.7), uSky: c(0.3, 0.35, 0.45), uGround: c(0.12, 0.1, 0.09), uSide: c(0, 0, 0), uRimDir: v(-0.5, 0.4, -0.75), uRimCol: c(1.6, 1.9, 2.6), uRim2Dir: v(0.8, 0.2, -0.5), uRim2Col: c(1.4, 0.9, 0.4),
    uFogCol: c(0.05, 0.06, 0.09), uFog: { value: new THREE.Vector4(6, 0.03, 1, 0.3) }, uEye: v(0, 1, 5), uPL: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uPC: { value: [0, 1, 2].map(() => new THREE.Color(0, 0, 0)) },
    uTime: f(0), uCov: f(0), uRefY: f(1), uFlash: f(0), uFlashCol: c(1, 1, 1), uFlashDir: v(0, 1, 0), uExpo: f(1), uEnv: { value: env }, uEnvK: f(1), uShadow: { value: sm }, uShadowMat: { value: new THREE.Matrix4() }, uShadowOn: f(0), uShadowTex: f(1 / 1024),
  };
}
export function setLight(L, o) {
  for (const k in o) { const u = L[k]; if (!u) continue; const v = o[k]; if (typeof v === 'number') u.value = v; else if (Array.isArray(v)) { if (u.value.isColor) u.value.setRGB(v[0], v[1], v[2]); else if (u.value.isVector3) { u.value.set(v[0], v[1], v[2]); if (k.endsWith('Dir')) u.value.normalize(); } else u.value.set(...v); } else u.value = v; }
}
export class Shadow {
  constructor(light, size = 1024) {
    this.light = light; this.size = size; this.cam = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 14);
    const d = new THREE.DepthTexture(size, size, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
    this.rt = new THREE.WebGLRenderTarget(size, size, { depthTexture: d, generateMipmaps: false }); light.uShadow.value = d; light.uShadowOn.value = 1; light.uShadowTex.value = 1.6 / size; this.scene = new THREE.Scene(); this.bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  }
  render(r, items, cx, cy, cz, span) {
    const c = this.cam; const D = this.light.uKeyDir.value; c.left = -span; c.right = span; c.top = span; c.bottom = -span; c.updateProjectionMatrix();
    const tx = 2 * span / this.size; const s = (v) => Math.round(v / tx) * tx; c.position.set(s(cx) + D.x * 7, cy + D.y * 7, s(cz) + D.z * 7); c.up.set(0, 1, 0); c.lookAt(s(cx), cy, s(cz)); c.updateMatrixWorld();
    this.light.uShadowMat.value.copy(this.bias).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    const old = r.getRenderTarget(); r.setRenderTarget(this.rt); r.clear(true, true, false); for (const { mesh, mat } of items) { const m = mesh.material; const p = mesh.parent; mesh.material = mat; r.render(mesh, c); mesh.material = m; void p; } r.setRenderTarget(old);
  }
}
