// Two players and the road between them: finds the other by room code, opens a direct road, and falls back to the shared channel when there is none.
import { Realtime } from './rt.js';
import { CONFIG } from './config.js';
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }, { urls: 'stun:stun.cloudflare.com:3478' }];
const AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; export const newCode = () => { const a = crypto.getRandomValues(new Uint32Array(5)); return [...a].map((v) => AZ[v % AZ.length]).join(''); };
export const clean = (s) => s.toUpperCase().replace(/[^A-Z]/g, '').replace(/I/g, 'J').replace(/O/g, 'Q').slice(0, 5);
const cfg = () => { const q = new URLSearchParams(location.search); const local = /^(127\.0\.0\.1|localhost)$/.test(location.hostname); return local && q.get('rt') ? { url: q.get('rt'), key: 'local' } : CONFIG; };
const b64 = (u8) => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s); }; const un64 = (s) => { const t = atob(s); const u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; };
const now = () => performance.now();

export class Link {
  // role 0 opened the room, 1 came in. on: { peer, gone, ctl(msg), pkt(u8), state(s), error(text) }
  constructor(role, code, v, on, pid) {
    this.role = role; this.code = code; this.v = v; this.on = on; this.pid = pid ?? newCode() + newCode(); this.other = null; this.gen = role ? 0 : Date.now() % 1e10; this.dc = null; this.cc = null; this.pc = null; this.mode = 'none'; this.last = 0; this.box = new Map(); this.sid = Date.now() % 1e10; this.seen = new Set(); this.wait = []; this.born = now(); this.dead = false; const q = new URLSearchParams(location.search); this.noDirect = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && q.has('relay');
    this.rt = new Realtime(cfg(), 'parcombat-' + code, { up: () => { this.state(); this.hello(); }, down: () => this.state(), bad: (r) => { if (!this.other) on.error?.(r === 'no line' ? 'No way through to the meeting place. Trying again.' : 'The meeting place said no: ' + r); }, msg: (e, p) => this.heard(e, p) }); this.tm = setInterval(() => this.tick(), 250); this.hid = () => this.whisper(); document.addEventListener('visibilitychange', this.hid); this.bye = () => this.close(true); addEventListener('pagehide', this.bye);
  }
  get live() { return this.other && now() - this.last < 3000; }
  get direct() { return this.dc?.readyState === 'open' && now() - (this.dlast ?? 0) < 2200; }
  hello() { if (this.role === 1 && !this.dead) this.rt.send('hi', { p: this.pid, v: this.v, to: this.other ?? '' }, false); }
  heard(e, p) {
    if (this.dead || !p || p.p === this.pid) return;
    if (e === 'hi') { if (this.role !== 0) return; if (p.v !== this.v) { this.rt.send('no', { p: this.pid, to: p.p, why: 'v' }); return; } if (this.other && this.other !== p.p && now() - this.last < 9000) { this.rt.send('no', { p: this.pid, to: p.p, why: 'full' }); return; } const fresh = this.other !== p.p; this.rt.send('hey', { p: this.pid, to: p.p, v: this.v }); this.met(p.p, fresh); return; }
    if (e === 'no' && p.to === this.pid) { this.on.error?.(p.why === 'v' ? 'One of you has an older version of the game. Reload the page on both sides.' : 'That room already has two players.', true); return; }
    if (e === 'hey' && this.role === 1 && p.to === this.pid) { this.met(p.p, this.other !== p.p); return; }
    if (p.p !== this.other) return; this.last = now();
    if (e === 'sdp') this.sdp(p); else if (e === 'ice') this.ice(p); else if (e === 'c') this.ctlIn(p.m); else if (e === 'r') this.on.pkt?.(un64(p.d), 1); else if (e === 'away') { this.last = 0; this.shut(); this.state(); } else if (e === 'bye') { this.last = 0; this.on.gone?.(true); }
  }
  met(pid, fresh) { this.other = pid; this.last = now(); if (fresh) { this.seen.clear(); this.box.clear(); this.mate = 0; if (this.role === 0) this.dial(); this.on.peer?.(); } else if (this.role === 0 && !this.direct && now() - (this.dialed ?? 0) > 6000) this.dial(); this.state(); }

