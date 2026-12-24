"""Painter: every surface is a chart (a rectangle of texels that knows its metres and its place in space).
A painter takes the chart `c` and returns an M: colour (sRGB 0..1), height (metres), roughness, metal, glow.
c.u c.v 0..1, c.x c.y metres along the chart, c.P place in space, c.w c.h size in metres."""
import numpy as np
from .noise import fbm, voronoi, rnd

TAU = np.pi * 2


def rgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)


def ss(a, b, x):
    t = np.clip((x - a) / (b - a + 1e-12), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    t = np.asarray(t, np.float32)
    if np.ndim(a) == 1 or np.ndim(b) == 1 or (np.ndim(a) == 3 and a.shape[-1] == 3):
        if t.ndim == 2:
            t = t[..., None]
    return a * (1 - t) + b * t


class M:
    def __init__(s, c, col, h=0.0, rough=0.8, metal=0.0, glow=0.0, kind=0.0):
        sh = c.u.shape
        s.col = np.broadcast_to(np.asarray(col, np.float32), sh + (3,)).copy()
        s.h = np.broadcast_to(np.asarray(h, np.float32), sh).copy()
        s.rough = np.broadcast_to(np.asarray(rough, np.float32), sh).copy()
        s.metal = np.broadcast_to(np.asarray(metal, np.float32), sh).copy()
        s.glow = np.broadcast_to(np.asarray(glow, np.float32), sh).copy()
        # kind: 0 plain, 0.5 cloth (soft edge light), 1 skin (light bleeds round)
        s.kind = np.broadcast_to(np.asarray(kind, np.float32), sh).copy()

    def over(s, o, m, lift=0.0):
        """Lay material o over this one where mask m is 1. lift: it sits that much higher."""
        m = np.asarray(m, np.float32)
        s.col = mix(s.col, o.col, m)
        s.h = s.h * (1 - m) + (o.h + lift) * m
        for k in ('rough', 'metal', 'glow', 'kind'):
            setattr(s, k, getattr(s, k) * (1 - m) + getattr(o, k) * m)
        return s

    def tint(s, col, m=1.0):
        """Multiply by a colour (or a field) where m."""
        m = np.broadcast_to(np.asarray(m, np.float32), s.h.shape)
        if np.ndim(col) == 2:                       # a field of brightness
            s.col *= (1 - m + col * m)[..., None]
        else:
            s.col *= mix(np.ones(3, np.float32), col if np.ndim(col) else np.full(3, col, np.float32), m)
        return s

    def paint(s, col, m):
        s.col = mix(s.col, col, m)
        return s

    def dent(s, h):
        s.h += h
        return s


def shade(col, k):
    """k 0..2 around 1: darker or lighter, keeping the hue alive."""
    k = np.asarray(k, np.float32)
    if k.ndim == 2:
        k = k[..., None]
    c = np.asarray(col, np.float32)
    return np.clip(np.where(k < 1, c * k, c + (1 - c) * (k - 1) * 0.6), 0, 1)


# ---------- base materials ----------

def cloth(c, col, thread=0.0042, weave='plain', soft=0.35, wear=0.25, seed=1, rough=0.88, fold=0.0, folddir=(3, 14)):
    """Woven cloth: real threads over and under, uneven dye, thin places."""
    x, y = c.x / thread, c.y / thread
    wob = fbm(c.P, 9, 3, seed) * 0.6
    x = x + wob; y = y + wob * 0.7
    if weave == 'twill':
        a = np.sin((x + y) * TAU / 2) * 0.5 + 0.5
        th = a * (0.75 + 0.25 * np.cos((x - y) * TAU))
    elif weave == 'knit':
        yy = y + 0.35 * np.abs(((x) % 2) - 1)
        th = np.abs(np.sin(yy * np.pi)) ** 0.7 * (0.55 + 0.45 * np.abs(np.sin(x * np.pi / 1)))
    elif weave == 'canvas':
        i = (np.floor(x) + np.floor(y)) % 2
        th = np.where(i > 0, np.abs(np.sin(x * np.pi)), np.abs(np.sin(y * np.pi))) ** 0.6
    else:
        i = (np.floor(x) + np.floor(y)) % 2
        wx = np.abs(np.sin(x * np.pi)) ** 0.8; wy = np.abs(np.sin(y * np.pi)) ** 0.8
        th = np.where(i > 0, wx * (0.7 + 0.3 * wy), wy * (0.7 + 0.3 * wx))
    big = fbm(c.P, 5, 4, seed + 3)
    mid = fbm(c.P, 26, 3, seed + 5)
    slub = fbm(np.stack([c.x * 0.15, c.y * 6, c.x * 0], -1), 40, 2, seed + 7)
    k = 0.72 + 0.34 * th + big * 0.13 + mid * 0.07 + slub * 0.05
    col = shade(col, k)
    fade = ss(0.15, 0.75, fbm(c.P, 7, 4, seed + 9)) * wear
    col = mix(col, shade(np.asarray(col), 1.45), fade)
    h = th * thread * 0.16 * (1 - soft * 0.5) + mid * 0.0006
    m = M(c, col, h, rough + 0.06 * (1 - th), 0, 0, 0.5)
    if fold:
        m.h += folds(c, fold, folddir, seed + 11)
    return m


def folds(c, amp, freq=(3, 14), seed=0, warp=0.5):
    """Hanging folds: long soft ridges down the chart (freq per metre across, along)."""
    q = np.stack([c.P[..., 0] * freq[1], c.P[..., 1] * freq[0], c.P[..., 2] * freq[1]], -1)
    q = q + warp * fbm(c.P, 4, 2, seed + 40)[..., None]
    a = fbm(q, 1, 2, seed)
    b = fbm(q * 2.1, 1, 2, seed + 5)
    return amp * 1.7 * (np.sin(a * 5.5) * 0.7 + b * 0.5)


def creases(c, amp, at, width=0.05, freq=55, seed=0):
    """Bunched creases across the chart round v = at (elbows, knees, waists)."""
    d = np.exp(-((c.v - at) / width) ** 2)
    wob = fbm(c.P, 14, 2, seed) * 1.4
    return amp * d * np.sin(c.y * freq * 2 + wob * 3)


def leather(c, col, grain=0.0065, wear=0.45, seed=2, rough=0.55, crack=0.5, polish=0.0):
    """Worn leather: pebbled skin, creases, pale rubbed places, darker pores."""
    f1, f2, cid = voronoi(c.P, 1 / grain, seed)
    peb = ss(0.02, 0.35, f2 - f1)
    big = fbm(c.P, 6, 4, seed + 3)
    # creases: short, following one another across the hide, gathered in places
    q = c.P * np.array([1, 1.9, 1], np.float32); f3, f4, _ = voronoi(q + .010 * np.stack([fbm(q, 24, 3, seed + 4 + i) for i in range(3)], -1), 21, seed + 14)
    cr = ss(0.10, 0.01, f4 - f3) * ss(-.02, 0.42, fbm(c.P, 5.5, 3, seed + 15)) * crack
    k = 0.8 + 0.16 * peb + 0.2 * big - 0.30 * cr + (cid - 0.5) * 0.06
    base = shade(col, k)
    rub = ss(0.12, 0.62, fbm(c.P, 9, 5, seed + 8) + big * 0.4) * wear
    warm = np.clip(np.asarray(col) * 1.5 + 0.07, 0, 1)
    base = mix(base, warm, rub * 0.55)
    h = peb * 0.00045 - cr * 0.0013 + big * 0.0008
    return M(c, base, h, np.clip(rough + 0.13 * (1 - peb) - rub * 0.12 + big * 0.06 - polish, 0.15, 1), 0, 0, 0.12)


def iron(c, col='#6d7076', wear=0.5, rust=0.12, seed=3, rough=0.38, scratch=0.7, dents=0.5, brushed=0.0, dirt=0.4):
    """Beaten, scratched metal: hammer marks, long scratches, dark in the pits, a little rust."""
    if isinstance(col, str):
        col = rgb(col)
    big = fbm(c.P, 8, 4, seed)
    f1, _, _ = voronoi(c.P, 48, seed + 1)
    ham = f1 * f1
    s1 = _scratch(c, 34, 0.55, seed + 2) + _scratch(c, 60, -0.9, seed + 3) * 0.7 + _scratch(c, 90, 0.15, seed + 4) * 0.5
    s1 = np.clip(s1, 0, 1) * scratch
    br = fbm(np.stack([c.x * 160, c.y * 5, c.x * 0], -1), 1, 2, seed + 6) * brushed
    grime = ss(-0.05, 0.6, fbm(c.P, 13, 5, seed + 7)) * dirt
    k = 0.86 + big * 0.16 + br * 0.12 + s1 * 0.35 - grime * 0.42
    base = shade(col, k)
    ru = ss(0.32, 0.62, fbm(c.P, 11, 5, seed + 9)) * rust
    base = mix(base, mix(rgb('#5a2f1a'), rgb('#8a4d28'), ss(-0.3, 0.4, fbm(c.P, 60, 3, seed + 10))), ru)
    h = -ham * 0.0011 * dents - s1 * 0.0003 + ru * 0.0004
    r = np.clip(rough + big * 0.08 + grime * 0.25 - s1 * 0.05 + br * 0.08 + ru * 0.4, 0.08, 1)
    return M(c, base, h, r, np.clip(1 - ru * 1.1 - grime * 0.25, 0, 1), 0, 0)


def gold(c, wear=0.35, seed=5, rough=0.3, col='#d8a648', dirt=0.55):
    m = iron(c, rgb(col), wear, 0.0, seed, rough, 0.5, 0.35, 0.0, dirt)
    m.col = mix(m.col, m.col * np.array([0.62, 0.42, 0.25], np.float32), ss(0.1, 0.7, fbm(c.P, 18, 4, seed + 20)) * dirt * 0.6)
    return m


def _scratch(c, dens, ang, seed):
    ca, sa = np.cos(ang), np.sin(ang)
    a = c.x * ca + c.y * sa; b = -c.x * sa + c.y * ca
    row = np.floor(b * dens * 6)
    f = np.abs(b * dens * 6 - row - 0.5)
    r = rnd(row, seed); r2 = rnd(row, seed + 1)
    seg = np.floor(a * 5 + r * 9)
    on = rnd(row * 57 + seg, seed + 2) > 0.80
    return np.where(on, ss(0.17 * (0.3 + r2), 0.0, f), 0).astype(np.float32)


def wood(c, col='#7a5434', ring=26, seed=6, rough=0.72, along='v', knots=0.5, wear=0.3, crack=0.6):
    """Timber with grain along the chart, knots, checks."""
    if isinstance(col, str):
        col = rgb(col)
    a, b = (c.x, c.y) if along == 'v' else (c.y, c.x)
    q = np.stack([a * 9, b * 0.9, a * 0 + seed], -1)
    w = fbm(q, 1, 3, seed)
    kn = np.zeros_like(w)
    if knots:
        g = np.stack([a * 6, b * 1.6, a * 0 + 3], -1)
        f1, _, cid = voronoi(g, 1, seed + 9, 0.8)
        kn = np.exp(-(f1 * 4.2) ** 2) * (cid > 0.55) * knots
    t = a * ring + w * 1.6 + kn * 3
    r = (t - np.floor(t))
    rings = np.where(r < 0.8, r / 0.8, (1 - r) / 0.2)
    fib = fbm(np.stack([a * 420, b * 9, a * 0], -1), 1, 3, seed + 2)
    big = fbm(c.P, 4, 3, seed + 3)
    ck = fbm(np.stack([a * 55, b * 1.7, a * 0 + 5], -1), 1, 3, seed + 4)
    ck = ss(0.50, 0.62, ck) * crack
    k = 1.06 - rings * 0.33 + fib * 0.16 + big * 0.14 - kn * 0.55 - ck * 0.75
    base = shade(col, k)
    base = mix(base, base * np.array([1.1, 0.95, 0.8]), rings)
    h = -rings * 0.0009 + fib * 0.0004 - ck * 0.004 + kn * 0.0012
    return M(c, base, h, np.clip(rough + fib * 0.08 - wear * 0.1, 0.2, 1), 0, 0, 0.1)


def straw(c, col='#8a7347', rows=0.017, reeds=0.0055, seed=7):
    """Radial straw hat: reeds down the chart, rows of binding thread across."""
    col = rgb(col) if isinstance(col, str) else col
    n = max(8, round(c.w / reeds))
    # reeds count constant per ring, so they fan out from the peak
    t = c.u * n + fbm(c.P, 12, 2, seed) * 0.4
    i = np.floor(t); f = t - i
    r = rnd(i, seed)
    reed = np.sqrt(np.clip(1 - (2 * f - 1) ** 2, 0, 1))
    streak = fbm(np.stack([t * 2.3, c.y * 4, t * 0], -1), 1, 3, seed + 2)
    row = c.y / rows; ri = np.floor(row); rf = np.abs(row - ri - 0.5)
    bind = ss(0.40, 0.5, rf)
    over = (i + ri) % 2
    brk = rnd(i * 13 + np.floor(c.y * 14 + r * 7), seed + 3)
    k = 0.62 + 0.42 * reed + (r - 0.5) * 0.42 + streak * 0.2 - (brk > 0.93) * 0.3
    base = shade(col, k)
    base = mix(base, base * np.array([0.72, 0.66, 0.55]), ss(0.1, 0.6, fbm(c.P, 9, 4, seed + 5)) * 0.7)
    base = mix(base, rgb('#2b2317'), bind * 0.72)
    h = reed * 0.0011 + over * 0.0008 * (1 - bind) + bind * 0.0006
    return M(c, base, h, 0.78 - 0.1 * reed, 0, 0, 0.2)


def scalp(k, c, az, el, front, low, col, hi, seed=0, ear=None):
    """Hair growing out of the skin of a head: fine strands of uneven length at the edge, two tones, a little relief. front: how far round it starts, low: how far down it goes, ear=(az, el) left bare."""
    from .noise import fbm
    a = np.abs(az); s = np.sign(az) * 3; u, v = a * .95 - el * .30, a * .30 + el * .95; n = fbm(np.stack([u * 80, v * 7, s], -1).astype(np.float32), 1, 3, seed); f = fbm(np.stack([u * 230, v * 15, s], -1).astype(np.float32), 1, 2, seed + 1); d = np.minimum(a - front, el - low - .05 * np.sin(a * 5))
    if ear: d = np.minimum(d, np.hypot((a - ear[0]) / .20, (el - ear[1]) / .24) * .3 - .20)
    w = ss(-.020, .050, d + .080 * n + .035 * f); m = np.clip(.42 + 1.0 * n + .8 * f, 0, 1)[..., None]; k.col = k.col * (1 - w[..., None]) + (rgb(col) * (1 - m) + rgb(hi) * m) * w[..., None]; k.h += w * (.0006 + .0010 * n + .0006 * f); k.rough = k.rough * (1 - w) + .62 * w; return k

def hair(c, col, hi=None, strand=0.004, seed=8, rough=0.50, clump=0.03, flow=0.0):
    """Hair combed down the chart: clumps, strands, a soft ring of shine painted in."""
    x = c.x + fbm(np.stack([c.x * 3, c.y * 2, c.x * 0], -1), 1.5, 2, seed) * 0.02 + flow * c.y
    q1 = np.stack([x / clump, c.y * 1.2, c.x * 0], -1); q2 = np.stack([x / strand, c.y * 3, c.x * 0], -1)
    cl = fbm(q1, 1, 2, seed + 1); st = fbm(q2, 1, 2, seed + 2)
    fine = fbm(np.stack([x / strand * 2.7, c.y * 5, c.x * 0], -1), 1, 2, seed + 3); part = ss(.10, .0, np.abs(cl + st * .35))     # deep partings between the clumps
    k = 0.90 + cl * 0.30 + st * 0.30 + fine * .16 - part * .30
    col = np.asarray(col)
    base = shade(col, k)
    if hi is not None:
        base = mix(base, hi, ss(0.15, 0.8, cl + st * 0.7) * 0.5)
    return M(c, base, cl * 0.0035 + st * 0.0014 + fine * .0005 - part * .0012, np.clip(rough + .08 - st * 0.14 + part * .2, 0.3, 1), 0, 0, 0.3)


def fur(c, col, tip=None, length=0.03, seed=9, clump=0.022):
    """Thick pelt: pointed tufts, each lying over the next like shingles, none of them straight."""
    wx = fbm(c.P, 10, 3, seed) * .9; wy = fbm(c.P, 22, 3, seed + 1) * .5; best = np.full(c.x.shape, -9.0); sh = np.zeros_like(c.x); idn = np.zeros_like(c.x)
    for k in range(4):       # four rows of tufts lie over one another
        cl = clump * (.75 + .10 * (k % 2)); a = c.x / cl + wx + k * .37; i = np.floor(a); b = c.y / length + rnd(i, seed + k) * 1.0 + k * .25 + wy; j = np.floor(b); fa = (a - i - .5) * 2; fb = b - j
        lean = (rnd(i * 7 + j * 13, seed + 9) - .5) * 1.1; x = fa - lean * fb * .8; w = np.clip(1.15 * (1 - fb ** 1.7), .001, 2); ins = np.clip(1 - np.abs(x) / w, 0, 1); z = np.where(ins > 0, fb * .9 + ins * .22, -9); m = z > best
        best = np.where(m, z, best); sh = np.where(m, ins * (.35 + .65 * fb), sh); idn = np.where(m, rnd(i * 3 + j * 17, seed + 5), idn)
    st = fbm(np.stack([c.x * 330 + wx * 30, c.y * 46, c.x * 0], -1), 1, 3, seed + 4); big = fbm(c.P, 6, 4, seed + 5); col = np.asarray(col)
    bc = shade(col, .40 + .62 * ss(0, .55, sh) + .24 * (idn - .5) + st * .30 + big * .28)
    if tip is not None: bc = mix(bc, tip, ss(.45, 1.0, sh + st * .30) * (.35 + .5 * idn))
    return M(c, bc, ss(0, .5, sh) * .0040 + st * .0010, .88 + st * .05, 0, 0, .5)


def skin(c, col='#e2b48c', blush=None, seed=10, pores=1.0, rough=0.5, freckles=0.0, age=0.0):
    """Skin: soft mottling, pores, a warm undertone."""
    col = rgb(col) if isinstance(col, str) else col
    big = fbm(c.P, 7, 4, seed); mid = fbm(c.P, 34, 3, seed + 1); fine = fbm(c.P, 260, 2, seed + 2)
    k = 0.98 + big * 0.06 + mid * 0.03 + fine * 0.035 * pores
    base = shade(col, k)
    base = mix(base, base * np.array([1.05, 0.90, 0.86]), ss(0, 0.7, big) * 0.5)
    m = M(c, base, fine * 0.00025 * pores + mid * 0.0003, rough + fine * 0.05, 0, 0, 1.0)
    if freckles:
        f1, _, cid = voronoi(c.P, 62, seed + 5)
        m.paint(np.asarray(col) * np.array([0.7, 0.5, 0.4]), ss(0.17, 0.08, f1) * (cid > 0.55) * freckles)
    if age:
        # fine lines that run across, broken up, each fading out at its ends
        w = np.zeros(c.P.shape[:-1], np.float32)
        for q, (sp, am) in enumerate(((.021, .55), (.0125, .35))):
            y = c.P[..., 1] + .016 * fbm(c.P, 7, 3, seed + 6 + q) + .004 * fbm(c.P, 26, 2, seed + 16 + q); t = y / sp; i = np.floor(t); d = np.abs(t - i - .5) * sp; on = ss(.02, .30, fbm(c.P + i[..., None] * np.array([1.7, 0, 2.3], np.float32), 8, 2, seed + 26 + q)); w = np.maximum(w, ss(.0022, .0002, d) * on * am)
        w = w * age * 2.0
        m.tint(np.array([0.78, 0.66, 0.60], np.float32), np.clip(w, 0, 1))
        m.h -= w * 0.0010
        f1, _, cid = voronoi(c.P, 20, seed + 7)
        m.paint(np.asarray(col) * np.array([0.72, 0.55, 0.42]), ss(0.3, 0.16, f1) * (cid > 0.72) * age * 0.6)
    return m


def rope(c, col='#b08d57', twist=0.026, seed=11, strands=3):
    """Laid rope: strands winding round, loose fibres."""
    col = rgb(col) if isinstance(col, str) else col
    t = c.u * strands + c.y / twist
    f = t - np.floor(t)
    lay = np.sqrt(np.clip(1 - (2 * f - 1) ** 2, 0, 1))
    fib = fbm(np.stack([t * 9, c.y * 60, t * 0], -1), 1, 3, seed)
    big = fbm(c.P, 8, 3, seed + 1)
    k = 0.45 + 0.6 * lay + fib * 0.22 + big * 0.14
    return M(c, shade(col, k), lay * 0.0032 + fib * 0.0006, 0.86, 0, 0, 0.25)


def feather(c, col, edge=None, seed=12, rough=0.45):
    """One feather down the chart: shaft, barbs, splits."""
    a = c.u * 2 - 1
    barb = np.sin((c.y * 260 + np.abs(a) * 26)) * 0.5 + 0.5
    n = fbm(np.stack([c.y * 30 + np.abs(a) * 5, np.sign(a), a * 0], -1), 1, 3, seed)
    split = ss(0.44, 0.56, fbm(np.stack([c.y * 26 - np.abs(a) * 4, np.sign(a) * 3, a * 0 + 4], -1), 1, 2, seed + 3)) * ss(0.35, 1.0, np.abs(a))
    k = 0.72 + barb * 0.25 + n * 0.22 - split * 0.5
    col = np.asarray(col)
    base = shade(col, k)
    if edge is not None:
        base = mix(base, edge, ss(0.55, 1.0, np.abs(a)) * 0.6)
    shaft = np.exp(-(a / 0.06) ** 2)
    base = mix(base, np.clip(col * 2.2 + 0.10, 0, 1), shaft * 0.7)
    return M(c, base, barb * 0.0004 + shaft * 0.0018 - split * 0.0008, rough, 0, 0, 0.3)


def cracks(P, scale=2.8, seed=0, width=.030, lo=.02, hi=.40):
    """Real cracks: broken, forking lines that open and close; 0..1."""
    q = (P * scale).astype(np.float32); q = q + .34 * np.stack([fbm(q + 7 * i, 1.7, 5, seed + i) for i in range(3)], -1)
    f1, f2, _ = voronoi(q, 1, seed + 4); on = ss(lo, hi, fbm(P, scale * .55, 3, seed + 5)); w = width * (.15 + on) * (.75 + .9 * fbm(P, scale * 9, 2, seed + 6))
    return (ss(w, w * .2, f2 - f1) * ss(0, .3, on)).astype(np.float32)


def stone(c, col='#6d6a64', seed=13, moss=0.0, rough=0.86, chip=1.0, scale=1.0):
    col = rgb(col) if isinstance(col, str) else col
    big = fbm(c.P, 2.2 * scale, 4, seed); mid = fbm(c.P, 11 * scale, 5, seed + 1); fine = fbm(c.P, 90 * scale, 3, seed + 2)
    ck = cracks(c.P, 2.6 * scale, seed + 4)
    pit = ss(0.35, 0.65, fbm(c.P, 44 * scale, 3, seed + 6)) * chip
    k = 0.94 + big * 0.18 + mid * 0.16 + fine * 0.13 - ck * 0.5 - pit * 0.2
    base = shade(col, k)
    base = mix(base, base * np.array([1.08, 0.98, 0.84]), ss(0, 0.6, fbm(c.P, 3.1 * scale, 3, seed + 7)))
    m = M(c, base, (mid * 0.005 + fine * 0.0012 - ck * 0.008 - pit * 0.0025) / scale ** 0.5, rough + fine * 0.05, 0, 0, 0)
    if moss:
        a = fbm(c.P, 4 * scale, 5, seed + 9)
        mk = ss(0.05, 0.4, a + mid * 0.3) * moss
        mos = mix(rgb('#33401c'), rgb('#7a8c3a'), ss(-0.5, 0.6, fbm(c.P, 120 * scale, 3, seed + 11)))
        m.over(M(c, mos, 0.004 + fbm(c.P, 130 * scale, 2, seed + 12) * 0.002, 0.95, 0, 0, 0.5), mk)
    return m


def plain(c, col, rough=0.6, metal=0.0, glow=0.0, kind=0.0):
    col = rgb(col) if isinstance(col, str) else col
    return M(c, col, 0, rough, metal, glow, kind)


# ---------- things done to a surface ----------

def stitches(m, c, d, along, col, step=0.012, length=0.0075, width=0.0017, groove=0.0012, thick=0.0011):
    """A sewn line where the distance field d (metres) is 0, dashes counted along `along` (metres)."""
    col = rgb(col) if isinstance(col, str) else col
    f = along / step; f = (f - np.floor(f)) * step
    on = ss(length + 0.001, length - 0.001, np.abs(f - step / 2) * 2)
    line = ss(width, width * 0.35, np.abs(d))
    seam = ss(width * 3.2, 0, np.abs(d))
    m.h -= seam * groove
    m.tint(0.72, seam * 0.75)
    s = line * on
    m.paint(shade(col, 0.9 + 0.2 * np.sin(along * 1800)), s)
    m.h += s * (thick + groove)
    m.rough = m.rough * (1 - s) + 0.7 * s
    m.metal = m.metal * (1 - s)
    return m


def seam(m, d, width=0.0025, depth=0.0016, dark=0.55):
    """A plain sewn or folded seam."""
    s = ss(width, 0, np.abs(d))
    m.h -= s * depth
    m.tint(dark, s)
    return m


def band(m, c, at, half, o, lift=0.0018, axis='v'):
    """A strip of another material across the chart, centre `at` (metres), half width `half`."""
    d = np.abs((c.y if axis == 'v' else c.x) - at)
    k = ss(half + 0.0012, half - 0.0012, d)
    m.over(o, k, lift)
    m.tint(0.6, ss(half + 0.006, half, d) * (1 - k))
    return m


def rivet(m, c, px, py, r=0.006, col=None, lift=0.003, o=None):
    """Round studs at places (metres on the chart)."""
    for x, y in zip(np.atleast_1d(px), np.atleast_1d(py)):
        dx = c.x - x
        if c.wrap:
            dx = (dx + c.w / 2) % c.w - c.w / 2
        d = np.sqrt(dx ** 2 + (c.y - y) ** 2)
        k = ss(r + 0.0009, r - 0.0009, d)
        if not k.any():
            continue
        dome = np.sqrt(np.clip(1 - (d / r) ** 2, 0, 1)) * lift
        m.tint(0.5, ss(r * 1.9, r, d) * (1 - k))
        m.over(o if o is not None else M(c, rgb('#c79a45') if col is None else col, 0, 0.35, 1), k)
        m.h += dome * k
    return m


def grime(m, c, amount=0.35, up=None, col='#1a140e', seed=30, scale=6):
    """Dirt that gathers low (up: 0..1 field, 1 = clean) and in patches."""
    n = ss(-0.35, 0.55, fbm(c.P, scale, 5, seed))
    k = n * amount
    if up is not None:
        k = np.clip(k + (1 - up) * amount * (0.6 + n * 0.8), 0, 0.92)
    m.paint(rgb(col), k * 0.75)
    m.rough = np.clip(m.rough + k * 0.18, 0, 1)
    return m


def moss(m, c, k, seed=33):
    """Moss growing where k."""
    n = fbm(c.P, 130, 3, seed); e = fbm(c.P, 26, 3, seed + 1)
    mk = ss(0.35, 0.65, k + e * 0.35)
    col = mix(mix(rgb('#2e3b18'), rgb('#5d7030'), ss(-0.5, 0.3, n)), rgb('#a3ad4e'), ss(0.25, 0.7, n) * 0.6)
    m.over(M(c, col, n * 0.0022, 0.95, 0, 0, 0.5), mk, 0.004)
    return m


def disc(c, x, y):
    dx = c.x - x
    if c.wrap:
        dx = (dx + c.w / 2) % c.w - c.w / 2
    return np.sqrt(dx ** 2 + (c.y - y) ** 2), np.arctan2(c.y - y, dx)


def quilt(c, base, size=.045, depth=.0045, thread='#6d6458', ang=.9):
    """Padded diamonds sewn through a material."""
    a = (c.x * np.cos(ang) + c.y * np.sin(ang)) / size; b = (c.x * np.cos(ang) - c.y * np.sin(ang)) / size
    fa, fb = np.abs(a - np.floor(a) - .5) * 2, np.abs(b - np.floor(b) - .5) * 2
    e = np.minimum(1 - fa, 1 - fb)
    base.h += depth * (1 - (1 - np.clip(e * 1.6, 0, 1)) ** 2); base.tint(.45, ss(.16, 0, e) * .9); base.tint(1.18, ss(.3, .9, e) * .35)
    ln = ss(.05, .02, e) * (np.sin((a + b) * 40) > -.2) ; base.paint(rgb(thread), ln * .55)
    return base


def plumage(c, col, edge, L=.085, w=.050, seed=1, rough=.42):
    """Rows of overlapping feathers lying down the chart, each with its shaft and barbs."""
    out = None; top = np.zeros_like(c.x); bc = np.zeros(c.x.shape + (3,), np.float32); h = np.zeros_like(c.x)
    col = np.asarray(col); edge = np.asarray(edge); n = max(3, round(c.w / w)) if c.wrap else c.w / w
    step = L * .42; best = np.full(c.x.shape, -1.0, np.float32)
    for q in (2, 1, 0):
        row = np.floor(c.y / step) - q
        sh = (row % 2) * .5; X = c.u * n + sh + (rnd(row, seed) - .5) * .3; i = np.floor(X); f = (X - i - .5) * 2
        r = rnd(i * 7 + row * 131, seed + 2); y = (c.y - row * step) / (L * (.9 + .25 * r))
        wd = np.clip(1 - np.clip((y - .50) / .50, 0, 1) ** 2.2, 0, 1) ** .8; f = f + (r - .5) * .25
        on = (np.abs(f) < wd * 1.02) & (y < 1) & (y > 0)
        bar = np.sin(y * 70 + np.abs(f) * 9 + r * 9) * .5 + .5; sf = np.exp(-(f / .07) ** 2)
        k = .58 + .24 * bar + .34 * (r - .5) + .35 * y - .5 * ss(.75, 1.0, np.abs(f) / (wd + 1e-3))
        cc = mix(shade(col, k), edge, ss(.55, 1, y) * .30 + sf * .35)
        new = on & (best < 0); best = np.where(new, 1.0, best); bc = np.where(new[..., None], cc, bc); h = np.where(new, .0035 * (1 - f * f) * (1 - .3 * y) + sf * .0010 + bar * .0003 + q * .0012, h)
    bc = np.where((best < 0)[..., None], col * .3, bc)
    return M(c, bc, h, rough, 0, 0, .3)
