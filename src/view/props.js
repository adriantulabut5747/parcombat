// Things fighters leave behind or throw. Models come from art/props.py; each is a small body with its own bones.
import * as THREE from 'three';
import { loadFighter } from '../render/fighter.js';
import { C } from './fx.js';
export class Props {
  static data = null;
  static async load() { return null; }
  constructor(F, scene) { this.F = F; this.scene = scene; this.group = new THREE.Group(); scene.add(this.group); }
  update() {} event(e) { const { fx } = this.F; if (e.k === 'decoy') { fx.smoke(e.x, 0.9, e.z, 16, 0.34); fx.smoke(e.bx, 0.9, e.z, 14, 0.30); fx.add({ c: C.LEAF, x: e.x, y: 1.2, z: e.z, s: 0.05, m: 1, l: 60, col: [0.6, 0.5, 0.3] }); this.F.sound('smoke', { x: e.x }); } if (e.k === 'vanish') { fx.feathers(e.x, 0.9, e.z, 26); fx.smoke(e.x, 0.9, e.z, 10, 0.32, [0.10, 0.11, 0.15]); this.F.sound('crows', { x: e.x }); } if (e.k === 'appear' && !e.ink) { fx.feathers(e.x, 1.0, e.z, 16); fx.smoke(e.x, 0.9, e.z, 7, 0.28, [0.10, 0.11, 0.15]); this.F.sound('crow', { x: e.x }); } }
  casters() { return []; } reset() {} dispose() { this.scene.remove(this.group); }
}
