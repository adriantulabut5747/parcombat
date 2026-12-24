"""The music: one song a stage and one for the hall. Each has a second layer of the same length that joins in the last round."""
import sys, os, json; sys.path.insert(0, os.path.dirname(__file__)); from synth import *
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); NN = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def midi(s): i = 1; a = NN[s[0]]; a += {'#': 1, 'b': -1}.get(s[1], 0); i += s[1] in '#b'; return a + 12 * (int(s[i:]) + 1)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
@njit(cache=True)
def ks(n, per, damp, bright, buf):
    L = int(per); fr = per - L; o = np.zeros(n); d = buf.copy(); p = 0; z = 0.0; ap = 0.0; c = (1 - fr) / (1 + fr); lx = 0.0
    for i in range(n): x = d[p]; o[i] = x; q = (1 - bright) * z + bright * x; z = q; q *= damp; y = c * q + lx - c * ap; lx = q; ap = y; d[p] = y; p = (p + 1) % L
    return o
# ---------- instruments: (midi, seconds, loudness, seed) -> sound
def pluck(m, d, v, s, dec=.996, br=.55, pos=.18, body=(220, 480, 1100), ring=1.6, pick=6000):
    f = hz(m); per = SR / f - .5; L = int(per); n = int((d + ring) * SR); b = noise(L, s); b = lp(np.tile(b, 3), 900 + pick * v)[L:2 * L]; k = int(L * pos) or 1; b = b - np.roll(b, k); x = ks(n, per, dec, br, b / (np.abs(b).max() + 1e-9)); t = np.arange(n) / SR; x = x * np.where(t > d, np.exp(-(t - d) / .18), 1); o = x.copy()
    for q in body: o += bp(x, q * .85, q * 1.18, 1) * .5
    return o * v * .5
koto = lambda m, d, v, s: pluck(m, d, v, s, .9975, .62, .12, (300, 720, 1500), 1.8, 7000)
harp = lambda m, d, v, s: pluck(m, d + .6, v, s, .9985, .48, .3, (180, 360, 700), 2.2, 3800)
banjo = lambda m, d, v, s: pluck(m, d, v, s, .988, .72, .10, (520, 900, 1900), .35, 8000)
sham = lambda m, d, v, s: pluck(m, d, v, s, .982, .7, .08, (420, 1000, 2100), .25, 9000) + pad(bp(noise(1800, s), 700, 2600) * np.exp(-T(1800 / SR) / .005) * v * .35, int((d + .25) * SR))
bassp = lambda m, d, v, s: drive(pluck(m, d, v, s, .994, .35, .25, (90, 160, 300), .3, 2200) * 1.5, 1.4) * .8 + pad(np.sin(TAU * hz(m) * T(d + .3)) * np.exp(-T(d + .3) / (d * .8 + .1)) * v * .35, int((d + .3) * SR))
def saws(f, n, k, det, s, vib=.004, vr=5.2, scoop=0):
    r = RS(s); t = np.arange(n) / SR; o = np.zeros(n)
    for i in range(k): df = 1 + det * (i - (k - 1) / 2) / max(1, k - 1) * 2; ph = np.cumsum(f * df * (1 + vib * np.clip(t * 2.5 - .3, 0, 1) * np.sin(TAU * (vr + r.uniform(-.4, .4)) * t + r.uniform(0, 6)) - scoop * np.exp(-t / .04))) / SR + r.uniform(); q = ph % 1; dt = f / SR; w = 2 * q - 1; a = q < dt; w = np.where(a, w - ((q / dt) * 2 - (q / dt) ** 2 - 1), w); b = q > 1 - dt; w = np.where(b, w - (((q - 1) / dt) ** 2 + 2 * (q - 1) / dt + 1), w); o += w
    return o / k
def adsr(n, d, a, r): t = np.arange(n) / SR; return np.clip(t / a, 0, 1) ** 1.3 * np.where(t > d, np.exp(-(t - d) / r), 1)
def strings(m, d, v, s): n = int((d + .5) * SR); f = hz(m); x = saws(f, n, 7, .0052, s, .0035); return (lp(x, 700 + 2600 * v) + bp(x, 380, 620, 1) * .4) * adsr(n, d, .14, .16) * v * .8
def spic(m, d, v, s): n = int(.34 * SR); f = hz(m); t = np.arange(n) / SR; x = saws(f, n, 5, .005, s, 0) + noise(n, s) * .22 * np.exp(-t / .012); return svf(x, 500 + (3600 * v + 400) * np.exp(-t / .07), .9)[0] * np.clip(t / .004, 0, 1) * np.exp(-t / (.07 + min(d, .4) * .18)) * v * 1.5
def brass(m, d, v, s): n = int((d + .22) * SR); f = hz(m); t = np.arange(n) / SR; x = saws(f, n, 4, .003, s, .003, 4.8, .03); e = adsr(n, d, .045, .07) * (1 - .22 * np.clip(t / .25, 0, 1)); return drive(svf(x, 220 + (f * 2 + 3300 * v ** 1.5) * e, .75)[0] * e * 1.3, 1.5) * v * .75
def choir(m, d, v, s, vow='a'):
    n = int((d + .7) * SR); x = saws(hz(m), n, 6, .008, s, .006, 5.0) + noise(n, s) * .05; o = np.zeros(n)
    for i, (g, bw) in enumerate(((1, 90), (.6, 120), (.28, 170))): o += reson(x, np.full(n, float(VOW[vow][i])), np.full(n, float(bw))) * g
    return o * adsr(n, d, .22, .25) * v * 2.6
