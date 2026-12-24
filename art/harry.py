"""Harry the Angler: a yellow sou'wester with a lamp on it, cracked oilskins, a grey beard full of salt, green waders, a long rod and a lantern."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

OIL, OILD, GREEN, RED, GREY, SKIN = '#b8862a', '#7a5618', '#2f4334', '#ab2a22', '#a8a69f', '#ecb492'
m = Model('harry'); b = Body(m, hipY=.790, headY=1.258, neckY=1.210, chestY=1.012, spineY=.892, shY=1.150, shW=.212, thigh=.346, shin=.330, limb=1.04, arm=1.04, chest=1.06, belly=1.12, hand=1.10, boot=1.20, headR=.268, hipW=.112, headUp=.212)
S = b.S; hc = b.hc
def face(c):
    k = skin(c, SKIN, seed=3, age=.24); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1)); k.tint(np.array([.74, .62, .56], np.float32), ss(.08, .32, el) * .8)
    for z in (-1, 1):
        k.tint(np.array([1.02, .62, .55], np.float32), np.exp(-np.hypot((az - z * .60) / .24, (el + .20) / .14) ** 2) * .65)
        for q in range(3): a = az * z - .72 - .03 * q; w = np.abs((el + .0) - (q - 1) * .75 * a); k.tint(np.array([.62, .45, .38], np.float32), ss(.010, .002, w) * ss(-.02, .02, a) * ss(.24, .12, a) * .5); k.h -= ss(.010, .002, w) * ss(-.02, .02, a) * ss(.24, .12, a) * .001
    return k
b.head(face, dens=1.35); b.nose(lambda c: skin(c, '#d07f62', seed=4), r=.034, el=-.16, out=.010); b.ears(lambda c: skin(c, '#d4947a', seed=5), az=1.55, el=-.12, r=.046)
gh = lambda s, hi='#f1eee4': (lambda c: hair(c, rgb(GREY), rgb(hi), .0038, s, .62, .024))
b.eyes(az=.39, el=.00, tall=.034, wide=.0180); b.neck(lambda c: skin(c, SKIN, seed=6, age=.2), r=.060)
bx = lambda a, e, l=.012: b.onhead(a, e, l)[0]
for z in (-1, 1):
    k = 'R' if z > 0 else 'L'; m.bone('brow' + k, 'head', bx(z * .40, .22)); lock(m, [bx(z * .16, .19, .010), bx(z * .34, .25, .022), bx(z * .56, .22, .024), bx(z * .72, .13, .020)], [(0, .009), (.4, .018), (1, .002)], [(0, .008), (.4, .013), (1, .001)], gh(10), 'brow' + k, center=hc, nu=9, nv=9, name='brow')
    lock(m, [bx(z * .02, -.275, .012), bx(z * .20, -.33, .030), bx(z * .40, -.48, .036), bx(z * .50, -.66, .034)], [(0, .008), (.4, .027), (.8, .018), (1, .002)], [(0, .008), (.4, .018), (1, .002)], gh(12), 'head', center=hc, nu=10, nv=11, dens=1.05, name='tash')
    for i, (a, e, L) in enumerate(((1.30, .02, .44), (1.72, .02, .56), (2.12, -.05, .56))): lock(m, [bx(z * a, e, .010), bx(z * (a + .03), e - L * .5, .024), bx(z * a, e - L, .022), bx(z * (a - .04), e - L - .15, .036)], [(0, .036), (.5, .040), (1, .003)], [(0, .012), (.5, .016), (1, .002)], gh(14 + i), 'head', center=hc, nu=9, nv=9, name='hair')
for i, a in enumerate(np.linspace(2.5, TAU - 2.5, 5)): lock(m, [bx(a, -.05, .010), bx(a, -.40, .024), bx(a, -.72, .028), bx(a, -.95, .050)], [(0, .050), (.6, .046), (1, .003)], [(0, .012), (.5, .018), (1, .002)], gh(20 + i), 'head', center=hc, nu=9, nv=9, name='nape')
for row, (e0, L, w, n) in enumerate(((-.40, .150, .040, 9), (-.62, .130, .040, 8), (-.84, .120, .036, 6))):       # a short full beard in three rows
    for i, a in enumerate(np.linspace(-1.18 + row * .16, 1.18 - row * .16, n)):
        e = e0 + .20 * (abs(a) / 1.2) ** 2 * (1.2 - row * .3); q = bx(a, e, .004); q1 = bx(a, e - .20, .030 - .004 * row); d = unit(q1 - hc); j = rnd(i + row * 11, 5) - .5; lock(m, [q, q1, q1 + v3(d[0] * .010, -L * .55, d[2] * .02 + j * .02), q1 + v3(-.006, -L, j * .05)], [(0, w * .6), (.4, w), (.8, w * .6), (1, .002)], [(0, .010), (.4, .020), (1, .002)], gh(30 + i + row * 9), 'head', center=hc - v3(0, .10, 0), nu=9, nv=9, dens=.95, name='beard')
def oil(c, s=40, col=OIL):       # waxed yellow canvas, cracked, dark in the folds, salt at the edges
    k = cloth(c, rgb(col), .0048, 'canvas', soft=.7, wear=.35, seed=s, rough=.42, fold=.003, folddir=(4, 9)); f1, f2, _ = voronoi(c.P + .02 * fbm(c.P, 20, 2, s)[..., None], 26, s + 1); cr = ss(.035, .0, f2 - f1) * ss(-.05, .25, fbm(c.P, 7, 3, s + 2)); k.tint(np.array([.46, .36, .28], np.float32), cr * .75); k.h -= cr * .0010; f = fbm(c.P, 11, 4, s + 3); k.tint(np.array([.70, .60, .50], np.float32), ss(.05, .35, f) * .55); k.rough = k.rough + .16 * f; return k
# --- the sou'wester: long at the back, a brass lamp in front
Fh = Place(hc + v3(-.004, .066, 0), rot((0, 0, 1), -.06))
U, V = grid(40, 14); a = (U - .5) * TAU; ph = V * PI / 2 * 1.02; rr = b.R * 1.045; seam_ = .004 * np.cos(a * 6) * np.sin(ph); P = np.stack([np.sin(ph) * np.cos(a) * (rr + seam_) * 1.03, np.cos(ph) * (.215 + .0 * a), np.sin(ph) * np.sin(a) * (rr + seam_)], -1); P[:, -1] = P[:, 0]
def capp(c): k = oil(c, 50); g = np.abs(((c.u * 6 + .5) % 1) - .5) * c.v * 1.6 / 6; seam(k, g, .003, .002, .5); stitches(k, c, g - .008, c.y, '#e8d49a', .014, .009, .0017); return grime(k, c, .35, seed=52)
m.add(Fh(P), capp, 'head', wrap=True, dens=1.0, name='cap')
def brimfn(U, V):
    a = (U - .5) * TAU; bk = np.clip(-np.cos(a), 0, 1) ** 1.3; w = .095 + .135 * bk + .015 * np.clip(np.cos(a), 0, 1); r = b.R * 1.04 + w * V; y = .004 - V * (.012 + .150 * bk + .030 * np.abs(np.sin(a))) + .030 * V * np.clip(np.cos(a), 0, 1) + .006 * np.sin(a * 7) * V; return np.stack([np.cos(a) * r * 1.03, y, np.sin(a) * r * (1 - .06 * bk * V)], -1)
P, pu, sd = panel(brimfn, 44, 9, .012)
def brimp(c):
    k = oil(c, 54); e = c.y
    for q in (.022, .044, .066, .088, .11, .14, .17, .20): stitches(k, c, np.abs(e - q), c.px, '#e8d49a', .014, .009, .0016)
    k.tint(np.array([.66, .56, .46], np.float32), c.side * .6); k.over(leather(c, rgb(OILD), .005, .5, 55), ss(.010, .008, c.h - c.y), .002); return grime(k, c, .35, seed=56)
m.add(Fh(P), brimp, 'head', wrap=True, pu=pu, side=sd, dens=1.0, name='brim')
rg = np.array([(np.cos(a) * b.R * 1.085, .018, np.sin(a) * b.R * 1.055) for a in np.linspace(-PI, PI, 41)]); rg[-1] = rg[0]; m.add(Fh(loft_closed(rg, .013, .005, nu=8, power=3)), lambda c: stitches(leather(c, rgb('#4a3020'), .006, .6, 57), c, c.x - c.w * .25, c.y, '#d8b878'), 'head', wrap=True, name='band')
lp = Fh(v3(b.R * 1.09, .046, 0)); L = Place(lp, axes(y=unit(v3(1, .10, 0)), x=(0, 1, 0)))
def lampp(c): k = gold(c, .5, 58, .34, '#b98a42'); return k
m.add(L(lathe([(.0, .052), (.036, .052), (.046, .050), (.047, .044), (.040, .036), (.036, .010), (.028, -.004), (0, -.008)], 20, 14)), lampp, 'head', wrap=True, dens=1.1, name='lamp'); m.add(L(ball((0, .048, 0), (.034, .012, .034), 16, 10)), lambda c: M(c, rgb('#ffe9b0') * np.ones(c.x.shape + (3,)), 0, .1, 0, 1.0, 0), 'head', wrap=True, dens=.9, name='lens')
for i, (dz, col) in enumerate(((.115, '#c4442a'), (.150, '#3f7a6a'), (-.13, '#d8c06a'))):       # flies stuck in the band
    q = Fh(v3(np.sqrt(max(0, (b.R * 1.09) ** 2 - dz * dz)), .020, dz)); nn = unit(q - Fh.o); m.add(loft([q + nn * .004, q + nn * .014 + v3(0, .018, 0), q + nn * .006 + v3(0, .030, 0)], .0016, nu=5, nv=6), lambda c: iron(c, '#c8ccd2', .2, 0, 59, .2), 'head', wrap=True, dens=.5, name='hook')
    for j in range(5): plume(m, q + nn * .008, unit(v3(.2, .9 - .2 * j, .5 * (j - 2))), nn, .034, .010, 'head', lambda c, col=col: feather(c, rgb(col), rgb('#efe4c8'), 60), nu=2, nv=3, dens=.8)
for z in (-1, 1): m.add(loft([Fh(v3(.03, .0, z * b.R * 1.05)), bx(z * 1.36, -.30, .020), bx(z * .80, -.92, .030), bx(z * .20, -1.15, .050)], .009, .0035, nu=7, nv=16, up=(1, 0, 0), power=3), lambda c: leather(c, rgb('#4a3020'), .005, .6, 61), 'head', wrap=True, dens=.8, name='chin')

# --- oilskin coat, red belt, a creel, a gaff
def coat(c):
    k = oil(c, 64); y, z = c.P[..., 1], c.P[..., 2]; fr = c.P[..., 0] > 0; op = z - .040; k.tint(.55, ss(.012, .0, np.where(op > 0, 9, -op)) * fr * .7); stitches(k, c, np.abs(op + .000) , y, '#e8d49a', .014, .009, .0017); 
    for yc in (.94, 1.01, 1.08): q = np.hypot(z - .012, y - yc); k.over(gold(c, .5, 65, .35), ss(.0125, .0115, q) * fr, .004); k.over(leather(c, rgb('#4a3020'), .005, .5, 66), ss(.0055, .0045, np.abs(y - yc)) * (z > .012) * (z < .072) * fr, .003)
    for zc in (-.105,): q = np.maximum(np.abs(z - zc) - .042, np.abs(y - 1.03) - .034) + (~fr) * 9; k.over(oil(c, 67), ss(.002, -.002, q), .004); stitches(k, c, q + .006, z + y, '#e8d49a', .014, .009, .0017)
    return grime(k, c, .4, seed=68)
b.torso(coat, .012, dens=1.0, belly=.09)
def collar(U, V): a = lerp(.35, TAU - .35, U); return np.stack([np.cos(a) * (.096 + .050 * V) + .002, 1.238 - .070 * V + .012 * np.sin(a * 2), np.sin(a) * (.104 + .066 * V)], -1)
P, pu, sd = panel(collar, 28, 6, .016); m.add(P, lambda c: grime(stitches(oil(c, 69), c, c.h - c.y - .010, c.px, '#e8d49a', .014, .009, .0017), c, .3), m.ylevels([('chest', 1.20), ('neck', 1.26)]), wrap=True, pu=pu, side=sd, dens=1.0, name='collar')
b.belt(lambda c: grime(stitches(leather(c, rgb(RED), .008, .6, 70, .42), c, np.minimum(c.y, c.h - c.y) - .007, c.x, '#e3c48a', .013, .008, .0016), c, .4, seed=71), .850, half=.030, grow=.018, t=.013); p, n_ = b.onbody(.850, 0, .042); buckle(m, Place(p, axes(x=n_, y=(0, 1, 0))), 'hips', .068, .056, .013, .011, seed=72)
def cskirt(a0, a1):
    def f(U, V): a = lerp(a0, a1, U); r = 1 + .24 * V; w = np.sin(U * 9) * .006 * V; return np.stack([np.cos(a) * (.155 * r + w), .838 - V * .235, np.sin(a) * (.184 * r + w)], -1)
    return f
for i, (a0, a1) in enumerate(((.14, 1.62), (1.56, 3.06), (-3.06, -1.56), (-1.62, -.14))):
    fn = cskirt(a0, a1); wt = m.cloth(f'cs{i}', 'hips', fn, 3, 3, stiff=.26, damp=.09, rad=.024, wind=.5); P, pu, sd = panel(fn, 13, 9, .013)
    def cp(c): k = oil(c, 74); e = np.minimum(np.minimum(c.px, c.pw - c.px), c.h - c.y); stitches(k, c, e - .010, c.px + c.y, '#e8d49a', .014, .009, .0017); k.over(cloth(c, rgb('#3f3626'), .005, seed=75), c.side); return grime(k, c, .5, up=1 - c.v * .8, seed=76)
    m.add(P, cp, wt, wrap=True, pu=pu, side=sd, dens=.95, name='coatskirt')
F = Place(b.onbody(.80, -1.50, .098)[0] + v3(-.02, -.02, 0), axes(x=(0, 0, -1), y=(0, 1, 0)))       # the creel
def wick(c): x, y = c.x / .020, c.y / .013; o = np.floor(y) % 2; w = np.abs(np.sin((x + o * .5) * PI)); k = M(c, shade(rgb('#a87c42'), .55 + .55 * w + .2 * fbm(c.P, 60, 2, 77)), w * .0040, .7, 0, 0, .3); k.over(leather(c, rgb('#4a3020'), .006, .6, 78), ss(.030, .028, np.abs(c.u - .5) * c.w), .002); return grime(k, c, .3, seed=79)
m.add(box(F, (.110, .150, .190), 3.2), wick, 'hips', wrap=True, dens=1.0, name='creel')
st = [b.onbody(y, a, .020)[0] for y, a in ((1.155, 1.0), (1.08, .60), (1.0, .10), (.93, -.42), (.885, -.85))]; m.add(loft(st, .018, .0050, nu=9, nv=22, up=(0, .7, .7), power=3), lambda c: stitches(leather(c, rgb('#4a3020'), .007, .6, 80), c, c.x - c.w * .25, c.y, '#d8b878'), b.tor, wrap=True, name='strap')
for i, (az, h) in enumerate(((1.15, .055), (1.45, .048))): bottle(m, Place(b.onbody(.80, az, .055)[0] + v3(0, -.02, 0)), 'hips', .019, h * 1.3, '#3a5a4a' if i else '#5a4a2a', .0, 82 + i)
# fish on a string at his back hip
fishp = lambda c: (lambda k: (k.tint(.5, ss(.2, .8, c.P[..., 1] * 0 + np.abs(c.u - .5) * 2) * .7), k)[1])(M(c, shade(rgb('#9fb0b4'), .75 + .5 * np.abs(np.sin(c.x * 380) * np.sin(c.y * 380)) + .2 * fbm(c.P, 50, 2, 84)), .0008 * np.abs(np.sin(c.x * 380) * np.sin(c.y * 380)), .22, .35, 0, .6))
p = b.onbody(.82, 2.35, .05)[0]
for i in range(2):
    q = [p + v3(-.01, 0, i * .05), p + v3(-.02, -.10, i * .055), p + v3(-.028, -.25 - .03 * i, i * .06)]; nm = m.chain(f'fish{i}', 'hips', q, stiff=.05, damp=.05, rad=.03, wind=.5); wt = lambda P, U, V, nm=nm: {n: np.clip(1 - np.abs(V * 2 - j), 0, 1) for j, n in enumerate(nm)}
    m.add(loft(q, [(0, .004), (.10, .016), (.35, .034), (.75, .018), (.88, .007), (1, .030)], [(0, .004), (.12, .010), (.35, .016), (.75, .008), (.88, .004), (1, .002)], nu=12, nv=18, up=(1, 0, .2)), fishp, wt, wrap=True, dens=.9, name='fish')

# --- arms, gloves, waders
for k in 'RL':
    b.sleeve(k, lambda c: grime(oil(c, 90), c, .35, seed=91), -.34, 1.80, [(-.34, .062), (0, .088), (.5, .080), (1.0, .076), (1.80, .084)], nu=18, nv=20, prof=wrinkle(.05, 5, 2, .55)); b.sleeve(k, lambda c: stitches(oil(c, 92, OILD), c, c.h - c.y - .008, c.x, '#e8d49a'), 1.62, 1.86, [(1.62, .087), (1.86, .090)], nu=18, nv=4, name='cuff')
    b.sleeve(k, lambda c: cloth(c, rgb('#3a4a52'), .007, 'canvas', soft=.6, seed=93), 1.70, 2.0, [(1.70, .055), (2.0, .046)], nu=14, nv=5, name='knit'); b.glove(k, lambda c: leather(c, rgb('#5a3d26'), .008, .7, 94), lambda c: (lambda q: (q.over(leather(c, rgb('#5a3d26'), .008, .7, 95), ss(.46, .42, c.v), .002), q)[1])(skin(c, SKIN, seed=96)), fat=1.05)
def wader(c, s=100):
    k = cloth(c, rgb(GREEN), .0040, soft=.8, wear=.2, seed=s, rough=.36, fold=.0035, folddir=(5, 6)); k.h += creases(c, .005, .62, .10, 26, s + 1); y = c.P[..., 1]; f = fbm(c.P, 12, 4, s + 2); k.paint(rgb('#5a5a44'), ss(.10, .30, f) * .35); q = np.hypot((c.u - .52) * c.w, c.y - c.h * .35); k.over(cloth(c, rgb('#1f2e26'), .004, seed=s + 3, rough=.4), ss(.036, .034, q), .002); return grime(k, c, .5, up=np.clip(y / .35, 0, 1), col='#3a3226', seed=s + 4)
for k in 'RL':
    b.limb(k, wader, -.18, 1.55, [(-.18, .110), (.05, .118), (.5, .106), (.95, .092), (1.1, .088), (1.55, .080)], nu=18, nv=16, prof=wrinkle(.035, 4, 1, .8)); b.boot(k, lambda c: wader(c, 106), sole=lambda c: leather(c, rgb('#1a1c18'), .010, .4, 107), top=.26, r=.074, width=.070)
    A = b.leg[k]; q = A[1] + (A[2] - A[1]) * .30; rgk = np.array([q + v3(np.cos(a) * .090, 0, np.sin(a) * .090) for a in np.linspace(0, TAU, 19)]); rgk[-1] = rgk[0]; m.add(loft_closed(rgk, .013, .0055, nu=7, power=3), lambda c: leather(c, rgb('#4a3020'), .006, .6, 108), 'shin' + k, wrap=True, dens=.8, name='strap')

# --- the rod: split cane that bends, brass reel; the line runs from its tip
F = b.hold('R'); segs = [.20, .52, .84, 1.14, 1.42]; pts = [F(v3(.02 * (y - .2) ** 2, y, 0)) for y in segs]; nm = m.chain('rod', 'wpnR', pts, stiff=2.2, damp=.12, rad=.01, wind=.0, grav=.25, nohit=1)
cane = lambda c: (lambda k: (k.over(cloth(c, rgb(RED), .003, seed=111), ss(.10, .05, np.abs(((c.y / .15) % 1) - .5)) , .0008), k)[1])(wood(c, '#a8743a', 60, 110, .34, wear=.4))
m.add(loft([F(v3(0, y, 0)) for y in (-.20, -.05, .09, .20)], .0165, nu=10, nv=8, capa=.010, capb=.004), lambda c: rope(c, '#4a3426', .010, 112), 'wpnR', wrap=True, dens=1.0, name='grip'); ring(m, F, 'wpnR', -.205, .020, .020, lambda c: gold(c, seed=113)); ring(m, F, 'wpnR', .205, .0185, .026, lambda c: gold(c, seed=114))
m.add(loft(pts, [(0, .0125), (.5, .0085), (1, .0035)], nu=8, nv=24, capb=.004), cane, (lambda P, U, V, nm=nm: {n: np.clip(1 - np.abs(V * 4 - j), 0, 1) for j, n in enumerate(nm)}), wrap=True, dens=1.0, name='rod')
for i in range(1, 5): q = pts[i]; rgk = np.array([q + F.R @ v3(-.012 + np.cos(a) * .009, .0, np.sin(a) * .009) for a in np.linspace(0, TAU, 11)]); rgk[-1] = rgk[0]; m.add(loft_closed(rgk, .0020, nu=5, up=F.R[:, 1]), lambda c: iron(c, '#b8bcc4', .3, .0, 115, .25), nm[i], wrap=True, dens=.5, name='eye')
G = Place(F(v3(-.040, .125, 0)), F.R @ axes(y=(0, 0, 1), x=(1, 0, 0))); m.add(G(lathe([(0, .030), (.040, .030), (.046, .026), (.046, .020), (.030, .016), (.030, -.016), (.046, -.020), (.046, -.026), (.040, -.030), (0, -.030)], 22, 18, smooth=False)), lambda c: (lambda k: (k.over(rope(c, '#d8d2c0', .005, 116), ss(.12, .10, np.abs(c.v - .5))), k)[1])(gold(c, .4, 117, .28)), 'wpnR', wrap=True, dens=1.2, name='reel'); m.add(G(loft([(0, .034, 0), (.034, .040, 0), (.036, .060, 0)], .0050, nu=7, nv=8, capb=.004)), lambda c: iron(c, '#9a9ca2', .4, .1, 118, .3), 'wpnR', wrap=True, dens=.8, name='crank')
# --- the lantern, swinging from his left fist
F = b.hold('L'); q0 = m.pos('wpnL'); ln = m.chain('lan', 'wpnL', [q0 + v3(0, -.010, 0), q0 + v3(0, -.070, 0), q0 + v3(0, -.27, 0)], stiff=0.0, damp=.03, rad=.05, wind=.3, nohit=1); LL = Place(q0 + v3(0, -.19, 0)); LB = lambda P, U, V: {ln[1]: np.ones(U.shape)}
brs = lambda c: gold(c, .5, 120, .34, '#b98a42')
rgk = np.array([q0 + v3(0, -.045 + np.sin(a) * .050, np.cos(a) * .046) for a in np.linspace(-.35, PI + .35, 17)]); m.add(loft(rgk, .0042, nu=7, nv=18), lambda c: iron(c, '#6d7076', .5, .2, 121), {ln[0]: .6, ln[1]: .4} if False else (lambda P, U, V: {ln[0]: np.clip((P[..., 1] - q0[1] + .06) / .06, 0, 1), ln[1]: 1 - np.clip((P[..., 1] - q0[1] + .06) / .06, 0, 1)}), wrap=True, dens=.8, name='bail')
m.add(LL(lathe([(0, .118), (.012, .116), (.014, .102), (.030, .092), (.050, .076), (.054, .066), (.046, .062), (0, .062)], 20, 14)), brs, LB, wrap=True, dens=1.0, name='top'); m.add(LL(lathe([(0, -.056), (.046, -.056), (.056, -.062), (.058, -.078), (.050, -.090), (0, -.092)], 20, 12)), brs, LB, wrap=True, dens=1.0, name='foot')
def glassp(c): v = c.v; k = M(c, mix(rgb('#ff9a3a'), rgb('#ffe6a8'), ss(.9, .3, np.abs(v - .55) * 2.4)), 0, .1, 0, 0, 0); k.glow += .45 + .55 * ss(.95, .1, np.abs(v - .55) * 2.2); return k
m.add(LL(lathe([(.034, .062), (.044, .036), (.047, .005), (.044, -.030), (.036, -.056)], 18, 12)), glassp, LB, wrap=True, dens=.9, name='glass')
for i in range(4): a = i * PI / 2 + .4; m.add(LL(loft([(np.cos(a) * .049, .066, np.sin(a) * .049), (np.cos(a) * .055, .0, np.sin(a) * .055), (np.cos(a) * .052, -.062, np.sin(a) * .052)], .0036, nu=6, nv=7)), brs, LB, wrap=True, dens=.7, name='bar')
m.bone('rodtip', nm[4], pts[4])
m.meta['wpn'] = dict(R=dict(y0=.30, y1=1.05, x=0, r=.035, tail=-.20), L=dict(y0=-.27, y1=-.08, x=0, r=.08))
m.build(size=int(os.environ.get('SIZE', 2048)))
