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
def earth(c):
    y = c.P[..., 1] + .10 * fbm(c.P, 1.3, 4, 173); k = plain(c, '#5a4230', .95); n1, n2 = fbm(c.P, 3.2, 5, 174), fbm(c.P, 26, 4, 175); k.tint((.80 + .42 * n1 + .30 * n2).astype(np.float32), 1); k.h += n1 * .030 + n2 * .008; bed = np.sin(y * 9.5 + 1.2 * fbm(c.P, .9, 3, 176)); k.paint(rgb('#7b5c3c'), ss(.35, .9, bed) * .55); k.paint(rgb('#33251b'), ss(-.55, -.95, bed) * .6); k.h += ss(.2, .8, bed) * .012
    for sc, sd, thr in ((4.2, 177, .62), (8.5, 178, .70)): f = voronoi(c.P + .02 * fbm(c.P, 9, 3, sd)[..., None], sc, sd); on = (rnd(np.floor(f[2] * 9999), sd) > thr); st = stone(c, '#8a7c68', seed=sd, scale=3); st.tint((.65 + .6 * rnd(np.floor(f[2] * 9999), 5)).astype(np.float32), 1); m = ss(.36, .31, f[0]) * on; k.tint(.5, ss(.46, .36, f[0]) * on * (1 - m)); k.over(st, m, .010); k.h += np.sqrt(np.clip(1 - (f[0] / .36) ** 2, 0, 1)) * on * .16 / sc
    dr = ss(.1, .5, fbm(np.stack([c.P[..., 0] * 3.4, c.P[..., 1] * .5, c.P[..., 2]], -1), 1, 4, 179)); k.tint(.70, dr * .6); return moss(k, c, .75 * ss(.42, 0, c.v + .25 * fbm(c.P, 2.2, 3, 180)), 177)
def cliff(x0, x1, z, y0, y1, seed): U, V = grid(18, 8); X = x0 + (x1 - x0) * U; q = np.stack([X, V * 3, X * 0], -1).astype(np.float32); s.add(np.stack([X, y1 + (y0 - y1) * V, z + .35 * fbm(q, .8, 4, seed) - .25 * (1 - V)], -1), earth, out=(0, 0, 1), dens=.6); s.add(np.stack([X, y1 + .05 * fbm(q, 2, 3, seed + 1) + .02, (z - 2.4) + 2.55 * V + .30 * fbm(np.stack([X, X * 0, X * 0], -1).astype(np.float32), .8, 4, seed) * V], -1), turf, out=UP, dens=.5)
for x_, sg in ((-3.12, 1), (3.12, -1)): U, V = grid(12, 8); Z = -3.25 - 3.5 * U; s.add(np.stack([x_ + sg * (.10 * fbm(np.stack([Z, V * 3, Z * 0], -1).astype(np.float32), .9, 4, 190) + .12 * V), 2.32 + (-.1 - 2.32) * V, Z], -1), earth, out=(sg, 0, 0), dens=.5)   # the sides of the pit
for a, b in ((-10.2, -2.75), (2.75, 10.2)): s.add(loft([(a + (b - a) * t, -.045, -3.16) for t in np.linspace(0, 1, 9)], [(t, .125 + .025 * np.sin(t * 31 + a)) for t in np.linspace(0, 1, 9)], nu=10, nv=24), ground, wrap=True, dens=.6)   # mud banked up against the logs
cliff(-9.5, -2.9, -3.75, 1.2, 2.45, 180); cliff(2.9, 9.5, -3.75, 1.2, 2.55, 184); cliff(-3.6, 3.6, -6.5, .3, 2.2, 188)
qr = np.random.default_rng(77)
for x0, x1, zc, top, n_ in ((-9.2, -3.0, -3.62, 2.42, 26), (3.0, 9.2, -3.62, 2.52, 26), (-3.4, 3.4, -6.36, 2.2, 20)):      # roots that the digging laid bare
    for i in range(n_):
        x = qr.uniform(x0, x1); L = qr.uniform(.35, 1.25); w = qr.uniform(-.35, .35); r = qr.uniform(.012, .034); p0 = v3(x, top - qr.uniform(.0, .15), zc - .12); pts = [p0, p0 + v3(w * .25, -L * .25, .20), p0 + v3(w * .5 + .05 * np.sin(i), -L * .55, .17 + .03 * np.sin(i * 2)), p0 + v3(w, -L, .10)]; s.add(loft(pts, [(0, r * 1.3), (.5, r), (1, r * .25)], nu=6, nv=11, capb=.004), lambda c: wood(c, '#6f563a', seed=190 + i % 5), wrap=True, dens=.45)
        if i % 2: a_ = pts[1]; s.add(loft([a_, a_ + v3(-w * .6 + .06, -L * .22, .05), a_ + v3(-w * .9, -L * .5, .0)], [(0, r * .6), (1, r * .15)], nu=5, nv=7, capb=.003), lambda c: wood(c, '#6f563a', seed=191), wrap=True, dens=.4)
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
s.add(loft([(.80, 1.84, -4.1), (.81, 1.70, -4.1), (.83, 1.50, -4.1), (.84, 1.36, -4.1)], [(0, .05), (.30, .150), (.62, .115), (1, .034)], [(0, .05), (.30, .100), (.62, .085), (1, .034)], nu=18, nv=18), lambda c: (lambda k, f, g_: (k.tint((.7 + .6 * (.5 + g_)).astype(np.float32), 1), k.paint(rgb('#cdb08c'), ss(.02, .30, f + .35 * c.N[..., 0]) * .85), k.paint(rgb('#3a120e'), ss(-.05, -.35, f) * .7), k.h.__iadd__(g_ * .006), k)[4])(plain(c, '#6e2a20', .52), fbm(c.P, 7, 5, 237), fbm(np.stack([c.P[..., 0] * 60, c.P[..., 1] * 7, c.P[..., 2] * 60], -1), 1, 4, 238)), 'bait', wrap=True, dens=1.0); s.add(loft([(.84, 1.42, -4.1), (.85, 1.24, -4.1), (.87, 1.18, -4.1)], [(0, .026), (.7, .024), (1, .040)], nu=8, nv=6, capb=.03), lambda c: plain(c, '#d9cca6', .5), 'bait', wrap=True, dens=.8); s.partinfo['bait'] = dict(pivot=[.80, 3.50, -4.1])
# vines from above
def vine(x, z, y0, L, seed):
    q = np.random.default_rng(seed); pts = [(x + .10 * np.sin(t * 5 + seed), y0 - t * L, z) for t in np.linspace(0, 1, 7)]; s.add(loft(pts, [(0, .022), (1, .010)], nu=6, nv=16), lambda c: moss(wood(c, '#4d3b25', seed=seed), c, .5, seed), 'cloth', wind=lambda U, V: np.clip(V, 0, 1) ** 1.4 * .40, wrap=True, dens=.4)
    for i in range(int(L / .12)):
        t = q.uniform(.05, 1); p = np.array([np.interp(t, np.linspace(0, 1, 7), [w[j] for w in pts]) for j in range(3)]); a = q.uniform(0, TAU); d = v3(np.cos(a), -.55, np.sin(a) * .6); d /= np.linalg.norm(d); sd = unit(np.cross(d, (0, 1, .2))); l = q.uniform(.10, .19); s.add(np.array([[p + d * l * v + sd * w_ * l * .36 * np.sin(np.clip(v, .03, .97) * PI) ** .7 for w_ in (-1, 0, 1)] for v in (0, .3, .65, 1)]), lambda c: (lambda k: (k.paint(rgb('#97ad55'), ss(.10, .04, np.abs(c.u - .5)) * .5), k)[1])(plain(c, '#416a2f', .5)), 'cloth', wind=(lambda t_: lambda U, V: np.full_like(V, t_ ** 1.4 * .40))(t), out=(0, .3, 1), dens=.5)
