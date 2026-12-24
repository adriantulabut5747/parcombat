"""Patch modeller: every piece of a fighter or stage is a grid of points with its own chart (texture rectangle).
Units: metres. Fighters face +x, y is up, +z is their right side."""
import numpy as np

PI = np.pi
TAU = PI * 2


def v3(*a):
    return np.array(a, np.float64)


def unit(a, axis=-1):
    return a / (np.linalg.norm(a, axis=axis, keepdims=True) + 1e-12)


def lerp(a, b, t):
    return a + (b - a) * t


def sst(a, b, x):
    t = np.clip((x - a) / (b - a + 1e-12), 0, 1)
    return t * t * (3 - 2 * t)


def spline(pts, t, closed=False):
    """Catmull-Rom through pts (n,k), t 0..1."""
    p = np.asarray(pts, np.float64)
    if p.ndim == 1:
        p = p[:, None]
    n = len(p)
    t = np.asarray(t, np.float64)
    if closed:
        s = (t % 1.0) * n
        i = np.floor(s).astype(int); f = (s - i)[..., None]
        a, b, c, d = p[(i - 1) % n], p[i % n], p[(i + 1) % n], p[(i + 2) % n]
    else:
        s = np.clip(t, 0, 1) * (n - 1)
        i = np.minimum(np.floor(s).astype(int), n - 2); f = (s - i)[..., None]
        ext = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
        a, b, c, d = ext[i], ext[i + 1], ext[i + 2], ext[i + 3]
    r = 0.5 * ((2 * b) + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (-a + 3 * b - 3 * c + d) * f ** 3)
    return r


def curve(keys, t):
    """Smooth numbers through [(t, value), ...]. Monotone so nothing bulges."""
    from scipy.interpolate import PchipInterpolator
    k = np.array(keys, np.float64)
    return PchipInterpolator(k[:, 0], k[:, 1:] if k.shape[1] > 2 else k[:, 1], axis=0)(np.clip(t, k[0, 0], k[-1, 0]))


def frames(path, up=None):
    """Frames that do not twist along a path (n,3): returns T, A, B (A,B across)."""
    T = unit(np.gradient(path, axis=0))
    n = len(path)
    A = np.zeros_like(T)
    r = np.asarray(up if up is not None else (v3(0, 0, 1) if abs(T[0][2]) < 0.9 else v3(1, 0, 0)), np.float64)
    a = r - T[0] * np.dot(r, T[0]); A[0] = unit(a)
    for i in range(1, n):
        a = A[i - 1] - T[i] * np.dot(A[i - 1], T[i])
        A[i] = unit(a)
    return T, A, np.cross(T, A)


class Patch:
    def __init__(s, P, paint, bone='root', wrap=False, dens=1.0, out=None, name='', size=None, pu=None, side=None, smooth_ends=False, shell=0.0):
        s.P = np.asarray(P, np.float64)          # (nv+1, nu+1, 3)
        s.paint, s.bone, s.wrap, s.dens, s.out, s.name = paint, bone, wrap, dens, out, name
        s.nv, s.nu = s.P.shape[0] - 1, s.P.shape[1] - 1
        du = np.linalg.norm(np.diff(s.P, axis=1), axis=2).sum(1)
        dv = np.linalg.norm(np.diff(s.P, axis=0), axis=2).sum(0)
        s.w = float(size[0] if size else np.percentile(du, 85))
        s.h = float(size[1] if size else np.percentile(dv, 75))
        s.pu, s.side = pu, side                  # for panels: place across the cloth, front or back
        s.N = s.normals()

    def normals(s):
        P = s.P
        if s.wrap:
            Q = np.concatenate([P[:, -2:-1], P, P[:, 1:2]], 1)
            du = (Q[:, 2:] - Q[:, :-2])
        else:
            du = np.gradient(P, axis=1)
        dv = np.gradient(P, axis=0)
        # poles: borrow the next ring
        for a, b in ((0, 1), (-1, -2)):
            if np.linalg.norm(du[a]).max() < 1e-7:
                du[a] = du[b]
        n = np.cross(du, dv)
        l = np.linalg.norm(n, axis=2, keepdims=True)
        n = n / (l + 1e-15)
        bad = l[..., 0] < 1e-12
        if bad.any():
            n[bad] = 0
            for a, b in ((0, 1), (-1, -2)):
                m = bad[a]
                n[a][m] = n[b][m]
        # poles: one shared direction
        for a, b in ((0, 1), (-1, -2)):
            if np.linalg.norm(P[a] - P[a].mean(0), axis=1).max() < 1e-6:
                n[a] = unit(n[b].mean(0))
        flip = False
        if s.out is None:
            if s.wrap:
                ctr = P[:, :-1].mean(1, keepdims=True)
                flip = np.sum(n * (P - ctr)) < 0
        elif isinstance(s.out, str):
            flip = s.out == 'flip'
        else:
            o = np.asarray(s.out, np.float64)
            flip = np.sum(n * o) < 0
        s.flip = bool(flip)
        return -n if flip else n


