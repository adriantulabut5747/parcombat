"""Mae the Canopy: a great fall of red hair tied high, a jade dress with a gold plum blossom, a black paper umbrella, an iron fan."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

JADE, DEEP, RED, INK, GOLDC, SKIN = '#1f6a50', '#14453a', '#b3231d', '#17161a', '#dcaa48', '#f3c6a2'
HAIR, HI = rgb('#a81b18'), rgb('#ef5a34')
m = Model('mae'); b = Body(m, hipY=.835, headY=1.252, neckY=1.205, chestY=1.04, spineY=.922, shY=1.152, shW=.152, thigh=.376, shin=.350, limb=.84, arm=.86, chest=.90, belly=.72, hand=.86, boot=.86, headR=.268, hipW=.092, headUp=.222)
S = b.S; hc = b.hc

# --- the face
def face(c):
    k = skin(c, SKIN, seed=3, pores=.6); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1))
    for z in (-1, 1):
        r = np.hypot((az - z * .66) / .24, (el + .30) / .15); k.tint(np.array([1.02, .70, .66], np.float32), np.exp(-r * r * 1.4) * .75)
        r = np.hypot((az - z * .40) / .20, (el - .03) / .20); k.tint(np.array([.88, .70, .68], np.float32), np.exp(-r * r * 1.6) * .5)
    k.tint(np.array([.70, .50, .46], np.float32), ss(.22, .52, el) * .55)
    # lips
    y = el + .452; w = .115; u = az / w; up = .030 * (1 - u * u) + .010 * np.cos(u * 6) * (np.abs(u) < 1); lo = -.040 * (1 - u * u); lip = ss(-.006, .006, up - y) * ss(-.006, .006, y - lo) * (np.abs(u) < 1)
    k.over(M(c, shade(rgb('#b8433f'), .95 + .25 * ss(-.03, -.01, y) * ss(.35, .0, np.abs(u))), .0006, .34, 0, 0, 1.0), lip * .9)
    k.paint(rgb('#4a1716'), ss(.007, .003, np.abs(y + .002 + .010 * u * u)) * ss(1.05, .95, np.abs(u)) * .85)
    return k
b.head(face, dens=1.45)
b.mouth(el=-.452, wide=.024, tall=.015)
b.eyes(az=.40, el=-.02, tall=.044, wide=.0205, brow=lambda c: hair(c, rgb('#7d1a14'), seed=2), browup=.070, browlen=.060, browr=.0065, browtilt=.05, slant=.05)
ink = lambda c: plain(c, '#140c10', .35)
for z in (-1, 1):       # the line over the eye, and two lashes
    q = [b.onhead(z * a, e, .006)[0] for a, e in ((.30, .125), (.36, .155), (.44, .145), (.52, .100), (.575, .095))]
    lock(m, q, [(0, .0022), (.5, .0062), (.85, .0045), (1, .0008)], .0032, ink, 'head', center=hc, nu=6, nv=10, dens=.8, name='lash')
    q = [b.onhead(z * a, e, .006)[0] for a, e in ((.50, .085), (.55, .070), (.600, .075))]; lock(m, q, [(0, .003), (1, .0007)], .0024, ink, 'head', center=hc, nu=6, nv=5, dens=.7, name='lash')
b.neck(lambda c: skin(c, SKIN, seed=6), r=.046)
b.ears(lambda c: skin(c, '#efb795', seed=7), az=1.50, el=-.12, r=.038)
for z in (-1, 1):       # ear drops: jade in gold
    p, d = b.onhead(z * 1.42, -.33, .012); F = Place(p)
    m.add(F(lathe([(0, .012), (.004, .010), (.0085, -.006), (.0100, -.018), (.0065, -.030), (0, -.034)], 10, 8)), lambda c: M(c, shade(rgb('#2f9a72'), .8 + .5 * fbm(c.P, 90, 2, 9)), 0, .12, 0, .12, 0), 'head', wrap=True, dens=.9, name='drop')
    m.add(F(lathe([(0, .022), (.0060, .020), (.0062, .012), (.0045, .008), (0, .007)], 10, 6)), lambda c: gold(c, seed=8), 'head', wrap=True, dens=.9, name='cap_')

# --- hair: combed back and up to a high tie
hairp = lambda s, w=1.0: (lambda c: hairlook(c, s, w))
def hairlook(c, s, w=1.0):
    k = hair(c, HAIR * w, HI, .0032, s, .44, .021); k.tint(1 - .30 * ss(.25, -.35, fbm(np.stack([c.x / .010, c.y * 1.5, c.x * 0], -1), 1, 2, s + 9)), 1); g = c.v * (c.h if c.h > .1 else .1)
    k.tint(np.array([.46, .34, .38], np.float32), ss(.70, 1.0, c.v) * .35); return k
pole = v3(-.60, .80, 0)
line = lambda az: np.interp(np.abs(az), [0, .35, .8, 1.15, 1.45, 1.75, 2.3, PI], [.66, .60, .46, .30, -.10, -.42, -.80, -.92])
cap(b, hairp(11), line, pole, lift=.026, nu=72, nv=20, ridge=.0060, rings=21, vol=lambda d: .016 * np.exp(-((d @ unit(v3(.25, .95, 0)) - 1) / .25) ** 2) + .012 * np.clip(-d[..., 0], 0, 1))
# fringe: swept from a parting on her left across the brow
A = lambda *q: [b.onhead(a, e, l)[0] for a, e, l in q]
fr = [((-.30, 1.02, .030), (-.02, .80, .044), (.30, .46, .034), (.62, .22, .024), (.86, .16, .020)),
      ((-.28, 1.00, .034), (-.08, .72, .046), (.14, .42, .036), (.40, .20, .026), (.66, .10, .018)),
      ((-.26, .98, .032), (-.14, .68, .042), (.00, .40, .034), (.16, .22, .024), (.34, .15, .016)),
      ((-.34, 1.04, .030), (.24, .86, .042), (.66, .56, .036), (.98, .26, .030), (1.16, .02, .024)),
      ((-.34, .98, .030), (-.48, .66, .040), (-.60, .38, .032), (-.78, .16, .024), (-1.02, .06, .020)),
      ((-.36, 1.02, .030), (-.66, .78, .038), (-.90, .50, .034), (-1.08, .22, .028), (-1.20, -.06, .024))]
for i, q in enumerate(fr): lock(m, A(*q), [(0, .020), (.25, .046), (.6, .040), (.88, .017), (1, .0012)], [(0, .008), (.4, .016), (.8, .010), (1, .001)], hairp(20 + i), 'head', center=hc, nu=12, nv=14, dens=1.15, cup=.25, name='fringe')
for z, L in ((1, 1.0), (-1, .82)):       # the long locks before the ears
    p0 = b.onhead(z * 1.08, .52, .030)[0]; p1 = b.onhead(z * 1.22, .10, .034)[0]; p2 = b.onhead(z * 1.18, -.35, .030)[0]
    lock(m, [p0, p1, p2], [(0, .010), (.4, .026), (1, .023)], [(0, .006), (.5, .013), (1, .011)], hairp(30), 'head', center=hc, nu=10, nv=9, dens=1.05, name='side')
    swing(m, 'lk' + ('R' if z > 0 else 'L'), 'head', [p2 + v3(0, .02, 0), p2 + v3(.010, -.07, z * .004), p2 + v3(.004, -.15 * L, -z * .006), p2 + v3(-.012, -.24 * L, -z * .016)], [(0, .023), (.35, .022), (.75, .013), (1, .001)], [(0, .011), (.6, .009), (1, .001)], hairp(31), segs=3, normal=(.35, 0, z), nu=9, nv=12, stiff=.32, damp=.06, rad=.02, wind=.7)
# the tail
tp = ondir(b, pole, np.array(.030)); up = unit(pole)
back_ = [tp - up * .02, tp + up * .055 + v3(-.020, 0, 0), tp + v3(-.120, .055, .0), tp + v3(-.220, -.065, .0), tp + v3(-.262, -.24, 0), tp + v3(-.262, -.44, 0), tp + v3(-.300, -.66, 0)]
for i, (dz, sc, L, tw) in enumerate(((0, 1.25, 1.0, .35), (.052, 1.0, .84, .9), (-.054, .95, .76, -.8), (.004, .85, 1.12, .2))):
    q = [tp - up * .02] + [np.array([p[0] + (.022 if i == 3 else 0), tp[1] + (p[1] - tp[1]) * (L if p[1] < tp[1] else 1), dz * min(1, j * .4)]) for j, p in enumerate(back_[1:])]
    swing(m, f'pt{i}', 'head', q, [(0, .020 * sc), (.12, .040 * sc), (.35, .078 * sc), (.65, .070 * sc), (.88, .032 * sc), (1, .002)], [(0, .016), (.2, .036 * sc), (.5, .038 * sc), (.85, .018 * sc), (1, .002)], hairp(40 + i, 1.0 - .08 * i), segs=6, normal=(-.6, 1, .001), nu=16, nv=24, dens=1.05, twist=tw, stiff=.30, damp=.07, rad=.05, wind=1.0)
# silk bow and its gold pin
silk = lambda c: grime(cloth(c, rgb('#1d1a20'), .0040, 'twill', wear=.2, seed=50, fold=.003, folddir=(8, 4)), c, .1)
F0 = Place(tp + up * .012, axes(x=unit(v3(.80, .60, 0)), y=up))
m.add(F0(loft_closed(np.array([(np.cos(a) * .040, .004 * np.sin(a * 3), np.sin(a) * .040) for a in np.linspace(0, TAU, 25)]), .016, .012, nu=8)), silk, 'head', wrap=True, dens=1.0, name='tie')
for z in (-1, 1):
    q = [F0(v3(.036, .006, z * .012)), F0(v3(.058, .050, z * .070)), F0(v3(.050, .076, z * .150)), F0(v3(.036, .036, z * .176)), F0(v3(.038, .000, z * .110)), F0(v3(.040, -.004, z * .020))]
    lock(m, q, [(0, .012), (.35, .034), (.55, .036), (1, .012)], [(0, .006), (.5, .004), (1, .006)], lambda c: (lambda k: (seam(k, np.minimum(c.y * 0 + np.abs(c.u - .25), np.abs(c.u - .75)) * .1, .002, .001, .3), k)[1])(silk(c)), 'head', normal=unit(v3(.1, .5, .0) + F0.R @ v3(.6, 0, 0)), nu=12, nv=16, dens=1.0, cup=.0, name='bow')
    tails(m, 'bw' + ('R' if z > 0 else 'L'), 'head', F0(v3(.036, -.004, z * .030)), (-.25, -1, z * .55), .19, .044, silk, segs=3, nv=7, stiff=.08, damp=.05, rad=.02, wind=1.6, side=(1, 0, 0))
m.add(F0(ball((.052, .006, 0), (.018, .022, .020), 12, 8)), silk, 'head', wrap=True, dens=1.0, name='knot')
shaft(m, Place(F0(v3(.050, .020, 0)), axes(y=unit(v3(-.25, .35, 1.0)), x=(1, 0, 0))), 'head', -.135, .150, .0044, lambda c: gold(c, seed=51), nu=8, nv=6, r1=.0030)
fl = Place(F0(v3(.050, .020, 0)) + unit(v3(-.25, .35, 1.0)) * .150, axes(x=unit(v3(.9, .2, .5)), y=(0, 1, 0)))
for i in range(5):
    a = i * TAU / 5; m.add(fl(ball(v3(.002, np.cos(a) * .015, np.sin(a) * .015), (.005, .0115, .0115), 10, 6)), lambda c: gold(c, seed=52), 'head', wrap=True, dens=.9, name='petal')
m.add(fl(ball(v3(.007, 0, 0), .0065, 8, 6)), lambda c: M(c, rgb('#b3231d') * np.ones(c.x.shape + (3,)), 0, .2, 0, .1, 0), 'head', wrap=True, dens=.9, name='heart')

# --- the dress
def blossom(k, x, y, s, col, w=1.0):
    r = np.hypot(x, y); a = np.arctan2(y, x); pet = s * (.62 + .38 * np.abs(np.cos(a * 2.5)) ** .7); inn = ss(pet + .001, pet - .001, r) * w
    k.over(gold(M0, seed=60) if False else col, inn, .0012); return r
def brocade(c, base, seed, amt=.16):       # small sprigs woven tone on tone
    k = cloth(c, rgb(base), .0040, 'twill', wear=.22, seed=seed); x, y = c.x / .052, c.y / .052; row = np.floor(y); fx = x + .5 * (row % 2); fx = fx - np.floor(fx) - .5; fy = y - row - .5
    a = np.arctan2(fy, fx) + row; r = np.hypot(fx, fy); f = ss(.02, -.02, r - .26 * (.5 + .5 * np.abs(np.cos(a * 2.5)))); k.tint(1 + amt * 2.4, f * .8); k.rough = k.rough - f * .22; k.h += f * .0004; return k
red = lambda c, s=61: cloth(c, rgb(RED), .0034, seed=s)
def dress(c):
    k = brocade(c, JADE, 62); k.h += folds(c, .0013, (7, 3), 63)
    y = c.P[..., 1]; z = c.P[..., 2]; fr = c.P[..., 0] > 0
    d = (z + .012) - (y - 1.075) * .95; d = np.where(y > 1.0, d, 9)       # the overlap runs from the collar to her right side
    ln = np.abs(d) * .72; k.tint(.5, ss(.020, .0, np.where(d < 0, 9, d)) * fr * .7); k.over(red(c), ss(.0065, .0055, ln) * fr, .0022)
    for q in (0.032, .064, .096): r = np.hypot(d * .72, (y - 1.075) * 1.0 + (z) * .4 - q); k.over(gold(c, seed=64), ss(.0068, .0058, r) * fr, .003)
    return grime(k, c, .10, seed=65)
b.torso(dress, 0.0, dens=1.0, breast=.018, w=[(0, .054), (.09, .086), (.2, .130), (.34, .134), (.52, .104), (.66, .102), (.86, .138), (1, .140)], d=[(0, .054), (.09, .068), (.2, .090), (.36, .104), (.55, .086), (.70, .082), (.86, .106), (1, .106)])
def collar(c):
    k = brocade(c, JADE, 66); e = np.minimum(c.y, c.h - c.y); k.over(red(c), ss(.0065, .0055, e), .0015); return k
P = lathe([(.054, .050), (.0565, .048), (.060, .020), (.068, -.008), (.064, -.014)], 26, 8, (0.002, 1.196, 0)); m.add(P, collar, m.ylevels([('chest', 1.19), ('neck', 1.235)]), wrap=True, dens=1.1, name='collar')
# sash: black silk, a gold cord, a knot behind
def sash(c):
    k = cloth(c, rgb(INK), .0040, 'twill', wear=.2, seed=70, fold=.0022, folddir=(2, 30)); e = np.minimum(c.y, c.h - c.y); k.over(gold(c, seed=71), ss(.0060, .0050, np.abs(e - .010)), .0014)
    x = (c.x / .040); f = np.abs(x - np.floor(x) - .5) * .040; g = np.abs(c.y - c.h * .5 - (f - .010) * .9); k.over(gold(c, seed=72), ss(.0017, .0010, g) * .85, .0006); return grime(k, c, .12, seed=73)
b.belt(sash, .958, half=.052, grow=.010, t=.011, dens=1.2)
cp = b.belt(lambda c: rope(c, '#c9963c', .016, 74), .958, half=.0075, grow=.021, t=.007, dens=1.0)
p, n = b.onbody(.958, .0, .026)
for s_ in (-1, 1): ropetube(m, [p + v3(0, 0, 0), p + v3(.012, .014, s_ * .022), p + v3(.010, .006, s_ * .040), p + v3(.010, -.014, s_ * .026), p + v3(.004, 0, 0)], .0042, 'spine', '#c9963c', .014)
m.add(ball(p + v3(.006, 0, 0), .0095, 10, 8), lambda c: rope(c, '#c9963c', .012, 75), 'spine', wrap=True, name='kn')
for i, z in enumerate((-.016, .018)):       # cord ends with tassels
    nm = m.chain(f'cd{i}', 'spine', [p + v3(.012, -.004, z), p + v3(.018, -.075, z * 1.2), p + v3(.016, -.150 - .02 * i, z * 1.3)], stiff=.05, damp=.05, rad=.012)
    q = m.pos(nm[2]); wt = lambda P, U, V, nm=nm: {nm[0]: np.clip(1 - V * 2, 0, 1), nm[1]: 1 - np.abs(V * 2 - 1), nm[2]: np.clip(V * 2 - 1, 0, 1)}
    m.add(loft([m.pos(nm[0]), m.pos(nm[1]), q], .0036, nu=6, nv=8), lambda c: rope(c, '#c9963c', .012, 76), wt, wrap=True, dens=.8, name='cord')
    m.add(Place(q)(lathe([(0, .010), (.0075, .006), (.0080, -.002), (.0060, -.008), (.0095, -.030), (.0110, -.052), (0, -.050)], 12, 10)), lambda c: hair(c, rgb(RED), None, .0024, 77), nm[2], wrap=True, dens=.9, name='tassel')
bk = b.onbody(.958, PI, .030)[0]
for z in (-1, 1): lock(m, [bk, bk + v3(-.030, .040, z * .045), bk + v3(-.036, .028, z * .092), bk + v3(-.030, -.012, z * .085), bk + v3(-.006, -.006, z * .012)], [(0, .014), (.45, .032), (1, .014)], [(0, .007), (.5, .004), (1, .006)], sash, 'spine', normal=(-1, .2, 0), nu=12, nv=14, cup=0, name='obi'); tails(m, 'ob' + ('R' if z > 0 else 'L'), 'spine', bk + v3(-.008, -.010, z * .018), (-.35, -1, z * .22), .34, .058, sash, segs=4, nv=9, stiff=.05, damp=.05, rad=.02, wind=1.5)
m.add(ball(bk, (.020, .026, .024), 12, 8), silk, 'spine', wrap=True, name='obk')

# skirt: four falls of cloth, split at the hips
def skirtfn(a0, a1, L, fl, ph):
    def f(U, V):
        a = lerp(a0, a1, U); y = .915 - V * L + .022 * np.cos((U - .5) * PI) * -V; r = 1 + fl * V ** .9; w = np.sin(U * PI * 5 + ph) * .012 * V
        return np.stack([np.cos(a) * (.106 * r + w), y, np.sin(a) * (.140 * r + w)], -1)
    return f
def skirt(c, panel_=0):
    k = brocade(c, JADE, 80 + panel_, .12); k.h += folds(c, .0026, (18, 2), 81); e = np.minimum(c.px, c.pw - c.px); hem = c.h - c.y
    k.over(cloth(c, rgb(INK), .0040, 'twill', seed=82), ss(.032, .030, hem), .0006); k.over(gold(c, seed=83), ss(.0042, .0032, np.abs(hem - .034)), .0014); k.over(red(c), ss(.0060, .0050, e), .0016)
    k.over(cloth(c, rgb('#6d1512'), .0040, seed=84), c.side); return grime(k, c, .22, up=1 - c.v * .6, seed=85)
def front(c):
    k = brocade(c, DEEP, 90, .10); e = np.minimum(c.px, c.pw - c.px); hem = c.h - c.y; q = np.minimum(e, hem); x = c.px - c.pw / 2; y = c.y - c.h * .56
    k.over(red(c, 91), ss(.0070, .0060, q), .0016); k.over(gold(c, seed=92), ss(.0032, .0022, np.abs(q - .0135)), .0014)
    # one gold plum blossom with a red heart, two buds and a twig
    tw = np.abs(x + .010 - .55 * (y + .02) ** 2 / .1 - (y - .02) * .30); k.over(gold(c, seed=93), ss(.0030, .0018, tw) * (np.abs(y) < .105) * .9, .0010)
    for (cx, cy, s_) in ((0, 0, .033), (.026, -.066, .016), (-.026, .062, .019)):
        X, Y = x - cx, y - cy; r = np.hypot(X, Y); a = np.arctan2(Y, X) + .3 + cy * 9; pe = s_ * (.55 + .45 * np.abs(np.cos(a * 2.5)) ** .6); k.over(gold(c, seed=94), ss(.0012, -.0012, r - pe), .0024); k.tint(.55, ss(.0016, .0006, np.abs(np.sin(a * 2.5)) * r) * (r < pe) * (r > s_ * .25) * .7)
        k.over(red(c, 95), ss(s_ * .24, s_ * .20, r), .0028)
    k.over(cloth(c, rgb('#6d1512'), .0040, seed=96), c.side); return grime(k, c, .18, up=1 - c.v * .5, seed=97)
for i, (a0, a1, L, fl) in enumerate(((.45, 1.62, .235, .50), (1.55, 3.05, .27, .55), (-3.05, -1.55, .27, .55), (-1.62, -.45, .235, .50))):
    fn = skirtfn(a0, a1, L, fl, i * 1.3); wt = m.cloth(f'sk{i}', 'hips', fn, 3, 3, stiff=.16, damp=.07, rad=.022, wind=.8); P, pu, sd = panel(fn, 18, 11, .009); m.add(P, lambda c, i=i: skirt(c, i), wt, wrap=True, pu=pu, side=sd, dens=.95, name=f'skirt{i}')
def ffn(U, V):
    a = (U - .5) * 1.08; return np.stack([np.cos(a) * (.124 + .040 * V) + .010 * V, .912 - V * .330, np.sin(a) * (.158 + .020 * V)], -1)
wt = m.cloth('fp', 'hips', ffn, 2, 4, stiff=.12, damp=.06, rad=.022, wind=.8); P, pu, sd = panel(ffn, 12, 13, .010); m.add(P, front, wt, wrap=True, pu=pu, side=sd, dens=1.25, name='frontpanel')

# --- arms: small capped sleeves, bare, black guards to the elbow
def slv(c):
    k = brocade(c, JADE, 100); e = c.h - c.y; k.over(red(c), ss(.0070, .0060, e), .0018); k.h += folds(c, .002, (10, 3), 101); return k
arms = lambda c: skin(c, SKIN, seed=102)
def guard(c):
    k = leather(c, rgb('#1b1a1f'), .005, .35, 103, .30); e = np.minimum(c.y, c.h - c.y); k.over(gold(c, seed=104), ss(.0050, .0040, np.abs(e - .007)), .0016)
    d = c.x - c.w * .5; t = (c.y / .017) % 1; la = np.minimum(np.abs(d - (t - .5) * .030), np.abs(d + (t - .5) * .030)); k.over(red(c, 105), ss(.0026, .0016, la) * (np.abs(d) < .016), .0020)
    a = c.x - c.w * .02; b_ = c.y - c.h * .42; r = np.hypot(np.minimum(np.abs(a), c.w - np.abs(a)), b_); g = np.arctan2(b_, a); pe = .017 * (.55 + .45 * np.abs(np.cos(g * 2.5)) ** .6); k.over(gold(c, seed=106), ss(.001, -.001, r - pe), .0018); return grime(k, c, .15, seed=107)
for k in 'RL':
    b.sleeve(k, arms, -.05, 1.98, [(-.05, .050), (.3, .049), (.9, .043), (1.1, .044), (1.5, .039), (1.98, .033)], nu=16, nv=18, name='armskin')
    b.sleeve(k, slv, -.34, .40, [(-.34, .046), (0, .066), (.25, .071), (.40, .080)], nu=18, nv=9, dens=1.1, prof=wrinkle(.035, 3, 2, .8), name='sleeve')
    b.sleeve(k, guard, 1.02, 1.97, [(1.0, .056), (1.15, .056), (1.6, .049), (1.97, .043)], nu=18, nv=10, dens=1.2, name='guard')
    b.glove(k, lambda c: leather(c, rgb('#1b1a1f'), .005, .35, 108), lambda c: (lambda q: (q.over(leather(c, rgb('#1b1a1f'), .005, .35, 109), ss(.40, .36, c.v), .001), q)[1])(skin(c, SKIN, seed=110)), fat=.90)

# --- legs: black hose, tall boots lined in red
def hose(c):
    k = cloth(c, rgb('#1e1b22'), .0034, wear=.15, seed=120); k.h += creases(c, .0018, .60, .06, 40, 121); return k
def boot(c):
    k = leather(c, rgb('#1a181c'), .0055, .4, 122, .30); y = c.P[..., 1]
    k.over(red(c, 123), ss(.014, .012, c.y), .0025); k.over(gold(c, seed=124), ss(.0040, .0030, np.abs(c.y - .0195)), .0016)
    d = c.x - c.w * .5; t = (c.y / .020) % 1; la = np.minimum(np.abs(d - (t - .5) * .034), np.abs(d + (t - .5) * .034)); k.over(red(c, 125), ss(.0028, .0018, la) * (np.abs(d) < .018) * (c.v < .52), .0022)
    return grime(k, c, .22, up=np.clip(y / .12, 0, 1), col='#30271d', seed=126)
for k in 'RL':
    b.limb(k, hose, -.18, 1.40, [(-.18, .104), (.05, .110), (.5, .090), (.95, .070), (1.1, .064), (1.4, .060)], nu=18, nv=14)
    b.boot(k, boot, sole=lambda c: leather(c, rgb('#8e1f1a'), .006, .5, 127), top=.385, r=.056, width=.054)

# --- the umbrella: black oiled paper on eight ribs, a red ring; opened by x0
F = b.hold('R'); U_ = F.R @ v3(0, 1, 0); CR = .665; RL = .54; OP = np.radians(68)
wrapgrip(m, F, 'wpnR', .20, .0125, -.11, '#1a1719', '#8e2a22', 130, cross=.022)
shaft(m, F, 'wpnR', .085, .72, .0088, lambda c: wood(c, '#3a2417', seed=131, rough=.4), nu=9, nv=12)
ring(m, F, 'wpnR', .100, .0165, .018, lambda c: gold(c, seed=132)); ring(m, F, 'wpnR', -.120, .0165, .022, lambda c: gold(c, seed=133)); ring(m, F, 'wpnR', CR + .004, .024, .030, lambda c: (lambda k: (k.over(gold(c, seed=134), ss(.3, .2, np.abs(c.v - .5))), k)[1])(leather(c, rgb('#17161a'), .004, .3, 135, .3)))
m.add(F(lathe([(0, .795), (.0035, .775), (.0075, .735), (.0095, .705), (.0085, .690), (0, .688)], 10, 10)), lambda c: iron(c, '#8b8f98', .4, .05, 136, .26), 'wpnR', wrap=True, dens=1.1, name='spike')
drive = []; rb = []
for i in range(8):
    a = i * TAU / 8; r = v3(np.cos(a), 0, np.sin(a)); ax = np.cross(v3(0, 1, 0), r); pv = F(v3(0, CR, 0) + r * .016); nm = f'rib{i}'; m.bone(nm, 'wpnR', pv); axw = F.R @ ax; drive.append([nm, *[round(float(q), 5) for q in axw], 0, 63.5, 0.0]); rb.append(nm)
    d = r * np.sin(OP) - v3(0, 1, 0) * np.cos(OP); q = [v3(0, CR, 0) + r * .016 + d * t * RL * 1.015 + v3(0, 1, 0) * (.030 * np.sin(t * PI * .9)) - v3(0, .006, 0) for t in np.linspace(0, 1, 5)]
    m.add(F(loft(q, .0036, .0046, nu=6, nv=9, capb=.004)), lambda c: wood(c, '#8a6236', seed=137, rough=.5), nm, wrap=True, dens=.7, name='rib')
def canfn(U, V):
    a = U * TAU; g = np.abs(U * 8 - np.round(U * 8)) * 2; L = RL * (1 - .055 * g ** 1.6 * V); t = V
    rr = .016 + L * t * np.sin(OP) * (1 - .035 * g ** 1.5 * V); y = CR - L * t * np.cos(OP) + .030 * np.sin(t * PI * .9) - .022 * g ** 1.5 * np.sin(t * PI * .75)
    return F(np.stack([np.cos(a) * rr, y, np.sin(a) * rr], -1))
def canw(P, U, V):
    W = {}; y = (U * 8) % 8
    for i, n in enumerate(rb): d = np.abs(y - i); d = np.minimum(d, 8 - d); W[n] = np.clip(1 - d, 0, 1)
    return W
def paper(c):
    col = np.where(c.side[..., None] > .5, rgb('#7a221b'), rgb('#141318')); f = fbm(c.P, 60, 4, 140); fib = 1 - np.abs(fbm(c.P * np.array([1, 1, 1]), 34, 3, 141)); k = M(c, shade(col, .92 + .30 * f + .18 * ss(.9, 1, fib)), f * .0006 + .0010 * ss(.93, 1, fib), .36 + .12 * f, 0, 0, .3)
    v = c.v; u = (c.pu * 8); g = np.abs(u - np.round(u)) * c.w / 8 if False else np.abs(u - np.round(u)) * v * .42
    out = 1 - c.side
    k.over(M(c, shade(rgb('#a8241c'), .9 + .3 * f), .0004, .40, 0, 0, .3), ss(.012, .006, np.abs(v - .66) - .055) * out); k.over(gold(c, seed=142), ss(.006, .003, np.abs(np.abs(v - .66) - .068)) * out, .0004)
    k.tint(1.8, ss(.0045, .0020, g) * out * .5); k.h += ss(.0055, .0010, g) * .0016; k.over(gold(c, seed=143), ss(.984, .988, v), .0008)
    # plum twigs in gold on three of the gores
    for j, s_ in ((1, 1), (4, -1), (6, 1)):
        x = (c.pu * 8 - j - .5) * v * .42; y = (v - .84) * .54
        for (cx, cy, q) in ((.0, .0, .020), (.030 * s_, -.024, .013), (-.034 * s_, .022, .015)):
            X, Y = x - cx, y - cy; r = np.hypot(X, Y); a = np.arctan2(Y, X) + cx * 40; pe = q * (.55 + .45 * np.abs(np.cos(a * 2.5)) ** .6); k.over(gold(c, seed=144), ss(.0012, -.0008, r - pe) * out, .0006); k.over(M(c, rgb('#a8241c') * np.ones(c.x.shape + (3,)), 0, .4), ss(q * .24, q * .18, r) * out)
        k.over(gold(c, seed=145), ss(.0020, .0010, np.abs(y + x * .72 * s_ + .010 * np.sin(x * 60))) * (np.abs(x) < .060) * out * .8, .0004)
    for q in (.30, .48, .80): k.paint(rgb('#d9a24a'), ss(.0055, .0025, np.abs(v - q + .006 * np.cos(u * TAU))) * c.side * .8)
    return grime(k, c, .12, seed=146)
P, pu, sd = panel(canfn, 40, 9, .0045); m.add(P, paper, canw, wrap=True, pu=pu, side=sd, dens=1.05, name='canopy')

# --- the iron fan, opened by x1
FL = b.hold('L'); zf = FL.R @ v3(0, 0, 1); pv = FL(v3(.004, -.030, 0)); fb = []; SP = 5; HALF = 62
for i in range(SP):
    a = (i / (SP - 1) - .5) * 2 * HALF; nm = f'fan{i}'; m.bone(nm, 'wpnL', pv); drive.append([nm, *[round(float(q), 5) for q in zf], 1, round(-a, 3), 0.0]); fb.append(nm)
FP = Place(pv, FL.R)
fdir = lambda a: np.stack([-np.sin(a), np.cos(a), a * 0], -1)
def leaffn(U, V):
    a = np.radians((U - .5) * 2 * HALF); r = lerp(.135, .285, V); z = .0055 * np.abs(((U * 12) % 1) - .5) * 4 - .0055; q = fdir(a) * r[..., None]; q[..., 2] = z * (.4 + .6 * V); return FP(q)
def leafw(P, U, V):
    y = U * (SP - 1); return {n: np.clip(1 - np.abs(y - i), 0, 1) for i, n in enumerate(fb)}
def leafp(c):
    f = fbm(c.P, 70, 3, 150); k = M(c, shade(rgb('#a3211b'), .9 + .3 * f), f * .0004, .5, 0, 0, .3); k.over(gold(c, seed=151), np.maximum(ss(.93, .95, c.v), ss(.045, .035, c.v)), .0006)
    x = (c.pu - .5) * .46; y = (c.v - .52) * .15; r = np.hypot(x, y); a = np.arctan2(y, x); pe = .040 * (.55 + .45 * np.abs(np.cos(a * 2.5 + .4)) ** .6); k.over(gold(c, seed=152), ss(.001, -.001, r - pe), .0006); k.over(M(c, rgb('#17161a') * np.ones(c.x.shape + (3,)), 0, .5), ss(.010, .008, r)); g = np.abs(((c.pu * 12) % 1) - .5); k.tint(.6, ss(.10, .0, g) * .6); return k
P, pu, sd = panel(leaffn, 24, 4, .0024); m.add(P, leafp, leafw, wrap=True, pu=pu, side=sd, dens=1.25, name='leaf')
for i in range(9):
    a = np.radians((i / 8 - .5) * 2 * HALF); d = fdir(np.array(a)); y = i / 8 * (SP - 1); w0 = {fb[j]: float(np.clip(1 - abs(y - j), 0, 1)) for j in range(SP) if abs(y - j) < 1}; end = i in (0, 8)
    m.add(FP(loft([d * -.012 + v3(0, 0, .003), d * .13 + v3(0, 0, .003), d * (.292 if end else .272) + v3(0, 0, .003)], [(0, .0075 if end else .0055), (.6, .0085 if end else .0042), (1, .0060 if end else .0025)], [(0, .0030), (1, .0022)], nu=8, nv=6, up=np.cross(d, (0, 0, 1)), power=3, capa=.003, capb=.004)), lambda c: iron(c, '#6d727c', .5, .05, 153, .28), (lambda P, U, V, w0=w0: {n: np.full(U.shape, q) for n, q in w0.items()}), wrap=True, dens=.9, name='stick')
m.add(FP(ball(v3(0, 0, .003), (.008, .008, .010), 10, 6)), lambda c: gold(c, seed=154), 'wpnL', wrap=True, dens=.9, name='rivet')
m.meta['drive'] = drive
m.meta['wpn'] = dict(R=dict(y0=.16, y1=.79, x=0, r=.045, tail=-.12), Ro=dict(y0=.48, y1=.64, x=0, r=.34), L=dict(y0=.04, y1=.26, x=0, r=.06), Lo=dict(y0=.10, y1=.24, x=0, r=.14))
m.build(size=int(os.environ.get('SIZE', 2048)))
