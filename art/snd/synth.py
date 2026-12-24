"""A small studio in numbers: strings, drums, breath, throats, rooms. Everything heard in Parcombat is made here."""
import numpy as np, subprocess, os
from numba import njit
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
SR = 44100; TAU = 2 * np.pi; RS = np.random.RandomState
def T(d): return np.arange(int(round(d * SR))) / SR
def env(t, a, d, p=1.0): return np.clip(t / max(a, 1e-5), 0, 1) * np.exp(-np.maximum(t - a, 0) / d) ** p
def noise(n, seed=0): return RS(seed).uniform(-1, 1, n).astype(np.float64)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [max(lo, 12) / (SR / 2), min(hi, SR * .49) / (SR / 2)], 'band', output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR * .49) / (SR / 2), output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f / (SR / 2), 'high', output='sos'), x)
def drive(x, k): return np.tanh(x * k) / np.tanh(k)
def norm(x, p=.95): return x * (p / (np.abs(x).max() + 1e-9))
def fade(x, a=.002, b=.02):
    x = x.copy(); n = int(a * SR); m = min(len(x), int(b * SR)); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m) ** 1.5; return x
def pad(x, n): return x[:n] if len(x) >= n else np.concatenate([x, np.zeros(n - len(x))])
def mix(*ps): # (signal, gain, at seconds)
    n = max(len(s) + int(a * SR) for s, g, a in ps); o = np.zeros(n)
    for s, g, a in ps:
        i = int(a * SR); q = s * g; m = min(300, len(q)); q[-m:] = q[-m:] * np.linspace(1, 0, m); o[i:i + len(s)] += q
    return o
def sweep(f0, f1, d, tau, dur): t = T(dur); f = f1 + (f0 - f1) * np.exp(-t / tau); return np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / d)
@njit(cache=True)
def svf(x, f, q): # filter whose cutoff moves
    lo = 0.0; b = 0.0; out = np.zeros((2, len(x)))
    for i in range(len(x)):
        for _ in range(2): g = 2 * np.sin(np.pi * min(f[i], 9000) / (SR * 2)); hi = x[i] - lo - q * b; b += g * hi; lo += g * b
        out[0, i] = lo; out[1, i] = b
    return out
def modes(fs, ds, gs, dur, seed=0, bend=0.0): # struck solid: a handful of dying tones
    t = T(dur); r = RS(seed); o = np.zeros(len(t))
    for f, d, g in zip(fs, ds, gs): o += g * np.sin(TAU * f * (t + bend * np.exp(-t * 40)) + r.uniform(0, 6)) * np.exp(-t / d)
    return o
_ir = {}
def room(size=1.2, bright=5000, pre=.01, seed=1, dens=1):
    k = (size, bright, pre, seed)
    if k not in _ir:
        t = T(size * 1.6); x = np.stack([noise(len(t), seed), noise(len(t), seed + 1)]); e = np.exp(-t * 6.9 / size) * np.clip(t / .012, 0, 1)
        y = np.stack([lp(q, bright) * e * .6 + lp(q, bright * .3) * np.exp(-t * 5.0 / size) * .5 for q in x]); r = RS(seed + 5)
        for i in range(10): j = int((.007 + r.uniform(0, .06)) * SR); y[i % 2, j] += r.choice([-1, 1]) * 6 * (1 - i / 14)
        y = np.concatenate([np.zeros((2, int(pre * SR))), y], 1); _ir[k] = y / np.sqrt((y ** 2).sum(1).mean())
    return _ir[k]
def verb(x, size=1.2, wet=.2, bright=5000, pre=.01, tail=True):
    h = room(size, bright, pre); x2 = np.stack([x, x]) if x.ndim == 1 else x; w = np.stack([fftconvolve(x2[i], h[i]) for i in (0, 1)]); n = w.shape[1] if tail else x2.shape[1]; o = w[:, :n] * wet; o[:, :min(n, x2.shape[1])] += x2[:, :n]; return o
def save(x, path, kbps=96, mono=False, vbr=None):
    os.makedirs(os.path.dirname(path), exist_ok=True); x = np.atleast_2d(x); x = x.mean(0, keepdims=True) if mono and len(x) > 1 else x; p = (np.clip(x.T, -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', str(len(x)), '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', '-ar', '44100', path], input=p, check=True)

# ------------------------------------------------ throats
VOW = {'a': (800, 1250, 2600, 3500), 'o': (480, 860, 2450, 3300), 'u': (340, 760, 2300, 3200), 'e': (520, 1800, 2550, 3500), 'i': (310, 2200, 2950, 3600), 'A': (680, 1080, 2500, 3400), 'E': (620, 1650, 2550, 3500), 'O': (580, 900, 2450, 3300), 'U': (440, 1080, 2300, 3300), 'm': (260, 950, 2200, 3000)}
@njit(cache=True)
def reson(x, f, bw):
    y1 = 0.0; y2 = 0.0; o = np.zeros(len(x))
    for i in range(len(x)):
        r = np.exp(-np.pi * bw[i] / SR); c = -r * r; b = 2 * r * np.cos(2 * np.pi * f[i] / SR); a = 1 - b - c; y = a * x[i] + b * y1 + c * y2; y2 = y1; y1 = y; o[i] = y
    return o
def voice(path, dur, f0, v, size=1.0, breath=.12, rough=.15, tense=.5, seed=0, amp=None, vib=0.0):
    """path: [(t 0..1, pitch multiplier)], v: [(t, vowel letter)], amp: [(t, level)]"""
    n = int(dur * SR); u = np.linspace(0, 1, n); r = RS(seed); f = f0 * np.interp(u, *zip(*path)); jt = lp(r.uniform(-1, 1, n), 28) * 22; jt2 = lp(r.uniform(-1, 1, n), 9) * 40; t = np.arange(n) / SR
    f = f * (1 + .012 * jt * (1 + rough * 5) + .010 * jt2 + vib * np.sin(TAU * 5.4 * t) * np.clip(t * 4 - .6, 0, 1)); ph = np.cumsum(f) / SR; q = ph % 1; oq = .62 - .24 * tense # open part of each beat of the cords
    g = np.where(q < oq, np.sin(np.pi * np.clip(q / oq, 0, 1) ** 1.6) ** 1.0, 0); src = np.diff(np.concatenate([[0], g])) * (SR / f0 / 10); src *= 1 + rough * .9 * np.sin(np.pi * ph + .4) * (1 + .5 * jt2); src = src + rough * .35 * noise(n, seed + 1) * g * (1 + rough)
    a = np.interp(u, *zip(*(amp or [(0, 0), (.06, 1), (.6, .8), (1, 0)]))); nz = noise(n, seed + 2); x = src * a + breath * hp(nz, 900) * a * (.5 + .5 * g) * 1.3; o = np.zeros(n); ks = [k for k, _ in v]; w = np.exp(-np.arange(-900, 901) ** 2 / (2 * 380.0 ** 2)); w /= w.sum()
    for i, (gain, bw) in enumerate(((1, 80), (.72, 105), (.42, 150), (.22, 230))):
        F = np.interp(u, ks, [VOW[c][i] for _, c in v]); F = np.convolve(np.pad(F, 900, 'edge'), w, 'valid') / size; o += reson(x, F, np.full(n, bw * (1 + breath) * 1.1)) * gain * (1 if i % 2 == 0 else -1)
    sub = lp(src * a, 260) * .10; o = o / (np.sqrt((o ** 2).mean()) + 1e-9) * .18 + sub * .25; o = drive(o * 1.7, 1 + tense * 1.6 + rough); return fade(o, .003, .03)
