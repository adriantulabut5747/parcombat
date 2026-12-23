"""Kalpe the Ninja: wide straw hat, cloth mask, long torn navy coat, red sash, forearm chain, long blade."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *

NAVY, NIGHT, STRAW, RED, GOLD, HEMP = '#1f2848', '#1c1a20', '#43351f', '#c22a24', '#dcaa48', '#9a7f54'
m = Model('kalpe'); b = Body(m, hipY=.80, limb=.98, chest=1.0, hand=1.08)
S = b.S

# --- head: a strip of skin between hat and mask
def face(c):
    k = skin(c, '#edbd90', seed=3, age=.05)
    y = c.P[..., 1] - b.hc[1]; az = np.arctan2(c.P[..., 2], c.P[..., 0])
    k.tint(np.array([.62, .50, .48], np.float32), ss(.045, .12, y) * .9)            # the brim's shadow
    cl = cloth(c, rgb('#2c2a33'), .0045, 'twill', wear=.25, seed=5)
    edge = -.082 + .012 * np.cos(az * 1.0) + .016 * np.exp(-(az / .22) ** 2)
    msk = ss(edge + .002, edge - .002, y)
    back = ss(1.02, 1.08, np.abs(az))
    msk = np.maximum(msk, back)
    cl.h += folds(c, .0022, (4, 9), 6) + .0022 * np.sin((y * 120) + 3 * np.cos(az)) * ss(.0, -.12, y)
    k.over(cl, msk, .003)
    stitches(k, c, y - edge + .010, az * .27, '#8a7a5c', .013, .008, .0014)
    k.paint(rgb('#1a141a'), ss(.012, .0, np.abs(y - edge)) * (1 - msk) * .45)
    return k
b.head(face, dens=1.35)
b.eyes(az=.42, el=.01, tall=.041, wide=.019, brow=lambda c: hair(c, rgb('#1d1612'), seed=2), browup=.066, browtilt=-.12, browr=.009)
b.neck(lambda c: cloth(c, rgb('#26242c'), seed=8))

# mask wrap: a raised roll of cloth across the nose and round the back, knot and ties
pts = [b.onhead(a, -.30 - .10 * np.cos(a), .001)[0] for a in np.linspace(-PI, PI, 33)]
m.add(loft_closed(np.array(pts), .011, .006, nu=8, up=(0, 1, 0)), lambda c: cloth(c, rgb('#302d38'), .0045, 'twill', fold=.002, folddir=(30, 5), seed=9), 'head', wrap=True, dens=1, name='roll')
kp, kd = b.onhead(PI, -.20, .012)
m.add(ball(kp, (.024, .028, .034), 12, 8, lambda P, D: P * (1 + .12 * np.sin(D[..., 1:2] * 9 + D[..., 2:3] * 7))), lambda c: cloth(c, rgb('#26242c'), seed=10, fold=.002), 'head', wrap=True, name='knot')
for i, z in enumerate((-1, 1)):
    tails(m, f'tie{i}', 'head', kp + v3(-.012, -.004, z * .016), (-.55, -1, z * .28), .24, .052, lambda c: grime(cloth(c, rgb('#2b2933'), .0045, 'twill', fold=.0016, seed=11), c, .3), segs=3, nv=7, stiff=.10, damp=.05, rad=.02, wind=1.6, ragged=.016)

# --- hat
HX, HY = b.hc[0] - .006, b.hc[1] + .096
def hatwob(U, V, r, y):
    a = (U - .5) * TAU
    k = sst(.12, .46, V) * (V < .56)
    y = y + .010 * np.sin(a * 3 + .5) * (r / .43) ** 3 + .006 * np.sin(a * 7) * (r / .43) ** 4
    r = r * (1 + .014 * np.sin(a * 5 + 2) * (r / .43) ** 2 + .010 * np.sin(a * 17) * (r / .43) ** 6)
    return r, y
prof = [(.034, .312), (.066, .285), (.13, .232), (.21, .166), (.30, .092), (.375, .028), (.425, -.012), (.434, -.022), (.424, -.026), (.36, .018), (.27, .092), (.19, .150), (.10, .20), (.0, .22)]
hat = lathe(prof, 40, 26, (HX, HY, 0), wob=hatwob)
tilt = Place((HX, HY, 0), rot((0, 0, 1), -.035)); hat = tilt(hat - v3(HX, HY, 0))
def hatpaint(c):
    out = straw(c, STRAW, .021, .0125, 7)
    r = np.hypot(c.P[..., 0] - HX, c.P[..., 2])
    inner = ss(.545, .555, c.v)
    out.col = mix(out.col, out.col * .30, inner)
    a = np.arctan2(c.P[..., 2], c.P[..., 0] - HX)
    out.tint(np.array([.62, .55, .50], np.float32), ss(.30, .42, r) * .55 * (1 - inner))
    # a mended split and a scorched patch
    d = np.abs(np.angle(np.exp(1j * (a - .9)))) * r
    sp = ss(.30, .29, r) * ss(.17, .18, r); out.tint(.25, ss(.004, .001, d) * sp)
    zz = np.abs((r / .022) % 1 - .5) * .05 - .012; out.paint(rgb('#8d7a52'), ss(.0026, .0012, np.abs(d - zz)) * sp)
    out.paint(rgb('#1a130c'), ss(.075, .02, np.hypot((a + .7) * r, r - .33)) * .6 * (1 - inner))
    bind = ss(.50, .515, c.v) * ss(.565, .55, c.v)
    out.over(M(c, shade(rgb('#241d16'), .8 + .4 * np.abs(np.sin(c.x * 190))), .002, .8, 0, 0, .3), bind)
    return out
m.add(hat, hatpaint, 'head', wrap=True, dens=1.0, name='hat')
m.add(tilt(lathe([(0, .372), (.020, .368), (.033, .350), (.034, .322), (.038, .300), (.040, .290)], 18, 8)), lambda c: band(leather(c, rgb('#1d1a1c'), seed=4), c, c.h * .62, .0065, gold(c)), 'head', wrap=True, dens=1.2, name='knob')
for i in range(26):          # loose reeds off the rim
    a = rnd(i, 5) * TAU; r0 = .415; ln = .018 + .045 * rnd(i, 6)
    p = v3(np.cos(a), 0, np.sin(a)) * r0 + v3(0, -.012, 0); d = unit(v3(np.cos(a + (rnd(i, 7) - .5) * .7), -.45 - .3 * rnd(i, 8), np.sin(a + (rnd(i, 9) - .5) * .7)))
    m.add(tilt(loft([p, p + d * ln], [(0, .0036), (1, .0008)], nu=5, nv=2)), lambda c: straw(c, '#8b774e'), 'head', wrap=True, dens=.5, name='reed')
# chin cords
for z in (-1, 1):
    q = [b.onhead(z * a, e, .006)[0] for a, e in ((1.15, .10), (1.05, -.25), (.8, -.60), (.35, -.92), (0, -1.02))]
    ropetube(m, q, .0042, 'head', RED, .014, nu=6, nv=12)

# --- body: dark jacket crossed, lacquer plates, coat over it
def under(c):
    k = cloth(c, rgb('#24222b'), .0045, 'twill', seed=20, fold=.0025)
    d = c.P[..., 2] * .62 + (c.P[..., 1] - 1.02) * .75
    fr = c.P[..., 0] > 0
    for s_ in (1, -1):
        d = s_ * c.P[..., 2] * .72 - (c.P[..., 1] - .985) * .55
        bnd = ss(.021, .017, np.abs(d)) * fr * (c.P[..., 1] > .96)
        k.over(cloth(c, rgb('#5a2320'), .004, seed=22), bnd, .003)
    low = c.P[..., 1] < .87
    k.over(trousers(c), low.astype(np.float32))
    return grime(k, c, .15)
def trousers(c):
    k = cloth(c, rgb('#2a2730'), .0050, 'twill', wear=.4, seed=80, fold=.0045, folddir=(3, 9))
    k.h += creases(c, .004, .93, .10, 26, 81)
    a = c.u * c.w
    for q in (.40, .62): stitches(k, c, a - c.w * q, c.y, '#b7a273', .017, .011, .0018)
    return grime(k, c, .25, up=1 - c.v, seed=82, col='#1d1916')
b.torso(under, 0.0, dens=.8)

def lamepaint(c):
    a = leather(c, rgb('#211d22'), .008, .35, 25, .28, .4, .12)
    e = np.minimum(c.y, c.h - c.y)
    a.over(gold(c, seed=26), ss(.0062, .0045, np.abs(c.y - c.h * .80)), .0014)
    for k_ in (-.10, 0, .10):
        d, _ = disc(c, c.w / 2 + k_, c.h * .42)
        a.over(M(c, shade(rgb('#a92a24'), 1 + .2 * np.sin(d * 900)), 0.001, .5), ss(.0105, .0085, d)); a.tint(.55, ss(.0145, .0105, d) * ss(.0085, .0105, d))
    return a
for i, y in enumerate((1.080, 1.022, .966)):
    b.belt(lamepaint, y, half=.033, grow=.016 + .006 * i, tilt=.05, t=.010, dens=1.2)

def coatpaint(c):
    k = cloth(c, rgb(NAVY), .0050, 'twill', wear=.42, seed=30, fold=.004, folddir=(2.4, 11))
    lin = cloth(c, rgb('#5a2622'), .0046, 'plain', wear=.2, seed=31, fold=.003)
    k.over(lin, c.side)
    ed = np.minimum(c.px, c.pw - c.px)
    k.over(cloth(c, rgb('#1b2242'), .004, seed=32), ss(.022, .020, ed) * (1 - c.side), .0016)
    stitches(k, c, (ed - .026), c.y, '#8f8463', .016, .010, .0016)
    stitches(k, c, (c.h - c.y) - .055 - .01 * np.sin(c.px * 40), c.px, '#8f8463', .016, .010, .0016)
    # patch
    pd = np.maximum(np.abs(c.px - c.pw * .30) - .040, np.abs(c.y - c.h * .56) - .046)
    pk = ss(.002, -.002, pd) * (1 - c.side)
    k.over(cloth(c, rgb('#3a4a78'), .006, 'canvas', wear=.5, seed=33), pk, .002); stitches(k, c, pd + .007, c.px + c.y, '#c9b88c', .013, .008, .0017)
    k = grime(k, c, .55, up=1 - ss(.45, 1.0, c.v), col='#2a221b', seed=34)
    return k
def coatfn(U, V):
    a = lerp(.50, TAU - .50, U)                # open at the front
    fl = 1 + .62 * V + .10 * np.sin(a * 5 + .6) * V
    x = np.cos(a) * (.128 * fl) - .012 - .045 * V * (np.cos(a) < 0) ; z = np.sin(a) * (.160 * fl)
    hem = .012 * np.sin(a * 11) + .016 * np.sin(a * 6 + 1) + .030 * np.maximum(0, np.sin(a * 3.1 + 2.0)) ** 3
    y = .905 - V * (.555 - .06 * np.cos(a)) + hem * V ** 6
    return np.stack([x, y, z], -1)
w = m.cloth('coat', 'hips', coatfn, 7, 3, stiff=.16, damp=.06, rad=.022, wind=1.0)
P, pu, sd = panel(coatfn, 34, 14, .011)
m.add(P, coatpaint, w, wrap=True, pu=pu, side=sd, dens=.82, name='coat')
# coat's upper: vest shape over the shoulders, open front with a stand collar
def vestfn(U, V):
    a = lerp(.60, TAU - .60, U)
    t = V
    y = 1.200 - .312 * V
    W = curve([(0, .082), (.12, .132), (.30, .198), (.5, .206), (1, .170)], V); D = curve([(0, .078), (.12, .102), (.3, .130), (.5, .148), (1, .134)], V)
    return np.stack([np.cos(a) * D - .004, y + .012 * np.cos(a) * (1 - V), np.sin(a) * W], -1)
P, pu, sd = panel(vestfn, 30, 12, .012)
def vestpaint(c):
    k = coatpaint(c)
    az = np.arctan2(c.P[..., 2], c.P[..., 0])
    # the clan mark: a hawk's three feathers in a ring, on the back
    dx = c.P[..., 2]; dy = c.P[..., 1] - 1.055; back = (c.P[..., 0] < -.03) * (1 - c.side)
    r = np.hypot(dx, dy)
    g = ss(.004, .0025, np.abs(r - .064))
    for q in (-.62, 0, .62):
        u = dx * np.cos(q) + dy * np.sin(q); v = -dx * np.sin(q) + dy * np.cos(q) + .03
        g = np.maximum(g, ss(1.0, .86, np.hypot(u / .0125, (v - .030) / .042)) * ss(.0016, .003, np.abs(u)))
    k.over(M(c, shade(rgb('#cbb27a'), .85 + .3 * fbm(c.P, 60, 3, 3)), .0010, .7, 0, 0, .4), g * back * .92)
    return k
m.add(P, vestpaint, b.tor, wrap=True, pu=pu, side=sd, dens=1.0, name='vest')
P = lathe([(.098, 1.232), (.110, 1.225), (.116, 1.195), (.122, 1.165), (.112, 1.16), (.104, 1.19), (.092, 1.222), (.098, 1.232)], 26, 10); P[..., 0] = P[..., 0] * .9 - .012
m.add(P, lambda c: stitches(cloth(c, rgb('#1b2242'), .004, seed=36, fold=.002), c, c.y - .012, c.x, '#8f8463'), 'chest', wrap=True, out='flip', name='collar')

def coatlike(c):
    k = cloth(c, rgb(NAVY), .0050, 'twill', wear=.42, seed=40, fold=.003, folddir=(6, 6))
    k.h += creases(c, .0034, .80, .10, 30, 41)
    return k
def sleevep(c):
    k = coatlike(c); stitches(k, c, c.h - c.y - .022, c.x, '#8f8463', .016, .010, .0016)
    k.over(cloth(c, rgb('#1b2242'), .004, seed=42), ss(.016, .013, c.h - c.y), .002)
    return grime(k, c, .35, seed=43)
for k in 'RL':
    b.sleeve(k, sleevep, -.30, 1.30, [(-.3, .064), (0, .082), (.5, .070), (1.0, .068), (1.30, .080)], nu=18, nv=22, dens=.95, capb=.012, prof=wrinkle(.055, 5, 2 if k == 'R' else 5, .78))
    # forearm: bound hemp under chain
    b.sleeve(k, lambda c: wraps(c), 1.10, 1.98, [(1.1, .056), (1.5, .056), (1.98, .046)], nu=14, nv=9, dens=1.0, name='wrap')
def wraps(c, col=HEMP, w=.021, slope=.35, seed=50):
    t = c.y / w + c.u * 1.0 * np.sign(slope); i = np.floor(t); f = t - i
    k = cloth(c, rgb(col), .0036, 'canvas', wear=.3, seed=seed)
    k.tint(1 - .42 * ss(.80, 1.0, f) - .1 * (rnd(i, seed) > .5), np.ones_like(f)); k.h += .0022 * f - .003 * ss(.93, 1, f)
    return grime(k, c, .5, seed=seed + 1, col='#3a2b1c')
chainp = lambda c: iron(c, '#6b7078', .6, .15, 51, .34, .8)
A = b.arm['L']; Xh = b.hand['L']['X']
pts = []
for i in np.linspace(0, 1, 60):          # the chain wound round the near forearm
    t = .22 + .60 * i; c0 = A[1] + (A[2] - A[1]) * t; a = i * TAU * 3.6
    n1 = unit(np.cross(Xh, v3(1, 0, 0))); n2 = np.cross(Xh, n1); r = .0635 - .010 * i
    pts.append(c0 + n1 * np.cos(a) * r + n2 * np.sin(a) * r)
chainlinks(m, pts, .0115, .0036, bone='foreL', paint=chainp)
end = np.array(pts[-1]); names = m.chain('weight', 'foreL', [end + v3(0, -.055 * i, 0) for i in range(5)], stiff=.0, damp=.02, rad=.012, wind=.1, grav=1.6)
chainlinks(m, [end + v3(0, -.055 * i, 0) for i in range(5)], .0115, .0036, names=names, paint=chainp)
wp = end + v3(0, -.255, 0)
m.add(loft([wp + v3(0, .042, 0), wp + v3(0, .01, 0), wp + v3(0, -.05, 0)], [(0, .008), (.3, .021), (.55, .025), (1, .004)], nu=6, nv=8, start=.3), lambda c: iron(c, '#565b63', .7, .2, 53, .4), names[-1], wrap=True, name='bob')

for k in 'RL':
    b.glove(k, lambda c: leather(c, rgb('#25222a'), .006, .45, 60), lambda c: seam(leather(c, rgb('#25222a'), .006, .5, 61), c.y - c.h * .52, .003), fat=1.04)
    P = b.hand[k]['at']
    pl = loft([P(-.030, .012, 0), P(.02, .026, 0), P(.066, .024, 0)], [(0, .036), (.5, .040), (1, .034)], [(0, .008), (1, .008)], nu=12, nv=6, up=b.hand[k]['T'], power=3.4, capa=.01, capb=.01)
    m.add(pl, lambda c: rivet(iron(c, '#4a4e57', .6, .1, 62, .38), c, [c.w * .25, c.w * .25], [c.h * .3, c.h * .7], .005), 'hand' + k, wrap=True, name='plate')

# --- sash with a gold clasp, knot and tails
def sash(c):
    k = cloth(c, rgb(RED), .0040, 'plain', wear=.25, seed=70, fold=.0)
    k.h += .0038 * np.sin(c.v * 17 + 2.2 * fbm(np.stack([c.x * 6, c.y * 0, c.x * 0], -1), 1, 2, 4)); k.tint(.72, ss(.2, -.9, np.sin(c.v * 17)) * .5)
    return grime(k, c, .22, seed=71)
b.belt(sash, .885, half=.052, grow=.028, t=.014, dens=1.15)
b.belt(lambda c: rope(c, '#d9b25a', .02, 72), .885, half=.0085, grow=.043, t=.008, dens=1.0)
p, n = b.onbody(.885, .0, .050)
buckle(m, Place(p, axes(x=n, y=(0, 1, 0))), 'hips', .058, .050, .013, .011, seed=73)
kp, kn = b.onbody(.885, -2.35, .045)
m.add(ball(kp, (.030, .034, .036), 14, 10, lambda P, D: P * (1 + .13 * np.sin(D[..., 1:2] * 8 + D[..., 2:3] * 8))), sash, 'hips', wrap=True, name='knot')
for i, (dz, L) in enumerate(((-.028, .40), (.026, .33))):
    tails(m, f'sash{i}', 'hips', kp + v3(-.02, -.012, dz), (-.25, -1, dz * 4), L, .066, lambda c: grime(fringe(cloth(c, rgb(RED), .0040, wear=.3, seed=74, fold=.003, folddir=(3, 20)), c), c, .35, seed=75), segs=3, nv=10, stiff=.05, damp=.04, rad=.02, wind=1.3, ragged=.02)
def fringe(k, c):
    k.over(gold(c, seed=76), ss(.006, .004, np.abs(c.h - c.y - .045)) * .8, .001)
    k.tint(.55, ss(.030, .0, c.h - c.y) * (np.sin(c.px * 700) > 0) * .7)
    return k

def flapfn(U, V):
    a = (U - .5) * 1.35; r = 1 + .34 * V
    return np.stack([np.cos(a) * .138 * r, .885 - V * (.30 + .03 * np.cos(a * 4)), np.sin(a) * .165 * r], -1)
w = m.cloth('flap', 'hips', flapfn, 3, 3, stiff=.10, damp=.06, rad=.016)
P, pu, sd = panel(flapfn, 12, 10, .009)
def flap(c):
    k = trousers(c); ed = np.minimum(c.px, c.pw - c.px)
    k.over(cloth(c, rgb('#4d1f1c'), .004, seed=77), np.maximum(ss(.014, .012, ed), ss(.018, .016, c.h - c.y)), .0015)
    stitches(k, c, ed - .019, c.y, '#b7a273', .014, .009, .0016); return k
m.add(P, flap, w, wrap=True, pu=pu, side=sd, dens=.9, name='flap')

# --- legs: quilted black trousers, hemp-bound shins, split-toe boots
for k in 'RL':
    b.limb(k, trousers, -.16, 1.24, [(-.16, .104), (.1, .112), (.5, .106), (.95, .092), (1.12, .096), (1.24, .078)], nu=18, nv=22, prof=wrinkle(.045, 5, 1 if k == 'R' else 4, .85))
    b.limb(k, lambda c: wraps(c, HEMP, .024, .35, 84), 1.12, 1.92, [(1.12, .066), (1.35, .071), (1.92, .054)], nu=16, nv=10, name='shin')
    b.boot(k, lambda c: bootp(c), sole=lambda c: leather(c, rgb('#3a2c20'), .008, .6, 90), top=.165, r=.058, width=.063)
def bootp(c):
    k = leather(c, rgb('#26232b'), .0065, .5, 86, .5)
    for q in (.30, .70): stitches(k, c, (c.u - q) * c.w * .8, c.y, '#cdb47a', .014, .009, .0018)
    k.over(leather(c, rgb('#15131a'), .005, .3, 87), ss(.79, .80, c.v), .002); stitches(k, c, (c.v - .775) * c.h, c.x, '#cdb47a', .014, .009, .0018)
    s_ = ss(.006, .001, np.abs(c.u - .5 - (0 if True else 0)) * c.w) * ss(.82, .88, c.v); k.h -= s_ * .006; k.tint(.4, s_)
    return grime(k, c, .3, up=np.clip(c.P[..., 1] / .12, 0, 1), col='#30271d', seed=88)

# --- scabbard on the back, shoulder strap
sd0 = unit(v3(.10, 1, .72)); c0 = v3(-.196, 1.03, -.02)
SF = Place(c0, axes(x=unit(np.cross(sd0, (1, 0, 0))), y=sd0))
m.add(SF(loft([(.0, .40, 0), (-.004, .1, 0), (-.022, -.20, 0), (-.050, -.46, 0)], [(0, .026), (1, .021)], [(0, .014), (1, .011)], nu=14, nv=14, up=(1, 0, 0), power=2.6, capa=.004, capb=.02)),
      lambda c: scab(c), 'chest', wrap=True, dens=1.0, name='scabbard')
def scab(c):
    k = leather(c, rgb('#17151b'), .02, .15, 91, .16, .1, .2)
    for y in (.02, .17, .55): band(k, c, y, .009, gold(c, seed=92), .002)
    k.over(rope(c, RED, .02, 93), ss(.026, .024, np.abs(c.y - .10)), .002)
    return k
st = [b.onbody(y, a, .030, 'vest')[0] for y, a in ((1.17, .75), (1.10, .38), (1.02, .02), (.95, -.35), (.92, -.8))]
def strap(c): return leather(c, rgb('#4a3222'), .006, .5, 95)
m.add(loft([(-.12, 1.19, .11)] + st + [(-.10, .92, -.155), (-.16, .95, -.10)], .017, .005, nu=10, nv=22, up=(0, 1, 0), power=3), strap, b.tor, wrap=True, name='strap')

# --- the blade
F = b.hold('R')
wrapgrip(m, F, 'wpnR', .235, .0150, -.125, '#1d1c24', '#e4dcc6', 100)
ring(m, F, 'wpnR', .116, .040, .009, lambda c: gold(c, seed=101), 1.18, 20)
ring(m, F, 'wpnR', .128, .019, .016, lambda c: gold(c, seed=102), 1.5)
ring(m, F, 'wpnR', -.130, .0185, .018, lambda c: gold(c, seed=103), 1.2)
blade(m, F, 'wpnR', .80, .034, .0085, .052, .075, seed=104, y0=.134)
tails(m, 'tassel', 'wpnR', F(v3(-.01, -.130, 0)), -F.R[:, 1] + v3(0, -.6, 0), .13, .018, lambda c: cloth(c, rgb(RED), .003, seed=105), segs=2, nv=5, nu=2, t=.008, stiff=.0, damp=.03, rad=.01, wind=1.2)
m.meta['wpn'] = dict(R=dict(y0=.13, y1=.93, x=-.03, r=.03))
m.build(size=int(os.environ.get('SIZE', 2048)))