# ---------- builders: each returns the grid of points ----------

def grid(nu, nv):
    u = np.linspace(0, 1, nu + 1); v = np.linspace(0, 1, nv + 1)
    return np.meshgrid(u, v)


def loft(path, ra, rb=None, nu=16, nv=12, power=2.0, up=None, prof=None, samples=None, capa=0.0, capb=0.0, twist=0.0, start=0.0):
    """A tube along path [(x,y,z)...]; ra/rb: number, or [(t, r)...] keys, across A and B.
    power 2 = round, more = boxier. prof(u, v) multiplies the radius. capa/capb: round the ends over that length."""
    path = np.asarray(path, np.float64)
    v = np.linspace(0, 1, nv + 1)
    if capa or capb:
        # crowd rings near the caps so they are round
        L = np.linalg.norm(np.diff(path, axis=0), axis=1).sum()
        k = 4
        va = (1 - np.cos(np.linspace(0, PI / 2, k + 1))) * capa / L if capa else np.array([0.0])
        vb = 1 - (1 - np.cos(np.linspace(0, PI / 2, k + 1)))[::-1] * capb / L if capb else np.array([1.0])
        mid = np.linspace(va[-1], vb[0], max(2, nv - (k if capa else 0) - (k if capb else 0)) + 1)
        v = np.concatenate([va[:-1], mid, vb[1:]])
    C = spline(path, v) if len(path) > 2 else path[0] + (path[1] - path[0]) * v[:, None]
    T, A, B = frames(C, up)
    val = lambda r: curve(r, v) if isinstance(r, (list, tuple)) else np.full(len(v), float(r))
    a = val(ra); b = val(rb if rb is not None else ra)
    if capa or capb:
        L = np.linalg.norm(np.diff(C, axis=0), axis=1).sum()
        if capa:
            q = np.clip(v * L / capa, 0, 1); f = np.sqrt(np.clip(1 - (1 - q) ** 2, 0, 1)); a = a * f; b = b * f
        if capb:
            q = np.clip((1 - v) * L / capb, 0, 1); f = np.sqrt(np.clip(1 - (1 - q) ** 2, 0, 1)); a = a * f; b = b * f
    th = np.linspace(0, TAU, nu + 1) + start
    ct, st = np.cos(th), np.sin(th)
    if power != 2.0:
        d = (np.abs(ct) ** power + np.abs(st) ** power) ** (-1 / power)
        ct, st = ct * d, st * d
    U, V = np.meshgrid(np.linspace(0, 1, nu + 1), v)
    k = prof(U, V) if prof else np.ones_like(U)
    k[:, -1] = k[:, 0]
    if twist:
        tw = twist * V
        c2, s2 = np.cos(tw), np.sin(tw)
        X = ct[None] * c2 - st[None] * s2; Y = ct[None] * s2 + st[None] * c2
    else:
        X = np.broadcast_to(ct, U.shape); Y = np.broadcast_to(st, U.shape)
    P = C[:, None] + A[:, None] * (X * k * a[:, None])[..., None] + B[:, None] * (Y * k * b[:, None])[..., None]
    P[:, -1] = P[:, 0]
    return P


def ball(c, r, nu=24, nv=16, deform=None, top=0.0, bot=1.0, start=0.0):
    """Ellipsoid, poles on y. u=0 at the front (+x) minus half a turn so the seam is at the back."""
    r = np.broadcast_to(np.asarray(r, np.float64), (3,))
    U, V = grid(nu, nv)
    th = (U - 0.5) * TAU + start
    ph = lerp(top, bot, V) * PI
    D = np.stack([np.sin(ph) * np.cos(th), np.cos(ph), np.sin(ph) * np.sin(th)], -1)
    P = D * r
    if deform:
        P = deform(P, D)
    P[:, -1] = P[:, 0]
    return P + np.asarray(c, np.float64)


