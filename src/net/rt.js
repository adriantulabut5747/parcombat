// A thin line to Supabase Realtime: joins one broadcast channel, keeps it alive, comes back when it drops. Nothing else is ever touched.
export class Realtime {
  // cfg: { url, key }; topic must start with "parcombat-"
  constructor(cfg, topic, on) { if (!/^parcombat-[A-Z0-9]{4,8}$/.test(topic)) throw new Error('bad channel'); this.cfg = cfg; this.topic = 'realtime:' + topic; this.on = on; this.ref = 0; this.joined = false; this.dead = false; this.tries = 0; this.out = []; this.open(); }
  open() {
    if (this.dead) return; let ws; const base = this.cfg.url.replace(/^http/, 'ws').replace(/\/$/, ''); try { ws = this.ws = new WebSocket(`${base}/realtime/v1/websocket?apikey=${encodeURIComponent(this.cfg.key)}&vsn=1.0.0`); } catch { this.again(); return; }
    ws.onopen = () => { this.jref = String(++this.ref); this.raw('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false } }, this.jref); clearInterval(this.hb); this.hb = setInterval(() => { if (ws.readyState === 1) ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++this.ref) })); }, 20000); };
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } if (m.topic !== this.topic) return; if (m.event === 'phx_reply' && m.ref === this.jref) { if (m.payload?.status === 'ok') { this.joined = true; this.tries = 0; this.on.up?.(); for (const q of this.out.splice(0)) this.send(...q); } else { this.on.bad?.(m.payload?.response?.reason ?? 'refused'); ws.close(); } } else if (m.event === 'broadcast') this.on.msg?.(m.payload?.event, m.payload?.payload ?? {}); else if (m.event === 'phx_close' || m.event === 'phx_error') ws.close(); };
    ws.onclose = () => { if (this.ws !== ws) return; clearInterval(this.hb); const was = this.joined; this.joined = false; if (was) this.on.down?.(); this.again(); }; ws.onerror = () => {};
  }
  again() { if (this.dead) return; clearTimeout(this.rt); this.tries++; if (this.tries === 3) this.on.bad?.('no line'); this.rt = setTimeout(() => this.open(), Math.min(8000, 400 * 2 ** Math.min(5, this.tries)) * (0.8 + Math.random() * 0.4)); }
  raw(event, payload, ref) { this.ws.send(JSON.stringify({ topic: this.topic, event, payload, ref: ref ?? String(++this.ref), join_ref: this.jref })); }
  // hold: keep it for when the line is up; without it the message is only worth sending now
  send(event, payload, hold = true) { if (!this.joined || this.ws.readyState !== 1) { if (hold && this.out.length < 24) this.out.push([event, payload]); return false; } this.raw('broadcast', { type: 'broadcast', event, payload }); return true; }
  close() { this.dead = true; clearInterval(this.hb); clearTimeout(this.rt); try { if (this.joined) this.raw('phx_leave', {}); this.ws?.close(); } catch { /* gone already */ } this.joined = false; }
}
