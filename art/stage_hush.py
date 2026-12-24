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
    ck = cracks(c.P, .8, 18, .020); k.h -= ck * .010; k.tint(.35, ck); return grime(k, c, .35, seed=35, scale=2)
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
def folds(q, V, seed, w):
    """Hanging gauze: soft folds of uneven width that wander, deep where the cloth is gathered and lazy at the hem. -> depth in metres, light 0 (in the fold) .. 1 (on its back)"""
    g = np.random.default_rng(seed); s = g.uniform(0, 6, 8); n = w * 3.0; a = q * n + .34 * np.sin(q * 5.1 + s[0]) + .20 * np.sin(q * 11.3 + s[1]) + .26 * np.sin(V * 2.1 + q * 2.4 + s[2]) + .10 * np.sin(V * 5.7 - q * 4 + s[3])
    A = np.sin(a * TAU + .7 * np.sin(a * TAU + s[4])); B = np.sin(a * 2.37 * TAU + s[5] + 1.1 * np.sin(V * 1.9 + s[6])); big = .55 + .45 * np.sin(q * 6.3 + s[7] + V * .8); d = A * big * (.085 - .030 * V) + B * .017 * (1.1 - .5 * V); return d, np.clip(.52 + d * 5.4, 0, 1)
GAUZE = ('#c6bda9', '#bfb9ad', '#c4b69e', '#b9b4a7')
def linen(c, seed, depth, hem=1):
    k = plain(c, GAUZE[seed % 4], .93); warp = fbm(np.stack([c.px * 42, c.y * 1.3, 0 * c.px + seed], -1).astype(np.float32), 1, 4, 70 + seed); k.tint((.93 + .16 * warp).astype(np.float32), 1); k.h += warp * .0012; k.tint((.46 + .62 * depth ** .8).astype(np.float32) ** .8, 1); k.tint(np.array([.93, .86, .76], np.float32), (1 - depth) * .55); slub = ss(.34, .62, fbm(np.stack([c.px * 2.2, c.y * 46, 0 * c.px], -1).astype(np.float32), 1, 4, 71 + seed)); k.tint(.90, slub * .7); k.h += slub * .0006
    cloud = fbm(np.stack([c.P[..., 0] * 1.1, c.P[..., 1] * .55, 0 * c.px + seed], -1).astype(np.float32), 1, 5, 72 + seed); k.tint(np.array([.88, .82, .72], np.float32), ss(-.05, .55, cloud) * .6)
    if hem: up = (1 - c.v) * c.h; wet = up + .22 * fbm(c.P, 2.1, 4, 73 + seed); k.tint(np.array([.62, .52, .40], np.float32), ss(1.15, .10, wet) * .75); k.tint(np.array([.70, .60, .48], np.float32), np.exp(-((wet - .78) / .045) ** 2) * .55); k.tint(.55, ss(.045, .0, up) * .8)      # old water has climbed the hem and left its line
    return k
def veil(x, z, w, top, bot, seed, part='cloth', dens=.75, m=None, tie=None, wind=True, nu=44, nv=20):
    """tie = (height, where to: x, how tight 0..1): the cloth caught by a cord and falling open again under it"""
    g = np.random.default_rng(900 + seed); L = top - bot; ph = g.uniform(0, 6, 4)
    def place(U, V):
        q = U; y = top - V * L; c = x + .05 * np.sin(V * 3.1 + ph[0]); wd = w * (.86 + .16 * V)
        if tie: h_, tx, k_ = tie; d = y - h_; pin = np.exp(-np.abs(d) / np.where(d > 0, .75, .42)) * k_; c = c + (tx - c) * pin ** .8; wd = wd * (1 - .86 * pin)
        else: pin = 0
        return q, y, c, wd, pin
    def fn(U, V):
        q, y, c, wd, pin = place(U, V); d, _ = folds(q, V, seed, w); hem = .20 * np.interp(q * 6, np.arange(8), g_[:8]) + .05 * np.sin(q * 9 + ph[1]); return np.stack([c + (q - .5) * wd + .03 * np.sin(V * 7 + ph[2]) * (np.abs(q - .5) * 2) ** 3, y + V ** 3 * hem * min(1, L * .3), z + d * (1 + .5 * pin) + .05 * np.sin(V * 4 + ph[3])], -1)
    g_ = gaussian_filter1d(g.uniform(0, 1, 9), .7)
    def pt(c): _, li = folds(c.px / c.pw, c.v, seed, w); return linen(c, seed, li)
    P, pu, sd = panel(fn, nu, nv, .008); (m or s).add(P, pt, part, wrap=True, pu=pu, side=sd, dens=dens, **({} if m else dict(wind=(lambda U, V: np.clip(V, 0, 1) ** 1.6 * .42) if wind else None, thin=.75)))
    if tie and not m: h_, tx, k_ = tie; a = np.linspace(0, TAU, 21); s.add(loft_closed(np.stack([tx + np.cos(a) * w * .115, h_ + .02 * np.sin(a * 2), z + np.sin(a) * .115], -1), .017, nu=7), lambda c: cloth(c, rgb('#5c4a34'), .005, 'plain', seed=79), part, wrap=True, dens=.7)