for i, (x, z, L) in enumerate(((-6.9, -3.2, 2.2), (-3.4, -3.4, 1.5), (-1.3, -3.6, 1.2), (1.7, -3.5, 1.4), (3.9, -3.3, 1.8), (7.0, -3.2, 2.4))): vine(x, z, 5.0, L + .7, 240 + i)

# ================= far: the jungle in its own steam, and the camp of those who dug the pit =================
F = s.far; q = np.random.default_rng(14); SUNP = unit(v3(.20, .44, -1)).astype(np.float32)
def gy(x, z): x, z = np.asarray(x, np.float32), np.asarray(z, np.float32); return 1.55 + .9 * fbm(np.stack([x * .09, x * 0, z * .09], -1), 1, 4, 262) + np.maximum(0, -z - 10) * .035 + .30 * ss(3, 9, np.abs(x + .3)) * ss(-26, -12, z)
def gyi(x, z): return float(gy(np.array([x]), np.array([z]))[0])
def litter(c):
    k = M(c, shade(rgb('#5b4a2c'), .55 + 1.0 * (.5 + fbm(c.P, 1.6, 5, 263))), fbm(c.P, 5, 4, 264) * .05, .9); g_ = ss(-.05, .25, fbm(c.P, .55, 5, 265)); k.over(M(c, shade(rgb('#4d6a2c'), .5 + 1.2 * (.5 + fbm(c.P, 4, 5, 266))), fbm(c.P, 12, 4, 267) * .05, .9), g_); f = voronoi(c.P, 5, 268); k.over(M(c, rgb('#9a7436'), .02, .8), ss(.22, .15, f[0]) * (rnd(np.floor(f[2] * 9999), 2) > .72) * .9); pth = ss(1.5, .5, np.abs(c.P[..., 0] + .3 - 1.4 * np.sin(c.P[..., 2] * .16))); k.over(mudground(c, '#6a5133', 269, .3), pth * .9); return k
