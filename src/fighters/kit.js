// How a fighter is written down: numbers for the rules, keys for the body. Shared shapes for being hit, falling and rising are built
// from each fighter's own stance and temper, then changed where a fighter does it their own way.
import { CH, NCH, Q } from '../anim/rig.js';
import { K, pose, track, sample, apply } from '../anim/keys.js';
import { HK } from '../sim/sim.js';
export { K, pose, HK };
export const H = 0, M = 1, L = 2; // high, mid, low
const RAD = Math.PI / 180;
const BT = { F: 0, H: 1, L: 2, G: 3, S: 4 };

// the same pose with things added to it
export function add(p, o) {
  const q = Float64Array.from(p);
  for (const k in o) { const v = o[k]; if (k === 'f') { apply(q, { f: v }); continue; } if (k === 'air' || k === 'hl' || k === 'g' || k === 'two' || k === 'x') { apply(q, { [k]: v }); continue; } const c = CH[k]; if (typeof v === 'number') q[c] += v; else for (let i = 0; i < v.length; i++) q[c + i] += v[i] || 0; }
  return q;
}
// a key made from a whole pose
export const KP = (t, e, p) => ({ t, e, o: {}, p });

// keys may hold whole poses (KP); turn those into plain part lists
function trk(keys, st, from) {
  const ks = keys.map((k) => (Array.isArray(k) ? K(...k) : k)).map((k) => (k.p ? { t: k.t, e: k.e, o: whole(k.p) } : k)); return track(ks, st, from);
}
function whole(p) { const o = {}; for (const [k, n] of [['p', 3], ['b', 3], ['c', 3], ['h', 3], ['rh', 3], ['re', 3], ['rw', 3], ['lh', 3], ['le', 3], ['lw', 3], ['rf', 5], ['lf', 5], ['r', 2], ['g', 2]]) o[k] = Array.from(p.slice(CH[k], CH[k] + n)); for (const k of ['hl', 'rr', 'rk', 'lr', 'lk', 'turn', 'air', 'sl', 'vr', 'vl', 'gr', 'gl', 'kr', 'kl']) o[k] = p[CH[k]]; o.f = [p[CH.eye], p[CH.brow], p[CH.mouth]]; o.two = [p[CH.two], p[CH.two + 1]]; o.two2 = [p[CH.two2], p[CH.two2 + 1]]; const x = {}; for (let i = 0; i < 6; i++) x[i] = p[CH.x + i]; o.x = x; o.y = p[CH.y]; return o; }

export function mirrorYaw(o) { return o; }

