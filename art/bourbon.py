"""Bourbon: an old hermit the forest has started to keep. Bald freckled head, a green stone in his brow, a beard to the belt, moss and mushrooms on his back, fists of packed earth."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

WOOL, DARK, BEARD, SKIN, EARTH, MOSS = '#5d4330', '#3a2a20', '#d9d4c6', '#d8a27c', '#5a4a3a', '#4f6a2a'
m = Model('bourbon'); b = Body(m, hipY=.735, headY=1.262, neckY=1.215, chestY=.995, spineY=.850, shY=1.140, shW=.285, thigh=.318, shin=.306, ankle=.095, foot=.140, limb=1.12, arm=1.22, chest=1.12, belly=1.30, hand=2.25, boot=1.22, headR=.300, hipW=.125, headUp=.215, upper=.262, fore=.262)
S = b.S; hc = b.hc

def brow_(P, D):
    P = P.copy(); y, z = D[..., 1], D[..., 2]; f = D[..., 0] > 0
    P[..., 0] += .016 * np.exp(-((y - (.20 + .10 * np.abs(z))) / .09) ** 2) * f * ss(.95, .5, np.abs(z)); P[..., 0] += .012 * np.exp(-((y + .30) / .16) ** 2 - ((np.abs(z) - .50) / .20) ** 2) * f
    return P
def face(c):
    k = skin(c, SKIN, seed=3, freckles=1.0, age=.20, rough=.42); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1))
    for i, e0 in enumerate((.42, .53, .64)): w = np.abs(el - e0 - .025 * np.cos(az * 3 + i)) ; w = w + .010 * fbm(c.P, 22, 3, 60 + i); g = ss(.034, .002, w) ** 1.6 * ss(.86, .30, np.abs(az) + .10 * i); k.tint(np.array([.70, .53, .46], np.float32), g * .55); k.h -= g * .0036
    for z in (-1, 1):
        r = np.hypot((az - z * .42) / .22, (el - .02) / .17); k.tint(np.array([.74, .54, .48], np.float32), np.exp(-r * r) * .75)
        for q in range(3): a = az * z - .74 - .02 * q; w = np.abs((el - .02) - (q - 1) * .7 * (a + .02)); k.tint(np.array([.62, .45, .38], np.float32), ss(.010, .002, w) * ss(-.02, .02, a) * ss(.22, .12, a) * .8)
    k.tint(np.array([1.0, .74, .66], np.float32), np.exp(-np.hypot((az) / .20, (el + .16) / .13) ** 2) * .55)
    f1, _, cid = voronoi(c.P, 24, 8); k.paint(rgb('#8a5a3c'), ss(.20, .13, f1) * (cid > .62) * ss(.3, .8, el) * .55)
    k.over(M(c, rgb(MOSS) * np.ones(c.x.shape + (3,)), .001, .95), ss(.52, .62, fbm(c.P, 16, 4, 9)) * ss(.2, .9, el) * (d[..., 0] < .1) * .9, .002)
    return k
b.head(face, deform=brow_, dens=1.35)
b.nose(lambda c: skin(c, '#cf8d68', seed=4, freckles=.6, age=.1), r=.036, el=-.17, out=.010)
b.ears(lambda c: skin(c, '#cf946c', seed=5, age=.15), az=1.55, el=-.05, r=.062)
wh = lambda s, col=BEARD: (lambda c: (lambda k: (k.tint(np.array([.72, .66, .52], np.float32), ss(.35, .0, c.v) * .5), k)[1])(hair(c, rgb(col), rgb('#fffdf4'), .0040, s, .62, .026)))
b.eyes(az=.36, el=-.02, tall=.030, wide=.0185, deep=.014)
for z in (-1, 1):       # brows like two white moths
    k = 'R' if z > 0 else 'L'; p, _ = b.onhead(z * .40, .16, .012); m.bone('brow' + k, 'head', p)
    for j, (e0, w, L) in enumerate(((.15, .022, .0), (.20, .020, .05), (.11, .015, -.03))):
        q = [b.onhead(z * a, e, l)[0] for a, e, l in ((.10, e0 - .02, .012), (.30, e0 + .07, .026), (.56, e0 + .04, .030), (.80 + L, e0 - .10, .034), (.90 + L, e0 - .24, .040))]
        lock(m, q, [(0, .008), (.3, w), (.7, w * .9), (1, .001)], [(0, .008), (.4, .014), (1, .001)], wh(10 + j), 'brow' + k, center=hc, nu=9, nv=10, dens=1.0, name='brow')
b.neck(lambda c: skin(c, SKIN, seed=6, age=.2), r=.074)
# the stone in his brow: a green spiral set in old gold
p, d = b.onhead(0, .46, .004); F = Place(p, axes(x=d, y=(0, 1, 0)))
def gem(c):
    y = c.P @ F.R[:, 1] - p @ F.R[:, 1]; z = c.P @ F.R[:, 2] - p @ F.R[:, 2]; r = np.hypot(y, z); a = np.arctan2(y, z); sp = np.abs(((r / .0095 - a / TAU) % 1) - .5)
    k = M(c, shade(rgb('#2f8f3c'), .7 + .6 * fbm(c.P, 60, 3, 11)), 0, .12, 0, .35, 0); g = ss(.34, .46, sp); k.over(M(c, rgb('#c9ff9a') * np.ones(c.x.shape + (3,)), -.0010, .2, 0, .95, 0), g); return k
m.add(F(ball((0, 0, 0), (.014, .034, .030), 18, 12)), gem, 'head', wrap=True, dens=1.6, name='gem')
rg = np.array([(.0, np.cos(a) * .036, np.sin(a) * .032) for a in np.linspace(0, TAU, 25)]); rg[-1] = rg[0]; m.add(F(loft_closed(rg, .0062, nu=8, up=(1, 0, 0))), lambda c: gold(c, .5, 12, .38), 'head', wrap=True, dens=1.0, name='bezel')
# moustache, beard: many locks, gathered in a bronze clasp
bx = lambda a, e, l=.012: b.onhead(a, e, l)[0]
for z in (-1, 1):
    lock(m, [bx(z * .03, -.26, .012), bx(z * .22, -.32, .030), bx(z * .48, -.46, .040), bx(z * .62, -.68, .046), bx(z * .66, -.86, .050)], [(0, .008), (.3, .026), (.7, .020), (1, .001)], [(0, .008), (.3, .018), (1, .001)], wh(20), 'head', center=hc, nu=11, nv=13, dens=1.1, name='tash')
for i, a in enumerate(np.linspace(-1.36, 1.36, 14)):       # a shorter row under it, so no skin shows between
    e = -.25 - .26 * np.cos(a * 1.1); L = .10 + .07 * np.cos(a * 1.2); q0 = bx(a, e, -.004); q1 = bx(a, e - .22, .014); lock(m, [q0, q1, q1 + v3(-.008, -L * .5, -np.sin(a) * .022), q1 + v3(-.028, -L, -np.sin(a) * .055)], [(0, .024), (.4, .046), (.8, .030), (1, .003)], [(0, .010), (.4, .020), (1, .002)], wh(70 + i, '#d6cfbd'), 'head', center=hc - v3(.0, .12, 0), nu=9, nv=9, dens=.8, name='jaw')
rw = np.linspace(-1.30, 1.30, 13)
for i, a in enumerate(rw):       # along the jaw
    e = -.20 - .30 * np.cos(a * 1.1); L = .16 + .10 * np.cos(a * 1.2); q0 = bx(a, e, .006); q1 = bx(a, e - .24, .034); lock(m, [q0, q1, q1 + v3(-.01 + .012 * np.cos(a), -L * .5, -np.sin(a) * .030), q1 + v3(-.035, -L, -np.sin(a) * .070)], [(0, .020), (.4, .042), (.8, .026), (1, .002)], [(0, .010), (.4, .022), (1, .002)], wh(30 + i), 'head', center=hc - v3(.0, .12, 0), nu=11, nv=11, dens=1.0, name='jaw')
c0 = hc + v3(.205, -.235, 0)
for i, (dz, dx, w, L) in enumerate(((0, .0, .075, .50), (.050, -.024, .058, .40), (-.050, -.024, .058, .42), (.026, .022, .048, .46), (-.026, .022, .046, .36), (0, -.05, .080, .44))):
    q = [c0 + v3(dx - .02, .075, dz * 1.25), c0 + v3(dx + .024, -.02, dz * 1.3), c0 + v3(dx * .6 + .030, -.02 - L * .40, dz * .9), c0 + v3(dx * .3 + .025, -.02 - L * .72, dz * .45), c0 + v3(dx * .5 + .030, -.02 - L, dz * 1.1)]
    swing(m, f'bd{i}', 'head', q, [(0, .030), (.25, w), (.55, w * .72), (.72, w * .36), (.86, w * .48), (1, .003)], [(0, .012), (.3, .034), (.7, .020), (1, .003)], wh(50 + i), segs=4, normal=(1, 0, 0), nu=13, nv=18, dens=1.0, stiff=.34, damp=.09, rad=.05, wind=.6)
q = c0 + v3(.026, -.02 - .355, 0); m.add(Place(q)(lathe([(.030, .024), (.038, .022), (.041, .010), (.039, 0), (.041, -.010), (.038, -.022), (.030, -.024)], 18, 10)), lambda c: (lambda k: (seam(k, np.abs(((c.u * 9 + c.v * 2) % 1) - .5) * .02, .002, .0014, .4), k)[1])(gold(c, .6, 60, .42, '#a9763a')), 'bd0_3', wrap=True, dens=1.1, name='clasp')

# --- robe of thick brown wool, open over an undershirt, a rope for a belt
def wool(c, s=70, base=WOOL):
    k = cloth(c, rgb(base), .0072, 'canvas', soft=.6, wear=.45, seed=s, fold=.0030, folddir=(5, 7)); f = fbm(c.P, 120, 3, s + 1); k.h += f * .0011; k.tint(1.25, ss(.25, .6, f) * .45); return k
def robe(c):
    k = wool(c); az = np.arctan2(c.P[..., 2], c.P[..., 0]); y = c.P[..., 1]
    op = np.abs(c.P[..., 2] - .012) - (y - .93) * .52; fr = (c.P[..., 0] > 0) & (y > .93); k.over(cloth(c, rgb('#a4937a'), .0056, 'canvas', wear=.5, seed=72, fold=.003), ss(.004, -.004, op) * fr, -.004)
    e = np.abs(op - .016) * .8; k.over(wool(c, 73, '#46503a'), ss(.017, .015, e) * fr, .004); stitches(k, c, e - .012, y, '#b9a67e', .016, .010, .0020)
    for (a0, y0, w, h, s) in ((.95, .93, .070, .060, 74), (-1.25, .99, .058, .070, 75), (2.4, .96, .080, .070, 76)):
        x = np.angle(np.exp(1j * (az - a0))) * .19; q = np.maximum(np.abs(x) - w / 2, np.abs(y - y0 - x * .2) - h / 2); k.over(cloth(c, rgb('#6e5a3c' if s != 75 else '#584a52'), .0055, 'canvas', seed=s), ss(.002, -.002, q), .002); stitches(k, c, q + .006, x + y, '#c9b88c', .013, .008, .0018)
    g = ss(.40, .60, fbm(c.P, 13, 4, 77) + .5 * ss(1.02, 1.20, y) * (np.abs(az) > 1.2)); moss(k, c, g * .9, 78); return grime(k, c, .45, seed=79)
b.torso(robe, .012, dens=1.0, belly=.10, w=[(0, .100), (.09, .170), (.2, .255), (.34, .258), (.55, .238), (.70, .228), (.86, .226), (1, .214)], d=[(0, .090), (.09, .130), (.2, .158), (.36, .176), (.55, .190), (.70, .194), (.86, .184), (1, .170)])
rgp = [b.onbody(.838, a, .018)[0] for a in np.linspace(-PI, PI, 41)]
for j, dy in enumerate((0, .030, -.012)): ropetube(m, np.array([p + v3(0, dy + .006 * np.sin(i * .9 + j), 0) for i, p in enumerate(rgp)]), .0155, b.tor, '#9a7b4c', .036, nu=9, closed=True, seed=80 + j)
kp = b.onbody(.845, .30, .040)[0]; m.add(ball(kp, (.034, .040, .042), 14, 10, lambda P, D: P * (1 + .13 * np.sin(D[..., 1:2] * 8 + D[..., 2:3] * 6))), lambda c: rope(c, '#9a7b4c', .034, 83), 'hips', wrap=True, name='knot')
for i, (dz, L) in enumerate(((-.020, .30), (.022, .23))):
    pts = [kp + v3(.012, -.02 - L * t, dz * (1 + t)) for t in (0, .33, .66, 1)]; nm = m.chain(f'rb{i}', 'hips', pts, stiff=.06, damp=.06, rad=.03)
    m.add(loft(pts, .0140, nu=8, nv=12, capb=.012), lambda c: rope(c, '#9a7b4c', .034, 84), (lambda P, U, V, nm=nm: {n: np.clip(1 - np.abs(V * 3 - j), 0, 1) for j, n in enumerate(nm)}), wrap=True, dens=.9, name='end'); m.add(Place(pts[-1])(lathe([(0, .006), (.018, .002), (.022, -.014), (.017, -.026), (.026, -.060), (0, -.056)], 12, 9)), lambda c: rope(c, '#8a6c42', .02, 85), nm[-1], wrap=True, dens=.9, name='fray')
# a gourd and a pouch at his side
F = Place(b.onbody(.80, -1.25, .055)[0]); m.add(F(lathe([(0, .092), (.010, .090), (.012, .070), (.022, .056), (.028, .040), (.020, .020), (.040, -.006), (.050, -.036), (.040, -.062), (0, -.074)], 18, 18)), lambda c: wood(c, '#a5703a', 40, 86, .45), 'hips', wrap=True, dens=1.0, name='gourd'); ropetube(m, [F(v3(.022, .020, 0)), F(v3(0, .030, .024)), F(v3(-.02, .05, .0)), F(v3(0, .10, 0))], .006, 'hips', '#7a5f3a', .02)

# robe skirts: heavy wool to the shin, in five falls
def sk(a0, a1, L, ph):
    def f(U, V):
        a = lerp(a0, a1, U); r = 1 + .16 * V ** .8; w = np.sin(U * PI * 4 + ph) * .016 * V; y = .835 - V * (L + .016 * np.sin(U * 19 + ph) * V ** 3)
        return np.stack([np.cos(a) * (.196 * r + w), y, np.sin(a) * (.226 * r + w)], -1)
    return f
def skp(c):
    k = wool(c, 90); hem = c.h - c.y; e = np.minimum(c.px, c.pw - c.px); k.over(wool(c, 91, '#46503a'), ss(.040, .037, hem), .003); stitches(k, c, hem - .034, c.px, '#b9a67e', .016, .010, .0020); stitches(k, c, e - .010, c.y, '#8f7c58', .016, .010, .0018)
    k.over(wool(c, 92, '#3b2c22'), c.side); moss(k, c, ss(.42, .62, fbm(c.P, 12, 4, 93) + .20 * ss(.5, 1, c.v)) * .85, 94); return grime(k, c, .6, up=1 - c.v, col='#2a2016', seed=95)
for i, (a0, a1, L) in enumerate(((.20, 1.38, .46), (1.30, 2.62, .50), (2.52, 3.76, .52), (-2.62, -1.30, .50), (-1.38, -.20, .46))):
    fn = sk(a0, a1, L, i * 1.7); wt = m.cloth(f'rs{i}', 'hips', fn, 3, 4, stiff=.10, damp=.09, rad=.028, wind=.5); P, pu, sd = panel(fn, 14, 13, .016); m.add(P, skp, wt, wrap=True, pu=pu, side=sd, dens=.85, name=f'robe{i}')

# --- what grows on his back: a hump of moss, ferns, mushrooms, a stone
def hump(P, D):
    P = P.copy(); n = fbm(P * 1.0, 14, 3, 100); return P * (1 + .10 * n[..., None])
hp = v3(-.150, 1.110, .0); m.add(ball(hp, (.128, .150, .262), 28, 20, hump), lambda c: moss(M(c, shade(rgb('#3a3022'), .8 + .4 * fbm(c.P, 30, 3, 101)), .001 * fbm(c.P, 60, 3, 102), .95), c, np.clip(.95 + 1.3 * fbm(c.P, 14, 4, 103), 0, 1), 104) or M(c, rgb(MOSS) * np.ones(c.x.shape + (3,)), 0, .9), 'chest', wrap=True, dens=.95, name='hump')
def mush(p, d, h, r, cap_='#a3402a', spots=True, s=0):
    F = Place(p, axes(y=unit(d), x=(1, 0, 0) if abs(unit(d)[0]) < .9 else (0, 0, 1)))
    m.add(F(loft([(0, -.02, 0), (.004, h * .5, .002), (0, h, 0)], [(0, r * .34), (.5, r * .24), (1, r * .26)], nu=9, nv=7)), lambda c: M(c, shade(rgb('#d8cbb0'), .8 + .4 * fbm(c.P, 60, 3, 110 + s)), .0006 * np.sin(c.x * 900), .8, 0, 0, .6), 'chest', wrap=True, dens=.8, name='stem')
    def cp(c):
        k = M(c, shade(rgb(cap_), .75 + .5 * fbm(c.P, 40, 3, 111 + s)), 0, .42, 0, 0, .5); k.over(M(c, rgb('#cdbb98') * (.6 + .4 * np.abs(np.sin(c.u * TAU * 22)))[..., None], .001 * np.sin(c.u * TAU * 22), .8, 0, .06, .6), ss(.56, .60, c.v))
        if spots: f1, _, cid = voronoi(c.P, 1.3 / r, 112 + s); k.over(M(c, rgb('#efe4c8') * np.ones(c.x.shape + (3,)), .001, .8), ss(.30, .24, f1) * (cid > .3) * ss(.54, .50, c.v), .002)
        return k
    m.add(F(lathe([(0, h + r * .62), (r * .5, h + r * .52), (r * .92, h + r * .18), (r, h - .002), (r * .93, h - r * .06), (r * .5, h + r * .08), (0, h + r * .10)], 18, 14)), cp, 'chest', wrap=True, dens=1.1, name='cap_')
for i, (a, e, h, r, col, sp) in enumerate(((.95, .52, .046, .044, '#a3402a', 1), (.50, .62, .034, .030, '#a3402a', 1), (-.8, .55, .042, .038, '#b88a4e', 0), (-1.15, .40, .030, .026, '#b88a4e', 0), (1.35, .30, .030, .024, '#a3402a', 1), (-.2, .30, .030, .028, '#b88a4e', 0))):
    d = v3(-np.cos(e) * np.cos(a), np.sin(e), np.cos(e) * np.sin(a)); mush(hp + d * np.array([.126, .147, .257]), unit(d + v3(-.25, .28, 0)), h * 1.35, r * 1.4, col, sp, i)
def frond(p, d, L, w, s):
    d = unit(d); side = unit(np.cross(d, (0, 1.0, 0)) + 1e-6); up_ = unit(np.cross(side, d)); n = 9
    path = [p + d * L * t + up_ * (.40 * L * np.sin(t * PI * .62) - .30 * L * t * t) for t in np.linspace(0, 1, 7)]; C = spline(np.array(path), np.linspace(0, 1, n + 1)); grn = lambda c: M(c, shade(rgb('#5a7f30'), .75 + .5 * fbm(c.P, 50, 2, 120 + s)), .0006 * np.abs(np.sin(c.v * 40)), .7, 0, 0, .4)
    m.add(loft(path, [(0, .0045), (1, .0012)], nu=5, nv=8), grn, 'chest', wrap=True, dens=.5, name='rib')
    for i in range(1, n):
        T = unit(C[i + 1] - C[i - 1]); s2 = unit(np.cross(T, up_)); l = w * np.sin(PI * (.12 + .80 * i / n)) ** .8
        for z in (-1, 1): plume(m, C[i], s2 * z + T * .55, np.cross(s2, T) + v3(0, .2, 0), l, l * .30, 'chest', grn, bend=-.18, nu=2, nv=3, dens=.7, t=.0018)
for i, (z, dx, L) in enumerate(((.16, -.6, .24), (-.13, -.8, .26), (.03, -1.0, .22), (-.20, -.2, .19))): frond(hp + v3(-.095, .050, z * 1.15), v3(dx - .7, .30, z * 4.2), L * 1.2, .105, i)
m.add(ball(hp + v3(.012, .088, .115), (.050, .046, .062), 14, 10, lambda P, D: P * (1 + .16 * fbm(P, 22, 3, 125)[..., None])), lambda c: stone(c, '#77736a', 126, .5), 'chest', wrap=True, dens=1.0, name='rock')

# --- arms: wide wool sleeves, then earth: forearms and hands packed in clay and stone
def slv(c):
    k = wool(c, 130); e = c.h - c.y; k.over(wool(c, 131, '#46503a'), ss(.030, .027, e), .003); stitches(k, c, e - .024, c.x, '#b9a67e', .016, .010, .002); moss(k, c, ss(.48, .66, fbm(c.P, 13, 4, 132)) * .8, 133); return grime(k, c, .4, seed=134)
def earth(c, s=140):
    f1, f2, cid = voronoi(c.P, 15, s); cr = f2 - f1; f = fbm(c.P, 26, 4, s + 1); k = M(c, shade(rgb(EARTH), .72 + .34 * cid + .40 * f), .0040 * ss(.0, .16, cr) + .0022 * f, .90, 0, 0, .0); k.tint(np.array([.34, .28, .24], np.float32), ss(.10, .0, cr) * .9)
    q = ss(.62, .72, cid); k.over(stone(c, '#8a8478', s + 2), q * ss(.05, .10, cr), .0025); k.glow += ss(.045, .0, cr) * ss(.30, .55, fbm(c.P, 9, 3, s + 3) + .1) * .55; k.paint(rgb('#7fd04a'), ss(.045, .0, cr) * ss(.30, .55, fbm(c.P, 9, 3, s + 3) + .1) * .9)
    moss(k, c, ss(.50, .68, fbm(c.P, 11, 4, s + 4) + .15 * unit(c.P - c.P.mean((0, 1)))[..., 1]) * .9, s + 5); return k
for k in 'RL':
    s = 0 if k == 'R' else 40
    b.sleeve(k, slv, -.36, 1.02, [(-.36, .074), (0, .104), (.4, .098), (.8, .104), (1.02, .122)], nu=20, nv=14, prof=wrinkle(.05, 4, 1 + s, .7))
    b.sleeve(k, lambda c, s=s: earth(c, 140 + s), .82, 2.02, [(.82, .058), (1.05, .078), (1.45, .094), (1.8, .088), (2.02, .070)], nu=20, nv=14, dens=1.1, prof=lambda U, V, s=s: 1 + .07 * np.sin(U * TAU * 3 + V * 7 + s) * np.sin(V * 9 + s), name='earth')
    b.glove(k, lambda c, s=s: earth(c, 150 + s), lambda c, s=s: earth(c, 154 + s), fat=1.18, dens=.95)
    at = b.hand[k]['at']; Y = b.hand[k]['Y']; X = b.hand[k]['X']; T = b.hand[k]['T']
    for i, t in enumerate((.038, .013, -.013, -.036)):       # stones over the knuckles
        m.add(ball(at(.090, .022, t), (.034, .030, .032), 12, 8, lambda P, D, i=i: P * (1 + .20 * fbm(P + i, 26, 3, 160)[..., None])), lambda c, i=i: stone(c, '#8d877a', 161 + i, .25), 'hand' + k, wrap=True, dens=.95, name='knuckle')
    A = b.arm[k]
    for i, (t, a, r) in enumerate(((.30, .4, .046), (.55, 2.3, .040), (.62, -.7, .034), (.82, 1.2, .036))):
        q = A[1] + (A[2] - A[1]) * t + (Y * np.cos(a) + T * np.sin(a)) * .092; m.add(ball(q, (r, r * .85, r), 12, 8, lambda P, D, i=i: P * (1 + .22 * fbm(P + i * 3, 24, 3, 165)[..., None])), lambda c, i=i: stone(c, '#7e786c', 166 + i, .6), 'fore' + k, wrap=True, dens=.9, name='boulder')

# --- legs: wool wraps and stone-toed sandals
def legwrap(c):
    t = c.y / .030 + c.u; i = np.floor(t); f = t - i; k = cloth(c, rgb('#7d6b50'), .0055, 'canvas', wear=.5, seed=170); k.tint(1 - .5 * ss(.80, 1, f)); k.h += .0045 * f; return grime(k, c, .5, seed=171)
for k in 'RL':
    b.limb(k, lambda c: wool(c, 172, DARK), -.15, 1.05, [(-.15, .110), (.3, .112), (.7, .096), (1.05, .086)], nu=16, nv=10)
    b.limb(k, legwrap, .92, 2.02, [(.92, .084), (1.35, .082), (2.02, .060)], nu=18, nv=12, name='wrap')
    b.boot(k, lambda c: skin(c, '#c89470', seed=173, age=.2), sole=lambda c: leather(c, rgb('#4a3524'), .010, .6, 174), top=.13, r=.058, width=.066, toe=.92)
    A = b.leg[k][2]; z = 1 if k == 'R' else -1; yaw = z * .13; dx = v3(np.cos(yaw), 0, np.sin(yaw)); dz = v3(-np.sin(yaw), 0, np.cos(yaw)); B = S['boot']; tl = S['foot'] * .92 * B
    toe = v3(A[0], 0, A[2]) + dx * (tl + .012)
    m.add(ball(toe + v3(0, .050, 0), (.074, .054, .088), 16, 12, lambda P, D: P * (1 + .12 * fbm(P, 20, 3, 175)[..., None])), lambda c: stone(c, '#7f7a6f', 176, .35), 'toe' + k, wrap=True, dens=1.05, name='toecap')
    for i, (t, h) in enumerate(((.30, .115), (.58, .098))):
        o = v3(A[0], 0, A[2]) + dx * tl * t; q = [o + dz * .086 + v3(0, .022, 0), o + dz * .074 + v3(0, h * .75, 0), o + v3(0, h, 0) + dx * .01, o - dz * .074 + v3(0, h * .75, 0), o - dz * .086 + v3(0, .022, 0)]; m.add(loft(q, .017, .0065, nu=8, nv=14, up=dx, power=3), lambda c: stitches(leather(c, rgb('#5d4029'), .007, .6, 177), c, c.x - c.w * .25, c.y, '#c9b88c', .013, .008, .0016), 'foot' + k, wrap=True, dens=.9, name='strap')
    rgk = [A + v3(np.cos(a) * .068, .028, np.sin(a) * .068) for a in np.linspace(0, TAU, 17)]; rgk[-1] = rgk[0]; m.add(loft_closed(np.array(rgk), .014, .006, nu=8, power=3), lambda c: leather(c, rgb('#5d4029'), .007, .6, 178), 'shin' + k, wrap=True, dens=.8, name='anklestrap')
m.meta['wpn'] = dict()
m.build(size=int(os.environ.get('SIZE', 2048)))
