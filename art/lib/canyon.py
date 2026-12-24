"""A deep gorge: stepped rock walls, pillars that stand in the mist, a river far below, pines on the ledges. A height field walked over ray by ray."""
import math
import numpy as np
from numba import njit, prange
from .mountains import _h, _nd

@njit(fastmath=True, cache=True)
def _fb(x, y, n, s):
    a, b = 0.0, 1.0; t = 0.0
    for i in range(n): v, _, _ = _nd(x, y, s + i); a += b * v; t += b; b *= .5; x, y = 1.6 * x - 1.2 * y + 3.7, 1.2 * x + 1.6 * y + 1.3
    return a / t

@njit(fastmath=True, cache=True)
def _rg(x, y, n, s):
    a, b = 0.0, 1.0; t = 0.0
    for i in range(n): v, _, _ = _nd(x, y, s + i); r = 1 - math.sqrt(v * v + .01); a += b * r * r; t += b; b *= .5; x, y = 1.6 * x - 1.2 * y + 3.7, 1.2 * x + 1.6 * y + 1.3
    return a / t

@njit(fastmath=True, cache=True)
def _ss(a, b, x): t = min(1.0, max(0.0, (x - a) / (b - a))); return t * t * (3 - 2 * t)

@njit(fastmath=True, cache=True)
def _step(u, n, w): # steep faces with ledges between them
    u = min(1.0, max(0.0, u)) * n; k = math.floor(u); f = u - k; return (k + .86 * _ss(0.0, w, f) + .14 * f) / n

@njit(fastmath=True, cache=True)
def height(x, z, det, P, river, seed):
    D = -z; q = max(0.0, D); xc = -.24 * q + 30 * math.sin(q / 88.0) * (1 - math.exp(-q / 90.0)); w = 31 + 7 * math.sin(q / 47.0 + 1.2) + .035 * q; dx = x - xc; side = 1.0 if dx > 0 else -1.0; d = abs(dx)
    big = _rg(x / 74.0 + side * 9, z / 74.0, 3, seed); cr = _rg(x / 21.0, z / 21.0, 2, seed + 12); d2 = d - 26 * (big - .42) + 6.5 * _fb(x / 15.0, z / 15.0, 3, seed + 11) + 11 * max(0.0, cr - .62)
    if det > 0: k = _rg(x / 6.2, z / 6.2, 3, seed + 21); d2 += 2.6 * k + 3.4 * max(0.0, k - .55) + (.95 * _rg(x / 1.7, z / 1.7, 2, seed + 31) if det > 1 else 0.0)
    top = 23 + 13 * _fb(x / 95.0 + 4, z / 95.0, 3, seed + 41) + min(26.0, .10 * max(0.0, d - w)) + .03 * min(300.0, q); u = (d2 - w) / 27.0
    # each wall has its own number of ledges, and they are not level
    n = 4.0; sh = .16 * _fb(x / 34.0, z / 34.0, 2, seed + 51) + .035 * _fb(x / 5.0, z / 5.0, 2, seed + 52); h = river + (top - river) * _step(u + sh * (1 if 0 < u < 1 else 0), n, .34)
    if u <= 0: h = river + 5.0 * _ss(-.62, 0.0, u) * (1 + .5 * _fb(x / 6.0, z / 6.0, 3, seed + 61)) - .8 * _ss(-.5, -.8, u)
    for i in range(P.shape[0]): # pillars
        px, pz, r, ph = P[i, 0], P[i, 1], P[i, 2], P[i, 3]; ex, ez = x - px, z - pz; e = math.sqrt(ex * ex + ez * ez)
        if e > r * 2.4: continue
        an = math.atan2(ez, ex); e2 = e + r * .34 * _fb(math.cos(an) * 1.3 + i * 7, math.sin(an) * 1.3, 3, seed + 71) + 2.6 * (_rg(x / 4.4, z / 4.4, 3, seed + 81) if det > 0 else .4); v = (r * 1.75 - e2) / (r * 1.05); hp = river + (ph - river) * _step(v, 3.0, .42) + (_fb(x / 3.0, z / 3.0, 3, seed + 91) * 1.1 if v > .9 else 0.0)
        if hp > h: h = hp
    if det > 0 and h > river + 6: h += .8 * _fb(x / 5.0, z / 5.0, 3, seed + 95)
    return h