// ---- short writing: one move to a line -> name|title|numbers|key|key..., a key being: frame ease part1,2,3 part1,2,3 *face x0=1
const EZ = { l: 'lin', io: 'io', o2: 'out2', o3: 'out3', o4: 'out4', i2: 'in2', i3: 'in3', i4: 'in4', b: 'back', w: 'wind', s: 'snap', c: 'c' };
const ONE = new Set(['hl', 'rr', 'rk', 'lr', 'lk', 'turn', 'air', 'sl', 'vr', 'vl', 'gr', 'gl', 'kr', 'kl', 'y', 'fov', 'cut']);
export function part(txt) {
  const o = {}; for (const t of txt.trim().split(/\s+/)) {
    if (!t) continue; if (t === 'S') { o.S = 1; continue; } if (t[0] === '*') { o.f = t.slice(1); continue; } const q = t.match(/^x(\d)=(.+)$/); if (q) { (o.x ??= {})[q[1]] = +q[2]; continue; }
    const m = t.match(/^([a-z]+)(.*)$/); if (!m) throw new Error('cannot read ' + t); const v = m[2].split(',').map((a) => (a === '' ? null : +a)); if (v.some(Number.isNaN)) throw new Error('cannot read ' + t); o[m[1] === 'tww' ? 'two2' : m[1]] = ONE.has(m[1]) ? v[0] : v;
  } return o;
}
const key = (s) => { const m = s.trim().match(/^(\d+)\s+(\S+)\s*(.*)$/s); if (!m || !EZ[m[2]]) throw new Error('cannot read key ' + s); return [+m[1], EZ[m[2]], part(m[3])]; };
export const ks = (s) => s.split('|').filter((q) => q.trim()).map((q) => K(...key(q)));
const span = (s) => s.split('-').map(Number);
function head(s, m) {
  const hs = [m]; let h = m; const adv = ['ob', 'oh', 'ch']; let n = 0;
  for (let t of s.trim().split(/\s+/)) {
    if (!t) continue; let q; if (t[0] === '&') { h = {}; hs.push(h); n = 0; t = t.slice(1); }
    if ((q = t.match(/^(\d+)\/(\d+)(?:\/(\d+))?$/))) { h.i = +q[1]; h.a = +q[2]; if (q[3]) m.r = +q[3]; } else if (t === 'H' || t === 'M' || t === 'L') h.lv = { H, M, L }[t]; else if ((q = t.match(/^d([\d.]+)$/))) h.d = +q[1]; else if (/^[+-]\d+$/.test(t)) h[adv[n++]] = +t;
    else if (t[0] === '@') h.at = t.slice(1).split(','); else if (t[0] === '>') { const [b, v] = t.slice(1).split(':'); (m.next ??= {})[b] = v; } else if (HK[t] !== undefined) h.k = HK[t]; else if (t[0] === '!') h.chk = HK[t.slice(1)];
    else if (t === 'cr') m.crouch = 1; else if (t === 'el') m.endLow = 1; else if (t === 'tk') m.track = 1; else if (t === 'sl') h.slam = 1; else if (t === 'unb') h.unb = 1; else if (t === 'cine') m.cine = 1; else if (t === 'gnd') h.gnd = 1; else if (t === 'dull') h.sharp = 0; else if (t === 'sharp') h.sharp = 1;
    else if ((q = t.match(/^(crH|crL|arm)(\d+-\d+)$/))) m[q[1]] = span(q[2]); else if ((q = t.match(/^sk:(\w+)$/))) m.sk = q[1]; else if ((q = t.match(/^(reach|tot|qr|slack|near)(-?[\d.]+)$/))) m[q[1]] = +q[2]; else if ((q = t.match(/^ctr(\d+-\d+)$/))) m.ctr = span(q[1]);
    else if ((q = t.match(/^([LR]):(\w+?)((?:,-?[\d.]+){3})$/))) (m.hold ??= {})[q[1]] = [q[2], q[3].slice(1).split(',').map(Number)]; else if ((q = t.match(/^(vx|vy|jx|jy|rad|pow|wide|push|dir|chip|pun)(-?[\d.]+)$/))) h[q[1] === 'rad' ? 'r_' : q[1]] = +q[2]; else throw new Error('cannot read ' + t);
  } if (hs.length > 1) { const f = {}; for (const k of ['i', 'a', 'lv', 'd', 'ob', 'oh', 'ch', 'at', 'k', 'chk', 'slam', 'unb', 'vx', 'vy', 'jx', 'jy', 'r_', 'pow', 'wide', 'push', 'dir', 'chip', 'gnd', 'sharp']) if (m[k] !== undefined) { f[k] = m[k]; if (k !== 'i') delete m[k]; } m.hits = [f, ...hs.slice(1)]; m.i0 = f.i; } return m;
}
// lines: 'T^' what a throw does and the thrower's keys, 'T~' the other body's keys; 'FIN^' 'FIN~' the same for the finisher, 'FIN%' its camera
export function mv(txt) {
  const out = {}; for (const line of txt.split('\n')) {
    if (!line.trim()) continue; const c = line.trim().split('|'); const id = c[0].trim();
    try {
      const x = id.at(-1); if (x === '^') { const o = { hits: [] }; for (const t of c[1].trim().split(/\s+/)) { let q; if ((q = t.match(/^H([\d.]+):([\d.]+):(\d)$/))) o.hits.push([+q[1], +q[2], +q[3]]); else if ((q = t.match(/^(brk|len|down|face)(\d+)$/))) o[q[1]] = +q[2]; else if (t === 'swap') o.swap = 1; else if (t.startsWith('hide')) o.hide = t.slice(4).split(',').map(span); else throw new Error('cannot read ' + t); } o.keys = c.slice(2).filter((q) => q.trim()).map(key); const n = id.slice(0, -1); out[n][n === 'FIN' ? 'cine' : 'thr'] = o; continue; }
      if (x === '~') { const n = id.slice(0, -1); out[n][n === 'FIN' ? 'cine' : 'thr'].vkeys = c.slice(1).filter((q) => q.trim()).map(key); continue; }
      if (x === '%') { out.FIN.cine.cam = c.slice(1).filter((q) => q.trim()).map((q) => { const m = q.trim().match(/^(\d+)\s+(.*)$/); const o = { cut: 0 }; for (const t of m[2].split(/\s+/)) { if (t === 'cut') o.cut = 1; else if (t === 'free') o.free = 1; else if (t[0] === 'e') o.eye = t.slice(1).split(',').map(Number); else if (t[0] === 'a') o.at = t.slice(1).split(',').map(Number); else if (t[0] === 'f') o.fov = +t.slice(1); } if (!o.cut) delete o.cut; return [+m[1], o]; }); continue; }
      const m = head(c[2], { nm: c[1].trim() }); m.keys = c.slice(3).filter((q) => q.trim()).map(key); const l = m.hits ? m.hits.at(-1) : m; const tot = m.tot ?? (l.i + (l.a ?? 2) - 1 + (m.r ?? 18)); if (!m.keys.at(-1)[2].S) { if (m.keys.at(-1)[0] >= tot) throw new Error('last key at or after the end ' + tot); m.keys.push([tot, 'io', { S: 1 }]); } out[id] = m;
    } catch (e) { throw new Error(`${id}: ${e.message}`); }
  } return out;
}

const POW = [0.30, 0.34, 0.46, 0.7, 0.95]; // how far a hit of each weight pushes

