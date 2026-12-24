// The screen: one renderer, light, shadow, mirror for wet floors, last touch, and a watch on the frame rate.
import * as THREE from 'three';
import { makeLight, Shadow } from '../render/lights.js';
import { Post } from '../render/post.js';
export const TIERS = [
  { n: 'low', px: 0.62e6, msaa: 0, refl: 0, shadow: 512, tex: 1024, few: 1, parts: 0.4, rain: 0.35, bloom: 1 },
  { n: 'mid', px: 1.0e6, msaa: 2, refl: 0.33, shadow: 1024, tex: 2048, parts: 0.7, rain: 0.6, bloom: 1 },
  { n: 'high', px: 1.9e6, msaa: 4, refl: 0.5, shadow: 1536, tex: 4096, parts: 1, rain: 1, bloom: 1, reflSet: 1 },
  { n: 'best', px: 3.6e6, msaa: 4, refl: 0.6, shadow: 2048, tex: 4096, parts: 1.2, rain: 1, bloom: 1, reflSet: 1 },
];
export class Gfx {
  constructor(canvas, o = {}) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.keep }); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.setClearColor(0x05070b, 0); r.info.autoReset = false;
    this.canvas = canvas; this.L = makeLight(); this.post = new Post(r); this.cam = new THREE.PerspectiveCamera(30, 2, 0.12, 90); this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = true;
    this.res = new THREE.Vector2(1, 1); this.reflRT = new THREE.WebGLRenderTarget(4, 4, { generateMipmaps: false }); this.refl = this.reflRT.texture; this.w = this.h = 0; this.k = 1; this.auto = o.auto ?? true; this.ms = 14; this.slow = 0; this.fast = 0; this.maxTex = Math.min(4096, r.capabilities.maxTextureSize);
    this.setTier(o.tier ?? this.guess());
  }
  guess() { const m = matchMedia?.('(pointer: coarse)').matches; const mem = navigator.deviceMemory ?? 4, c = navigator.hardwareConcurrency ?? 4; if (m) return mem >= 6 && c >= 8 ? 2 : mem <= 3 ? 0 : 1; return c >= 6 ? 3 : 2; }
  setTier(i) { this.ti = Math.max(0, Math.min(3, i)); this.q = { ...TIERS[this.ti] }; this.shadow?.rt.dispose(); this.shadow = new Shadow(this.L, this.q.shadow); this.w = 0; this.k = 1; }
  // size on the page -> size we really draw
  size(cw, ch, dpr = 1) {
    const want = cw * ch * dpr * dpr; const s = Math.min(1, Math.sqrt((this.q.px * this.k) / want)); const w = Math.max(2, Math.round(cw * dpr * s / 4) * 4), h = Math.max(2, Math.round(ch * dpr * s / 4) * 4); if (w === this.w && h === this.h) return;
    this.w = w; this.h = h; this.aspect = cw / ch; this.r.setPixelRatio(1); this.r.setSize(w, h, false); this.post.size(w, h, this.q.msaa); this.res.set(w, h); if (this.q.refl) this.reflRT.setSize(Math.max(2, (w * this.q.refl) | 0), Math.max(2, (h * this.q.refl) | 0));
  }
  // keeps 60: a run of slow frames makes the picture smaller, then simpler; a long calm run gives some back
  watch(ms) { if (!this.auto || ms > 200) return false; this.ms += (ms - this.ms) * 0.05; if (this.ms > 18.6) { this.fast = 0; if (++this.slow > 45) { this.slow = 0; if (this.k > 0.62) this.k *= 0.84; else if (this.ti > 0) { this.setTier(this.ti - 1); return true; } this.w = 0; } } else { this.slow = Math.max(0, this.slow - 1); if (this.ms < 17.2 && this.k < 1 && ++this.fast > 900) { this.fast = 0; this.k = Math.min(1, this.k * 1.1); this.w = 0; } } return false; }
}
