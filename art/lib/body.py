"""The shared skeleton and body shapes every fighter is dressed on. Sizes come from `S`, so no two bodies are the same."""
import numpy as np
from .patch import *
from .paint import *
from .paint import M as Mat

BASE = dict(
    hipY=0.80, hipW=0.105, thigh=0.35, shin=0.335, ankle=0.095, foot=0.13,
    spineY=0.90, chestY=1.02, neckY=1.19, headY=1.235, headR=0.27, headUp=0.225,
    shY=1.145, shW=0.20, upper=0.265, fore=0.25, armA=0.80,   # armA: arms hang this far below level in the resting pose (radians)
    limb=1.0, arm=1.0, chest=1.0, belly=1.0, hand=1.0, boot=1.0)


class Body:
    def __init__(s, m, **o):
        s.m = m
        S = s.S = {**BASE, **o}
        m.meta['S'] = S
        b = m.bone
        b('hips', None, (0, S['hipY'], 0))
        b('spine', 'hips', (0, S['spineY'], 0))
        b('chest', 'spine', (0, S['chestY'], 0))
        b('neck', 'chest', (0, S['neckY'], 0))
        b('head', 'neck', (0, S['headY'], 0))
        s.hc = v3(0.012, S['headY'] + S['headUp'], 0)
        s.R = S['headR']
        s.arm, s.leg, s.hand = {}, {}, {}
        for k, z in (('R', 1), ('L', -1)):
            d = v3(0, -np.sin(S['armA']), z * np.cos(S['armA']))
            sh = v3(0, S['shY'], z * S['shW']); el = sh + d * S['upper'] + v3(-0.006, 0, 0); wr = el + unit(d + v3(0.05, 0, 0)) * S['fore']
            b('clav' + k, 'chest', (0, S['shY'] + 0.01, z * 0.055))
            b('arm' + k, 'clav' + k, sh); b('fore' + k, 'arm' + k, el); b('hand' + k, 'fore' + k, wr)
            X = unit(wr - el); Y = unit(np.cross(v3(1, 0, 0), X) * z); T = unit(np.cross(X, Y)) * (-z)   # X along, Y back of the hand, T thumb side
            H = S['hand']
            s.hand[k] = dict(o=wr, X=X, Y=Y, T=T, z=z)
            at = lambda x, y, t, wr=wr, X=X, Y=Y, T=T: wr + (X * x + Y * y + T * t) * H
            s.hand[k]['at'] = at
            b('fA' + k, 'hand' + k, at(0.082, 0.002, 0)); b('fB' + k, 'fA' + k, at(0.126, -0.004, 0)); b('th' + k, 'hand' + k, at(0.030, -0.010, 0.040))
            b('wpn' + k, 'hand' + k, at(0.066, -0.031, 0))
            hp = v3(0, S['hipY'] - 0.03, z * S['hipW']); kn = hp + v3(0.010, -S['thigh'], z * 0.012); an = kn + v3(-0.016, -S['shin'], z * 0.008)
            b('thigh' + k, 'hips', hp); b('shin' + k, 'thigh' + k, kn); b('foot' + k, 'shin' + k, an)
            b('toe' + k, 'foot' + k, (an[0] + S['foot'], 0.035, an[2] + z * 0.018))
            s.arm[k] = [sh, el, wr]; s.leg[k] = [hp, kn, an]
        s.tor = m.ylevels([('hips', S['hipY'] - 0.02), ('hips', S['hipY'] + 0.015), ('spine', S['spineY'] + 0.02), ('chest', S['chestY'] + 0.03), ('chest', S['neckY'] - 0.03), ('neck', S['neckY'] + 0.04)])

    # ---- weights
    def armw(s, k, blend=(0.05, 0.06, 0.045, 0.03)):
        X = s.hand[k]['X']
        return s.m.along(['chest', 'arm' + k, 'fore' + k, 'hand' + k], list(blend), tip=s.arm[k][2] + X * 0.1) if False else _limbw(s.m, ['clav' + k, 'arm' + k, 'fore' + k, 'hand' + k], blend, s.arm[k][2] + X * 0.1)

    def legw(s, k, blend=(0.05, 0.075, 0.06, 0.03)):
        return _limbw(s.m, ['hips', 'thigh' + k, 'shin' + k, 'foot' + k], blend, s.leg[k][2] + v3(0, -0.1, 0))

    # ---- shapes
    def torso(s, paint, grow=0.0, y0=None, y1=None, nu=28, nv=18, w=None, d=None, bone=None, belly=0.0, dens=1.0, prof=None, power=2.35, name='torso', breast=0.0, lean=0.0):
        """A ribcage-to-hips loft; w, d: extra keys [(t, half width), ...] top to bottom."""
        S = s.S; c = S['chest'] * S['limb']; b = S['belly'] * S['limb']
        y0 = S['neckY'] + 0.015 if y0 is None else y0
        y1 = S['hipY'] - 0.075 if y1 is None else y1
        top, bot = S['neckY'] + 0.015, S['hipY'] - 0.075
        W = w or [(0, .066), (.09, .108), (.2, .172), (.34, .182 * c), (.55, .152 * (c + b) / 2), (.70, .140 * b), (.86, .158 * b), (1, .150 * b)]
        D = d or [(0, .062), (.09, .078), (.2, .106 * c), (.36, .128 * c), (.55, .112 * (c + b) / 2), (.70, .104 * b), (.86, .118 * b), (1, .112 * b)]
        v = np.linspace(0, 1, nv + 1); y = lerp(y0, y1, v); t = (top - y) / (top - bot)
        U, V = np.meshgrid(np.linspace(0, 1, nu + 1), v)
        th = (U - .5) * TAU
        ww = np.interp(t, *zip(*[(a, q) for a, q in zip(np.linspace(0, 1, 60), curve(W, np.linspace(0, 1, 60)))]))[:, None] + grow
        dd = np.interp(t, *zip(*[(a, q) for a, q in zip(np.linspace(0, 1, 60), curve(D, np.linspace(0, 1, 60)))]))[:, None] + grow
        ct, st = np.cos(th), np.sin(th); q = (np.abs(ct) ** power + np.abs(st) ** power) ** (-1 / power)
        fx = np.where(ct > 0, 1.0 + belly * np.exp(-((t[:, None] - .62) / .22) ** 2), 1.0)
        x = ct * q * dd * fx + 0.006 * np.sin(t[:, None] * PI)
        if breast:
            for z0 in (-.062, .062):
                x = x + breast * np.exp(-((st * q * ww - z0) / .05) ** 2 - ((t[:, None] - .33) / .10) ** 2) * (ct > 0)
        P = np.stack([x, np.broadcast_to(y[:, None], U.shape), st * q * ww], -1)
        if prof:
            P = prof(P, U, V)
        P[:, -1] = P[:, 0]
        return s.m.add(P, paint, bone or s.tor, wrap=True, dens=dens, name=name)

    def neck(s, paint, r=0.055):
        S = s.S
        P = loft([(0, S['neckY'] - 0.05, 0), (0.004, S['headY'] + 0.03, 0)], r, r, nu=14, nv=4)
        return s.m.add(P, paint, s.m.ylevels([('chest', S['neckY'] - 0.03), ('neck', S['neckY'] + 0.02), ('head', S['headY'] + 0.03)]), wrap=True, dens=0.6, name='neck')

    def sleeve(s, k, paint, t0=-0.22, t1=1.96, r=None, nu=18, nv=16, power=2.0, prof=None, dens=1.0, name='sleeve', bone=None, squash=1.0, **kw):
        """Along the arm: t 0 shoulder, 1 elbow, 2 wrist. r: [(t, radius)...]"""
        S = s.S; a = S['arm'] * S['limb']
        A = s.arm[k]; X = s.hand[k]['X']
        def at(t):
            t = np.asarray(t)[..., None]
            d0 = unit(A[1] - A[0])
            return np.where(t < 1, A[0] + (A[1] - A[0]) * t, np.where(t < 2, A[1] + (A[2] - A[1]) * (t - 1), A[2] + X * (t - 2) * 0.25))
        r = r or [(-.3, .058), (0, .073), (.45, .066), (.95, .056), (1.35, .058), (1.95, .045)]
        path = at(np.linspace(t0, t1, 9))
        rr = [((t - t0) / (t1 - t0), q * a) for t, q in r if t0 <= t <= t1]
        rr = [(0, float(curve(r, t0)) * a)] + [q for q in rr if 0 < q[0] < 1] + [(1, float(curve(r, t1)) * a)]
        P = loft(path, rr, [(t, q * squash) for t, q in rr], nu=nu, nv=nv, up=(1, 0, 0), power=power, prof=prof, start=PI / 2 if False else 0, **kw)
        return s.m.add(P, paint, bone or s.armw(k), wrap=True, dens=dens, name=name)

    def limb(s, k, paint, t0=-0.10, t1=1.9, r=None, nu=18, nv=16, power=2.0, prof=None, dens=1.0, name='leg', bone=None, **kw):
        """Along the leg: t 0 hip, 1 knee, 2 ankle."""
        S = s.S; a = S['limb']
        A = s.leg[k]
        def at(t):
            t = np.asarray(t)[..., None]
            return np.where(t < 1, A[0] + (A[1] - A[0]) * t, A[1] + (A[2] - A[1]) * (t - 1))
        r = r or [(-.2, .098), (.05, .104), (.5, .090), (1.0, .072), (1.35, .072), (2, .054)]
        path = at(np.linspace(t0, t1, 9))
        rr = [(0, float(curve(r, t0)) * a)] + [((t - t0) / (t1 - t0), q * a) for t, q in r if t0 < t < t1] + [(1, float(curve(r, t1)) * a)]
        P = loft(path, rr, nu=nu, nv=nv, up=(1, 0, 0), power=power, prof=prof, **kw)
        return s.m.add(P, paint, bone or s.legw(k), wrap=True, dens=dens, name=name)

    def boot(s, k, paint, sole=None, top=0.24, r=0.060, toe=1.0, width=0.064, heel=0.0, dens=1.0, nu=20, tall=0.062, cap=0.5, point=0.0, nv=20):
        """A chunky boot: shaft, ankle, rounded toe, and a sole of its own."""
        S = s.S; B = S['boot']; A = s.leg[k][2]; z = 1 if k == 'R' else -1
        ax, az = A[0], A[2]
        yaw = z * 0.13
        c, q = np.cos(yaw), np.sin(yaw)
        L = S['foot'] * toe * B
        def pl(x, y, zz=0.0):
            return v3(ax + x * c - zz * q, y, az + x * q + zz * c)
        ground = 0.022 + heel * 0
        path = [pl(0.004, top), pl(0.0, top * 0.62 + 0.03), pl(-0.012, 0.105 * B), pl(0.012 * B, 0.071 * B), pl(0.075 * B, 0.060 * B), pl(L * 0.85 + 0.01, 0.054 * B), pl(L + 0.055 * B, 0.046 * B)]
        P = loft(path, [(0, r), (.25, r * 1.0), (.42, 0.066 * B), (.55, 0.064 * B), (.72, 0.056 * B), (.88, 0.052 * B), (1, 0.035 * B)],
                 [(0, r), (.25, r * 0.98), (.42, 0.058 * B), (.55, width * .96 * B), (.72, width * B), (.88, width * .98 * B), (1, width * 0.62 * B)],
                 nu=nu, nv=nv, up=(1, 0, 0), capb=0.05 * B, power=2.15)
        # stand flat: nothing under the sole line, heel filled
        lo = 0.024
        P[..., 1] = np.where(P[..., 1] < lo, lo + (P[..., 1] - lo) * 0.05, P[..., 1])
        w = _limbw(s.m, ['shin' + k, 'foot' + k, 'toe' + k], (0.05, 0.05, 0.035), s.m.pos('toe' + k) + pl(0.1, 0) - pl(0, 0))
        s.m.add(P, paint, w, wrap=True, dens=dens, name='boot')
        if sole is not None:
            U, V = np.meshgrid(np.linspace(0, 1, 23), np.array([0, .12, .5, .88, 1, 1]))
            th = U * TAU
            ex = np.where(np.cos(th) > 0, L + 0.052 * B, 0.066 * B); wd = (width + 0.007) * B * (1 + 0.10 * np.cos(th) - 0.05 * np.cos(2 * th))
            pw = 2.5; e = (np.abs(np.cos(th)) ** pw + np.abs(np.sin(th)) ** pw) ** (-1 / pw)
            lx = np.cos(th) * e * ex + 0.004; lz = np.sin(th) * e * wd
            sc = np.array([.93, 1, 1, 1, .95, .0])[:, None]
            y = np.array([.036, .034, .018, .003, .0, .0])[:, None] * np.ones_like(U)
            y = y + heel * np.where(lx < 0.03, 0, 0)
            Q = np.stack([ax + (lx * c - lz * q) * sc, y, az + (lx * q + lz * c) * sc], -1); Q[:, -1] = Q[:, 0]
            s.m.add(Q, sole, w, wrap=True, dens=dens * .8, name='sole')

    def glove(s, k, paint, finger=None, thumb=None, fat=1.0, dens=1.15, claws=None):
        """Palm, four fingers in two bending pieces, thumb."""
        h = s.hand[k]; at = h['at']; H = s.S['hand']
        finger = finger or paint; thumb = thumb or finger
        Y, T, X = h['Y'], h['T'], h['X']
        P = loft([at(-0.018, 0, 0), at(0.018, 0.001, 0.001), at(0.055, 0.001, 0.002), at(0.092, -0.002, 0)],
                 [(0, .034 * H), (.3, .044 * H * fat), (.7, .052 * H * fat), (1, .047 * H * fat)], [(0, .032 * H), (.3, .033 * H * fat), (.7, .031 * H * fat), (1, .024 * H * fat)],
                 nu=16, nv=9, up=T, power=2.7, capb=0.022 * H)
        s.m.add(P, paint, 'hand' + k, wrap=True, dens=dens, name='palm')
        w = _limbw(s.m, ['hand' + k, 'fA' + k, 'fB' + k], (0.01, 0.016, 0.014), at(0.17, 0, 0))
        for i, (t, ln, r) in enumerate(((.036, .92, .0152), (.0125, 1.04, .0162), (-.0115, 1.0, .0158), (-.034, .84, .0142))):
            r = r * fat * H
            P = loft([at(0.070, 0.003, t), at(0.100, 0.002, t * 1.02), at(0.128, -0.004, t * 1.0), at(0.082 + 0.088 * ln, -0.014, t * .95)],
                     [(0, r * 1.05), (.5, r * 1.02), (1, r * .86)], nu=8, nv=9, up=T, capb=0.013 * H)
            s.m.add(P, finger, w, wrap=True, dens=dens * .9, name='finger')
        P = loft([at(0.012, -0.008, 0.026), at(0.036, -0.013, 0.050), at(0.064, -0.016, 0.064), at(0.092, -0.018, 0.066)], [(0, .019 * H * fat), (.5, .0185 * H * fat), (1, .015 * H * fat)], nu=8, nv=8, up=Y, capb=0.014 * H)
        s.m.add(P, thumb, _limbw(s.m, ['hand' + k, 'th' + k], (0.01, 0.014), at(0.09, -0.018, 0.066)), wrap=True, dens=dens * .9, name='thumb')

    def hold(s, k):
        """The grip's frame: x the way the edge (knuckles) faces, y up the weapon (thumb side), z across."""
        h = s.hand[k]
        return Place(s.m.pos('wpn' + k), np.stack([h['X'], h['T'], np.cross(h['X'], h['T'])], 1))

    def head(s, paint, r=None, nu=36, nv=26, deform=None, squash=(1.0, 0.965, 0.985), dens=1.5):
        R = s.R if r is None else r
        def df(P, D):
            # a big round head with a soft chin and full cheeks
            P = P.copy()
            low = np.clip(-D[..., 1], 0, 1)
            P[..., 0] += 0.018 * R / .27 * np.exp(-((D[..., 1] + .35) / .3) ** 2) * np.clip(D[..., 0], 0, 1) ** 2
            P[..., 2] *= 1 - 0.10 * low ** 2
            return deform(P, D) if deform else P
        P = ball(s.hc, np.array(squash) * R, nu, nv, df)
        return s.m.add(P, paint, 'head', wrap=True, dens=dens, name='head')

    def onhead(s, az, el, lift=0.0, r=None):
        """A point on the head: az from the front toward the right side, el up (radians), and the way out."""
        d = v3(np.cos(el) * np.cos(az), np.sin(el), np.cos(el) * np.sin(az))
        R = (s.R if r is None else r)
        p = d * np.array([1, .965, .985]) * R
        p[0] += 0.018 * R / .27 * np.exp(-((d[1] + .35) / .3) ** 2) * max(d[0], 0) ** 2
        return s.hc + p + d * lift, d

    def eyes(s, az=0.40, el=-0.10, tall=0.040, wide=0.0185, deep=0.012, paint=None, slant=0.0, brow=None, browup=0.075, browlen=0.062, browr=0.0085, browtilt=0.08):
        def ink(c):
            m = plain(c, '#0b0a0c', 0.12)
            d = np.hypot((c.u - 0.415) / 0.05, (c.v - 0.33) / 0.10)
            d2 = np.hypot((c.u - 0.56) / 0.03, (c.v - 0.66) / 0.05)
            m.paint(rgb('#f4f1ea'), ss(1.1, .8, d)); m.glow += ss(1.1, .8, d) * .25
            m.paint(rgb('#6f6a70'), ss(1.1, .7, d2) * .7)
            return m
        for k, z in (('R', 1), ('L', -1)):
            p, d = s.onhead(z * az, el, -0.004)
            s.m.bone('eye' + k, 'head', p)
            F = Place(p, axes(x=d, y=(0, 1, 0)) @ rot((1, 0, 0), z * slant))
            P = F(ball((0, 0, 0), (deep, tall, wide), 12, 10))
            s.m.add(P, paint or ink, 'eye' + k, wrap=True, dens=1.6, name='eye')
            if brow is not None:
                p, d = s.onhead(z * az, el + browup / s.R * 1.15, 0.001)
                s.m.bone('brow' + k, 'head', p)
                pts = [s.onhead(z * (az + q * browlen / s.R / 2), el + browup / s.R * 1.15 + (abs(q) * -.03 + q * browtilt), 0.003)[0] for q in (-1, -.4, .3, 1)]
                P = loft(pts, [(0, browr * .8), (.3, browr * 1.15), (.8, browr * .8), (1, browr * .3)], [(0, browr * .5), (1, browr * .3)], nu=8, nv=8, capa=.004, capb=.004)
                s.m.add(P, brow, 'brow' + k, wrap=True, dens=1.2, name='brow')

    def mouth(s, el=-0.42, wide=0.034, tall=0.020, paint=None):
        def dark(c):
            m = plain(c, '#2a0d0e', 0.4)
            m.paint(rgb('#efe6d6'), ss(.30, .34, c.v) * ss(.47, .43, c.v))
            m.paint(rgb('#8e3a3a'), ss(.60, .72, c.v))
            return m
        p, d = s.onhead(0, el, -0.007)
        s.m.bone('mouth', 'head', p)
        F = Place(p, axes(x=d, y=(0, 1, 0)))
        s.m.add(F(ball((0, 0, 0), (0.010, tall, wide), 12, 8)), paint or dark, 'mouth', wrap=True, dens=1.2, name='mouth')

    def ears(s, paint, az=1.62, el=-0.08, r=0.046):
        for k, z in (('R', 1), ('L', -1)):
            p, d = s.onhead(z * az, el, -0.006)
            F = Place(p, axes(x=d, y=(0.25, 1, 0)))
            def df(P, D):
                # a rolled rim, a ridge inside it, the hollow, the little flap in front, a lobe
                P = P.copy(); y, q = D[..., 1], D[..., 2] * z; f = ss(-.05, .25, D[..., 0]); rho = np.hypot(y, q); g = r / .046
                h = .0125 * np.exp(-((rho - .84) / .13) ** 2) * ss(-.86, -.30, y - .35 * q) * (1 - .55 * ss(-.55, -.95, q) * ss(.55, .1, np.abs(y)))
                h += .0065 * np.exp(-((np.hypot(y - .02, q + .22) - .60) / .11) ** 2) * ss(-.15, .20, q) - .0190 * np.exp(-(((y + .06) / .36) ** 2 + ((q + .20) / .30) ** 2)) - .0060 * np.exp(-((rho - .60) / .10) ** 2) * ss(-.1, .4, q + y * .4)
                h += .0100 * np.exp(-(((y + .10) / .17) ** 2 + ((q + .74) / .15) ** 2)) + .0050 * np.exp(-(((y + .82) / .22) ** 2 + ((q + .10) / .30) ** 2))
                P[..., 0] += h * f * g; P[..., 2] *= 1 + .26 * y; P[..., 2] += .10 * r * z * y; return P
            s.m.add(F(ball((0, 0, 0), (0.018, r, r * .74), 30, 22, df)), paint, 'head', wrap=True, dens=1.15, name='ear')

    def nose(s, paint, r=0.020, el=-0.17, out=0.004):
        p, d = s.onhead(0, el, out)
        s.m.add(ball(p, (r * 1.05, r * .85, r * 1.1), 12, 8), paint, 'head', wrap=True, dens=1.2, name='nose')

    def belt(s, paint, y, half=0.022, grow=0.012, nu=30, bone=None, tilt=0.0, t=0.010, dens=1.2, power=2.35):
        """A belt that follows the torso at height y."""
        S = s.S; m = s.m
        ref = [p for p in m.patches if p.name == 'torso'][-1]
        ys = ref.P[:, :-1, 1].mean(1); o = np.argsort(ys)
        th = np.linspace(-PI, PI, nu + 1)
        a = np.interp(y, ys[o], np.abs(ref.P[:, :-1, 0]).max(1)[o]) + grow; b = np.interp(y, ys[o], np.abs(ref.P[:, :-1, 2]).max(1)[o]) + grow
        ct, st = np.cos(th), np.sin(th); q = (np.abs(ct) ** power + np.abs(st) ** power) ** (-1 / power)
        prof = [(-1, -t), (-1, 0), (-.82, t * .55), (0, t * .8), (.82, t * .55), (1, 0), (1, -t)]
        rows = []
        for h, g in prof:
            rows.append(np.stack([ct * q * (a + g), y - h * half + tilt * ct * q * a, st * q * (b + g)], -1))
        P = np.array(rows); P[:, -1] = P[:, 0]
        return m.add(P, paint, bone or s.tor, wrap=True, dens=dens, name='belt')

    def onbody(s, y, az, lift=0.0, name='torso'):
        """A point on the torso at height y, az from the front to the right; and the way out."""
        ref = [p for p in s.m.patches if p.name == name][-1]
        ys = ref.P[:, :-1, 1].mean(1); i = int(np.argmin(np.abs(ys - y)))
        ring = ref.P[i, :-1]; nr = ref.N[i, :-1]
        a = np.arctan2(ring[:, 2], ring[:, 0]); j = int(np.argmin(np.abs(np.angle(np.exp(1j * (a - az))))))
        p = ring[j].copy(); p[1] = y
        n = nr[j]; return p + n * lift, n


