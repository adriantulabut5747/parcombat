"""Fast seam-free noise in 3D (numba)."""
import numpy as np
from numba import njit, prange


@njit(inline='always', fastmath=True)
def _h(x, y, z, s):
    n = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177) & 0xFFFFFFFF
    n = ((n ^ (n >> 13)) * 1274126177) & 0xFFFFFFFF
    n = (n ^ (n >> 16)) & 0xFFFFFFFF
    return n / 4294967295.0


@njit(inline='always', fastmath=True)
def _f(t):
    return t * t * t * (t * (t * 6 - 15) + 10)


@njit(inline='always', fastmath=True)
def _vn(x, y, z, s):
    xi = int(np.floor(x)); yi = int(np.floor(y)); zi = int(np.floor(z))
    u = _f(x - xi); v = _f(y - yi); w = _f(z - zi)
    a = _h(xi, yi, zi, s); b = _h(xi + 1, yi, zi, s)
    c = _h(xi, yi + 1, zi, s); d = _h(xi + 1, yi + 1, zi, s)
    e = _h(xi, yi, zi + 1, s); f = _h(xi + 1, yi, zi + 1, s)
    g = _h(xi, yi + 1, zi + 1, s); h = _h(xi + 1, yi + 1, zi + 1, s)
    x00 = a + (b - a) * u; x10 = c + (d - c) * u
    x01 = e + (f - e) * u; x11 = g + (h - g) * u
    y0 = x00 + (x10 - x00) * v; y1 = x01 + (x11 - x01) * v
    return (y0 + (y1 - y0) * w) * 2 - 1


@njit(parallel=True, fastmath=True, cache=True)
def _fbm(X, Y, Z, octv, lac, gain, seed, ridged):
    n = X.size
    out = np.empty(n, np.float32)
    x = X.ravel(); y = Y.ravel(); z = Z.ravel()
    for i in prange(n):
        a = 1.0; s = 0.0; t = 0.0
        px = x[i]; py = y[i]; pz = z[i]
        for o in range(octv):
            v = _vn(px, py, pz, seed + o * 17)
            if ridged:
                v = 1 - 2 * abs(v)
            s += v * a; t += a
            a *= gain
            # turn a little each octave so the grid never shows
            px, py, pz = (px * 0.8 - pz * 0.6) * lac + 3.1, py * lac + 7.7, (px * 0.6 + pz * 0.8) * lac + 1.3
        out[i] = s / t
    return out


def fbm(P, scale=1.0, octaves=4, seed=0, lac=2.03, gain=0.5, ridged=False):
    """P (...,3) metres, scale = cells per metre (number or 3). Returns about -1..1."""
    s = np.broadcast_to(np.asarray(scale, np.float64), (3,))
    X = np.ascontiguousarray(P[..., 0] * s[0] + 100.0, dtype=np.float64)
    Y = np.ascontiguousarray(P[..., 1] * s[1] + 100.0, dtype=np.float64)
    Z = np.ascontiguousarray(P[..., 2] * s[2] + 100.0, dtype=np.float64)
    return _fbm(X, Y, Z, octaves, lac, gain, seed, ridged).reshape(X.shape)


@njit(parallel=True, fastmath=True, cache=True)
def _voro(X, Y, Z, seed, jit):
    n = X.size
    f1 = np.empty(n, np.float32); f2 = np.empty(n, np.float32); cid = np.empty(n, np.float32)
    x = X.ravel(); y = Y.ravel(); z = Z.ravel()
    for i in prange(n):
        xi = int(np.floor(x[i])); yi = int(np.floor(y[i])); zi = int(np.floor(z[i]))
        a = 9.0; b = 9.0; c = 0.0
        for dx in range(-1, 2):
            for dy in range(-1, 2):
                for dz in range(-1, 2):
                    cx = xi + dx; cy = yi + dy; cz = zi + dz
                    px = cx + 0.5 + (_h(cx, cy, cz, seed) - 0.5) * jit
                    py = cy + 0.5 + (_h(cx, cy, cz, seed + 1) - 0.5) * jit
                    pz = cz + 0.5 + (_h(cx, cy, cz, seed + 2) - 0.5) * jit
                    d = (px - x[i]) ** 2 + (py - y[i]) ** 2 + (pz - z[i]) ** 2
                    if d < a:
                        b = a; a = d; c = _h(cx, cy, cz, seed + 3)
                    elif d < b:
                        b = d
        f1[i] = np.sqrt(a); f2[i] = np.sqrt(b); cid[i] = c
    return f1, f2, cid


def voronoi(P, scale=1.0, seed=0, jitter=0.9):
    """Returns (distance to nearest, distance to second, random id of the cell)."""
    s = np.broadcast_to(np.asarray(scale, np.float64), (3,))
    X = np.ascontiguousarray(P[..., 0] * s[0] + 100.0, dtype=np.float64)
    Y = np.ascontiguousarray(P[..., 1] * s[1] + 100.0, dtype=np.float64)
    Z = np.ascontiguousarray(P[..., 2] * s[2] + 100.0, dtype=np.float64)
    a, b, c = _voro(X, Y, Z, seed, jitter)
    return a.reshape(X.shape), b.reshape(X.shape), c.reshape(X.shape)


def rnd(i, seed=0):
    """A stable random 0..1 for whole numbers."""
    i = np.asarray(i).astype(np.int64)
    n = (i * 374761393 + seed * 1274126177) & 0xFFFFFFFF
    n = ((n ^ (n >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((n ^ (n >> 16)) & 0xFFFFFFFF) / 4294967295.0