def swag(a, b, sag, deep, seed, part='cloth', dens=.6, m=None, nu=44, nv=16):
    """A length of gauze slung between two points: folds run along the curve it hangs in."""
    a, b = np.asarray(a, float), np.asarray(b, float); g = np.random.default_rng(950 + seed); ph = g.uniform(0, 6, 4)
    def dep(U, V): q = V * 4.2 + .30 * np.sin(U * 5 + ph[0]) + .16 * np.sin(U * 11 + ph[1]); return np.sin(q * TAU + .6 * np.sin(q * TAU)) * (.4 + .6 * np.sin(U * PI))
    def fn(U, V): b_ = 4 * U * (1 - U); hang = b_ ** (.80 - .10 * np.sin(U * 2 + ph[2])); p = a + (b - a) * U[..., None]; f = dep(U, V); return np.stack([p[..., 0], p[..., 1] - hang * (sag + V * deep) - V * .10 + .012 * f, p[..., 2] + .062 * f + .10 * hang * np.sin(V * PI) + .02 * np.sin(U * 9 + ph[3])], -1)
    P, pu, sd = panel(fn, nu, nv, .008); pt = lambda c: linen(c, seed, np.clip(.5 + .5 * dep(c.px / c.pw, c.v), 0, 1), hem=0); (m or s).add(P, pt, part, wrap=True, pu=pu, side=sd, dens=dens, **({} if m else dict(wind=lambda U, V: np.sin(np.clip(U, 0, 1) * PI) * np.clip(V, 0, 1) * .22, thin=.75)))
for i, (x, z, w, b, tie) in enumerate(((-6.0, -4.0, 1.5, .35, None), (-4.75, -4.75, 1.5, .1, (2.15, -4.25, .82)), (-2.65, -5.1, 1.35, .3, (1.75, -3.10, .80)), (-1.22, -5.6, .85, 1.55, None), (1.25, -5.6, .95, 1.75, None), (2.75, -5.2, 1.35, .25, (1.95, 3.12, .82)), (4.75, -4.7, 1.6, .12, None), (6.05, -3.95, 1.35, .6, (2.4, 6.35, .80)))): veil(x, z, w, 6.4, b, i + 1, tie=tie)
swag((-3.62, 3.55, -4.62), (-.35, 3.75, -5.35), .42, .62, 21); swag((.55, 3.9, -5.4), (3.62, 3.45, -4.66), .50, .70, 22); swag((-6.4, 3.7, -3.7), (-3.66, 3.5, -4.55), .30, .55, 23); swag((3.66, 3.5, -4.55), (6.4, 3.8, -3.7), .36, .58, 24)
# candles float on the black water right behind them: the cloth glows from inside
for i, (x, z, pw) in enumerate(((-5.35, -5.05, 9), (-3.05, -5.95, 10), (-1.75, -6.3, 8), (1.75, -6.3, 8), (3.15, -6.0, 10), (5.15, -5.25, 9))):
    s.add(ball((x, -.86, z), (.26, .05, .20), 12, 5), lambda c: planks(c, '#3b2c1f', .09, 130, nails=False), wrap=True, dens=.45)
    for j, (dx, dz) in enumerate(((-.10, .02), (.06, -.05), (.11, .07))): candle(s, x + dx, -.82, z + dz, .16 + .10 * ((i + j) % 3), .024, seed=650 + i * 5 + j, group=50 + i)
    s.lamp((x, .15, z), WARM, pw, .12); s.lamp((x + .3, 1.9, z - .25), WARM, pw * .8, .25)
# ---------- the niche in the middle, with the face that is said to breathe
vs = lambda c: grime(stone(c, '#7d735f', seed=80, scale=1.6), c, .4, seed=81); A = 13; R0, R1, yc, zc = .62, .92, 1.45, -5.65
for k in range(A): a0, a1 = PI * k / A + .012, PI * (k + 1) / A - .012; am = (a0 + a1) / 2; F = Place((np.cos(am) * (R0 + R1) / 2, yc + np.sin(am) * (R0 + R1) / 2, zc), axes(x=(np.cos(am), np.sin(am), 0), z=(0, 0, 1))); s.add(F(box(Place((0, 0, 0), np.eye(3)), (R1 - R0 + .05 * (k % 2), (R0 + R1) / 2 * (a1 - a0), .46), nu=12)), vs, wrap=True, dens=.8)
for sg in (-1, 1):
    for j in range(4): s.add(box(Place((sg * .77, .43 + j * .262, zc), np.eye(3)), (.31 + .05 * (j % 2), .252, .48), nu=12), vs, wrap=True, dens=.7)
    s.add(box(Place((sg * .79, 1.405, zc + .02), np.eye(3)), (.46, .085, .56), nu=12), vs, wrap=True, dens=.8)