@njit(parallel=True, fastmath=True, cache=True)
def _walk(W, H, l0, l1, a0, a1, P, river, seed, far, y0, near):
    T = np.zeros((H, W), np.float32)
    for i in prange(W):
        lo = l0 + (l1 - l0) * (i + .5) / W; sx, sz = math.sin(lo), -math.cos(lo); top = H; t = near; tp, hp = t, river
        while t < far and top > 0:
            h = height(sx * t, sz * t, 2 if t < 150 else 1, P, river, seed); row = int((a1 - math.atan2(h - y0, t)) / (a1 - a0) * H)
            if row < top:
                for q in range(max(0, row), top):
                    s = math.tan(a1 - (q + .5) / H * (a1 - a0)); g = (h - hp) - s * (t - tp); k = (y0 + s * tp - hp) / g if abs(g) > 1e-6 else 1.0; T[q, i] = tp + (t - tp) * min(1.0, max(0.0, k))
                top = max(0, row)
            tp, hp = t, h; t += .06 + t * .0011
    return T

@njit(parallel=True, fastmath=True, cache=True)
def _light(T, l0, l1, a0, a1, P, river, seed, y0, sx, sy, sz):
    H, W = T.shape; O = np.zeros((H, W, 6), np.float32)
    for i in prange(W):
        lo = l0 + (l1 - l0) * (i + .5) / W; dx, dz = math.sin(lo), -math.cos(lo)
        for q in range(H):
            t = T[q, i]
            if t <= 0: continue
            y = y0 + math.tan(a1 - (q + .5) / H * (a1 - a0)) * t; x, z = dx * t, dz * t; e = .16 + t * .0011; h = height(x, z, 2, P, river, seed)
            nx = height(x - e, z, 2, P, river, seed) - height(x + e, z, 2, P, river, seed); nz = height(x, z - e, 2, P, river, seed) - height(x, z + e, 2, P, river, seed); l = math.sqrt(nx * nx + nz * nz + 4 * e * e)
            sh, p = 1.0, 1.0
            for _ in range(40):
                c = y + sy * p + .5 - height(x + sx * p, z + sz * p, 0, P, river, seed); sh = min(sh, 6.0 * c / p)
                if sh < 0: sh = 0.0; break
                p *= 1.13
            oc = 0.0 # how much rock stands round it
            for k in range(8): A = k * .7854; oc += min(14.0, max(0.0, height(x + math.cos(A) * 7, z + math.sin(A) * 7, 0, P, river, seed) - y))
            O[q, i, 0], O[q, i, 1], O[q, i, 2], O[q, i, 3], O[q, i, 4], O[q, i, 5] = nx / l, 2 * e / l, nz / l, sh, y, 1 / (1 + oc * .022)
    return O

@njit(fastmath=True, cache=True)
def _find(n, P, river, seed, D0, D1, X):
    out = np.zeros((n, 4), np.float32); k, t = 0, 0
    while k < n and t < n * 60:
        t += 1; r = _h(t, 1, seed); D = D0 + (D1 - D0) * r * r; x = (_h(t, 2, seed) * 2 - 1) * X; h = height(x, -D, 1, P, river, seed); e = .8; g = abs(height(x + e, -D, 1, P, river, seed) - h) + abs(height(x, -D + e, 1, P, river, seed) - h)
        if g > .95 or h < river + 13: continue
        if _fb(x / 13.0, D / 13.0, 2, seed + 5) < -.10 and _h(t, 3, seed) > .12: continue
        out[k, 0], out[k, 1], out[k, 2], out[k, 3] = x, h, -D, _h(t, 4, seed); k += 1
    return out[:k]

@njit(fastmath=True, cache=True)
def _lit(tr, P, river, seed, sx, sy, sz): # does the sun reach the top of this tree
    o = np.zeros(tr.shape[0], np.float32)
    for i in range(tr.shape[0]):
        sh, p = 1.0, 2.0
        for _ in range(36): sh = min(sh, 5.0 * (tr[i, 1] + 4.0 + sy * p - height(tr[i, 0] + sx * p, tr[i, 2] + sz * p, 0, P, river, seed)) / p); p *= 1.14
        o[i] = min(1.0, max(0.0, sh))
    return o

