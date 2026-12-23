// node tools/combos.mjs [fighter]: finds, by trying, the best strings that really hold, from each way of starting one.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import path from 'node:path'; import { register } from 'node:module';
import { load } from './load.mjs';
const { ALL } = await load(); const { Sim, copyState, newState, ACT: A, SCALE } = await import('../src/sim/sim.js'); const { Pilot } = await import('../src/bot/pilot.js');
const root = path.resolve(import.meta.dirname, '..'); const only = process.argv.slice(2).filter((a) => !a.startsWith('-')); const file = root + '/src/gen/combos.json'; const out = existsSync(file) ? JSON.parse(readFileSync(file)) : {}; const dummy = ALL.kalpe;
const wild = (F) => F.names.filter((n) => !['T', 'TF', 'TB', 'KM', 'KL', 'S2', 'FIN'].includes(n) && !(n === 'S' && !F.comboS));
for (const id of only.length ? only : Object.keys(ALL)) {
  const F = ALL[id]; const res = []; const par = {}; for (const m of F.moves) if (m.next) for (const n of m.next) par[n.id] = m.id;
  const mk = (x = 0) => { const s = new Sim({ ch: [F, dummy], stage: { half: 6, depth: 1.5 }, intro: 0, readyLen: 1, rounds: 3 }); s.loud = false; for (let i = 0; i < 3; i++) s.step(0, 0); s.S.p[0].x = x - 0.55; s.S.p[1].x = x + 0.55; s.S.p[1].hp = 9999; s.S.time = 1e9; return s; };
  // plays one more command from a state; good when the other was touched before being free again
  const go = (sim, st, cmd) => { copyState(sim.S, st); const p = new Pilot(F); p.set([cmd]); const o = sim.S.p[1], f = sim.S.p[0]; const n0 = o.cmb, d0 = o.cdmg; let started = 0; for (let t = 0; t < 130; t++) { sim.step(p.step(sim.S, 0), 0); if (f.act === A.ATK && f.mv === F.ix[cmd]) started = 1; if (o.cmb > n0 && (f.conn || 1)) { const at = t; let e = 0; const m = F.moves[F.ix[cmd]]; while (f.act === A.ATK && f.mv === F.ix[cmd] && m.hits.length > 1 && f.t < m.hits.at(-1).i + 3 && e++ < 60) sim.step(0, 0); return { dmg: o.cdmg - d0, at }; } if (o.cmb < n0 || (o.act <= A.RISE) || o.act === A.GETUP) return null; if (p.fail) return null; if (started && f.act !== A.ATK) return null; } return null; };
  const search = (label, startState, sim, first) => {
    let beam = [{ st: startState, r: first, d: startState.p[1].cdmg }]; let best = null; const depth = 6;
    for (let k = 0; k < depth; k++) { const nx = []; for (const b of beam) { const last = b.r.at(-1); for (const c of wild(F)) { if (par[c] && par[c] !== last) continue; const g = go(sim, b.st, c); if (!g) continue; const st = copyState(newState(), sim.S); const q = { st, r: [...b.r, c], d: st.p[1].cdmg }; nx.push(q); if (!best || q.d > best.d) best = q; } } nx.sort((a, b) => b.d - a.d); const seen = new Set(); beam = []; for (const q of nx) { const s = `${q.st.p[1].act}|${Math.round(q.d)}|${q.r.at(-1)}`; if (seen.has(s)) continue; seen.add(s); beam.push(q); if (beam.length >= 14) break; } if (!beam.length) break; }
    if (best) res.push({ from: label, route: best.r, dmg: Math.round(best.d) });
  };
  const all = []; for (const c of wild(F)) if (!par[c] || true) all.push(c);
  for (const c of all) { // opened normally, then as a counter hit
    const chain = [c]; while (par[chain[0]]) chain.unshift(par[chain[0]]);
    for (const ctr of [0, 1]) { const sim = mk(); const o = sim.S.p[1], f = sim.S.p[0]; const p = new Pilot(F); p.set(chain); let ok = 0; if (ctr && chain.length > 1) continue; for (let t = 0; t < 160; t++) { if (ctr && !ok && o.act <= A.RISE) { o.act = A.ATK; o.mv = dummy.ix.H; o.t = 0; o.hit = 0xffff; } if (ctr && o.act === A.ATK && o.t > 8) o.t = 1; sim.step(p.step(sim.S, 0), 0); if (f.act === A.ATK && f.mv === F.ix[c] && f.conn === 1) { ok = 1; break; } } if (!ok) continue; if (chain.length > 1 && o.cmb < chain.length) continue; const s2 = mk(); search((ctr ? 'counter ' : '') + c, copyState(newState(), sim.S), s2, chain); }
  }
  // against the wall
  { const w = []; const keep = res.splice(0); for (const c of ['fH', 'bH', 'F3', 'rF', 'sH', 'H2']) { if (F.ix[c] === undefined) continue; const sim = mk(4.9); const chain = [c]; while (par[chain[0]]) chain.unshift(par[chain[0]]); const p = new Pilot(F); p.set(chain); const o = sim.S.p[1]; let ok = 0; for (let t = 0; t < 200; t++) { sim.step(p.step(sim.S, 0), 0); if (o.act === A.SPLAT) { ok = 1; break; } } if (ok) search('wall ' + c, copyState(newState(), sim.S), mk(4.9), chain); } w.push(...res); res.length = 0; res.push(...keep, ...w); }
  res.sort((a, b) => b.dmg - a.dmg); out[id] = res.filter((r) => r.route.length > 1).slice(0, 60); console.log(`== ${id}`); for (const r of res.slice(0, 14)) console.log(String(r.dmg).padStart(4), r.from.padEnd(12), r.route.join(' > ')); for (const k of ['dH', 'wH', 'LH']) { const q = res.find((r) => r.from === k); console.log(`   launcher ${k}: ${q ? q.dmg + ' ' + q.route.join(' > ') : 'nothing follows'}`); }
}
writeFileSync(file, JSON.stringify(out));
