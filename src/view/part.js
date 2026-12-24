// Two bodies in a hold: works out beforehand how far to shift the held one, picture by picture, so big heads never sink into the other.
import { Rig, CH } from '../anim/rig.js';
import { sample } from '../anim/keys.js';

const STEP = 2, HR = 0.27;
function shape(rig, p, s) {
  const x = p[CH.r], z = p[CH.r + 1], y = p[CH.y]; if (s > 0) { p[CH.rf] -= x; p[CH.lf] -= x; p[CH.rf + 1] -= z; p[CH.lf + 1] -= z; } p[CH.r] = p[CH.r + 1] = 0; rig.solve(p);
  const P = (n, o) => { const q = rig.point(n, o ?? [0, 0, 0]); return [x + s * q[0], q[1] + y, z + q[2]]; }; const c = P('chest'), h = P('hips');
  return { head: P('head', [0.02, 0.2, 0]), seg: [[h, c, 0.14], ...['R', 'L'].flatMap((k) => { const a = P('shin' + k); return [[P('thigh' + k), a, 0.08], [a, P('foot' + k), 0.07]]; })] };
}
function near(c, a, b) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const t = Math.max(0, Math.min(1, (d[0] * (c[0] - a[0]) + d[1] * (c[1] - a[1]) + d[2] * (c[2] - a[2])) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + 1e-9))); return [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t]; }

// A: track of the one who holds, B: of the one held. -> { step, x, z } to add to the held one
export function part(ra, A, rb, B, len) {
  const n = Math.floor(len / STEP) + 1; const L = []; for (let i = 0; i < n; i++) L.push([shape(ra, sample(A, i * STEP), 1), shape(rb, sample(B, i * STEP), -1)]);
  let ox = new Float64Array(n), oz = new Float64Array(n); const win = (i) => Math.min(1, (i * STEP) / 8, (len - i * STEP) / 10); let deep = 0;
  for (let it = 0; it < 7; it++) {
    const px = new Float64Array(n), pz = new Float64Array(n); deep = 0;
    for (let i = 0; i < n; i++) {
      const [a, b] = L[i]; let w = 0, wx = 0, wz = 0;
      const push = (from, to, R, sg) => { let x = (to[0] + (sg > 0 ? ox[i] : 0)) - (from[0] + (sg < 0 ? ox[i] : 0)), z = (to[2] + (sg > 0 ? oz[i] : 0)) - (from[2] + (sg < 0 ? oz[i] : 0)); const y = to[1] - from[1]; if (Math.hypot(x, y, z) >= R || Math.abs(y) >= R) return; let h = Math.hypot(x, z); const need = Math.sqrt(R * R - y * y) - h; if (need <= w) return; if (h < 0.04) { x = 0; z = -1; h = 1; } w = need; wx = (x / h) * need * sg; wz = (z / h) * need * sg; };
      push(a.head, b.head, HR * 2 - 0.05, 1); for (const [p, q, r] of a.seg) push(near([b.head[0] + ox[i], b.head[1], b.head[2] + oz[i]], p, q), b.head, HR + r - 0.03, 1);
      for (const [p, q, r] of b.seg) { const c = near([a.head[0] - ox[i], a.head[1], a.head[2] - oz[i]], p, q); push(a.head, c, HR + r - 0.03, 1); }
      px[i] = wx; pz[i] = wz; deep = Math.max(deep, w);
    }
    // spread every push over the pictures before and after, so nothing jumps
    const nx = new Float64Array(n), nz = new Float64Array(n); for (let i = 0; i < n; i++) { let sx = 0, sz = 0, sw = 0; for (let j = Math.max(0, i - 6); j <= Math.min(n - 1, i + 6); j++) { const k = Math.exp(-((i - j) ** 2) / 14); sx += px[j] * k; sz += pz[j] * k; sw += k; } nx[i] = sx / sw; nz[i] = sz / sw; }
    for (let i = 0; i < n; i++) { const w = win(i); ox[i] += nx[i] * 1.25; oz[i] += nz[i] * 1.25; const l = Math.hypot(ox[i], oz[i]); const cap = 0.36 * w; if (l > cap) { ox[i] *= cap / l; oz[i] *= cap / l; } }
  }
  return { step: STEP, x: ox, z: oz, deep };
}
export const at = (o, t) => { const q = Math.max(0, Math.min(o.x.length - 1, t / o.step)); const i = Math.floor(q), f = q - i, j = Math.min(o.x.length - 1, i + 1); return [o.x[i] + (o.x[j] - o.x[i]) * f, o.z[i] + (o.z[j] - o.z[i]) * f]; };
export const spare = (v) => new Rig(v.data.head, v.size);
