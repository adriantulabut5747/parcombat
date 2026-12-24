"""William the Mechanic: hair like a dropped bucket of springs, brass goggles, oily blue coveralls, a belt of tools, a pipe wrench as long as his arm, and Greg in a pouch."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

BLUE, LEA, RED, HAIR, SKIN, WHITE = '#55636f', '#6b4526', '#b0281f', '#3f2817', '#eab892', '#d9d4c8'
m = Model('william'); b = Body(m, hipY=.805, headY=1.258, neckY=1.210, chestY=1.022, spineY=.905, shY=1.150, shW=.196, thigh=.354, shin=.338, limb=.98, arm=1.0, chest=1.02, belly=.95, hand=1.12, boot=1.14, headR=.270, hipW=.106, headUp=.215)
S = b.S; hc = b.hc
def face(c):
    k = skin(c, SKIN, seed=3, freckles=.35); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1)); k.tint(np.array([.66, .52, .46], np.float32), ss(.30, .55, el) * .8)
    for z in (-1, 1): k.tint(np.array([1.02, .70, .62], np.float32), np.exp(-np.hypot((az - z * .64) / .24, (el + .24) / .15) ** 2) * .55)
    n = fbm(c.P, 22, 4, 5); gr = ss(.10, .34, .7 * n + .42 * np.exp(-np.hypot((az - .72) / .20, (el + .10 + .25 * (az - .72)) / .09) ** 2) + .30 * np.exp(-np.hypot((az + .55) / .12, (el + .36) / .07) ** 2) - .12); k.paint(rgb('#3a302a'), gr * .6); k.rough = k.rough - gr * .15       # oil on his cheek
    y = el + .43 - .10 * (az - .06) ** 2 * 6; k.paint(rgb('#5a2a20'), ss(.013, .004, np.abs(y - .02 * np.sin(az * 6))) * ss(.24, .20, np.abs(az + .04)) * .9); return k
b.head(face, dens=1.35); b.nose(lambda c: skin(c, '#dc9c78', seed=4), r=.024, el=-.17, out=.006); b.ears(lambda c: skin(c, '#dfa484', seed=5), az=1.52, el=-.10, r=.046); b.mouth(el=-.43, wide=.030, tall=.018)
hr = lambda s: (lambda c: (lambda k: (k.tint(1 - .35 * ss(.45, .0, c.v), 1), k)[1])(hair(c, rgb(HAIR), rgb('#9a6a3e'), .0042, s, .55, .022)))
b.eyes(az=.40, el=.00, tall=.043, wide=.0200, brow=hr(2), browup=.070, browlen=.070, browr=.0115, browtilt=.06); b.neck(lambda c: skin(c, SKIN, seed=6), r=.052)
# --- spiky hair in rows
line = lambda az: np.interp(np.abs(az), [0, .5, .9, 1.2, 1.45, 1.75, 2.4, PI], [.62, .56, .44, .22, -.05, -.42, -.72, -.80])
cap(b, hr(10), line, (-.25, .97, 0), lift=.016, nu=52, nv=14, ridge=.007, rings=19, curl=.012)
r_ = np.random.default_rng(5); n_ = 0
for e0, n, L in ((.70, 9, .15), (.92, 9, .17), (1.15, 8, .18), (1.38, 5, .17), (.42, 8, .13), (.12, 7, .12), (-.20, 6, .11), (-.48, 6, .10)):
    for i in range(n):
        a = (i + .5 * (n_ % 2)) / n * TAU + r_.uniform(-.14, .14); e = e0 + r_.uniform(-.06, .06)
        if e < line(np.angle(np.exp(1j * a))) + .02: continue
        d = v3(np.cos(e) * np.cos(a), np.sin(e), np.cos(e) * np.sin(a)); w = unit(v3(-.50, .55, 0) + .75 * d + r_.uniform(-.30, .30, 3)); p = ondir(b, d, np.array(.006)); tn = unit(np.cross(d, w) + 1e-6); mid = p + d * .035 + w * L * .45; tip = p + w * L * r_.uniform(.85, 1.25) + d * .02
        lock(m, [p - w * .035, p + d * .020 + w * .03, mid, tip], [(0, .024), (.3, .034), (.7, .020), (1, .0008)], [(0, .014), (.3, .020), (.7, .012), (1, .0006)], hr(20 + n_), 'head', center=hc, nu=8, nv=7, dens=.9, name='spike'); n_ += 1
# --- goggles pushed up on the brow
for z in (-1, 1):
    p, d = b.onhead(z * .33, .47, .030); G = Place(p, axes(y=unit(d + v3(0, .10, 0)), x=(0, 1, 0)))
    m.add(G(lathe([(.030, .034), (.052, .034), (.060, .028), (.060, .014), (.055, .008), (.056, -.020), (.050, -.030), (0, -.030)], 24, 16)), lambda c: (lambda k: (rivet(k, c, [c.w * q for q in (.1, .35, .6, .85)], [c.h * .42] * 4, .005), k)[1])(gold(c, .5, 60, .3, '#b98a42')), 'head', wrap=True, dens=1.15, name='rim')
    def glass(c): u = c.u * TAU; k = M(c, mix(rgb('#1c3a4a'), rgb('#7fc4d6'), ss(.1, .9, c.v) * .5 + .2 * fbm(c.P, 14, 2, 61)), 0, .06, .1, .10, 0); k.paint(np.ones(3), ss(.12, .06, np.abs(np.angle(np.exp(1j * (u - 1.1))) * .3)) * ss(.2, .5, c.v) * ss(.95, .8, c.v) * .55); return k
    m.add(G(ball((0, .026, 0), (.046, .014, .046), 18, 10)), glass, 'head', wrap=True, dens=1.0, name='glass')
m.add(loft([b.onhead(a, .47, .050)[0] for a in (-.07, 0, .07)], .010, .007, nu=8, nv=5, up=(0, 1, 0)), lambda c: gold(c, seed=62), 'head', wrap=True, name='bridge')
q = [ondir(b, unit(v3(np.cos(a) * np.cos(e), np.sin(e), np.sin(a) * np.cos(e))), np.array(.030)) for a, e in zip(np.linspace(.52, TAU - .52, 21), .47 - .32 * np.sin(np.linspace(0, PI, 21)))]; m.add(loft(q, .017, .0050, nu=9, nv=34, up=(0, 1, 0), power=3), lambda c: stitches(leather(c, rgb('#3a2618'), .006, .6, 63), c, c.x - c.w * .25, c.y, '#c9a870'), 'head', wrap=True, name='strap')

# --- coveralls, sleeves tied up, a red rag, patches, oil
def cov(c, s=70):
    k = cloth(c, rgb(BLUE), .0046, 'twill', wear=.55, seed=s, fold=.0026); n = fbm(c.P, 9, 4, s + 1); o = ss(.16, .30, n); k.paint(rgb('#1d1f22'), o * .55); k.rough = k.rough - .25 * o; return k
ST = '#d9a85a'
def body_(c):
    k = cov(c); y, z = c.P[..., 1], c.P[..., 2]; fr = c.P[..., 0] > 0; op = np.abs(z) - .010 - np.clip(y - 1.06, 0, 1) * .55; k.over(cloth(c, rgb(WHITE), .0040, wear=.3, seed=72, fold=.003), ss(.003, -.003, op) * fr * (y > 1.055), -.004); k.over(gold(c, .5, 73), ss(.0050, .0040, np.abs(z)) * fr * (y < 1.06), .002); stitches(k, c, np.abs(np.abs(z) - .018), y, ST, .012, .008, .0015)
    for zc in (-.082, .082): q = np.maximum(np.abs(z - zc) - .036, np.abs(y - 1.045) - .036) + (~fr) * 9; k.over(cov(c, 74), ss(.002, -.002, q), .004); stitches(k, c, q + .005, z + y, ST, .012, .008, .0015); f = np.maximum(np.abs(z - zc) - .036, np.abs(y - 1.072) - .010) + (~fr) * 9; k.h += ss(.002, -.002, f) * .002; k.tint(.55, ss(.004, .001, np.abs(y - 1.061)) * (q < 0))
    q = np.maximum(np.abs(z + .080) - .026, np.abs(y - 1.040) - .012) + (~fr) * 9; k.over(cloth(c, rgb(WHITE), .003, seed=75), ss(.001, -.001, q), .002); k.paint(rgb(RED), ss(.0025, .0012, np.abs(y - 1.040 - .005 * np.sin((z + .08) * 260))) * (q < -.004)); az = np.arctan2(z, c.P[..., 0]); yk = np.abs(y - 1.10 - .02 * np.cos(az * 2)) + fr * 9; stitches(k, c, yk, az * .14, ST, .012, .008, .0015); return grime(k, c, .35, seed=76)
b.torso(body_, .008, dens=1.0)
def collar(U, V): a = lerp(.42, TAU - .42, U); return np.stack([np.cos(a) * (.072 + .046 * V) + .004, 1.232 - .056 * V, np.sin(a) * (.078 + .058 * V)], -1)
P, pu, sd = panel(collar, 26, 5, .012); m.add(P, lambda c: stitches(cov(c, 77), c, c.h - c.y - .009, c.px, ST, .012, .008, .0015), m.ylevels([('chest', 1.19), ('neck', 1.25)]), wrap=True, pu=pu, side=sd, dens=1.0, name='collar')
b.belt(lambda c: grime(stitches(leather(c, rgb(LEA), .008, .65, 80, .45), c, np.minimum(c.y, c.h - c.y) - .008, c.x, '#e0c088', .013, .008, .0016), c, .4, seed=81), .852, half=.038, grow=.014, t=.014, tilt=.04); p, n1 = b.onbody(.856, 0, .040); buckle(m, Place(p, axes(x=n1, y=(0, 1, 0))), 'hips', .074, .068, .014, .012, paint=lambda c: iron(c, '#9a9ca2', .6, .1, 82, .3))
lea = lambda s: (lambda c: grime(stitches(leather(c, rgb(LEA), .008, .65, s, .5), c, np.minimum(c.y, c.h - c.y) - .010, c.x, '#e0c088', .013, .008, .0016), c, .35, seed=s))
for az, w, h in ((.72, .075, .095), (1.55, .085, .110), (-.75, .070, .090)):       # pockets full of tools
    p, nn = b.onbody(.83, az, .050); F = Place(p + v3(0, -.055, 0), axes(x=nn, y=(0, 1, 0))); m.add(box(F, (.048, h, w), 3.6), lea(int(83 + az * 3)), 'hips', wrap=True, dens=1.0, name='pocket')
    for j in range(3):
        o = F(v3(.004, h / 2 - .01, (j - 1) * w * .30)); T = Place(o, axes(x=nn, y=unit(v3(.05 * (j - 1), 1, .10 * (j - 1))))); kind = (j + int(az * 4)) % 3
        if kind == 0: m.add(T(lathe([(0, .078), (.010, .076), (.0125, .060), (.0095, .046), (.0125, .030), (.0085, .012), (.0040, .006), (.0040, -.02)], 10, 14)), lambda c: (lambda k: (k.over(iron(c, '#a9adb5', .3, .05, 86, .25), ss(.84, .86, c.v)), k)[1])(M(c, shade(rgb(RED), .9 + .3 * fbm(c.P, 50, 2, 85)), 0, .32, 0, 0, .2)), 'hips', wrap=True, dens=.9, name='driver')
        elif kind == 1: m.add(T(loft([(0, -.02, 0), (0, .058, 0)], .0085, .0035, nu=8, nv=5, power=3, up=(0, 0, 1))), lambda c: iron(c, '#8f939b', .4, .08, 87, .28), 'hips', wrap=True, dens=.9, name='spanner'); rgk = np.array([(0, .070 + np.sin(a) * .015, np.cos(a) * .015) for a in np.linspace(-1.0, PI + 1.0, 13)]); m.add(T(loft(rgk, .0065, .0040, nu=7, nv=12, up=(1, 0, 0), power=3)), lambda c: iron(c, '#8f939b', .4, .08, 88, .28), 'hips', wrap=True, dens=.9, name='jaw')
        else: m.add(T(loft([(0, -.02, 0), (0, .066, 0)], .0070, nu=8, nv=5, capb=.004)), lambda c: wood(c, '#b98a4e', seed=89), 'hips', wrap=True, dens=.9, name='file')
tails(m, 'rag', 'hips', b.onbody(.845, 2.25, .045)[0], (-.25, -1, .1), .25, .085, lambda c: grime((lambda k: (k.paint(rgb('#1d1f22'), ss(.10, .26, fbm(c.P, 16, 4, 91)) * .6), k)[1])(cloth(c, rgb(RED), .0044, wear=.4, seed=90, fold=.003)), c, .3), segs=3, nv=8, nu=5, stiff=.03, damp=.05, rad=.02, wind=1.0, ragged=.02, pinch=.35)
gp = b.onbody(.855, -.30, .052)[0]; th = np.linspace(-PI, PI, 97); rr = .030 + .0065 * np.clip(np.sin(th * 12) * 2.4, -1, 1); Fg = Place(gp + v3(0, -.055, 0), axes(x=b.onbody(.83, -.30)[1], y=(0, 1, 0)))
for s_, sc in ((1, 1),): prof = [(-.0055, .30), (-.0055, 1), (.0055, 1), (.0055, .30), (-.0055, .30)]; P = np.stack([np.stack([np.full(97, x), np.cos(th) * rr * q, np.sin(th) * rr * q], -1) for x, q in prof]); P[:, -1] = P[:, 0]; m.add(Fg(P), lambda c: gold(c, .5, 92, .32, '#b98a42'), 'hips', wrap=True, dens=1.0, name='gear')
ropetube(m, [gp + v3(0, .012, 0), gp + v3(.004, -.01, .004), gp + v3(0, -.034, 0)], .0030, 'hips', '#3a2618', .01)

# --- Greg: a brown and white head and two paws over the edge of the pouch
p, nn = b.onbody(.90, -2.35, .085); Gp = Place(p + v3(-.01, -.03, -.01), axes(x=nn, y=(0, 1, 0)))
m.add(box(Gp, (.125, .180, .175), 2.8), lea(100), 'hips', wrap=True, dens=1.0, name='pouch'); m.bone('greg', 'hips', Gp(v3(0, .095, 0))); go = Gp(v3(.020, .150, 0)); W = Place(go, axes(x=unit(nn + v3(.7, .15, 0)), y=(0, 1, 0)))
dogw = lambda c: fur(c, rgb('#d8d2c4'), rgb('#ffffff'), .014, 101, .010); dogb = lambda c: fur(c, rgb('#7a4a26'), rgb('#b07a48'), .014, 102, .010)
def ghead(c):
    k = dogw(c); L = (c.P - W.o) @ W.R; q = ss(.006, -.006, np.hypot(L[..., 2] - .034, L[..., 1] - .014) - .032 + .006 * fbm(c.P, 60, 2, 103)) + ss(.006, -.006, np.hypot(L[..., 2] + .040, L[..., 1] - .030) - .026) + ss(-.02, -.04, L[..., 0]); k.over(dogb(c), np.clip(q, 0, 1)); return k
m.add(W(ball((0, 0, 0), (.066, .060, .062), 20, 14)), ghead, 'greg', wrap=True, dens=1.15, name='greghead'); m.add(W(ball((.062, -.016, 0), (.040, .026, .030), 16, 12)), dogw, 'greg', wrap=True, dens=1.1, name='gregmuzzle'); m.add(W(ball((.098, -.004, 0), (.011, .010, .014), 10, 8)), lambda c: plain(c, '#0e0b0a', .15), 'greg', wrap=True, dens=1.0, name='gregnose')
for z in (-1, 1):
    m.add(W(ball((.054, .016, z * .026), (.007, .0115, .0090), 10, 8)), lambda c: (lambda k: (k.paint(np.ones(3), ss(.12, .07, np.hypot(c.u - .42, (c.v - .34) * .6))), k)[1])(plain(c, '#0e0b0a', .1)), 'greg', wrap=True, dens=1.0, name='gregeye'); m.add(W(loft([(-.008, .046, z * .038), (.004, .050, z * .070), (.018, .012, z * .084), (.024, -.026, z * .076)], [(0, .018), (.5, .026), (1, .012)], [(0, .008), (1, .005)], nu=9, nv=9, up=(1, 0, 0), capb=.010)), dogb, 'greg', wrap=True, dens=1.0, name='gregear'); m.add(W(ball((.052, -.082, z * .040), (.022, .017, .017), 10, 8)), dogw, 'greg', wrap=True, dens=1.0, name='gregpaw')
m.add(W(loft([(.082, -.030, 0), (.094, -.046, .004), (.092, -.066, .006)], .010, .0040, nu=7, nv=5, up=(0, 0, 1), capb=.008)), lambda c: M(c, rgb('#d8686a') * np.ones(c.x.shape + (3,)), 0, .25, 0, 0, 1), 'greg', wrap=True, dens=1.0, name='tongue')
rgk = np.array([W(v3(np.cos(a) * .052 - .008, -.050, np.sin(a) * .052)) for a in np.linspace(0, TAU, 17)]); rgk[-1] = rgk[0]; m.add(loft_closed(rgk, .009, .005, nu=7, power=3), lambda c: leather(c, rgb(RED), .005, .5, 104), 'greg', wrap=True, dens=.9, name='collar')

# --- arms: sleeves rolled to the elbow, tattooed... no: oil-black forearms, thick gloves
for k in 'RL':
    b.sleeve(k, lambda c: grime(cov(c, 110), c, .3, seed=111), -.34, 1.10, [(-.34, .056), (0, .078), (.45, .070), (.9, .068), (1.10, .070)], nu=18, nv=15, prof=wrinkle(.045, 5, 2, .75)); b.sleeve(k, lambda c: stitches(cov(c, 112), c, c.y - c.h * .8, c.x, ST), .92, 1.22, [(.92, .074), (1.05, .080), (1.22, .076)], nu=18, nv=6, prof=wrinkle(.05, 2, 3), name='roll')
    b.sleeve(k, lambda c: (lambda q: (q.paint(rgb('#2a2420'), ss(.05, .25, fbm(c.P, 16, 4, 114)) * .6), q)[1])(skin(c, SKIN, seed=113)), 1.05, 1.75, [(1.05, .056), (1.3, .055), (1.75, .046)], nu=16, nv=8, name='fore')
    b.sleeve(k, lambda c: stitches(leather(c, rgb('#8a5a30'), .008, .7, 115), c, c.y - .012, c.x, '#e0c088'), 1.56, 1.98, [(1.56, .066), (1.7, .060), (1.98, .052)], nu=18, nv=7, dens=1.05, name='gauntlet'); b.glove(k, lambda c: (lambda q: (q.over(cloth(c, rgb('#7a2a20'), .006, 'canvas', seed=117), ss(.02, .06, fbm(c.P, 9, 2, 118) + .1) * 0), q)[1])(leather(c, rgb('#8a5a30'), .008, .75, 116)), lambda c: leather(c, rgb('#7a4e2a'), .008, .75, 119), fat=1.14)
def leg(c):
    k = cov(c, 120); k.h += creases(c, .004, .60, .08, 28, 121); x = (c.u - .5) * c.w; q = np.maximum(np.abs(x) - .056, np.abs(c.y - c.h * .575) - .062); k.over(cloth(c, rgb('#5a748c'), .0050, 'canvas', wear=.6, seed=122), ss(.002, -.002, q), .003); stitches(k, c, q + .007, x + c.y, ST, .013, .008, .0016); stitches(k, c, np.abs(np.abs(c.u - .5) - .25) * c.w, c.y, ST, .013, .008, .0014); return grime(k, c, .4, up=1 - c.v * .8, seed=123)
def boot(c): k = leather(c, rgb('#4a3222'), .008, .7, 125, .48); y = c.P[..., 1]; d = np.angle(np.exp(1j * (c.u - .5) * TAU)) * .066; t = (c.y / .026) % 1; la = np.minimum(np.abs(d - (t - .5) * .044), np.abs(d + (t - .5) * .044)); k.over(rope(c, '#d9a85a', .012, 126), ss(.0034, .0020, la) * (np.abs(d) < .022) * (c.v < .48), .003); return grime(k, c, .5, up=np.clip(y / .14, 0, 1), seed=127)
for k in 'RL':
    b.limb(k, leg, -.18, 1.55, [(-.18, .106), (.05, .112), (.5, .098), (.95, .084), (1.1, .080), (1.55, .084)], nu=18, nv=17, prof=wrinkle(.026, 4, 1, .88)); b.limb(k, lambda c: stitches(cov(c, 128), c, c.y - c.h * .75, c.x, ST), 1.46, 1.66, [(1.46, .088), (1.56, .094), (1.66, .088)], nu=18, nv=5, name='cuff'); b.boot(k, boot, sole=lambda c: leather(c, rgb('#1f1a17'), .010, .6, 129), top=.24, r=.062, width=.066)
    A = b.leg[k][2]; z = 1 if k == 'R' else -1; yaw = z * .13; dx = v3(np.cos(yaw), 0, np.sin(yaw)); B = S['boot']; toe = v3(A[0], 0, A[2]) + dx * (S['foot'] * B + .008)
    def cap_(P, D): P = P.copy(); P[..., 1] = np.maximum(P[..., 1], -.030); return P
    m.add(ball(toe + v3(0, .052, 0), (.070, .050, .078), 18, 12, cap_), lambda c: iron(c, '#8b8f97', .7, .25, 130, .32, .9, .9), 'toe' + k, wrap=True, dens=1.05, name='steeltoe')

# --- the pipe wrench
F = b.hold('R'); redp = lambda s: (lambda c: (lambda k: (k.over(iron(c, '#8b8f97', .5, .1, s + 1, .3), ss(.12, .24, fbm(c.P, 24, 4, s + 2)) * .9, -.0008), grime(k, c, .4, seed=s + 3))[1])(M(c, shade(rgb('#a8261c'), .85 + .35 * fbm(c.P, 40, 3, s)), .0004 * fbm(c.P, 200, 2, s), .34, 0, 0, .2))); stl = lambda s: (lambda c: iron(c, '#8b8f97', .6, .14, s, .28, 1, .7))
m.add(F(loft([(0, y, 0) for y in (-.20, -.05, .20, .42, .52)], [(0, .026), (.08, .024), (.5, .021), (.85, .026), (1, .034)], [(0, .014), (.5, .012), (1, .018)], nu=14, nv=18, up=(1, 0, 0), power=3, capa=.012)), redp(140), 'wpnR', wrap=True, dens=1.1, name='handle')
for z in (-1, 1): m.add(F(loft([(0, -.08, z * .011), (0, .34, z * .0105)], .010, .0020, nu=7, nv=6, up=(1, 0, 0), capa=.01, capb=.01)), lambda c: (lambda k: (k.tint(.45, 1), k)[1])(redp(141)(c)), 'wpnR', wrap=True, dens=.8, name='groove')
m.add(F(loft([(-.004, .50, 0), (.004, .56, 0), (.034, .605, 0), (.078, .612, 0)], [(0, .036), (.4, .036), (1, .026)], [(0, .019), (1, .017)], nu=12, nv=12, up=(0, 0, 1) if False else (1, .3, 0), power=3.4, capb=.004)), stl(143), 'wpnR', wrap=True, dens=1.1, name='heel')
m.add(F(loft([(-.040, .40, 0), (-.040, .62, 0), (-.034, .690, 0), (-.004, .725, 0), (.040, .728, 0), (.086, .716, 0)], [(0, .013), (.4, .014), (.6, .020), (1, .022)], [(0, .013), (.6, .016), (1, .016)], nu=12, nv=20, up=(0, 0, 1), power=3.2, capa=.004, capb=.004)), stl(145), 'wpnR', wrap=True, dens=1.1, name='hook')
for i in range(7): x = .022 + i * .0098; m.add(F(loft([(x, .640 - .000, -.015), (x, .640, .015)], [(0, .0052), (1, .0052)], [(0, .0075), (1, .0075)], nu=4, nv=2, up=(1, 0, 0))), stl(147), 'wpnR', wrap=True, dens=.5, name='teeth'); m.add(F(loft([(x, .698, -.015), (x, .698, .015)], .0052, .0075, nu=4, nv=2, up=(1, 0, 0))), stl(148), 'wpnR', wrap=True, dens=.5, name='teeth')
def nut(U, V, r, y): return r * (1 + .05 * np.sign(np.sin(U * TAU * 16)) * (r > .024)), y
m.add(F(lathe([(.0, .020), (.026, .020), (.029, .016), (.029, -.016), (.026, -.020), (0, -.020)], 48, 10, (-.034, .475, 0), smooth=False, wob=nut)), stl(149), 'wpnR', wrap=True, dens=1.0, name='nut')
m.meta['hide'] = [['greg', 4]]
m.meta['wpn'] = dict(R=dict(y0=.46, y1=.70, x=.03, r=.065, tail=-.20))
m.build(size=int(os.environ.get('SIZE', 2048)))