def pine(seed, S=192): # one tree against nothing: colour (light from the left) and cover
    g = np.random.default_rng(seed); H, W = S * 2, S; C = np.zeros((H, W, 3), np.float32); A = np.zeros((H, W), np.float32); Y, X = np.mgrid[0:H, 0:W].astype(np.float32); X = (X + .5) / W * 2 - 1; Y = 1 - (Y + .5) / H; lean = g.uniform(-.05, .05); thin = g.uniform(.72, 1.0); bare = g.uniform(.06, .20)
    tr = np.clip((.030 * (1 - Y) + .006 - np.abs(X - lean * Y)) * W * .5, 0, 1); A = np.maximum(A, tr); C[:] = np.array([.16, .12, .09], np.float32)
    n = int(g.uniform(17, 24)); lays = [(i / (n - 1), g.uniform(.75, 1.15)) for i in range(n)]
    for t, k in lays:
        y0 = bare + (.985 - bare) * t; r = (.86 * (1 - t) ** .80 * thin + .03) * k; 
        for sg in (-1, 1):
            rr = r * g.uniform(.75, 1.1); u = (X - lean * y0) * sg / max(rr, .02); dr = .055 * (1 - t * .6); mid = y0 - dr * u ** 1.5 * (u > 0) if False else y0 - dr * np.clip(u, 0, 1.2) ** 1.4 + .015 * np.sin(u * 5 + k * 9); th = (.040 * (1 - .55 * t)) * np.clip(1.05 - u, 0, 1) ** .6; ne = .5 + .5 * np.sin(X * 210 + Y * 320 * sg + k * 40) * np.sin(X * 131 - Y * 150 + k * 9); v = (th * (.55 + .8 * ne) - np.abs(Y - mid + th * .35)) * H * .55; a = np.clip(v, 0, 1) * (u > -.05) * (u < 1.02)
            up = np.clip((Y - mid + th * .5) / np.maximum(th, 1e-4), 0, 1); lit = (.45 + .65 * up) * (1.0 + (.55 if sg < 0 else -.28)); col = np.array([.120, .138, .066], np.float32) * (g.uniform(.8, 1.25)) * lit[..., None] + np.array([.30, .20, .08], np.float32) * (np.clip(u, 0, 1) ** 3 * up * (1 if sg < 0 else .25))[..., None]; C = C * (1 - a[..., None]) + col * a[..., None]; A = np.maximum(A, a)
    return np.dstack([C, A]).astype(np.float32)

@njit(fastmath=True, cache=True)
def _plant(c, al, T, tr, spr, l0, l1, a0, a1, y0, hz, fg):
    H, W = T.shape; ppx, ppy = W / (l1 - l0), H / (a1 - a0)
    for m in range(tr.shape[0]):
        x, y, z, h, wd, kind, f, br, li = tr[m]; t = math.sqrt(x * x + z * z); lo = math.atan2(x, -z); X = (lo - l0) * ppx; base = (a1 - math.atan2(y - .25 - y0, t)) * ppy; topp = (a1 - math.atan2(y + h - y0, t)) * ppy; hh = base - topp; hw = wd / t * ppx * .5; S = spr[int(kind)]; sh, sw = S.shape[0], S.shape[1]
        if hh < 1.5: continue
        ss = max(1, int(sh / hh))
        for r in range(max(0, int(topp)), min(H, int(base) + 1)):
            for q in range(max(0, int(X - hw)), min(W, int(X + hw) + 1)):
                if T[r, q] > 0 and T[r, q] < t - 1.0: continue
                v = (r + .5 - topp) / hh; u = (q + .5 - X + hw) / (2 * hw)
                if v < 0 or v >= 1 or u < 0 or u >= 1: continue
                a = 0.0; cr = cg = cb = 0.0; n = 0
                for i in range(ss):
                    for j in range(max(1, int(sw / (2 * hw)))):
                        p = S[min(sh - 1, int(v * sh) + i), min(sw - 1, int(u * sw) + j)]; a += p[3]; cr += p[0] * p[3]; cg += p[1] * p[3]; cb += p[2] * p[3]; n += 1
                if a <= .01: continue
                cr, cg, cb = cr / a * br * (.42 + .68 * li), cg / a * br * (.62 + .40 * li), cb / a * br * (1.05 - .05 * li); a = min(1.0, a / n * 1.15); k = fg[r, q] if False else f; cr = cr * (1 - k) + hz[r, q, 0] * k; cg = cg * (1 - k) + hz[r, q, 1] * k; cb = cb * (1 - k) + hz[r, q, 2] * k
                c[r, q, 0] = c[r, q, 0] * (1 - a) + cr * a; c[r, q, 1] = c[r, q, 1] * (1 - a) + cg * a; c[r, q, 2] = c[r, q, 2] * (1 - a) + cb * a; al[r, q] = al[r, q] * (1 - a) + a