for z0, z1, w, nx, nz, dn in ((-7.8, -22, 30, 90, 40, .30), (-22, -46, 60, 80, 30, .09), (-46, -100, 120, 60, 24, .03)):
    U, V = grid(nx, nz); X = (U - .5) * 2 * w; Z = z1 + (z0 - z1) * V; F.add(np.stack([X, gy(X, Z), Z], -1), litter, 'x', out=UP, dens=dn)
def bark(c, seed=250, col='#6a5440', mossy=.75):
    y = c.P[..., 1]; p_ = np.stack([c.u * c.w * 2.6, y * .42, c.u * 0 + seed], -1).astype(np.float32); p_ = p_ + .35 * fbm(c.P, 1.1, 3, seed + 1)[..., None]; b = fbm(p_, 1, 6, seed, ridged=True); k = plain(c, col, .92); k.tint((.42 + 1.0 * b).astype(np.float32), 1); k.h += b * .10; k.paint(rgb('#8d8468'), ss(.30, .55, fbm(c.P, 1.3, 5, seed + 2)) * .55); mk = ss(-.02, .40, fbm(c.P, .8, 5, seed + 3) + .30 * ss(9, 1.5, y) - .06); k.over(M(c, shade(rgb('#5e7a2e'), .5 + 1.1 * (.5 + fbm(c.P, 9, 4, seed + 4))), .05 + .05 * fbm(c.P, 16, 3, seed + 5), .95), mk * mossy); return k
def giant(x, z, r, h, seed, dn=.34, fins=5, m=None):
    """A tree with walls for roots."""
    g_ = np.random.default_rng(seed); y0 = gyi(x, z) - .5; U, V = grid(72, 44); a = U * TAU; H = h * V ** 1.6; fin = np.zeros_like(a)
    for i in range(fins): c_ = i / fins * TAU + g_.uniform(-.35, .35) + .13 * np.sin(H * .8 + i); w_ = .20 + .10 * np.exp(-H); fin += g_.uniform(.7, 1.15) * np.exp(-(np.angle(np.exp(1j * (a - c_))) / w_) ** 2)
    R = r * (1 - .28 * H / h) * (1 + .10 * np.sin(a * 3 + seed + H * .25) + .05 * np.sin(a * 7 + seed)) + r * (2.3 * np.exp(-H / (r * 1.5)) + .20 * np.exp(-H / (r * 6))) * fin; bx = r * .9 * np.sin(H * .16 + seed) * (H / h); F.add(np.stack([x + bx + np.cos(a) * R, y0 + H, z + np.sin(a) * R], -1), lambda c: bark(c, seed % 50 + 250), 'x', wrap=True, dens=dn, out=None if False else None) if False else F.add(np.stack([x + bx + np.cos(a) * R, y0 + H, z + np.sin(a) * R], -1)[::-1], lambda c: bark(c, seed % 50 + 250), 'x', wrap=True, dens=dn)
    if dn < .15: return
    for i in range(3):        # stranglers winding up it
        a0 = g_.uniform(0, TAU); tw = g_.uniform(-.5, .5); hh = np.linspace(.2, g_.uniform(7, 13), 22); rr = r * (1 - .28 * hh / h) * 1.06 + r * .22 * np.exp(-hh / (r * 6)); bb = r * .9 * np.sin(hh * .16 + seed) * hh / h; F.add(loft([(x + b_ + np.cos(a0 + tw * h_) * r_, y0 + h_, z + np.sin(a0 + tw * h_) * r_) for h_, r_, b_ in zip(hh, rr, bb)], [(0, .13), (1, .04)], nu=7, nv=44), lambda c: bark(c, 270, '#57472f', .4), 'x', wrap=True, dens=.35)
        for j in range(7): u_ = g_.integers(4, 21); s.leaf((x + bb[u_] + np.cos(a0 + tw * hh[u_]) * rr[u_] * 1.05, y0 + hh[u_], z + np.sin(a0 + tw * hh[u_]) * rr[u_] * 1.05), (.34, .42, .30), 46, .12, ['#5f8d35', '#79a544', '#3f6a2a'], seed * 31 + i * 9 + j, shell=.2, gap=.1)
    for i in range(6):        # shelves of fungus
        a0 = g_.uniform(.2, PI - .2); h_ = g_.uniform(1.6, 7); r_ = r * (1 - .28 * h_ / h); F.add(ball((x + r * .9 * np.sin(h_ * .16 + seed) * h_ / h + np.cos(a0) * r_, y0 + h_, z + np.sin(a0) * r_), (.22, .055, .20), 12, 6), lambda c: (lambda k: (k.tint((.7 + .5 * np.abs(np.sin(np.hypot(c.P[..., 0] - x, c.P[..., 2] - z) * 34))).astype(np.float32), 1), k)[1])(plain(c, '#c79a5b', .7)), 'x', wrap=True, dens=.5)
