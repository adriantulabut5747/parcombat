"""The Gorge Rig: timber and rope hung across a misty gorge at dawn. Planks on ropes swing in the wind; the sun comes over the ridge in the last round."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.stage import *
s = Stage('gorge', cen=(0, 1.25, 1.2)); PINE, OLD, ROPE, IRON = '#9a7a55', '#6f583f', '#b39467', '#3b3a38'; LAN = (1.0, .62, .30)
s.world = (.115, .110, .120); s.sun = ((-.62, .34, -.50), (1.0, .62, .36), 3.4, .05); s.meta['emit'] = 3.0; g = np.random.default_rng(3)
def beam(p, q, w=.10, h=None, part='set', seed=1, col=PINE, dens=.7, m=None, ends=True):
    p, q = v3(*p), v3(*q); d = q - p; L = np.linalg.norm(d); up = v3(0, 1, 0) if abs(d[1]) < L * .9 else v3(1, 0, 0); R = axes(z=d / L, y=up); f = Place((p + q) / 2, R)
    def pt(c): k = wood(c, col, seed=seed, along='v', wear=.4, crack=.9); k.tint((.86 + .3 * fbm(c.P, 2.4, 4, seed + 1)).astype(np.float32), 1); return grime(k, c, .3, seed=seed + 2, scale=4)
    W, H = w, h or w; r = .22; a = np.linspace(0, TAU, 17); cx = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .35 * W / 2; cy = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** .35 * H / 2; n = max(2, int(L / .6)); P = np.array([f(np.stack([cx, cy, np.full(17, L * (t - .5))], -1)) for t in np.linspace(0, 1, n + 1)]); (m or s).add(P, pt, part, wrap=True, dens=dens)
    if ends:
        for t, sg in ((-.5, -1), (.5, 1)): (m or s).add(np.array([f(np.stack([cx * k, cy * k, np.full(17, L * t)], -1)) for k in (1, .5, .01)]), lambda c: (lambda k: (k.tint((.8 + .3 * np.sin(np.hypot(c.P[..., 1], c.P[..., 2]) * 160)).astype(np.float32), 1), k)[1])(plain(c, '#b08c5e', .8)), part, out=d * sg, dens=dens * .7)
def tie(p, r, n=4, ax='x', part='set', seed=1, m=None, w=.013):
    for j in range(n):
        o = (j - (n - 1) / 2) * w * 1.75; a = np.linspace(0, TAU, 13); c0, c1 = np.cos(a) * r, np.sin(a) * r; Q = dict(x=(np.full(13, o), c0, c1), y=(c0, np.full(13, o), c1), z=(c0, c1, np.full(13, o)))[ax]; (m or s).add(loft_closed(np.stack(Q, -1) + v3(*p), w, nu=5), lambda c: rope(c, ROPE, .022, seed), part, wrap=True, dens=.55)
def bolt(p, n=(0, 0, 1), r=.026, part='set'): f = Place(v3(*p), axes(z=n)); s.add(f(ball((0, 0, 0), (r, r, r * .5), 9, 6)), lambda c: iron(c, IRON, .4, .8, 7), part, wrap=True, dens=.8)
# ---------- the platform: planks on two great beams, gaps between them, grey with weather
def deck(c):
    k = planks(c, '#8a7256', .29, 4, gap=.012, axis='v', wear=.6); i = np.floor(c.x / .29); k.tint((.80 + .42 * rnd(i, 9)).astype(np.float32), 1); gy = ss(-.1, .4, fbm(c.P, 1.0, 4, 5)); k.paint(rgb('#8d8a82'), gy * .35); x, z = c.P[..., 0], c.P[..., 2]
    # a painted ring where the load is set down, half worn away; boot scuffs
    r = np.hypot(x, z + .1); m = (ss(.035, .02, np.abs(r - 1.62)) + ss(.02, .01, np.abs(r - 1.46)) + ss(.05, .03, np.minimum(np.abs(x), np.abs(z + .1))) * (r < 1.40) * (r > .95)) * ss(-.25, .10, fbm(c.P, 5, 5, 11)); k.paint(rgb('#d9c79a'), np.clip(m, 0, 1) * .75); wet = ss(.18, .42, fbm(c.P, .8, 4, 12)); k.tint(.72, wet * .8); k.rough[:] = np.clip(k.rough - .3 * wet, .15, 1)
    sc = ss(.965, .99, 1 - np.abs(fbm(np.stack([x * 2.2, x * 0, z * 5], -1), 1, 4, 13))); k.tint(1.25, sc * .5); return k
for x0, x1 in ((-6.75, 0), (0, 6.75)): s.add(face((x0, 0, -2.45), (x1 - x0, 0, 0), (0, 0, 7.2), 6, 8), deck, out=UP, name='floor')
for i in range(int(13.5 / .29) + 1): x = -6.75 + i * .29 + .145; e = -2.45 - g.uniform(-.02, .10); s.add(box(Place((min(x, 6.6), -.045, (e - 2.40) / 2), np.eye(3)), (.268, .08, abs(e + 2.40) + .02), 4, 14, 2), (lambda i: lambda c: (lambda k: (k.tint(float(.7 + .5 * rnd(i, 9)), 1), k)[1])(wood(c, '#9a7f5c', seed=i % 9)))(i), wrap=True, dens=.7)
beam((-7.2, -.24, -2.16), (7.2, -.24, -2.16), .24, .30, seed=20); beam((-7.0, -.62, -2.30), (7.0, -.62, -2.30), .16, .18, seed=21, col=OLD)
for x in np.arange(-6, 6.1, 1.5): beam((x, -.62, -2.30), (x + .75, -.24, -2.22), .10, seed=22 + int(x), col=OLD, dens=.5)
# ---------- posts and rope along the back
def ropeline(a, b, sag, r, part='set', n=9, dens=.6, seed=1): a, b = v3(*a), v3(*b); ropetube(s, [tuple(a + (b - a) * t + v3(0, -sag * 4 * t * (1 - t), 0)) for t in np.linspace(0, 1, n)], r, part, col=ROPE, nu=7, dens=dens, seed=seed)
PX = [-6.55, -4.9, -2.6, 0.0, 2.6, 4.9, 6.55]
for i, x in enumerate(PX): h = [2.9, 1.16, 1.12, 1.18, 1.10, 1.16, 2.9][i]; beam((x, -.40, -2.30), (x + g.uniform(-.03, .03), h, -2.30), .13 if h > 2 else .11, seed=30 + i, dens=.9); [tie((x, y, -2.30), .092 if h < 2 else .102, 4, 'y', seed=30 + i) for y in ((.52, 1.0) if h < 2 else (.52, 1.0, 2.6))]; bolt((x, .02, -2.235))
for i, (a, b) in enumerate(zip(PX, PX[1:])): ropeline((a, 1.0, -2.30), (b, 1.0, -2.30), .12 + .03 * (i % 2), .021, seed=40 + i); ropeline((a, .52, -2.30), (b, .52, -2.30), .09, .018, seed=50 + i)
# pennants of old sail along the top rope
def flag(x, y, z, w, h, col, seed): 
    def fn(U, V): a = U - .5; return np.stack([x + a * w * (1 - .75 * V), y - h * V, z + .03 * np.sin(U * 7 + seed) * V], -1)
    P, pu, sd = panel(fn, 4, 8, .006); s.add(P, lambda c: grime(cloth(c, rgb(col), .005, 'canvas', wear=.7, seed=seed), c, .4, seed=seed), 'cloth', wind=lambda U, V: np.clip(V, 0, 1) ** 1.2 * .5, wrap=True, pu=pu, side=sd, dens=.9)
ropeline((-6.55, 2.75, -2.32), (0, 3.55, -2.9), .55, .016, seed=60, n=14); ropeline((6.55, 2.75, -2.32), (0, 3.55, -2.9), .50, .016, seed=61, n=14)
for sg in (-1, 1):
    for i in range(9): t = (i + .7) / 9.6; p = v3(sg * 6.55, 2.75, -2.32) * (1 - t) + v3(0, 3.55, -2.9) * t + v3(0, -(.55 if sg < 0 else .5) * 4 * t * (1 - t) - .01, 0); flag(p[0], p[1], p[2], .19, .27, ['#b4452e', '#d9b25a', '#4d6f70', '#d8ccb0', '#b4452e', '#6b7a45'][(i + (sg > 0) * 2) % 6], 70 + i + 20 * (sg > 0))
# ---------- the crane: a mast, a long arm, an iron wheel, a crate on the hook
beam((-3.75, -2.5, -3.35), (-3.75, 5.6, -3.35), .30, seed=80, dens=.8); beam((-3.75, 4.2, -3.35), (3.0, 4.75, -3.9), .20, seed=81); beam((-3.75, 2.3, -3.35), (-1.1, 4.42, -3.55), .15, seed=82, col=OLD)
for y in (.6, 1.7, 2.3, 3.4): tie((-3.75, y, -3.35), .225, 5, 'y', seed=83, w=.017)
for y in (1.25, 2.9): s.add(lathe([(.205, y - .05), (.226, y - .05), (.226, y + .05), (.205, y + .05)], 4 * 5, 4, c=(-3.75, 0, -3.35), start=0), lambda c: iron(c, IRON, .4, .9, 84), wrap=True, dens=.7)
def wheel(x, y, z, r, part='set', sp=6):
    f = lambda c: iron(c, '#4b4540', .5, .8, 85); s.add(loft_closed(np.array([(x + np.cos(a) * r, y + np.sin(a) * r, z) for a in np.linspace(0, TAU, 33)]), .030, .045, nu=8), f, part, wrap=True, dens=.8); s.add(ball((x, y, z), (.07, .07, .06), 10, 8), f, part, wrap=True, dens=.7)
    for i in range(sp): a = i / sp * TAU; s.add(loft([(x, y, z), (x + np.cos(a) * r, y + np.sin(a) * r, z)], .018, nu=6, nv=2), f, part, wrap=True, dens=.5)
wheel(-3.75, 1.05, -2.98, .44); s.add(loft([(-3.75, 1.05, -3.3), (-3.75, 1.05, -2.80)], .035, nu=8, nv=2), lambda c: iron(c, IRON), wrap=True, dens=.6); s.add(loft([(-3.45, 1.37, -2.95), (-3.45, 1.37, -2.72)], .022, nu=8, nv=2, capb=.01), lambda c: wood(c, '#7a5a3c', seed=86), wrap=True, dens=.7)
wheel(2.75, 4.52, -3.88, .22, sp=5); ropeline((-3.60, 1.45, -3.0), (2.56, 4.60, -3.88), -.04, .019, seed=87); 
def crate(x, y, z, w, h, d, part='set', seed=1, yaw=0.0):
    f = Place((x, y + h / 2, z), rot((0, 1, 0), yaw))
    def pt(c):
        k = planks(c, '#8b6a45', .11, seed, axis='h', nails=False); e = np.minimum(np.minimum(c.x, c.w - c.x), np.minimum(c.y, c.h - c.y)); fr = wood(c, '#a07c52', seed=seed + 1); fr.over(iron(c, IRON, .5, .8, 88), ss(.010, .007, np.hypot(np.minimum(c.x, c.w - c.x) - .03, np.minimum(c.y, c.h - c.y) - .03))); k.over(fr, ss(.062, .058, e), .008); di = np.abs((c.x / c.w) - (c.y / c.h)) * min(c.w, c.h); k.over(wood(c, '#96744c', seed=seed + 2), ss(.036, .032, di) * (e > .06), .006); return grime(k, c, .35, seed=seed)
    a, b = v3(w / 2, h / 2, d / 2), None
    for o, du, dv, n in (((-a[0], a[1], a[2]), (w, 0, 0), (0, -h, 0), (0, 0, 1)), ((a[0], a[1], a[2]), (0, 0, -d), (0, -h, 0), (1, 0, 0)), ((-a[0], a[1], -a[2]), (0, 0, d), (0, -h, 0), (-1, 0, 0)), ((-a[0], a[1], -a[2]), (w, 0, 0), (0, 0, d), (0, 1, 0)), ((a[0], a[1], -a[2]), (-w, 0, 0), (0, -h, 0), (0, 0, -1)), ((-a[0], -a[1], a[2]), (w, 0, 0), (0, 0, -d), (0, -1, 0))): s.add(f(face(o, du, dv, 3, 3)), pt, part, out=f.R @ v3(*n) if hasattr(f, 'R') else n, dens=.8)
crate(2.95, 1.62, -3.88, .86, .62, .70, 'load', 90, .25); hk = v3(2.95, 3.02, -3.88); s.partinfo['load'] = dict(pivot=[2.95, 4.35, -3.88]); s.add(loft([(2.95, 4.36, -3.88), tuple(hk)], .018, nu=6, nv=2), lambda c: rope(c, ROPE, .022, 91), 'load', wrap=True, dens=.6); s.add(loft([tuple(hk), (2.95, 2.90, -3.88), (3.02, 2.82, -3.88), (2.96, 2.75, -3.88), (2.88, 2.81, -3.88)], .018, nu=7, nv=12, capb=.02), lambda c: iron(c, IRON, .6, .5, 92), 'load', wrap=True, dens=.7)
for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1)): q = rot((0, 1, 0), .25) @ v3(sx * .42, 0, sz * .34); s.add(loft([(2.95, 2.80, -3.88), (2.95 + q[0], 2.26, -3.88 + q[2]), (2.95 + q[0] * 1.02, 1.60, -3.88 + q[2] * 1.02)], .013, nu=6, nv=6), lambda c: rope(c, ROPE, .022, 93), 'load', wrap=True, dens=.5)
# ---------- walks hung on ropes behind, swinging
def swing(i, x, y, z, w, rope_l=5.0):
    pt = f'sw{i}'; n = int(w / .20)
    for j in range(n): xx = x - w / 2 + (j + .5) * w / n; s.add(box(Place((xx, y + g.uniform(-.008, .008), z + g.uniform(-.03, .03)), rot((0, 1, 0), g.uniform(-.03, .03))), (w / n * .90, .045, .92), 4, 14, 2), (lambda j: lambda c: (lambda k: (k.tint(float(.72 + .5 * rnd(j + i * 9, 5)), 1), k)[1])(wood(c, '#97795a', seed=j % 7)))(j), pt, wrap=True, dens=.6)
    for zz in (-.36, .36): beam((x - w / 2 - .12, y - .07, z + zz), (x + w / 2 + .12, y - .07, z + zz), .075, part=pt, seed=100 + i, dens=.6)
    for sx in (-1, 1):
        for zz in (-.36, .36): s.add(loft([(x + sx * w / 2, y - .1, z + zz), (x + sx * w / 2 * .99, y + 1.2, z + zz * .8), (x + sx * w / 2 * .96, y + rope_l, z)], .017, nu=6, nv=8), lambda c: rope(c, ROPE, .024, 101), pt, wrap=True, dens=.4)
    for yy in (.45, .85): ropeline((x - w / 2, y + yy, z - .35), (x + w / 2, y + yy, z - .35), .10, .013, pt, 6, .5, 102 + i)
    s.partinfo[pt] = dict(pivot=[x, y + rope_l, z])
swing(0, -6.6, .35, -5.6, 2.3); swing(1, -.6, -.10, -6.6, 2.5); swing(2, 5.9, .75, -6.0, 2.2)
# the hawser they all hang from, a block at each place; the pennants' line is tied up to the crane's arm
s.add(loft([(-17, 8.2, -4.6), (-11, 6.4, -5.1), (-6.6, 5.40, -5.6), (-.6, 4.95, -6.6), (5.9, 5.80, -6.0), (11, 6.9, -5.3), (17, 8.6, -4.8)], .042, nu=8, nv=70), lambda c: rope(c, '#8f7550', .05, 107), wrap=True, dens=.5)
for x, y, z in ((-6.6, 5.38, -5.6), (-.6, 4.93, -6.6), (5.9, 5.78, -6.0)): wheel(x, y - .06, z + .06, .12, sp=4); s.add(box(Place((x, y - .02, z + .02), np.eye(3)), (.10, .34, .16), 5, 14), lambda c: wood(c, '#5e452e', seed=108), wrap=True, dens=.6)
ropeline((0, 3.55, -2.9), (0, 4.50, -3.66), 0, .016, seed=62, n=4); tie((0, 4.49, -3.65), .125, 4, 'x', seed=63)
s.add(ball((-.95, .10, -6.55), (.16, .16, .16), 14, 10), lambda c: rope(c, ROPE, .05, 103), 'sw1', wrap=True, dens=.6); crate(-.1, -.07, -6.6, .42, .36, .40, 'sw1', 104, .3); crate(6.3, .78, -6.0, .5, .42, .45, 'sw2', 106, -.2)
# ---------- lanterns on the posts
s.meta['lan'] = []
def lamp(x, y, z, part):
    irn = lambda c: iron(c, IRON, .5, .7, 110); s.add(lathe([(0, -.17), (.075, -.17), (.080, -.14), (.07, -.13)], 10, 5, c=(x, y, z)), irn, part, wrap=True, dens=.8); s.add(lathe([(.02, .20), (.035, .17), (.085, .12), (.09, .10), (.07, .095)], 10, 6, c=(x, y, z)), irn, part, wrap=True, dens=.8); s.add(lathe([(.060, -.13), (.066, -.05), (.066, .04), (.060, .10)], 12, 6, c=(x, y, z)), lambda c: (lambda k: (k.glow.__iadd__(.35 + .55 * np.sin(c.v * PI)), k)[1])(plain(c, '#ffc274', .2)), part, wrap=True, dens=.8)
    for a in np.arange(4) / 4 * TAU + .4: s.add(loft([(x + np.cos(a) * .078, y - .14, z + np.sin(a) * .078), (x + np.cos(a) * .080, y + .11, z + np.sin(a) * .080)], .006, nu=5, nv=2), irn, part, wrap=True, dens=.5)
    s.add(loft_closed(np.array([(x + np.cos(a) * .035, y + .235 + np.sin(a) * .035, z) for a in np.linspace(0, TAU, 11)]), .006, nu=5), irn, part, wrap=True, dens=.5); s.lamp((x, y - .02, z + .10), LAN, 9, .07); s.meta['lan'].append([x, y, z])
for i, x in enumerate((-6.55, 6.55)): beam((x, 2.62, -2.30), (x - np.sign(x) * .52, 2.70, -2.02), .06, seed=120 + i); lamp(x - np.sign(x) * .48, 2.36, -2.04, f'lan{i}'); s.partinfo[f'lan{i}'] = dict(pivot=[x - np.sign(x) * .48, 2.66, -2.04])
lamp(-3.42, 1.92, -3.05, 'lan2'); s.partinfo['lan2'] = dict(pivot=[-3.42, 2.2, -3.05]); beam((-3.75, 2.16, -3.2), (-3.36, 2.20, -3.02), .05, seed=122)
# ---------- clutter that belongs here: coils, a barrel, a toolbox, a map nailed to the mast
def coil(x, z, r, n, y=0.0):
    for j in range(n): s.add(loft_closed(np.array([(x + np.cos(a) * r * (1 + .03 * np.sin(j * 5)), y + .028 + j * .046, z + np.sin(a) * r) for a in np.linspace(0, TAU, 25)]), .027, nu=7), lambda c: rope(c, ROPE, .034, 130 + j), wrap=True, dens=.6)
coil(-1.5, -2.02, .22, 4); coil(4.0, -2.0, .20, 3); coil(5.55, -1.98, .24, 5)
s.add(lathe([(0, .74), (.20, .735), (.225, .72), (.265, .40), (.235, .03), (0, .02)], 20, 14, c=(-5.6, 0, -1.98)), lambda c: (lambda k: (band(band(k, c, c.h * .30, .030, iron(c, IRON, .5, .8, 131)), c, c.h * .82, .030, iron(c, IRON, .5, .8, 132)), k)[1])(planks(c, '#7b5c3b', .085, 133, nails=False)), wrap=True, dens=.9)
def sheet(U, V): return np.stack([-3.99 + .48 * U, 2.02 - .36 * V, -3.185 + .012 * np.sin(U * 9) + .03 * V * (U > .8)], -1)
U, V = grid(5, 4); s.add(sheet(U, V), lambda c: (lambda k, x, y: (k.paint(rgb('#5b3f28'), ss(.008, .004, np.abs(y - .18 - .05 * np.sin(x * 24)))), k.paint(rgb('#8c2f20'), ss(.008, .004, np.abs(np.hypot(x - .33, y - .12) - .03))), k.paint(rgb('#8a6d47'), ss(.02, 0, np.minimum(np.minimum(x, c.w - x), np.minimum(y, c.h - y))) * .6), k)[3])(cloth(c, rgb('#d3bd8b'), .003, seed=134), c.x, c.y), out=(0, 0, 1), dens=1.4)
# ---------- the ends: a rope gate with crates stacked against it; the crates go over
for sg in (-1, 1):
    X = sg * 6.62; pt = 'end' + ('L' if sg < 0 else 'R')
    for z in (-1.05, .30, 1.65, 3.0): beam((X, -.35, z), (X, 1.14, z), .11, seed=140 + int(z * 4) + (9 if sg > 0 else 0)); [tie((X, y, z), .092, 4, 'y', seed=141) for y in (.52, 1.0)]
    zs = [-2.30, -1.05, .30, 1.65, 3.0]
    for a, b in zip(zs, zs[1:]): ropeline((X, 1.0, a), (X, 1.0, b), .12, .021, seed=142); ropeline((X, .52, a), (X, .52, b), .09, .018, seed=143)
    x = sg * 6.28; crate(x, 0, -1.95, .55, .48, .50, pt, 150 + sg, .12); crate(x + sg * .02, .48, -1.98, .44, .40, .42, pt, 155 + sg, -.22); crate(x - sg * .05, .88, -1.96, .32, .27, .30, pt, 160 + sg, .35); s.partinfo[pt] = dict(pivot=[x + sg * .28, 0, -1.95])
    beam((X, -3.2, -2.6), (X, -.2, -2.4), .18, seed=170); beam((X - sg * .9, -2.6, -2.7), (X, -.4, -2.4), .10, seed=171, col=OLD)
    # a rope bridge that leads off
    for j in range(16): t = j / 15; xx = X + sg * (.35 + t * 5.5); yy = -.10 - .9 * 4 * t * (1 - t) * .5 + t * .4; s.add(box(Place((xx, yy, -.3), rot((0, 0, 1), 0)), (.26, .05, 1.5), 4, 14, 2), (lambda j: lambda c: (lambda k: (k.tint(float(.7 + .5 * rnd(j, 6)), 1), k)[1])(wood(c, '#8f7352', seed=j % 6)))(j), wrap=True, dens=.4)
    for zz in (-1.05, .45):
        for h in (0, .9): s.add(loft([(X, .05 + h, zz), (X + sg * 1.7, -.32 + h * .9, zz), (X + sg * 3.2, -.42 + h * .9, zz), (X + sg * 5.8, .30 + h, zz)], .022, nu=6, nv=14), lambda c: rope(c, ROPE, .03, 172), wrap=True, dens=.4)

# ================= far: the gorge at first light =================
F = s.far; q = np.random.default_rng(21); DN = v3(0, 0, 0)
def strata(c, col='#8a6f5c', seed=200):
    y = c.P[..., 1] + 1.4 * fbm(c.P, .10, 4, seed); l = np.sin(y * 1.9) * .5 + np.sin(y * 4.7 + 1) * .3 + np.sin(y * 11) * .15; k = stone(c, col, seed=seed, scale=.35, rough=.95); k.tint((.86 + .22 * l).astype(np.float32), 1); f = fbm(np.stack([c.P[..., 0] * .8, c.P[..., 1] * .16, c.P[..., 2] * .8], -1), 1, 6, seed + 1, ridged=True); k.tint((.55 + .75 * f).astype(np.float32), 1); k.h += l * .12 + f * .5; gr = ss(.55, .85, c.N[..., 1] + .35 * fbm(c.P, .35, 4, seed + 2)); k.over(M(c, shade(rgb('#5d6a45'), .6 + .9 * (.5 + fbm(c.P, 1.5, 4, seed + 3))), .1, .95), gr); return k
def cliff(P, D): p = P.astype(np.float32); led = np.round(p[..., 1] / 3.4) * 3.4 - p[..., 1]; n = fbm(np.stack([p[..., 0] * .10, p[..., 1] * .03, p[..., 2] * .10], -1), 1, 6, 8, ridged=True); return P + v3(1, 0, 1) * D * ((n - .4) * 6 + led * .35 + fbm(p, .4, 4, 9) * .9)[..., None]
CL = [(-27, -10, -30, 13, 26), (28, -12, -32, 14, 27), (-38, -8, -58, 18, 30), (40, -9, -62, 20, 32), (-17, -18, -62, 9, 27), (17, -20, -78, 10, 30), (-62, -9, -36, 24, 32), (66, -11, -40, 25, 34), (-84, -8, -74, 30, 36), (92, -9, -80, 32, 40), (-52, -6, -92, 26, 34), (56, -8, -98, 28, 36), (-9, -24, -112, 13, 32), (26, -22, -124, 16, 36), (-34, -20, -135, 20, 40)]
for i, (x, y, z, r, h) in enumerate(CL): F.add(loft([(x, y - h * .8, z), (x, y, z), (x + r * .08, y + h * .45, z), (x + r * .12, y + h * .56, z)], [(0, r * 1.25), (.55, r), (.93, r * .82), (1, r * .3)], nu=44, nv=34, power=2.8) if False else ball((x, y, z), (r, h * .62, r * .9), 44, 34, cliff), (lambda i: lambda c: strata(c, ['#8f715b', '#85705f', '#7d6c60'][i % 3], 200 + i * 5))(i), 'x', wrap=True, dens=(.26 if i < 2 else .14 if i < 6 else .07 if i < 8 else .05))
def frame(x, z, h, w, y0, seed):       # timber towers with lamps
    b = lambda p, r, t=.30: beam(p, r, t, part='x', seed=seed, m=F, dens=.22, ends=False, col='#7a6046')
    for sx in (-1, 1):
        for sz in (-1, 1): b((x + sx * w, y0, z + sz * w), (x + sx * w * .72, y0 + h, z + sz * w * .72), .42)
    n = int(h / 4)
    for j in range(n): y = y0 + (j + .5) * h / n; k = 1 - .28 * (j + .5) / n; b((x - w * k, y, z + w * k), (x + w * k, y, z + w * k)); b((x - w * k, y, z - w * k), (x + w * k, y, z - w * k)); b((x - w * k, y - h / n * .5, z + w * k), (x + w * k, y + h / n * .4, z + w * k), .2); b((x + w * k, y, z + w * k), (x + w * k, y, z - w * k)); F.add(box(Place((x, y + .2, z), np.eye(3)), (w * 2.4 * k, .22, w * 2.4 * k), 5, 14), lambda c: planks(c, '#8a6b4a', .35, seed), 'x', wrap=True, dens=.25) if j % 2 else None
    F.add(ball((x + w * .6, y0 + h * .62, z + w * 1.1), (.22, .34, .22), 8, 6), lambda c: plain(c, '#ffc477', .5, glow=1.0), 'x', wrap=True, dens=.4); s.lamp((x + w * .6, y0 + h * .62, z + w * 1.4), LAN, 190, .3, far=True)
frame(-12.5, -24, 22, 1.7, -14, 220); frame(13.5, -27, 24, 1.8, -14, 230); frame(-5.5, -52, 24, 1.8, -18, 240); frame(9, -58, 27, 2.0, -20, 250)
def cable(a, b, sag, r=.07, hang=0, seed=1):
    a, b = v3(*a), v3(*b); pts = [a + (b - a) * t + v3(0, -sag * 4 * t * (1 - t), 0) for t in np.linspace(0, 1, 13)]; F.add(loft(pts, r, nu=5, nv=30), lambda c: rope(c, '#7d684c', .2), 'x', wrap=True, dens=.12)
    for j in range(hang):
        t = (j + .8) / (hang + .6); p = a + (b - a) * t + v3(0, -sag * 4 * t * (1 - t), 0); l = 2.6 + 1.6 * rnd(j, seed); w = 1.5 + .7 * rnd(j, seed + 1)
        for sx in (-1, 1): F.add(loft([p + v3(sx * w * .3, 0, 0), p + v3(sx * w, -l, 0)], .045, nu=4, nv=2), lambda c: rope(c, '#7d684c', .2), 'x', wrap=True, dens=.15)
        F.add(box(Place(p + v3(0, -l, 0), np.eye(3)), (w * 2.2, .20, 1.3), 5, 14), lambda c: planks(c, '#8a6b4a', .3, seed + j), 'x', wrap=True, dens=.3)
cable((-12.5, 7.6, -24), (13.5, 9.4, -27), 3.0, .07, 4, 300); cable((-22, 6, -30), (-12.5, 7.6, -24), 1.2); cable((13.5, 9.4, -27), (23, 8, -32), 1.0); cable((-5.5, 5.6, -52), (9, 6.6, -58), 2.0, .09, 3, 310); cable((-20, 7, -60), (-5.5, 5.6, -52), 1.5, .09)
for i in range(84): k = CL[i % 8]; a = q.uniform(0, PI); x, z = k[0] + np.cos(a) * k[3] * .5 * q.uniform(.3, 1), k[2] + np.sin(a) * k[3] * .45; y = k[1] + k[4] * .60; h = q.uniform(2.5, 5); F.add(loft([(x, y, z), (x, y + h, z)], [(0, h * .035), (1, .01)], nu=6, nv=4), lambda c: plain(c, '#4a3b2c', .9), 'x', wrap=True, dens=.12); [s.leaf((x, y + h * (.18 + j * .13), z), (h * .24 * (1.0 - j * .13), h * .07, h * .24 * (1.0 - j * .13)), 420, h * .034, ['#4d6142', '#64764a', '#3d5238'], i * 11 + j, 'needle', gap=.2, up=.7) for j in range(7)]
for i in range(96): k = CL[i % 6]; a = q.uniform(.1, PI - .1); s.leaf((k[0] + np.cos(a) * k[3] * .86, k[1] + k[4] * q.uniform(.1, .5), k[2] + np.sin(a) * k[3] * .80), (q.uniform(1.0, 2.4), q.uniform(.6, 1.2), 1.4), 900, .13, [['#5f7340', '#7b8a4a', '#8d8140'], ['#4d6142', '#5d7446', '#6e7c3f'], ['#8d6a35', '#a3823f', '#6e6a36']][i % 3], 900 + i, gap=.4)
SUN = unit(v3(-.30, .060, -1)).astype(np.float32)
def sky(d):
    y = np.clip(d[..., 1:2], -.2, 1); m = np.clip(d @ SUN, 0, 1)[..., None]; an = np.arccos(np.clip(m, 0, 1)); low = np.array([1.05, .56, .30], np.float32); mid = np.array([.58, .50, .42], np.float32); top = np.array([.12, .235, .33], np.float32); t1 = ss(0, .22, y); t2 = ss(.12, .62, y); out = low * (1 - t1) + mid * t1; out = out * (1 - t2) + top * t2; out = out * (.72 + .55 * np.exp(-an * 2.2))
    c = clouds(d, 2.2, 6, warp=1.0); cov = ss(.50, .74, c)[..., None] * ss(.02, .12, y); edge = ss(.50, .60, c)[..., None] * (1 - ss(.60, .78, c)[..., None]); cl = np.array([.42, .33, .32], np.float32) + np.array([1.1, .55, .28], np.float32) * (edge * (.35 + 1.1 * np.exp(-an * 2.4)) + .25 * np.exp(-an * 3)); out = out * (1 - cov * .75) + cl * cov * .75; return (out * .85 + (np.exp(-an * 7) * .5) * np.array([1.0, .62, .34], np.float32)).astype(np.float32)
s.sky = sky
def haze(d):
    w = np.exp(-2.6 * np.arccos(np.clip(d @ SUN, 0, 1)))[..., None]; return (np.array([.27, .335, .355], np.float32) * (1 - w) + np.array([1.02, .60, .36], np.float32) * w) * (1 - .25 * ss(.0, .5, d[..., 1]))[..., None]
s.fog = (haze, 14, .0115)
for x, y, z in ((-20, 26, -10), (26, 22, -14)): s.lamp((x, y, z), (.62, .74, .95), 5200, 4, far=True)
if __name__ == '__main__': s.build(farsize=3072)