def _limbw(m, names, bl, tip):
    J = [m.pos(n) for n in names]

    def f(P, U, V):
        W = {}; left = np.ones(P.shape[:-1])
        for i in range(len(names) - 1):
            a, b = J[i], J[i + 1]; nxt = J[i + 2] if i + 2 < len(J) else np.asarray(tip)
            d = unit(unit(b - a) + unit(nxt - b)); t = (P - b) @ d
            w = np.clip(t / (2 * bl[i + 1]) + .5, 0, 1); w = w * w * (3 - 2 * w)
            W[names[i]] = left * (1 - w); left = left * w
        W[names[-1]] = left
        return W
    return f


def wrinkle(amp=.05, rings=7, seed=0, at=None, spiral=1.0):
    """Real folds in a sleeve or a trouser leg: slanting rolls, deeper at `at` (0..1 along)."""
    def f(U, V):
        a = U * TAU
        k = np.sin(V * rings * TAU + spiral * np.sin(a + seed) * 1.6 + seed) * .6 + np.sin(V * rings * 1.7 * TAU - 1.3 * np.sin(a * 2 + seed * 2)) * .4
        w = 1.0 if at is None else .35 + .9 * np.exp(-((V - at) / .16) ** 2)
        return 1 + amp * k * w * np.minimum(1, np.minimum(V, 1 - V) * 12)
    return f