NEARS = ((-14.6, -13.5, 1.05), (-9.0, -11.5, .80), (-5.4, -15.5, 1.15), (5.2, -13.2, 1.00), (9.6, -16.0, .85), (14.4, -12.6, 1.15), (-20.5, -16, 1.2), (20.5, -17, 1.1), (-25.5, -10.5, 1.0), (27, -11.5, 1.1), (-34, -13, 1.2), (36, -12, 1.2), (-31, -5, 1.0), (32, -5, 1.0))
for i, (x, z, r) in enumerate(NEARS): giant(x, z, r, 26, 11 + i * 7, .40, 5 + i % 2)
for i in range(30): z = -21 - (i % 5) * 5.5 - q.uniform(0, 3); x = (i - 14.5) * 2.7 + q.uniform(-1.5, 1.5); (giant(x, z, q.uniform(.45, .95), 30, 200 + i * 3, .10, 4) if abs(x + .3) > 3.0 or z < -36 else None)
# ---------- leaves of every sort
def frond(p, d, L, w, droop, cols, seed, n=26):
    """One arching palm or fern leaf, a row of blades either side."""
    g_ = np.random.default_rng(seed); d = unit(np.asarray(d, float)); sd = unit(np.cross(d, UP)); tt = np.linspace(.08, 1, n); C = np.asarray(p, float) + d * (L * tt)[:, None] + UP * (L * (.55 * tt - droop * tt ** 2))[:, None]; T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); ln = w * np.sin(np.clip(tt * .93 + .07, 0, 1) * PI) ** .6; Vs, Ns, Cs = [], [], []; col = np.stack([rgb(x) for x in cols])
    for sg in (-1, 1):
        o = unit(sd * sg + T * .55 - UP * .28); e = C + o * ln[:, None]; hw = T * (L / n * .46); up_ = np.cross(o, T) * sg; Vs.append(np.stack([C, C + o * ln[:, None] * .45 + hw, e, C + o * ln[:, None] * .45 - hw], 1)); Ns.append(unit(up_ + UP * .4)); Cs.append(col[g_.integers(0, len(col), n)] * (.65 + .6 * g_.random((n, 1))))
    st = L / n * .10; Vs.append(np.stack([C[:-1] - sd * st, C[1:] - sd * st, C[1:] + sd * st, C[:-1] + sd * st], 1)); Ns.append(np.tile(UP, (n - 1, 1)).astype(float)); Cs.append(np.tile(rgb('#8f9a4d'), (n - 1, 1))); s.lv.append((np.concatenate(Vs), np.concatenate(Ns), np.concatenate(Cs)))
def bigleaf(p, d, L, w, cols, seed, n=10):
    """One broad blade with a pale rib: banana, elephant's ear."""
    g_ = np.random.default_rng(seed); d = unit(np.asarray(d, float)); sd = unit(np.cross(d, UP)); tt = np.linspace(0, 1, n + 1); C = np.asarray(p, float) + d * (L * tt * (1 - .15 * tt))[:, None] + UP * (L * (.75 * tt - .85 * tt ** 2.2))[:, None]; hw = w * np.sin(np.clip(tt * .94 + .05, 0, 1) * PI) ** .75; c0 = rgb(cols[g_.integers(0, len(cols))]) * g_.uniform(.7, 1.25); Vs, Ns, Cs = [], [], []
    for sg in (-1, 1): E = C + sd * (sg * hw)[:, None] + UP * (hw * .28 + .02 * g_.normal(size=n + 1))[:, None]; Vs.append(np.stack([C[:-1], C[1:], E[1:], E[:-1]], 1)); Ns.append(np.tile(unit(UP * 1.0 - sd * sg * .35 + d * -.2), (n, 1))); Cs.append(np.tile(c0, (n, 1)) * (.8 + .4 * (np.arange(n)[:, None] % 2)) * (1.0 if sg > 0 else .78))
    r_ = w * .07; Vs.append(np.stack([C[:-1] - sd * r_ + UP * .01, C[1:] - sd * r_ + UP * .01, C[1:] + sd * r_ + UP * .01, C[:-1] + sd * r_ + UP * .01], 1)); Ns.append(np.tile(UP, (n, 1)).astype(float)); Cs.append(np.tile(rgb('#b9c46a'), (n, 1))); s.lv.append((np.concatenate(Vs), np.concatenate(Ns), np.concatenate(Cs)))