def paint(back, sun, haze, seed=5, W=4200, river=-34.0, y0=1.5, far=900, near=22.0, air=330, trees=5200, pillars=(), suncol=(1.75, 1.02, .55), sky=(.34, .46, .60), falls=()):
    """-> f(d): colour and cover for directions d. haze(d) gives the colour of the air."""
    from .noise import fbm
    from .paint import ss, rgb
    from scipy.ndimage import gaussian_filter, map_coordinates
    l0, l1, a0, a1 = back; a0 = max(a0, -.50); a1 = min(a1, .75); H = int(W * (a1 - a0) / (l1 - l0)); P = np.array(pillars, np.float64).reshape(-1, 4); T = _walk(W, H, l0, l1, a0, a1, P, river, seed, far, y0, near); O = _light(T, l0, l1, a0, a1, P, river, seed, y0, *[float(v) for v in sun])
    lo = np.broadcast_to(l0 + (l1 - l0) * (np.arange(W) + .5) / W, (H, W)); la = np.broadcast_to((a1 - (np.arange(H) + .5) / H * (a1 - a0))[:, None], (H, W)); x, z = np.sin(lo) * T, -np.cos(lo) * T; N, sh, h, oc = O[..., :3], O[..., 3], O[..., 4], O[..., 5]; d = np.stack([np.sin(lo) * np.cos(la), np.sin(la), -np.cos(lo) * np.cos(la)], -1).astype(np.float32)
    Q = np.stack([x, h, z], -1).astype(np.float32); f1, f2, f3 = fbm(Q, .06, 5, seed + 40), fbm(Q, .45, 5, seed + 41), fbm(Q, 1.9, 4, seed + 44)
    # layers of rock, a little bent, each with its own colour and hardness
    hs = h + 5.5 * np.floor(fbm(np.stack([x, z, x * 0], -1).astype(np.float32), .016, 2, seed + 45) * 3) * .33; b = (hs * .36 + .9 * np.sin(hs * .21) + .5 * np.sin(hs * .53 + 2)) + 1.5 * fbm(np.stack([x, z, x * 0], -1).astype(np.float32), .022, 3, seed + 42) + .35 * f1; i = np.floor(b); fr = b - i; rn = lambda k: np.modf(np.abs(np.sin(i * 127.1 + k * 311.7) * 43758.5453))[0]; pal = np.array([rgb(c) for c in ('#9c8468', '#7c6554', '#b89c78', '#8b6a52', '#6d5c52', '#a98e70')], np.float32); col = pal[(rn(1) * 5.99).astype(int)] * (.80 + .4 * rn(2))[..., None]
    fine = fbm(np.stack([x * .05, hs * 1.9, z * .05], -1).astype(np.float32), 1, 4, seed + 46) + .5; line = np.minimum(ss(0, .10, fr), ss(1, .93, fr)); col = col * (.60 + .20 * line + .42 * fine + .40 * f2 + .26 * f3)[..., None]; rr = np.clip(.5 + f1 * 1.2, 0, 1)[..., None]; col = col * (1 - .45 * rr) + rgb('#7d6f66') * (.7 + .5 * f2 + .3 * fine)[..., None] * .45 * rr
    st = fbm(np.stack([x * .42 + f2 * .5, h * .05, z * .42 + f2 * .5], -1).astype(np.float32), 1, 5, seed + 43); col = col * (1 - .55 * ss(.10, .55, st) * (N[..., 1] < .55))[..., None]; col = col + np.array([.14, .11, .08], np.float32) * (ss(.15, .6, -st) * (N[..., 1] < .5))[..., None]
    gr = ss(.46, .74, N[..., 1] + .20 * f2) * ss(river + 3, river + 9, h); g1 = np.clip(.5 + .9 * f2 + .5 * f3, 0, 1)[..., None]; gc = rgb('#4d5a34') * (1 - g1) + rgb('#93904e') * g1; col = col * (1 - gr[..., None]) + gc * (.72 + .5 * f3)[..., None] * gr[..., None]
    sh = sh * ss(-.05, .2, N @ np.asarray(sun, np.float32)); nl = np.clip(N @ np.asarray(sun, np.float32), 0, 1) * sh; c = col * (np.asarray(suncol, np.float32) * nl[..., None] + np.asarray(sky, np.float32) * ((.40 + .60 * np.clip(N[..., 1:2], 0, 1)) * oc[..., None]) + np.array([.13, .13, .15], np.float32) * (oc * np.clip(.5 + .5 * N[..., 2], 0, 1))[..., None])
    for az, wd, hi in falls: # threads of white water down the wall
        u = (lo - az - .0016 * np.sin(h * .30 + az * 50)) / (wd * (1 + .9 * np.clip((hi - h) / 50, 0, 1))); sk = fbm(np.stack([lo * 900, h * .16, lo * 0], -1).astype(np.float32), 1, 4, seed + 62); m = np.clip(np.exp(-u * u * 1.6) * (.75 + 1.3 * sk), 0, 1) * ss(hi + .6, hi - .8, h) * (T > 0); c = c * (1 - m[..., None]) + np.array([.86, .90, .95], np.float32) * (.62 + .5 * sk)[..., None] * m[..., None]
    hz = haze(d).astype(np.float32) # water: the light of the sky, broken by riffles
    wa = (h < river + .35) & (T > 0) & (N[..., 1] > .8); rp = fbm(np.stack([x * .5, z * .12, x * 0], -1).astype(np.float32), 1, 4, seed + 60); mir = haze(np.stack([d[..., 0], np.abs(d[..., 1]) + .05, d[..., 2]], -1).astype(np.float32)); c = np.where(wa[..., None], mir * (.80 + .5 * rp)[..., None] + (rp > .42)[..., None] * .35, c)
    yb, Hh = river, 13.0; dy = y0 - h; dy = np.where(np.abs(dy) < .05, .05, dy); deep = Hh * math.exp(-(y0 - yb) / Hh) * np.expm1(dy / Hh) / dy; ws = 1 + .6 * fbm(np.stack([lo * 9, la * 30, lo * 0], -1).astype(np.float32), 1, 5, seed + 61); f = 1 - np.exp(-np.maximum(T - 8, 0) * (1 / air + .030 * deep * ws)); hm = np.stack([hz[..., k] for k in range(3)], -1); c = c * (1 - f[..., None]) + hm * f[..., None]; al = (T > 0).astype(np.float32); c = c * al[..., None]
    if trees:
        tr = _find(trees, P, river, seed, 26.0, 520.0, 210.0); g = np.random.default_rng(seed); t = np.hypot(tr[:, 0], tr[:, 2]); o = np.argsort(-t); tr, t = tr[o], t[o]; hh = 3.6 + 5.4 * tr[:, 3] ** 1.5; dy = y0 - tr[:, 1]; dy = np.where(np.abs(dy) < .05, .05, dy); de = Hh * math.exp(-(y0 - yb) / Hh) * np.expm1(dy / Hh) / dy; ff = 1 - np.exp(-np.maximum(t - 8, 0) * (1 / air + .030 * de)); M = np.stack([tr[:, 0], tr[:, 1], tr[:, 2], hh, hh * g.uniform(.38, .52, len(tr)), g.integers(0, 9, len(tr)), ff, g.uniform(.9, 1.6, len(tr)), _lit(tr, P, river, seed, *[float(v) for v in sun])], 1).astype(np.float32)
        spr = np.stack([pine(100 + k) for k in range(9)]); _plant(c, al, T, M, spr, l0, l1, a0, a1, y0, hz, f.astype(np.float32))
    al = gaussian_filter(al, .6); c = np.stack([gaussian_filter(c[..., k], .40) for k in range(3)], -1); c = c.astype(np.float32)
    def look(d):
        L, A = np.arctan2(d[..., 0], -d[..., 2]), np.arcsin(np.clip(d[..., 1], -1, 1)); X, Y = (L - l0) / (l1 - l0) * W - .5, (a1 - A) / (a1 - a0) * H - .5; q = [map_coordinates(c[..., k], [Y, X], order=1, mode='nearest') for k in range(3)]; a = map_coordinates(al, [Y, X], order=1, mode='nearest') * (A < a1); return np.stack(q, -1), a[..., None]
    return look
