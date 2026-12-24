// node tools/bake.mjs [fighter]: plays every attack on the real body and writes down where the blow is, to the millimetre.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'; import path from 'node:path';
import { Rig, CH, NCH } from '../src/anim/rig.js'; import { sample, track, pose, K } from '../src/anim/keys.js';
const root = path.resolve(import.meta.dirname, '..'); const only = process.argv.slice(2).filter((a) => !a.startsWith('-')); const quiet = process.argv.includes('-q');
mkdirSync(root + '/src/gen', { recursive: true }); const file = root + '/src/gen/hits.json'; const out = existsSync(file) ? JSON.parse(readFileSync(file)) : {};
const mm = (v) => Math.round(v * 1000);
const list = readdirSync(root + '/src/fighters').filter((f) => !['kit.js', 'index.js'].includes(f)).map((f) => f.slice(0, -3)).filter((f) => !only.length || only.includes(f));
export function local(p) { const x = p[CH.r], z = p[CH.r + 1]; p[CH.rf] -= x; p[CH.lf] -= x; p[CH.rf + 1] -= z; p[CH.lf + 1] -= z; return p; }
for (const id of list) {
  const F = (await import(`../src/fighters/${id}.js`)).default; const rj = `${root}/assets/f/${id}/rig.json`; const rd = JSON.parse(readFileSync(existsSync(rj) ? rj : `${root}/assets/f/kalpe/rig.json`)); const rig = new Rig(rd, 1); const wpn = rd.meta.wpn ?? {};
  const pts = (h, p) => h.at.flatMap((at) => {
    if (at === 'tip') { const t = [p[CH.x], p[CH.x + 1], p[CH.x + 2]]; const k = rig.P[rig.ix[h.from ?? F.rope?.from ?? 'handL']]; const d = [t[0] - k[0], t[1] - k[1], t[2] - k[2]]; return [[[k[0] + d[0] * 0.55, k[1] + d[1] * 0.55, k[2] + d[2] * 0.55], t, 0.09]]; }
    if (at.startsWith('wpn')) { const k = at[3]; const w = wpn[k]; const n = at.length > 4 ? wpn[at.slice(3)] : w; const T = rig.arm[k].T, X = rig.arm[k].X; const o = (y) => rig.point('wpn' + k, [T[0] * y + X[0] * n.x, T[1] * y + X[1] * n.x, T[2] * y + X[2] * n.x]); const y0 = at.length === 4 && (n.tail ?? 0) < -0.5 ? n.y0 * 0.4 : n.y0; return [[o(y0), o(n.y1), Math.max(0.05, n.r ?? 0.04)]]; }
    const R = { hand: 0.11, foot: 0.13, fore: 0.10, shin: 0.12, head: 0.27, hips: 0.2, chest: 0.2 }[at.replace(/[RL]$/, '')] ?? 0.12; const o = at.startsWith('head') ? [0.02, 0.2, 0] : at.startsWith('foot') ? [0.06, -0.03, 0] : at.startsWith('hand') ? [0, 0, 0] : [0, 0, 0];
    if (at.startsWith('fore')) return [[rig.point(at), rig.point('hand' + at[4]), R]]; if (at.startsWith('shin')) return [[rig.point(at), rig.point('foot' + at[4]), R]];
    const q = at.startsWith('hand') ? rig.P[rig.ix['wpn' + at[4]]] : rig.point(at, o); return [[q, q, R]];
  });
  const g = { m: {} }; const rep = [];
  for (const m of F.moves) {
    const t = F.T[m.id]; const n = m.tot; const b = { root: [], lean: [] }; let hop = 0; const ry = [];
    for (let i = 0; i <= n; i++) { const p = sample(t, i); b.root.push(mm(p[CH.r]), mm(p[CH.r + 1])); ry.push(mm(p[CH.y])); if (p[CH.y] > 0.001) hop = 1; rig.solve(local(p)); const h = rig.P[rig.ix.head], c = rig.P[rig.ix.hips]; b.lean.push(mm(h[0] * 0.4 + c[0] * 0.6)); }
    if (hop) b.ry = ry; b.caps = [];
    for (const h of m.hits) {
      const fr = []; let far = -9, lo = 9, hi = -9, z0 = 9, z1 = -9;
      for (let i = h.i; i < h.i + h.a; i++) { const cs = []; for (const q of [i - 0.6, i - 0.3, i]) { const p = sample(t, q); const y = p[CH.y]; rig.solve(local(p)); for (const [a, e, r] of pts(h, p)) { cs.push(mm(a[0]), mm(a[1] + y), mm(a[2]), mm(e[0]), mm(e[1] + y), mm(e[2]), mm(h.r > r && h.at[0] !== 'tip' ? h.r : r)); for (const k of [a, e]) { if (k[0] + r > far) { far = k[0] + r; } lo = Math.min(lo, k[1] + y); hi = Math.max(hi, k[1] + y); z0 = Math.min(z0, k[2]); z1 = Math.max(z1, k[2]); } } } fr.push(cs); }
      b.caps.push(fr); (b.far ??= []).push(mm(far)); const gain = sample(t, h.i)[CH.r]; h._far = far + 0.21 + gain; const bad = (h.lv === 0 && hi < 1.0) || (h.lv === 2 && lo > 0.45) || (h.lv === 1 && (hi < 0.5 || lo > 1.45)) || far + gain < 0.55; rep.push(`${bad ? '!!' : '  '} ${m.id.padEnd(4)} i${String(h.i).padEnd(3)} ${'HML'[h.lv]} d${String(h.d).padEnd(3)} ob${String(h.ob).padEnd(4)} reach ${h._far.toFixed(2)} y ${lo.toFixed(2)}..${hi.toFixed(2)} z ${z0.toFixed(2)}..${z1.toFixed(2)} tot ${m.tot}  ${m.nm}`);
    }
    if (m.thr) { const base = pose(F.st, {}); const v = track(m.thr.vkeys.map((k) => K(...k)), base, base); b.thr = []; for (let i = 0; i <= m.thr.len; i++) { const p = sample(v, i); b.thr.push(mm(p[CH.r]), mm(p[CH.r + 1]), mm(p[CH.y])); } rep.push(`   ${m.id.padEnd(4)} i${m.i} throw reach ${m.reach} dmg ${m.thr.hits.reduce((a, h) => a + h[1], 0)} len ${m.thr.len}  ${m.nm}`); }
    if (m.cine) { const v = track(m.cine.vkeys.map((k) => K(...k)), F.st, F.st), a = track(m.cine.keys.map((k) => K(...k)), F.st, F.st); b.path = []; let mn = 0, mx = 0; for (let i = 0; i <= m.cine.len; i++) { const p = sample(a, i), q = sample(v, i); b.path.push(mm(p[CH.r]), mm(p[CH.r + 1]), mm(p[CH.y]), mm(q[CH.r]), mm(q[CH.r + 1]), mm(q[CH.y])); mn = Math.min(mn, p[CH.r], q[CH.r]); mx = Math.max(mx, p[CH.r], q[CH.r]); } b.room = [mn - 0.1, mx + 0.1]; rep.push(`   ${m.id} finisher dmg ${m.hits[0].d}+${m.cine.hits.reduce((s, h) => s + h[1], 0)} len ${m.cine.len} room ${mn.toFixed(2)}..${mx.toFixed(2)}`); }
    if (m.next) for (const q of m.next) { const h = m.hits.at(-1), k = F.moves[q.i].hits[0]; if (h && k) rep.push(`      ${m.id}>${q.id} ${h.oh + (m.tot - h.i) - (q.at - h.i) - k.i >= 0 ? 'holds on hit' : 'gap ' + -(h.oh + m.tot - q.at - k.i)}${h.ob + m.tot - q.at - k.i >= 0 ? ', holds on block' : ''}`); }
    g.m[m.id] = b;
  }
  out[id] = g; if (!quiet) console.log(`== ${id}: ${F.moves.length} moves\n` + rep.join('\n'));
}
writeFileSync(file, JSON.stringify(out)); console.log('wrote', (JSON.stringify(out).length / 1024).toFixed(0) + ' KB');
