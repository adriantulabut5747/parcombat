// Everything heard: blows, throats, rooms, weather and music in two layers.
const R = Math.random; const pick = (a) => a[(R() * a.length) | 0]; const cl = (x, a, b) => (x < a ? a : x > b ? b : x);
export class Sound {
  constructor() { this.base = ''; this.v = ''; this.ctx = null; this.bank = {}; this.vol = { master: 0.9, sfx: 0.9, voice: 0.85, music: 0.7 }; this.cx = 0; this.song = null; this.want = null; this.last = 0; this.wait = []; this.songs = new Map(); this.lastV = {}; this.lastN = {}; }
  // the browser lets sound begin with the first touch or key
  wake() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); return; } const AC = window.AudioContext ?? window.webkitAudioContext; if (!AC) return; const c = this.ctx = new AC({ latencyHint: 'interactive' });
    this.out = c.createGain(); const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; lim.attack.value = 0.002; lim.release.value = 0.16; lim.knee.value = 8; this.out.connect(lim); lim.connect(c.destination);
    this.bus = {}; for (const k of ['sfx', 'voice', 'music', 'amb']) { this.bus[k] = c.createGain(); this.bus[k].connect(this.out); } this.mf = c.createBiquadFilter(); this.mf.type = 'lowpass'; this.mf.frequency.value = 19000; this.bus.music.disconnect(); this.bus.music.connect(this.mf); this.mf.connect(this.out);
    // a small room for the fight, so no blow sounds dry
    const n = c.sampleRate * 1.3; const ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let z = 0; for (let i = 0; i < n; i++) { const e = Math.exp(-i / n * 6.5); z += ((R() * 2 - 1) - z) * (0.55 - 0.4 * i / n); d[i] = z * e; } } this.rv = c.createConvolver(); this.rv.buffer = ir; this.rs = c.createGain(); this.rs.gain.value = 0.22; this.rs.connect(this.rv); this.rv.connect(this.out);
    this.setVol(); this.load('sfx').then(() => { for (const f of this.wait.splice(0)) f(); }); if (this.want) this.music(...this.want); if (this.wantAmb) this.amb(this.wantAmb); if (c.state !== 'running') c.resume().catch(() => {});
  }
  setVol(v) { if (v) Object.assign(this.vol, v); if (!this.ctx) return; const t = this.ctx.currentTime; const g = (n, x) => n.gain.setTargetAtTime(x, t, 0.05); g(this.out, this.vol.master); g(this.bus.sfx, this.vol.sfx); g(this.bus.voice, this.vol.voice); g(this.bus.music, this.vol.music * 0.62); g(this.bus.amb, this.vol.sfx * 0.5); }
  hush(on) { if (!this.ctx) return; if (on) this.ctx.suspend(); else this.ctx.resume(); }
  async load(n) {
    if (this.bank[n]) return this.bank[n]; return (this.bank[n] = (async () => {
      const [ab, js] = await Promise.all([fetch(`${this.base}assets/snd/${n}.mp3${this.v}`).then((r) => r.arrayBuffer()), fetch(`${this.base}assets/snd/${n}.json${this.v}`).then((r) => r.json())]); const buf = await new Promise((ok, no) => this.ctx.decodeAudioData(ab, ok, no));
      // each file starts with one pulse: where it really lands tells how much the decoder shifted it
      const d = buf.getChannelData(0); let m = 0, at = 0; const e = Math.min(d.length, buf.sampleRate * 0.2) | 0; for (let i = 0; i < e; i++) { const q = Math.abs(d[i]); if (q > m) { m = q; at = i; } } const off = at / buf.sampleRate - js.pulse - 20 / 44100; return (this.bank[n] = { buf, at: js.at, off: Math.abs(off) < 0.09 ? off : 0 });
    })().catch(() => { delete this.bank[n]; return null; }));
  }
  voice(id) { if (this.ctx) return this.load('v_' + id); this.wait.push(() => this.load('v_' + id)); }
  // o: v loudness, x place in the world, at delay, rate, bus, wet
  raw(bank, n, o = {}) {
    const c = this.ctx; const b = this.bank[bank]; if (!c || c.state !== 'running' || !b?.buf) return null; const q = b.at[n]; if (!q) return null; const s = c.createBufferSource(); s.buffer = b.buf; const r = (o.rate ?? 1) * (1 + (R() - 0.5) * (o.j ?? 0.07)); s.playbackRate.value = r; const g = c.createGain(); g.gain.value = o.v ?? 1; s.connect(g); let e = g; if (o.x !== undefined && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = cl((o.x - this.cx) * 0.22, -0.7, 0.7); g.connect(p); e = p; } e.connect(this.bus[o.bus ?? 'sfx']); if (o.wet !== 0) { const w = c.createGain(); w.gain.value = o.wet ?? 1; e.connect(w); w.connect(this.rs); } const t = c.currentTime + (o.at ?? 0); s.start(t, Math.max(0, q[0] + b.off), q[1]); return s;
  }
  p(n, o) { return this.raw('sfx', n, o); }
  say(id, n, o = {}) { const t = performance.now(); const k = this.lastV[id]; if (k && t - k.t < 260 && !o.force) return; if (k?.s && (o.force || n[0] === 'h' || n === 'ko')) { try { k.s.stop(); } catch { /* it had ended */ } } this.lastV[id] = { t: t + (o.at ?? 0) * 1000, s: this.raw('v_' + id, n, { bus: 'voice', j: 0.05, wet: 0.7, ...o }) }; }
  vary(k, list) { let q = pick(list); if (q === this.lastN[k] && list.length > 1) q = list[(list.indexOf(q) + 1) % list.length]; this.lastN[k] = q; return q; }

  // what the fight asks for
  fight(n, o) {
    if (!this.ctx) return; const { x } = o; const st = { stone: 'stone', wood: 'wood', mud: 'mud', wet: 'wet', soft: 'soft' }; const i3 = (R() * 3) | 0, i2 = (R() * 2) | 0;
    switch (n) {
      case 'hit': { const p = o.pow >= 3 ? 2 : o.pow >= 2 ? 1 : 0; this.p((o.w ? 'cut' : 'hit') + p + i3, { x, v: 0.8 + p * 0.12, rate: 1.06 - p * 0.05 }); if (o.w) this.p('hit' + Math.max(0, p - 0) + i2, { x, v: 0.35 + p * 0.15 }); if (o.pow >= 3) { this.p('deep', { v: 0.42 + (o.pow - 3) * 0.3, rate: o.pow >= 4 ? 0.85 : 1.05 }); } if (o.ctr) this.p('counter', { x, v: 0.5 }); break; }
      case 'block': this.p((o.w ? 'blkm' : 'blk') + i2, { x, v: 0.55 + (o.pow ?? 1) * 0.12 }); if (o.pow >= 3) this.p('deep', { v: 0.2, rate: 1.5 }); break;
      case 'swing': { const w = o.tip ? 'swc' : o.w ? 'swb' + i3 : (o.pow >= 3 ? 'sw1' : 'sw0') + i3; this.p(w, { x, v: 0.5 + (o.pow ?? 1) * 0.1, at: o.at, rate: o.pow >= 3 ? 0.88 : 1.05, j: 0.14 }); if (o.pow <= 2 && R() < 0.45) this.say(o.id, this.vary('a' + o.id, ['a0', 'a1', 'a2', 'a3']), { x, at: o.at, v: 0.6 }); break; }
      case 'shout': this.say(o.id, o.sk && R() < 0.4 ? 'a1' : this.vary('b' + o.id, ['b0', 'b1', 'a2']), { x, at: o.at, v: 0.85 }); break;
      case 'hurt': this.say(o.id, o.pow >= 3 ? 'h2' : this.vary('h' + o.id, ['h0', 'h1']), { x, v: 0.5 + o.pow * 0.12, at: 0.04 }); break;
      case 'step': this.p('st_' + (st[o.k] ?? 'stone') + ((R() * 4) | 0), { x, v: 0.5 * (o.v ?? 1) + 0.15, wet: 0.4, j: 0.2 }); break; case 'land': this.p(o.v > 1 ? 'land2' : 'land', { x, v: o.v ?? 1 }); if (o.k === 'wet' || o.k === 'mud') this.p('st_' + o.k + i3, { x, v: 1.6, rate: 0.7 }); break;
      case 'wall': this.p('wall_' + (o.k === 'wood' ? 'wood' : o.k === 'water' ? 'water' : 'stone'), { x, v: 1 }); this.p('deep', { v: 0.4 }); break; case 'grab': this.p('grab', { x, v: 0.9 }); break; case 'dash': this.p('dash', { x, v: 0.7 }); this.p('st_' + (st[o.k] ?? 'stone') + i3, { x, v: 0.8 }); break; case 'break': this.p('break', { x, v: 1 }); break;
      case 'ko': this.p('ko', { v: 0.95, wet: 0 }); this.dip(2.2); break; case 'finish': this.p('finish', { v: 0.9 }); this.dip(4.5, 0.5); break; case 'finready': this.p('finready', { x, v: 0.8 }); break; case 'fury': this.p('fury', { x, v: 0.75 }); this.say(o.id, 'b1', { x, v: 0.8, at: 0.12 }); break;
      case 'thunder': this.p('thunder' + i2, { v: 0.55 * (o.v ?? 1), at: o.d, rate: 0.85 + R() * 0.3, wet: 0.3 }); break;
      default: this.p(n, { x, v: o.v ?? 0.85, at: o.at });
    }
  }
  dip(sec, to = 0.25) { const c = this.ctx; if (!c) return; const g = this.bus.music.gain, t = c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.vol.music * 0.62 * to, t, 0.04); g.setTargetAtTime(this.vol.music * 0.62, t + sec, 0.7); this.mf.frequency.cancelScheduledValues(t); this.mf.frequency.setTargetAtTime(700, t, 0.05); this.mf.frequency.setTargetAtTime(19000, t + sec, 0.6); }

  // ---- music
  async song_(n) { if (!this.songs.has(n)) this.songs.set(n, (async () => { const js = await fetch(`${this.base}assets/snd/m_${n}.json${this.v}`).then((r) => r.json()); const get = (l) => fetch(`${this.base}assets/snd/m_${n}${l}.mp3${this.v}`).then((r) => r.arrayBuffer()).then((b) => new Promise((ok, no) => this.ctx.decodeAudioData(b, ok, no))); const o = { len: js.len, pre: js.pre, a: await get(0), b: null, more: () => (o.bp ??= get(1).then((b) => { o.b = b; }).catch(() => {})) }; return o; })().catch(() => { this.songs.delete(n); return null; })); return this.songs.get(n); }
  async music(n, last = 0) {
    this.want = [n, last]; const c = this.ctx; if (!c) return; if (this.song?.n === n) { this.lastRound(last); return; } this.stopSong(); if (!n) return; const s = await this.song_(n); if (!s || this.want[0] !== n || this.song?.n === n) return; for (const k of this.songs.keys()) if (k !== n && k !== 'hall') this.songs.delete(k); // one song at a time in memory
    const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, 0.5); const gb = c.createGain(); gb.gain.value = 0; g.connect(this.bus.music); gb.connect(g); this.song = { n, s, g, gb, t: c.currentTime + 0.12, k: 0, src: [], on: true }; if (n !== 'hall') s.more(); this.lastRound(this.want[1]); this.pump();
  }
  // rounds of the loop are laid one after another by the clock of the sound card, overlapping by the short lead-in
  pump() { const q = this.song, c = this.ctx; if (!q?.on) return; const { s } = q; while (q.t < c.currentTime + 4) { const t0 = Math.max(q.t, c.currentTime + 0.02); const late = t0 - q.t; const lay = (b, out) => { const x = c.createBufferSource(); x.buffer = b; const e = c.createGain(); const F = 0.02; e.gain.setValueAtTime(q.k || late ? 0 : 1, t0); if (q.k || late) e.gain.linearRampToValueAtTime(1, t0 + F); const end = q.t + s.len; e.gain.setValueAtTime(1, end); e.gain.linearRampToValueAtTime(0, end + F); x.connect(e); e.connect(out); x.start(t0, s.pre + late); x.stop(end + F + 0.01); q.src.push(x); x.onended = () => { q.src = q.src.filter((z) => z !== x); }; }; lay(s.a, q.g); if (s.b) lay(s.b, q.gb); else if (!q.bk && s.bp) { q.bk = 1; const from = q.t; s.bp.then(() => { if (!q.on || !s.b || q.t !== from + s.len) { q.bk = 0; return; } const now = c.currentTime + 0.05; if (now < from + s.len - 0.5) { const x = c.createBufferSource(); x.buffer = s.b; const st = Math.max(now, from); x.connect(q.gb); x.start(st, s.pre + st - from); x.stop(from + s.len); q.src.push(x); } }); } q.k++; q.t += s.len; } clearTimeout(this.pt); this.pt = setTimeout(() => this.pump(), 1000); }
  lastRound(on) { this.last = on; if (this.want) this.want[1] = on; const q = this.song; if (q) q.gb.gain.setTargetAtTime(on ? 0.62 : 0, this.ctx.currentTime, on ? 0.9 : 0.4); }
  stopSong(f = 0.4) { const q = this.song; if (!q) return; q.on = false; this.song = null; const t = this.ctx.currentTime; q.g.gain.cancelScheduledValues(t); q.g.gain.setTargetAtTime(0, t, f / 3); setTimeout(() => { for (const x of q.src) try { x.stop(); } catch { /* already over */ } q.g.disconnect(); }, f * 1000 + 300); }

  // ---- weather, made on the spot from noise
  amb(k) {
    this.wantAmb = k; const c = this.ctx; if (!c) return; if (this.am?.k === k) return; if (this.am) { const a = this.am; a.g.gain.setTargetAtTime(0, c.currentTime, 0.3); setTimeout(() => { a.stop.forEach((s) => { try { s.stop(); } catch { /* over */ } }); a.g.disconnect(); }, 1500); this.am = null; } if (!k) return;
    if (!this.nz) { const n = c.sampleRate * 3; this.nz = c.createBuffer(2, n, c.sampleRate); for (let q = 0; q < 2; q++) { const d = this.nz.getChannelData(q); let b = 0; for (let i = 0; i < n; i++) { const w = R() * 2 - 1; b = b * 0.97 + w * 0.03; d[i] = w * 0.5 + b * 2.2; } for (let i = 0; i < 2000; i++) { const s = i / 2000; d[i] = d[i] * s + d[n - 2000 + i] * (1 - s); } } }
    const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, 0.8); g.connect(this.bus.amb); const stop = []; const layer = (type, f, q, v, lfo, dep) => { const s = c.createBufferSource(); s.buffer = this.nz; s.loop = true; s.loopEnd = 3 - 2000 / c.sampleRate; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const a = c.createGain(); a.gain.value = v; s.connect(b); b.connect(a); a.connect(g); s.start(0, R() * 2); stop.push(s); if (lfo) { const o = c.createOscillator(), d = c.createGain(); o.frequency.value = lfo; d.gain.value = v * dep; o.connect(d); d.connect(a.gain); const d2 = c.createGain(); d2.gain.value = f * 0.35; o.connect(d2); d2.connect(b.frequency); o.start(); stop.push(o); } };
    if (k === 'rain') { layer('highpass', 2400, 0.4, 0.16); layer('bandpass', 700, 0.5, 0.18); layer('bandpass', 260, 0.7, 0.35, 0.09, 0.5); } if (k === 'hush') { layer('bandpass', 320, 0.9, 0.22, 0.06, 0.7); layer('bandpass', 1800, 3, 0.03, 0.11, 0.8); } if (k === 'pond') { layer('bandpass', 420, 0.8, 0.13, 0.07, 0.6); layer('highpass', 5200, 0.7, 0.02, 0.31, 0.9); const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = 4100; const a = c.createGain(); a.gain.value = 0; const l = c.createOscillator(); l.type = 'square'; l.frequency.value = 13; const d = c.createGain(); d.gain.value = 0.006; l.connect(d); d.connect(a.gain); o.connect(a); a.connect(g); o.start(); l.start(); stop.push(o, l); } if (k === 'swamp') { layer('bandpass', 240, 0.8, 0.26, 0.08, 0.5); layer('bandpass', 5200, 6, 0.05, 0.4, 0.8); layer('bandpass', 900, 8, 0.05, 3.1, 0.9); } if (k === 'wind') { layer('bandpass', 380, 1.6, 0.42, 0.13, 0.75); layer('bandpass', 900, 3.5, 0.11, 0.21, 0.9); layer('lowpass', 160, 0.7, 0.5); } if (k === 'falls') { layer('lowpass', 420, 0.5, 0.55); layer('bandpass', 1300, 0.4, 0.20, 0.10, 0.2); layer('highpass', 4200, 0.4, 0.05); }
    this.am = { k, g, stop };
  }
  ui(n) { this.wake(); this.p('ui_' + n, { v: n === 'move' ? 0.7 : 0.9, wet: 0.3, j: 0.03 }); }
}
export const snd = new Sound();
