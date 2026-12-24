"""The Hush: a drowned hall of hanging veils. Hundreds of candles on a stone raft, black water, a pale face in its niche."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.stage import *
from scipy.ndimage import gaussian_filter1d
s = Stage('hush'); BONE, STONE, BRICK, IRON = '#aaa192', '#5c564d', '#4d4136', '#34322f'
s.world = (.011, .015, .020); s.meta['emit'] = 6.0; WARM = (1.0, .63, .32)

# ---------- the raft: old pale flags with a spiral laid in small stones
def floor(c):
    k = flags(c, STONE, .98, 5, vary=.20, wear=.9); x, z = c.P[..., 0], c.P[..., 2] + .1; r = np.hypot(x, z); a = np.arctan2(z, x); ins = ss(1.95, 1.93, r + .03 * fbm(c.P, 5, 3, 3))
    f1, f2, cid = voronoi(c.P, 17, 11); sp = (a / TAU + np.log(np.maximum(r, .03)) * 1.15) % 1; arm = ss(.30, .27, np.abs(sp - .5) * 1.0) * (r < 1.62) * (r > .10); ringb = ((r > 1.70) & (r < 1.88)); pale = np.clip(arm + ringb * ((np.floor(a / TAU * 40) % 2) > 0), 0, 1)
    t = stone(c, '#2b2926', seed=12, scale=3); t.over(stone(c, '#a4957a', seed=13, scale=3), pale); t.tint((.72 + .55 * rnd(np.floor(cid * 9999), 4)).astype(np.float32), 1); e = ss(.02, .16, f2 - f1); t.h += e * .006; t.over(M(c, rgb('#171513'), -.004, .95), 1 - e); lost = ss(.15, .45, fbm(c.P, 1.1, 4, 21)); k.over(t, ins * (1 - lost * .8), .002)
    # wax walked into the stone, dust along the joints
    w = ss(.30, .42, fbm(c.P, 2.6, 4, 31)) * ss(-1.2, -2.4, c.P[..., 2]); k.over(wax(c, '#a8946a', 32), w * .8, .003); dr = ss(.80, .86, 1 - voronoi(c.P, 3.4, 33)[0]) * (rnd(np.floor(voronoi(c.P, 3.4, 33)[2] * 9999), 3) > .8); k.over(wax(c, '#b7a47a', 34), dr * .9, .003); k.glow *= 0
    ck = ss(.986, .998, 1 - np.abs(fbm(c.P + 3, .5, 5, 18))); k.h -= ck * .010; k.tint(.35, ck); return grime(k, c, .35, seed=35, scale=2)
for i, (x0, x1) in enumerate(((-10.5, -5.2), (-5.2, 0), (0, 5.2), (5.2, 10.5))): s.add(face((x0, 0, -3.05), (x1 - x0, 0, 0), (0, 0, 7.9), 6, 8), floor, out=UP, dens=(1.0 if i in (1, 2) else .55), name='floor')
kerb = lambda c: grime(ashlar(c, '#6b6458', .30, .74, 41, joint=.010, vary=.25, streak=.5), c, .4, up=c.v, seed=42)
slab(s, (-10.5, -.9, -3.40), (10.5, .16, -3.02), kerb, 'ZYz', dens=.9)
# ---------- candles in crowds along the edge, all burnt to different lengths
G = np.random.default_rng(5); cl = [(-5.35, 7), (-4.35, 4), (-2.55, 6), (-1.25, 3), (1.05, 4), (2.35, 7), (4.55, 5), (5.55, 6)]
for q, (cx, n) in enumerate(cl):
    pts = []
    for _ in range(60):
        p = (cx + G.normal() * .20, -3.21 + G.uniform(-.11, .11))
        if all(np.hypot(p[0] - o[0], p[1] - o[1]) > .072 for o in pts): pts.append(p)
        if len(pts) == n: break
    for j, (x, z) in enumerate(pts): candle(s, x, .16, z, G.uniform(.07, .34), G.uniform(.020, .034), seed=q * 20 + j, lit=G.random() > .15, group=q)
    s.lamp((cx, .52, -3.12), WARM, 5.0 * n / 5, .07)
# ---------- two round pillars standing in the water, sconces on them
def pillar(x, z, r=.34, top=7.0, seed=1, part='set', m=None, dens=.7):
    m = m or s; p = lambda c: grime(ashlar(c, '#67604f', .52, .60, 50 + seed, joint=.010, vary=.16, streak=.7, moss_=.05), c, .5, up=c.v, seed=51)
    m.add(loft([(x, -1.2, z), (x, .2, z), (x, top * .5, z), (x, top, z)], r, nu=22, nv=12), p, part, wrap=True, dens=dens)
    for y, h, k in ((.10, .14, 1.28), (.30, .07, 1.16), (2.62, .07, 1.12)): m.add(lathe([(r, y - h), (r * k, y - h * .7), (r * k, y + h * .5), (r, y + h)], 22, 4, c=(x, 0, z)), (lambda c: stone(c, '#7a715e', seed=53, scale=1.5)) if y < 2 else (lambda c: iron(c, IRON, .4, .6, 54)), part, wrap=True, dens=dens)
for sg in (-1, 1):
    x = sg * 3.62; pillar(x, -4.25, seed=2 + sg)
    for t in (-1, 0, 1):
        a = -PI / 2 + t * .72; p = v3(x + np.cos(a) * .34, 1.80, -4.25 - np.sin(a) * .34); q = v3(x + np.cos(a) * .56, 1.84, -4.25 - np.sin(a) * .56); s.add(loft([p, (p + q) / 2 + v3(0, -.10, 0), q], [(0, .014), (1, .011)], nu=6, nv=8), lambda c: iron(c, IRON, .5, .5, 55), wrap=True, dens=.7); s.add(lathe([(.012, -.012), (.055, .0), (.062, .014), (.05, .012), (0, .008)], 10, 5, c=tuple(q)), lambda c: iron(c, IRON, .5, .5, 56), wrap=True, dens=.7); candle(s, q[0], q[1] + .012, q[2], .14 + .05 * (t == 0), .022, seed=300 + t + 5 * sg, pool=False, group=20 + sg)
    s.lamp((x, 2.18, -3.55), WARM, 9, .10)
# ---------- candle wheels hung on chains
def wheel(x, y, z, R=.62, n=8, seed=1):
    irn = lambda c: iron(c, IRON, .5, .6, 60 + seed); s.add(loft_closed(np.array([(x + np.cos(a) * R, y, z + np.sin(a) * R) for a in np.linspace(0, TAU, 33)]), .022, .034, nu=8), irn, wrap=True, dens=.8); s.add(loft([(x - R, y, z), (x + R, y, z)], .014, nu=6, nv=4), irn, wrap=True, dens=.6); s.add(loft([(x, y, z - R), (x, y, z + R)], .014, nu=6, nv=4), irn, wrap=True, dens=.6)
    for k in range(4): a = k * PI / 2 + PI / 4; chainlinks(s, np.array([(x + np.cos(a) * R, y + .02, z + np.sin(a) * R), (x, y + 1.05, z)]), .022, .006, 'set', paint=irn, dens=.35, nu=4, seg=6)
    chainlinks(s, np.array([(x, y + 1.05, z), (x, y + 3.6, z)]), .026, .007, 'set', paint=irn, dens=.35, nu=4, seg=6)
    for k in range(n): a = k / n * TAU + .2; candle(s, x + np.cos(a) * R, y + .034, z + np.sin(a) * R, .10 + .07 * ((k * 7) % 3) / 2, .021, seed=400 + seed * 10 + k, pool=False, group=30 + seed)
    s.lamp((x, y + .30, z), WARM, 26, .16)
wheel(-1.95, 2.92, -4.55, .60, 8, 1); wheel(2.05, 3.18, -4.9, .66, 9, 2)
# ---------- the veils
def veil(x, z, w, top, bot, seed, part='cloth', dens=.75, m=None, amp=1.0, sig=False, wind=True, nu=16, nv=16):
    g = np.random.default_rng(seed); cut = np.repeat(g.uniform(0, 1, 7), 4); L = top - bot
    def fn(U, V):
        a = U - .5; r = np.interp(U * 24, np.arange(28), cut); r = gaussian_filter1d(r, 1.1) * .62 + .10 * np.abs(np.sin(U * 17 + seed)); return np.stack([x + a * w * (1 - .10 * np.sin(V * PI)) + .03 * np.sin(V * 5 + seed), top - V * (L - r * min(.9, L * .25)), z + amp * (.060 * np.sin(U * w * 15 + seed) + .030 * np.sin(U * w * 31 + seed * 2)) * (.55 + .45 * V) + .04 * np.sin(V * 6 + seed)], -1)
    def pt(c):
        f = np.stack([c.P[..., 0] * 11, c.P[..., 1] * .5, c.P[..., 2] * 3], -1); k = cloth(c, rgb(BONE), .009, 'canvas', wear=.6, seed=70 + seed, fold=.004, folddir=(11, .5)); q = fbm(f, 1, 5, 71 + seed); k.tint((.90 + .24 * (q + .5)).astype(np.float32), 1); e = np.minimum(c.px, c.pw - c.px); k.over(cloth(c, rgb('#5d4d3a'), .006, seed=72), ss(.050, .046, e) * ss(.030, .034, e) * .85, .001)
        k.paint(rgb('#3a3024'), ss(.45, 1.0, c.v + .25 * fbm(c.P, 2, 4, 73 + seed)) * .75); st = ss(.30, .5, fbm(np.stack([c.P[..., 0] * 3, c.P[..., 1] * .9, c.P[..., 2] * 0], -1), 1, 5, 74 + seed)); k.paint(rgb('#6d6250'), st * .4); hem = ss(.05, .0, (1 - c.v) * c.h); k.paint(rgb('#1d1712'), hem * .7)
        if sig:   # the Shroud's sign, ink gone brown
            u, v = c.px - c.pw / 2, c.y - c.h * .62; r = np.hypot(u, v); a = np.arctan2(v, u); sp = np.abs(((a / TAU + r * 4.6) % 1) - .5); k.paint(rgb('#241a12'), ss(.12, .07, np.abs(sp - .02)) * (r < .27) * ss(.27, .24, r) * .85); k.paint(rgb('#241a12'), ss(.012, .008, np.abs(r - .31)) * .8)
        return k
    P, pu, sd = panel(fn, nu, nv, .010); (m or s).add(P, pt, part, wrap=True, pu=pu, side=sd, dens=dens, **({} if m else dict(wind=(lambda U, V: np.clip(V, 0, 1) ** 1.6 * .42) if wind else None)))
for i, (x, z, w, b, sg) in enumerate(((-5.9, -3.95, 1.05, .55, 0), (-4.75, -4.7, .95, .2, 0), (-2.85, -5.1, .80, .5, 0), (-1.15, -5.5, .70, 1.4, 0), (1.12, -5.5, .72, 1.5, 0), (2.95, -5.2, .85, .4, 0), (4.70, -4.6, 1.0, .25, 1), (5.95, -3.9, .95, .8, 0))): veil(x, z, w, 6.4, b, i + 1, sig=sg)
# ---------- the niche in the middle, with the face that is said to breathe
vs = lambda c: grime(stone(c, '#7d735f', seed=80, scale=1.6), c, .4, seed=81); A = 13; R0, R1, yc, zc = .62, .92, 1.45, -5.65
for k in range(A): a0, a1 = PI * k / A + .012, PI * (k + 1) / A - .012; am = (a0 + a1) / 2; F = Place((np.cos(am) * (R0 + R1) / 2, yc + np.sin(am) * (R0 + R1) / 2, zc), axes(x=(np.cos(am), np.sin(am), 0), z=(0, 0, 1))); s.add(F(box(Place((0, 0, 0), np.eye(3)), (R1 - R0 + .05 * (k % 2), (R0 + R1) / 2 * (a1 - a0), .46), nu=12)), vs, wrap=True, dens=.8)
for sg in (-1, 1):
    for j in range(5): s.add(box(Place((sg * .77, -.02 + j * .30, zc), np.eye(3)), (.31 + .06 * (j % 2), .285, .48), nu=12), vs, wrap=True, dens=.7)
s.add(face((-.66, 2.15, zc - .12), (1.32, 0, 0), (0, -2.4, 0), 6, 8, lambda U, V: -.18 * np.sin(U * PI)), lambda c: ashlar(c, '#2f2a23', .22, .30, 82, streak=.6), out=(0, 0, 1), dens=.7); slab(s, (-.95, -.4, zc - .2), (.95, .30, zc + .38), vs, 'ZYxX', dens=.8); slab(s, (-1.25, -.9, zc - .2), (1.25, .04, zc + .72), vs, 'ZYxX', dens=.7)
def face_(P, D): x, y = D[..., 0], D[..., 1]; f = np.clip(D[..., 2], 0, 1); eye = np.exp(-(((np.abs(x) - .40) / .20) ** 2 + ((y - .16) / .16) ** 2)); nose = np.exp(-((x / .12) ** 2 + ((y + .06) / .30) ** 2)); mo = np.exp(-((x / .20) ** 2 + ((y + .46) / .07) ** 2)); P = P.copy(); P[..., 2] += f * (-.055 * eye + .045 * nose - .02 * mo); P[..., 0] *= 1 - .18 * np.clip(-y, 0, 1); return P
def mask(c):
    k = plain(c, '#cfc3a6', .42); d = c.P - np.array([0, 1.18, zc + .06], np.float32); x, y = d[..., 0] / .24, d[..., 1] / .40; eye = ss(1.05, .80, ((np.abs(x) - .40) / .22) ** 2 + ((y - .16) / .15) ** 2); k.over(M(c, rgb('#0a0807'), -.004, .3), eye * (c.N[..., 2] > 0)); k.over(M(c, rgb('#160f0b'), -.003, .5), ss(1.1, .8, (x / .20) ** 2 + ((y + .46) / .05) ** 2)); t = ss(.05, .03, np.abs(np.abs(x) - .40 - .03 * np.sin(y * 14))) * ss(.0, -.1, y) * ss(-.72, -.6, y); k.paint(rgb('#2a1c14'), t * .8); cr = ss(.985, .998, 1 - np.abs(fbm(c.P + 2, 2.6, 4, 83))); k.h -= cr * .004; k.tint(.35, cr); return grime(k, c, .4, seed=84, scale=9)
s.add(ball((0, 1.18, zc + .06), (.24, .40, .15), 26, 22, face_), mask, wrap=True, dens=1.6); veil(0, zc + .02, .95, 1.02, .30, 77, dens=.7, wind=False)
for j, (x, h) in enumerate(((-.86, .26), (-.72, .15), (-.58, .20), (.55, .16), (.70, .28), (.85, .12))): candle(s, x, .30, zc + .27 - .05 * (j % 2), h, .028, seed=500 + j, group=9)
s.lamp((-.70, .78, zc + .42), WARM, 7, .06); s.lamp((.70, .78, zc + .42), WARM, 7, .06)
# ---------- the ends: brick, chains, a tall branch of candles that can be knocked over
bw = lambda c: brick(c, BRICK, 90)
for sg in (-1, 1):
    X = sg * 6.55; q = 'X' if sg < 0 else 'x'; lo, hi = (X - .8, X) if sg < 0 else (X, X + .8); slab(s, (lo, -.9, -3.40), (hi, 5.2, 2.6), bw, q + 'Z', dens=.8); slab(s, (min(X, X - sg * .16), 0, -3.4), (max(X, X - sg * .16), .34, 2.6), kerb, q + 'YZ', dens=.7)
    for z0 in (-2.2, .55):
        for j, l in enumerate((2.3, 1.6)): chainlinks(s, np.array([(X - sg * .05, 4.6, z0 + j * .22), (X - sg * .06, 4.6 - l, z0 + j * .22)]), .030, .008, 'set', paint=lambda c: iron(c, IRON, .4, .8, 91), dens=.4, nu=5, seg=7)
        s.add(loft_closed(np.array([(X - sg * .06, 2.24 + np.cos(a) * .085, z0 + np.sin(a) * .085) for a in np.linspace(0, TAU, 17)]), .013, nu=7), lambda c: iron(c, IRON, .5, .7, 92), wrap=True, dens=.7)
    pt = 'can' + ('L' if sg < 0 else 'R'); bx, bz = sg * 6.18, -2.25; irn = lambda c: iron(c, IRON, .6, .5, 95)
    s.add(loft([(bx, .06, bz), (bx, .8, bz), (bx, 1.62, bz)], [(0, .026), (.5, .017), (1, .015)], nu=9, nv=8), irn, pt, wrap=True, dens=.9); s.add(ball((bx, .82, bz), (.040, .034, .040), 10, 8), irn, pt, wrap=True, dens=.8)
    for k in range(3): a = k / 3 * TAU + .5; s.add(loft([(bx, .16, bz), (bx + np.cos(a) * .16, .13, bz + np.sin(a) * .16), (bx + np.cos(a) * .27, .015, bz + np.sin(a) * .27)], [(0, .018), (1, .013)], nu=7, nv=8, capb=.01), irn, pt, wrap=True, dens=.7)
    for k in range(5):
        a = k / 4 * TAU + .3; R = .27 if k < 4 else 0; e = v3(bx + np.cos(a) * R, 1.62 + (.10 if k == 4 else 0), bz + np.sin(a) * R)
        if k < 4: s.add(loft([(bx, 1.34, bz), (bx + np.cos(a) * R * .8, 1.34, bz + np.sin(a) * R * .8), e], .010, nu=6, nv=9), irn, pt, wrap=True, dens=.7)
        s.add(lathe([(.010, -.03), (.045, 0), (.05, .012), (0, .008)], 9, 4, c=tuple(e)), irn, pt, wrap=True, dens=.7); candle(s, e[0], e[1] + .01, e[2], .13 + .04 * (k % 2), .021, seed=600 + k + 9 * sg, part=pt, pool=False, group=40 + (sg > 0))
    s.lamp((bx - sg * .1, 1.95, bz + .1), WARM, 11, .10); s.partinfo[pt] = dict(pivot=[bx, 0, bz])

# ---------- far: the hall goes on, veil after veil
F = s.far; g = np.random.default_rng(9)
for i, (z, n, sp) in enumerate(((-9, 8, 2.9), (-14, 9, 3.6), (-21, 11, 4.4), (-30, 13, 5.4))):
    for j in range(n):
        x = (j - (n - 1) / 2) * sp + g.uniform(-.7, .7)
        if i == 0 and abs(x) < 1.0: x += 1.6
        veil(x, z + g.uniform(-1.2, 1.2), g.uniform(.9, 1.7), 9 + i * 2, g.uniform(.2, 2.6), 100 + i * 20 + j, 'x', .42 if i < 2 else .26, F, 1.6, wind=False, nu=12, nv=10)
    for j in range(n // 2 + 1): x = (j - n / 4) * sp * 2 + sp * .6; F.add(loft([(x, -1.6, z - 1.6), (x, 6, z - 1.6), (x, 14, z - 1.6)], .42 + .10 * i, nu=16, nv=6), lambda c: ashlar(c, '#4d473b', .6, .7, 110 + i, joint=.015, streak=.6), 'x', wrap=True, dens=.30)
def ringfar(x, y, z, R, seed):
    F.add(loft_closed(np.array([(x + np.cos(a) * R, y, z + np.sin(a) * R) for a in np.linspace(0, TAU, 25)]), .035, nu=6), lambda c: iron(c, IRON, .3, .5, 120), 'x', wrap=True, dens=.3); F.add(loft([(x, y + 1.4, z), (x, y + 8, z)], .02, nu=5, nv=2), lambda c: iron(c, IRON, .3, .5, 121), 'x', wrap=True, dens=.2)
    for k in range(9): a = k / 9 * TAU; p = (x + np.cos(a) * R, y + .10, z + np.sin(a) * R); F.add(loft([p, (p[0], p[1] + .16, p[2])], .026, nu=6, nv=2), lambda c: wax(c, seed=2), 'x', wrap=True, dens=.4); F.add(ball((p[0], p[1] + .25, p[2]), (.030, .075, .030), 7, 6), lambda c: plain(c, '#ffc36a', .5, glow=1.0), 'x', wrap=True, dens=.5)
    s.lamp((x, y + .5, z), WARM, 420, .3, far=True)
for i, (x, y, z, R) in enumerate(((-6.4, 3.3, -9.5, .8), (6.9, 3.7, -10.5, .85), (-1.5, 4.9, -15, 1.0), (10.5, 4.0, -17, 1.0), (-11.5, 4.3, -16, 1.0), (4.2, 5.2, -22, 1.1), (-7.5, 5.6, -24, 1.2), (14, 6, -27, 1.2), (-17, 5.4, -26, 1.2), (0, 7.2, -31, 1.4))): ringfar(x, y, z, R, i)
for i in range(26):   # candle rafts on the black water
    x, z = g.uniform(-17, 17), g.uniform(-26, -7.5); F.add(ball((x, -.98, z), (.30, .05, .24), 10, 4), lambda c: planks(c, '#3b2c1f', .09, 130, nails=False), 'x', wrap=True, dens=.3); F.add(loft([(x, -.95, z), (x, -.76, z)], .035, nu=6, nv=2), lambda c: wax(c, seed=3), 'x', wrap=True, dens=.4); F.add(ball((x, -.67, z), (.034, .085, .034), 7, 6), lambda c: plain(c, '#ffc36a', .5, glow=1.0), 'x', wrap=True, dens=.5)
    if i % 2 == 0: s.lamp((x, -.45, z), WARM, 34, .1, far=True)
for x, z in ((-9, -26), (8, -30), (0, -18)): s.lamp((x, 13, z), (.42, .62, .85), 5200, 2.5, far=True)
s.sky = lambda d: np.broadcast_to(np.array([.014, .017, .021], np.float32), d.shape).copy(); s.fog = (np.array([.034, .034, .034], np.float32), 7, .030)
if __name__ == '__main__': s.build(res=1280)