# ---------- small things many fighters wear ----------

def buckle(m, F, bone, w=0.05, h=0.045, t=0.011, bar=0.0085, paint=None, seed=0):
    """A square ring buckle with a tongue."""
    pts = [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
    path = []
    for i in range(4):
        a, b = np.array(pts[i]), np.array(pts[(i + 1) % 4])
        for q in (.12, .5, .88): path.append(a + (b - a) * q)
    ring = spline(np.array([(0, y, x) for x, y in path]), np.linspace(0, 1, 25), closed=True)
    P = loft_closed(ring, bar / 2 * 1.2, t / 2, up=(1, 0, 0))
    p = paint or (lambda c: gold(c, seed=seed))
    m.add(F(P), p, bone, wrap=True, dens=1.0, name='buckle')
    m.add(F(loft([(t * .2, 0, -w / 2), (t * .7, 0, 0), (t * .3, 0, w / 2 + .003)], bar * .42, nu=8, nv=4, capa=.003, capb=.003)), p, bone, wrap=True, dens=.8, name='tongue')


def loft_closed(ring, ra, rb=None, nu=8, up=(0, 1, 0), power=2.4):
    """A tube round a closed ring of points (first = last)."""
    rb = rb or ra
    n = len(ring) - 1
    T = unit(np.roll(ring[:-1], -1, 0) - np.roll(ring[:-1], 1, 0))
    U = np.asarray(up, np.float64); A = unit(U - T * (T @ U)[:, None]); B = np.cross(T, A)
    th = np.linspace(0, TAU, nu + 1); ct, st = np.cos(th), np.sin(th); q = (np.abs(ct) ** power + np.abs(st) ** power) ** (-1 / power)
    P = ring[:-1, None] + A[:, None] * (ct * q * ra)[None, :, None] + B[:, None] * (st * q * rb)[None, :, None]
    P = np.concatenate([P, P[:1]], 0); P[:, -1] = P[:, 0]
    return P


def box(F, size, power=5.0, nu=20, nv=6, r=0.25):
    """A soft-edged box, y up, centred."""
    sx, sy, sz = np.asarray(size) / 2
    V = np.array([0, .0, .06, .2, .8, .94, 1, 1]); k = np.array([0, 1 - r, 1 - r * .3, 1, 1, 1 - r * .3, 1 - r, 0]); y = np.array([1, 1, .97, .85, -.85, -.97, -1, -1]) * sy
    th = np.linspace(0, TAU, nu + 1) + PI / nu; ct, st = np.cos(th), np.sin(th); q = (np.abs(ct) ** power + np.abs(st) ** power) ** (-1 / power)
    P = np.stack([ct * q * sx * k[:, None], np.broadcast_to(y[:, None], (len(k), nu + 1)), st * q * sz * k[:, None]], -1)
    P[:, -1] = P[:, 0]
    return F(P)


def sheetz(outline_fn, nu, nv, thick, F):
    """Two faces of a flat shape in the xy plane; outline_fn(u, v) -> (x, y), thick(u, v) half thickness. Returns two grids."""
    U, V = grid(nu, nv); x, y = outline_fn(U, V); z = thick(U, V)
    return F(np.stack([x, y, z], -1)), F(np.stack([x, y, -z], -1))
