"""Mountains far away: a height field worn by water, walked over ray by ray, with snow, sun, shadow and air."""
import math
import numpy as np
from numba import njit, prange

@njit(fastmath=True, cache=True)
def _h(i, j, s):
    n = (i * 374761393 + j * 668265263 + s * 1274126177) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffffff) / 16777215.0

@njit(fastmath=True, cache=True)
def _nd(x, y, s): # value noise and its slope
    i, j = math.floor(x), math.floor(y); f, g = x - i, y - j; i, j = int(i), int(j); u, v = f * f * f * (f * (f * 6 - 15) + 10), g * g * g * (g * (g * 6 - 15) + 10); du, dv = 30 * f * f * (f * (f - 2) + 1), 30 * g * g * (g * (g - 2) + 1)
    a, b, c, d = _h(i, j, s), _h(i + 1, j, s), _h(i, j + 1, s), _h(i + 1, j + 1, s); k1, k2, k3 = b - a, c - a, a - b - c + d
    return -1 + 2 * (a + k1 * u + k2 * v + k3 * u * v), 2 * du * (k1 + k3 * v), 2 * dv * (k2 + k3 * u)

@njit(fastmath=True, cache=True)
def height(x, z, octv, seed, size, amp, r0, r1):
    px, py = x / size, z / size; a, b, dx, dy = 0.0, 1.0, 0.0, 0.0
    wx, _, _ = _nd(px * .9 + 5.2, py * .9, seed + 7); wy, _, _ = _nd(px * .9, py * .9 + 3.1, seed + 8); px += .35 * wx; py += .35 * wy; ridge = 0.0
    for i in range(octv):
        n, nx, ny = _nd(px, py, seed + i); an = math.sqrt(n * n + (.05 if i < 2 else .02)); r = 1 - an; r = r * r; k = -2 * (1 - an) * n / math.sqrt(n * n + .05); dx += k * nx * .55; dy += k * ny * .55
        w = b / (1 + .55 * (dx * dx + dy * dy)); a += w * r; b *= .47; px, py = 1.6 * px - 1.2 * py, 1.2 * px + 1.6 * py
        if i == 0: ridge = r
    d = math.sqrt(x * x + z * z); m = min(1, max(0, (d - r0) / (r1 - r0))); m = m * m * (3 - 2 * m)
    return amp * m * (a * (.45 + .55 * ridge)) - 14 * (1 - m)

@njit(parallel=True, fastmath=True, cache=True)
def _walk(W, H, l0, l1, a0, a1, seed, size, amp, r0, r1, far, y0):
    T = np.zeros((H, W), np.float32)
    for i in prange(W):
        lo = l0 + (l1 - l0) * (i + .5) / W; sx, sz = math.sin(lo), -math.cos(lo); top = H; t = r0 * .9; tp, hp = t, -14.0
        while t < far and top > 0:
            h = height(sx * t, sz * t, 9 if t > 260 else 10, seed, size, amp, r0, r1); la = math.atan2(h - y0, t); row = int((a1 - la) / (a1 - a0) * H)
            if row < top:
                for q in range(max(0, row), top): # the exact place on the slope between two steps
                    s = math.tan(a1 - (q + .5) / H * (a1 - a0)); g = (h - hp) - s * (t - tp); k = (y0 + s * tp - hp) / g if abs(g) > 1e-6 else 1.0; T[q, i] = tp + (t - tp) * min(1.0, max(0.0, k))
                top = max(0, row)
            tp, hp = t, h; t += .12 + t * .0007
    return T

@njit(parallel=True, fastmath=True, cache=True)
def _light(T, l0, l1, a0, a1, seed, size, amp, r0, r1, sx, sy, sz):
    H, W = T.shape; O = np.zeros((H, W, 6), np.float32)
    for i in prange(W):
        lo = l0 + (l1 - l0) * (i + .5) / W; dx, dz = math.sin(lo), -math.cos(lo)
        for q in range(H):
            t = T[q, i]
            if t <= 0: continue
            x, z = dx * t, dz * t; e = .10 + t * .0011; h = height(x, z, 12, seed, size, amp, r0, r1); nx = h - height(x + e, z, 12, seed, size, amp, r0, r1); nz = h - height(x, z + e, 12, seed, size, amp, r0, r1); l = math.sqrt(nx * nx + nz * nz + e * e); nx, ny, nz = nx / l, e / l, nz / l
            E = 6.0; bx = h - height(x + E, z, 6, seed, size, amp, r0, r1); bz = h - height(x, z + E, 6, seed, size, amp, r0, r1); bl = math.sqrt(bx * bx + bz * bz + E * E)
            sh, p = 1.0, 1.6
            for _ in range(46): # the sun walks back over the ridges
                hh = height(x + sx * p, z + sz * p, 7, seed, size, amp, r0, r1); c = h + sy * p + .6 - hh; sh = min(sh, 7.0 * c / p)
                if sh < 0: sh = 0.0; break
                p *= 1.10
            # hollows are darker
            oc = 0.0
            for k in range(6): A = k * 1.0472; oc += max(0.0, height(x + math.cos(A) * 9, z + math.sin(A) * 9, 6, seed, size, amp, r0, r1) - h)
            O[q, i, 0], O[q, i, 1], O[q, i, 2], O[q, i, 3], O[q, i, 4], O[q, i, 5] = nx, ny, nz, sh, h, 1 / (1 + oc * .030) * (.6 + .4 * E / bl)
    return O

