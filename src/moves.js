// The move list as people read it: which way to push, which button to press, and in what order.
import { HK } from './sim/sim.js';
const DIR = { f: ['right'], b: ['left'], d: ['down'], r: ['right', 'right'], s: ['stepin'], w: ['down', '·'] };
const BT = { F: 'fast', H: 'heavy', L: 'low', G: 'grab', S: 'skill' };
const parents = (F) => (F.par_ ??= (() => { const p = {}; for (const m of F.moves) for (const n of m.next ?? []) p[n.id] ??= [m.id, n]; return p; })());
export const pathOf = (F, id) => { const P = parents(F); const out = [id]; let g = 0; while (P[out[0]] && g++ < 6) out.unshift(P[out[0]][0]); return out; };
// what one move asks of the hands, on its own or as the next part of a string
export function keysOf(F, id, next) {
  const P = parents(F); if (next && P[id]) { const n = P[id][1]; const b = ['fast', 'heavy', 'low', 'grab', 'skill'][n.b]; return n.d ? [n.d === 1 ? 'right' : n.d === 2 ? 'left' : 'down', b] : [b]; }
  if (id === 'FIN') return ['finisher']; if (id === 'T') return ['grab']; if (id === 'TF') return ['right', 'grab']; if (id === 'TB') return ['left', 'grab']; if (id === 'S' || id === 'S2') return ['skill']; if (id === 'KM') return ['heavy']; if (id === 'KL') return ['low'];
  const d = DIR[id[0]] && id.length > 1 ? id[0] : ''; const b = id[d ? 1 : 0]; return [...(DIR[d] ?? []), BT[b]];
}
export const cmdOf = (F, id) => pathOf(F, id).flatMap((m, i) => keysOf(F, m, i > 0));
export const NOTE = { KM: 'lying down', KL: 'lying down', S2: 'as it happens' };
export const LVN = ['High', 'Mid', 'Low'];
export const what = (m) => { const h = m.hits.at(-1); const t = []; if (m.thr) return 'Throw'; if (!h) return ''; if (m.hits.some((q) => q.k === HK.LA)) t.push('Launches'); else if (m.hits.some((q) => q.chk === HK.LA)) t.push('Launches on counter'); if (h.k === HK.KB) t.push('Knocks away'); if (h.k === HK.L2 || h.k === HK.SP || h.k === HK.DN) t.push('Knocks down'); if (h.k === HK.ST) t.push('Staggers'); if (h.k === HK.CR || h.chk === HK.CR) t.push(h.k === HK.CR ? 'Crumples' : 'Crumples on counter'); if (m.track) t.push('Catches sidesteps'); if (m.crH) t.push('Goes under highs'); if (m.crL) t.push('Goes over lows'); if (m.arm) t.push('Shrugs off a blow'); return t.join(' · '); };
export const ORDERS = [['Strings', (id) => /^(F|H|L)/.test(id) && !/^FIN/.test(id)], ['Forward · Back', (id) => /^[fb]/.test(id)], ['Crouch · Rise', (id) => /^[dw]/.test(id)], ['Dash · Step', (id) => /^[rs]/.test(id)], ['Throws', (id) => /^T/.test(id)], ['Skill · Finisher', (id) => /^(S|FIN)/.test(id)], ['Lying', (id) => /^K/.test(id)]];
export const fr = (v) => (v > 0 ? '+' + v : String(v));
