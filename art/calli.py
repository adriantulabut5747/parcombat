"""Calli the Dusk: a black bob, dark red oval glasses, half-shut eyes, a navy coat that never stops dripping, a clasped book on a chain, a brush taller than she is."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

NAVY, INK, CREAM, WINE, SKIN = '#1f2a44', '#0d0e14', '#d8cdb4', '#7a1c22', '#efcbb0'
m = Model('calli'); b = Body(m, hipY=.815, headY=1.238, neckY=1.192, chestY=1.022, spineY=.905, shY=1.138, shW=.156, thigh=.364, shin=.342, limb=.86, arm=.88, chest=.92, belly=.78, hand=.90, boot=.96, headR=.272, hipW=.094, headUp=.224)
S = b.S; hc = b.hc
def face(c):
    k = skin(c, SKIN, seed=3, pores=.5); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1))
    for z in (-1, 1):
        k.tint(np.array([1.0, .74, .70], np.float32), np.exp(-np.hypot((az - z * .66) / .22, (el + .30) / .13) ** 2) * .5); k.tint(np.array([.72, .60, .66], np.float32), np.exp(-np.hypot((az - z * .40) / .17, (el + .06) / .09) ** 2) * .55)
    k.tint(np.array([.66, .56, .56], np.float32), ss(.20, .46, el) * .8); y = el + .455; u = (az) / .085; lip = ss(-.006, .006, .024 * (1 - u * u) - y) * ss(-.006, .006, y + .030 * (1 - u * u)) * (np.abs(u) < 1); k.over(M(c, rgb('#8a3a3c') * np.ones(c.x.shape + (3,)), .0005, .4, 0, 0, 1), lip * .85); k.paint(rgb('#3a1418'), ss(.006, .002, np.abs(y + .004 * np.sin(u * 2))) * (np.abs(u) < 1) * .8)
    r = np.hypot((az - .93) / 1, el + .36); k.paint(rgb(INK), ss(.040, .034, r + .010 * np.sin(np.arctan2(el + .36, az - .93) * 5)) * .9); q = np.maximum(np.abs(az - .935) - .007, np.abs(el + .43) - .050); k.paint(rgb(INK), ss(.004, -.002, q) * .9); return k       # a drop of ink on her cheek
b.head(face, dens=1.45); b.mouth(el=-.455, wide=.022, tall=.013); b.neck(lambda c: skin(c, SKIN, seed=6), r=.046); b.ears(lambda c: skin(c, '#e8bfa2', seed=7), az=1.52, el=-.12, r=.036)
hr = lambda s: (lambda c: hair(c, rgb('#15141c'), rgb('#4a5a86'), .0034, s, .34, .020))
b.eyes(az=.40, el=-.04, tall=.038, wide=.0195, brow=hr(2), browup=.080, browlen=.058, browr=.0065, browtilt=.03)
for z in (-1, 1):       # heavy lids
    p, d = b.onhead(z * .40, -.04, -.002); F = Place(p, axes(x=d, y=(0, 1, 0))); m.add(F(ball((.001, .0125, 0), (.0165, .030, .0245), 14, 8, bot=.56)), lambda c: (lambda k: (k.paint(rgb('#1a1218'), ss(.80, .95, c.v) * .95), k)[1])(skin(c, '#dcb09a', seed=8)), 'head', wrap=True, dens=1.2, name='lid')
    # oval glasses: wine-red horn, thin glass
    g = [];
    for a in np.linspace(0, TAU, 33): az = z * (.41 + .205 * np.cos(a) * (1)); el = -.06 + .175 * np.sin(a); g.append(b.onhead(az, el, .024 + .010 * np.cos(a) ** 2)[0])
    g = np.array(g); g[-1] = g[0]; m.add(loft_closed(g, .0062, .0050, nu=8, up=tuple(d)), lambda c: M(c, shade(rgb(WINE), .85 + .4 * fbm(c.P, 60, 3, 9)), 0, .18, 0, .04, .2), 'head', wrap=True, dens=1.0, name='rim')
    m.add(loft([b.onhead(z * .615, -.03, .030)[0], b.onhead(z * .95, .0, .026)[0], b.onhead(z * 1.45, .02, .022)[0]], .0042, .0032, nu=6, nv=10), lambda c: M(c, rgb(WINE) * np.ones(c.x.shape + (3,)), 0, .2, 0, 0, .2), 'head', wrap=True, dens=.8, name='temple')
m.add(loft([b.onhead(a, .02 - .3 * abs(a) ** 1.5, .030)[0] for a in (-.205, -.08, .08, .205)], .0046, nu=7, nv=9), lambda c: M(c, rgb(WINE) * np.ones(c.x.shape + (3,)), 0, .2, 0, 0, .2), 'head', wrap=True, dens=.8, name='bridge')
# --- the bob: straight fringe, blunt ends turned in at the jaw
line = lambda az: np.interp(np.abs(az), [0, .5, .85, 1.0, 1.25, 1.6, 2.2, PI], [.60, .56, .46, -.10, -.42, -.58, -.70, -.74]); cap(b, hr(10), line, (-.10, .995, 0), lift=.024, nu=72, nv=20, ridge=.0050, rings=30, curl=.02, vol=lambda d: .020 * np.exp(-((d[..., 1] + .15) / .45) ** 2) * ss(.55, .0, d[..., 0]))
for i, a in enumerate(np.linspace(-.92, .92, 11)): j = (rnd(i, 3) - .5) * .05; lock(m, [b.onhead(a * .55, 1.02, .026)[0], b.onhead(a * .85, .72, .044)[0], b.onhead(a, .44, .040)[0], b.onhead(a * 1.02 + j, .20 + .04 * abs(a), .024)[0]], [(0, .012), (.4, .034), (.85, .033), (1, .020)], [(0, .008), (.5, .015), (1, .005)], hr(20 + i), 'head', center=hc, nu=9, nv=11, dens=1.05, name='fringe')
for z in (-1, 1):
    for i, a in enumerate((1.0, 1.32, 1.68, 2.08, 2.50, 2.92)):
        q = [b.onhead(z * a, .28, .044)[0], b.onhead(z * a, -.12, .060)[0], b.onhead(z * a, -.48, .058)[0], b.onhead(z * a, -.76, .036 - .006 * (i > 3))[0]]; J = [q[1], (q[2] + q[1]) / 2, q[3]]; nm = m.chain(f'bob{"R" if z > 0 else "L"}{i}', 'head', J, stiff=.5, damp=.10, rad=.015, wind=.5, nohit=1); wt = lambda P, U, V, nm=nm: {'head': np.clip(1 - V / .35, 0, 1), nm[0]: np.clip(1 - np.abs(V - .35) / .30, 0, 1), nm[1]: np.clip(1 - np.abs(V - .65) / .30, 0, 1), nm[2]: np.clip((V - .70) / .3, 0, 1)}
        lock(m, q, [(0, .020), (.4, .052), (.85, .050), (1, .036)], [(0, .008), (.5, .018), (1, .007)], hr(40 + i + (z > 0) * 9), wt, center=hc, nu=11, nv=13, dens=1.05, name='bob')
p, d = b.onhead(-.98, .50, .064); F = Place(p, axes(x=d, y=unit(v3(.5, .8, -.3)))); m.add(F(loft([(0, -.034, 0), (.003, 0, 0), (0, .034, 0)], .0062, .0040, nu=8, nv=6, up=(0, 0, 1), capa=.004, capb=.004)), lambda c: gold(c, seed=30), 'head', wrap=True, dens=1.1, name='clip'); m.add(F(ball((.004, .038, 0), (.006, .010, .010), 12, 8)), lambda c: gold(c, seed=31), 'head', wrap=True, dens=1.0, name='moon')

# --- navy coat, double breasted, high collar, its hems melting into ink
def drip(k, c, y, along, amt=1.0):       # y: up from the hem
    a = along / .020; i = np.floor(a); L = (.03 + .13 * rnd(i, 40) ** 2) * amt; w = np.abs(a - i - .5) * 2; g = np.where(y > 0, y / L + w ** 3 * .4, 0); f = ss(1.02, .90, g); ink_ = M(c, rgb(INK) * np.ones(c.x.shape + (3,)), 0, .12, 0, 0, 0); k.over(ink_, np.clip(np.maximum(f, ss(.040 * amt, .030 * amt, y + .010 * np.sin(along * 90))), 0, 1), .0016); k.paint(rgb('#3a5a9a'), ss(.10, .0, np.abs(g - .95)) * .35); return k
def navy(c, s=50): k = cloth(c, rgb(NAVY), .0042, 'twill', soft=.5, wear=.35, seed=s, fold=.0022, rough=.8); return k
def coat(c):
    k = navy(c); y, z = c.P[..., 1], c.P[..., 2]; fr = c.P[..., 0] > 0; op = z + .052 - np.clip(y - 1.03, 0, 1) * .60; k.tint(.5, ss(.010, 0, np.where(op > 0, 9, -op)) * fr); stitches(k, c, np.abs(op - .012), y, '#8a7a4a', .011, .007, .0014); lap = ss(.002, -.002, np.abs(z) - np.clip(y - 1.045, 0, 1) * .62) * fr * (y > 1.045); k.over(cloth(c, rgb(CREAM), .0036, wear=.2, seed=51, fold=.0026), lap, -.003); k.over(cloth(c, rgb(WINE), .0036, 'twill', seed=52), lap * ss(.013, .011, np.abs(z)), .003)
    for zc in (-.030, .044):
        for yc in (.935, .985, 1.035): q = np.hypot(z - zc, y - yc); k.over(gold(c, seed=53), ss(.0095, .0085, q) * fr, .0036); k.tint(.6, ss(.0035, .002, q) * fr)
    return grime(k, c, .15, seed=54)
b.torso(coat, .006, dens=1.0, breast=.010, w=[(0, .056), (.09, .088), (.2, .134), (.34, .138), (.52, .114), (.66, .110), (.86, .134), (1, .134)], d=[(0, .056), (.09, .070), (.2, .092), (.36, .106), (.55, .092), (.70, .088), (.86, .106), (1, .104)])
def col_(U, V): a = lerp(.62, TAU - .62, U); return np.stack([np.cos(a) * (.066 + .046 * V ** .7) + .002, 1.252 - .075 * V + .010 * np.cos(a), np.sin(a) * (.072 + .050 * V ** .7)], -1)
P, pu, sd = panel(col_, 28, 6, .012); m.add(P, lambda c: (lambda k: (k.over(gold(c, seed=56), ss(.0045, .0035, np.abs(c.y - .008)), .0014), k)[1])(navy(c, 55)), m.ylevels([('chest', 1.175), ('neck', 1.235)]), wrap=True, pu=pu, side=sd, dens=1.1, name='collar')
def capelet(U, V): a = lerp(.50, TAU - .50, U); sp = sst(0, .6, V); w = np.sin(a * 7) * .008 * V; return np.stack([np.cos(a) * (.094 + .088 * sp + w), 1.206 - .035 * sp - .150 * V - .030 * np.sin(U * 41) * sst(.8, 1, V) * V, np.sin(a) * (.104 + .112 * sp + w)], -1)
wt = m.cloth('cpl', 'chest', capelet, 7, 2, stiff=.30, damp=.08, rad=.022, wind=.7); P, pu, sd = panel(capelet, 40, 9, .010); m.add(P, lambda c: drip((lambda k: (k.over(cloth(c, rgb(WINE), .004, seed=58), c.side), k.over(gold(c, seed=59), ss(.0040, .0030, np.abs(c.y - .010)), .001), k)[2])(navy(c, 57)), c, c.h - c.y, c.px, .55), wt, wrap=True, pu=pu, side=sd, dens=1.0, name='capelet')
b.belt(lambda c: stitches(leather(c, rgb('#2a1d1a'), .006, .5, 60, .4), c, np.minimum(c.y, c.h - c.y) - .006, c.x, '#c9a45a', .012, .007, .0014), .885, half=.024, grow=.012, t=.011); p, n1 = b.onbody(.885, 0, .032); buckle(m, Place(p, axes(x=n1, y=(0, 1, 0))), 'hips', .054, .046, .011, .009, seed=61)
def tail_(a0, a1, L, ph):
    def f(U, V): a = lerp(a0, a1, U); r = 1 + .62 * V ** .9; w = np.sin(U * PI * 4 + ph) * .014 * V; y = .880 - V * L - .045 * (np.sin(U * 23 + ph) * .5 + np.sin(U * 11 + 2 * ph) * .5) * sst(.82, 1, V); return np.stack([np.cos(a) * (.112 * r + w), y, np.sin(a) * (.138 * r + w)], -1)
    return f
def tailp(c): k = navy(c, 62); e = np.minimum(c.px, c.pw - c.px); stitches(k, c, e - .010, c.y, '#8a7a4a', .011, .007, .0014); k.over(cloth(c, rgb(WINE), .004, seed=63, fold=.003), c.side); return drip(k, c, c.h - c.y, c.px + c.side * .7, 1.25)
for i, (a0, a1, L) in enumerate(((.42, 1.66, .46), (1.58, 3.12, .54), (-3.12, -1.58, .54), (-1.66, -.42, .46))): fn = tail_(a0, a1, L, 1 + i * 1.7); wt = m.cloth(f'ct{i}', 'hips', fn, 3, 4, stiff=.07, damp=.06, rad=.024, wind=1.0); P, pu, sd = panel(fn, 18, 16, .010); m.add(P, tailp, wt, wrap=True, pu=pu, side=sd, dens=1.0, name='coattail')
for i in range(9):       # drops caught as they fall
    a = i * TAU / 9 + .3; q = tail_(a, a + .01, .52, i)(np.array([[0.]]), np.array([[1.]]))[0, 0]; i2 = int(np.argmin([abs(np.angle(np.exp(1j * (a - x)))) for x in (1.04, 2.35, -2.35, -1.04)])); u = 1; m.add(Place(q + v3(0, -.012 - .012 * rnd(i, 2), 0))(lathe([(0, .026), (.0028, .014), (.0070, -.002), (.0080, -.010), (.005, -.018), (0, -.020)], 9, 9)), lambda c: M(c, rgb(INK) * np.ones(c.x.shape + (3,)), 0, .08, 0, 0, 0), f'ct{i2}1_4', wrap=True, dens=.8, name='drop')

# --- the grimoire: opened by x0; hangs at her side on a gold chain
bp = v3(.03, .690, -.260); nmB = m.chain('bkc', 'hips', [v3(.015, .870, -.150), v3(.02, .80, -.235), bp + v3(0, .075, 0), bp + v3(0, -.06, 0)], stiff=.004, damp=.05, rad=.05, wind=.2); chainlinks(m, [v3(.015, .870, -.150), v3(.02, .80, -.235), bp + v3(0, .080, 0)], .0090, .0028, names=nmB[:3], paint=lambda c: gold(c, seed=70)); BB = Place(bp, axes(x=(0, 0, -1), y=(0, 1, 0))); drive = []
m.add(box(BB, (.040, .150, .108), 5, r=.12), lambda c: (lambda k: (k.tint(.75 + .3 * np.abs(np.sin(c.y * 900 + c.x * 6)), 1), k)[1])(M(c, shade(rgb('#c9b68c'), .85 + .25 * fbm(c.P, 40, 3, 71)), .0006 * np.sin(c.y * 900), .85, 0, 0, .5)), nmB[2], wrap=True, dens=1.1, name='pages')
def cover(c):
    k = leather(c, rgb('#3a1418'), .006, .5, 72, .42); e = np.minimum(np.minimum(c.px, c.pw - c.px), np.minimum(c.y, c.h - c.y)); k.over(gold(c, seed=73), ss(.0022, .0012, np.abs(e - .010)), .0010); x, y = c.px - c.pw / 2, c.y - c.h / 2; r = np.hypot(x, y); k.over(gold(c, seed=74), ss(.0016, .0008, np.abs(r - .030)), .0010); k.over(gold(c, seed=75), ss(.001, -.001, np.maximum(r - .024, .020 - np.hypot(x - .010, y - .004))), .0014); k.over(leather(c, rgb('#1d1518'), .005, .4, 76), c.side); return k
for i, (sx, hz) in enumerate(((1, 1), (-1, -1))):
    nm = f'cv{i}'; m.bone(nm, nmB[2], BB(v3(sx * .021, 0, .056))); drive.append([nm, 0, 1, 0, 0, 0, sx * 62]); fn = lambda U, V, sx=sx: BB(np.stack([U * 0 + sx * (.026 + .003 * np.sin(U * PI)), .083 - V * .166, .060 - U * .124], -1)); P, pu, sd = panel(fn, 6, 7, .007); m.add(P, cover, nm, wrap=True, pu=pu, side=sd if sx > 0 else 1 - sd, dens=1.3, name='cover')
m.add(BB(loft([(-.026, .078 - 0, .058), (0, .080, .066), (.026, .078, .058)], .004, nu=6, nv=6)), lambda c: gold(c, seed=77), nmB[2], wrap=True, dens=.6, name='hinge')
sp = lambda U, V: BB(np.stack([(U - .5) * .056, .083 - V * .166, .062 + .010 * np.sin(U * PI)], -1)); P, pu, sd = panel(sp, 6, 6, .006); m.add(P, lambda c: (lambda k: (k.over(gold(c, seed=79), ss(.0035, .0025, np.minimum(np.abs(c.y - .03), np.minimum(np.abs(c.y - .083), np.abs(c.y - .136)))), .0014), k)[1])(leather(c, rgb('#3a1418'), .006, .5, 78, .42)), nmB[2], wrap=True, pu=pu, side=sd, dens=1.1, name='spine')
m.add(BB(loft([(-.030, 0, -.058), (0, 0, -.070), (.030, 0, -.058)], .010, .0035, nu=8, nv=9, up=(0, 1, 0), power=3)), lambda c: gold(c, seed=80), 'cv0', wrap=True, dens=1.0, name='clasp')
# --- arms, hands stained to the wrist, long boots
def slv(c): k = navy(c, 90); stitches(k, c, c.y - c.h * .5, c.x * 9, NAVY); return drip((k.over(gold(c, seed=91), ss(.0045, .0035, np.abs(c.h - c.y - .10)), .0012), k)[1], c, c.h - c.y, c.x, .55)
for k in 'RL':
    b.sleeve(k, slv, -.34, 1.90, [(-.34, .050), (0, .072), (.5, .063), (1.0, .060), (1.5, .066), (1.90, .082)], nu=20, nv=22, prof=wrinkle(.045, 5, 2, .5)); b.sleeve(k, lambda c: cloth(c, rgb(CREAM), .0036, seed=92, fold=.002), 1.60, 1.99, [(1.60, .052), (1.85, .056), (1.99, .050)], nu=16, nv=5, name='shirtcuff')
    st = lambda c, s=0: (lambda q: (q.over(M(c, rgb(INK) * np.ones(c.x.shape + (3,)), 0, .16, 0, 0, 0), ss(.30, .55, c.v * .55 + .45 * fbm(c.P, 40, 3, 93 + s) + .25)), q)[1])(skin(c, SKIN, seed=94)); b.glove(k, lambda c: skin(c, SKIN, seed=95), st, fat=.90)
for k in 'RL':
    b.limb(k, lambda c: cloth(c, rgb('#23212b'), .0036, wear=.2, seed=100), -.18, 1.40, [(-.18, .100), (.05, .106), (.5, .088), (.95, .070), (1.1, .064), (1.4, .062)], nu=18, nv=14)
    def boot(c): k_ = leather(c, rgb('#1a1719'), .006, .5, 101, .32); y = c.P[..., 1]; d = np.angle(np.exp(1j * (c.u - .5) * TAU)) * .058; t = (c.y / .024) % 1; la = np.minimum(np.abs(d - (t - .5) * .036), np.abs(d + (t - .5) * .036)); k_.over(rope(c, '#7a6a4a', .010, 102), ss(.0028, .0016, la) * (np.abs(d) < .018) * (c.v < .5), .002); k_.over(gold(c, seed=103), ss(.004, .003, np.abs(c.y - .012)), .0012); return grime(k_, c, .2, up=np.clip(y / .12, 0, 1), seed=104)
    b.boot(k, boot, sole=lambda c: leather(c, rgb('#17120f'), .006, .5, 105), top=.34, r=.057, width=.056)

# --- the brush
F = b.hold('R'); lac = lambda c: (lambda k: (k.over(gold(c, seed=111), ss(.0032, .0022, np.abs((c.y / .16 % 1) - .5) * .16) * 1.0, .0010), k)[1])(M(c, shade(rgb('#1b1014'), .8 + .5 * ss(.2, .5, fbm(c.P * np.array([1, 1, 1]), 14, 3, 110))), 0, .16, 0, 0, 0))
shaft(m, F, 'wpnR', -.62, .54, .0135, lac, nu=10, nv=16, r1=.0165); wrapgrip(m, F, 'wpnR', .17, .0150, -.085, '#2a1518', '#c9a45a', 112, cross=.022)
m.add(F(lathe([(.0, .665), (.030, .664), (.040, .655), (.038, .62), (.024, .56), (.021, .535), (.024, .525), (.018, .515), (0, .515)], 22, 16)), lambda c: (lambda k: (seam(k, np.abs(((c.u * 7) % 1) - .5) * .02 + np.abs(c.v - .4) * .05, .002, .001, .4), k)[1])(gold(c, .4, 113, .26)), 'wpnR', wrap=True, dens=1.2, name='ferrule')
bn = m.chain('br', 'wpnR', [F(v3(0, y, 0)) for y in (.655, .74, .84, .955)], stiff=1.4, damp=.12, rad=.02, wind=.0, grav=.4, nohit=1); wt = lambda P, U, V: {n: np.clip(1 - np.abs(V * 3 - j), 0, 1) for j, n in enumerate(bn)}
def bris(c): k = hair(c, rgb('#e6dcc6'), rgb('#ffffff'), .0036, 114, .5, .014); v = c.v + .10 * fbm(np.stack([c.x * 30, c.y * 0, c.x * 0], -1), 1, 2, 115); k.over(M(c, rgb(INK) * np.ones(c.x.shape + (3,)), .0004, .10, 0, 0, 0), ss(.34, .50, v)); k.paint(rgb('#40609c'), ss(.05, .0, np.abs(v - .42)) * .35); return k
m.add(F(loft([(0, y, 0) for y in (.650, .72, .80, .88, .960)], [(0, .032), (.25, .047), (.5, .043), (.8, .020), (1, .0015)], nu=18, nv=18, prof=lambda U, V: 1 + .05 * np.sin(U * TAU * 9 + V * 3) * V)), bris, wt, wrap=True, dens=1.2, name='bristle')
m.add(F(lathe([(0, -.600), (.018, -.604), (.022, -.62), (.016, -.640), (.007, -.655), (0, -.690)], 14, 12)), lambda c: gold(c, seed=116), 'wpnR', wrap=True, dens=1.0, name='cap_'); tails(m, 'btas', 'wpnR', F(v3(0, -.655, 0)), F.R @ v3(.1, -1, 0), .14, .022, lambda c: hair(c, rgb(WINE), None, .0026, 117), segs=3, nv=7, stiff=.0, damp=.04, rad=.012, wind=.7)
m.meta['drive'] = drive; m.meta['wpn'] = dict(R=dict(y0=.52, y1=.93, x=0, r=.05, tail=-.66), Rt=dict(y0=-.30, y1=-.66, x=0, r=.035)); m.build(size=int(os.environ.get('SIZE', 2048)))
