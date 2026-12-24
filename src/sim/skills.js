// The one trick that belongs to each fighter, and the things they leave on the floor.
import { ACT as A, HK, NENT } from './sim.js';
const { abs, min, max } = Math;
export const ENT = { LOG: 1, TRAP: 2, NET: 3, WALL: 4, DOG: 5, INK: 6, HOOK: 7, WAVE: 8 };

export function spawn(sim, k, o, x, z, v = 0, y = 0) {
  const s = sim.S; let e = s.e.find((q) => !q.k);
  if (k === ENT.TRAP) { const mine = s.e.filter((q) => q.k === k && q.o === o && q.on < 2); if (mine.length >= 3) { e = mine.reduce((a, b) => (a.t > b.t ? a : b)); } }
  if (!e) e = s.e[NENT - 1]; e.k = k; e.o = o; e.x = x; e.z = z; e.y = y; e.vx = v; e.vy = e.vz = 0; e.t = 0; e.a = e.b = 0; e.on = 1;
  sim.emit('spawn', { ent: k, who: o, x, z }); return e;
}

export function skillStart(sim, f, o, c) { f.cd = c.cdMax; f.e0 = 0; f.e1 = 0; f.e2 = 0; sim.emit('skill', { who: sim.ix(f), sk: c.moves[f.mv].sk }); }

export function skillStep(sim, f, o, c, m, t) {
  const me = sim.ix(f); const half = sim.half;
  switch (m.sk) {
    case 'vanish':
      if (t === 9) { f.hid = 36; sim.emit('vanish', { who: me, x: f.x, z: f.z }); f.e2 = sim.back(f) ? 1 : 0; }
      if (f.hid > 0) { f.hid--; f.inv = max(f.inv, 1); if (t === 20 && sim.back(f)) f.e2 = 1;
        if (f.hid === 0) { // out of the dark: behind, or in front when back is held
          const d = f.e2 ? -f.side * 0.98 : f.side * 0.98; let x = o.x + d; if (abs(x) > half - 0.05) x = o.x - d; f.x = x; f.z = o.z * 0.5; f.side = o.x < f.x ? -1 : 1; f.fx = f.side; f.fz = 0; sim.emit('appear', { who: me, x: f.x, z: f.z }); } }
      break;
    case 'wall': if (t === 24) { const d = o.x < f.x ? -1 : 1; let x = o.x + d * 1.15; const lim = half - 0.1; x = max(-lim, min(lim, x)); for (const e of sim.S.e) if (e.k === ENT.WALL && e.o === me) { e.k = 0; } if (abs(x - o.x) > 0.42) spawn(sim, ENT.WALL, me, x, o.z); } break;
    case 'trap': if (t === 20) spawn(sim, ENT.TRAP, me, max(-half + 0.3, min(half - 0.3, f.x + f.side * 0.72)), f.z); break;
    case 'net': if (t === 18) spawn(sim, ENT.NET, me, f.x + f.side * 0.5, f.z, f.side * 0.115, 1.0); break;
    case 'hook': if (t === 15) { const e = spawn(sim, ENT.HOOK, me, f.x + f.side * 0.7, f.z, f.side * 0.19, 1.0); f.e2 = 1; e.b = 0; } break;
    case 'dog': if (t === 13) spawn(sim, ENT.DOG, me, f.x + f.side * 0.35, f.z + 0.1, f.side * 0.078, 0); break;
    case 'ink':
      if (t === 9) spawn(sim, ENT.INK, me, max(-half + 0.8, min(half - 0.8, f.x + f.side * 1.25)), f.z);
      if (t >= 12 && t <= 38) { f.hid = 1; f.inv = max(f.inv, 1); f.x += f.side * 0.098; } if (t === 39) { f.hid = 0; f.face0 = 0; const sd = o.x < f.x ? -1 : 1; if (abs(o.x - f.x) < 0.8) { f.x = o.x - sd * 0.8; } f.side = sd; f.fx = sd; f.fz = 0; if (abs(f.x) > half) { f.x = f.x > 0 ? half : -half; } sim.emit('appear', { who: me, x: f.x, z: f.z, ink: 1 }); }
      break;
    case 'shot': // one step that covers the whole floor, along the line he aimed; it stops where the blade will reach
      if (t === 14) { f.e2 = 0; sim.emit('shot', { who: me, x: f.x, z: f.z, fx: f.fx, fz: f.fz }); }
      if (t >= 15 && t <= 18) { const d = (o.x - f.x) * f.fx + (o.z - f.z) * f.fz; const go = min(1.35, max(0, d - 1.5)); f.x += f.fx * go; f.z += f.fz * go; if (abs(f.x) > half) f.x = f.x > 0 ? half : -half; } break;
    case 'wave': if (t === 27) spawn(sim, ENT.WAVE, me, f.x + f.side * 0.5, f.z, f.side * 0.088, 0); break;
  }
}