GRN = [['#4d7a30', '#6a9639', '#3a5f2a'], ['#5c8a34', '#86ab45', '#456f2c'], ['#3c6a3a', '#5b8a48', '#2d5230'], ['#7b9a3c', '#a4b44c', '#5d7a30']]
def plant(x, z, kind, k, seed):
    g_ = np.random.default_rng(seed); y = gyi(x, z); c_ = GRN[seed % 4]
    if kind == 0:
        for i in range(11): a = i / 11 * TAU + g_.uniform(-.2, .2); frond((x, y, z), (np.cos(a), .25, np.sin(a)), k * g_.uniform(.8, 1.2), k * .26, g_.uniform(.65, .95), c_, seed * 40 + i)
    elif kind == 1:
        for i in range(8): a = i / 8 * TAU + g_.uniform(-.3, .3); bigleaf((x + .05 * np.cos(a), y + k * .15, z + .05 * np.sin(a)), (np.cos(a) * .8, .55, np.sin(a) * .8), k * g_.uniform(.8, 1.25), k * .20, c_, seed * 40 + i)
    elif kind == 2:
        h = k * 2.6; lean = g_.uniform(-.5, .5); F.add(loft([(x, y - .1, z), (x + lean * .4, y + h * .5, z), (x + lean, y + h, z)], [(0, .17), (.2, .11), (1, .085)], nu=10, nv=14), lambda c: (lambda m, r_: (m.h.__iadd__(r_ * .02), m.tint((.6 + .6 * r_).astype(np.float32), 1), m)[2])(plain(c, '#7a6748', .9), np.abs(np.sin(c.P[..., 1] * 13))), 'x', wrap=True, dens=.4)
        for i in range(15): a = i * 2.4; frond((x + lean, y + h, z), (np.cos(a), .45 - .05 * i, np.sin(a)), k * g_.uniform(1.1, 1.5), k * .34, g_.uniform(.8, 1.15), c_, seed * 40 + i, 34)
    else: s.leaf((x, y + k * .5, z), (k * 1.1, k * .62, k * .9), int(1500 * k), .115, c_, seed * 40, gap=.38, up=.5); F.add(ball((x, y + k * .4, z), (k * .7, k * .45, k * .55), 16, 10), lambda c: M(c, shade(rgb('#2f4a22'), .6 + .8 * (.5 + fbm(c.P, 4, 4, 280))), 0, .9), 'x', wrap=True, dens=.2)
n = 0
for z, cnt, sp in ((-8.9, 46, 26), (-11.2, 46, 32), (-14.5, 42, 32), (-19, 36, 34), (-25, 32, 42)):
    for i in range(cnt):
        x = (i - (cnt - 1) / 2) / cnt * 2 * sp + q.uniform(-.6, .6); zz = z + q.uniform(-1.1, 1.0); n += 1
        if abs(x + .3 - 1.4 * np.sin(zz * .16)) < (1.5 if z > -12 else 2.9 if z > -18 else 2.2): continue
        kind = [3, 0, 1, 3, 0, 3, 1, 2][n % 8]
        if kind == 2 and z > -10: kind = 0
        plant(x, zz, kind, {0: 1.15, 1: 1.25, 2: 1.35, 3: .95}[kind] * q.uniform(.75, 1.25) * (1 + .012 * (-z - 9)), 900 + n)
for i in range(60): x, z = q.uniform(-16, 16), q.uniform(-12, -8.2); s.leaf((x, gyi(x, z) + .10, z), (.5, .22, .4), 60, .15, ['#6f9a42', '#93ad4c', '#507a34'], 3000 + i, 'blade', shell=.1, gap=0, up=.9)
# ---------- the roof of leaves, with holes for the light
for i in range(64):
    z = -9.5 - (i % 6) * 4.2 - q.uniform(0, 2); x = ((i * 7) % 64 - 31.5) * (.62 + -z * .022) + q.uniform(-2, 2); y = 8.4 + -z * .09 + [0, 2.6, .9, 4.2, 1.7, 3.3, 5.4][i % 7] + q.uniform(-.9, .9); s.leaf((x, y, z), (q.uniform(2.2, 4.2), q.uniform(.8, 1.7), 2.4), 3000 if z > -22 else 1700, .20 + .006 * -z, GRN[i % 4], 4000 + i, gap=.50)
for i, (x, z, r) in enumerate(NEARS):      # the boughs that carry it
    g_ = np.random.default_rng(60 + i)
    for j in range(4): a = g_.uniform(0, TAU); L = g_.uniform(3, 5.5); y = gyi(x, z) + g_.uniform(6.5, 9.5); d = v3(np.cos(a), .32, np.sin(a) * .6); e = v3(x, y, z) + d * L; F.add(loft([v3(x, y - .6, z), v3(x, y, z) + d * L * .4 + v3(0, .3, 0), e], [(0, r * .42), (.4, r * .22), (1, .05)], nu=10, nv=14), lambda c: bark(c, 255), 'x', wrap=True, dens=.3); s.leaf(tuple(e), (1.9, .9, 1.5), 1500, .19, GRN[(i + j) % 4], 5000 + i * 5 + j, gap=.42)
