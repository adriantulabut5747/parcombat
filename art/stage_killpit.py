"""The Kill Pit: a hole dug in the jungle. Log walls, mud, crocodiles behind sharpened stakes, a fire basket, light falling through the leaves."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.stage import *
s = Stage('killpit'); LOG, STAKE, MUD, ROPE = '#5b4a38', '#8c6b45', '#4d3a28', '#a5855a'; FIRE = (1.0, .47, .15)
s.world = (.060, .078, .058); s.sun = ((.42, .80, .30), (1.0, .90, .66), 3.4, .05); s.meta['emit'] = 7.0
# ---------- the ground: trampled mud with ruts, water in the low places, straw, old planks sunk in
def ground(c):
    k = mudground(c, MUD, 3, .75); k.h *= .55; x, z = c.P[..., 0], c.P[..., 2]
    r1 = np.abs(z - .55 - .18 * np.sin(x * .7) - .1 * fbm(c.P, .8, 3, 5)); rut = ss(.16, .04, r1); k.h -= rut * .018; k.tint(.72, rut); tread = np.abs(((x + z * .3) / .11) % 1 - .5); k.h += rut * ss(.2, .35, tread) * .006
    f = voronoi(np.stack([x, x * 0, z], -1), 2.6, 7); pr = ss(.17, .11, f[0]) * (rnd(np.floor(f[2] * 9999), 8) > .6); k.h -= pr * .010; k.tint(.7, pr)     # old footprints
    st = fbm(np.stack([x * 34, x * 0, z * 34], -1) + 3 * fbm(c.P, 2, 3, 9)[..., None], 1, 3, 10); m = ss(.33, .40, st) * ss(.05, .3, fbm(c.P, 1.3, 4, 11)); k.over(straw(c, '#a78c50', seed=12), m * .8, .003)
    gr = ss(.18, .42, fbm(c.P, 1.2, 5, 13) + .55 * ss(-2.0, -2.9, z)); g = M(c, shade(rgb('#4a5c2b'), .6 + 1.0 * (.5 + fbm(c.P, 30, 4, 14))), .010, .9); g.h += (fbm(c.P, 70, 3, 15) + .5) * .012; k.over(g, gr * .9, .004)
    lv = voronoi(np.stack([x, x * 0, z], -1), 6.5, 16); on = ss(.24, .17, lv[0] * (1 + .5 * np.sin(np.arctan2(z * 7, x * 9) * 2))) * (rnd(np.floor(lv[2] * 9999), 17) > .82); k.over(M(c, shade(rgb('#8a6a2c'), .7 + .7 * rnd(np.floor(lv[2] * 9999), 18)), 0, .7), on, .004)
    for i, (px, pz, a) in enumerate(((-3.6, -1.4, .10), (3.4, .9, -.14), (.3, -2.0, .04), (-5.2, 1.3, .22))):
        u, v = (x - px) * np.cos(a) + (z - pz) * np.sin(a), -(x - px) * np.sin(a) + (z - pz) * np.cos(a); d = np.maximum(np.abs(u) - .82, np.abs(v) - .12) + .03 * fbm(c.P, 5, 3, 20 + i); w = wood(c, '#5d452e', seed=21 + i, along='h'); k.over(w, ss(.01, -.02, d) * ss(-.2, .1, fbm(c.P, 2.4, 3, 25 + i) + .1), .008)
    return k
for i, (x0, x1) in enumerate(((-10.5, -5.2), (-5.2, 0), (0, 5.2), (5.2, 10.5))):
    U, V = grid(12, 20); P = np.stack([x0 + (x1 - x0) * U, .028 * fbm(np.stack([(x0 + (x1 - x0) * U) * .8, U * 0, V * 6], -1).astype(np.float32), 1, 3, 4) - .01, -3.1 + 7.95 * V], -1); s.add(P, ground, out=UP, dens=(1.0 if i in (1, 2) else .55), name='floor')
# ---------- walls of stacked logs either side of the pen
def lash(x, y, z, r, part='set', seed=1):
    for j in range(4): s.add(loft_closed(np.array([(x + (j - 1.5) * .022, y + np.sin(a) * r * 1.08, z + np.cos(a) * r * 1.08) for a in np.linspace(0, TAU, 15)]), .013, nu=6), lambda c: rope(c, ROPE, .022, seed), part, wrap=True, dens=.6)
def stack(x0, x1, z, n, r=.17, seed=1):
    g = np.random.default_rng(seed); y = r * .8
    for i in range(n): rr = r * g.uniform(.88, 1.12); logs(s, x0 - g.uniform(0, .12), x1 + g.uniform(0, .12), y, z + g.uniform(-.03, .03), rr, seed=seed * 10 + i, dens=.8, ends=(i > n - 3)); y += rr * 1.86
    return y
def upright(x, z, h, r=.13, seed=1, part='set', point=False, lean=0.0):
    tp = [(x, -.2, z), (x + lean * .5, h * .5, z), (x + lean, h - .02, z)]; bk = lambda c: moss((lambda k, b: (k.tint((.6 + .7 * b).astype(np.float32), 1), k.dent(-(b * .014)), k)[2])(wood(c, LOG, seed=seed), fbm(np.stack([c.P[..., 0] * 14, c.P[..., 1] * 2, c.P[..., 2] * 14], -1), 1, 5, seed, ridged=True)), c, .3 * ss(.5, 0, c.P[..., 1]), seed + 1)
    if not point: s.add(loft(tp, [(0, r * 1.05), (1, r * .96)], nu=12, nv=7), bk, part, wrap=True, dens=.85); s.add(np.array([[(x + lean + q * r * np.cos(a), h, z + q * r * np.sin(a)) for a in np.linspace(0, TAU, 13)] for q in (1.0, .5, .01)]), lambda c: (lambda k, d: (k.tint((.7 + .35 * np.sin(d * 200)).astype(np.float32), 1), k)[1])(plain(c, '#b58d5b', .8), np.hypot(c.P[..., 0] - x - lean, c.P[..., 2] - z)), part, out=UP, dens=.7)
    else:
        def pt(c): k = bk(c); w = wood(c, '#c09a66', seed=seed + 3, wear=.1); cut = ss(.40, .32, c.v * c.h + .05 * np.sin(c.u * TAU * 4 + seed)); k.over(w, cut, -.004); k.paint(rgb('#4c1f16'), cut * ss(.14, .02, c.v * c.h) * (rnd(seed, 2) > .6) * .7); return k
        s.add(loft(tp[::-1], [(0, .006), (.34 / h, r), (1, r * 1.05)], nu=10, nv=14), pt, part, wrap=True, dens=.85)
for sg in (-1, 1):
    a, b = (-8.6, -2.95) if sg < 0 else (2.95, 8.6); top = stack(a, b, -3.30, 5, .175, 3 + (sg > 0)); 
    for x in ([-7.4, -5.15, -3.02] if sg < 0 else [3.02, 5.15, 7.4]): upright(x, -3.02, 1.86 + .1 * ((int(abs(x) * 7)) % 3), .135, int(abs(x) * 13) + (sg > 0)); [lash(x, y, -3.02 - .14, .30, seed=int(abs(x) * 5) + j) for j, y in enumerate((.42, 1.18))]
# ---------- the pen: sharpened stakes, and the mud bank where they lie
g = np.random.default_rng(6); xs = np.linspace(-2.72, 2.72, 19)
for i, x in enumerate(xs): upright(x + g.uniform(-.03, .03), -2.98 + g.uniform(-.03, .03), g.uniform(.62, .86), g.uniform(.052, .064), 40 + i, point=True, lean=g.uniform(-.05, .05))
for y, z in ((.22, -2.90), (.50, -2.90)): logs(s, -2.95, 2.95, y, z, .055, seed=70 + int(y * 10), col='#7a5838', dens=.8)
for i, x in enumerate(xs[::2]): [lash(x, y, -2.93, .085, seed=80 + i) for y in (.22, .50)]
def bank(c):
    k = mudground(c, '#46351f', 30, .95); k.h *= .7; k.rough[:] = np.clip(k.rough - .25, .15, 1); sl = ss(.3, .8, c.v) * 0; bones = 0; return moss(k, c, .25 * ss(.1, .6, fbm(c.P, 1.6, 4, 31)), 32)
U, V = grid(26, 16); X = -3.2 + 6.4 * U; Z = -6.6 + 3.55 * V; Y = .30 * ss(-3.1, -3.7, Z) + .55 * ss(-3.8, -5.6, Z) + .10 * fbm(np.stack([X, X * 0, Z], -1).astype(np.float32), .9, 4, 33) - .10 * ss(-3.8, -3.1, Z); s.add(np.stack([X, Y, Z], -1), bank, out=UP, dens=.7)
def skull(x, y, z, k=1.0, yaw=0.0, seed=1):
    F_ = Place((x, y, z), rot((0, 1, 0), yaw) * k); bn = lambda c: grime(plain(c, '#cfc09a', .6), c, .6, seed=seed, scale=14); s.add(F_(ball((0, .06, 0), (.10, .075, .07), 12, 10)), bn, wrap=True, dens=.8); s.add(F_(loft([(.07, .05, 0), (.17, .03, 0), (.26, .015, 0)], [(0, .045), (1, .022)], nu=9, nv=6, capb=.02)), bn, wrap=True, dens=.8)
    for t in (-1, 1): s.add(F_(loft([(-.02, .10, t * .05), (-.06, .20, t * .15), (.02, .28, t * .20)], [(0, .020), (1, .004)], nu=6, nv=7)), bn, wrap=True, dens=.6); s.add(F_(ball((.06, .075, t * .052), (.022, .020, .012), 7, 5)), lambda c: plain(c, '#120c08', .9), wrap=True, dens=.5)
skull(-2.15, .28, -3.45, 1.0, -.6, 90); skull(5.15, 1.92, -3.0, .95, -1.2, 91)
# ---------- the crocodiles: body, and an upper jaw that lifts
def croc(cx, cy, cz, dirx, part, k=1.0, seed=1):
    O = v3(cx, cy, cz); D = np.sign(dirx); Tq = lambda p: O + v3(p[0] * D, p[1], p[2]) * k
    def hide(c):
        q = fbm(c.P, 3, 4, seed); m = plain(c, '#55603a', .42); m.paint(rgb('#2f3a22'), ss(-.1, .4, q) * .7); m.paint(rgb('#8f8a5a'), ss(.0, -.75, c.N[..., 1]) * .8); f1, f2, cid = voronoi(c.P, 26 / k, seed + 1); e = ss(.0, .20, f2 - f1); m.h += e * .010; m.tint((.62 + .5 * e).astype(np.float32), 1); m.tint((.85 + .3 * rnd(np.floor(cid * 9999), 3)).astype(np.float32), 1); mud = ss(.10, .4, fbm(c.P, 5, 4, seed + 2) - .35 * c.N[..., 1]); m.paint(rgb('#4b3823'), mud * .7); m.rough[:] = np.clip(m.rough - .1 * (1 - mud), .1, 1); return m
    body = loft([Tq(p) for p in ((.30, .13, 0), (0, .17, 0), (-.45, .20, .0), (-1.0, .17, .05), (-1.5, .10, .16), (-2.0, .07, .10), (-2.45, .05, -.12))], [(0, .13 * k), (.15, .17 * k), (.35, .24 * k), (.5, .20 * k), (.7, .11 * k), (1, .02 * k)], [(0, .10 * k), (.15, .12 * k), (.35, .16 * k), (.5, .13 * k), (.7, .09 * k), (1, .02 * k)], nu=18, nv=30, up=(0, 0, 1)); s.add(body, hide, part, wrap=True, dens=1.0)
    for i in range(20):      # the ridge
        t = i / 19; x = .05 - 2.3 * t; h = (.055 if i < 9 else .075) * (1 - .4 * t) * k; yb = .30 - .20 * ss(.3, .9, t); zz = .10 * np.sin(max(0, t - .4) * 7) * .8
        for sd in ((-.055, .055) if i < 10 else (0,)): p = Tq((x, yb, zz + sd * (1 - .3 * t))); s.add(loft([p, p + v3(-.02 * D, h, 0)], [(0, .040 * k), (1, .004)], [(0, .014 * k), (1, .003)], nu=6, nv=2, up=(0, 0, 1)), hide, part, wrap=True, dens=.7)
    for (x, z, f) in ((-.12, .20, 1), (-.12, -.20, 1), (-.86, .20, -1), (-.86, -.17, -1)): s.add(loft([Tq((x, .16, z * .6)), Tq((x + .06 * f, .10, z * 1.5)), Tq((x + .10, .02, z * 1.75)), Tq((x + .22, .012, z * 1.85))], [(0, .085 * k), (.5, .055 * k), (1, .030 * k)], nu=10, nv=9, capb=.03), hide, part, wrap=True, dens=.8)
    low = loft([Tq(p) for p in ((.18, .10, 0), (.45, .085, 0), (.80, .075, 0), (1.04, .085, 0))], [(0, .15 * k), (.3, .13 * k), (.75, .075 * k), (1, .07 * k)], [(0, .06 * k), (.6, .032 * k), (1, .028 * k)], nu=16, nv=14, up=(0, 0, 1), capb=.03); s.add(low, hide, part, wrap=True, dens=1.0)
    J = 'jaw' + part[-1]; up_ = loft([Tq(p) for p in ((.16, .20, 0), (.34, .235, 0), (.52, .19, 0), (.80, .155, 0), (1.02, .165, 0), (1.09, .15, 0))], [(0, .15 * k), (.25, .145 * k), (.5, .10 * k), (.8, .070 * k), (.95, .080 * k), (1, .05 * k)], [(0, .085 * k), (.25, .085 * k), (.5, .050 * k), (.8, .036 * k), (.95, .048 * k), (1, .025 * k)], nu=18, nv=20, up=(0, 0, 1), capa=.03, capb=.03); s.add(up_, hide, J, wrap=True, dens=1.1)
    for t in (-1, 1):
        e = Tq((.30, .315, t * .085)); s.add(ball(e, .042 * k, 12, 9), hide, J, wrap=True, dens=.9); s.add(ball(e + v3(.012 * D, .012, t * .020) * k, .032 * k, 14, 10), lambda c: (lambda m, d: (m.paint(rgb('#0a0906'), ss(.0085, .0065, np.abs(c.P[..., 0] - e[0] - .02 * D * k))), m)[1])(plain(c, '#e0a62c', .12, glow=.35), 0), J, wrap=True, dens=1.0); s.add(ball(Tq((1.03, .215, t * .030)), .020 * k, 8, 6), hide, J, wrap=True, dens=.6)
        for i in range(11): x = .36 + i * .064; w = .115 - .05 * ss(0, 8, i) + .012 * (i % 3 == 0); L = (.040 + .022 * (i % 3 == 1)) * k; th = lambda c: plain(c, '#e6dcb8', .3); a = Tq((x, .135, t * w)); s.add(loft([a, a + v3(0, -L, t * .006)], [(0, .012 * k), (1, .002)], nu=6, nv=2), th, J, wrap=True, dens=.6); a = Tq((x + .03, .098, t * (w - .012))); s.add(loft([a, a + v3(0, L * .9, 0)], [(0, .011 * k), (1, .002)], nu=6, nv=2), th, part, wrap=True, dens=.6)
    s.add(loft([Tq((.22, .125, 0)), Tq((.6, .100, 0)), Tq((.95, .095, 0))], [(0, .11 * k), (1, .045 * k)], [(0, .014), (1, .010)], nu=10, nv=6, up=(0, 0, 1)), lambda c: plain(c, '#a3525a' if False else '#9c5a4c', .3), part, wrap=True, dens=.7); pv = Tq((.16, .16, 0)); s.partinfo[J] = dict(pivot=[float(q) for q in pv], dir=float(D)); s.partinfo[part] = dict(pivot=[float(q) for q in O], dir=float(D))
croc(-.75, .33, -3.95, 1, 'croc0', 1.42, 100); croc(2.35, .62, -4.95, -1, 'croc1', 1.38, 110)
# ---------- the fire basket, and lamps on the posts
def basket(x, z, y=0.0, k=1.0):
    irn = lambda c: iron(c, '#37332f', .4, .9, 120)
    for i in range(3): a = i / 3 * TAU + .4; s.add(loft([(x + np.cos(a) * .26 * k, y, z + np.sin(a) * .26 * k), (x - np.cos(a) * .05 * k, y + .55 * k, z - np.sin(a) * .05 * k), (x - np.cos(a) * .15 * k, y + .80 * k, z - np.sin(a) * .15 * k)], .014 * k, nu=6, nv=5), irn, wrap=True, dens=.6)
    for yy, r in ((.62, .15), (.76, .22), (.92, .27)): s.add(loft_closed(np.array([(x + np.cos(a) * r * k, y + yy * k, z + np.sin(a) * r * k) for a in np.linspace(0, TAU, 21)]), .013 * k, nu=6), irn, wrap=True, dens=.6)
    for i in range(10): a = i / 10 * TAU; s.add(loft([(x + np.cos(a) * .12 * k, y + .60 * k, z + np.sin(a) * .12 * k), (x + np.cos(a) * .22 * k, y + .76 * k, z + np.sin(a) * .22 * k), (x + np.cos(a) * .285 * k, y + .97 * k, z + np.sin(a) * .285 * k)], .009 * k, nu=5, nv=5), irn, wrap=True, dens=.5)
    for i in range(6): a = i * 1.1; s.add(loft([(x + np.cos(a) * .17 * k, y + .70 * k, z + np.sin(a) * .17 * k), (x - np.cos(a + .4) * .12 * k, y + .92 * k, z - np.sin(a + .4) * .12 * k)], .034 * k, nu=8, nv=5, capa=.02, capb=.02), lambda c: (lambda m, h: (m.paint(rgb('#ff7a24'), h), m.glow.__iadd__(h * .9), m)[2])(plain(c, '#1a120d', .95), ss(.05, .35, fbm(c.P, 16, 4, 121 + i))), wrap=True, dens=.7)
    s.flame((x, y + .74 * k, z), .62 * k, 0); s.flame((x - .08 * k, y + .72 * k, z + .05), .46 * k, 0); s.flame((x + .10 * k, y + .72 * k, z + .02), .42 * k, 0); s.lamp((x, y + 1.10 * k, z + .15), FIRE, 24 * k, .16)
basket(-4.05, -2.55); basket(4.15, -2.55)
# ---------- the ends: a palisade; four of its stakes are only tied on
for sg in (-1, 1):
    X_ = sg * 6.62; pt = 'stk' + ('L' if sg < 0 else 'R'); zz = np.arange(-3.0, 3.2, .235)
    for i, z in enumerate(zz): brk = -1.15 < z < .55; upright(X_ + g.uniform(-.03, .03) + (0 if brk else sg * .05), z, g.uniform(1.75, 2.25), g.uniform(.10, .118), 140 + i + (50 if sg > 0 else 0), part=pt if brk else 'set', point=True, lean=g.uniform(-.05, .05))
    for y in (.55, 1.32): s.add(loft([(X_ - sg * .14, y, -3.1), (X_ - sg * .15, y + .02, 0), (X_ - sg * .14, y, 3.1)], .058, nu=9, nv=8), lambda c: wood(c, '#6b4c30', seed=150), wrap=True, dens=.7); [s.add(loft_closed(np.array([(X_ - sg * .05 + np.cos(a) * .20, y + np.sin(a) * .085 + (j - 1) * .02, z) for a in np.linspace(0, TAU, 13)]), .012, nu=5), lambda c: rope(c, ROPE, .022, 151), wrap=True, dens=.5) for z in (-2.5, -1.3, .7, 2.0) for j in range(3)]
    slab(s, (min(X_, X_ + sg * .8), -.1, -3.3), (max(X_, X_ + sg * .8) + 0, .01, 3.3), ground, 'Y', dens=.4); s.partinfo[pt] = dict(pivot=[X_, 0, -.3])
    croc(sg * 7.35, .02, -.75, -sg, 'croc' + ('2' if sg < 0 else '3'), .9, 160 + sg)
# ---------- up on the edge: turf, ferns, a fence, a ladder, a watch platform
def turf(c): k = M(c, shade(rgb('#4c6330'), .55 + 1.1 * (.5 + fbm(c.P, 14, 5, 170))), 0, .9); k.h += (fbm(c.P, 40, 4, 171) + .5) * .02; k.paint(rgb('#3a2817'), ss(.1, .4, fbm(c.P, 1.5, 4, 172)) * .8); return k
def earth(c): k = stone(c, '#5b4028', seed=173, scale=1.4, rough=.95); l = np.sin(c.P[..., 1] * 16 + 3 * fbm(c.P, 1.2, 4, 174)); k.tint((.82 + .22 * l).astype(np.float32), 1); rt = ss(.97, .995, 1 - np.abs(fbm(np.stack([c.P[..., 0] * 3, c.P[..., 1] * .8, c.P[..., 2]], -1), 1, 5, 175))); k.over(wood(c, '#7a5a3a', seed=176), rt * .9, .012); return moss(k, c, .5 * ss(.45, 0, c.v), 177)
def cliff(x0, x1, z, y0, y1, seed): U, V = grid(18, 8); X = x0 + (x1 - x0) * U; q = np.stack([X, V * 3, X * 0], -1).astype(np.float32); s.add(np.stack([X, y1 + (y0 - y1) * V, z + .35 * fbm(q, .8, 4, seed) - .25 * (1 - V)], -1), earth, out=(0, 0, 1), dens=.6); s.add(np.stack([X, y1 + .05 * fbm(q, 2, 3, seed + 1) + .02, (z - 2.4) + 2.55 * V + .30 * fbm(np.stack([X, X * 0, X * 0], -1).astype(np.float32), .8, 4, seed) * V], -1), turf, out=UP, dens=.5)
cliff(-9.5, -2.9, -3.75, 1.2, 2.45, 180); cliff(2.9, 9.5, -3.75, 1.2, 2.55, 184); cliff(-3.6, 3.6, -6.5, .3, 2.2, 188)
def fern(x, y, z, n, L, seed, part='cloth', col='#4f7a34'):
    q = np.random.default_rng(seed)
    for i in range(n):
        a = i / n * TAU + q.uniform(-.3, .3); d = v3(np.cos(a), 0, np.sin(a) * .7); t = v3(-np.sin(a), 0, np.cos(a) * .7); N = 14; l = L * q.uniform(.7, 1.1); rows = []
        for j in range(N + 1): v = j / N; w = l * .17 * np.sin(np.clip(v * .92 + .08, 0, 1) * PI) ** .7 * (1.0 if j % 2 == 0 else .35); m = v3(x, y, z) + d * l * v * (1 - .15 * v) + v3(0, l * (.62 * v - .75 * v * v), 0); rows.append([m - t * w + d * .02 * (j % 2 == 0), m + v3(0, .012, 0), m + t * w + d * .02 * (j % 2 == 0)])
        s.add(np.array(rows), (lambda j: lambda c: (lambda k: (k.paint(rgb('#a3b85c'), ss(.5, 1, c.v) * .6 + ss(.05, .02, np.abs(c.u - .5)) * .6), k.tint(float(.75 + .5 * rnd(j, 3)), 1), k)[2])(plain(c, col, .6)))(i + seed), part, out=UP, wind=lambda U, V: np.clip(V, 0, 1) ** 1.5 * .32, dens=.55)
for i, (x, y, z, L) in enumerate(((-7.6, 2.45, -3.7, .8), (-6.5, 2.5, -3.9, .7), (-4.5, 2.45, -3.75, .75), (-3.3, 2.4, -3.95, .6), (3.4, 2.5, -3.85, .7), (4.8, 2.55, -3.7, .8), (6.3, 2.6, -3.9, .75), (7.8, 2.6, -3.75, .8), (-1.9, 2.2, -6.5, .8), (.3, 2.2, -6.6, .7), (2.1, 2.2, -6.5, .85), (-2.75, .1, -3.35, .35), (2.8, .1, -3.3, .38))): fern(x, y, z, 9, L, 200 + i * 10, col=['#4f7a34', '#5d7f2f', '#3f6b3a'][i % 3])
for x0, x1, y in ((-9, -3.1, 2.45), (3.1, 9, 2.55)):
    for x in np.arange(x0 + .4, x1, 1.35): s.add(loft([(x, y - .1, -4.35), (x + .02, y + .72, -4.35)], .05, nu=8, nv=4, capb=.03), lambda c: wood(c, LOG, seed=int(abs(x) * 9)), wrap=True, dens=.6)
    for h in (.28, .58): logs(s, x0, x1, y + h, -4.32, .035, seed=int(h * 100), col='#7c5b3b', dens=.5, ends=False)
for sg, x in ((1, 5.75), (-1, -5.9)):      # ladders
    for t in (-.17, .17): s.add(loft([(x + t, 0, -2.86), (x + t, 2.75, -3.30)], .032, nu=8, nv=6), lambda c: wood(c, '#80603c', seed=230), wrap=True, dens=.7)
    for j in range(8): y = .28 + j * .32; s.add(loft([(x - .22, y, -2.86 - y * .16), (x + .22, y, -2.86 - y * .16)], .023, nu=7, nv=3, capa=.01, capb=.01), lambda c: wood(c, '#8d6b45', seed=231 + j, along='v'), wrap=True, dens=.7)
# bait on a hook, swung out over the pen from an arm on the ledge
for a, b, r in (((-3.35, 2.3, -4.1), (-3.35, 4.3, -4.1), .085), ((-3.6, 3.75, -4.1), (.95, 3.55, -4.1), .070), ((-3.35, 2.75, -4.1), (-1.9, 3.68, -4.1), .050)): s.add(loft([a, tuple((v3(*a) + v3(*b)) / 2), b], r, nu=10, nv=8, capb=.03), lambda c: wood(c, '#6b5238', seed=235), wrap=True, dens=.7)
ropetube(s, [(.80, 3.50, -4.1), (.80, 2.6, -4.1), (.80, 1.98, -4.1)], .016, 'bait', col=ROPE, nu=6, dens=.6); s.add(loft([(.80, 2.00, -4.1), (.80, 1.90, -4.1), (.86, 1.82, -4.1), (.80, 1.76, -4.1), (.73, 1.82, -4.1)], .012, nu=6, nv=10, capb=.02), lambda c: iron(c, seed=236), 'bait', wrap=True, dens=.7)
s.add(loft([(.80, 1.84, -4.1), (.81, 1.70, -4.1), (.83, 1.50, -4.1), (.84, 1.36, -4.1)], [(0, .05), (.35, .135), (.75, .12), (1, .03)], nu=14, nv=14), lambda c: (lambda k, f: (k.paint(rgb('#d8b99a'), ss(.12, .3, f) * .8), k.paint(rgb('#4a1410'), ss(-.1, -.4, f) * .6), k)[2])(plain(c, '#8c3a2c', .35), fbm(c.P, 9, 4, 237)), 'bait', wrap=True, dens=1.0); s.add(loft([(.84, 1.42, -4.1), (.85, 1.24, -4.1), (.87, 1.18, -4.1)], [(0, .026), (.7, .024), (1, .040)], nu=8, nv=6, capb=.03), lambda c: plain(c, '#d9cca6', .5), 'bait', wrap=True, dens=.8); s.partinfo['bait'] = dict(pivot=[.80, 3.50, -4.1])
# vines from above
def vine(x, z, y0, L, seed):
    q = np.random.default_rng(seed); pts = [(x + .10 * np.sin(t * 5 + seed), y0 - t * L, z) for t in np.linspace(0, 1, 7)]; s.add(loft(pts, [(0, .022), (1, .010)], nu=6, nv=16), lambda c: moss(wood(c, '#4d3b25', seed=seed), c, .5, seed), 'cloth', wind=lambda U, V: np.clip(V, 0, 1) ** 1.4 * .40, wrap=True, dens=.4)
    for i in range(int(L / .12)):
        t = q.uniform(.05, 1); p = np.array([np.interp(t, np.linspace(0, 1, 7), [w[j] for w in pts]) for j in range(3)]); a = q.uniform(0, TAU); d = v3(np.cos(a), -.55, np.sin(a) * .6); d /= np.linalg.norm(d); sd = unit(np.cross(d, (0, 1, .2))); l = q.uniform(.10, .19); s.add(np.array([[p + d * l * v + sd * w_ * l * .36 * np.sin(np.clip(v, .03, .97) * PI) ** .7 for w_ in (-1, 0, 1)] for v in (0, .3, .65, 1)]), lambda c: (lambda k: (k.paint(rgb('#97ad55'), ss(.10, .04, np.abs(c.u - .5)) * .5), k)[1])(plain(c, '#416a2f', .5)), 'cloth', wind=(lambda t_: lambda U, V: np.full_like(V, t_ ** 1.4 * .40))(t), out=(0, .3, 1), dens=.5)
for i, (x, z, L) in enumerate(((-6.9, -3.2, 2.2), (-3.4, -3.4, 1.5), (-1.3, -3.6, 1.2), (1.7, -3.5, 1.4), (3.9, -3.3, 1.8), (7.0, -3.2, 2.4))): vine(x, z, 5.0, L + .7, 240 + i)

# ================= far: the jungle in its own steam =================
F = s.far; q = np.random.default_rng(14); LIGHT_ = (.62, .74, .52)
def bark(c): b = fbm(np.stack([c.P[..., 0] * 3, c.P[..., 1] * .35, c.P[..., 2] * 3], -1), 1, 6, 250, ridged=True); k = plain(c, '#5a4630', .9); k.tint((.5 + .9 * b).astype(np.float32), 1); k.h += b * .10; return moss(k, c, .55 * ss(.0, .5, fbm(c.P, .5, 4, 251) + .15), 252)
def tree(x, z, r, h, seed):
    t = [0, .06, .5, 1]; F.add(loft([(x, -1, z), (x, h * .06, z), (x + r * .6 * np.sin(seed), h * .5, z), (x + r * np.sin(seed * 2), h, z)], [(0, r * 2.0), (.07, r * 1.15), (.5, r), (1, r * .8)], nu=20, nv=20, power=2.6), bark, 'x', wrap=True, dens=.35)
    for i in range(5): a = i / 5 * TAU + seed; F.add(loft([(x, 1.6, z), (x + np.cos(a) * r * 1.8, .7, z + np.sin(a) * r * 1.8), (x + np.cos(a) * r * 3.2, -.4, z + np.sin(a) * r * 3.2)], [(0, r * .5), (1, r * .25)], nu=9, nv=7), bark, 'x', wrap=True, dens=.3)
for i in range(26): z = -9 - (i // 6) * 6.5 - q.uniform(0, 3); x = q.uniform(-1, 1) * (9 + -z * .55); tree(x, z, q.uniform(.35, .85) * (1.3 if i % 5 == 0 else 1), 24, i + 1)
def leafball(P, D): p = P.astype(np.float32); return P + D * (fbm(p, .9, 5, 9) * 1.5 + fbm(p, 3.5, 3, 10) * .5)[..., None]
def foliage(c): f = voronoi(c.P, 2.6, 260); n = fbm(c.P, 1.2, 4, 261); k = M(c, shade(rgb('#476b34'), .45 + 1.1 * (n + .5)), 0, .7); k.tint((.6 + .8 * rnd(np.floor(f[2] * 9999), 4)).astype(np.float32), 1); k.h += ss(.6, .1, f[0]) * .25; k.paint(rgb('#9fb35a'), ss(.45, .1, f[0]) * ss(.1, .9, c.N[..., 1]) * .5); return k
for i in range(46): row = i // 12; z = -8.2 - row * 6 - q.uniform(0, 3); x = q.uniform(-1, 1) * (11 - z * .6); r = q.uniform(1.0, 2.2) * (1 + row * .25); y = 1.2 + q.uniform(-.4, .9); F.add(ball((x, y, z), (r * 1.0, r * .55, r * .8), 26, 14, leafball), foliage, 'x', wrap=True, dens=.18); s.leaf((x, y, z), (r * 1.45, r * .85, r * 1.1), 2600 if row < 2 else 1500, .17 + .035 * row, ['#3f6a2f', '#5b8436', '#2f5530', '#7d9a40'], i + 1); [s.leaf((x + q.uniform(-1, 1) * r, y + r * .55, z + r * .7), (.7, .75, .5), 60, .34, ['#4f7c35', '#6f9a42'], i * 7 + j, 'blade', shell=.1, gap=0, up=.9) for j in range(3)]
for i in range(30): z = -9 - q.uniform(0, 26); x = q.uniform(-1, 1) * (10 - z * .6); F.add(ball((x, 13.5 + q.uniform(-2, 3) - z * .06, z), (1.2, .6, 1.2), 14, 8, leafball), foliage, 'x', wrap=True, dens=.12); s.leaf((x, 13.5 - z * .06 + q.uniform(-2, 3), z), (q.uniform(3.5, 6.5), q.uniform(1.3, 2.4), 3.2), 3600, .26, ['#3f6a2f', '#4d7634', '#2f5530'], 300 + i, gap=.45)
for i in range(16): z = -24 - (i % 4) * 9; x = (i - 7.5) * 6.2 + q.uniform(-2, 2); s.leaf((x, 3.2 + q.uniform(-1, 2.6), z), (5.2, 4.2 + q.uniform(0, 2.4), 2.4), 2600, .42, ['#3f6a2f', '#5b8436', '#2f5530'], 500 + i, gap=.4)
for i in range(24): z = -26 - (i % 5) * 7; x = (i - 11.5) * 4.6 + q.uniform(-2, 2); tree(x, z, q.uniform(.25, .7), 26, 60 + i)
for i in range(26): z = -9 - q.uniform(0, 14); x = q.uniform(-1, 1) * (10 - z * .5); L = q.uniform(3, 7); F.add(loft([(x, 14, z), (x + .3, 14 - L * .5, z), (x + .1, 14 - L, z)], [(0, .05), (1, .03)], nu=6, nv=8), bark, 'x', wrap=True, dens=.2); s.leaf((x + .15, 14 - L * .55, z), (.22, L * .5, .22), 160, .16, ['#4d7634', '#6f9440'], 400 + i, shell=.1, gap=0)
F.add(face((-60, 1.7, -70), (120, 0, 0), (0, 0, 64), 20, 12, lambda U, V: .8 * fbm(np.stack([U * 40, U * 0, V * 30], -1).astype(np.float32), .3, 4, 262)), turf, 'x', out=UP, dens=.06)
for x, z in ((-9, -14), (6, -18), (18, -24), (-22, -26), (0, -34)): s.lamp((x, 15, z), LIGHT_, 5200, 3, far=True)
def sky(d): c = clouds(d, 3, 5); y = d[..., 1:2]; return (np.array([.62, .74, .58], np.float32) * (.55 + .5 * np.exp(-np.abs(y - .25) * 3)) * (.8 + .4 * c[..., None])).astype(np.float32)
s.sky = sky; s.fog = (np.array([.30, .42, .30], np.float32), 7, .034)
if __name__ == '__main__': s.build()