choiro = lambda m, d, v, s: choir(m, d, v, s, 'o')
def flute(m, d, v, s): # end-blown bamboo: breath first, then the note, bending in
    n = int((d + .25) * SR); t = np.arange(n) / SR; f = hz(m) * (1 - .055 * np.exp(-t / .045)) * (1 + (.010 * np.clip((t - .25) * 2.5, 0, 1)) * np.sin(TAU * 5.1 * t)); ph = TAU * np.cumsum(f) / SR; e = adsr(n, d, .05, .09); x = np.sin(ph) + .32 * np.sin(2 * ph + .4) + .16 * np.sin(3 * ph) + .05 * np.sin(4 * ph); b = bp(noise(n, s), hz(m) * .9, hz(m) * 2.4) * 1.3 + hp(noise(n, s + 1), 4200) * .10; return (x * .42 * e + b * (.30 * e + .8 * np.exp(-t / .035) * np.clip(t / .006, 0, 1))) * v * .8
def fiddle(m, d, v, s): n = int((d + .14) * SR); t = np.arange(n) / SR; x = saws(hz(m), n, 1, 0, s, .009, 5.8, .02) + noise(n, s) * .05; o = bp(x, 260, 420, 1) * .8 + bp(x, 850, 1400, 1) * .9 + bp(x, 2300, 3300, 1) * .7 + lp(x, 1800) * .35; return o * adsr(n, d, .035, .05) * v * .8
def gurdy(m, d, v, s): n = int((d + .1) * SR); t = np.arange(n) / SR; x = saws(hz(m), n, 2, .002, s, .001); return (bp(x, 300, 2600, 1)) * adsr(n, d, .05, .06) * (.8 + .2 * np.sin(TAU * 7 * t)) * v * .5
def organ(m, d, v, s): n = int((d + .4) * SR); t = np.arange(n) / SR; f = hz(m); r = RS(s); o = sum(g * np.sin(TAU * f * k * t * (1 + r.uniform(-.0006, .0006)) + r.uniform(0, 6)) for k, g in ((.5, .5), (1, 1), (2, .7), (3, .28), (4, .4), (6, .14), (8, .2))); return o * adsr(n, d, .05, .16) * v * .26
def bell(m, d, v, s): f = hz(m); return modes(f * np.array([1, 2.0, 2.76, 4.07, 5.4, 6.8]), np.array([2.0, 1.2, .8, .5, .3, .2]) * (1 + d * .1), np.array([1, .5, .42, .25, .16, .1]), 3.2, s) * v * .5
def glass(m, d, v, s): f = hz(m); n = int(2.8 * SR); t = np.arange(n) / SR; return (np.sin(TAU * f * t + .8 * np.exp(-t / .3) * np.sin(TAU * f * 3.01 * t)) + .3 * np.sin(TAU * f * 2.003 * t)) * np.exp(-t / .9) * np.clip(t / .004, 0, 1) * v * .45
def harpsi(m, d, v, s): a = pluck(m, d, .9, s, .9935, .86, .06, (600, 1400, 2800), .22, 12000); return a * v * .8 + pad(pluck(m + 12, d, .8, s + 1, .990, .86, .09, (1200, 2600), .22, 12000), len(a)) * v * .35
def jaw(m, d, v, s): n = int((d + .25) * SR); t = np.arange(n) / SR; f = hz(m); x = saws(f, n, 1, 0, s, 0); q = 700 + 1300 * (.5 + .5 * np.sin(TAU * (2.6 if s % 2 else 3.9) * t + s)); return (svf(x, q, .12)[1] * .55 + lp(x, 300) * .4) * np.exp(-t / (.22 + d * .3)) * np.clip(t / .003, 0, 1) * v
def sub(m, d, v, s): n = int((d + .15) * SR); t = np.arange(n) / SR; f = hz(m); return drive(np.sin(TAU * f * t) + .35 * np.sin(TAU * 2 * f * t), 1.6) * adsr(n, d, .015, .06) * v * .6
# ---------- drums: (loudness, seed)
def tk(f, d, h=1.0): return lambda v, s: (lambda t: mix((np.sin(TAU * np.cumsum(f * (1 + 1.4 * np.exp(-t / .016) + .1 * np.exp(-t / .15))) / SR) * np.exp(-t / d), 1, 0), (modes([f * 1.59, f * 2.14, f * 2.65, f * 3.2], [d * .4, d * .3, d * .2, d * .15], [.5, .35, .25, .2], d * 2, s), .5, 0), (bp(noise(len(t), s), 180, 1500 + 900 * v) * np.exp(-t / .013), 1.5 * h * v, 0), (bp(noise(len(t), s + 1), 1800, 5200) * np.exp(-t / .004), .8 * h * v, 0)) * v)(T(d * 3.2))
def hat(d, lo): return lambda v, s: hp(noise(int(d * 5 * SR), s), lo) * np.exp(-T(d * 5) / d)[:int(d * 5 * SR)] * v * .5
def md(fs, ds, gs, n=.004, nb=(900, 4000)): return lambda v, s: mix((modes(fs, ds, gs, max(ds) * 5, s), v, 0), (bp(noise(2400, s), *nb) * np.exp(-T(2400 / SR) / n), v, 0))
DR = {'O': tk(52, .62), 'o': tk(74, .42), 'd': tk(104, .26, .8), 's': lambda v, s: mix((modes([310, 522, 840], [.05, .035, .02], [1, .7, .5], .25, s), v, 0), (bp(noise(5000, s), 900, 6500) * np.exp(-T(5000 / SR) / .022), 1.1 * v, 0)), 'k': md([880, 1420], [.03, .018], [1, .6]), 'K': md([520, 1130, 1740], [.045, .03, .02], [1, .7, .4]), 'h': hat(.022, 6500), 'H': hat(.12, 5200), 'a': md([1180, 2790, 4410, 6100], [.35, .22, .16, .1], [.6, .6, .4, .3], .002, (3000, 9000)), 'A': md([430, 1010, 1730, 2650], [.5, .3, .2, .12], [1, .8, .5, .3], .004, (800, 5000)), 'b': tk(46, .30, 1.3), 'S': lambda v, s: mix((bp(noise(9000, s), 1100, 7500) * np.exp(-T(9000 / SR) / .055), 1.3 * v, 0), (np.sin(TAU * 188 * T(.12)) * np.exp(-T(.12) / .035), .7 * v, 0)), 'c': lambda v, s: hp(noise(int(1.6 * SR), s), 3000) * np.exp(-T(1.6) / .5) * np.clip(T(1.6) / .003, 0, 1) * .5 * v, 'g': lambda v, s: modes(66 * np.array([1, 1.52, 2.03, 2.71, 3.18, 3.94, 5.4, 6.9]), np.linspace(3.2, .8, 8), [1, .8, .9, .7, .6, .5, .35, .25], 4.5, s) * v * .5, 'z': lambda v, s: bp(noise(3600, s), 3500, 9500) * np.sin(np.linspace(0, np.pi, 3600)) ** 2 * v * .6}