def paint(back, sun, seed=3, W=5200, size=290, amp=175, r0=170, r1=420, far=1100, y0=1.5, snow=30, suncol=(1.45, 1.16, .82), sky=(.40, .50, .66), haze=(.70, .76, .78), air=1500, rock='#5d6068', wood='#3c4a34', dense=1.0):
    """-> f(d): colour and cover of the mountains for directions d. back = (left, right, low, high) in radians."""
    from .noise import fbm
    from .paint import ss, rgb
    l0, l1, a0, a1 = back; a0 = max(a0, -.06); H = int(W * (a1 - a0) / (l1 - l0)); T = _walk(W, H, l0, l1, a0, a1, seed, size, amp, r0, r1, far, y0); O = _light(T, l0, l1, a0, a1, seed, size, amp, r0, r1, *[float(v) for v in sun])
    lo = np.broadcast_to(l0 + (l1 - l0) * (np.arange(W) + .5) / W, (H, W)); x, z = np.sin(lo) * T, -np.cos(lo) * T; N, sh, h, oc = O[..., :3], O[..., 3], O[..., 4], O[..., 5]
    P = np.stack([x, h, z], -1).astype(np.float32); f1, f2 = fbm(P, .05, 5, seed + 40), fbm(P, .35, 4, seed + 41); band = fbm(np.stack([x * .012, h * .22, z * .012], -1).astype(np.float32), 1, 4, seed + 42)
    col = rgb(rock) * (.72 + .5 * f1 + .30 * band + .25 * f2)[..., None]; col = col * (1 + np.array([.10, .02, -.08], np.float32) * band[..., None])
    gr = ss(.50, .70, N[..., 1] + .16 * f2) * ss(snow * .62, snow * .30, h + 12 * f1); col = col * (1 - gr[..., None]) + rgb(wood) * (.65 + .7 * f2 + .3 * f1)[..., None] * gr[..., None]
    sn = np.clip(ss(.30, .48, N[..., 1] + .16 * f2 + .12 * f1) * ss(snow - 14, snow + 20, h + 20 * f1), 0, 1)[..., None]; col = col * (1 - sn) + np.array([.90, .93, .97], np.float32) * (.94 + .10 * f2)[..., None] * sn
    nl = np.clip(N @ np.asarray(sun, np.float32), 0, 1) * sh; c = col * (np.asarray(suncol, np.float32) * 1.25 * nl[..., None] + np.asarray(sky, np.float32) * (.42 + .58 * N[..., 1:2]) * oc[..., None] + np.array([.10, .085, .06], np.float32) * oc[..., None] * (1 - N[..., 1:2]))
    f = 1 - np.exp(-T / air * dense) * (1 - .62 * ss(62, -6, h)); lo_, la_ = lo, None; hz = np.asarray(haze, np.float32); c = c * (1 - f[..., None]) + hz * f[..., None]
    from scipy.ndimage import gaussian_filter, map_coordinates
    al = (T > 0).astype(np.float32); c = c * al[..., None]; al = gaussian_filter(al, .7); c = np.stack([gaussian_filter(c[..., k], .45) for k in range(3)], -1)
    def look(d):
        L, A = np.arctan2(d[..., 0], -d[..., 2]), np.arcsin(np.clip(d[..., 1], -1, 1)); X, Y = (L - l0) / (l1 - l0) * W - .5, (a1 - A) / (a1 - a0) * H - .5; q = [map_coordinates(c[..., k], [Y, X], order=1, mode='nearest') for k in range(3)]; a = map_coordinates(al, [Y, X], order=1, mode='nearest') * (Y > -1)
        return np.stack(q, -1), a[..., None]
    return look
