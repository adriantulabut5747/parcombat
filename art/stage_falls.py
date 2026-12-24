"""The Great Falls: King Henry's terrace. White and green marble, gold laid in the floor, columns, spouting fish, and the palace on its rock with the river going over the edge under it."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.stage import *
s = Stage('falls', cen=(0, 1.25, 1.2)); WHITE, GREEN, DARK, GOLD_ = '#d9d3c4', '#3f5f58', '#24302f', '#d3a445'
s.world = (.115, .150, .175); s.sun = ((.58, .56, .50), (1.0, .84, .60), 3.6, .05); s.meta['emit'] = 2.0; g = np.random.default_rng(8)
def marble(c, col=WHITE, seed=1, vein='#7d8280', rough=.22, k_=1.0, scale=1.0):
    p = c.P * scale; w = fbm(p, .9, 5, seed)[..., None] * 1.3; v = 1 - np.abs(fbm(p + w, 1.1, 6, seed + 1)) * 2; v2 = 1 - np.abs(fbm(p + w * .7 + 4, 2.7, 5, seed + 2)) * 2; m = plain(c, col, rough); m.tint((.90 + .20 * fbm(p, 2.0, 4, seed + 3)).astype(np.float32), 1); m.paint(rgb(vein), ss(.80, .99, v) * .55 * k_); m.paint(rgb(vein), ss(.90, .995, v2) * .40 * k_); m.paint(rgb('#b89a62'), ss(.93, .998, v) * .35 * k_); m.h += fbm(p, 30, 3, seed + 4) * .0006; m.rough[:] = np.clip(m.rough + .10 * fbm(p, 6, 4, seed + 5), .05, 1); return m
def aged(k, c, a=.35, seed=9): return grime(k, c, a, col='#3a3527', seed=seed, scale=3)
# ---------- the floor: squares of two marbles in a net of gold, his trident in the middle
def floor(c):
    x, z = c.P[..., 0], c.P[..., 2] + .1; S = 1.05; a, b = (x + z) / S / 1.414, (x - z) / S / 1.414; i, j = np.floor(a), np.floor(b); fa, fb = a - i, b - j; d = np.minimum(np.minimum(fa, 1 - fa), np.minimum(fb, 1 - fb)) * S; id_ = i * 57 + j * 113
    k = marble(c, WHITE, 3, rough=.20); q = marble(c, GREEN, 5, '#a9c0ae', .16, .8); k.over(q, ((i + j) % 2 > .5) * 1.0); k.tint((.86 + .26 * rnd(id_, 6)).astype(np.float32), 1); k.over(gold(c, seed=7, wear=.6, dirt=.7), ss(.020, .015, d), .0005); k.h -= ss(.026, .020, d) * ss(.012, .018, d) * .003
    # two long bands along the terrace
    for z0 in (-1.95, 2.05): e = np.abs(z - z0); bd = marble(c, DARK, 8, '#8fa39a', .15); k.over(bd, ss(.27, .262, e)); k.over(gold(c, seed=9, wear=.5, dirt=.7), ss(.018, .012, np.minimum(np.abs(e - .255), np.abs(e - .19))), .0005); u = (x / .52) % 1 - .5; y = (z - z0); wv = np.abs(y - .075 * np.sin((x / .52) * TAU) * 1.0); k.over(gold(c, seed=10, wear=.5, dirt=.7), ss(.022, .014, wv) * (e < .17), .0005)
    r = np.hypot(x, z); t = np.arctan2(z, x); ins = ss(1.88, 1.875, r); k.over(marble(c, DARK, 11, '#7f968d', .14), ins); G_ = gold(c, seed=12, wear=.45, dirt=.6)
    ring_ = np.minimum(np.abs(r - 1.83), np.minimum(np.abs(r - 1.42) + .006, np.abs(r - 1.36) + .010)); gm = ss(.022, .014, ring_); th = t / TAU * 22; f = th - np.floor(th); curl = np.hypot((f - .5) * TAU / 22 * 1.62, r - 1.60); gm = np.maximum(gm, ss(.020, .012, np.abs(curl - .10)) * (r > 1.45) * (r < 1.80) * ~((f < .5) & (r < 1.60))); gm = np.maximum(gm, ss(.045, .037, curl) * (r > 1.45))
    # trident, points away from the viewer
    Y = -z; sh = ss(.040, .030, np.abs(x)) * (Y > -1.15) * (Y < .62); cr = ss(.030, .022, np.abs(Y - .30 - .16 * (np.abs(x) / .46) ** 2)) * (np.abs(x) < .50); si = ss(.036, .026, np.abs(np.abs(x) - .46 + .05 * np.sin(np.clip((Y - .4) / .5, 0, 1) * PI))) * (Y > .42) * (Y < .92); h1 = (np.abs(x) < .105 * np.clip((1.18 - Y) / .42, 0, 1)) & (Y > .74) & (Y < 1.18); h1 |= (np.abs(x) < .05) & (Y > .6) & (Y <= .76); h2 = (np.abs(np.abs(x) - .46) < .085 * np.clip((1.12 - Y) / .30, 0, 1)) & (Y > .84); kn = np.hypot(x, Y + .30) < .085; kn |= np.hypot(x, Y + 1.12) < .075; gm = np.maximum(gm, np.clip(sh + cr + si + h1 + h2 + kn, 0, 1)); k.over(G_, np.clip(gm, 0, 1) * ins, .0007)
    wear = ss(.05, .4, fbm(c.P, .7, 5, 13)); k.rough[:] = np.clip(k.rough + .16 * wear, .05, 1); ck = ss(.988, .999, 1 - np.abs(fbm(c.P + 7, .55, 5, 14))); k.h -= ck * .004; k.tint(.55, ck * .8); return aged(k, c, .22, 15)
for i, (x0, x1) in enumerate(((-10.5, -5.2), (-5.2, 0), (0, 5.2), (5.2, 10.5))): s.add(face((x0, 0, -2.75), (x1 - x0, 0, 0), (0, 0, 7.6), 6, 8), floor, out=UP, dens=(1.0 if i in (1, 2) else .55), name='floor')
mb = lambda c: aged(marble(c, WHITE, 20, rough=.35), c, .5, 21); mg = lambda c: aged(marble(c, GREEN, 22, '#a9c0ae', .22), c, .4, 23); gd = lambda c: gold(c, seed=24, wear=.35, dirt=.6)
def ringm(x, z, prof, p, nu=24, part='set', dens=.7): s.add(lathe(prof, nu, max(4, len(prof) * 2), c=(x, 0, z)), p, part, wrap=True, dens=dens)
# ---------- balustrade
Z0 = -3.02; slab(s, (-10.5, -1.4, Z0 - .24), (10.5, .13, Z0 + .28), mb, 'ZYz', dens=.8); slab(s, (-10.5, .80, Z0 - .21), (10.5, .94, Z0 + .21), mb, 'ZYyz', dens=.85); slab(s, (-10.5, .775, Z0 - .17), (10.5, .80, Z0 + .175), gd, 'Zz', dens=.6)
PED = [-7.6, -4.55, -1.72, 1.72, 4.55, 7.6]
for x in PED:
    slab(s, (x - .23, .12, Z0 - .25), (x + .23, 1.02, Z0 + .25), mb, 'xXZzY', dens=.8); slab(s, (x - .27, 1.02, Z0 - .29), (x + .27, 1.09, Z0 + .29), gd, 'xXZzYy', dens=.7); slab(s, (x - .13, .32, Z0 + .245), (x + .13, .80, Z0 + .262), mg, 'xXZY', dens=.9)
bx = [x for a, b in zip([-10.4] + PED, PED + [10.4]) for x in np.linspace(a + .42, b - .42, max(2, int(round((b - a - .7) / .27))))]
for x in bx: s.add(lathe([(.058, .13), (.075, .15), (.052, .19), (.040, .24), (.078, .36), (.086, .43), (.060, .56), (.036, .67), (.056, .72), (.066, .775)], 10, 16, c=(x, 0, Z0)), mb, wrap=True, dens=.62)
# ---------- columns with gold crowns, blue cloth between
def column(x, z, r=.33, part='set'):
    slab(s, (x - .56, -.1, z - .56), (x + .56, .22, z + .56), mg, 'xXZY', dens=.8); ringm(x, z, [(r * 1.0, .62), (r * 1.10, .56), (r * 1.08, .50), (r * 1.40, .42), (r * 1.48, .32), (r * 1.40, .22)], mb); ringm(x, z, [(r * 1.02, .66), (r * 1.12, .64), (r * 1.12, .60), (r * 1.02, .58)], gd)
    def fl(c): k = marble(c, WHITE, 25, rough=.32); f = (c.u * 20) % 1; gr = np.sqrt(np.clip(1 - ((f - .5) / .40) ** 2, 0, 1)); k.h -= gr * .009; k.tint((1 - .10 * gr).astype(np.float32), 1); return aged(k, c, .5, 26)
    U, V = grid(60, 14); a = U * TAU; f = (U * 20) % 1; s.add(loft([(x, .60, z), (x, 2.6, z), (x, 7.5, z)], [(0, r), (.5, r * 1.02), (1, r * .92)], nu=40, nv=10), fl, part, wrap=True, dens=.9)
    for y in (2.95,): ringm(x, z, [(r * 1.01, y - .07), (r * 1.10, y - .05), (r * 1.10, y + .05), (r * 1.01, y + .07)], gd)
for x in (-3.15, 3.15, -6.1, 6.1): column(x, -3.75 if abs(x) < 4 else -3.6)
def banner(x, w, y, L, z, seed):
    s.add(loft([(x - w * .6, y, z), (x + w * .6, y, z)], .022, nu=8, nv=3, capa=.01, capb=.01), gd, wrap=True, dens=.7)
    for sg in (-1, 1): s.add(ball((x + sg * w * .62, y, z), (.045, .045, .045), 10, 8), gd, wrap=True, dens=.7)
    def fn(U, V): a = U - .5; return np.stack([x + a * w * (1 - .04 * V), y - V * (L - .20 * np.abs(a) * 2), z + .05 * np.sin(U * 11 + seed) * (.3 + V) + .02], -1)
    def pt(c):
        k = cloth(c, rgb('#1d4568'), .005, 'plain', wear=.15, seed=30 + seed, fold=.006, folddir=(4, .5)); e = np.minimum(c.px, c.pw - c.px); k.over(gd(c), ss(.040, .036, e) * ss(.018, .022, e)); k.over(gd(c), ss(.05, .045, (1 - c.v) * c.h)); u, v = c.px - c.pw / 2, .78 - c.y; Y = v
        t = np.maximum(np.maximum((np.abs(u) < .018) & (Y > -.42) & (Y < .30), (np.abs(Y - .06 - .10 * (np.abs(u) / .16) ** 2) < .016) & (np.abs(u) < .165)), ((np.abs(np.abs(u) - .155) < .014) & (Y > .12) & (Y < .30)) | (np.abs(np.abs(u) - .155) < .034 * np.clip((.40 - Y) / .12, 0, 1)) & (Y > .28) | (np.abs(u) < .042 * np.clip((.44 - Y) / .16, 0, 1)) & (Y > .28)); k.over(gd(c), np.clip(t, 0, 1) * 1.0, .001); wv = np.abs(c.y - c.h * .74 - .025 * np.sin(c.px * 40)); k.over(gd(c), ss(.012, .008, np.minimum(wv, np.abs(wv - .05))) * (e > .05)); return k
    P, pu, sd = panel(fn, 12, 18, .012); s.add(P, pt, 'cloth', wind=lambda U, V: np.clip(V, 0, 1) ** 1.3 * .55, wrap=True, pu=pu, side=sd, dens=.95)
for i, x in enumerate((-4.62, 4.62)): banner(x, .80, 3.35, 2.05, -3.72, i)
# ---------- gold fish that spout, one on each pedestal by the middle, urns on the rest
def fish(x, y, z, sg):
    sc = lambda c: (lambda k, f1: (k.dent(ss(.0, .25, f1) * .004), k.tint((.65 + .5 * ss(0, .3, f1)).astype(np.float32), 1), k)[2])(gold(c, seed=40, wear=.4, dirt=.7), (lambda v: v[1] - v[0])(voronoi(np.stack([c.x * 1.0, c.y * 1.0, c.x * 0], -1), 30, 41)))
    s.add(loft([(x + sg * .02, y + .02, z), (x + sg * .10, y + .16, z), (x + sg * .02, y + .34, z), (x - sg * .12, y + .47, z + .02), (x - sg * .10, y + .66, z), (x + sg * .06, y + .76, z)], [(0, .13), (.2, .145), (.45, .115), (.7, .07), (1, .025)], [(0, .11), (.2, .12), (.45, .095), (.7, .055), (1, .018)], nu=18, nv=28, up=(0, 0, 1), capa=.05), sc, wrap=True, dens=1.1)
    for t in (-1, 1): s.add(sheetz(lambda U, V: None, 4, 4, .01, Place()) if False else np.array([[(x + sg * (.06 + .13 * v), y + .76 + .16 * v * (1 - .3 * u) + .02, z + t * (.02 + .16 * v * u)) for u in (0, .5, 1)] for v in (0, .4, .75, 1)]), gd, out=(-sg * .3, .5, t), dens=.9); s.add(ball((x + sg * .16, y + .10, z + t * .085), (.022, .022, .016), 8, 6), lambda c: plain(c, '#14201f', .1), wrap=True, dens=.7); s.add(np.array([[(x + sg * (.03 - .10 * v), y + .17 + .04 * u - .02 * v, z + t * (.11 + .14 * v)) for u in (0, 1)] for v in (0, .5, 1)]), gd, out=(0, 1, 0), dens=.8)
    s.add(loft([(x + sg * .02, y + .03, z), (x + sg * .16, y + .04, z), (x + sg * .24, y + .055, z)], [(0, .09), (.7, .065), (1, .05)], nu=12, nv=6, up=(0, 0, 1)), sc, wrap=True, dens=.8)
fish(-1.72, 1.09, Z0, 1); fish(1.72, 1.09, Z0, -1); s.meta['spout'] = [[-1.48, 1.15, Z0 + .02, 1], [1.48, 1.15, Z0 + .02, -1]]
def urn(x, y, z, k=1.0, part='set', plant=True, seed=1):
    pr = lambda *a: [(r * k, h * k) for r, h in a]; s.add(lathe(pr((.02, 0), (.13, .005), (.14, .03), (.07, .07), (.055, .11), (.10, .17), (.19, .27), (.215, .38), (.17, .48), (.15, .52), (.20, .56), (.205, .59), (.165, .585), (.14, .52)), 24, 26, c=(x, y, z)), lambda c: (lambda q: (band(q, c, c.h * .50, .018, gd(c)), band(q, c, c.h * .82, .012, gd(c)), q)[2])(aged(marble(c, WHITE, 45, rough=.3), c, .5, 46)), part, wrap=True, dens=1.0)
    for sg in (-1, 1): s.add(loft([(x + sg * .19 * k, y + .30 * k, z), (x + sg * .30 * k, y + .36 * k, z), (x + sg * .29 * k, y + .50 * k, z), (x + sg * .18 * k, y + .53 * k, z)], .016 * k, nu=7, nv=10), gd, part, wrap=True, dens=.8)
    if plant: strands(s, x, y + .66 * k, z + .02, 10, .52 * k, .13 * k, part, seed=50 + seed, col='#4f6d3a', tip='#a9b566', w=.034, wind=False, dens=.5); reeds(s, x, y + .52 * k, z, 9, .36 * k, .10 * k, part, 60 + seed, '#4f6d3a', '#c9b15c', .020, lean=.5, wind=False)
for i, x in enumerate((-4.55, 4.55)): urn(x, 1.09, Z0, .82, seed=i)
# ---------- the ends: green panels in white frames; the urn goes, the panel cracks, the river comes through
for sg in (-1, 1):
    X = sg * 6.55; q = 'X' if sg < 0 else 'x'; lo, hi = (X - .8, X) if sg < 0 else (X, X + .8); slab(s, (lo, -.5, -3.2), (hi, 3.1, 2.8), mb, q + 'Z', dens=.85); slab(s, (min(X, X - sg * .12), 0, -3.2), (max(X, X - sg * .12), .26, 2.8), mg, q + 'YZ', dens=.8); slab(s, (min(X, X - sg * .16), 2.72, -3.2), (max(X, X - sg * .16), 2.94, 2.8), mb, q + 'YyZ', dens=.8); slab(s, (min(X, X - sg * .10), 2.64, -3.2), (max(X, X - sg * .10), 2.72, 2.8), gd, q + 'yZ', dens=.7); pt = 'pan' + ('L' if sg < 0 else 'R')
    for z0 in (-1.30, .55):
        P = face((X - sg * .035, 2.40, z0 + .70) if sg < 0 else (X - sg * .035, 2.40, z0 - .70), (0, 0, -1.40 if sg < 0 else 1.40), (0, -1.95, 0), 3, 3)
        def pn(c):
            k = marble(c, GREEN, 70 + int(sg), '#b7cdb8', .14); e = np.minimum(np.minimum(c.x, c.w - c.x), np.minimum(c.y, c.h - c.y)); k.over(gd(c), ss(.052, .046, e) * ss(.022, .028, e), .004); u, v = c.x - c.w / 2, c.y - c.h * .60; r = np.hypot(u, v); a = np.arctan2(-v, u); shell = (r < .46) & (a > .05) & (a < PI - .05); rb = np.abs(((a / PI * 9) % 1) - .5); k.over(gd(c), shell * 1.0, .006); k.h += shell * ((.5 - rb) * .034 * (r / .46)); k.tint((.55 + .9 * (.5 - rb)).astype(np.float32), shell * 1.0); k.over(gd(c), ss(.07, .06, np.hypot(u, v + .0)) * 1.0, .02); return k
        s.add(P, pn, pt if z0 < 0 else 'set', out=(-sg, 0, 0), dens=1.05)
    s.partinfo[pt] = dict(pivot=[X, 0, -1.3]); s.add(face((X - sg * .02, 2.3, z0) if False else ((X - sg * .012, 2.36, -.64) if sg < 0 else (X - sg * .012, 2.36, -1.96)), (0, 0, -1.32 if sg < 0 else 1.32), (0, -1.87, 0), 2, 2), lambda c: stone(c, '#3a4a4a', seed=75, scale=2, chip=2), out=(-sg, 0, 0), dens=.7)
    ut = 'urn' + ('L' if sg < 0 else 'R'); slab(s, (sg * 6.10 - .24, 0, -2.42), (sg * 6.10 + .24, .42, -1.94), mb, 'xXZY', dens=.8); urn(sg * 6.10, .42, -2.18, 1.35, ut, seed=5 + sg); s.partinfo[ut] = dict(pivot=[sg * 6.10, .42, -2.18])

# ================= far: the palace on its rock =================
F = s.far; q = np.random.default_rng(31); CREAM, SLATE = '#d8c8a4', '#3f5f78'
def pwall(rows=2, per=2.4, seed=1, lit=.35, col=CREAM, arch=True):
    def f(c):
        k = stone(c, col, seed=seed, scale=.35, rough=.8, chip=.3); cr = ashlar(c, col, .55, 1.1, seed, joint=.03, vary=.10, streak=.35); k = cr; n = max(1, int(round(c.w / per))); a = c.u * n; i = np.floor(a); x = (a - i - .5) * c.w / n; rh = c.h / rows; j = np.floor(c.y / rh); y = c.y - (j + .5) * rh; W_, H_ = c.w / n * .22, rh * .30
        d = np.maximum(np.abs(x) - W_, np.where(y < -H_ + W_, np.hypot(x, y + H_ - W_) - W_, np.abs(y) - H_)) if arch else np.maximum(np.abs(x) - W_, np.abs(y) - H_); on = rnd(i * 7 + j * 31, seed) < lit; fr = ss(.24, .20, d); k.over(stone(c, '#ece0c2', seed=seed + 1, scale=.4), fr, .06); gl = plain(c, '#2c4450', .08); gl.tint((.7 + .6 * rnd(i + j * 13, 4)).astype(np.float32), 1); lt = plain(c, '#ffcf86', .4, glow=.8); w = ss(.03, -.03, d); k.over(gl, w, -.10); k.over(lt, w * on); k.over(gd(c), w * ((np.abs(x) < .05) | (np.abs((y / (H_ * .8)) % 1 - .5) < .05)) * .9, .02)
        pl = ss(.22, .18, np.minimum(c.x % (c.w / n), c.w / n - c.x % (c.w / n))); k.over(stone(c, '#e6d9b8', seed=seed + 2, scale=.4), pl, .05); cn = ss(.30, .26, np.minimum(c.y % rh, rh - c.y % rh)); k.over(stone(c, '#efe4c6', seed=seed + 3, scale=.4), cn, .09); k.over(gd(c), cn * ss(.08, .05, np.abs(np.minimum(c.y % rh, rh - c.y % rh) - .20)), .01); return k
    return f
slate = lambda c: tiles(c, SLATE, .5, .55, 90, .42, .12, .28); pd = lambda *a, **k: F.add(*a, 'x', wrap=True, **k)
def block(x, y, z, w, h, d, seed, rows=2, per=2.4, lit=.35): F.add(box(Place((x, y + h / 2, z), np.eye(3)), (w, h, d), 14, 32, 2), pwall(rows, per, seed, lit), 'x', wrap=True, dens=.62); F.add(box(Place((x, y + h + .15, z), np.eye(3)), (w + .8, .45, d + .8), 14, 24, 2), gd, 'x', wrap=True, dens=.4)
def ttower(x, z, r, y0, y1, seed, rk=2.7, flag=True):
    pd(loft([(x, y0, z), (x, (y0 + y1) / 2, z), (x, y1 - .8, z), (x, y1, z)], [(0, r * 1.06), (.8, r), (.93, r * 1.04), (1, r * 1.16)], nu=28, nv=12), pwall(max(1, int((y1 - y0) / 3.4)), 2.0, seed, .4), dens=.62); pd(lathe([(r * 1.10, y1 - .1), (r * 1.30, y1), (r * 1.30, y1 + .22), (r * 1.2, y1 + .3)], 28, 4, c=(x, 0, z)), gd, dens=.4); H = r * rk; pd(loft([(x, y1 + .2, z), (x, y1 + H * .30, z), (x, y1 + H * .75, z), (x, y1 + H * 1.05, z)], [(0, r * 1.34), (.30, r * .80), (.72, r * .28), (1, .04)], nu=26, nv=14), slate, dens=.55); pd(loft([(x, y1 + H, z), (x, y1 + H + 1.5, z)], [(0, .10), (1, .03)], nu=6, nv=2), gd, dens=.4)
    if flag: U, V = grid(6, 3); F.add(np.stack([x + 1.5 * U, y1 + H + 1.4 - .75 * V + .12 * np.sin(U * 6), z + .25 * np.sin(U * 5)], -1), lambda c: cloth(c, rgb('#1f4d74'), .05, seed=91), 'x', out=(0, 0, 1), dens=.4)
Z = -78.0; B0 = 3.6
block(0, B0, Z, 13, 5.2, 8, 100, 2, 2.1); pd(lathe([(4.6, B0 + 5.2), (4.6, B0 + 8.6), (4.9, B0 + 8.7), (4.9, B0 + 9.1)], 44, 8, c=(0, 0, Z)), pwall(1, 1.8, 101, .5), dens=.7)
def dome_(c): k = slate(c); f = np.abs((c.u * 20) % 1 - .5); k.over(gd(c), ss(.40, .44, f), .06); k.over(gd(c), ss(.03, .0, c.v - .0) * 0); return k
pd(ball((0, B0 + 9.0, Z), (4.75, 5.0, 4.75), 48, 22, top=0.0, bot=.5), dome_, dens=.7); pd(lathe([(.95, B0 + 13.6), (.95, B0 + 15.0), (1.15, B0 + 15.1), (.5, B0 + 16.0), (.08, B0 + 17.0)], 20, 10, c=(0, 0, Z)), gd, dens=.6); U, V = grid(8, 3); F.add(np.stack([2.3 * U, B0 + 18.6 - 1.0 * V + .15 * np.sin(U * 6), Z + .3 * np.sin(U * 5)], -1), lambda c: cloth(c, rgb('#1f4d74'), .05, seed=92), 'x', out=(0, 0, 1), dens=.4); pd(loft([(0, B0 + 16.8, Z), (0, B0 + 18.8, Z)], .07, nu=6, nv=2), gd, dens=.4)
# portico
for i in range(6): pd(loft([(-4.0 + i * 1.6, B0, Z + 5.4), (-4.0 + i * 1.6, B0 + 4.6, Z + 5.4)], .34, nu=14, nv=4), lambda c: stone(c, '#f0e6cc', seed=93, scale=.5), dens=.5); pd(ball((-4.0 + i * 1.6, B0 + 4.6, Z + 5.4), (.5, .25, .5), 10, 6), gd, dens=.4)
block(0, B0 + 4.7, Z + 5.0, 9.6, .7, 2.0, 94, 1, 20, 0); F.add(np.array([[(-5.1, B0 + 5.5, Z + 6.1), (5.1, B0 + 5.5, Z + 6.1)], [(-.05, B0 + 7.7, Z + 6.1), (.05, B0 + 7.7, Z + 6.1)]], float), lambda c: (lambda k: (k.over(gd(c), ss(.35, .28, np.hypot(c.P[..., 0], c.P[..., 1] - B0 - 6.2)) + ss(.14, .10, np.minimum((1 - c.v) * 0 + c.v * c.h, 9)) * 1.0, .05), k)[1])(stone(c, '#efe4c8', seed=95, scale=.4)), 'x', out=(0, 0, 1), dens=.5)
for sg in (-1, 1): F.add(np.array([[(sg * 5.4, B0 + 5.4, Z + 6.4), (sg * 5.4, B0 + 5.4, Z)], [(0, B0 + 7.95, Z + 6.4), (0, B0 + 7.95, Z)]], float), slate, 'x', out=(sg, 1, 0), dens=.4)
for sg in (-1, 1):
    block(sg * 10.6, B0, Z - .5, 9, 4.2, 7, 110 + sg, 2, 2.0); hiproof(F, sg * 10.6, B0 + 4.4, B0 + 7.4, Z - .5, 4.9, 2.0, slate, 'x', 0, .4); block(sg * 18.6, B0 - .4, Z - 2, 8, 5.4, 7, 120 + sg, 2, 2.0); hiproof(F, sg * 18.6, B0 + 5.2, B0 + 8.0, Z - 2, 4.4, 1.6, slate, 'x', 0, .4)
ttower(-14.6, Z + 1.5, 2.3, B0 - 1, B0 + 9.0, 130, 3.0); ttower(15.2, Z + 1.5, 2.2, B0 - 1, B0 + 11.4, 131, 3.2); ttower(-7.2, Z - 2, 1.6, B0, B0 + 9.6, 132, 3.3, False); ttower(7.4, Z - 2, 1.4, B0, B0 + 8.4, 133, 3.2, False); ttower(-23, Z, 1.7, B0 - 2, B0 + 5.8, 134, 3.0); ttower(23.2, Z, 1.6, B0 - 2, B0 + 7.2, 135, 3.4)
def weir(c):
    k = ashlar(c, '#c9bb98', .7, 1.4, 136, joint=.04, streak=.7, moss_=.35); x, y = c.P[..., 0], B0 - c.P[..., 1]; k.over(stone(c, '#e9dcbc', seed=137, scale=.4), ss(.06, 0, np.abs(y - .35) - .30), .10); k.over(gd(c), ss(.05, .02, np.abs(y - .78)), .02); a = (x + 1.9) % 3.8 - 1.9; r = np.where(y > 3.0, np.abs(a), np.hypot(a, y - 3.0)); on = (np.abs(x) < 24) * (y > 1.6); k.over(stone(c, '#e3d5b2', seed=139, scale=.4), ss(1.42, 1.36, r) * on, .08); k.over(plain(c, '#1a2421', .9), ss(1.16, 1.10, r) * on, -.3); k.paint(rgb('#46503a'), ss(3.2, 6.5, y + fbm(c.P, .5, 4, 140)) * .6); return k
F.add(box(Place((0, B0 - 3.2, Z + 3.5), np.eye(3)), (51, 6.4, 19), 8, 60, 3), weir, 'x', wrap=True, dens=.45)
for i in range(30): x = -22 + i * 1.5; (pd(lathe([(.10, 0), (.16, .3), (.08, .8), (.14, .95)], 8, 6, c=(x, B0, Z + 12.6)), lambda c: stone(c, '#efe4c8', seed=137), dens=.25) if abs(x) > 1 else None)
F.add(box(Place((0, B0 + 1.05, Z + 12.6), np.eye(3)), (46, .22, .5), 6, 24, 2), lambda c: stone(c, '#efe4c8', seed=138, scale=.5), 'x', wrap=True, dens=.3)
# the rock: broken columns and ledges, a rim that runs on to both sides, bushes where anything can hold
def carve(p, seed):
    f1, f2, a = voronoi(p, (.30, .13, .30), seed); g1, g2, b = voronoi(p, (.95, .50, .95), seed + 7); w = fbm(p, .18, 3, seed + 2); l = np.floor(p[..., 1] / 2.9 + w * 1.6); big = fbm(np.stack([p[..., 0] * .055, p[..., 1] * .020, p[..., 2] * .055], -1), 1, 5, seed + 4, ridged=True)
    return a * 1.7 + ss(.20, 0, f2 - f1) * .8 + b * .60 + ss(.16, 0, g2 - g1) * .30 + rnd(l, seed) * .95 + np.clip(.62 - big, 0, 1) * 4.0 + fbm(p, .9, 4, seed + 5) * .25
def rockp(seed, wet=()):
    def f(c):
        P = c.P.astype(np.float32); k = stone(c, '#a1988a', seed=seed, scale=.45, rough=.9); f1, f2, a = voronoi(P, (.30, .13, .30), seed); g1, g2, b = voronoi(P, (.95, .50, .95), seed + 7); k.tint((.80 + .30 * a + .20 * (b - .5)).astype(np.float32), 1); k.tint(.42, ss(.12, .01, f2 - f1) * .8); k.tint(.60, ss(.10, .01, g2 - g1) * .6); y = P[..., 1] + 1.6 * fbm(P, .18, 3, seed + 2)
        k.tint((.92 + .14 * np.sin(y * 3.1) + .08 * np.sin(y * 7.7 + 1)).astype(np.float32), 1); run = fbm(np.stack([P[..., 0] * .8, P[..., 1] * .07, P[..., 2] * .8], -1), 1, 5, seed + 9); k.paint(rgb('#3c3b35'), ss(.10, .55, run) * .60); k.paint(rgb('#c9b48c'), ss(.15, .55, fbm(P, .22, 4, seed + 11)) * .45); k.h += b * .25 - ss(.10, 0, g2 - g1) * .2
        for wx, wz, wr in wet: k.paint(rgb('#26302a'), ss(wr + 1.6, wr, np.abs(P[..., 0] - wx)) * (np.abs(P[..., 2] - wz) < 9) * .5)
        gr = ss(.50, .74, c.N[..., 1] + .30 * fbm(P, .55, 4, seed + 13)); k.over(M(c, shade(rgb('#6d8038'), .55 + .95 * (.5 + fbm(P, 1.6, 5, seed + 14))), .10, .95), gr); k.paint(rgb('#a58d45'), gr * ss(.1, .5, fbm(P, .4, 4, seed + 15)) * .55); return k
    return f
class Cliff:
    """path: (x, z) along the rim, the open side to the left of the way it goes."""
    def __init__(c, path, top, base, seed, back=26, nu=360, nf=92, nb=18, rise=.10, wet=(), closed=False, dens=.2, bush=60, bz=.42, wild=0, tall=0, keep=0, into=None):
        t = np.linspace(0, 1, nu + 1); q = spline(np.array([(x, 0, z) for x, z in path], float), t); T = np.gradient(q, axis=0)
        if closed: T[0] = T[-1] = (q[1] - q[-2])
        T = unit(T); N = np.stack([-T[:, 2], 0 * T[:, 0], T[:, 0]], -1)
        if wild: k = ss(keep, keep + 10, np.abs(q[:, 0])); q = q - N * ((fbm(q.astype(np.float32), .045, 4, seed + 40) * .5 + .5) * wild * k)[:, None]; T = unit(gaussian_filter(np.gradient(q, axis=0), (3, 0))); N = np.stack([-T[:, 2], 0 * T[:, 0], T[:, 0]], -1)
        tp = top + tall * fbm(q.astype(np.float32), .06, 3, seed + 41) * (ss(keep - 2, keep + 8, np.abs(q[:, 0])) if tall else 0); wk = np.zeros(nu + 1)
        for wx, wz, wr in wet: wk = np.maximum(wk, ss(wr + .9, wr * .8, np.abs(q[:, 0] - wx)) * (np.abs(q[:, 2] - wz) < 9))
        tp = tp - .8 * wk; c.tp = tp; c.wk = wk; c.into = into; c.q, c.N, c.top, c.back, c.rise, c.seed, c.closed, c.cen = q, N, top, back, rise, seed, closed, q.mean(0)
        V = np.linspace(0, 1, nf + 1); H = tp[:, None] - base; y = tp[:, None] - H * V[None] ** 1.12; dn = tp[:, None] - y; f = q[:, None] * 1.0 + N[:, None] * (dn * .13 * (1 - wk[:, None]) - .2)[..., None]; f[..., 1] = y; d = carve(f.astype(np.float32), seed) - 2.2; d = np.minimum(d, .55 * dn + .9) + 1.1 * (1 - ss(0, 1.3, dn)) + 1.0 * (1 - ss(0, .35, dn)); d = d * (1 - wk[:, None]) + wk[:, None] * (1.5 + .22 * (d - 1)); d = np.where(dn < .01, d[:, 2:3] + .7, d); c.edge = np.median(d[:, :6], 1); y2 = f[..., 1] + (fbm(f.astype(np.float32), .35, 4, seed + 20) * .5) * ss(0, 1, dn)
        F_ = f - N[:, None] * d[..., None]; F_[..., 1] = y2; b = np.linspace(1, 0, nb + 1)[:-1] ** 1.6; pl = np.stack([c.at(i / nu, k * back) for k in b for i in range(nu + 1)]).reshape(nb, nu + 1, 3); P = np.concatenate([pl, np.swapaxes(F_, 0, 1)], 0)
        if closed: P[:, -1] = P[:, 0]
        F.add(P, rockp(seed, wet), 'x', wrap=closed, dens=dens, **({} if closed else dict(out=(0, .3, 1)))); G = np.random.default_rng(seed); n = 0
        for _ in range(bush * 6):
            if n >= bush: break
            i, j = G.integers(4, nu - 4), G.integers(4, nf - 8); a = F_[i, j]; m = np.cross(F_[i + 1, j] - F_[i - 1, j], F_[i, j + 1] - F_[i, j - 1]); m = abs(m[1]) / (np.linalg.norm(m) + 1e-6)
            if m < .55: continue
            r = G.uniform(.5, 1.25) * bz / .42; s.leaf(a + v3(0, r * .25, 0) + N[i] * .1, (r, r * .62, r), int(170 * r + 60), bz * .30, [['#5f7434', '#7a8e3e', '#47592a'], ['#8a7a36', '#b0913f', '#6d6a30']][n % 4 == 0], seed * 50 + n, gap=.30); n += 1
    def at(c, u, d):
        i = u * (len(c.q) - 1); a = int(min(i, len(c.q) - 2)); w = i - a; q = c.q[a] * (1 - w) + c.q[a + 1] * w; N = c.N[a]; e = c.edge[a]; p = (q - N * e) + (c.cen - q + N * e) * min(1, d / c.back) if c.closed else q - N * (min(d, 1.5) + e) + (unit(-N * math.exp(-d / 3) + np.asarray(c.into, float) * (1 - math.exp(-d / 3))) if c.into else -N) * max(0, d - 1.5); p = p.copy(); p[1] = c.tp[a] * (1 - w) + c.tp[a + 1] * w + c.rise * d + float(fbm(np.array([[p[0], 0, p[2]]], np.float32), .12, 4, c.seed + 30)[0]) * min(1, d / 4) * 1.6 - .25 * math.exp(-d * 2); return p
TH = np.linspace(0, TAU, 49)
def ring(cx, cz, rx, rz, n=3.4): return [(cx + rx * np.sign(math.cos(a)) * abs(math.cos(a)) ** (2 / n), cz - rz * np.sign(math.sin(a)) * abs(math.sin(a)) ** (2 / n)) for a in TH]
MESA = Cliff(ring(0, Z + 1.6, 27, 11.0), B0 - 4.2, -16, 300, back=10, nu=420, nf=90, nb=8, rise=0, closed=True, dens=.17, bush=70, bz=.55)
LEFT = Cliff([(-120, 2), (-84, -14), (-58, -21), (-39, -27.5), (-30, -29.4), (-24, -28.6), (-20, -27.0), (-17, -26.4), (-14.9, -28.6), (-14.2, -36), (-17.5, -46), (-27, -58), (-44, -66)], 6.4, -13, 310, nu=560, nf=96, wet=((-18.6, -26.6, 2.0), (-25.4, -29, 1.0)), dens=.26, bush=110, wild=9, tall=2.6, keep=27, into=(-.75, 0, -.66))
RIGHT = Cliff([(44, -68), (27, -60), (18.2, -47), (15.0, -37), (15.4, -29.6), (17.6, -26.8), (20.6, -27.4), (25, -29.2), (31, -30.0), (40, -28), (59, -21), (86, -14), (122, 2)], 7.0, -13, 320, nu=560, nf=96, wet=((19.4, -27, 2.3), (26.6, -29.6, 1.1)), dens=.26, bush=110, wild=9, tall=2.6, keep=28, into=(.75, 0, -.66))
FARL = Cliff([(-190, -40), (-130, -74), (-84, -96), (-52, -104), (-34, -118), (-22, -150)], 7.5, -16, 330, back=60, nu=300, nf=60, rise=.16, dens=.07, bush=30, bz=1.0, into=(-.5, 0, -.87)); FARR = Cliff([(24, -150), (36, -118), (54, -106), (88, -98), (132, -76), (192, -40)], 8.5, -16, 340, back=60, nu=300, nf=60, rise=.15, dens=.07, bush=30, bz=1.0, into=(.5, 0, -.87))
# the stream bed between, and a stone or two in it
for i, (x, y, z, r) in enumerate(((-8.6, -8.4, -41.5, (4.4, 5.6, 2.6)), (10.4, -9.2, -44, (3.6, 6.0, 2.4)), (3.2, -9, -52, (3.0, 4.6, 2.2)))): F.add(ball((x, y, z), r, 80, 50, (lambda i: lambda P, D: P - D * v3(1, .4, 1) * (carve(P.astype(np.float32) * 1.6 + i * 9, 350 + i)[..., None] * .42))(i)), rockp(350 + i), 'x', wrap=True, dens=.25)
def treef(x, y, z, h, kind, seed):
    if kind:
        F.add(loft([(x, y, z), (x, y + h, z)], [(0, h * .035), (1, .01)], nu=6, nv=4), lambda c: plain(c, '#4a3b2c', .9), 'x', wrap=True, dens=.12)
        for j in range(7): t = .16 + j * .125; s.leaf((x, y + h * t, z), (h * .24 * (1.12 - t), h * .07, h * .24 * (1.12 - t)), int(420 if z > -40 else 260), h * .032, ['#3f6140', '#547a48', '#33553c'], seed * 11 + j, 'needle', gap=.2, up=.7)
    if False: [F.add(loft([(x, y + h * t, z), (x, y + h * (t + .40), z)], [(0, h * .19 * (1.15 - t)), (1, .02)], nu=10, nv=5), lambda c: M(c, shade(rgb('#3f5a3c'), .55 + 1.0 * (.5 + fbm(c.P, 2, 4, seed))), fbm(c.P, 5, 3, seed) * .06, .95), 'x', wrap=True, dens=.22) for t in (0, .20, .40, .60)]
    else: F.add(loft([(x, y, z), (x, y + h * .6, z)], [(0, h * .04), (1, h * .02)], nu=6, nv=4), lambda c: plain(c, '#4a3b2c', .9), 'x', wrap=True, dens=.12); s.leaf((x, y + h * .60, z), (h * .42, h * .40, h * .36), int(2600 if z > -40 else 1300), h * .034, [['#b99538', '#d0ab46', '#94792c'], ['#74873c', '#8ea548', '#5a7034'], ['#c07f3c', '#d29a4a', '#a3622f']][seed % 3], seed * 11, gap=.36); F.add(ball((x, y + h * .58, z), (h * .22, h * .22, h * .2), 14, 9, lambda P, D: P + D * (fbm(P.astype(np.float32), 1.6, 4, seed) * h * .14)[..., None]), lambda c: M(c, shade(rgb(['#a88a35', '#6f7d38', '#b5773a'][seed % 3]), .5 + 1.1 * (.5 + fbm(c.P, 2.4, 4, seed))), fbm(c.P, 5, 3, seed) * .10, .9), 'x', wrap=True, dens=.22)
for C_, us, n, hh, sd in ((LEFT, (.44, .90), 46, (2.2, 4.4), 0), (RIGHT, (.10, .56), 46, (2.2, 4.4), 100), (LEFT, (.12, .44), 26, (3.0, 5.4), 200), (RIGHT, (.56, .88), 26, (3.4, 5.6), 300), (FARL, (.30, .98), 34, (5, 9), 400), (FARR, (.02, .70), 34, (5, 9), 500)):
    for i in range(n):
        u = us[0] + (us[1] - us[0]) * ((i + q.uniform(.1, .9)) / n); d = q.uniform(.9, 3.2) if i % 2 else q.uniform(3.5, 11); d *= 3 if hh[0] == 5 else 1; p = C_.at(u, d)
        if C_.wk[int(u * (len(C_.q) - 1))] > .1: continue
        treef(p[0], p[1] - .3, p[2], q.uniform(*hh), i % 5 > 1, sd + i)
for i in range(18): side = -1 if i % 2 else 1; x = side * q.uniform(11, 25); treef(x, B0 - .4, q.uniform(Z + 9.6, Z + 12), q.uniform(2.2, 4.0), i % 5 > 2, 600 + i)
def hill(sd): return lambda P, D: P * (.55 + .75 * (.5 + fbm(np.stack([D[..., 0] * 2.4 + sd, D[..., 2] * 2.4, D[..., 1] * .2], -1).astype(np.float32), 1, 7, 15 + sd, ridged=True)))[..., None]
def snow(c): k = stone(c, '#41505a', seed=151, scale=.05); f = fbm(c.P, .05, 6, 152, ridged=True); k.tint((.6 + .7 * f).astype(np.float32), 1); k.paint(rgb('#eef0ec'), ss(.10, .32, (c.P[..., 1] - 50) / 45 + .55 * fbm(c.P, .06, 5, 150) + (c.N[..., 1] - .42) * 1.1)); k.paint(rgb('#4c5f47'), ss(16, 4, c.P[..., 1] + 9 * fbm(c.P, .06, 4, 153)) * .8); return k
for i, (x, y, z, r) in enumerate(((-150, -30, -300, (150, 100, 70)), (-30, -34, -380, (170, 112, 70)), (120, -30, -320, (150, 106, 70)), (-330, -30, -240, (140, 90, 90)), (330, -30, -250, (150, 96, 90)))): F.add(ball((x, y, z), r, 190, 90, hill(i), top=0, bot=.62), snow, 'x', wrap=True, dens=.018)
SUN = unit(v3(.62, .30, -.72)).astype(np.float32)
def sky(d):
    y = np.clip(d[..., 1:2], 0, 1); m = np.arccos(np.clip(d @ SUN, 0, 1))[..., None]; low = np.array([.92, .80, .58], np.float32); mid = np.array([.42, .60, .66], np.float32); top = np.array([.085, .24, .40], np.float32); a, b = ss(0, .20, y), ss(.10, .62, y); out = (low * (1 - a) + mid * a) * (1 - b) + top * b; out += np.exp(-m * 3.2) * np.array([.55, .38, .18], np.float32); c = clouds(d, 2.0, 11, warp=1.3); c2 = clouds(d + np.array([.03, .02, 0], np.float32), 2.0, 11, warp=1.3); cov = ss(.50, .66, c)[..., None] * ss(.03, .14, y); li = np.clip(.5 + (c - c2)[..., None] * 7, 0, 1); cl = np.array([.50, .55, .60], np.float32) * (1 - li) + np.array([1.30, 1.12, .86], np.float32) * li; return (out * (1 - cov * .92) + cl * cov * .92).astype(np.float32)
s.sky = sky; s.fog = (lambda d: (np.array([.62, .70, .68], np.float32) + np.exp(-np.arccos(np.clip(d @ SUN, 0, 1)) * 2.4)[..., None] * np.array([.35, .20, .02], np.float32)), 24, .0034)
for nm, C_, xs in (('L', LEFT, (-18.6, -25.4)), ('R', RIGHT, (19.4, 26.6))): print(nm, [(x, [round(float(v), 2) for v in (lambda i: (C_.q[i, 0], C_.tp[i], C_.q[i, 2] - C_.N[i, 2] * 1.5))(int(np.argmin(np.hypot(C_.q[:, 0] - x, (C_.q[:, 2] + 27) * .3))))]) for x in xs])
if __name__ == "__main__": s.build(farsize=4096)