def loud(x):
    y = hp(x, 90) + .8 * hp(x, 1500); w = int(.06 * SR); y = pad(y, max(len(y), w * 2)); return np.sqrt(np.convolve(y ** 2, np.ones(w) / w, 'valid')[::200].max()) + 1e-9
GAIN = dict(strings=.85, spic=1.0, brass=1.0, choir=.8, flute=1.05, fiddle=1.0, gurdy=.6, organ=.9, bassp=1.15, sub=1.0, jaw=.8, glass=.9, bell=.8, harpsi=.8)
class Song:
    def __init__(s, name, bpm, bars, beats=4, size=1.6, wet=.22, bright=4600): s.name, s.b, s.bars, s.beats = name, 60 / bpm, bars, beats; s.n = int(round(bars * beats * s.b * SR)); s.L = [np.zeros((2, s.n + 6 * SR)), np.zeros((2, s.n + 6 * SR))]; s.W = [np.zeros((2, s.n + 6 * SR)), np.zeros((2, s.n + 6 * SR))]; s.memo = {}; s.c = 0; s.log = []; s.sz, s.wt, s.br = size, wet, bright; s.r = RS(sum(map(ord, name)))
    def put(s, x, t, lay, pan, send): i = max(0, int(t * SR)); e = min(i + len(x), s.L[0].shape[1]); x = x[:e - i]; a = (pan + 1) * np.pi / 4; g = np.array([np.cos(a), np.sin(a)])[:, None] * 1.2; s.L[lay][:, i:e] += x * g; s.W[lay][:, i:e] += x * g * send
    def note(s, ins, m, beat, d, v=.7, lay=0, pan=0, send=1.0, hum=.006):
        k = (ins.__name__ + str(id(ins)), m, round(d, 3), round(v * 8), s.c % 3); s.c += 1
        s.log.append((beat, m, d, ins.__name__, lay))
        if k not in s.memo: q = ins(m, d * s.b, round(v * 8) / 8, s.c % 9973); s.memo[k] = q * (.16 * round(v * 8) / 8 * GAIN.get(ins.__name__, 1) / loud(q))
        s.put(s.memo[k], beat * s.b + s.r.uniform(-hum, hum) + .02, lay, pan, send)
    # 'D4:1 F4+A4:.5 -:1' ; starts at bar
    def line(s, ins, bar, txt, v=.7, tr=0, stac=.92, **k):
        t = bar * s.beats
        for tok in txt.replace('|', ' ').split():
            p, _, d = tok.partition(':'); d = float(eval(d)) if d else 1.0; ac = 1.0
            if p.endswith('!'): p = p[:-1]; ac = 1.25
            if p != '-':
                for q in p.split('+'): s.note(ins, midi(q) + tr, t, d * stac, min(1, v * ac * (1.06 if t % s.beats < .01 else 1)), **k)
            t += d
        return t / s.beats
    def drum(s, bar, n, pats, v=.7, lay=0, send=.6, every=1): # pats {'o': 'x...X...'}; X loud, x plain, - soft
        for q in range(0, n, every):
            for ch, p in pats.items():
                pan = {'O': 0, 'o': -.25, 'd': .3, 's': .15, 'k': .5, 'K': -.5, 'h': .4, 'H': .4, 'a': .55, 'A': -.4, 'S': .05, 'c': -.3, 'z': .45}.get(ch, 0); p = p.replace(' ', '').replace('|', ''); st = every * s.beats / len(p)
                for i, c in enumerate(p):
                    if c == '.': continue
                    g = v * {'X': 1.15, 'x': .8, '-': .42}[c]; key = (ch, round(g * 10), s.c % 4); s.c += 1
                    if key not in s.memo: q_ = DR[ch](min(1.1, round(g * 10) / 10), s.c * 7 % 997); s.memo[key] = q_ * (DG.get(ch, .2) * g / loud(q_))
                    s.put(s.memo[key], ((bar + q) * s.beats + i * st) * s.b + s.r.uniform(-.003, .003) + .02, lay, pan, send)
    def chords(s, ins, bar, seq, d=None, **k): # 'D3+F3+A3 | ...' one per bar
        for i, c in enumerate(x.strip() for x in seq.split('|')): s.line(ins, bar + i, f'{c}:{d or s.beats}', **k)
    def arp(s, ins, bar, seq, pat, step=.5, oct=0, v=.5, **k): # each bar: chord tones by number, + goes an octave up
        for i, c in enumerate(x.strip().split('+') for x in seq.split('|')):
            c = [midi(q) for q in c]; t = 0
            for ch in pat.split():
                if ch != '.': a = int(ch.strip("'!")); s.note(ins, c[a % len(c)] + 12 * (a // len(c)) + 12 * ch.count("'") + oct * 12, (bar + i) * s.beats + t, step * .95, min(1, v * (1.3 if '!' in ch else 1)), **k)
                t += step
    def finish(s, gain=1.0, kb=80):
        out = []
        for l in (0, 1):
            w = s.W[l]; h = room(s.sz, s.br, .018); wet = np.stack([fftconvolve(w[i], h[i])[:w.shape[1]] for i in (0, 1)]) * s.wt; x = s.L[l] + wet; x = np.stack([hp(q, 28) for q in x]); y = x[:, :s.n].copy(); tail = x[:, s.n:]; k = min(tail.shape[1], s.n); y[:, :k] += tail[:, :k]; out.append(y) # the ring of the end lies over the beginning: a seamless circle
        both = out[0] + out[1]; pk = np.percentile(np.abs(both), 99.93); pk0 = np.percentile(np.abs(out[0]), 99.93)
        for l, y in enumerate(out):
            y = np.tanh(y / max(pk, pk0) * 1.05 * gain) * .86; m = int(.12 * SR); y = np.concatenate([y[:, -m:], y, y[:, :m]], 1); save(y, f'{ROOT}/assets/snd/m_{s.name}{l}.mp3', kb if l == 0 else kb - 16, mono=False)
        # how much of the time do notes rub against each other?
        G = np.zeros((int(s.bars * s.beats * 4), 128), bool)
        for b, m, d, n, l in s.log:
            if l == 0 and n not in ('jaw',): G[int(round(b * 4)):max(int(round(b * 4)) + 1, int(round((b + d) * 4))), m] = 1
        bad = {}
        for i, g in enumerate(G):
            q = np.flatnonzero(g)
            for a in q:
                if a + 1 in q or a + 13 in q or a + 11 in q: bad.setdefault(i // int(s.beats * 4), set()).add((a, i % int(s.beats * 4)))
        rub = sum(len({t for _, t in v}) for v in bad.values()) / len(G); worst = sorted(((len({t for _, t in v}), k) for k, v in bad.items()), reverse=True)[:6]
        rm = [round(20 * np.log10(float(np.sqrt((np.tanh(y / max(pk, pk0) * 1.05 * gain) ** 2).mean()))), 1) for y in out]; print('rub', round(rub, 2), 'bars', worst, s.name, round(s.n / SR, 2), 's', 'level', rm, [os.path.getsize(f'{ROOT}/assets/snd/m_{s.name}{l}.mp3') // 1024 for l in (0, 1)], 'KB'); return s.n / SR

DG = {'O': .34, 'o': .28, 'd': .20, 's': .16, 'k': .09, 'K': .13, 'h': .055, 'H': .07, 'a': .10, 'A': .14, 'b': .32, 'S': .20, 'c': .13, 'g': .20, 'z': .06}
THEME = 'D4:1.5 A4:.5 A4:1 G4:.5 F4:.5 | G4:1.5 E4:.5 C4:2 | D4:1.5 F4:.5 A4:1 C5:.5 Bb4:.5 | A4:3 -:1 | Bb4:1.5 A4:.5 G4:1 Bb4:1 | A4:1.5 G4:.5 F4:1 E4:.5 D4:.5 | E4:1.5 F4:.5 G4:1 E4:1 | D4:3 -:1'
def hall(): # menus: the theme on its own, slow, by one koto and a low room
    s = Song('hall', 72, 24, 4, 3.2, .34, 3600); P = 'D3+A3+D4 | C3+G3+C4 | Bb2+F3+D4 | A2+E3+A3 | G2+D3+Bb3 | F2+C3+A3 | A2+E3+C#4 | D3+A3+F4'
    for b in (0, 8, 16): s.chords(strings, b, P, v=.34, pan=-.2, send=1.2)
    s.arp(koto, 0, P, "0 . 1 . 2 . 1 .", .5, 0, .42, pan=-.35); s.line(koto, 8, THEME, .62, 0, pan=.15); s.arp(harp, 8, P, "0 1 2 1 0' 2 1 2", .5, 0, .28, pan=-.4); s.line(flute, 16, THEME, .5, 0, pan=.2, send=1.6); s.arp(koto, 16, P, "0 1 2 1' 2 1 0' 1", .5, 0, .36, pan=-.35); s.line(koto, 16, 'A4:.5 D5:.5 -:3 | -:4 | F4:.5 Bb4:.5 -:3 | -:4 | G4:.5 D5:.5 -:3 | -:4 | -:4 | D5:.5 A4:.5 F4:.5 D4:.5 -:2', .4, 0, pan=-.1)
    for b in range(0, 24, 2): s.drum(b, 1, {'O': 'x...............'}, .45, send=1.5)
    s.drum(12, 12, {'d': '......-.........|..........-.-...'}, .3, send=1.4, every=2); s.drum(0, 24, {'g': 'x' + '.' * 63}, .22, every=8)
    s.drum(0, 24, {'O': 'x.......-..x....', 'k': '....-.......-.-.'}, .45, 1); s.line(brass, 0, 'D3:4 | C3:4 | Bb2:4 | A2:4 | G2:4 | F2:4 | A2:4 | D3:4 |' * 3, .3, 0, lay=1); return s.finish(.8, 64)
def keep(): # Storm Keep: driving low strings against drums and rain
    s = Song('keep', 138, 40, 4, 1.9, .20); A = 'D3+F3+A3 | D3+F3+A3 | Bb2+D3+F3 | C3+E3+G3 | D3+F3+A3 | D3+F3+A3 | G2+Bb2+D3 | A2+C#3+E3'; B = 'Bb2+D3+F3 | C3+E3+G3 | D3+F3+A3 | F3+A3+C4 | Bb2+D3+F3 | G2+Bb2+D3 | A2+E3+A3 | A2+C#3+E3'
    og = "0! 0 2 0 1 0 2 0 0! 0 2 1 0 2 1 0"; og2 = "0! 0 0 2 0! 0 0 1 0! 0 2 0 0! 1 0 2"
    s.arp(spic, 0, 'D3+F3+A3 | D3+F3+A3 | D3+F3+A3 | D3+F3+A3', og, .25, -1, .55, pan=-.3)
    for b, q, o in ((4, A, og), (12, A, og), (20, B, og2), (32, A, og)): s.arp(spic, b, q, o, .25, -1, .62, pan=-.3); s.arp(spic, b, q, o, .25, 0, .40, pan=.35); s.arp(bassp, b, q, "0 . . 0 . . 0 .", .5, -1, .8, send=.3)
    s.arp(spic, 28, 'D3+F3+A3 | D3+F3+A3 | Bb2+D3+F3 | A2+C#3+E3', '0! . . . . . 0 0 0! . . . 0 . 0 0', .25, -1, .7); s.line(flute, 28, 'A5:2 G5:.5 F5:.5 E5:1 | D5:3 C5:1 | D5:1.5 F5:.5 E5:1 D5:1 | C#5:4', .55, 0, pan=.2, send=1.8)
    s.line(brass, 4, 'D3:3 F3:1 | D3:4 | Bb2:3 D3:1 | C3:4 | D3:3 A3:1 | F3:4 | G3:2 Bb3:2 | A3:4', .5, 0, pan=.25); s.line(fiddle, 12, THEME, .5, 12, pan=.1, send=1.2); s.line(strings, 12, THEME, .55, 0, pan=-.2); s.line(brass, 20, 'F4:1.5 F4:.5 D4:2 | G4:1.5 E4:.5 C4:2 | A4:1.5 F4:.5 D4:1 E4:1 | F4:4 | F4:1.5 G4:.5 F4:1 D4:1 | Bb3:1.5 D4:.5 G4:2 | A4:3 G4:1 | E4:2 C#4:2', .62, 0, pan=.2); s.line(strings, 32, THEME, .6, 12, pan=-.1); s.line(brass, 32, THEME, .5, 0, pan=.25); s.chords(strings, 20, B, v=.42, pan=-.3)
    D = {'O': 'X.....x...x.....', 'o': '...x..x....x..x.', 's': '....x.......x..-', 'k': 'x.-.x.-.x.-.x.-.'}; s.drum(0, 4, {'O': 'X.......x.......', 'k': 'x.-.x.-.x.-.x.-.'}, .7); s.drum(4, 23, D, .72); s.drum(27, 1, {'o': 'x.x.xxx.x.xxxxxx', 'O': 'X...............'}, .8); s.drum(28, 4, {'O': 'X..........x....', 'd': '......-...-.x.-.'}, .7); s.drum(32, 7, D, .76); s.drum(39, 1, {'o': 'x.xxx.xxx.xxxxxx', 'O': 'X...X...X.X.X.X.'}, .85); s.drum(4, 36, {'c': 'x' + '.' * 127}, .4, every=8)
    s.drum(0, 40, {'s': 'X-xxX-xxX-xxXxxx', 'O': 'X..X..X.X..X..X.', 'h': 'x-x-x-x-x-x-x-x-'}, .62, 1)
    for b, q in ((4, A), (12, A), (20, B), (32, A)): s.chords(choir, b, q.replace('2', '3').replace('3+', '3+') if 0 else q, v=.55, tr=12, lay=1); s.arp(brass, b, q, "0! . . 0 . . 0 . 0! . . 0 . 0 0 .", .25, 0, .5, lay=1, pan=-.2)
    s.line(brass, 28, 'D4:.5 -:.5 D4:.5 -:.5 F4:1 E4:1 | D4:4 | Bb3:.5 -:.5 D4:.5 -:.5 F4:2 | E4:2 C#4:2', .6, 0, lay=1); return s.finish()
def hush(): # The Hush: held breath, glass, a slow heart
    s = Song('hush', 84, 24, 4, 3.6, .42, 5200); A = 'F#2+C#3+A3 | D2+A2+F#3 | E2+B2+G#3 | C#2+G#2+E#3 | F#2+C#3+A3 | B2+F#3+D4 | D2+A2+F#3 | C#2+G#2+E#3'
    for b in (0, 8, 16): s.chords(choiro, b, A, v=.36, tr=12, pan=-.2, send=1.3); s.chords(strings, b, A, v=.30, pan=.25)
    M = 'C#5:2 A4:1 B4:1 | A4:3 F#4:1 | G#4:2 B4:1 E5:1 | C#5:4 | C#5:1 D5:1 C#5:1 A4:1 | B4:2 F#5:2 | F#5:1 E5:1 D5:1 A4:1 | G#4:3 E#4:1'; s.line(glass, 0, M, .55, 12, pan=.3, send=1.8); s.arp(harp, 4, A.split('|', 4)[4] + ' | ' + A + ' | ' + ' | '.join(A.split('|')[:0] or A.split('|')) if 0 else A, "0 1 2 0' 1' 0' 2 1", .5, 1, .42, pan=-.35); s.arp(harp, 8, A, "0 1 2 0' 1' 2' 0' 2", .5, 1, .46, pan=-.35); s.line(flute, 8, M, .42, 0, pan=.2, send=1.8); s.arp(harp, 16, A, "0 2 1' 2 0' 1' 2' 1'", .5, 1, .46, pan=-.35); s.line(glass, 16, M, .5, 12, pan=.35, send=1.8); s.line(fiddle, 16, 'A4:4 | F#4:4 | B4:4 | G#4:4 | A4:2 C#5:2 | D5:4 | A4:4 | C#5:2 E#4:2', .28, 0, pan=.05, send=1.7)
    s.drum(0, 24, {'O': 'x..-............|x..-......-.....'}, .62, send=1.2, every=2); s.drum(4, 20, {'d': '........-.......|....-.....-.-...', 'k': '..............-.|......-.........'}, .42, send=1.6, every=2); s.drum(8, 16, {'z': '..-...-...-...-.'}, .3); s.arp(sub, 0, A + '|' + A + '|' + A, "0 . . 0 . . . .", .5, 0, .5, send=.2)
    s.drum(0, 24, {'O': 'x..x....x..x.x..', 'z': 'x-x-x-x-x-x-x-x-', 'd': '....x..-....x.-x'}, .62, 1); [s.arp(spic, b, A, "0! 1 2 1 0' 1 2 1 0! 1 2 1 0' 2 1 2", .25, 1, .42, lay=1, pan=-.25) for b in (0, 8, 16)]; [s.line(bell, b, 'F#4:4 | -:4 | E4:4 | C#4:4 | F#4:4 | B4:4 | -:4 | C#4:4', .4, 0, lay=1, pan=.3) for b in (0, 8, 16)]; return s.finish(.9)
def eaves(): # Five Eaves: moon on water, koto and bamboo, then the drums walk in
    s = Song('eaves', 112, 32, 4, 2.4, .28, 5000); A = 'A2+E3+A3 | A2+E3+B3 | F2+C3+A3 | E2+B2+E3 | A2+E3+A3 | D3+A3+E4 | F2+C3+A3 | E2+B2+E3'; B = 'D3+A3+F4 | E3+B3+E4 | A2+E3+C4 | A2+E3+B3 | D3+A3+F4 | F2+C3+A3 | E2+B2+E3 | E2+B2+E3'
    M = 'E5:1 F5:.5 E5:.5 C5:1 B4:1 | A4:2.5 B4:.5 C5:1 | E5:1 C5:.5 B4:.5 A4:1 F4:1 | E4:3 -:1 | A4:.5 B4:.5 C5:1 E5:1 F5:1 | E5:1.5 F5:.5 A5:2 | F5:.5 E5:.5 C5:1 B4:1 A4:1 | B4:3 -:1'; N = 'A5:2 F5:1 E5:1 | E5:1.5 B4:.5 E5:2 | C5:1 E5:1 A5:1.5 F5:.5 | E5:4 | F5:1 A5:1 F5:.5 E5:.5 C5:1 | A4:1 C5:1 F5:2 | E5:1 F5:.5 E5:.5 B4:1 C5:1 | B4:4'
    s.arp(koto, 0, A, "0! 1 2 1 0' 2 1 2", .5, 0, .5, pan=-.3); s.line(sham, 0, M, .5, 0, pan=.3); s.arp(koto, 8, A, "0! 1 2 0' 1' 0' 2 1", .5, 0, .5, pan=-.3); s.line(flute, 8, M, .55, 0, pan=.15, send=1.5); s.arp(koto, 16, B, "0! 2 1 2 0' 2 1 2", .5, 0, .5, pan=-.3); s.line(flute, 16, N, .55, 0, pan=.15, send=1.5); s.chords(strings, 16, B, v=.36, pan=-.1); s.arp(koto, 24, A, "0! 1 2 1 0' 2 1 2 0! 1' 2 1' 0' 2 1' 2", .25, 0, .42, pan=-.3); s.line(sham, 24, M, .55, 0, pan=.35); s.line(flute, 24, M, .4, 0, pan=0, send=1.6); s.chords(strings, 24, A, v=.32, pan=-.1); s.arp(bassp, 0, A + '|' + A + '|' + B + '|' + A, "0 . . 0 0 . . .", .5, 0, .7, send=.3)
    s.drum(0, 8, {'k': '....-.......-...', 'O': 'x...............'}, .5); s.drum(8, 24, {'O': 'x.....x.........', 'd': '....x.....-.x...', 'k': '..-...-...-...-.', 's': '............-..-'}, .6); s.drum(15, 1, {'d': '........x.x.xxxx'}, .6); s.drum(23, 1, {'o': '........x.x.xxxx'}, .7); s.drum(0, 32, {'a': '-' + '.' * 63}, .3, every=4)
    s.drum(0, 32, {'O': 'X..x..x.X..x..x.', 's': '....X..-....X.xx', 'h': 'x.x-x.x-x.x-x.x-'}, .66, 1); [s.arp(spic, b, q, "0! 0 2 0 1 0 2 0 0! 0 2 1 0 2 1 0", .25, 0, .46, lay=1, pan=.3) for b, q in ((0, A), (8, A), (16, B), (24, A))]; [s.line(brass, b, 'A3:4 | A3:2 B3:2 | C4:4 | B3:4 | A3:4 | D4:4 | C4:4 | B3:4', .4, 0, lay=1, pan=-.2) for b in (0, 8, 24)]; s.line(brass, 16, 'D4:4 | E4:4 | C4:4 | B3:4 | D4:4 | C4:4 | B3:4 | E4:4', .45, 0, lay=1, pan=-.2); return s.finish()
def killpit(): # Kill Pit: mud, stomps, a twanging jaw, one mean banjo
    s = Song('killpit', 116, 32, 4, .9, .14, 3800); R = 'E2+B2+E3 | E2+B2+E3 | G2+D3+G3 | A2+E3+A3 | E2+B2+E3 | E2+B2+E3 | C3+G3+C4 | B2+F#3+B3'
    rif = 'E3:.5 E3:.25 G3:.25 A3:.5 Bb3:.25 A3:.25 G3:.5 E3:.5 D3:.5 E3:.5 | E3:.5 E3:.25 G3:.25 A3:.5 B3:.5 D4:.5 B3:.5 A3:.5 G3:.5 | G3:.5 G3:.25 Bb3:.25 B3:.5 D4:.5 E4:.5 D4:.5 B3:.5 G3:.5 | A3:.5 A3:.25 C4:.25 A3:.5 G3:.5 E3:.5 G3:.5 A3:1'; rif2 = 'E3:.5 E3:.25 G3:.25 A3:.5 Bb3:.25 A3:.25 G3:.5 E3:.5 D3:.5 E3:.5 | E4:.5 D4:.25 B3:.25 A3:.5 G3:.5 E3:.5 D3:.5 E3:1 | C4:.5 C4:.25 E4:.25 G4:.5 E4:.5 C4:.5 G3:.5 C4:1 | B3:.5 B3:.25 D#4:.25 F#4:.5 D#4:.5 B3:.5 A3:.5 F#3:1'
    F = 'E5:1.5 D5:.5 B4:1 G4:.5 A4:.5 | B4:2 E4:2 | D5:1 E5:.5 D5:.5 B4:1 G4:1 | A4:3 G4:.5 A4:.5 | B4:1.5 D5:.5 E5:1 G5:.5 E5:.5 | D5:1 B4:.5 A4:.5 G4:1 E4:1 | G4:1.5 E4:.5 C5:2 | B4:1 D#5:1 F#5:2'
    for b in (0, 8, 16, 24): s.line(banjo, b, rif, .75, 0, pan=-.3, send=.6); s.line(banjo, b + 4, rif2, .75, 0, pan=-.3, send=.6)
    s.arp(bassp, 0, '|'.join([R] * 4), "0! . . 0 . 0 1 .", .5, 0, .85, send=.2); s.line(jaw, 0, ('E2:1 E2:.5 E2:.5 E2:1 E2:1 | ' * 2 + 'G2:1 G2:.5 G2:.5 G2:1 G2:1 | A2:1 A2:.5 A2:.5 A2:2 | ') * 8, .55, 0, pan=.35, send=.5); s.line(fiddle, 8, F, .55, 0, pan=.2); s.line(fiddle, 24, F, .6, 0, pan=.25); s.line(fiddle, 24, F, .45, -12, pan=-.1); s.line(gurdy, 16, 'E3+B3:16 | E3+B3:8 | C3+G3:4 | B2+F#3:4', .55, 0, pan=-.1); s.line(fiddle, 16, 'E4:.5 G4:.5 A4:.5 Bb4:.5 A4:1 G4:1 | E4:3 D4:1 | G4:.5 B4:.5 D5:1 B4:1 G4:1 | A4:4 | E5:1 D5:1 Bb4:1 A4:1 | G4:2 E4:2 | C5:1 E5:1 G5:1 E5:1 | D#5:2 B4:2', .5, 0, pan=.2)
    D = {'b': 'X.......x.x.....', 'S': '....x.......x...', 'K': '..x...x-..x...x-', 'k': '-.......-.....-.'}; s.drum(0, 32, D, .8, send=.5); [s.drum(b, 1, {'o': '........x.xxx.xx'}, .7) for b in (7, 15, 23, 31)]
    s.drum(0, 32, {'b': 'X..x..x.X..x.x..', 'O': 'X.......X.......', 'S': '....X..-....X.-x', 'h': 'x-x-x-x-x-x-x-x-', 'A': '......x.......x.'}, .7, 1); [s.line(brass, b, 'E3:.5 -:.5 E3:.5 -:1.5 G3:.5 E3:.5 | E3:.5 -:3.5 | G3:.5 -:.5 G3:.5 -:1.5 B3:.5 G3:.5 | A3:.5 -:3.5 | E3:.5 -:.5 E3:.5 -:1.5 G3:.5 E3:.5 | E3:.5 -:3.5 | C3:1 E3:1 G3:2 | B3:2 F#3:2', .6, 0, lay=1, pan=.15) for b in (0, 8, 16, 24)]; [s.line(banjo, b, 'E4:.25 G4:.25 B4:.25 G4:.25 ' * 32, .4, 0, lay=1, pan=.45, send=.4) for b in (0, 8, 16, 24)] if 0 else None; s.line(gurdy, 0, 'E2+E3+B3:32 | ' * 4, .4, 0, lay=1); return s.finish()
def gorge(): # Gorge Rig: work song in six, hammers on iron, wind in the ropes
    s = Song('gorge', 132 * 1.5 / 1.5, 44, 3, 2.2, .24, 5200); A = 'G2+D3+B3 | G2+D3+B3 | F2+C3+A3 | F2+C3+A3 | C3+G3+E4 | C3+G3+E4 | D3+A3+F4 | D3+A3+D4'; B = 'E2+B2+G3 | E2+B2+G3 | C3+G3+E4 | C3+G3+E4 | G2+D3+B3 | G2+D3+B3 | F2+C3+A3 | D3+A3+F#4'
    M = 'G4:1 B4:.5 D5:1 B4:.5 | C5:1 B4:.5 A4:.5 G4:1 | A4:1 C5:.5 F5:1 C5:.5 | A4:2.5 G4:.5 | E5:1 D5:.5 C5:1 E5:.5 | G5:1 E5:.5 D5:.5 C5:1 | D5:1 A4:.5 F4:.5 A4:1 | D5:3'; N = 'E5:1.5 D5:.5 B4:1 | G4:1.5 A4:.5 B4:1 | C5:1.5 E5:.5 G5:1 | E5:3 | D5:1.5 B4:.5 G4:1 | B4:1 D5:1 G5:1 | F5:1.5 E5:.5 C5:1 | D5:1.5 F#4:.5 A4:1'
    s.line(gurdy, 0, 'G2+D3:12', .5, 0); pb = [(4, A), (12, A), (20, B), (28, A), (36, B)]
    for b, q in pb: s.arp(banjo if 0 else pluck, b, q, "0! 1 2 0' 2 1", .5, 0, .55, pan=-.3); s.arp(bassp, b, q, "0 . . 1 . .", .5, 0, .75, send=.3)
    s.line(fiddle, 4, M, .55, 0, pan=.2); s.line(flute, 12, M, .5, 0, pan=-.1, send=1.4); s.line(fiddle, 12, M, .42, -12, pan=.25); s.line(brass, 20, N, .5, -12, pan=.2); s.line(strings, 20, N, .5, 0, pan=-.2); s.line(fiddle, 28, M, .55, 0, pan=.25); s.line(flute, 28, M, .45, 12, pan=-.2, send=1.5); s.line(strings, 36, N, .55, 0, pan=-.1); s.line(fiddle, 36, N, .5, 0, pan=.25); [s.chords(strings, b, q, v=.34, pan=-.25) for b, q in pb[2:]]
    s.drum(0, 44, {'O': 'x.....x.....', 'A': '........-...'}, .62); s.drum(4, 40, {'d': '....x.....x.', 'K': 'x.-.-.x.-.-.', 'a': '............|....-.......'[:12]}, .6); s.drum(4, 40, {'a': '....x.......|............'}, .42, every=2); [s.drum(b, 1, {'o': 'x.x.xxx.xxxx'}, .7) for b in (11, 19, 27, 35, 43)]
    s.drum(0, 44, {'O': 'X..x..X..x..', 's': '...X..-..X.x', 'h': 'x-xx-xx-xx-x', 'A': 'x.....-.....'}, .66, 1); [s.arp(spic, b, q, "0! 0 1 0 2 0 0! 0 1 0 2 1", .25, 0, .46, lay=1, pan=.3) for b, q in pb]; [s.chords(brass, b, q, d=2.4, v=.34, lay=1, pan=-.2) for b, q in pb]; [s.chords(choir, b, q, v=.36, lay=1, tr=12) for b, q in pb[2:]]; return s.finish()
def falls(): # Great Falls: the king's hall, organ and brass over white water
    s = Song('falls', 126, 36, 4, 2.8, .28, 5600); A = 'C3+Eb3+G3 | Ab2+C3+Eb3 | Bb2+D3+F3 | G2+B2+D3 | C3+Eb3+G3 | F2+Ab2+C3 | G2+C3+Eb3 | G2+B2+F3'; B = 'Ab2+C3+Eb3 | Bb2+D3+F3 | Eb3+G3+Bb3 | C3+Eb3+G3 | F2+Ab2+C3 | Bb2+D3+F3 | G2+B2+D3 | G2+B2+F3'
    M = 'C5:1.5 G4:.5 Eb5:1 D5:.5 C5:.5 | Eb5:1.5 C5:.5 Ab4:2 | D5:1.5 Bb4:.5 F5:1 Eb5:.5 D5:.5 | B4:3 G4:1 | C5:1 D5:.5 Eb5:.5 G5:2 | F5:1.5 Eb5:.5 C5:1 Ab4:1 | G4:1 C5:1 Eb5:1 D5:.5 C5:.5 | D5:2 B4:2'; N = 'Eb5:2 C5:1 Ab4:1 | F5:2 D5:1 Bb4:1 | G5:1.5 F5:.5 Eb5:2 | G5:1 Eb5:1 C5:2 | Ab5:1.5 G5:.5 F5:1 Eb5:1 | F5:1.5 Eb5:.5 D5:1 Bb4:1 | D5:1 Eb5:.5 D5:.5 B4:1 G4:1 | B4:2 D5:2'
    s.line(organ, 0, 'C2+C3+G3+C4+Eb4:4 | Ab1+Ab2+Eb3+C4:4 | F2+F3+Ab3+C4:4 | G1+G2+D3+B3:4', .7, 0, send=1.4)
    pb = [(4, A), (12, A), (20, B), (28, A)]
    for b, q in pb: s.arp(harpsi, b, q, "0! 1 2 1 0' 1 2 1 0! 1 2 0' 1' 0' 2 1", .25, 1, .42, pan=-.3); s.arp(bassp, b, q, "0 . 0 . 0 . 0 0", .5, 0, .75, send=.3); s.chords(organ, b, q, v=.34, pan=.1)
    s.line(brass, 4, M, .55, -12, pan=.2); s.line(strings, 12, M, .6, 0, pan=-.2); s.line(brass, 12, M, .5, -12, pan=.25); s.line(strings, 20, N, .6, 0, pan=-.15); s.line(flute, 20, N, .4, 0, pan=.3); s.chords(choir, 20, B, v=.5, tr=12); s.line(brass, 28, M, .62, 0, pan=.2); s.line(strings, 28, M, .55, 12, pan=-.25); s.chords(choir, 28, A, v=.5, tr=12)
    s.drum(0, 4, {'O': 'X...............', 'c': 'x...............'}, .7, send=1.2); s.drum(4, 32, {'O': 'X...x.....x.x...', 's': '....x..-....x.-.', 'd': '......-...-...x.'}, .72); [s.drum(b, 1, {'o': 'x..xx.x.x.xxxxxx'}, .75) for b in (3, 11, 19, 27, 35)]; s.drum(4, 32, {'c': 'x' + '.' * 127, 'g': 'x' + '.' * 127}, .4, every=8)
    s.drum(0, 36, {'O': 'X..xX..xX..xX.xx', 's': 'x-xXx-xXx-xXx-XX', 'a': '....x.......x...'}, .64, 1); [s.arp(spic, b, q, "0! 0 0 1 0 0 2 0 0! 0 0 1 2 1 0 1", .25, 0, .5, lay=1, pan=.3) for b, q in pb]; [s.arp(brass, b, q, "0! . . 0 . . 0 . 0! . 0 . 0 . 0 0", .25, 0, .46, lay=1, pan=-.2) for b, q in pb]; [s.line(bell, b, 'C5:4 | -:4 | Bb4:4 | G4:4 | C5:4 | -:4 | G4:4 | B4:4', .35, 0, lay=1, pan=.35) for b in (4, 12, 28)]; return s.finish()
if __name__ == '__main__':
    n = sys.argv[1]; L = globals()[n](); json.dump(dict(len=round(L, 6), pre=.12), open(f'{ROOT}/assets/snd/m_{n}.json', 'w'))