def lathe(prof, nu=24, nv=None, c=(0, 0, 0), smooth=True, wob=None, start=0.0):
    """Turned shape: prof [(r, y), ...] from the top down."""
    p = np.asarray(prof, np.float64)
    n = nv or (len(p) - 1)
    q = spline(p, np.linspace(0, 1, n + 1)) if smooth else p if nv is None else np.stack([np.interp(np.linspace(0, 1, n + 1), np.linspace(0, 1, len(p)), p[:, k]) for k in (0, 1)], 1)
    U, V = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, len(q)))
    th = (U - 0.5) * TAU + start
    r = np.maximum(q[:, 0], 0)[:, None] * np.ones_like(U)
    y = q[:, 1][:, None] * np.ones_like(U)
    if wob:
        r, y = wob(U, V, r, y)
    P = np.stack([r * np.cos(th), y, r * np.sin(th)], -1)
    P[:, -1] = P[:, 0]
    return P + np.asarray(c, np.float64)


def panel(fn, nu, nv, t=0.012, edge=None):
    """Cloth with thickness, front and lining in one closed loop. fn(u, v) -> points (…,3), u,v 0..1.
    Returns (P, pu, side): pu = place across the cloth per column, side 0 front 1 lining."""
    k = nu + 1
    uf = np.linspace(0, 1, k)
    cols = np.concatenate([uf, uf[::-1], uf[:1]])
    side = np.concatenate([np.zeros(k), np.ones(k), np.zeros(1)])
    v = np.linspace(0, 1, nv + 1)
    U, V = np.meshgrid(cols, v)
    e = 1e-3
    C = fn(U, V)
    n = unit(np.cross(fn(np.minimum(U + e, 1), V) - fn(np.maximum(U - e, 0), V), fn(U, np.minimum(V + e, 1)) - fn(U, np.maximum(V - e, 0))))
    th = np.full(len(cols), t / 2); th[0] = th[k - 1] = th[k] = th[-2] = th[-1] = t * 0.28
    sg = np.where(side > 0, -1.0, 1.0)
    P = C + n * (sg * th)[None, :, None]
    return P, cols, side


def rot(axis, ang):
    a = unit(np.asarray(axis, np.float64)); c, s = np.cos(ang), np.sin(ang)
    x, y, z = a
    return np.array([[c + x * x * (1 - c), x * y * (1 - c) - z * s, x * z * (1 - c) + y * s],
                     [y * x * (1 - c) + z * s, c + y * y * (1 - c), y * z * (1 - c) - x * s],
                     [z * x * (1 - c) - y * s, z * y * (1 - c) + x * s, c + z * z * (1 - c)]])


class Place:
    """A local frame: origin and axes (columns). place(P) moves local points into the world."""
    def __init__(s, o=(0, 0, 0), R=None):
        s.o = np.asarray(o, np.float64); s.R = np.eye(3) if R is None else np.asarray(R, np.float64)

    def __call__(s, P):
        return np.asarray(P, np.float64) @ s.R.T + s.o

    def then(s, o=(0, 0, 0), R=None):
        R = np.eye(3) if R is None else R
        return Place(s(np.asarray(o, np.float64)), s.R @ R)


def axes(x=None, y=None, z=None):
    """Rotation from two given directions (columns x, y, z)."""
    if z is not None and x is None and y is None: x = (1, 0, 0) if abs(unit(np.asarray(z, np.float64))[0]) < .9 else (0, 1, 0)
    if x is not None and y is not None:
        x = unit(v3(*x)); y = v3(*y); y = unit(y - x * np.dot(x, y)); return np.stack([x, y, np.cross(x, y)], 1)
    if y is not None and z is not None:
        y = unit(v3(*y)); z = v3(*z); z = unit(z - y * np.dot(y, z)); return np.stack([np.cross(y, z), y, z], 1)
    x = unit(v3(*x)); z = v3(*z); z = unit(z - x * np.dot(x, z)); return np.stack([x, np.cross(z, x), z], 1)
