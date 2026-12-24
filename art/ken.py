"""Ken the Trapper: a brown hat with a red band and a feather, fringed buckskin, a coil of rope, a powder horn of tar, a net rolled on his back."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

HAT, BUCK, DARK, RED, ROPE, SKIN = '#5a3a22', '#96683a', '#4a2f1c', '#b0281f', '#bd9a62', '#f4c39c'
m = Model('ken'); b = Body(m, hipY=.815, headY=1.268, neckY=1.220, chestY=1.030, spineY=.912, shY=1.160, shW=.215, thigh=.360, shin=.342, limb=1.0, arm=1.05, chest=1.08, belly=.96, hand=1.16, boot=1.08, headR=.262, hipW=.108, headUp=.210)
S = b.S; hc = b.hc
def face(c):
    k = skin(c, SKIN, seed=3, age=.08); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1))
    k.tint(np.array([.72, .60, .54], np.float32), ss(.10, .34, el) * .55); st = fbm(c.P, 230, 2, 8); be = ss(-.20, -.34, el + .12 * np.cos(az * 1.4)) + ss(1.05, 1.25, np.abs(az)) * ss(.2, .0, el); k.tint(np.array([.62, .52, .48], np.float32), np.clip(be, 0, 1) * (.10 + .55 * ss(.15, .5, st))); k.h += be * st * .0006
    k.tint(np.array([1.0, .72, .62], np.float32), np.exp(-np.hypot(az / .5, (el + .14) / .10) ** 2) * .40); k.paint(rgb('#1d120b'), ss(1.16, 1.24, np.abs(az) + .03 * np.sin(el * 60)) * ss(-.74, -.62, el + .06 * np.sin(np.abs(az) * 14)) * ss(1.0, .9, np.exp(-np.hypot((np.abs(az) - 1.55) / .22, (el + .10) / .24) ** 2) * 1.6)); y = el + .45; ln = np.abs(y - .10 * az * np.abs(az) - .02 * az); k.paint(rgb('#6f3426'), ss(.013, .004, ln) * ss(.22, .17, np.abs(az)) * .85); k.h -= ss(.016, .003, ln) * ss(.22, .17, np.abs(az)) * .0012; return k
b.head(face, dens=1.35); b.nose(lambda c: skin(c, '#eeb48c', seed=4), r=.027, el=-.17, out=.007); b.ears(lambda c: skin(c, '#e8ae86', seed=5), az=1.55, el=-.10, r=.044)
hr = lambda s, col='#3a2416', hi='#7a5230': (lambda c: hair(c, rgb(col), rgb(hi), .0036, s, .55, .022))
b.mouth(el=-.45, wide=.028, tall=.017); b.eyes(az=.40, el=.00, tall=.037, wide=.0180, brow=hr(2), browup=.060, browlen=.074, browr=.0110, browtilt=.05)
b.neck(lambda c: skin(c, SKIN, seed=6), r=.056)
B_ = lambda *q: [b.onhead(a, e, l)[0] for a, e, l in q]
for z in (-1, 1):
    for i, (a, e, L) in enumerate(((1.25, .10, .30), (1.75, .05, .52), (2.15, -.05, .58))): lock(m, B_((z * a, e, .010), (z * (a + .04), e - L * .5, .020), (z * (a + .02), e - L, .018), (z * (a - .05), e - L - .16, .026)), [(0, .044), (.35, .040), (.75, .018), (1, .002)], [(0, .012), (.5, .013), (1, .001)], hr(14 + i), 'head', center=hc, nu=9, nv=9, dens=.95, name='hair')
for i, a in enumerate(np.linspace(2.5, TAU - 2.5, 5)): lock(m, B_((a, .0, .010), (a, -.35, .022), (a, -.68, .026), (a, -.90, .040)), [(0, .058), (.45, .050), (.8, .024), (1, .003)], [(0, .012), (.5, .017), (1, .002)], hr(20 + i), 'head', center=hc, nu=9, nv=9, dens=.95, name='nape')
# --- the hat: dented crown, a wide brim pulled down in front
Fh = Place(hc + v3(-.010, .092, 0), rot((0, 0, 1), .01))
def crown(U, V):
    a = (U - .5) * TAU; y = lerp(.262, .0, V); r = lerp(.198, .272, V ** .75); top = ss(.14, .0, V); P = np.stack([np.cos(a) * r * 1.10, y, np.sin(a) * r * .97], -1); return P
nu = 40; U, V = np.meshgrid(np.linspace(0, 1, nu + 1), np.r_[0, 0, .05, .12, .25, .45, .7, 1]); rr = np.array([0, .72, .93, 1, 1, 1, 1, 1])[:, None]; P = crown(U, V); P[..., 0] *= rr; P[..., 2] *= rr; P[..., 1] += np.array([.0, .012, .008, 0, 0, 0, 0, 0])[:, None]
x, z = P[..., 0], P[..., 2]; tp = np.array([1, 1, .9, .7, .4, .12, 0, 0])[:, None]; P[..., 1] -= .060 * np.exp(-(z / .060) ** 2) * tp * ss(-.20, .05, x + .1) + .0; P[..., 2] *= 1 - .22 * np.exp(-((x - .17) / .09) ** 2) * tp; P[..., 1] += .012 * np.sin(np.arctan2(z, x) * 2 + 1) * tp; P[:, -1] = P[:, 0]
def hatp(c):
    k = leather(c, rgb(HAT), .009, .75, 30, .55, .5); y = (c.P - Fh.o) @ Fh.R[:, 1]; k.tint(np.array([.5, .42, .38], np.float32), ss(.075, .02, y) * .5); f = fbm(c.P, 9, 4, 31); k.paint(rgb('#8a6440'), ss(.12, .30, f) * .35); return grime(k, c, .5, seed=32)
m.add(Fh(P), hatp, 'head', wrap=True, dens=1.0, name='crown')
def brimfn(U, V):
    a = (U - .5) * TAU; r0 = .266; w = .165 + .014 * np.cos(a * 2); r = r0 + w * V; x = np.cos(a) * (r * 1.06); z = np.sin(a) * r; y = -.004 + V * (.070 * np.abs(np.sin(a)) ** 2.2 - .040 * np.clip(np.cos(a), 0, 1) ** 1.5 - .020 * np.clip(-np.cos(a), 0, 1)) + .008 * np.sin(a * 5 + 1) * V; return np.stack([x, y, z], -1)
P, pu, sd = panel(brimfn, 44, 8, .013)
def brimp(c):
    k = leather(c, rgb(HAT), .009, .75, 33, .55, .5); e = c.h - c.y; stitches(k, c, e - .014, c.x, '#c9a870', .014, .009, .0018); k.tint(.6, ss(.010, .004, e) * .6); k.tint(np.array([.55, .48, .44], np.float32), (1 - c.side if False else c.side) * .5); n = np.hypot(np.cos((c.pu - .5) * TAU - .9), 1) ; k.over(leather(c, rgb('#2a1a10'), .009, .5, 34), ss(.018, .010, np.abs((c.pu - .68) * 2.2 + .015 * np.sin(c.y * 90))) * ss(c.h - .05, c.h - .03, c.y), -.004); return grime(k, c, .5, seed=35)
m.add(Fh(P), brimp, 'head', wrap=True, pu=pu, side=sd, dens=1.0, name='brim')
rg = np.array([(np.cos(a) * .270 * 1.105, .026 + .004 * np.sin(a * 2), np.sin(a) * .270 * .985) for a in np.linspace(-PI, PI, 41)]); rg[-1] = rg[0]; m.add(Fh(loft_closed(rg, .020, .0055, nu=9, power=3)), lambda c: grime(cloth(c, rgb(RED), .0044, 'twill', wear=.4, seed=36, fold=.0025, folddir=(30, 4)), c, .4, seed=37), 'head', wrap=True, dens=1.05, name='band')
fp = Fh(v3(-.030, .030, .280))
for i, (dx, dy, L, w, ca, cb) in enumerate(((-.75, .85, .30, .052, '#d9cfba', '#5a3a26'), (-.98, .62, .23, .044, '#8a6a42', '#e8dcc0'), (-.5, 1.0, .17, .036, '#b0281f', '#5a1712'))): plume(m, fp + v3(0, 0, .004 * i), v3(dx, dy, .28), v3(.1, 0, 1), L, w, 'head', lambda c, ca=ca, cb=cb: feather(c, rgb(ca), rgb(cb), 38), bend=-.10, nu=5, nv=9, dens=1.1)
m.add(ball(fp, (.018, .018, .010), 12, 8), lambda c: iron(c, '#9a9ca2', .5, .1, 39, .3), 'head', wrap=True, dens=1.0, name='concho')

# --- buckskin: laced breast, fringed yoke, cut edges
def buck(c, s=40):
    k = leather(c, rgb(BUCK), .010, .55, s, .78, .55); f = fbm(c.P, 14, 4, s + 1); k.tint(np.array([.78, .68, .58], np.float32), ss(.0, .35, f) * .5); return k
def jacket(c):
    k = buck(c); y, z = c.P[..., 1], c.P[..., 2]; fr = c.P[..., 0] > 0; op = np.abs(z) - .012 - np.clip(y - 1.02, 0, 1) * .42; k.over(cloth(c, rgb('#b7a88a'), .0050, 'canvas', wear=.4, seed=42, fold=.003), ss(.003, -.003, op) * fr, -.004)
    t = (y / .030) % 1; la = np.minimum(np.abs(z - (t - .5) * .080), np.abs(z + (t - .5) * .080)); k.over(leather(c, rgb(DARK), .004, .4, 43), ss(.0040, .0026, la) * fr * (y > .92) * (np.abs(z) < .040) * (y < 1.13), .0030)
    yk = np.abs(y - 1.075 - .030 * np.cos(z * 14)); stitches(k, c, yk - .006, z + c.P[..., 0], '#e0c890', .014, .009, .0018)
    for zc in (-.115, .115):       # beadwork
        q = np.hypot((z - zc) / 1.0, (y - 1.105)); a = np.arctan2(y - 1.105, z - zc); k.over(M(c, np.where((((a / TAU * 8) % 1) > .5)[..., None], rgb('#b0281f'), rgb('#e3d5b0')), .001 * np.abs(np.sin(q * 900)), .4), ss(.027, .025, q) * fr, .0025); k.over(M(c, rgb('#2f5a5a') * np.ones(c.x.shape + (3,)), 0, .35), ss(.010, .008, q) * fr, .003)
    return grime(k, c, .4, up=1 - ss(1.1, .85, y) * .6, seed=44)
b.torso(jacket, .010, dens=1.0)
def fringe(m, pts, nrm, L, n, s, bone, col=BUCK, sag=.0, grp=5):
    """Cut strips hanging from a seam: every few share a swinging bone."""
    C = spline(np.asarray(pts, np.float64), np.linspace(0, 1, n)); G = max(2, n // grp)
    nm = [m.chain(f'{s}{j}', bone, [C[int(round(j * (n - 1) / (G - 1)))] + v3(0, -L * t, 0) + np.asarray(nrm(C[int(round(j * (n - 1) / (G - 1)))])) * .012 * t for t in (0, .5, 1)], stiff=.08, damp=.06, rad=.014, wind=1.0) for j in range(G)]
    for i in range(n):
        o = C[i]; N = np.asarray(nrm(o)); y = i / (n - 1) * (G - 1); a = min(int(y), G - 2); f = y - a; l = L * (.82 + .3 * rnd(i, 77)); tg = unit(C[min(i + 1, n - 1)] - C[max(i - 1, 0)])
        wt = lambda P, U, V, a=a, f=f: {**{nm[a][q]: np.clip(1 - np.abs(V * 2 - q), 0, 1) * (1 - f) for q in range(3)}, **{nm[a + 1][q]: np.clip(1 - np.abs(V * 2 - q), 0, 1) * f for q in range(3)}}
        m.add(loft([o + N * .004, o + v3(0, -l * .5, 0) + N * .010 + tg * .004 * np.sin(i * 2.1), o + v3(0, -l, 0) + N * .012 + tg * .010 * np.sin(i * 1.3)], [(0, .0072), (.8, .0052), (1, .0012)], .0021, nu=5, nv=4, up=tg, power=2), lambda c, i=i: (lambda k: (k.tint(.75 + .4 * rnd(i, 5), 1), k)[1])(leather(c, rgb(col), .008, .5, 50, .8)), wt, wrap=True, dens=.55, name='fringe')
ynrm = lambda p: unit(v3(p[0], 0, p[2] * .7))
for sgn in (1, -1): fringe(m, [b.onbody(1.075 + .030 * np.cos(a_z * 14), a, .010)[0] for a, a_z in zip(np.linspace(sgn * .45, sgn * 2.75, 9), np.linspace(.02, .2, 9))], ynrm, .105, 20, 'fy' + ('a' if sgn > 0 else 'b'), 'chest')
b.belt(lambda c: grime(stitches(leather(c, rgb(DARK), .008, .7, 52, .45), c, np.minimum(c.y, c.h - c.y) - .007, c.x, '#d8b878', .013, .008, .0016), c, .3, seed=53), .862, half=.030, grow=.014, t=.013); p, n_ = b.onbody(.862, 0, .038); buckle(m, Place(p, axes(x=n_, y=(0, 1, 0))), 'hips', .066, .056, .013, .011, paint=lambda c: iron(c, '#9a9ca2', .6, .15, 54, .32))
def skirt(U, V, a0, a1):
    a = lerp(a0, a1, U); r = 1 + .20 * V; return np.stack([np.cos(a) * .140 * r, .850 - V * .150, np.sin(a) * .172 * r], -1)
for i, (a0, a1) in enumerate(((.18, 1.62), (1.56, 3.10), (-3.10, -1.56), (-1.62, -.18))):
    fn = lambda U, V, a0=a0, a1=a1: skirt(U, V, a0, a1); wt = m.cloth(f'js{i}', 'hips', fn, 3, 2, stiff=.30, damp=.09, rad=.022, wind=.4); P, pu, sd = panel(fn, 12, 6, .012); m.add(P, lambda c: grime((lambda k: (stitches(k, c, c.h - c.y - .014, c.px, '#e0c890', .014, .009, .0018), k)[1])(buck(c, 56)), c, .4, seed=57), wt, wrap=True, pu=pu, side=sd, dens=.9, name='skirt'); aa = np.linspace(a0, a1, 6); fringe(m, [fn(np.array([[(a - a0) / (a1 - a0)]]), np.array([[.96]]))[0, 0] for a in aa], ynrm, .080, 12, f'fs{i}', 'hips', grp=5)
# bandolier with tinder tubes, horn of tar, skinning knife, rolled net
st = [b.onbody(y, a, .024)[0] for y, a in ((1.145, -1.0), (1.08, -.60), (1.0, -.10), (.93, .42), (.885, .85))]; m.add(loft(st, .024, .0055, nu=10, nv=24, up=(0, .7, -.7), power=3), lambda c: stitches(leather(c, rgb(DARK), .007, .6, 60), c, c.x - c.w * .25, c.y, '#d8b878'), b.tor, wrap=True, name='bandolier')
for i in range(7): q = spline(np.array(st), np.array([.10 + i * .125]))[0]; nb = unit(v3(q[0], 0, q[2])); d = unit(v3(0, .7, -.7)); m.add(loft([q + d * .030 + nb * .014, q - d * .034 + nb * .014], .0095, nu=9, nv=5, capa=.004, capb=.006), lambda c: (lambda k: (k.over(iron(c, '#a8925a', .5, .1, 61, .35), ss(.40, .36, c.v)), k)[1])(wood(c, '#a27846', seed=62)), b.tor, wrap=True, dens=.85, name='tube')
hb = b.onbody(.83, -1.35, .065)[0]; hq = [hb + v3(-.10, .035, -.01), hb + v3(-.05, -.025, 0), hb + v3(.03, -.035, 0), hb + v3(.10, .02, .0), hb + v3(.125, .065, 0)]; m.add(loft(hq, [(0, .040), (.3, .036), (.7, .020), (1, .010)], nu=14, nv=16, capa=.010), lambda c: (lambda k: (k.over(gold(c, .5, 63, .35), np.maximum(ss(.10, .08, c.v), ss(.94, .96, c.v))), k)[1])(M(c, mix(rgb('#d9c7a0'), rgb('#3a2a1e'), ss(.45, .95, c.v + .15 * fbm(c.P, 22, 3, 64))), .0003 * np.sin(c.v * 160), .34, 0, 0, .5)), 'hips', wrap=True, dens=1.0, name='horn')
netp = lambda c: (lambda k: (k, k.over(rope(c, '#c9ad78', .012, 66), ss(.0052, .0034, np.minimum(np.abs(((c.x + c.y) / .030) % 1 - .5), np.abs(((c.x - c.y) / .030) % 1 - .5)) * .030 if False else np.abs(np.abs((((c.x + c.y) / .034) % 1) - .5) - .5) * .034), .004), k.over(rope(c, '#c9ad78', .012, 67), ss(.0052, .0034, np.abs(np.abs((((c.x - c.y) / .034) % 1) - .5) - .5) * .034), .0035), k)[3])(cloth(c, rgb('#5a4428'), .006, seed=65))
m.add(loft([v3(-.175, 1.10, -.235), v3(-.190, 1.045, 0), v3(-.175, .99, .235)], [(0, .062), (.5, .074), (1, .060)], nu=18, nv=16, capa=.035, capb=.035), netp, 'chest', wrap=True, dens=1.0, name='net')
for z in (-.13, .13): q = v3(-.183, 1.045 - z * .23, z); rgx = np.array([q + v3(np.cos(a) * .078, np.sin(a) * .078, 0) for a in np.linspace(0, TAU, 21)]); rgx[-1] = rgx[0]; m.add(loft_closed(rgx, .012, .005, nu=7, up=(0, 0, 1), power=3), lambda c: leather(c, rgb(DARK), .006, .6, 68), 'chest', wrap=True, dens=.8, name='strapn')
for i in range(5): m.add(ball(v3(-.21 + .02 * np.sin(i * 2), 1.0 - .012 * np.cos(i), (i - 2) * .085), (.016, .020, .016), 9, 7), lambda c: iron(c, '#6a6a6e', .7, .3, 69, .5), 'chest', wrap=True, dens=.7, name='weight')
def coil(o, R0, n, r, bone, s, ax=(0, 0, 1), dens=.85):
    A = axes(z=ax); F = Place(o, A)
    for i in range(n): a0 = i * 1.1; R1 = R0 * (1 + .05 * np.sin(i * 2.3)); q = np.array([F(v3(np.cos(a) * R1, np.sin(a) * R1 * 1.18, (i - (n - 1) / 2) * r * 1.5 + .004 * np.sin(a * 3 + i))) for a in np.linspace(0, TAU, 27) + a0]); q[-1] = q[0]; m.add(loft_closed(q, r, nu=7, power=2), lambda c, i=i: rope(c, ROPE, .030, s + i), bone, wrap=True, dens=dens, name='coil')
coil(b.onbody(.80, 1.40, .060)[0] + v3(0, -.065, 0), .080, 5, .0105, 'hips', 70)

# --- arms: fringed sleeves, wolf-fur cuffs, work gloves
wolf = lambda s: (lambda c: fur(c, rgb('#7d6a52'), rgb('#d8cbb0'), .024, s, .016))
for k in 'RL':
    b.sleeve(k, lambda c: grime(buck(c, 80), c, .35, seed=81), -.34, 1.52, [(-.34, .060), (0, .083), (.5, .073), (1.0, .068), (1.52, .064)], nu=18, nv=18, prof=wrinkle(.045, 5, 2, .6))
    A = b.arm[k]; X = b.hand[k]['X']; Y = b.hand[k]['Y']; at = lambda t: A[0] + (A[1] - A[0]) * t if t < 1 else A[1] + (A[2] - A[1]) * (t - 1)
    for j, (t0, t1, bn) in enumerate(((.12, .95, 'arm'), (1.05, 1.46, 'fore'))):
        n = 12 if j == 0 else 7; q = [at(t) + v3(-.066, -.02, 0) for t in np.linspace(t0, t1, 5)]; fringe(m, q, lambda p: v3(-1, 0, 0), .085, n, f'fa{k}{j}', bn + k, grp=4)
    b.sleeve(k, wolf(84), 1.44, 1.88, [(1.44, .066), (1.62, .080), (1.88, .062)], nu=18, nv=7, name='cuff'); m.fluff(m.patches[-1], 90, .040, .013, '#7d6a52', '#d8cbb0', .45, .35, 85 + (k == 'L'), droop=.05)
    b.glove(k, lambda c: stitches(leather(c, rgb('#6e4a28'), .008, .65, 85), c, np.abs(c.x - c.w * .5) - .02, c.y, '#d8b878'), lambda c: leather(c, rgb('#6e4a28'), .008, .65, 86), fat=1.08)
# --- legs: canvas, leather chaps, boots with spurs of bone
def tro(c): k = cloth(c, rgb('#4b4238'), .0054, 'canvas', wear=.5, seed=90, fold=.003, folddir=(3, 8)); k.h += creases(c, .004, .60, .08, 28, 91); return grime(k, c, .4, seed=92)
def chap(c): k = leather(c, rgb('#6a4526'), .010, .7, 93, .62, .5); e = np.minimum(c.y, c.h - c.y); stitches(k, c, e - .012, c.x, '#d8b878', .014, .009, .0018); f = np.abs(c.u - .5) * c.w; stitches(k, c, f - .012, c.y, '#d8b878', .014, .009, .0018); return grime(k, c, .5, up=1 - c.v, seed=94)
def boot(c): k = leather(c, rgb('#4a2f1e'), .008, .7, 95, .45, .5); y = c.P[..., 1]; x = c.x - c.w * .5; g = np.abs(np.abs(x) - .020 - .012 * np.sin(c.y * 60)); stitches(k, c, g, c.y, '#c9a870', .012, .008, .0016); return grime(k, c, .5, up=np.clip(y / .14, 0, 1), col='#30271d', seed=96)
for k in 'RL':
    b.limb(k, tro, -.18, 1.50, [(-.18, .104), (.05, .110), (.5, .094), (.95, .078), (1.1, .074), (1.5, .070)], nu=18, nv=14, prof=wrinkle(.022, 4, 1, .85)); b.limb(k, chap, .12, 1.62, [(.12, .112), (.5, .102), (.95, .086), (1.2, .084), (1.62, .090)], nu=20, nv=14, name='chap')
    z = 1 if k == 'R' else -1; A = b.leg[k]; fringe(m, [A[0] + (A[1] - A[0]) * .25 + v3(0, 0, z * .104), A[0] + (A[1] - A[0]) * .85 + v3(0, 0, z * .092)], lambda p: v3(0, 0, z), .062, 8, 'fl' + k, 'thigh' + k, '#6a4526', grp=4); fringe(m, [A[1] + (A[2] - A[1]) * .08 + v3(0, 0, z * .090), A[1] + (A[2] - A[1]) * .55 + v3(0, 0, z * .090)], lambda p: v3(0, 0, z), .062, 6, 'fm' + k, 'shin' + k, '#6a4526', grp=3)
    b.boot(k, boot, sole=lambda c: leather(c, rgb('#20160f'), .010, .5, 97), top=.25, r=.062, width=.062, point=.2)
# --- the coil he throws from, in the left hand
F = b.hold('L'); coil(F(v3(.0, -.115, 0)), .098, 6, .0100, 'wpnL', 100, ax=F.R[:, 2]); ropetube(m, [F(v3(0, .06, .0)), F(v3(.0, 0, .0)), F(v3(.0, -.05, 0))], .0135, 'wpnL', '#8a6a3c', .02)
m.meta['wpn'] = dict(L=dict(y0=-.20, y1=-.04, x=0, r=.10))
m.build(size=int(os.environ.get('SIZE', 2048)))