s.add(face((-.66, 2.15, zc - .12), (1.32, 0, 0), (0, -2.4, 0), 6, 8, lambda U, V: -.18 * np.sin(U * PI)), lambda c: ashlar(c, '#2f2a23', .22, .30, 82, streak=.6), out=(0, 0, 1), dens=.7); slab(s, (-.95, -.4, zc - .2), (.95, .30, zc + .38), vs, 'ZYxX', dens=.8); slab(s, (-1.25, -.9, zc - .2), (1.25, .04, zc + .72), vs, 'ZYxX', dens=.7)
def face_(P, D): x, y = D[..., 0], D[..., 1]; f = np.clip(D[..., 2], 0, 1); eye = np.exp(-(((np.abs(x) - .40) / .20) ** 2 + ((y - .16) / .16) ** 2)); nose = np.exp(-((x / .12) ** 2 + ((y + .06) / .30) ** 2)); mo = np.exp(-((x / .20) ** 2 + ((y + .46) / .07) ** 2)); P = P.copy(); P[..., 2] += f * (-.055 * eye + .045 * nose - .02 * mo); P[..., 0] *= 1 - .18 * np.clip(-y, 0, 1); return P
def mask(c):
    k = plain(c, '#b3a68a', .46); k.tint((.80 + .34 * fbm(c.P, 7, 4, 87)).astype(np.float32), 1); d = c.P - np.array([0, 1.18, zc + .06], np.float32); x, y = d[..., 0] / .24, d[..., 1] / .40; eye = ss(1.05, .80, ((np.abs(x) - .40) / .22) ** 2 + ((y - .16) / .15) ** 2); k.over(M(c, rgb('#0a0807'), -.004, .3), eye * (c.N[..., 2] > 0)); k.over(M(c, rgb('#160f0b'), -.003, .5), ss(1.1, .8, (x / .20) ** 2 + ((y + .46) / .05) ** 2)); t = ss(.05, .03, np.abs(np.abs(x) - .40 - .03 * np.sin(y * 14))) * ss(.0, -.1, y) * ss(-.72, -.6, y); k.paint(rgb('#2a1c14'), t * .8); cr = ss(.985, .998, 1 - np.abs(fbm(c.P + 2, 2.6, 4, 83))); k.h -= cr * .004; k.tint(.35, cr); return grime(k, c, .4, seed=84, scale=9)
s.add(ball((0, 1.18, zc + .06), (.24, .40, .15), 26, 22, face_), mask, wrap=True, dens=1.6)
# the one who wears it: a seated figure under a heavy hooded shroud, a candle held in both hands
def robe(c):
    k = cloth(c, rgb('#877d6b'), .007, 'canvas', wear=.5, seed=78, soft=.6); k.h += fbm(c.P * np.array([1, .5, 1], np.float32), 9, 3, 77) * .006; k.tint((.84 + .30 * (.5 + fbm(c.P, 4, 3, 79))).astype(np.float32), 1); k.paint(rgb('#2f261c'), ss(.70, .28, c.P[..., 1]) * .7); w = ss(.35, .6, fbm(c.P, 3.2, 4, 85)); k.paint(rgb('#b9a77f'), w * .35); return grime(k, c, .5, seed=86, scale=5)
def shroud(prof, n=54, m=26, deep=.050, k=13, front=0.0):
    U, V = grid(n, m); y = np.interp(V, np.linspace(0, 1, len(prof)), [q[0] for q in prof]); rx = np.interp(V, np.linspace(0, 1, len(prof)), [q[1] for q in prof]); rz = np.interp(V, np.linspace(0, 1, len(prof)), [q[2] for q in prof]); oz = np.interp(V, np.linspace(0, 1, len(prof)), [q[3] for q in prof]); a = U * TAU + PI / 2
    f = 1 + deep * (V ** .8) * (np.sin(a * k + 2.2 * np.sin(V * 3) + 1.3 * np.sin(a * 3)) + .55 * np.sin(a * (k * 2 - 3) + V * 4)); return np.stack([rx * f * np.cos(a), y, zc + oz + rz * f * np.sin(a)], -1)