for i in range(44): z = -8.6 - q.uniform(0, 11); x = q.uniform(-1, 1) * (9 - z * .55); L = q.uniform(2.5, 7); y1 = 9.5; F.add(loft([(x, y1, z), (x + .25 * np.sin(i), y1 - L * .5, z), (x + .1, y1 - L, z)], [(0, .035), (1, .018)], nu=5, nv=10), lambda c: bark(c, 256, '#4b3c28', .5), 'x', wrap=True, dens=.25); s.leaf((x + .12, y1 - L * .55, z), (.20, L * .5, .20), int(40 * L), .11, GRN[i % 4], 400 + i, shell=.1, gap=0)
# ---------- the camp: huts on legs under thatch, a rope bridge from trunk to trunk, hides on frames, smoke
LAMP_ = (1.0, .58, .22); wd = lambda sd, col='#7d6040': (lambda c: wood(c, col, seed=sd))
def pole(a, b, r=.09, seed=1, col='#7d6040', dn=.35): F.add(loft([a, tuple((v3(*a) + v3(*b)) / 2), b], r, nu=8, nv=5, capa=.02, capb=.02), wd(seed, col), 'x', wrap=True, dens=dn)
def thatch(c): st = fbm(np.stack([c.P[..., 0] * 26, c.P[..., 1] * 2.2, c.P[..., 2] * 26], -1), 1, 4, 281); k = plain(c, '#a4864e', .95); k.tint((.55 + .95 * (st + .5)).astype(np.float32), 1); r_ = (c.v * 6) % 1; k.tint(.45, ss(.16, .0, r_)); k.h += (st + .5) * .03 - ss(.1, 0, r_) * .05; return moss(k, c, .35, 282)
def hut(x, z, w, h, lift, seed, lit=True):
    g0 = gyi(x, z); y = g0 + lift; T = (x, y + h / 2, z); g_ = np.random.default_rng(seed)
    for sx in (-1, 1):
        for sz in (-1, 1): pole((x + sx * w * .56, g0 - .3, z + sz * w * .46), (x + sx * w * .50, y + h, z + sz * w * .42), .095, seed + sx)
    pole((x - w * .56, g0, z + w * .46), (x + w * .5, y, z + w * .44), .055, seed + 3); pole((x + w * .56, g0, z + w * .46), (x - w * .5, y, z + w * .44), .055, seed + 4)
    F.add(box(Place((x, y - .06, z + .12), np.eye(3)), (w * 1.35, .12, w * 1.25), 5, 14), lambda c: planks(c, '#8a6b45', .16, seed), 'x', wrap=True, dens=.45)
    def wl(c): k = logs_(c); u_ = c.P[..., 0] - x; v_ = c.P[..., 1] - y; front = c.N[..., 2] > .5; dr = np.maximum(np.abs(u_ + w * .16) - .26, np.abs(v_ - .55) - .60) * front + (1 - front) * 1.0; wn = np.maximum(np.abs(u_ - w * .24) - .17, np.abs(v_ - .82) - .17) * front + (1 - front) * 1.0; o_ = np.minimum(dr, wn); k.over(wood(c, '#9a7a4e', seed=5), ss(.09, .07, o_), .01); g2 = plain(c, '#ffb75e', .6); g2.glow += .75 * ss(1.35, .1, v_); g2.over(plain(c, '#2b1a0e', .9), ((np.abs(u_ - w * .24) < .015) | (np.abs(v_ - .82) < .015)) * (wn < 0)); g2.over(plain(c, '#3a2414', .9), (dr < 0) * ss(.02, .0, np.abs(np.abs(u_ + w * .16 + .10) - .0)) * 0); k.over(g2, ss(.01, -.01, o_), -.01); return k
    def logs_(c): r_ = (c.P[..., 1] * 5.2) % 1; k = wood(c, '#7a5c3c', seed=seed, along='h'); b_ = np.sin(r_ * PI); k.h += b_ * .05; k.tint((.45 + .7 * b_).astype(np.float32), 1); return k
    F.add(box(Place(T, np.eye(3)), (w, h, w * .84), 9, 26, 2), wl, 'x', wrap=True, dens=.8)
    for sg in (-1, 1):      # the roof, thick and ragged at the hem
        U, V = grid(22, 14); rag = .10 * fbm(np.stack([U * 9 + seed, V * 0, V * 0], -1).astype(np.float32), 1, 4, seed) * V; X = x + (U - .5) * w * 1.62; run = V * w * .86; Y = y + h + .62 * w - V * w * .70 - .10 * np.sin(V * PI) - rag * 2; F.add(np.stack([X, Y, z + sg * run], -1), thatch, 'x', out=(0, .6, sg), dens=.6); F.add(np.stack([X, Y - .13, z + sg * run], -1), lambda c: plain(c, '#2e2214', .95), 'x', out=(0, -.6, -sg), dens=.15); s.leaf((x, float(Y[-1].mean()) - .04, z + sg * w * .86), (w * .84, .05, .05), 420, .11, ['#b0905a', '#8f7340', '#6f5a34'], seed * 7 + sg, 'blade', shell=.1, gap=0, up=-.6)
    F.add(loft([(x - w * .84, y + h + .64 * w, z), (x + w * .84, y + h + .64 * w, z)], .13, nu=9, nv=8, capa=.03, capb=.03), thatch, 'x', wrap=True, dens=.5)
    for sg in (-1, 1): F.add(np.array([[(x + sg * w * .5, y + h + .52 * w, z), (x + sg * w * .5, y + h + .52 * w, z)], [(x + sg * w * .5, y + h - .02, z - w * .42), (x + sg * w * .5, y + h - .02, z + w * .42)]], float), logs_, 'x', out=(sg, 0, 0), dens=.4)
    for i in range(6): xx = x - w * .67 + i * w * .268; pole((xx, y, z + w * .74), (xx, y + .58, z + w * .74), .035, seed + i, dn=.3)
    pole((x - w * .67, y + .56, z + w * .74), (x + w * .67, y + .56, z + w * .74), .032, seed + 9); lx, ly, lz = x + w * .62, y + h * .74, z + w * .72; pole((x + w * .5, y + h - .1, z + w * .42), (lx, ly + .26, lz), .025, seed); F.add(ball((lx, ly, lz), (.085, .13, .085), 9, 8), lambda c: plain(c, '#ffc873', .5, glow=1.0), 'x', wrap=True, dens=.7); s.lamp((lx, ly, lz + .25), LAMP_, 46, .12, far=True); s.lamp((x + w * .1, y + .8, z + w * .95), LAMP_, 34, .2, far=True)
    for i in range(int(lift / .26) + 1): F.add(box(Place((x - w * .16, y - .10 - i * .26, z + w * .80 + i * .12), np.eye(3)), (.52, .05, .10), 5, 10), wd(seed + i), 'x', wrap=True, dens=.4)
    for sx in (-.23, .23): pole((x - w * .16 + sx, y, z + w * .78), (x - w * .16 + sx, g0 - .1, z + w * .80 + lift * .47), .035, seed + 12, dn=.3)