// a blow meets the waiting ninja: it was never him
export function counterHit(sim, o, f, om, h, p) {
  if (o.t < om.ctr[0] || o.t > om.ctr[1]) return false; const me = sim.ix(o); const lx = o.x, lz = o.z;
  spawn(sim, ENT.LOG, me, lx, lz); let x = f.x - f.side * 0.98; const H = sim.half; const side = f.side;
  if (abs(x) > H) { x = f.x > 0 ? H : -H; f.x = x + side * 0.9; }
  o.x = x; o.z = f.z; o.side = side; o.fx = side; o.fz = 0; o.pvx = o.pvz = 0; o.act = A.ATK; o.mv = sim.ch(o).cmd.S2; o.t = 0; o.hit = 0; o.conn = 0; o.nxt = -1; o.inv = 12; o.cr = 0;
  sim.set(f, A.HURT, 34); f.hk = HK.ST; f.hpow = 1; f.hdir = 0; f.cmb = 0; sim.S.freeze = 6; sim.emit('decoy', { who: me, x: lx, z: lz, bx: x }); return true;
}

const hitOK = (o) => o.inv <= 0 && !(o.hid > 0) && o.act !== A.THROWN && o.act !== A.VICTIM && o.act !== A.CINE && o.act !== A.THROW && o.act !== A.DOWN && !(o.act === A.GETUP && o.t < 12) && o.hp > 0;
function strike(sim, e, o, f, d, k, st, dir, push) { // a thing hits: plain damage and a held body
  const n = o.cmb; o.cmb++; sim.hurt(o, f, max(1, Math.floor(d * (n > 1 ? 0.6 : 1) + 0.5)), 0); o.net = 0; if (o.hp <= 0) { sim.kill(o, f, { k: HK.KB, pow: 3 }, dir, 0); return true; }
  if (k >= 0) { sim.set(o, A.HURT, st); o.hk = k; o.low = 0; o.hdir = 0; o.hpow = 2; o.pvx = dir * push; } return false;
}