s.add(shroud([(1.02, .10, .10, .00), (.96, .22, .15, .00), (.84, .32, .19, .02), (.66, .37, .24, .06), (.52, .43, .33, .12), (.44, .47, .37, .14), (.30, .53, .38, .14)], deep=.055), robe, wrap=True, dens=1.0)
U, V = grid(30, 20); a = (U - .5) * TAU * .80 - PI / 2; sm = np.sin(np.clip(V, 0, 1) * PI * .5); rr = .305 - .045 * V + .010 * np.sin(a * 9 + V * 6) * V      # the hood, open at the front
s.add(np.stack([rr * np.sin(np.clip(V * 1.25, 0, 1) * PI * .5) ** .75 * np.cos(a), 1.66 - .74 * V ** 1.25 + .05 * np.cos(a + PI / 2) * 0, zc - .01 - .02 * V + (rr * .88) * np.sin(np.clip(V * 1.25, 0, 1) * PI * .5) ** .75 * np.sin(a)], -1), robe, wrap=True, dens=1.1)
s.add(loft([(np.cos(q) * .262 * (1 if abs(np.cos(q)) > 0 else 1), 1.235 + .40 * np.sin(q), zc + .085 - .02 * abs(np.sin(q))) for q in np.linspace(-.72, PI + .72, 17)], [(0, .030), (.5, .044), (1, .030)], nu=9, nv=30, power=2.2), robe, wrap=True, dens=1.0)
for sg in (-1, 1):
    s.add(loft([(sg * .29, .86, zc + .06), (sg * .34, .66, zc + .22), (sg * .20, .56, zc + .40), (sg * .075, .575, zc + .475)], [(0, .10), (.45, .115), (.85, .10), (1, .085)], nu=14, nv=14), robe, wrap=True, dens=1.0)
    s.add(loft([(sg * .10, .575, zc + .46), (sg * .035, .585, zc + .505)], [(0, .040), (1, .028)], nu=9, nv=4, capa=.01, capb=.02), lambda c: plain(c, '#b9ab8d', .5), wrap=True, dens=.9); [s.add(loft([(sg * .055, .610 - j * .021, zc + .492), (sg * .010, .612 - j * .021, zc + .528), (-sg * .018, .610 - j * .021, zc + .518)], .0095, nu=6, nv=6, capa=.005, capb=.005), lambda c: plain(c, '#c2b496', .5), wrap=True, dens=.7) for j in range(4)]
candle(s, 0, .555, zc + .485, .20, .024, seed=560, group=9, pool=False); s.lamp((0, .84, zc + .62), WARM, 2.2, .05)
for j, (x, h) in enumerate(((-.86, .26), (-.72, .15), (-.58, .20), (.55, .16), (.70, .28), (.85, .12))): candle(s, x, .30, zc + .27 - .05 * (j % 2), h, .028, seed=500 + j, group=9)
s.lamp((-.76, .78, zc + .50), WARM, 4.5, .06); s.lamp((.76, .78, zc + .50), WARM, 2.6, .06)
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
    for zs in (-1.15, 1.45):
        p = v3(X - sg * .02, 1.80, zs); q_ = v3(X - sg * .20, 1.84, zs); s.add(loft([p, (p + q_) / 2 + v3(0, -.07, 0), q_], [(0, .015), (1, .012)], nu=6, nv=7), irn, wrap=True, dens=.7); s.add(lathe([(.012, -.012), (.055, .0), (.062, .014), (.05, .012), (0, .008)], 10, 5, c=tuple(q_)), irn, wrap=True, dens=.7); candle(s, q_[0], q_[1] + .012, q_[2], .17, .024, seed=700 + int(zs * 10) + 9 * sg, pool=False, group=60 + (sg > 0) + 2 * (zs > 0)); s.lamp((X - sg * .30, 2.16, zs), WARM, 8, .10)
    s.lamp((bx - sg * .1, 1.95, bz + .1), WARM, 11, .10); s.partinfo[pt] = dict(pivot=[bx, 0, bz])

# ---------- far: the hall goes on, veil after veil
F = s.far; g = np.random.default_rng(9)
for i, (z, n, sp) in enumerate(((-9, 8, 2.9), (-14, 9, 3.6), (-21, 11, 4.4), (-30, 13, 5.4))):
    for j in range(n):
        x = (j - (n - 1) / 2) * sp + g.uniform(-.7, .7)
        if i == 0 and abs(x) < 1.0: x += 1.6
        zz = z + g.uniform(-1.2, 1.2); ww = g.uniform(1.4, 2.6); veil(x, zz, ww, 9 + i * 2, g.uniform(.0, 2.4), 100 + i * 20 + j, 'x', .42 if i < 2 else .26, F, tie=(g.uniform(2.0, 4.2), x + g.choice([-1, 1]) * ww * .5, .8) if g.random() < .45 else None, wind=False, nu=40, nv=16)
        if j % 2 == 0: swag((x, 4.4 + i * 1.1, zz + .2), (x + sp * 1.5, 4.7 + i * 1.1, zz + .1), .7 + .1 * i, 1.0, 200 + i * 20 + j, 'x', .34 if i < 2 else .24, F, nu=30, nv=12)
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