hut(-2.6, -18.6, 2.6, 1.5, 2.1, 300); hut(2.7, -22.0, 2.5, 1.45, 2.9, 320); hut(9.2, -22.0, 2.5, 1.45, 2.6, 340); hut(-10.4, -20.5, 2.6, 1.5, 2.8, 360); hut(.2, -33, 2.8, 1.5, 2.6, 380)
def fbridge(a, b, sag, seed):
    a, b = v3(*a), v3(*b); pt = lambda t, h=0: a + (b - a) * t + v3(0, -sag * 4 * t * (1 - t) + h, 0); L = np.linalg.norm(b - a); n_ = int(L / .30); sd = unit(np.cross(b - a, UP))
    for i in range(n_): p_ = pt((i + .5) / n_); F.add(box(Place(p_, axes(x=unit(b - a), y=UP)), (.24, .05, .95), 4, 12, 2), wd(seed + i % 7, '#8d7048'), 'x', wrap=True, dens=.3)
    for sg in (-1, 1):
        for h in (0, .75): F.add(loft([pt(t, h) + sd * sg * .5 for t in np.linspace(0, 1, 13)], .032, nu=5, nv=30), lambda c: rope(c, ROPE, .06), 'x', wrap=True, dens=.3)
        for i in range(0, n_, 2): p_ = pt((i + .5) / n_) + sd * sg * .5; F.add(loft([p_, p_ + v3(0, .75, 0)], .012, nu=4, nv=2), lambda c: rope(c, ROPE, .06), 'x', wrap=True, dens=.2)
    for i in range(1, 4): p_ = pt(i / 4, .75) + sd * .52 * (1 if sd[2] > 0 else -1); F.add(ball(p_ - v3(0, .18, 0), (.07, .11, .07), 8, 7), lambda c: plain(c, '#ffc873', .5, glow=1.0), 'x', wrap=True, dens=.6); s.lamp(tuple(p_ + v3(0, -.15, .25)), LAMP_, 26, .1, far=True)
