"""Shade: iron raven mask under a deep cowl, a cloak of long feathers, quilted black, red belt of vials, a crow on her shoulder, short blade held point-down."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *

BLACK, COAL, RED, PALE, IRON, BLUE = '#1b1b22', '#26252d', '#a5231f', '#b9b2a4', '#4a4e57', '#2e3b57'
m = Model('shade'); b = Body(m, hipY=.835, headY=1.262, neckY=1.212, chestY=1.045, spineY=.925, shY=1.160, shW=.165, thigh=.372, shin=.348, limb=.86, arm=.94, chest=.92, belly=.74, hand=.94, boot=.92, headR=.262, hipW=.098, headUp=.215)
S = b.S; hc = b.hc

# --- the mask: black iron, a heavy V brow, a raven's bill
def beak(P, D):
    P = P.copy(); x, y, z = D[..., 0], D[..., 1], D[..., 2]
    r = np.exp(-(z / .13) ** 2) * np.exp(-((y + .30) / .24) ** 2) * (x > 0)
    P[..., 0] += .062 * r; P[..., 1] -= .040 * r
    br = np.exp(-((y - (.10 + .42 * np.abs(z))) / .075) ** 2) * (x > .2) * ss(.86, .6, np.abs(z)); P[..., 0] += .020 * br; P[..., 1] -= .008 * br
    ck = np.exp(-((y + .34) / .10) ** 2 - ((np.abs(z) - .52) / .2) ** 2) * (x > 0); P[..., 0] += .010 * ck
    return P
def mask(c):
    d = (c.P - hc) / b.R; y, z = d[..., 1], d[..., 2]
    k = iron(c, '#6b717e', .7, .22, 3, .44, 1.0, .9); br = fbm(np.stack([d[..., 2] * 3, d[..., 1] * 26, d[..., 0] * 3], -1), 1, 4, 8); k.tint((.92 + .17 * (br + .5)).astype(np.float32), 1)      # drawn over with a file, crown to chin
    k.tint(.52, ss(.55, .95, np.abs(z)) * .9); k.tint(.62, ss(-.45, -.85, y) * .8)
    k.tint(.30, ss(.0, 1, np.exp(-((y - (-.02 + .20 * np.abs(z))) / .09) ** 2) * ss(.78, .5, np.abs(z))) * .85)     # sunk sockets
    e = y - (.155 + .40 * np.abs(z)); k.over(iron(c, '#a9aeb8', .6, .05, 5, .34, .9, .3), ss(.022, .016, np.abs(e)) * ss(.86, .8, np.abs(z)) * (d[..., 0] > 0), .0015)
    seam(k, np.abs(z) * b.R - .002 + (y > .1) * 9, .0022, .0014, .35)
    for q in (-1, 1):
        seam(k, (y + .62 + .5 * (z * q - .30) ** 1) * b.R * .8 + (z * q < .06) * 9, .002, .0012, .4)
        a = np.hypot(y + .30, z * q - .60) * b.R; k.over(gold(c, seed=6), ss(.0075, .006, a), .002)
    for i in range(3): k.tint(.15, ss(.0035, .0025, np.abs(np.abs(z) * b.R - .050 - i * .012 + .25 * (y + .55) * b.R)) * ss(.09, .07, np.abs(y + .55)) * (d[..., 0] > 0))
    k.metal *= .62
    return k
b.head(mask, deform=beak, dens=1.25)
def eyeglow(c):
    k = plain(c, '#c4dcf2', .3); r = np.hypot((c.u - .5) / .5, (c.v - .5) / .5); k.glow += .55 * ss(1.1, .2, r) + .15; k.paint(rgb('#8fb4d8'), ss(.4, 1, r) * .6); return k
b.eyes(az=.36, el=.015, tall=.0135, wide=.041, deep=.014, paint=eyeglow, slant=.42)
b.neck(lambda c: cloth(c, rgb(COAL), seed=8), r=.048)

# --- cowl: deep, lined in blue-grey, falling to a point behind
def cowlfn(U, V):
    a = (U - .5) * TAU * .93                       # 0 at the top, open under the chin
    top = np.cos(a); rim = .78 - .20 * np.clip(top, 0, 1) + .46 * np.clip(-top, 0, 1) ** 2
    ph = lerp(rim, 3.10, V ** .92); rr = b.R * (1.115 + .05 * np.sin(V * PI) + .05 * (1 - V) ** 6)
    y = np.sin(ph) * np.cos(a); z = np.sin(ph) * np.sin(a); x = np.cos(ph)
    pk = np.exp(-((V - .80) / .20) ** 2) * np.clip(top * .8 + .4, 0, 1); low = np.clip(-y, 0, 1)
    P = np.stack([hc[0] + x * rr - .085 * pk, hc[1] + y * rr * (1.0 + .05 * low) + .060 * pk + .034 * np.exp(-(a / .30) ** 2) * (1 - V) ** .5, hc[2] + z * rr * (1 - .06 * low - .05 * np.clip(top, 0, 1))], -1)
    P[..., 0] += .045 * np.exp(-(a / .5) ** 2) * (1 - V) ** 2
    f = np.sin(np.abs(a) * 5 - 7 * V + 1) * .011 * sst(0, .3, V) * (1 - .5 * V) + np.sin(np.abs(a) * 11 + V * 9) * .005 * sst(.1, .4, V); P += unit(P - hc) * f[..., None]
    return P
P, pu, sd = panel(cowlfn, 44, 20, .012)
def cowl(c):
    k = cloth(c, rgb('#15151b'), .0048, 'twill', wear=.35, seed=20, fold=.003, folddir=(6, 8))
    k.over(cloth(c, rgb('#242b3a'), .0044, seed=21), 1 - c.side)
    e = c.v * c.h; k.over(leather(c, rgb('#2a2024'), .005, .4, 22), ss(.017, .015, e) * 1.0, .002); stitches(k, c, e - .020, c.px, '#a39a88', .012, .0075, .0015)
    seam(k, (c.px - c.pw / 2), .003, .002, .5); stitches(k, c, np.abs(c.px - c.pw / 2) - .008, c.y, '#5c5a5e', .014, .008, .0014)
    return grime(k, c, .3, col='#1c1b1e', seed=23)
m.add(P, cowl, 'head', wrap=True, pu=pu, side=sd, dens=.95, name='cowl')
blk = lambda c: feather(c, rgb('#1b1d27'), rgb('#3d4e72'), seed=int(c.w * 9999) % 97)
for r_, (v, n_) in enumerate(((.74, 7), (.56, 8), (.38, 9), (.20, 6))):       # feathers laid back over the cowl
    for i in range(n_):
        a = (i - (n_ - 1) / 2) * (.40 - .03 * r_); u = .5 + a / (TAU * .93); q = cowlfn(np.array([[u, u]]), np.array([[v, v + .02]]))[0]; p = q[0]; n = unit(p - hc); d = unit(q[1] - q[0])
        plume(m, p + n * .002, d + n * (.20 + .10 * rnd(i + r_ * 9, 3)) + v3(-.25, .10, 0), n, .17 + .05 * rnd(i, r_), .058, 'head', blk, bend=-.04)
hk = hc + v3(b.R * .93, .215, 0)
plate(m, Place(hk + v3(-.005, .020, 0), axes(x=v3(.72, .7, 0), y=v3(-.7, .72, 0))), 'head', (.15, .8, 1, .7, .05), .040, .060, .010, lambda c: gold(c, seed=25), nu=8, nv=8, name='badge')

# --- quilted black, laced bodice, red belt
def jack(c):
    k = quilt(c, cloth(c, rgb(BLACK), .0045, 'twill', wear=.35, seed=30), .040, .0045)
    return grime(k, c, .15, seed=31)
b.torso(jack, 0.0, dens=.9, breast=.020, w=[(0, .058), (.09, .092), (.2, .142), (.34, .146), (.52, .112), (.66, .108), (.86, .142), (1, .142)], d=[(0, .056), (.09, .070), (.2, .094), (.36, .108), (.55, .090), (.70, .086), (.86, .110), (1, .108)])
def bodice(c):
    k = leather(c, rgb('#1d1a1f'), .007, .5, 35, .42)
    e = np.minimum(c.y, c.h - c.y); stitches(k, c, e - .010, c.x, '#8c8073', .013, .008, .0015)
    for q in (.30, .40, .60, .70): seam(k, c.x - c.w * q, .003, .002, .5)
    d = c.x - c.w * .5; k.tint(.35, ss(.012, .006, np.abs(d))); t = (c.y / .018) % 1
    lace = np.minimum(np.abs(d - (t - .5) * .040), np.abs(d + (t - .5) * .040)); k.over(rope(c, '#8a2a24', .01, 36), ss(.0030, .0018, lace) * (np.abs(d) < .021), .0025)
    ys = np.arange(.009, c.h, .018); rivet(k, c, np.r_[np.full(len(ys), c.w * .5 - .021), np.full(len(ys), c.w * .5 + .021)], np.r_[ys, ys], .0042, o=gold(c, seed=37), lift=.002)
    return k
b.belt(bodice, 1.003, half=.066, grow=.008, t=.010, dens=1.2)
for z in (-1, 1):       # straps that cross over the chest
    q = [b.onbody(y, z * a, .010)[0] for y, a in ((1.07, .55), (1.11, .40), (1.15, .52), (1.185, 1.0))]
    m.add(loft(q + [v3(-.06, 1.19, z * .10)], .014, .004, nu=8, nv=12, up=(0, 1, 0), power=3), lambda c: stitches(leather(c, rgb('#2c2020'), .006, .5, 38), c, c.x - c.w * .25, c.y, '#8c8073'), b.tor, wrap=True, name='strap')
def redbelt(c):
    k = leather(c, rgb(RED), .007, .55, 40, .42); e = np.minimum(c.y, c.h - c.y); stitches(k, c, e - .006, c.x, '#d8b780', .012, .0075, .0014); return grime(k, c, .3, seed=41)
b.belt(redbelt, .905, half=.024, grow=.016, tilt=.06, t=.011, dens=1.2)
b.belt(lambda c: leather(c, rgb('#241c1c'), .007, .5, 42), .862, half=.017, grow=.024, tilt=-.10, t=.010, dens=1.1)
p, n = b.onbody(.905, 0, .036); buckle(m, Place(p + v3(0, .006, 0), axes(x=n, y=(0, 1, 0))), 'hips', .050, .046, .012, .010, paint=lambda c: iron(c, '#8b8f98', seed=43))
for i, (az, gl, gw) in enumerate(((.62, '#274a7a', .9), (.88, '#3a1a1a', .0), (1.12, '#2c3a26', .0), (-.62, '#4a3a1c', .0), (-.88, '#22272f', 0))):
    p, n = b.onbody(.890, az, .036); F = Place(p + v3(0, -.030, 0), axes(x=n, y=v3(.12 * np.cos(az), 1, .12 * np.sin(az))))
    bottle(m, F, 'hips', .0135, .046, gl, gw, 44 + i)
    m.add(F(lathe([(.0150, .016), (.0165, .013), (.0165, .003), (.0150, .0)], 12, 5)), lambda c: leather(c, rgb('#3a2620'), .005, seed=45), 'hips', wrap=True, dens=.8, name='loop')
for az, z in ((1.75, 1), (-1.75, -1)):   # pouches
    p, n = b.onbody(.875, az, .040); F = Place(p + v3(0, -.028, 0), axes(x=n, y=(0, 1, 0)))
    m.add(box(F, (.040, .074, .062)), lambda c: rivet(stitches(leather(c, rgb('#2a2022'), .007, .55, 46), c, c.y - c.h * .50, c.x, '#8c8073'), c, [c.w * .5], [c.h * .44], .006), 'hips', wrap=True, dens=1.0, name='pouch')

# --- scarf: pale, worn, two tails
rg = [v3(np.cos(a) * .098 + .010, 1.206 + .020 * np.cos(a * 1.0 + 2.8) - .012 * np.cos(a), np.sin(a) * .100) for a in np.linspace(-PI, PI, 29)]; rg[-1] = rg[0]
def scarf(c):
    k = cloth(c, rgb(PALE), .0046, 'canvas', wear=.3, seed=50); w = np.sin(c.u * TAU * 3 + 3.5 * np.sin(c.v * TAU * 2) + c.v * 9); k.h += .0042 * w; k.tint(.62, ss(-.2, -1, w) * .8)
    return grime(k, c, .45, col='#4a4238', seed=51)
m.add(loft_closed(np.array(rg), .036, .030, nu=12), scarf, {'chest': .7, 'neck': .3} if False else 'chest', wrap=True, dens=1.0, name='scarf')
rg2 = [v3(np.cos(a) * .088 + .016, 1.238 + .010 * np.cos(a * 2 + 1), np.sin(a) * .088) for a in np.linspace(-PI, PI, 25)]; rg2[-1] = rg2[0]
m.add(loft_closed(np.array(rg2), .024, .022, nu=10), scarf, 'neck', wrap=True, dens=1.0, name='scarf2')
def tailp(c):
    k = cloth(c, rgb(PALE), .0046, 'canvas', wear=.3, seed=52, fold=.003, folddir=(3, 18)); y = c.h - c.y
    for q in (.045, .060): k.over(cloth(c, rgb(RED), .004, seed=53), ss(.005, .004, np.abs(y - q)))
    return grime(k, c, .5, up=np.clip(y / c.h * 2, 0, 1), col='#4a4238', seed=54)
for i, (z, L) in enumerate(((-.05, .46), (-.09, .34))):
    tails(m, f'sc{i}', 'chest', v3(-.085, 1.195, z), (-1, -.7, z), L, .075, tailp, segs=4, nv=11, stiff=.03, damp=.035, rad=.02, wind=2.6, ragged=.02)

# --- cloak of feathers from the shoulders
def cloakfn(U, V):
    a = lerp(1.62, TAU - 1.62, U); q = np.abs(U - .5) * 2
    r0 = .118 + .012 * np.sin(a * 9) * V; sp = sst(0, .22, V)
    x = np.cos(a) * (r0 + .085 * sp + .10 * V) - .025; z = np.sin(a) * (.128 + .100 * sp + .105 * V)
    y = 1.205 - .075 * sp - .80 * V + .085 * q ** 2 * V + .018 * np.sin(a * 8) * V ** 5
    return np.stack([x, y, z], -1)
w = m.cloth('cloak', 'chest', cloakfn, 6, 4, stiff=.10, damp=.055, rad=.026, wind=1.1)
P, pu, sd = panel(cloakfn, 34, 18, .012)
def cloak(c):
    k = plumage(c, rgb('#1e202a'), rgb('#4b5d80'), .115, .062, 60)
    k.over(cloth(c, rgb('#451615'), .0046, 'twill', wear=.25, seed=61, fold=.004), c.side)
    return grime(k, c, .35, up=1 - ss(.6, 1, c.v), col='#2a2622', seed=62)
m.add(P, cloak, w, wrap=True, pu=pu, side=sd, dens=.85, name='cloak')
for i in range(15):       # long quills along the hem
    u = (i + .5) / 15; q = cloakfn(np.array([[u, u]]), np.array([[.90, 1.0]]))[0]; d = unit(q[1] - q[0]); a = lerp(1.62, TAU - 1.62, u); n = v3(np.cos(a), 0, np.sin(a)); ww = w(None, np.array([[u]]), np.array([[.97]]))
    plume(m, q[0] + n * .006, d, n, .20 + .04 * rnd(i, 4), .066, {k: float(np.ravel(v)[0]) for k, v in ww.items() if np.ravel(v)[0] > .02} if False else (lambda P, U, V, u=u: w(P, np.full(U.shape, u), .90 + V * .10)), blk, bend=.04)
for i in range(13):       # a ruff of short feathers over the shoulders
    a = lerp(1.05, TAU - 1.05, i / 12); p = v3(np.cos(a) * .095 - .012, 1.200, np.sin(a) * .118); n = v3(np.cos(a) * .4, 1, np.sin(a) * .4)
    plume(m, p, v3(np.cos(a), -.55, np.sin(a)), n, .150, .058, 'chest', blk, bend=-.22)

# --- arms: quilted sleeves, an iron vambrace, leather gloves
def slv(c):
    k = quilt(c, cloth(c, rgb('#1c1c23'), .0045, 'twill', wear=.35, seed=70), .034, .004); k.h += creases(c, .004, .62, .10, 32, 71); return grime(k, c, .15, seed=72)
for k in 'RL':
    b.sleeve(k, slv, -.30, 1.45, [(-.3, .058), (0, .072), (.5, .062), (1.0, .056), (1.45, .056)], nu=16, nv=18, prof=wrinkle(.045, 5, 3 if k == 'R' else 6, .72))
    if k == 'L':
        b.sleeve(k, lambda c: wrapsp(c), 1.30, 1.98, [(1.3, .054), (1.98, .044)], nu=14, nv=8, name='wrap')
    A = b.arm[k]; X = b.hand[k]['X']; Y = b.hand[k]['Y']
def wrapsp(c):
    t = c.y / .019 + c.u; i = np.floor(t); f = t - i; k = cloth(c, rgb('#4b463f'), .0038, 'canvas', seed=73); k.tint(1 - .45 * ss(.78, 1, f), 1); k.h += .002 * f; return grime(k, c, .4, seed=74)
def vamb(c):
    k = iron(c, IRON, .7, .10, 75, .34, .9, .6); e = np.minimum(c.y, c.h - c.y); k.over(gold(c, seed=76), ss(.0055, .0045, np.abs(e - .006)), .0014)
    # a raven's wing cut into the plate
    for i in range(5):
        a = c.x - c.w * .25; d = np.abs(a - (.010 + .008 * i) * np.sin(np.clip(c.v * 1.25 - .1 * i, 0, 1) * PI) + .02 - i * .002); seam(k, d + (np.abs(c.v - .5) > .36) * 9, .0014, .0010, .25)
    rivet(k, c, [c.w * q for q in (.05, .45, .05, .45)], [.016, .016, c.h - .016, c.h - .016], .005)
    return k
b.sleeve('R', vamb, 1.12, 1.96, [(1.1, .068), (1.3, .066), (1.7, .055), (1.96, .056)], nu=18, nv=10, dens=1.2, name='vambrace', capa=-.004, capb=-.004)
A = b.arm['R']; Xr = b.hand['R']['X']; Yr = b.hand['R']['Y']
for i in range(3): plume(m, A[1] + (A[2] - A[1]) * (.55 - .16 * i) + Yr * .060, -Xr * 1.0 + Yr * .55, Yr, .115 - .012 * i, .026, 'foreR', lambda c: iron(c, '#6b707b', .5, 0, 77, .3), bend=.05, tip=.7)
for k in 'RL':
    b.glove(k, lambda c: leather(c, rgb('#1d1a20'), .006, .45, 80), lambda c: seam(leather(c, rgb('#1d1a20'), .006, .45, 81), c.y - c.h * .5, .003), fat=.94)
# shoulder: three overlapped iron feathers on the sword side
for i in range(3):
    F = Place(v3(-.004, 1.196 - .022 * i, .152 + .034 * i), axes(x=v3(.05, 1 - .28 * i, .5 + .3 * i), y=v3(0, .5 + .3 * i, -1 + .28 * i)))
    plate(m, F, 'clavR' if i == 0 else 'armR' if False else 'clavR', (.55, .95, 1, .9, .55, .15), .135 - .010 * i, .085, .020, lambda c: stitches(iron(c, '#454952', .7, .12, 82, .34, .9, .5), c, c.x - c.w * .25, c.y, '#1a1a1e', .5, .49, .002), dens=1.1)

# --- legs: slim, thigh strap with throwing quills, tall boots with greaves
def tro(c):
    k = cloth(c, rgb('#211f27'), .0048, 'twill', wear=.4, seed=90, fold=.003, folddir=(3, 9)); k.h += creases(c, .0035, .60, .08, 30, 91); stitches(k, c, c.u * c.w - c.w * .5, c.y, '#6d6458', .014, .009, .0015); return k
def boot(c):
    k = leather(c, rgb('#211d22'), .0065, .5, 92, .46); 
    for y in (.035, .085, .135):
        band(k, c, y, .010, leather(c, rgb('#4a2a24'), .005, .5, 93), .002); rivet(k, c, [c.w * .24], [y], .0065, o=gold(c, seed=94))
    return grime(k, c, .3, up=np.clip(c.P[..., 1] / .14, 0, 1), col='#30271d', seed=95)
for k, z in (('R', 1), ('L', -1)):
    b.limb(k, tro, -.18, 1.50, [(-.18, .108), (.05, .114), (.5, .096), (.95, .076), (1.1, .070), (1.5, .056)], nu=18, nv=16, prof=wrinkle(.020, 4, 2, .9))
    b.boot(k, boot, sole=lambda c: leather(c, rgb('#2a221c'), .008, .6, 96), top=.335, r=.062, width=.060)
    A = b.leg[k]; dn = unit(A[2] - A[1])
    plate(m, Place(A[1] + dn * .160 + v3(.054, 0, 0), axes(x=v3(1, .06, 0), y=-dn)), 'shin' + k, (.55, 1, .92, .82, .7, .45), .082, .215, .020, lambda c: vamb(c), dens=1.1, name='greave')
    m.add(ball(A[1] + v3(.052, -.004, 0), (.030, .046, .044), 14, 10), lambda c: rivet(iron(c, IRON, .7, .1, 97, .34, .9, .6), c, [c.w * .5], [c.h * .5], .009, o=gold(c, seed=98)), 'shin' + k, wrap=True, name='knee')
A = b.leg['R']; t0 = A[0] + (A[1] - A[0]) * .50
rg = [t0 + v3(np.cos(a) * .088, .004 * np.cos(a), np.sin(a) * .088) for a in np.linspace(0, TAU, 21)]; rg[-1] = rg[0]
m.add(loft_closed(np.array(rg), .016, .004, nu=8, power=3), lambda c: leather(c, rgb('#4a2a24'), .006, .5, 99), 'thighR', wrap=True, dens=.9, name='garter')
for i in range(4):
    a = 1.0 + i * .33; n = v3(np.cos(a), 0, np.sin(a)); plume(m, t0 + n * .096 + v3(0, .050, 0), v3(.05, -1, 0), n, .115, .022, 'thighR', lambda c: iron(c, '#7b818c', .5, 0, 100, .28), bend=.0, nv=4)
# front and back tabards
def tab(c):
    k = cloth(c, rgb('#1d1c24'), .0046, 'twill', wear=.4, seed=101, fold=.003, folddir=(3, 14)); e = np.minimum(c.px, c.pw - c.px); hem = c.h - c.y
    k.over(cloth(c, rgb('#6e1f1c'), .004, seed=102), np.maximum(ss(.013, .011, e), ss(.016, .014, hem)), .0015); k.over(cloth(c, rgb('#3a1615'), .004, seed=103), c.side)
    x, y = c.px - c.pw / 2, c.y - c.h * .60      # the crow's foot
    g = 9 * np.ones_like(x)
    for q in (-.6, 0, .6): xx = x * np.cos(q) - y * np.sin(q); yy = x * np.sin(q) + y * np.cos(q); g = np.minimum(g, np.maximum(np.abs(xx) - .0055 * np.clip(1 - yy / .06, .15, 1), np.maximum(-yy, yy - .052)))
    xx, yy = x, -y; g = np.minimum(g, np.maximum(np.abs(xx) - .0045 * np.clip(1 - yy / .05, .2, 1), np.maximum(-yy, yy - .036)))
    k.over(M(c, shade(rgb('#b9b2a4'), .9 + .2 * fbm(c.P, 70, 2, 4)), .0008, .7, 0, 0, .4), ss(.001, -.001, g) * (1 - c.side) * .9)
    return grime(k, c, .3, up=1 - c.v * .7, seed=104)
for nm, a0, L in (('tabf', 0, .40), ('tabb', PI, .30)):
    def fn(U, V, a0=a0, L=L):
        a = a0 + (U - .5) * 1.15 * (1 if a0 == 0 else 1); r = 1 + .30 * V; return np.stack([np.cos(a) * .128 * r, .880 - V * (L - .05 * np.abs(U - .5) * 2), np.sin(a) * .160 * r * (1 + .1 * V)], -1)
    w2 = m.cloth(nm, 'hips', fn, 3, 3, stiff=.08, damp=.06, rad=.018); P, pu, sd = panel(fn, 10, 10, .009); m.add(P, tab, w2, wrap=True, pu=pu, side=sd, dens=.95, name=nm)

# --- the crow on her far shoulder
cp = hc + v3(-.085, .395, -.075); m.bone('crow', 'head', cp + v3(0, -.04, 0)); m.bone('crowh', 'crow', cp + v3(.040, .052, 0))
fea = lambda c: plumage(c, rgb('#17181f'), rgb('#3e4d6e'), .030, .018, 110, .34)
def body_(P, D):
    P = P.copy(); P[..., 1] += .018 * np.clip(-D[..., 0], 0, 1) ** 2 * -1; return P
m.add(Place(cp, rot((0, 0, 1), .55))(ball((0, 0, 0), (.066, .042, .040), 16, 12, body_)), fea, 'crow', wrap=True, dens=1.1, name='crow')
h = cp + v3(.055, .062, 0); m.add(ball(h, (.032, .030, .028), 14, 10), fea, 'crowh', wrap=True, dens=1.1, name='crowhead')
m.add(loft([h + v3(.020, .004, 0), h + v3(.045, 0, 0), h + v3(.072, -.012, 0)], [(0, .013), (.5, .010), (1, .002)], [(0, .011), (1, .002)], nu=8, nv=6, up=(0, 1, 0)), lambda c: leather(c, rgb('#2a2a30'), .003, .3, 111, .25), 'crowh', wrap=True, dens=.9, name='bill')
for z in (-1, 1):
    m.add(ball(h + v3(.016, .008, z * .0245), (.0065, .0070, .004), 8, 6), lambda c: (lambda k: (k.glow.__iadd__(.5), k)[1])(plain(c, '#d8362a', .2)), 'crowh', wrap=True, dens=.8, name='ceye')
    for i in range(4): plume(m, cp + v3(.030 - .012 * i, .016 + .006 * i, z * .036), v3(-1, -.62, z * .08), v3(0, .25, z), .140 - .012 * i, .034, 'crow', blk, bend=.02, nu=3, nv=4)
    m.add(loft([cp + v3(.004, -.034, z * .014), cp + v3(.010, -.070, z * .016)], .0042, nu=6, nv=2), lambda c: leather(c, rgb('#33302f'), .003), 'crow', wrap=True, dens=.5, name='leg')
for i in range(5): plume(m, cp + v3(-.050, -.024, (i - 2) * .010), v3(-1, -.75, (i - 2) * .12), v3(-.6, 1, 0), .105, .026, 'crow', blk, bend=-.03, nu=3, nv=4)

# --- the short blade, point down from the fist
F = b.hold('R'); Fd = Place(F.o if hasattr(F, 'o') else m.pos('wpnR'), F.R @ rot((1, 0, 0), PI))
wrapgrip(m, F, 'wpnR', .135, .0135, -.066, '#3a1716', '#c9c0ae', 120, cross=.020)
ring(m, F, 'wpnR', .078, .0170, .020, lambda c: iron(c, '#6b7078', seed=121), 1.2)
m.add(F(loft_closed(np.array([(np.cos(a) * .017, .104 + np.sin(a) * .019, 0) for a in np.linspace(0, TAU, 17)]), .0042, nu=8)), lambda c: iron(c, '#6b7078', seed=122), 'wpnR', wrap=True, name='pommel')
ring(m, F, 'wpnR', -.076, .030, .014, lambda c: iron(c, '#565b65', seed=123), 1.7, 18)
for q in (-1, 1): plume(m, F(v3(q * .012, -.076, 0)), F.R @ v3(q, -.35, 0), F.R @ v3(0, 0, 1), .060, .022, 'wpnR', lambda c: iron(c, '#7b818c', seed=124), bend=0, nu=3, nv=4, t=.006)
blade(m, Fd, 'wpnR', .40, .040, .0095, .030, .11, col='#8d939f', dark='#24262d', seed=125, y0=.082, taper=.92, fuller=.002)
m.meta['wpn'] = dict(R=dict(y0=-.08, y1=-.48, x=0, r=.035))
m.build(size=int(os.environ.get('SIZE', 2048)))
