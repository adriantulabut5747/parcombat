"""Hair: a combed cap that follows the head and gathers to one point, loose locks, tails that swing."""
import zlib
import numpy as np
from .patch import *
from .paint import *


def ondir(b, d, lift):
    d = unit(np.asarray(d, np.float64)); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1)); s = np.array([1, .965, .985]) * b.R
    p = d * s; low = np.exp(-((d[..., 1] + .35) / .3) ** 2) * np.maximum(d[..., 0], 0) ** 2 * .018 * b.R / .27; p[..., 0] += low
    p[..., 2] *= 1 - .10 * np.clip(-d[..., 1], 0, 1) ** 2
    return b.hc + p + d * np.asarray(lift)[..., None]


def cap(b, paint, line, pole=(-.62, .78, 0), lift=.020, nu=56, nv=18, ridge=.006, rings=26, seed=1, vol=None, dens=1.2, bone='head', name='hair', far=2.75, curl=.016):
    """line(az) -> the height (el) where the hair ends; pole: where it all runs to; vol(d) adds body."""
    y = unit(np.asarray(pole, np.float64)); x = unit(np.cross(y, (0, 0, 1.0))); z = np.cross(x, y)
    if x[0] < 0: x, z = -x, -z
    th = np.linspace(-PI, PI, nu + 1); ph = np.linspace(.02, far, 260)
    D = np.cos(ph)[None, :, None] * y + np.sin(ph)[None, :, None] * (np.cos(th)[:, None, None] * x + np.sin(th)[:, None, None] * z)
    el = np.arcsin(np.clip(D[..., 1], -1, 1)); az = np.arctan2(D[..., 2], D[..., 0]); under = el < line(az); under[:, :60] = False
    e = np.where(under.any(1), under.argmax(1), 259); pe = ph[e]; k = np.array([1, 2, 1.0]) / 4
    pe = np.convolve(np.r_[pe[-2], pe, pe[1]], k, 'valid')
    v = np.r_[np.linspace(0, 1, nv + 1), 1.0, 1.0]; U, V = np.meshgrid(np.linspace(0, 1, nu + 1), v)
    P_ = .02 + (pe[None] - .02) * V; T = th[None] * np.ones_like(V)
    d = np.cos(P_)[..., None] * y + np.sin(P_)[..., None] * (np.cos(T)[..., None] * x + np.sin(T)[..., None] * z)
    n = len(v); L = np.full(U.shape, lift, np.float64); L = L + ridge * (np.sin(T * rings + 1.5 * np.sin(T * 5 + seed)) * .6 + np.sin(T * rings * 1.9 + seed) * .4) * sst(0, .25, V)
    if vol is not None: L = L + vol(d)
    L[nv] -= curl * .35; L[nv + 1] = -.004; L[nv + 2] = -.02
    P = ondir(b, d, L); P[:, -1] = P[:, 0]
    return b.m.add(P, paint, bone, wrap=True, dens=dens, name=name)