def deckring(x, z, y, r): F.add(np.array([[(x + np.cos(a) * r_, y, z + np.sin(a) * r_) for a in np.linspace(0, TAU, 25)] for r_ in (r * .3, r)]), lambda c: planks(c, '#7d6040', .2, 5), 'x', out=UP, dens=.3); F.add(np.array([[(x + np.cos(a) * r, y - d_, z + np.sin(a) * r) for a in np.linspace(0, TAU, 25)] for d_ in (0, .14)]), wd(6), 'x', wrap=True, dens=.3); F.add(np.array([[(x + np.cos(a) * r_, y - .14, z + np.sin(a) * r_) for a in np.linspace(0, TAU, 25)] for r_ in (r * .3, r)]), lambda c: plain(c, '#2e2214'), 'x', out=-UP, dens=.15); [pole((x + np.cos(a) * r * .9, y - .1, z + np.sin(a) * r * .9), (x + np.cos(a) * r * .4, y - 1.4, z + np.sin(a) * r * .4), .06, 7, dn=.25) for a in np.arange(7) / 7 * TAU]; [pole((x + np.cos(a) * r * .95, y, z + np.sin(a) * r * .95), (x + np.cos(a) * r * .95, y + .7, z + np.sin(a) * r * .95), .035, 8, dn=.25) for a in np.arange(12) / 12 * TAU]; F.add(loft_closed(np.array([(x + np.cos(a) * r * .95, y + .7, z + np.sin(a) * r * .95) for a in np.linspace(0, TAU, 25)]), .035, nu=6), wd(9), 'x', wrap=True, dens=.25)
deckring(-5.4, -15.5, 5.9, 1.9); deckring(5.2, -13.2, 5.6, 1.7); fbridge((-3.6, 5.9, -15.2), (3.6, 5.6, -13.5), .62, 400); deckring(14.4, -12.6, 5.4, 1.9); fbridge((6.8, 5.6, -13.1), (12.6, 5.4, -12.8), .6, 410); fbridge((-7.2, 5.9, -15.2), (-13.0, 5.6, -13.8), .6, 420)
def hides(x, z, seed):
    y = gyi(x, z); w, h = 1.15, 1.35
    for sx in (-1, 1): pole((x + sx * w * .62, y - .2, z), (x + sx * w * .56, y + h + .45, z), .05, seed)
    pole((x - w * .75, y + h + .28, z), (x + w * .75, y + h + .28, z), .045, seed + 1); pole((x - w * .7, y + .22, z), (x + w * .7, y + .22, z), .04, seed + 2)
    U, V = grid(12, 16); hw = .40 + .10 * np.cos(V * TAU * 1.5) + .16 * (np.abs(V - .18) < .10) + .16 * (np.abs(V - .78) < .10); F.add(np.stack([x + (U - .5) * 2 * hw * w * .72, y + h + .20 - V * (h - .02), z + .04 + .05 * np.sin(U * 7)], -1), lambda c: (lambda k, f: (k.tint((.55 + .6 * ss(0, .2, f[1] - f[0])).astype(np.float32), 1), k.paint(rgb('#b9a26b'), ss(.30, .10, np.abs(c.u - .5)) * .5), k)[2])(plain(c, '#5f6b3a', .6), voronoi(c.P, 9, seed)), 'x', out=(0, 0, 1), dens=.6)
hides(-6.6, -11.6, 430); hides(7.6, -12.2, 440); hides(1.9, -15.6, 450)
for x, z in ((-1.55, -10.4), (1.35, -10.8), (-1.9, -14.6), (2.6, -18)): y = gyi(x, z); pole((x, y - .2, z), (x + .04, y + 1.75, z), .055, 460); F.add(ball((x + .04, y + 1.52, z + .10), (.095, .14, .095), 9, 8), lambda c: plain(c, '#ffc873', .5, glow=1.0), 'x', wrap=True, dens=.7); s.lamp((x + .04, y + 1.52, z + .34), LAMP_, 30, .1, far=True)
for x, z in ((-9, -14), (6, -18), (18, -24), (-22, -26), (0, -34), (-14, -40), (14, -42)): s.lamp((x, 17, z), (.70, .82, .52), 6200, 3, far=True)
for x, z, pw in ((-1.5, -15, 2600), (7, -10, 1500), (-8.5, -8.5, 1500), (-19, -9, 1200), (20, -9, 1200)): s.lamp((x, 12, z), (1.0, .90, .58), pw, .5, far=True)
def sky(d):
    c = clouds(d, 3, 5); y = d[..., 1:2]; m = np.arccos(np.clip(d @ SUNP, 0, 1))[..., None]; return ((np.array([.20, .30, .21], np.float32) + np.array([1.25, 1.25, .78], np.float32) * np.exp(-m * 2.4)) * (.75 + .5 * c[..., None])).astype(np.float32)
def haze(d): m = np.arccos(np.clip(d @ SUNP, 0, 1))[..., None]; return np.array([.085, .170, .112], np.float32) * (1 + .8 * np.exp(-np.abs(d[..., 1:2] - .03) * 9)) + np.array([1.10, 1.02, .52], np.float32) * np.exp(-m * 3.2)
def post(c, z, d):
    """Shafts of light through the holes in the roof."""
    lo, la = np.arctan2(d[..., 0], -d[..., 2]), np.arcsin(np.clip(d[..., 1], -1, 1)); sl, sa = math.atan2(SUNP[0], -SUNP[2]), math.asin(SUNP[1]) + .12; dx, dy = lo - sl, sa - la; r = np.hypot(dx, dy); a = np.arctan2(dx, np.maximum(dy, .02)); f = lambda k, sd: fbm(np.stack([a * k, a * 0 + sd, a * 0], -1).astype(np.float32), 1, 3, sd); sh = ss(.02, .30, f(5.5, 3)) * .7 + ss(.05, .32, f(13, 5)) * .5; dep = ss(8, 34, z) * .85 + .15; fall = ss(.02, .14, r) * np.exp(-r * 1.9) * ss(-.10, .10, la + .05); mo = .8 + .5 * fbm(np.stack([lo * 9, la * 9, lo * 0], -1).astype(np.float32), 1, 4, 8); c = c.mean(-1, keepdims=True) * (1 - 1.28) + c * 1.28; c = np.clip(c, 0, None) * (1 - .22 * np.exp(-r * 0) * ss(26, 9, z))[..., None]; return c + (sh * dep * fall * mo * .70)[..., None] * np.array([1.0, .98, .60], np.float32)
s.sky = sky; s.fog = (haze, 11, .024); s.post = post
if __name__ == '__main__': s.build(farsize=4096)
