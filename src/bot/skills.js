// When each fighter likes to use their own trick.
import { ACT as A } from '../sim/sim.js';
const ab = Math.abs; const has = (S, k, me) => S.e.some((e) => e.k === k && e.o === me && e.on === 1);
export const SKILL = {
  kalpe: { answer: 1, use: (b, S, f, o, d) => d < 1.9 && b.chance(0.25 + 0.4 * (b.mem.act / (b.mem.act + 5))) },
  shade: { use: (b, S, f, o, d) => d > 1.1 && b.chance(0.4) },
  mae: { answer: 1, use: (b, S, f, o, d) => d > 0.9 && d < 2.0 && b.chance(0.10 + 0.4 * (b.mem.lowSeen ?? 0)) },
  bourbon: { use: (b, S, f, o, d) => d < 1.7 && !has(S, 4, f === S.p[0] ? 0 : 1) && ab(o.x) < 4.6 && b.chance(0.5) },
  emman: { use: (b, S, f, o, d) => (d > 2.5 || (o.act === A.DOWN && d > 1.2)) && S.e.filter((e) => e.k === 2 && e.on === 1).length < 3 && b.chance(0.5) },
  ken: { use: (b, S, f, o, d) => d > 1.2 && d < 3.4 && b.chance(0.4) },
  harry: { use: (b, S, f, o, d) => d > 1.6 && d < 3.6 && o.act !== A.CROUCH && b.chance(0.4) },
  william: { use: (b, S, f, o, d) => d > 1.0 && d < 3.6 && b.chance(0.4) },
  calli: { use: (b, S, f, o, d) => d > 0.9 && d < 3.0 && b.chance(0.4) },
  sniper: { use: (b, S, f, o, d) => d > 2.2 && (o.act === A.ATK || b.chance(0.06)) },
  henry: { use: (b, S, f, o, d) => d > 1.4 && b.chance(0.35) },
};