  // ---- the direct road
  make(gen) {
    this.shut(); this.gen = gen; if (this.noDirect || typeof RTCPeerConnection === 'undefined') return null; const pc = this.pc = new RTCPeerConnection({ iceServers: /^(127\.|localhost)/.test(location.hostname) ? [] : ICE }); this.ib = []; this.rib = []; this.hasR = false;
    pc.onicecandidate = (e) => { if (!e.candidate || this.pc !== pc) return; this.ib.push(e.candidate.toJSON()); clearTimeout(this.it); this.it = setTimeout(() => { if (this.pc === pc && this.ib.length) this.rt.send('ice', { p: this.pid, g: gen, c: this.ib.splice(0) }); }, 180); };
    pc.onconnectionstatechange = () => { if (this.pc === pc) this.state(); }; return pc;
  }
  hook(ch) { ch.binaryType = 'arraybuffer'; if (ch.label === 'i') { this.dc = ch; ch.onopen = () => { this.dlast = this.last = now(); this.state(); this.flush(); }; ch.onclose = () => this.state(); ch.onmessage = (e) => { this.last = this.dlast = now(); const u = new Uint8Array(e.data); if (u[0] === 0) return; this.on.pkt?.(u, 0); }; } else { this.cc = ch; ch.onopen = () => this.flush(); ch.onmessage = (e) => { this.last = this.dlast = now(); try { this.ctlIn(JSON.parse(e.data)); } catch { /* not ours */ } }; } }
  async dial() { this.dialed = now(); this.dials = (this.dials ?? 0) + 1; const g = this.gen + 1; const pc = this.make(g); if (!pc) return; this.hook(pc.createDataChannel('i', { ordered: false, maxRetransmits: 0 })); this.hook(pc.createDataChannel('c')); try { await pc.setLocalDescription(await pc.createOffer()); if (this.pc === pc) this.rt.send('sdp', { p: this.pid, g, d: pc.localDescription.toJSON() }); } catch { this.shut(); } }
  async sdp(p) {
    try { if (this.role === 1) { if (p.d.type !== 'offer' || p.g <= this.gen && this.pc && this.gen === p.g) return; const pc = this.make(p.g); if (!pc) return; pc.ondatachannel = (e) => this.hook(e.channel); for (const q of (this.early ?? []).splice(0)) if (q.g === p.g) this.rib.push(...q.c); await pc.setRemoteDescription(p.d); this.hasR = true; for (const c of this.rib.splice(0)) pc.addIceCandidate(c).catch(() => {}); await pc.setLocalDescription(await pc.createAnswer()); if (this.pc === pc) this.rt.send('sdp', { p: this.pid, g: p.g, d: pc.localDescription.toJSON() }); }
      else if (p.d.type === 'answer' && p.g === this.gen && this.pc && !this.hasR) { await this.pc.setRemoteDescription(p.d); this.hasR = true; for (const c of this.rib.splice(0)) this.pc.addIceCandidate(c).catch(() => {}); } } catch { this.shut(); }
  }
  ice(p) { if (!this.pc || p.g !== this.gen) { if (p.g > this.gen) (this.early ??= []).push(p); return; } for (const c of p.c) { if (this.hasR) this.pc.addIceCandidate(c).catch(() => {}); else this.rib.push(c); } }
  shut() { for (const c of [this.dc, this.cc]) try { if (c) { c.onclose = c.onmessage = null; c.close(); } } catch { /* closed */ } try { this.pc?.close(); } catch { /* closed */ } this.dc = this.cc = this.pc = null; }

  // ---- words that must arrive: each has a number and is said again until answered
  say(m) { const id = ++this.sid; this.box.set(id, { m: { i: id, ...m }, t: 0 }); this.flush(); return id; }
  ctlIn(m) { if (m.a) { for (const i of m.a) this.box.delete(i); return; } if (!m.i) return; this.acks = this.acks ?? []; this.acks.push(m.i); if (!this.seen.has(m.i)) { this.seen.add(m.i); this.on.ctl?.(m); } clearTimeout(this.at); this.at = setTimeout(() => { const a = this.acks.splice(0); if (a.length) this.put({ a }); }, 30); }
  put(m) { if (this.cc?.readyState === 'open' && this.direct) { try { this.cc.send(JSON.stringify(m)); return; } catch { /* use the other way */ } } this.rt.send('c', { p: this.pid, m }, false); }
  flush() { const t = now(); for (const q of this.box.values()) if (t - q.t > (this.direct ? 900 : 1500)) { q.t = t; this.put(q.m); } }
  // buttons: fast and often on the direct road; bundled ten times a second on the shared one
  get relay() { return !this.direct; }
  pkt(u8) { if (this.dead || !this.other) return; if (this.direct) { try { if (this.dc.bufferedAmount < 4000) this.dc.send(u8); } catch { /* next one */ } } else this.rt.send('r', { p: this.pid, d: b64(u8) }, false); }
  whisper() { if (this.dc?.readyState === 'open') try { this.dc.send(new Uint8Array([0])); } catch { /* next */ } }

  tick() {
    if (this.dead) return; const t = now(); this.n = (this.n ?? 0) + 1; this.flush(); if (this.n % 2 === 0 || document.hidden) this.whisper();
    if (this.role === 1 && (!this.other || !this.live) && this.n % 5 === 0) this.hello(); if (!this.other && this.role === 1 && t - this.born > 12000 && !this.told) { this.told = 1; this.on.error?.('Nobody is in that room. Check the code.'); }
    if (this.role === 0 && this.other && this.live && !this.direct && !this.noDirect && t - (this.dialed ?? 0) > Math.min(30000, 8000 + 4000 * (this.dials ?? 0))) this.dial(); this.state();
  }
  state() { const s = !this.other ? (this.rt?.joined ? 'waiting' : 'joining') : !this.live ? 'lost' : this.direct ? 'direct' : 'relay'; if (s !== this.mode) { this.mode = s; this.on.state?.(s); } }
  close(quiet) { if (this.dead) return; if (this.other) this.rt.send(quiet ? 'away' : 'bye', { p: this.pid }, false); this.dead = true; clearInterval(this.tm); clearTimeout(this.it); clearTimeout(this.at); document.removeEventListener('visibilitychange', this.hid); removeEventListener('pagehide', this.bye); this.shut(); setTimeout(() => this.rt.close(), 120); }
}