export function fighter(d) {
  const st = d.st; const sty = { weight: 1, loose: 1, arms: 1, ...d.style };
  const F = { ...d, hp: d.hp ?? 180, walkF: d.walkF ?? 0.03, walkB: d.walkB ?? 0.024, run: d.run ?? 0.062, dash: { len: 16, dist: 0.95, ...d.dash }, bdash: { len: 20, dist: 0.92, ...d.bdash }, step: { len: 22, dist: 0.92, ...d.step }, cdMax: Math.round((d.cd ?? 12) * 60), style: sty };
  // ---- moves
  const names = Object.keys(d.moves); const ix = Object.fromEntries(names.map((n, i) => [n, i])); const mv = names.map((n) => ({ id: n, ...d.moves[n] })); F.cmd = ix;
  const par = {};
  for (const m of mv) if (m.next) { m.next = Object.entries(m.next).map(([b, v]) => { const [id, at] = v.split('@'); if (ix[id] === undefined) throw new Error(`${d.id}: no move ${id}`); const dir = b.length > 1 ? { f: 1, b: 2, d: 3 }[b[0]] : 0; par[id] ??= [m, +at]; return { b: BT[b[b.length - 1]], d: dir, i: ix[id], at: +at, id }; }); m.next.sort((a, b) => b.d - a.d); }
  // a few blows step further in, or leave the hands open for longer, than their drawing says
  for (const [id, v] of Object.entries(d.slow ?? {})) { const m = mv[ix[id]]; const q = m.hits ? m : m; q.r = (q.r ?? 18) + v; if (m.ob !== undefined) m.ob -= Math.round(v / 2); }
  for (const m of mv) {
    const one = !m.hits && m.lv !== undefined; const hs = one ? [m] : m.hits ?? [];
    m.hits = hs.map((h, i) => { const pow = h.pow ?? m.pow ?? (h.d >= 24 ? 4 : h.d >= 17 ? 3 : h.d >= 10 ? 2 : 1); const wpn = String([].concat(h.at ?? '')[0]).startsWith('wpn') ? 1 : 0; return { i: h.i, a: h.a ?? 2, lv: h.lv ?? M, d: h.d, ob: h.ob ?? m.ob ?? -6, oh: h.oh ?? m.oh ?? 4, ch: h.ch ?? m.ch ?? (h.oh ?? m.oh ?? 4) + 4, k: h.k ?? (h.lv === L ? HK.L1 : h.lv === H ? (pow >= 3 ? HK.H2 : HK.H1) : pow >= 3 ? HK.G2 : HK.G1), chk: h.chk ?? m.chk, pow, push: h.push ?? POW[pow], vx: h.vx, vy: h.vy, jx: h.jx, jy: h.jy, slam: h.slam ? 1 : 0, gnd: h.gnd ? 1 : 0, wide: h.wide ?? 0, dir: h.dir ?? (i % 2 ? -1 : 1), pun: h.pun ?? 0, chip: h.chip ?? m.chip ?? 0, unb: h.unb ? 1 : 0, cine: h.cine ? 1 : 0, wpn: h.sharp ?? wpn, at: [].concat(h.at ?? m.at ?? 'handR'), r: h.r_ ?? (wpn ? 0.06 : 0.12) }; });
    const h0 = m.hits[0]; m.i0 = h0 ? h0.i : m.i ?? 10; m.a0 = h0 ? h0.a : m.a ?? 2; m.i = m.i ?? m.i0; const hl = m.hits[m.hits.length - 1]; m.tot = m.tot ?? (hl ? hl.i + hl.a - 1 + (m.r ?? 18) : m.i + (m.a ?? 2) + (m.r ?? 20)); for (const h of m.hits) h.rem = m.tot - h.i;
    const lh = m.hits.find((h) => h.k === HK.LA || h.chk === HK.LA); if (lh && !m.cine) m.quick = Math.min(m.tot, lh.i + lh.a + (m.qr ?? 19));
    m.btn = BT[(m.id.match(/[FHLGS](?=\d*$)/) ?? ['F'])[0]] ?? 0;
    delete m.lv; delete m.at;
  }
  F.moves = mv; F.names = names; F.ix = ix;
  // tracks: a follow-up begins from where the move before it is
  const T = {}; const build = (m) => { if (T[m.id]) return T[m.id]; let from = m.crouch ? F.crouchP : st; if (par[m.id]) { const [pm, at] = par[m.id]; const p = sample(build(pm), at); const x = p[CH.r], z = p[CH.r + 1]; p[CH.rf] -= x; p[CH.lf] -= x; p[CH.rf + 1] -= z; p[CH.lf + 1] -= z; p[CH.r] = p[CH.r + 1] = 0; p[CH.turn] = ((p[CH.turn] + 540) % 360) - 180; if (Math.abs(p[CH.turn]) < 1) p[CH.turn] = 0; from = p; } const end = m.endLow ? F.crouchP : st; const t = trk(m.keys, end, from); const lg = d.lunge?.[m.id]; if (lg) for (const k of t.ks) if (k.t >= m.i0 - 1) { k.p[CH.r] += lg; k.p[CH.rf] += lg; k.p[CH.lf] += lg; } if (t.len < m.tot) m.tot = Math.max(m.tot, t.len); T[m.id] = t; return t; };
  F.crouchP = pose(st, d.crouch ?? {}); if (!d.crouch) { F.crouchP = add(st, { p: [0.0, -0.27, 0], b: [0, 16, 0], c: [0, 14, 0], rh: [-0.04, -0.02, 0], lh: [-0.06, 0.02, 0] }); }
  for (const m of mv) build(m);
  F.T = T; F.A = anims(F, d, st, sty);
  F.get = [[34], [36], [36], null, null, [32]].map((g) => (g ? { len: g[0] } : null));
  F.get[3] = getKick(mv[ix.KM]); F.get[4] = getKick(mv[ix.KL]);
  for (const k in d.get ?? {}) F.get[k].len = d.get[k];
  // How the thrown one ends up, on the back or on the face, is read off the last pose, so the rules and the picture agree
  for (const m of mv) { const c = m.thr ?? m.cine; if (!c?.vkeys) continue; const p = sample(track(c.vkeys.map((k) => K(...k)), st, st), c.len); const x = Q.rot(Q.mul(Q.axis(0, 1, 0, p[CH.turn] * RAD), Q.mul(Q.body(p[CH.b], p[CH.b + 1], p[CH.b + 2]), Q.body(p[CH.c], p[CH.c + 1], p[CH.c + 2]))), [1, 0, 0]); if (Math.abs(x[1]) > 0.35) c.face = x[1] < 0 ? 1 : 0; }
  return F;
}
function getKick(m) { return { len: m.tot, hits: m.hits, tot: m.tot, i: m.i, i0: m.i0, a0: m.a0, id: m.id }; }

