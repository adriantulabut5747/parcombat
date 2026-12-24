"""The Five Eaves: a lacquered bridge over a dark pond, paper lanterns, the moon, and the five-roofed tower behind. The rail breaks and the fight goes on at the bank."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.stage import *
s = Stage('eaves', cen=(0, 1.25, 1.2)); LAC, WOOD, DECK, GOLD_ = '#8a2a1c', '#4a3324', '#6d4c34', '#c79a45'; LAN = (1.0, .60, .28); W = -1.15
s.world = (.016, .026, .044); s.sun = ((-.50, .62, .42), (.52, .70, 1.0), .62, .04); s.meta['emit'] = 1.9

def lacquer(c, seed=1, col=LAC, along='v'):
    k = plain(c, col, .30); n = fbm(c.P, 5, 4, seed); k.tint((.82 + .36 * n).astype(np.float32), 1); f = fbm(np.stack([c.P[..., 0] * 22, c.P[..., 1] * 3, c.P[..., 2] * 22], -1), 1, 4, seed + 1); k.h += f * .0015; w = wood(c, '#5b3d28', seed=seed, along=along, wear=.5); lost = ss(.18, .30, fbm(c.P, 4.2, 5, seed + 2) + .12 * f); k.over(w, lost, -.003); e = ss(.10, .16, lost) * ss(.9, .5, lost); k.tint(1.35, e * .5); return grime(k, c, .3, seed=seed + 3, scale=5)
# ---------- the deck: thick boards laid across, walked pale down the middle
def deck(c):
    k = planks(c, DECK, .235, 3, gap=.009, axis='v', wear=.5); mid = np.exp(-((c.P[..., 2]) / 1.1) ** 2); k.tint(1.0 + .30 * mid * (.7 + .6 * fbm(c.P, 2, 4, 4)), 1); k.rough[:] = np.clip(k.rough - .18 * mid, .2, 1); d = ss(.10, .5, fbm(c.P, .8, 4, 5)); k.tint(np.array([.62, .66, .62], np.float32), d * .55); moss(k, c, .18 * ss(-1.2, -2.2, c.P[..., 2]), 6); return k
for x0, x1, q in ((-6.62, 0, 1.0), (0, 6.62, 1.0)): s.add(face((x0, 0, -2.32), (x1 - x0, 0, 0), (0, 0, 7.2), 6, 8), deck, out=UP, dens=q, name='floor')
slab(s, (-6.70, -.34, -2.44), (6.70, -.02, -2.30), lambda c: lacquer(c, 11, along='u' if False else 'v'), 'zZy', dens=.6)
for sg in (-1, 1): slab(s, (sg * 6.62 - .06, -.34, -2.44), (sg * 6.62 + .06, -.01, 4.9), lambda c: lacquer(c, 12), 'xXY', dens=.6)
for x in (-6.2, -3.1, 0, 3.1, 6.2): s.add(loft([(x, W - 1.2, -2.0), (x, -.1, -2.0)], .16, nu=12, nv=4), lambda c: wood(c, '#3b2a1f', seed=13), wrap=True, dens=.6)
# ---------- rail with gold onion caps
def cap(x, y, z, k=1.0, part='set'): s.add(lathe([(.060 * k, 0), (.066 * k, .02 * k), (.050 * k, .035 * k), (.046 * k, .055 * k), (.075 * k, .10 * k), (.070 * k, .15 * k), (.032 * k, .195 * k), (.006 * k, .235 * k)], 14, 10, c=(x, y, z)), lambda c: gold(c, seed=21, wear=.5, dirt=.7), part, wrap=True, dens=.9)
def post(x, z, h=.98, r=.062, part='set', c_=True): s.add(loft([(x, -.02, z), (x, h * .5, z), (x, h, z)], r, nu=12, nv=5), lambda c: lacquer(c, 22), part, wrap=True, dens=.9); s.add(lathe([(r * 1.02, h - .10), (r * 1.16, h - .09), (r * 1.16, h - .03), (r * 1.02, h - .02)], 12, 4, c=(x, 0, z)), lambda c: gold(c, seed=23, dirt=.7), part, wrap=True, dens=.8); (cap(x, h, z, 1.0, part) if c_ else None)
def rail(a, b, part='set', seed=1):
    a, b = v3(*a), v3(*b)
    for y, r in ((.80, .046), (.50, .034), (.16, .040)): s.add(loft([a + v3(0, y, 0), (a + b) / 2 + v3(0, y + .004, 0), b + v3(0, y, 0)], r, nu=10, nv=4, power=3.2, capa=.01, capb=.01), lambda c: lacquer(c, seed + int(y * 10)), part, wrap=True, dens=.8)
    n = max(1, int(round(np.linalg.norm(b - a) / .75)))
    for i in range(1, n): p = a + (b - a) * i / n; s.add(loft([p + v3(0, .16, 0), p + v3(0, .80, 0)], .026, nu=8, nv=3, power=3), lambda c: lacquer(c, 25), part, wrap=True, dens=.7)
X = [-6.5, -4.875, -3.25, -1.625, 0, 1.625, 3.25, 4.875, 6.5]
for x in X: post(x, -2.18, 1.16 if abs(x) > 6 else .98, .080 if abs(x) > 6 else .062)
for a, b in zip(X, X[1:]): rail((a, 0, -2.18), (b, 0, -2.18), seed=int(a * 7) + 60)
for sg in (-1, 1):       # the ends that give way
    pt = 'gate' + ('L' if sg < 0 else 'R'); x = sg * 6.5; Z = [-2.18, -.85, .48, 1.81, 3.2]
    for z in Z[1:]: post(x, z, .98, .062, pt)
    for a, b in zip(Z, Z[1:]): rail((x, 0, a), (x, 0, b), pt, seed=int(b * 9) + 90)
    s.partinfo[pt] = dict(pivot=[x, 0, 0])
# ---------- paper lanterns on tall bent poles
def paper(c, seed=1, mark=True, k=.9):
    m = plain(c, '#f0b765', .75); rib = np.abs((c.v * 11) % 1 - .5); m.h += ss(.5, .1, rib) * .004; m.tint((.80 + .3 * fbm(c.P, 12, 3, seed)).astype(np.float32), 1); m.paint(rgb('#a86a34'), ss(.42, .5, rib) * .6); body = np.sin(np.clip(c.v, 0, 1) * PI) ** .5; m.glow += .62 * k * (.35 + .65 * body); m.paint(rgb('#ffdf9c'), ss(.4, .9, body) * .35)
    if mark:   # five roofs, one over the other, brushed in red
        for q in (.0, .5):
            u = ((c.u + q) % 1 - .5) * c.w; v = c.y / c.h
            for i in range(5): w = .035 + .013 * i; y0 = .27 + i * .10; d = np.maximum(np.abs(u) - w, np.abs(v - y0 - .035 * (np.abs(u) / w) ** 2 * -1 - .0) - .016); t = ss(.006, -.004, d); m.paint(rgb('#6e1710'), t * .9); m.glow *= 1 - t * .7
    return m
def lantern(x, y, z, part, r=.17, h=.44, seed=1, m=None, dens=1.0, mark=True):
    m = m or s; blk = lambda c: lacquer(c, 31, '#1d1613'); m.add(lathe([(r * .55, -h * .5), (r * .86, -h * .42), (r, -h * .2), (r * 1.02, h * .1), (r * .88, h * .38), (r * .55, h * .5)], 18, 14, c=(x, y, z)), lambda c: paper(c, seed, mark), part, wrap=True, dens=dens)
    for yy, hh in ((h * .5, .035), (-h * .5 - .035, .035)): m.add(lathe([(.0, yy + hh), (r * .6, yy + hh), (r * .62, yy), (.0, yy)], 14, 5, c=(x, y, z)), blk, part, wrap=True, dens=dens * .6)
    if dens > .8: m.add(loft([(x, y - h * .5 - .03, z), (x + .004, y - h * .5 - .13, z), (x, y - h * .5 - .27, z)], [(0, .010), (.3, .020), (1, .014)], nu=8, nv=6), lambda c: cloth(c, rgb('#a3281b'), .003, folddir=(40, 1), fold=.004, seed=33), part, wrap=True, dens=.8); m.add(loft([(x, y + h * .5 + .03, z), (x, y + h * .5 + .17, z)], .006, nu=5, nv=2), blk, part, wrap=True, dens=.5)
s.meta['lan'] = []
for i, x in enumerate((-4.06, -.81, 2.44, 5.69)):
    s.add(loft([(x, -.3, -2.46), (x, 2.2, -2.46), (x + .02, 2.72, -2.40), (x + .10, 2.86, -2.24), (x + .20, 2.84, -2.12)], [(0, .046), (.7, .036), (1, .020)], nu=9, nv=18, capb=.02), lambda c: lacquer(c, 40 + i, '#2a1c17'), wrap=True, dens=.8); y = 2.40 - .10 * (i % 2); lantern(x + .19, y, -2.13, f'lan{i}', seed=i + 1); s.partinfo[f'lan{i}'] = dict(pivot=[x + .19, 2.84, -2.13]); s.add(loft([(x + .19, y + .39, -2.13), (x + .19, 2.85, -2.13)], .005, nu=4, nv=1), lambda c: rope(c, '#6b5134', .02), f'lan{i}', wrap=True, dens=.5); s.lamp((x + .19, y, -2.13), LAN, 17, .16); s.meta['lan'].append([x + .19, y, -2.13])
# ---------- on the water close by
g = np.random.default_rng(4)
def pad(x, z, r, a, part='set', y=W, m=None):
    U, V = grid(18, 3); t = a + .22 + U * (TAU - .44); R = r * V * (1 + .05 * np.sin(t * 7)); (m or s).add(np.stack([x + np.cos(t) * R, y + .02 + .02 * V ** 2 + .01 * np.sin(t * 5) * V, z + np.sin(t) * R], -1), lambda c: (lambda k: (k.paint(rgb('#7d8c4e'), ss(.10, .03, np.abs((c.u * 11) % 1 - .5) * c.v) * .6), k.paint(rgb('#5b3a22'), ss(.86, 1, c.v) * .6), k)[2])(plain(c, '#36512f', .35)), part, out=UP, dens=.6)
def lotus(x, z, k=1.0, y=W, part='set'):
    s.add(loft([(x, y - .1, z), (x, y + .16 * k, z)], .010, nu=5, nv=2), lambda c: plain(c, '#4a5c35'), part, wrap=True, dens=.4)
    for q, (n, R, up) in enumerate(((7, .13, .06), (6, .09, .11), (4, .05, .15))):
        for i in range(n): a = i / n * TAU + q * .4; d = v3(np.cos(a), 0, np.sin(a)); t = v3(-np.sin(a), 0, np.cos(a)); U, V = grid(4, 4); L = R * k * V; w = .050 * k * np.sin(np.clip(V, .02, .97) * PI) ** .7; s.add(v3(x, y + .15 * k, z) + d * L[..., None] + t * ((U - .5) * w)[..., None] + v3(0, 1, 0) * (up * k * V ** 1.4 + .012 * (np.abs(U - .5) * 2) ** 2)[..., None], lambda c: (lambda m: (m.paint(rgb('#c9566a'), ss(.45, 1, c.v) * .75), m)[1])(plain(c, '#f0dcd2', .5)), part, out=UP, dens=.8)
for i in range(24):
    x, z = g.uniform(-8, 8), g.uniform(-7.5, -3.2); pad(x, z, g.uniform(.16, .36), g.uniform(0, 6))
    if i % 4 == 0: lotus(x + .2, z + .1, g.uniform(.9, 1.4))
for x, z, n, h in ((-7.4, -4.4, 26, 2.1), (-5.9, -6.2, 20, 1.9), (7.6, -4.8, 26, 2.2), (6.1, -6.8, 18, 1.8), (-1.9, -7.4, 12, 1.4)): reeds(s, x, W - .1, z, n, h, .75, seed=int(x * 10) + 200, plume=.35)
def toro(x, y, z, part='set', k=1.0, seed=1):   # a stone lantern
    p = lambda c: moss(stone(c, '#6d6b64', seed=seed, scale=2), c, .5 * ss(-.1, .7, c.N[..., 1]), 50); q = lambda *a, **b: s.add(*a, part, wrap=True, dens=.8, **b); hexa = lambda r, h, yy: box(Place((x, y + (yy + h / 2) * k, z), np.eye(3)), (r * 2 * k, h * k, r * 2 * k), 6, 14)
    q(hexa(.27, .12, 0), p); q(loft([(x, y + .1 * k, z), (x, y + .72 * k, z)], [(0, .10 * k), (.5, .085 * k), (1, .11 * k)], nu=12, nv=5), p); q(hexa(.23, .10, .70), p); q(box(Place((x, y + .93 * k, z), np.eye(3)), (.30 * k, .28 * k, .30 * k), 9, 14), lambda c: (lambda m, d: (m.over(plain(c, '#ffcf80', .6, glow=.9), ss(.0, -.012, d)), m)[1])(p(c), np.maximum(np.abs(((c.u * 4) % 1) - .5) * .30 * k * 1.0 - .075 * k, np.abs(c.v - .5) * .28 * k * 1.4 - .085 * k)))
    hiproof(s, x, y + 1.08 * k, y + 1.34 * k, z, .33 * k, .04 * k, p, part, .06 * k, .9, 8, under=p); q(ball((x, y + 1.40 * k, z), (.05 * k, .08 * k, .05 * k), 10, 8), p); s.lamp((x, y + .95 * k, z + .22 * k), LAN, 7 * k, .10)
boulder(s, -3.3, W - .05, -5.9, (.62, .34, .5), 60); toro(-3.3, W + .20, -5.9, seed=61)
# a small boat with a lantern at its bow
def boat(x, z, part='boat'):
    U, V = grid(14, 8); L = 1.15; q = U * 2 - 1; w = .30 * (1 - np.abs(q) ** 2.6) + .015; a = (V - .5) * PI * .95; P = np.stack([x + q * L, W + .20 - np.cos(a) * .24 * (1 - .5 * np.abs(q) ** 3) + .16 * np.abs(q) ** 3, z + np.sin(a) * w], -1); f = lambda c: planks(c, '#4b3323', .07, 62, axis='h', nails=False); s.add(P, f, part, out=(0, -1, 0), dens=.8); s.add(P * 1 + v3(0, .02, 0), f, part, out=UP, dens=.6)
    for t in (-.45, .35): slab(s, (x + t - .06, W + .17, z - .25), (x + t + .06, W + .20, z + .25), lambda c: wood(c, '#6b4a30', seed=63), 'YZxX', dens=.7, part=part)
    s.add(loft([(x - 1.0, W + .2, z), (x - 1.06, W + .95, z), (x - .92, W + 1.05, z)], .014, nu=6, nv=8), lambda c: wood(c, '#3b2a1f', seed=64), part, wrap=True, dens=.6); lantern(x - .90, W + .80, z, part, .11, .28, 9, mark=False); s.lamp((x - .9, W + .8, z), LAN, 6, .10); s.partinfo[part] = dict(pivot=[x, W, z])
boat(3.7, -5.2)

# ================= the bank, one body below =================
B = 'b_set'; BF = 'b_floor'; BC = 'b_cloth'
def bank(c):
    k = mudground(c, '#4b4030', 70, .55); k.h *= .45; p = c.P[..., [0, 2]]; f1, f2, cid = voronoi(np.stack([p[..., 0], p[..., 1] * 0, p[..., 1]], -1), 13, 71); st = ss(.30, .20, f1) * (rnd(np.floor(cid * 9999), 5) > .35); q = stone(c, '#77736a', seed=72, scale=3); q.tint((.6 + .8 * rnd(np.floor(cid * 9999), 6)).astype(np.float32), 1); k.over(q, st, .004); k.h += st * ss(.32, .05, f1) * .010
    gr = ss(.05, .35, fbm(c.P, .9, 5, 73) + .5 * ss(.8, 2.2, np.abs(c.P[..., 2] + .2))); m = M(c, shade(rgb('#46582f'), .7 + .9 * (.5 + fbm(c.P, 26, 4, 74))), .010, .9); m.h += (fbm(c.P, 60, 3, 75) + .5) * .012; k.over(m, gr * .92, .004)
    for i, (x, z, r) in enumerate(((-4.4, -.4, .46), (-3.1, .25, .42), (-1.75, -.15, .50), (-.35, .30, .44), (1.05, -.10, .48), (2.4, .28, .43), (3.75, -.2, .49), (5.1, .2, .42))):
        d = np.hypot((c.P[..., 0] - x) / 1.25, c.P[..., 2] - z) - r * (1 + .10 * np.sin(np.arctan2(c.P[..., 2] - z, c.P[..., 0] - x) * 3 + i)); t = stone(c, '#85807a', seed=76 + i, scale=1.6); t.tint(float(.85 + .3 * ((i * 7) % 5) / 5), 1); k.tint(.5, ss(.10, .0, d)); k.over(t, ss(.012, -.008, d), .016); k.h += ss(0, -.07, d) * .010
    w = ss(-2.2, -2.7, c.P[..., 2] + .16 * fbm(c.P, 1.2, 3, 77)); k.tint(np.array([.42, .42, .40], np.float32), w); k.rough[:] = k.rough * (1 - w * .6); return k
def shore(U, V): return -.0 - .30 * np.clip((.10 - V) / .10, 0, 1) ** 1.3
for x0, x1, q in ((-9.5, -4.75, .6), (-4.75, 0, 1.0), (0, 4.75, 1.0), (4.75, 9.5, .6)):
    U, V = grid(8, 24); P = np.stack([x0 + (x1 - x0) * U, -.55 * np.clip((.13 - V) / .13, 0, 1) ** 1.2, -3.5 + 8.3 * V], -1); s.add(P, bank, BF, out=UP, dens=q)
for x, z, r, sd in ((-6.25, -.6, (.95, .95, .9), 81), (6.25, -.7, (1.0, 1.05, .9), 82), (-6.4, 1.1, (.8, .6, .8), 83), (6.5, 1.2, (.8, .55, .8), 84), (-5.6, -2.5, (.7, .8, .6), 85), (2.1, -2.95, (.42, .30, .35), 86), (-1.4, -3.05, (.36, .24, .3), 87), (5.5, -2.6, (.6, .5, .5), 88)): boulder(s, x, .12, z, r, sd, part=B, dens=.8)
toro(-3.05, .0, -2.55, B, 1.12, 90)
for x, z, n, h in ((-4.5, -3.05, 30, 1.7), (-2.1, -3.2, 20, 1.2), (-.4, -3.25, 24, 1.35), (1.2, -3.2, 22, 1.2), (3.1, -3.1, 28, 1.55), (6.4, -3.1, 24, 1.8)): reeds(s, x, -.12, z, n, h, .62, BC, int(x * 10) + 400, plume=.3)
for i in range(26): x, z = g.uniform(-6, 6), g.choice([-1, 1]) * g.uniform(1.75, 2.5); reeds(s, x, 0, z, 5, .24, .10, BC, 500 + i, w=.010, lean=.4)
def trunk(c):
    b = fbm(np.stack([c.P[..., 0] * 9, c.P[..., 1] * 1.6, c.P[..., 2] * 9], -1), 1, 6, 91, ridged=True); k = plain(c, '#4a3b2b', .9); k.tint((.5 + .9 * b).astype(np.float32), 1); k.h += b * .035; return moss(k, c, .4 * ss(.0, .6, fbm(c.P, 1.4, 4, 92) + .2), 93)
s.add(loft([(4.55, -.25, -3.05), (4.45, .5, -3.0), (4.70, 1.5, -3.1), (4.35, 2.6, -3.0), (4.7, 4.4, -3.2)], [(0, .46), (.12, .30), (.5, .24), (1, .20)], nu=18, nv=22, power=2.4), trunk, B, wrap=True, dens=.9)
# the two old willows that lean over the ends of the bridge
def willow(x, z, sg, seed):
    q = np.random.default_rng(seed); top = v3(x + sg * .40, 3.55, z + .10)
    s.add(loft([(x + sg * 1.5, W - .7, z - .7), (x + sg * 1.25, .6, z - .55), (x + sg * .85, 2.0, z - .25), top], [(0, .54), (.12, .38), (.5, .31), (1, .25)], nu=16, nv=20, power=2.4), trunk, 'set', wrap=True, dens=.8)
    # boughs rise from the head of the trunk and arch over; from all of them the green hangs down like water
    lim = []
    for i in range(13):
        a = i * 2.39996 + seed; o = .50 + .50 * q.random(); d = v3(np.cos(a) * 2.75 * o, 0, np.sin(a) * 1.25 * o); hi = 1.05 + 1.0 * (1 - o) + .30 * q.random(); m = top + d * .42 + v3(0, hi, 0); e = top + d + v3(0, hi * .50, 0); lim.append((m, e, o)); s.add(loft([top - v3(0, .42, 0), top + d * .13 + v3(0, hi * .50, 0), m, top + d * .76 + v3(0, hi * .92, 0), e], [(0, .17), (.4, .095), (.75, .040), (1, .012)], nu=7, nv=10), trunk, 'set', wrap=True, dens=.5)
    n = 0
    for i, (m, e, o) in enumerate(lim):
        for j in range(9): u = .05 + .95 * (j + q.random() * .8) / 9; w = m + (e - m) * u + v3(0, .16 * np.sin(u * PI), 0); n += 1; strands(s, w[0] + q.uniform(-.24, .24), w[1] - .02, w[2] + q.uniform(-.26, .26), 1, (1.9 + 1.7 * u) * q.uniform(.70, 1.15), .05, seed=seed * 40 + n, w=.058, step=.080, fall=1.9, dens=.34, col=('#4d6038', '#435732', '#586a3c')[n % 3])
    for i in range(26): a = q.uniform(0, TAU); o = q.random() ** .6 * .85; n += 1; strands(s, top[0] + np.cos(a) * 2.2 * o, top[1] + 1.90 - .95 * o * o + q.uniform(-.1, .1), top[2] + np.sin(a) * 1.0 * o, 1, q.uniform(1.0, 1.8), .05, seed=seed * 40 + n, w=.064, step=.085, fall=1.9, dens=.32, col='#54683c')
willow(-7.6, -3.7, -1, 31); willow(8.3, -4.0, 1, 34)
for a, l in ((.4, .8), (1.5, .7), (2.6, .9), (3.6, .6), (5.2, .8)): s.add(loft([(4.55, .18, -3.05), (4.55 + np.cos(a) * l * .5, .10, -3.05 + np.sin(a) * l * .4), (4.55 + np.cos(a) * l, -.06, -3.05 + np.sin(a) * l * .8)], [(0, .15), (1, .035)], nu=9, nv=8), trunk, B, wrap=True, dens=.7)
strands(s, 4.4, 4.7, -2.95, 30, 2.7, 1.7, BC, 600); strands(s, 1.9, 4.9, -3.2, 10, 1.9, .9, BC, 650)
for i, (x, z, a, l) in enumerate(((-.9, -1.9, .5, .9), (.4, -2.1, -.3, 1.1), (1.5, -1.8, 1.1, .7))): d = v3(np.cos(a), .03, np.sin(a)) * l / 2; s.add(loft([v3(x, .05, z) - d, v3(x, .06, z) + d], .042, nu=9, nv=3, power=3, capa=.02, capb=.02), lambda c: lacquer(c, 95 + i), B, wrap=True, dens=.8)
# the bridge seen from below, one bay of its rail gone
by, bz = 1.28, -6.4; low = lambda c: lacquer(c, 96)
slab(s, (-12, by - .34, bz - .6), (12, by, bz + .6), low, 'ZyY', part=B, dens=.4)
for x in np.arange(-11.4, 11.5, 1.625):
    if abs(x) < .4: x += .3
    s.add(loft([(x, by - .1, bz + .55), (x, by + .95, bz + .55)], .062, nu=9, nv=3), low, B, wrap=True, dens=.4); s.add(ball((x, by + 1.03, bz + .55), (.07, .11, .07), 9, 7), lambda c: gold(c, seed=97), B, wrap=True, dens=.4)
    if int(round(x / 1.625)) % 2 == 0: s.add(loft([(x, W - .3, bz + .3), (x, by - .2, bz + .3)], .15, nu=10, nv=3), lambda c: wood(c, '#33241b', seed=98), B, wrap=True, dens=.4)
for a, b in ((-12, -1.4), (1.5, 12)):
    for y, r in ((.80, .046), (.50, .034), (.16, .040)): s.add(loft([(a, by + y, bz + .55), ((a + b) / 2, by + y, bz + .55), (b, by + y - (.16 if a > 0 else 0) * 0, bz + .55)], r, nu=8, nv=6, power=3), low, B, wrap=True, dens=.35)
s.meta['blan'] = []
for i, x in enumerate((-7.2, -2.6, 2.9, 7.4)): s.add(loft([(x, by, bz + .3), (x, by + 2.0, bz + .3), (x + .15, by + 2.15, bz + .5)], .03, nu=7, nv=9), lambda c: lacquer(c, 99, '#2a1c17'), B, wrap=True, dens=.4); lantern(x + .16, by + 1.74, bz + .55, B, .17, .44, i + 20, dens=.7); s.lamp((x + .16, by + 1.74, bz + .56), LAN, 12, .16); s.meta['blan'].append([x + .16, by + 1.74, bz + .56])
for i in range(12): x = g.uniform(-7, 7); z = g.uniform(-5.4, -3.8); pad(x, z, g.uniform(.15, .3), g.uniform(0, 6), B, -.34); (lotus(x + .1, z, 1.1, -.34, B) if i % 4 == 0 else None)

# ================= far: the tower, the houses, the hills =================
F = s.far; tl = lambda c: tiles(c, '#33404a', .42, .46, 101, .5, .15, .35, .15); under = lambda c: (lambda k, q: (k.tint(.5, ss(.30, .22, np.abs(q - .5))), k)[1])(wood(c, '#6b4128', seed=102), (c.x / .55) % 1)
def wall(w, seed=1, on=.75):
    def f(c):
        k = lacquer(c, seed, '#7a2a1c'); n = max(3, int(round(c.w / 1.25))); a = c.u * n; i = np.floor(a); x = (a - i - .5) * c.w / n; y = c.v - .5; inn = np.maximum(np.abs(x) - c.w / n * .38, np.abs(y) * c.h - c.h * .33); lit = rnd(i + seed * 13, seed) < on; p = plain(c, '#f5c98a', .7); gx = np.abs(((x + 5) / .22) % 1 - .5), np.abs((c.y / .22) % 1 - .5); bars = np.maximum(gx[0], gx[1]) > .42; p.glow += (.55 + .45 * rnd(i * 3 + seed, 7)) * ss(.6, -.2, y); p.over(wood(c, '#2f1d14', seed=3), bars); p.glow *= 1 - bars; dk = plain(c, '#241913', .6); w_ = ss(.02, -.02, inn); k.over(p, w_ * lit); k.over(dk, w_ * (1 - lit)); return k
    return f
def tower(x, z, y0, sizes, h, lift=.55, scale=1.0, seed=1):
    y = y0
    for i, r in enumerate(sizes):
        hh = h * (1 - .05 * i); F.add(box(Place((x, y + hh * .5, z), np.eye(3)), (r * 1.30, hh, r * 1.30), 9, 24, 2), wall(r, seed + i), 'x', wrap=True, dens=.9); s.lamp((x, y + hh * .45, z + r * .9 + .8), LAN, 90 * scale, .5, far=True)
        nxt = sizes[i + 1] if i + 1 < len(sizes) else 0; hiproof(F, x, y + hh * .92, y + hh * (1.42 if nxt else 1.95), z, r * 1.18, nxt * .66 if nxt else .06, tl, 'x', lift * scale, .75, 14, under=under)
        for sx in (-1, 1): F.add(ball((x + sx * r * 1.15, y + hh * .92 + lift * scale - .35, z + r * 1.15), (.13, .22, .13), 8, 6), lambda c: plain(c, '#ffc77c', .5, glow=.9), 'x', wrap=True, dens=.5); s.lamp((x + sx * r * 1.15, y + hh * .92 + .1, z + r * 1.2), LAN, 16 * scale, .2, far=True)
        for sg in (-1, 1): F.add(face((x - r * .86, y + .55, z + r * .86) if sg > 0 else (x + r * .86, y + .55, z + r * .86), (r * 1.72, 0, 0) if sg > 0 else (0, 0, -r * 1.72), (0, -.5, 0), 4, 1), lambda c: lacquer(c, 105), 'x', out=(0, 0, 1) if sg > 0 else (1, 0, 0), dens=.5)
        y += hh * 1.20
    return y
top = tower(5.2, -47, .2, (4.4, 3.9, 3.4, 2.9, 2.4), 2.05); F.add(loft([(5.2, top + 1.0, -47), (5.2, top + 4.2, -47)], [(0, .16), (1, .03)], nu=8, nv=4), lambda c: gold(c, seed=106), 'x', wrap=True, dens=.8)
for i in range(6): F.add(lathe([(.05, 0), (.42 - .05 * i, .03), (.42 - .05 * i, .09), (.05, .12)], 14, 4, c=(5.2, top + 1.5 + i * .36, -47)), lambda c: gold(c, seed=107), 'x', wrap=True, dens=.6)
F.add(box(Place((5.2, -.6, -47), np.eye(3)), (15, 1.7, 13), 7, 24, 2), lambda c: ashlar(c, '#5c6068', .4, .9, 108, joint=.03, moss_=.4), 'x', wrap=True, dens=.5)
for i in range(9): F.add(box(Place((5.2, .1 - i * .16, -40.3 + i * .32), np.eye(3)), (3.4, .16, .34), 5, 12), lambda c: stone(c, '#70747c', seed=109), 'x', wrap=True, dens=.4)
for x, z, r, sd in ((-10.5, -40, 2.3, 120), (17.5, -41, 2.5, 130), (-19.5, -47, 2.0, 140)): tower(x, z, -.2, (r, r * .72), 1.9, .4, .8, sd); F.add(box(Place((x, -.75, z), np.eye(3)), (r * 3.2, 1.2, r * 3), 7, 20, 2), lambda c: ashlar(c, '#565a62', .4, .9, 110, joint=.03, moss_=.4), 'x', wrap=True, dens=.4)
def hillf(P, D): p = P.astype(np.float32); return P + v3(0, 1, 0) * (fbm(p, .045, 6, 7) * 9 + fbm(p, .25, 4, 8) * 1.6)[..., None]
def woods(c): n = fbm(c.P, .5, 6, 111); k = M(c, shade(rgb('#33473a'), .55 + .9 * (n + .5)), n * .5, .95); return k
for x, y, z, r in ((-34, -8, -74, (34, 19, 14)), (30, -8, -80, (38, 21, 14)), (-6, -9, -98, (46, 22, 12)), (70, -8, -84, (32, 26, 14)), (-76, -8, -76, (32, 25, 14)), (-128, -9, -52, (52, 24, 40)), (126, -9, -60, (50, 26, 40)), (-104, -9, -84, (40, 33, 20)), (104, -9, -92, (44, 34, 20))): F.add(ball((x, y, z), r, 56, 26, hillf), woods, 'x', wrap=True, dens=.10)
gg = np.random.default_rng(12)
def pine(x, y, z, h, seed):
    F.add(loft([(x, y, z), (x + h * .03, y + h * .55, z), (x, y + h, z)], [(0, h * .035), (1, h * .010)], nu=6, nv=5), lambda c: wood(c, '#33261c', seed=112), 'x', wrap=True, dens=.25)
    for i in range(6): t = .30 + .13 * i; a = i * 2.4 + seed; F.add(ball((x + np.cos(a) * h * .15 * (1.2 - t), y + h * t, z + np.sin(a) * h * .10), (h * .20 * (1.25 - t), h * .035, h * .15 * (1.25 - t)), 14, 8, lambda P, D: P + D * (fbm(P.astype(np.float32), 2.2, 4, seed) * h * .06)[..., None]), lambda c: M(c, shade(rgb('#34493a'), .6 + 1.0 * (fbm(c.P, 3, 4, 113) + .5)), fbm(c.P, 6, 4, 114) * .1, .95), 'x', wrap=True, dens=.2); s.leaf((x + np.cos(a) * h * .15 * (1.2 - t), y + h * (t + .015), z + np.sin(a) * h * .10), (h * .33 * (1.25 - t), h * .070, h * .22 * (1.25 - t)), 1500, .15, ['#3a5a44', '#456a48', '#2c4a3a'], seed * 9 + i, 'needle', gap=.25, up=.8)
for x, z, h in ((-3.2, -44, 6.5), (-1.0, -48, 8.5), (12.2, -45, 7.5), (13.8, -49, 9.5), (-15, -43, 7.5), (-24, -46, 9), (23, -44, 9), (27, -48, 10), (-6.2, -50, 7), (10.4, -52, 9), (-29, -44, 8), (32, -45, 8)): pine(x, -.4, z, h, int(abs(x) * 7))
for i in range(40): x = gg.uniform(-40, 40); F.add(ball((x, W, -41 + gg.uniform(-2, 1.4) - abs(x) * .06), (gg.uniform(.8, 2.4), gg.uniform(.4, 1.0), 1), 14, 8, lambda P, D: P + D * (fbm(P.astype(np.float32), 1.5, 4, i) * .5)[..., None]), lambda c: moss(stone(c, '#4a4f55', seed=115, scale=.7), c, .5 * ss(.2, .8, c.N[..., 1]), 116), 'x', wrap=True, dens=.16)
for i in range(34): x = (i - 16.5) * 3.1 + gg.uniform(-1, 1); (s.leaf((x, W + .9, -42.5 - abs(x) * .05), (1.9, 1.1, 1.0), 900, .16, ['#3a5a44', '#54683f', '#2c4a3a'], 700 + i, gap=.4), i % 4 == 0 and s.leaf((x, W + 1.6, -43), (1.1, 1.5, .8), 700, .15, ['#8a3b30', '#a5532f', '#6e2f2c'], 800 + i, gap=.4))
MOON = unit(v3(-.40, .150, -1)).astype(np.float32)
def sky(d):
    c = clouds(d, 2.6, 4, warp=.9); hz = np.exp(-np.maximum(d[..., 1], 0) * 7)[..., None]; base = np.array([.012, .024, .050], np.float32) * (1 - hz) + np.array([.050, .080, .115], np.float32) * hz; m = np.clip(d @ MOON, 0, 1); an = np.arccos(np.clip(m, 0, 1)); R = .042
    st = voronoi(d * 46, 1, 5); star = ss(.10, .03, st[0]) * (rnd(np.floor(st[2] * 9999), 3) > .72) * ss(.03, .2, d[..., 1]); out = base + (star * .6)[..., None]; cov = ss(.50, .85, c); lit = .05 + 1.5 * np.exp(-an * 6) + .22 * np.exp(-an * 1.6); out = out * (1 - cov[..., None] * .7) + (cov * lit * .22)[..., None] * np.array([.62, .80, 1.0], np.float32)
    disc = ss(R, R * .955, an); q = (d - MOON * m[..., None]) / R; mar = fbm(q * 1.5 + 4, 1, 6, 6); cr = voronoi(q * 3.2 + 9, 1, 8)[0]; face_ = (.80 + .75 * np.minimum(mar + .06, .12) * 1.6 + .10 * ss(.30, .12, cr) * ss(.05, .12, cr)) * np.sqrt(np.clip(1 - (an / R) ** 2 * .35, 0, 1)); out = out * (1 - disc[..., None]) + (disc * face_)[..., None] * np.array([1.55, 1.52, 1.34], np.float32) * (1 - .35 * cov[..., None]); out += (np.exp(-an * 13) * .20 + np.exp(-an * 45) * .3)[..., None] * np.array([.70, .85, 1.0], np.float32) * (1 - disc[..., None]); return out.astype(np.float32)
s.pk = 99.99; s.sky = sky; s.fog = (lambda d: np.array([.046, .074, .105], np.float32) * (1 + 1.4 * np.exp(-8 * (1 - np.clip(d @ MOON, 0, 1))))[..., None], 26, .012)
for x, y, z in ((-30, 22, -30), (22, 26, -26)): s.lamp((x, y, z), (.55, .72, 1.0), 16000, 4, far=True)
if __name__ == '__main__': s.build()