def lock(m, pts, w, h, paint, bone, normal=None, center=None, nu=10, nv=12, dens=1.0, twist=0.0, name='lock', cup=.35, power=2.0, stray=2, comb=.16):
    """A lock of hair along pts: w, h = keys [(t, half width / half thickness)]. Lies flat against `center`, or faces `normal`.
    Its root sinks into the head, its end closes, its surface is combed into strands, and `stray` thin strands leave it on their own way."""
    pts = np.asarray(pts, np.float64); sd = zlib.crc32(np.round(pts, 3).tobytes()) % 9973; nu = max(nu, 12) if comb else nu
    t = np.linspace(0, 1, nv + 1); t = np.r_[0, t[1] * .45, t[1:-1], 1 - (1 - t[-2]) * .35, 1]; nv = len(t) - 1; C = spline(pts, t) if len(pts) > 2 else pts[0] + (pts[1] - pts[0]) * t[:, None]
    T = unit(np.gradient(C, axis=0)); N = unit(C - np.asarray(center)) if center is not None else np.broadcast_to(np.asarray(normal, np.float64), C.shape)
    if center is None:       # carried along, so it never flips where the hair turns down
        N = np.array(N, np.float64); q = N[0]
        for i in range(len(N)): q = unit(q - T[i] * (q @ T[i])); N[i] = q
    N = unit(N - T * (N * T).sum(-1, keepdims=True)); S = np.cross(T, N)
    if twist: a = twist * t; N, S = N * np.cos(a)[:, None] + S * np.sin(a)[:, None], S * np.cos(a)[:, None] - N * np.sin(a)[:, None]
    W = curve(w, t) if isinstance(w, (list, tuple)) else np.full(nv + 1, w); H = curve(h, t) if isinstance(h, (list, tuple)) else np.full(nv + 1, h)
    if comb:
        blunt = W[-1] > .008; C = C - N * (.018 * np.exp(-(t / .06) ** 2))[:, None]; W = W * (.62 + .38 * np.sqrt(np.clip(t / .14, 0, 1))); H = H * (.30 + .70 * np.sqrt(np.clip(t / .14, 0, 1)))
        if blunt: e = np.sqrt(np.clip((1.012 - t) / .13, 0, 1)); W = W * (.30 + .70 * e); H = H * (.25 + .75 * e)
    th = np.linspace(0, TAU, nu + 1) + PI / 2; c, s = np.cos(th), np.sin(th)
    if comb:                # strands: ridges that run with the lock and wander a little
        g = np.sin(th * 5 + sd + 1.3 * np.sin(t[:, None] * 4 + sd)) * .6 + np.sin(th * 3 - sd + 1.1 * np.sin(t[:, None] * 6 + sd * .7)) * .4; g = 1 + comb * g * np.clip(t / .15, 0, 1)[:, None]; g[:, -1] = g[:, 0]; c, s = c * (1 + (g - 1) * .5), s * g
    P = C[:, None] + S[:, None] * (c * W[:, None])[..., None] + N[:, None] * (s * H[:, None] - cup * (c * c) * H[:, None])[..., None]
    P[:, -1] = P[:, 0]; out = m.add(P, paint, bone, wrap=True, dens=dens, name=name)
    rs = np.random.default_rng(sd)
    for k in range(stray if comb and W.max() > .016 else 0):
        q = np.linspace(.22, 1, 9); f = lambda A: np.stack([np.interp(q, t, A[:, i]) for i in range(3)], -1); side = (-1 if k % 2 else 1) * rs.uniform(.35, .85); go = rs.uniform(-.2, .55); end = rs.uniform(-.10, .05)
        wq, hq = np.interp(q, t, W), np.interp(q, t, H); CC = f(C) + f(S) * (side * wq * (1 - .15 * q) + go * W.max() * (q - .22) ** 2)[:, None] + f(N) * (hq * (1.0 - .55 * side ** 2) + .004 * q)[:, None] + f(T) * (end * np.linalg.norm(pts[-1] - pts[0]) * q ** 2)[:, None]
        ww = W.max() * rs.uniform(.16, .26) * np.sqrt(np.clip((q - .2) / .2, .05, 1)) * np.sqrt(np.clip((1.02 - q) / .5, 0, 1)); a = np.linspace(0, TAU, 6) + PI / 2; TT, NN = unit(f(T)), unit(f(N)); SS = np.cross(TT, NN)
        R = CC[:, None] + SS[:, None] * (np.cos(a) * ww[:, None])[..., None] + NN[:, None] * (np.sin(a) * ww[:, None] * .55)[..., None]; R[:, -1] = R[:, 0]
        wt = bone if not callable(bone) else (lambda P, U, V, b=bone: b(P, U, .22 + .78 * V)); m.add(R, paint, wt, wrap=True, dens=dens * .9, name=name + '_s')
    return out


def swing(m, name, parent, pts, w, h, paint, segs=4, normal=(0, 1, 0), nu=12, nv=16, dens=1.0, twist=0.0, cup=.2, stray=2, comb=.16, **k):
    """A tail of hair that hangs on a chain."""
    pts = np.asarray(pts, np.float64); J = spline(pts, np.linspace(0, 1, segs + 1)); names = m.chain(name, parent, J, **k)
    def wt(P, U, V):
        y = V * segs; return {n: np.clip(1 - np.abs(y - i), 0, 1) for i, n in enumerate(names)}
    return lock(m, pts, w, h, paint, wt, normal=normal, nu=nu, nv=nv, dens=dens, twist=twist, name=name, cup=cup, stray=stray, comb=comb), names