// ---- everything that is not an attack
function anims(F, d, st, y) {
  const A = {}; const own_ = d.anim ?? {}; const w = y.weight; const cr = F.crouchP; const g = (k, def, base = st, from) => { A[k] = own_[k] ? trk(own_[k], base, from) : trk(def, base, from); return A[k]; };
  const loop = (k, def, base = st) => { const t = trk(own_[k] ?? def, base, base); t.loop = true; A[k] = t; };
  const lp = (b, len, ...ks) => [KP(0, 'io', b), ...ks, KP(len, 'io', b)];
  const n = Math.round(96 * (0.8 + 0.2 * w));
  loop('idle', lp(st, n, KP(n * 0.28, 'io', add(st, { p: [0.004, -0.018, 0], c: [2, 2.5, 0], h: [0, 1, 0], rh: [0.004, -0.014, 0.004], lh: [-0.004, -0.018, 0] })), KP(n * 0.62, 'io', add(st, { p: [-0.006, 0.006, 0], c: [-2, -2.5, 0], h: [0, -1, 0], rh: [0, 0.012, 0], lh: [0.004, 0.012, 0] }))));
  const wf = y.walk ?? 1; // two steps to a loop: right foot, left foot
  loop('walkF', lp(add(st, { b: [6 * wf, 3, 0], c: [-8 * wf, 2, 2] }), 60, KP(15, 'io', add(st, { p: [0.01, 0.018 * wf, 0], c: [0, 3, 0] })), KP(30, 'io', add(st, { b: [-6 * wf, 3, 0], c: [8 * wf, 2, -2] })), KP(45, 'io', add(st, { p: [0.01, 0.018 * wf, 0], c: [0, 3, 0] }))));
  loop('walkB', lp(add(st, { b: [-5 * wf, -2, 0], c: [6 * wf, -3, -1] }), 60, KP(15, 'io', add(st, { p: [-0.02, 0.012, 0], c: [0, -3, 0] })), KP(30, 'io', add(st, { b: [5 * wf, -2, 0], c: [-6 * wf, -3, 1] })), KP(45, 'io', add(st, { p: [-0.02, 0.012, 0], c: [0, -3, 0] }))));
  const run = add(st, { p: [0.05, -0.03, 0], b: [20, 20, 0], c: [6, 12, 0] });
  loop('run', lp(add(run, { b: [12, 0, 0], c: [-26, 0, 3], rh: [-0.12, -0.06, 0.04], lh: [0.08, 0.02, 0] }), 60, KP(15, 'io', add(run, { p: [0, 0.035, 0] })), KP(30, 'io', add(run, { b: [-12, 0, 0], c: [22, 0, -3], rh: [0.08, 0.02, 0], lh: [-0.16, -0.06, 0] })), KP(45, 'io', add(run, { p: [0, 0.035, 0] }))));
  loop('crouch', lp(cr, 80, KP(36, 'io', add(cr, { p: [0, -0.012, 0], c: [2, 2, 0] })))); A.crouchIn = trk([KP(0, 'io', st), KP(8, 'out2', cr)], cr, st); A.rise = trk([KP(0, 'io', cr), KP(10, 'out2', st)], st, cr);
  g('dashF', [KP(4, 'out3', add(st, { p: [0.03, -0.09, 0], b: [8, 16, 0], c: [4, 10, 0], rh: [-0.06, -0.05, 0.02], lh: [0.05, -0.02, 0] })), KP(11, 'io', add(st, { p: [0.03, -0.05, 0], b: [4, 12, 0], c: [2, 6, 0] })), KP(18, 'io', st)]);
  g('dashB', [KP(3, 'out3', add(st, { p: [-0.05, -0.10, 0], b: [0, -8, 0], c: [0, -10, 0], h: [0, 4, 0] })), KP(11, 'io', add(st, { p: [-0.03, 0.01, 0], b: [0, -10, 0], c: [0, -2, 0], rh: [0.03, 0.04, 0], lh: [0.03, 0.04, 0] })), KP(16, 'io', add(st, { p: [0.0, -0.07, 0], c: [0, 5, 0] })), KP(22, 'io', st)]);
  g('stepU', [KP(4, 'out2', add(st, { p: [0, -0.07, -0.05], b: [10, 4, -12], c: [16, 4, -8] })), KP(13, 'io', add(st, { p: [0, -0.04, -0.03], b: [-6, 5, -4], c: [-14, 5, 5] })), KP(22, 'io', st)]);
  g('stepD', [KP(4, 'out2', add(st, { p: [0, -0.07, 0.05], b: [-10, 4, 12], c: [-16, 4, 8] })), KP(13, 'io', add(st, { p: [0, -0.04, 0.03], b: [6, 5, 4], c: [12, 5, -5] })), KP(22, 'io', st)]);
  // guard: own arms, a knock inward when hit
  A.guardP = pose(st, { ...(d.guard ?? {}) }); const gp = d.guard ? A.guardP : add(st, { p: [-0.03, -0.05, 0], c: [-4, -4, 0], rh: [-0.02, 0.10, -0.06], lh: [-0.02, 0.10, 0.04], h: [0, 6, 0] }); A.guardP = gp;
  A.guardLP = d.guardL ? pose(cr, d.guardL) : add(cr, { rh: [0.05, -0.12, -0.05], lh: [0.04, -0.12, 0.03], h: [0, 6, 0] });
  const blk = (b) => trk([KP(2, 'out3', add(b, { p: [-0.05, -0.035, 0], b: [0, -5, 0], c: [-7, -9, 0], h: [0, 8, 0], rh: [-0.09, 0.0, 0], lh: [-0.09, 0.0, 0], f: 'strain' })), KP(7, 'io', add(b, { p: [-0.02, -0.02, 0], c: [-3, -3, 0], rh: [-0.02, 0, 0], lh: [-0.02, 0, 0] })), KP(16, 'io', b)], b, b); A.block = blk(gp); A.blockL = blk(A.guardLP);
  // being hit: quick snap, a hang, then the way home (last `out` frames)
  const L_ = y.loose; const ar = y.arms; const hurt = (k, base, ks, out = 9) => { for (const s of [1, -1]) { const b = base; const t = trk([...ks(s), KP(100, 'io', b)], b, b); t.ks[t.ks.length - 2].e2 = 1; t.hold = trk(ks(s), b, b).len; t.out = out; A[k + (s > 0 ? 'a' : 'b')] = t; } };
  const own = d.hurt ?? {};
  hurt('H1', st, own.H1 ?? ((s) => [KP(2, 'out3', add(st, { hl: 0.35, p: [-0.03, -0.01, 0], c: [s * 16, -10 * L_, s * 4], h: [s * 26, -14, s * 10], rh: [0.02, -0.08 * ar, 0.05], lh: [-0.03, -0.05 * ar, -0.05], f: 'pain' })), KP(8, 'io', add(st, { hl: 0.5, p: [-0.04, -0.03, 0], c: [s * 9, -3, s * 2], h: [s * 14, 4, s * 5], rh: [0, -0.07 * ar, 0.02], lh: [-0.02, -0.05 * ar, -0.02], f: 'hurt' }))]));
  hurt('H2', st, own.H2 ?? ((s) => [KP(3, 'out3', add(st, { hl: 0, p: [-0.09, -0.02, 0], b: [s * 14, -8, 0], c: [s * 34, -22 * L_, s * 10], h: [s * 30, -18, s * 12], rh: [-0.04, -0.12 * ar, 0.10], lh: [-0.12, 0.02, -0.10], f: 'pain' })), KP(11, 'io', add(st, { hl: 0.2, p: [-0.08, -0.08, 0], b: [s * 10, 2, 0], c: [s * 24, 12, s * 6], h: [s * 10, 16, 0], rh: [-0.05, -0.16 * ar, 0.06], lh: [-0.08, -0.12 * ar, -0.05], f: 'hurt' }))]), 13);
  hurt('G1', st, own.G1 ?? ((s) => [KP(2, 'out3', add(st, { p: [-0.08, -0.03, 0], b: [0, 8, 0], c: [s * 6, 20 * L_, 0], h: [0, 8, 0], rh: [0.06, -0.10 * ar, -0.02], lh: [0.06, -0.10 * ar, 0.02], f: 'pain' })), KP(8, 'io', add(st, { p: [-0.05, -0.06, 0], b: [0, 6, 0], c: [s * 4, 13, 0], h: [0, 4, 0], rh: [0.02, -0.12 * ar, -0.03], lh: [0, -0.12 * ar, 0.03], f: 'hurt' }))]));
  hurt('G2', st, own.G2 ?? ((s) => [KP(3, 'out3', add(st, { hl: 0.4, p: [-0.16, -0.07, 0], b: [s * 4, 18, 0], c: [s * 8, 40 * L_, 0], h: [0, 16, 0], rh: [0.10, -0.20 * ar, -0.10], lh: [0.12, -0.20 * ar, 0.10], f: 'pain' })), KP(12, 'io', add(st, { hl: 0.5, p: [-0.12, -0.15, 0], b: [0, 16, 0], c: [s * 6, 34, 0], h: [0, 10, 0], rh: [-0.06, -0.28 * ar, -0.12], lh: [-0.02, -0.26 * ar, 0.12], f: 'hurt' }))]), 14);
  hurt('L1', st, own.L1 ?? ((s) => [KP(2, 'out3', add(st, { p: [-0.02, -0.09, s * 0.03], b: [0, 8, s * 9], c: [0, 12, -s * 8], h: [0, 10, 0], rh: [0, -0.06, 0.05], lh: [0, -0.05, -0.05], f: 'pain' })), KP(8, 'io', add(st, { p: [-0.02, -0.06, 0], b: [0, 6, s * 4], c: [0, 8, -s * 3], f: 'hurt' }))]));
  hurt('ST', st, own.ST ?? ((s) => [KP(3, 'out3', add(st, { hl: 0.2, p: [-0.14, 0.0, 0], b: [0, -14, 0], c: [s * 12, -20, s * 6], h: [0, -14, 0], rh: [-0.10, 0.12, 0.20], lh: [-0.12, 0.14, -0.20], f: 'wide' })), KP(14, 'io', add(st, { hl: 0.4, p: [-0.12, -0.06, 0], b: [0, -6, s * 4], c: [-s * 10, -8, -s * 6], h: [0, 4, 0], rh: [-0.08, 0.0, 0.16], lh: [-0.08, 0.04, -0.14], f: 'hurt' })), KP(24, 'io', add(st, { hl: 0.6, p: [-0.06, -0.07, 0], c: [s * 6, 6, s * 3], rh: [-0.02, -0.08, 0.05], lh: [-0.03, -0.06, -0.05], f: 'hurt' }))]), 14);
  hurt('H1c', cr, (s) => [KP(2, 'out3', add(cr, { hl: 0.4, c: [s * 12, -10, s * 4], h: [s * 18, -10, s * 8], f: 'pain' })), KP(8, 'io', add(cr, { hl: 0.6, c: [s * 6, 2, 0], f: 'hurt' }))]);
  A.CRa = A.CRb = trk(own.CR ?? [KP(4, 'out3', add(st, { hl: 0.1, p: [-0.05, -0.06, 0], b: [0, 10, 0], c: [8, 36, 0], h: [0, 24, 0], rh: [-0.02, -0.26, -0.08], lh: [0, -0.24, 0.08], f: 'pain' })), KP(20, 'io', add(st, { hl: 0, p: [-0.02, -0.34, 0], b: [0, 12, 6], c: [10, 40, 0], h: [0, 26, 0], rh: [0.02, -0.34, 0], lh: [0.04, -0.34, 0.04], rf: [0, 0, 0, 0, 40], f: 'hurt' })), KP(36, 'io', add(st, { hl: 0, p: [0.05, -0.44, 0], b: [0, 26, 8], c: [6, 44, 0], h: [0, 24, 0], rh: [0.10, -0.38, 0], lh: [0.12, -0.36, 0.0], rf: [-0.06, 0, 0, 0, 62], lf: [-0.10, 0, 0, 0, 30], f: 'shut' })), K(58, 'in2', { p: [0.10, -(F.hipOff ?? 0.62), 0], b: [0, 88, 0], c: [0, 4, 0], h: [20, -4, 0], hl: 0, air: 1, rh: [0.30, 0.10, 0.24], lh: [0.24, 0.16, -0.26], rf: [-0.1, 0.12, 0, 0.12, 40], lf: [-0.04, -0.12, 0, 0.14, 40] })], st, st);
  // in the air: poses picked by how they fly
  const lie = d.lie ?? {}; const base = pose(st, { hl: 0, air: 1, turn: 0, two: [0], two2: [0], b: [0, -90, 0], c: [0, -4, 0], h: [12, -6, 4], p: [0, -(F.hipOff ?? 0.66), 0], rh: [-0.06, 0.20, 0.42], re: [-0.2, -1, 0.5], lh: [-0.02, 0.12, -0.42], le: [-0.2, -1, -0.5], rw: [0.02, -0.55, 0.85], lw: [0.02, -0.5, -0.86], rf: [0.02, 0.15, 0, 0.03, 20], lf: [0.10, -0.12, 0, 0.12, 10], g: [0.55, 0.45], f: 'shut', ...lie });
  A.lieP = base; const up = -(F.hipOff ?? 0.66) + 0.34;
  A.airUp = add(base, { p: [0, up + (F.hipOff ?? 0.66) - 0, 0], b: [10, 34, 0], c: [0, -22, 0], h: [0, -20, 0], rh: [0.10, 0.10, 0], lh: [0.12, 0.12, 0], rf: [-0.18, 0, 0, 0.16, 20], lf: [0.05, 0, 0, 0.20, 10], f: 'pain' });
  A.airTop = add(base, { p: [0, up + (F.hipOff ?? 0.66), 0], b: [6, 6, 0], c: [0, -18, 0], h: [0, -16, 0], rh: [-0.02, 0.10, 0.02], lh: [0, 0.14, 0], rf: [-0.08, 0.02, 0, 0.18, 26], lf: [0.12, 0, 0, 0.26, 10], f: 'pain' });
  A.airDn = add(base, { p: [0, up + (F.hipOff ?? 0.66) - 0.05, 0], b: [0, -14, 4], c: [0, -6, 0], h: [0, 4, 0], rh: [0.04, 0.16, 0], lh: [0.06, 0.20, 0], rf: [0.02, 0.02, 0, 0.24, 20], lf: [0.12, 0, 0, 0.34, 10] });
  A.airHit = add(A.airTop, { b: [0, 26, 0], c: [0, 34, 0], h: [0, 20, 0], rh: [0.22, -0.02, -0.06], lh: [0.24, 0, 0.06], rf: [0.16, 0, 0, 0.12, 0], lf: [0.18, 0, 0, 0.12, 0] });
  A.airKB = add(A.airTop, { b: [0, 40, 0], c: [0, 24, 0], h: [0, 14, 0], rh: [0.36, 0.02, -0.12], lh: [0.38, 0.02, 0.14], rf: [0.26, 0, 0, 0.0, 20], lf: [0.20, 0, 0, 0.0, 20], f: 'pain' });
  A.airSP = add(A.airTop, { b: [0, 22, 0], c: [20, 4, 14], h: [10, 0, 0], rh: [0.04, -0.06, 0.02], lh: [0.02, -0.08, 0] });
  const low = pose(base, { h: [-54, -4, 6] }); // at rest the head has rolled to our side: a face, not a chin
  const fr = pose(base, { b: [0, 88, 0], c: [0, -6, 0], h: [-65, -8, 0], p: [0, -(F.hipOff ?? 0.66) + 0.02, 0], rh: [0.14, 0.10, 0.44], rw: [0.02, -0.55, 0.85], lh: [0.10, 0.30, -0.30], rf: [-0.02, 0.13, 0, 0.02, 55], lf: [0.02, -0.12, 0, 0.05, 55], ...(d.lieF ?? {}) }); A.lieF = fr;
  A.down = trk([KP(0, 'io', add(base, { p: [0, 0.03, 0], c: [0, 8, 0], h: [0, -14, 0], lf: [0.05, 0, 0, 0.16, 0], f: 'pain' })), KP(4, 'out2', add(base, { p: [0, 0.035, 0], c: [0, -14, 0], rh: [0.02, 0.05, 0.02], lh: [0.02, 0.05, -0.02], rf: [0, 0, 0, 0.16, 0], lf: [0, 0, 0, 0.12, 0], f: 'pain' })), KP(11, 'in2', pose(low, { h: [-30, -6, 5] })), KP(17, 'out2', low), KP(60, 'io', add(low, { h: [-3, 2, 0] }))], low, base);
  A.downF = trk([KP(0, 'io', add(fr, { p: [0, 0.04, 0], h: [40, 0, 0] })), KP(9, 'out2', fr), KP(60, 'io', add(fr, { h: [2, 0, 0] }))], fr, fr);
  // back to the feet
  const sit = d.sit ?? pose(st, { hl: 0.6, air: 0, p: [-0.10, -0.50, 0], b: [-10, -20, 0], c: [-6, 24, 0], h: [0, 4, 0], rh: [-0.20, -0.42, 0.26], re: [-1, -0.2, 0.4], lh: [0.18, -0.25, -0.18], rf: [0.24, 0.16, -20, 0, 0], lf: [0.40, -0.14, 5, 0, 0], f: 'strain' }); const kneel = d.kneel ?? pose(st, { p: [0.0, -0.36, 0], b: [-20, 22, 0], c: [-6, 22, 0], h: [0, -8, 0], rh: [0.10, -0.36, 0.14], lh: [0.24, -0.20, -0.06], rf: [-0.26, 0.14, -20, 0, 56], lf: [0.18, -0.11, 5, 0, 0], f: 'fierce' });
  const from = (b) => (b ? fr : low), ball = (b) => pose(from(b), { h: [0, 10, 0] }); // rolling, the chin is in
  for (const f of [0, 1]) {
    A['get0' + f] = trk(d.rise && !f ? d.rise(base, sit, kneel) : f ? [KP(7, 'io', add(fr, { p: [-0.04, 0.10, 0], b: [0, -14, 0], c: [0, -14, 0], h: [30, 0, 0], rh: [0.02, -0.12, 0], lh: [0.06, -0.14, 0] })), KP(20, 'io', kneel), KP(34, 'io', st)] : [KP(9, 'io', sit), KP(20, 'io', kneel), KP(34, 'io', st)], st, from(f));
    for (const [k, s] of [['get1', -1], ['get2', 1]]) A[k + f] = trk([KP(5, 'io', add(ball(f), { p: [0, 0.06, 0], b: [0, 0, s * 60], rf: [0.10, 0, 0, 0.16, 0], lf: [0.10, 0, 0, 0.16, 0], c: [0, 24, 0], rh: [0.1, -0.06, -0.16], lh: [0.1, -0.06, 0.16] })), KP(12, 'lin', add(ball(f), { p: [0, 0.10, 0], b: [0, 6, s * 210], rf: [0.20, 0, 0, 0.26, 0], lf: [0.20, 0, 0, 0.26, 0], c: [0, 40, 0], rh: [0.16, -0.06, -0.18], lh: [0.16, -0.06, 0.18] })), KP(18, 'lin', add(ball(f), { p: [0, 0.10, 0], b: [0, 14, s * 345], c: [0, 30, 0], rf: [0.20, 0, 0, 0.26, 0], lf: [0.2, 0, 0, 0.26, 0] })), KP(24, 'io', add(kneel, { b: [0, 0, s * 360] })), KP(36, 'io', add(st, { b: [0, 0, s * 360] }))], st, from(f));
    // quick: from the back a roll over the shoulders, from the belly a push off both hands and a hop back onto the feet
    A['get5' + f] = trk(d.tech ?? (f ? [KP(5, 'out2', add(fr, { p: [-0.06, 0.17, 0], b: [0, -26, 0], c: [0, -20, 0], h: [40, -18, 0], rh: [0.10, -0.12, -0.10], lh: [0.10, -0.14, 0.10], rf: [0.10, 0, 0, 0.10, 0], lf: [0.16, 0, 0, 0.12, 0], f: 'strain' })), KP(12, 'io', add(kneel, { p: [-0.08, 0.10, 0], b: [10, 30, 0], c: [0, 8, 0], rf: [0.04, 0, 0, 0.13, 0], lf: [0, 0, 0, 0.11, 0] })), KP(20, 'out2', kneel), KP(32, 'io', st)] : [KP(4, 'io', pose(from(f), { p: [-0.1, -0.40, 0], b: [0, -112, 0], c: [0, 40, 0], h: [0, 26, 0], rf: [0.24, 0.12, 0, 0.32, 0], lf: [0.24, -0.12, 0, 0.32, 0], rh: [0.2, 0.2, 0.2], lh: [0.2, 0.2, -0.2] })), KP(8, 'lin', pose(from(f), { p: [-0.1, 0.0, 0], b: [0, -172, 0], c: [0, 44, 0], h: [0, 32, 0], rf: [0.24, 0.12, 0, 0.38, 0], lf: [0.24, -0.12, 0, 0.38, 0], rh: [0.2, 0.1, 0.2], lh: [0.2, 0.1, -0.2] })), KP(11, 'lin', pose(from(f), { p: [-0.1, 0.10, 0], b: [0, -226, 0], c: [0, 46, 0], h: [0, 34, 0], rf: [0.22, 0.12, 0, 0.40, 0], lf: [0.22, -0.12, 0, 0.40, 0], rh: [0.2, -0.1, 0.16], lh: [0.2, -0.1, -0.16] })), KP(15, 'lin', pose(from(f), { p: [-0.1, -0.20, 0], b: [0, -294, 0], c: [0, 44, 0], h: [0, 26, 0], rf: [0.20, 0.12, 0, 0.44, 0], lf: [0.20, -0.12, 0, 0.44, 0], rh: [0.2, -0.1, 0.14], lh: [0.2, -0.1, -0.14] })), KP(22, 'out2', add(kneel, { b: [0, -360, 0] })), KP(32, 'io', add(st, { b: [0, -360, 0] }))]), st, from(f));
  }
  A.splat = trk(d.splat ?? [K(2, 'out3', { hl: 0, p: [-0.02, -0.02, 0], b: [0, -8, 0], c: [0, -18, 0], h: [0, -24, 0], rh: [-0.18, 0.10, 0.44], lh: [-0.18, 0.06, -0.44], rf: [-0.02, 0.18, -30, 0, 0], lf: [0.12, -0.16, 10, 0, 0], g: [0.4, 0.4], f: 'pain' }), K(14, 'io', { p: [0.02, -0.16, 0], b: [0, 2, 0], c: [0, 10, 0], h: [0, 26, 0], rh: [-0.05, -0.30, 0.34], lh: [-0.05, -0.32, -0.32], f: 'shut' }), K(46, 'io', { p: [0.06, -0.34, 0], b: [0, 14, 0], c: [0, 20, 0], h: [0, 22, 0], rh: [0.05, -0.40, 0.24], lh: [0.05, -0.42, -0.22] })], st, st);
  A.breakA = trk(d.breakA ?? [KP(4, 'out3', add(st, { p: [-0.10, -0.03, 0], b: [0, -10, 0], c: [-10, -14, 0], rh: [-0.08, 0.14, 0.18], lh: [-0.08, 0.14, -0.18], f: 'strain' })), KP(14, 'io', add(st, { p: [-0.05, -0.06, 0], c: [0, 4, 0] })), KP(28, 'io', st)], st, st);
  A.net = trk([KP(5, 'out3', add(st, { p: [0, -0.10, 0], c: [10, 18, 0], h: [0, 8, 0], rh: [-0.14, -0.10, -0.06], lh: [-0.16, -0.10, 0.08], f: 'strain' })), KP(12, 'io', add(st, { p: [0, -0.08, 0.02], c: [-14, 14, 4], rh: [-0.10, -0.02, -0.04], lh: [-0.10, -0.06, 0.06], f: 'strain' })), KP(19, 'io', add(st, { p: [0, -0.11, -0.02], c: [12, 18, -4], rh: [-0.16, -0.08, -0.08], lh: [-0.12, 0.0, 0.08], f: 'strain' }))], st, st); A.net.loop = true;
  A.caught = trk([KP(3, 'out3', add(st, { p: [0.02, -0.12, 0], b: [0, 14, 0], c: [0, 26, 0], h: [0, 18, 0], rh: [0.04, -0.26, -0.04], lh: [0.0, -0.22, 0.0], f: 'pain' })), KP(16, 'io', add(st, { p: [-0.02, -0.08, 0], b: [0, 8, 6], c: [10, 14, 0], rh: [0.02, -0.18, 0], lh: [-0.04, 0.02, -0.12], f: 'hurt' })), KP(32, 'io', add(st, { p: [0.0, -0.12, 0], b: [0, 14, -4], c: [-8, 22, 0], rh: [0.04, -0.26, -0.04], lh: [0, -0.22, 0], f: 'strain' })), KP(48, 'io', st)], st, st);
  A.fury = null;
  A.intro = trk(d.intro ?? [K(0, 'io', {}), K(60, 'io', {})], st, d.introFrom ? pose(st, d.introFrom) : st); A.win = trk(d.win ?? [K(60, 'io', {})], st, st); A.lose = trk(d.lose ?? [KP(30, 'io', kneel), KP(200, 'io', add(kneel, { c: [0, 6, 0], h: [0, 14, 0] }))], st, st);
  return A;
}

// ---- lists written by the baker (tools/bake.mjs): where each blow really is, how the root travels
export function withBake(F, g) {
  for (const m of F.moves) { const b = g.m[m.id]; if (!b) throw new Error(`not baked: ${F.id} ${m.id}`); m.root = b.root; if (b.ry) m.ry = b.ry; m.lean = b.lean; m.hits.forEach((h, i) => { h.caps = b.caps[i]; h.far = b.far[i] / 1000; }); if (b.thr) { m.thr.vic = b.thr; m.thr.len = m.thr.len; } if (b.path) { m.cine.path = b.path; m.cine.room = b.room; } }
  return F;
}

// fine balance, found by thousands of bot fights (tools/balance.mjs): d = how hard this fighter hits, hp = how much they can take
export function applyTune(F, t) {
  F.hp0 ??= F.hp; F.hp = F.hp0 + (t?.hp ?? 0); const k = t?.d ?? 1; const r = (x) => Math.round(x * k * 2) / 2;
  for (const m of F.moves) { for (const h of m.hits) { h.d0 ??= h.d; h.d = r(h.d0); } for (const c of [m.thr, m.cine]) if (c) for (const h of c.hits) { h[3] ??= h[1]; h[1] = r(h[3]); } } return F;
}