export function entStep(sim) {
  const s = sim.S; const half = sim.half;
  for (const e of s.e) {
    if (!e.k) continue; e.t++; const f = s.p[e.o], o = s.p[1 - e.o]; const me = e.o;
    switch (e.k) {
      case ENT.LOG: if (e.t > 80) e.k = 0; break;
      case ENT.TRAP:
        if (e.on === 1) { for (const q of s.p) { const mine = q === f; if (e.t < (mine ? 50 : 14)) continue; if (!hitOK(q) || q.y > 0.05 || q.act === A.CAUGHT || q.act === A.STEPU || q.act === A.STEPD) continue;
          if (abs(q.x - e.x) < 0.2 && abs(q.z - e.z) < 0.34) { e.on = 2; e.t = 0; e.a = q === f ? 1 : 2; const n = q.cmb; q.cmb++; sim.hurt(q, q === f ? o : f, n > 1 ? 6 : 10, 0); q.net = 0; sim.emit('trap', { who: me, d: sim.ix(q), x: e.x, z: e.z }); if (q.hp <= 0) sim.kill(q, q === f ? o : f, { k: HK.L2, pow: 2 }); else { sim.set(q, A.CAUGHT, 46); q.x += (e.x - q.x) * 0.5; q.pvx = 0; q.hk = HK.L1; } break; } } if (e.t > 1500) { e.on = 2; e.t = 0; } } else if (e.t > 60) e.k = 0; break;
      case ENT.NET:
        if (e.on === 1) { e.x += e.vx; e.y -= 0.004; if (e.t > 40 || abs(e.x) > half + 0.6) { e.on = 2; e.t = 0; break; }
          if (abs(e.x - o.x) < 0.42 && abs(e.z - o.z) < 0.62 && hitOK(o)) { e.on = 3; e.t = 0; const g = sim.guard(o, 1); if (g) { sim.set(o, g === 2 ? A.CBLOCK : A.BLOCK, 18); o.pvx = f.side * 0.03; sim.emit('block', { who: me, d: 1 - me, x: o.x, y: 1.1, z: o.z, pow: 1, lv: 1, m: -1 }); } else if (o.act === A.AIR) { o.vy = 0.06; o.vx *= 0.2; o.jug++; } else { o.net = 170; sim.set(o, A.HURT, 24); o.hk = HK.G1; o.low = 0; o.hpow = 1; sim.hurt(o, f, 4, 0); sim.emit('net', { who: me, d: 1 - me, x: o.x, z: o.z }); } } } else if (e.t > 40) e.k = 0; break;
      case ENT.WALL: if (e.on === 1) { if (e.t > 540) { e.on = 2; e.t = 0; } } else if (e.t > 70) e.k = 0; break;
      case ENT.DOG: {
        if (e.on === 1) { const dir = e.vx > 0 ? 1 : -1; e.x += e.vx; e.z += (o.z - e.z) * 0.10; if (e.t > 70 || abs(e.x) > half + 0.4) { e.on = 3; e.t = 0; break; }
          if (abs(e.x - o.x) < 0.42 && abs(e.z - o.z) < 0.4 && hitOK(o) && o.y < 1.1) { const g = o.act === A.AIR ? 0 : sim.guard(o, 1); e.t = 0; if (g) { e.on = 3; sim.set(o, g === 2 ? A.CBLOCK : A.BLOCK, 14); sim.emit('block', { who: me, d: 1 - me, x: o.x, y: 0.5, z: o.z, pow: 1, lv: 1, m: -1 }); } else { e.on = 2; const air = o.act === A.AIR; sim.emit('bite', { who: me, d: 1 - me, x: o.x, y: air ? o.y + 0.4 : 0.5, z: o.z }); if (!strike(sim, e, o, f, 9, air ? -1 : HK.L1, 40, dir, 0)) { if (air) { sim.set(o, A.AIR); o.hk = HK.LA; o.vy = 0.10; o.vx = 0; o.y = max(o.y, 0.1); } else { sim.set(o, A.CAUGHT, 48); o.hk = HK.L1; } } } } } else if (e.on === 2) { e.x = o.x - (e.vx > 0 ? 1 : -1) * 0.34; if (e.t > 44 || (o.act !== A.CAUGHT && e.t > 6)) { e.on = 3; e.t = 0; } } else { e.x += (f.x < e.x ? -1 : 1) * 0.07; if (abs(e.x - f.x) < 0.25 || e.t > 90) e.k = 0; } break; }
      case ENT.INK: if (e.t > 480) e.k = 0; else if (e.t > 12 && abs(o.x - e.x) < 1.05 && o.y < 0.05 && abs(o.z - e.z) < 1.1) { o.slow = 3; o.ink = 24; } break;
      case ENT.HOOK:
        if (e.on === 1) { e.x += e.vx; if (e.t > 21 || abs(e.x) > half + 0.3 || f.act !== A.ATK) { e.on = 2; e.t = 0; break; }
          const air = o.act === A.AIR; if (abs(e.x - o.x) < 0.34 && abs(e.z - o.z) < (air ? 0.7 : 0.42) && hitOK(o) && !(o.jug >= 8)) { const g = air ? 0 : sim.guard(o, 1); if (!air && sim.crouching(o) && !g) { break; } if (g) { e.on = 2; e.t = 0; sim.set(o, A.BLOCK, 22); sim.emit('block', { who: me, d: 1 - me, x: o.x, y: 1, z: o.z, pow: 2, lv: 1, m: -1 }); } else { e.on = 3; e.t = 0; e.a = air ? 1 : 0; sim.emit('hook', { who: me, d: 1 - me, x: o.x, y: o.y + 0.9, z: o.z }); if (!strike(sim, e, o, f, 10, air ? -1 : HK.ST, 40, 0, 0)) { if (air) { sim.set(o, A.AIR); o.hk = HK.LA; o.vy = 0.125; o.jug++; } } else e.on = 2; } } } else if (e.on === 3) { const want = f.x + f.side * 0.92; const dx = want - o.x; if (e.t < 20 && (o.act === A.AIR || o.act === A.HURT)) { o.x += dx * 0.14; o.z += (f.z - o.z) * 0.14; o.vx = 0; e.x = o.x; e.y = o.y + 0.9; } else { e.on = 2; e.t = 0; } } else { e.x += (f.x - e.x) * 0.25; if (e.t > 14) e.k = 0; } break;
      case ENT.WAVE: {
        const dir = e.vx > 0 ? 1 : -1; if (e.on === 1) { e.x += e.vx; const edge = abs(e.x) > half - 0.35 && e.x * dir > 0; const near = e.a ? 0 : abs(e.x - o.x) < 0.5 && abs(e.z - o.z) < 1.0 && hitOK(o);
          if (near) { const g = o.act === A.AIR ? 0 : sim.guard(o, 1); if (g) { e.a = 2; sim.set(o, g === 2 ? A.CBLOCK : A.BLOCK, 26); o.pvx = dir * 0.16; sim.emit('block', { who: me, d: 1 - me, x: o.x, y: 1, z: o.z, pow: 3, lv: 1, m: -1 }); } else { e.a = 1; sim.emit('wave', { who: me, d: 1 - me, x: o.x, z: o.z }); if (!strike(sim, e, o, f, 16, -1, 0, dir, 0)) { sim.set(o, A.CAUGHT, 200); o.hk = HK.KB; } else e.a = 2; } }
          if (e.a === 1) { if (o.act === A.CAUGHT) { { const w = e.x + dir * 0.1 - o.x; o.x += w > 0.17 ? 0.17 : w < -0.17 ? -0.17 : w; } o.t = min(o.t, 150); o.y = min(0.5, o.y + 0.04); if (edge) { sim.set(o, A.AIR); o.vx = dir * 0.1; o.vy = 0.04; o.hpow = 2; o.hk = HK.KB; o.jug = max(o.jug, 3); } } else e.a = 2; }
          if (!edge && e.t > 95 && e.a === 1 && o.act === A.CAUGHT) { sim.set(o, A.AIR); o.vx = dir * 0.05; o.vy = 0.03; o.vz = 0; o.hpow = 2; o.hk = HK.KB; o.jug = max(o.jug, 3); } // it breaks before the edge: down he comes
          if (edge || e.t > 95) { e.on = 2; e.t = 0; } } else if (e.t > 50) e.k = 0; break; }
    }
  }
}
