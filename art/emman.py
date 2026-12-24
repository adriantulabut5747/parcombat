"""Emman the Poacher: a grizzly's head for a hood, its hide for a cloak, paint on his face, a felling axe, a hatchet, a trap at his belt."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *; from lib.hairdo import *

BEAR, TIP, GREEN, RED, HIDE, SKIN = '#5a3a22', '#a9784a', '#4a5a34', '#b0281f', '#6b4a2e', '#efbd96'
m = Model('emman'); b = Body(m, hipY=.800, headY=1.260, neckY=1.212, chestY=1.020, spineY=.900, shY=1.152, shW=.232, thigh=.352, shin=.336, limb=1.06, arm=1.12, chest=1.10, belly=1.02, hand=1.14, boot=1.12, headR=.272, hipW=.112, headUp=.215)
S = b.S; hc = b.hc
def face(c):
    k = skin(c, SKIN, seed=3, age=.12); d = unit(c.P - hc); az = np.arctan2(d[..., 2], d[..., 0]); el = np.arcsin(np.clip(d[..., 1], -1, 1))
    k.tint(np.array([.55, .44, .40], np.float32), ss(.14, .44, el) * .6)
    for z, q in ((1, 0), (-1, 3)):       # hunter's paint, three fingers dragged down each cheek
        for j, col in enumerate(('#39461f', '#241c15', '#39461f')):
            a = az * z - (.36 + .20 * j) - (el + .1) * .25; e = np.abs(a) - .070 - .035 * fbm(c.P, 40, 3, 5 + j + q); len_ = ss(.17 - .05 * j, .10 - .05 * j, el) * ss(-.40 + .06 * j, -.30 + .06 * j, el + .08 * fbm(c.P, 60, 2, 9 + j)); k.paint(rgb(col), ss(.012, -.012, e) * len_ * (.72 + .5 * fbm(c.P, 90, 2, 8)))
    k.paint(rgb('#241c15'), ss(.12, .06, np.abs(el - .27 - .04 * fbm(c.P, 20, 3, 7))) * .75)
    st = fbm(np.stack([c.P[..., 2] * 90, c.P[..., 1] * 90, c.P[..., 0] * 90], -1), 1, 2, 8); be = ss(-.24, -.34, el + .10 * np.cos(az * 1.5)); k.tint(np.array([.52, .42, .38], np.float32), be * (.16 + .5 * ss(.1, .5, st))); k.h += be * st * .0008
    y = el + .47; k.paint(rgb('#3a1c16'), ss(.012, .004, np.abs(y + .12 * az * az)) * ss(.24, .20, np.abs(az)) * .9)
    w = np.abs((el - .02) - .9 * (az - .60)); k.paint(rgb('#e8b9a0'), ss(.012, .005, w) * ss(.24, .20, np.abs(az - .60)) * .8); k.h -= ss(.012, .004, w) * ss(.24, .20, np.abs(az - .60)) * .0014
    return k
b.head(face, dens=1.45)
b.nose(lambda c: skin(c, '#e6ac88', seed=4), r=.026, el=-.17, out=.006)
b.mouth(el=-.46, wide=.032, tall=.020); b.eyes(az=.40, el=.00, tall=.038, wide=.0185, brow=lambda c: hair(c, rgb('#3a2415'), seed=2), browup=.062, browlen=.080, browr=.0125, browtilt=.07)
b.neck(lambda c: skin(c, SKIN, seed=6), r=.062)
br = lambda s, l=.030: (lambda c: fur(c, rgb(BEAR), rgb(TIP), l * 1.9, s, .015))
# --- the bear: skull over his brow, muzzle and teeth over that, cheeks hanging at the sides
def hoodfn(U, V):
    a = (U - .5) * TAU * .94; top = np.cos(a); rim = 1.02 - .26 * np.clip(top, 0, 1) + .34 * np.clip(-top, 0, 1); ph = lerp(rim, 3.05, V ** .95); rr = b.R * (1.14 + .06 * np.sin(V * PI) + .05 * (1 - V) ** 4)
    y = np.sin(ph) * np.cos(a); z = np.sin(ph) * np.sin(a); x = np.cos(ph); low = np.clip(-y, 0, 1); P = np.stack([hc[0] + x * rr, hc[1] + y * rr * 1.03 + .018, hc[2] + z * rr * (1 - .10 * low)], -1)
    P = P + unit(P - hc) * (.010 * np.sin(a * 9 + V * 6) * V + .012 * fbm(P, 9, 2, 10))[..., None]; return P
P, pu, sd = panel(hoodfn, 46, 20, .018)
def hoodp(c):
    k = br(11)(c); k.over(leather(c, rgb('#5a4030'), .008, .5, 12), 1 - c.side); k.tint(np.array([.6, .5, .45], np.float32), ss(.10, .0, c.v) * .5); return k
hood = m.add(P, hoodp, 'head', wrap=True, pu=pu, side=sd, dens=.95, name='hood'); m.fluff(hood, 760, .078, .019, BEAR, TIP, .26, .26, 71, where=lambda P, N, U, V: ss(.02, .10, V))
hx = hc + v3(b.R * .74, b.R * .90, 0)
def skull(P, D):
    P = P.copy(); x, y, z = D[..., 0], D[..., 1], D[..., 2]; P[..., 1] += .030 * np.exp(-((x - .30) / .30) ** 2) * (y > 0); P[..., 1] *= np.where(y < 0, .45, 1.0); P[..., 1] += .012 * np.exp(-((np.abs(z) - .45) / .2) ** 2 - ((x - .55) / .25) ** 2); return P
m.add(ball(hc + v3(.060, b.R * .80, 0), (.215, .128, .196), 30, 20, skull), br(13, .026), 'head', wrap=True, dens=1.0, name='skull'); m.fluff(m.patches[-1], 230, .055, .015, BEAR, TIP, .26, .25, 72, where=lambda P, N, U, V: (N[:, 1] > -.1) * (P[:, 0] < hc[0] + .20))
mz = hc + v3(.262, b.R * .82, 0)
def muz(P, D):
    P = P.copy(); P[..., 1] *= np.where(D[..., 1] < 0, .55, 1.0); P[..., 1] += .010 * np.clip(-D[..., 0], 0, 1); P[..., 2] *= 1 - .22 * np.clip(D[..., 0], 0, 1) ** 2; return P
def muzp(c):
    k = fur(c, rgb('#8a6038'), rgb('#c79a68'), .016, 14, .014); y = c.P[..., 1] - mz[1]; z = c.P[..., 2]; k.over(leather(c, rgb('#2a1a18'), .004, .4, 15, .4), ss(-.018, -.026, y)); seam(k, np.abs(z) + (c.P[..., 0] < mz[0] + .06) * 9, .004, .003, .4); return k
m.add(ball(mz, (.118, .066, .094), 24, 16, muz), muzp, 'head', wrap=True, dens=1.15, name='muzzle')
m.add(ball(mz + v3(.108, .030, 0), (.024, .022, .034), 14, 10), lambda c: leather(c, rgb('#17110f'), .003, .2, 16, .22), 'head', wrap=True, dens=1.0, name='bearnose')
bone_ = lambda c: M(c, shade(rgb('#e2d3ab'), .75 + .35 * c.v + .2 * fbm(c.P, 60, 3, 17)), 0, .38, 0, 0, .6)
for z in (-1, 1):
    for i, (x, L, r) in enumerate(((.094, .060, .0110), (.066, .026, .0075), (.040, .030, .0085), (.012, .026, .0080), (-.016, .024, .0080))):
        o = mz + v3(x, -.024, z * (.034 + .044 * (1 - (x / .12) ** 2))); m.add(loft([o + v3(0, .010, 0), o + v3(.004, -L * .5, 0), o + v3(-.002, -L, 0)], [(0, r), (.5, r * .8), (1, .0008)], nu=8, nv=6), bone_, 'head', wrap=True, dens=.8, name='tooth')
    e = hc + v3(.205, b.R * 1.12, z * .080); m.add(ball(e, (.020, .024, .024), 12, 8), lambda c: plain(c, '#140a05', .08), 'head', wrap=True, dens=1.0, name='beareye')
    rgx = np.array([e + v3(-.004 + .010 * np.cos(a), .027 * np.sin(a), z * .002 + .029 * np.cos(a)) for a in np.linspace(0, TAU, 15)]); rgx[-1] = rgx[0]; m.add(loft_closed(rgx, .0065, nu=6, up=(1, 0, 0)), lambda c: leather(c, rgb('#2a1a14'), .004, .3, 18), 'head', wrap=True, dens=.7, name='lid')
    q = hc + v3(-.030, b.R * 1.20, z * .172); F = Place(q, axes(x=unit(v3(.9, .1, z * .35)), y=unit(v3(-.1, .9, z * .45))))
    def ear(P, D): P = P.copy(); cup = np.exp(-(D[..., 1] ** 2 + D[..., 2] ** 2) * 2.4) * (D[..., 0] > 0); P[..., 0] -= cup * .026; return P
    m.add(F(ball((0, .034, 0), (.026, .062, .058), 18, 14, ear)), lambda c: (lambda k: (k.over(fur(c, rgb('#8f6a4a'), rgb('#c9a682'), .016, 19, .012), ss(.62, .40, np.hypot((c.u - .5) * 3.4, (c.v - .48) * 2.6))), k)[1])(br(20, .020)(c)), 'head', wrap=True, dens=1.0, name='ear')
    # the lower jaw's hide, hanging as a cheek flap with a claw
    tails(m, 'flap' + ('R' if z > 0 else 'L'), 'head', hc + v3(.100, -.120, z * .215), (.02, -1, -z * .12), .25, .105, br(21), segs=3, nv=8, nu=5, t=.016, side=(1, 0, z * .3), pinch=.8, taper=.65, stiff=.20, damp=.09, rad=.03, wind=.6, ragged=.02)
# --- hide over the shoulders and down the back
def capefn(U, V):
    a = lerp(1.12, TAU - 1.12, U); sp = sst(0, .24, V); r0 = .150; q = np.abs(U - .5) * 2; y = 1.205 - .055 * sp - .74 * V + .13 * q ** 2 * V; w = np.sin(U * PI * 7) * .014 * V
    x = np.cos(a) * (r0 + .085 * sp + .06 * V + w) - .030; z = np.sin(a) * (.165 + .130 * sp + .020 * V + w); return np.stack([x, y + .03 * np.sin(U * 31) * sst(.8, 1, V), z], -1)
w = m.cloth('cape', 'chest', capefn, 6, 4, stiff=.14, damp=.08, rad=.034, wind=.6); P, pu, sd = panel(capefn, 34, 18, .024)
def cape(c):
    k = fur(c, rgb(BEAR), rgb(TIP), .070, 25, .018); k.tint(np.array([.62, .52, .46], np.float32), np.exp(-((c.pu - .5) / .10) ** 2) * .6); k.over(leather(c, rgb('#8d6c4a'), .009, .6, 26), c.side); return grime(k, c, .3, up=1 - c.v * .8, seed=27)
m.fluff(m.add(P, cape, w, wrap=True, pu=pu, side=sd, dens=.82, name='cape'), 520, .090, .022, BEAR, TIP, .26, .25, 73)
for z in (-1, 1):       # forepaws knotted on his chest
    p0 = v3(.085, 1.185, z * .150); q = [p0 + v3(-.06, .02, z * .05), p0, p0 + v3(.045, -.055, -z * .050), p0 + v3(.050, -.125, -z * .085)]; m.add(loft(q, [(0, .050), (.4, .040), (.8, .036), (1, .034)], [(0, .028), (1, .026)], nu=12, nv=12, up=(0, .3, 1), capb=.024), br(28, .022), 'chest', wrap=True, dens=1.0, name='paw')
    for j in range(4): o = q[-1] + v3(.018, -.012 + .002 * j, (j - 1.5) * .015); m.add(loft([o, o + v3(.016, -.016, 0), o + v3(.010, -.042, 0)], [(0, .0062), (.5, .0050), (1, .0006)], nu=7, nv=6), lambda c: M(c, shade(rgb('#2b211b'), 1 + c.v), 0, .28, 0, 0, .4), 'chest', wrap=True, dens=.7, name='claw')

# --- plaid shirt, green waxed vest, cartridge... no: snare pegs across it
def plaid(c, s=40):
    k = cloth(c, rgb('#7d2a20'), .0046, 'twill', wear=.35, seed=s, fold=.002); x, y = c.x / .055, c.y / .055; fx, fy = np.abs((x % 1) - .5), np.abs((y % 1) - .5); k.tint(np.array([.38, .34, .36], np.float32), ss(.27, .25, fx) * .8); k.tint(np.array([.38, .34, .36], np.float32), ss(.27, .25, fy) * .8); k.paint(rgb('#d0b178'), ss(.030, .020, np.abs(fx - .40)) * .55); k.paint(rgb('#d0b178'), ss(.030, .020, np.abs(fy - .40)) * .55); return k
def vest(c):
    k = cloth(c, rgb(GREEN), .0050, 'canvas', wear=.5, seed=41, fold=.0025); y, z = c.P[..., 1], c.P[..., 2]; fr = c.P[..., 0] > 0; op = np.abs(z) - .034 - np.clip(y - 1.0, 0, 1) * .34; k.over(plaid(c), ss(.003, -.003, op) * fr, -.004)
    e = np.abs(op - .012); k.over(leather(c, rgb('#4a3322'), .006, .5, 42), ss(.012, .010, e) * fr, .002); stitches(k, c, e - .008, y, '#c9b27a', .012, .008, .0016)
    for zc in (-.088, .088): q = np.maximum(np.abs(z - zc) - .036, np.abs(y - .965) - .034) + (~fr) * 9; k.over(cloth(c, rgb('#56683c'), .0050, 'canvas', seed=43), ss(.002, -.002, q), .004); stitches(k, c, q + .005, z + y, '#c9b27a', .012, .008, .0016); k.tint(.45, ss(.004, .001, np.abs(y - .985)) * (q < 0)); rivet(k, c, [], [], .005) if False else None
    n = fbm(c.P, 11, 4, 44); k.paint(rgb('#39451f'), ss(.08, .14, n) * (op > .024) * .7); return grime(k, c, .4, seed=45)
b.torso(vest, .004, dens=1.0, belly=.03)
p = b.onbody(1.06, 0, .038)[0]; ring(m, Place(p, axes(y=(1, 0, 0), x=(0, 1, 0))), 'chest', 0, .026, .012, lambda c: iron(c, '#7a7d83', .7, .3, 29), nu=16)
b.belt(lambda c: grime(stitches(leather(c, rgb(RED), .008, .6, 46, .45), c, np.minimum(c.y, c.h - c.y) - .007, c.x, '#e3c48a', .013, .008, .0016), c, .4, seed=47), .845, half=.034, grow=.012, t=.013)
p, n = b.onbody(.845, 0, .036); buckle(m, Place(p, axes(x=n, y=(0, 1, 0))), 'hips', .072, .062, .014, .012, seed=48)
st = [b.onbody(y, a, .016)[0] for y, a in ((1.13, 1.05), (1.06, .62), (.98, .16), (.91, -.36), (.865, -.80))]; m.add(loft(st, .021, .0050, nu=10, nv=22, up=(0, .7, .7), power=3), lambda c: stitches(leather(c, rgb(HIDE), .007, .6, 49), c, c.x - c.w * .25, c.y, '#d5c08c'), b.tor, wrap=True, name='strap')
for i in range(5):
    t = .16 + i * .15; q = spline(np.array(st), np.array([t]))[0]; d = unit(v3(.2, .75, .62)); m.add(loft([q + d * .038 + v3(.016, 0, 0), q - d * .040 + v3(.016, 0, 0)], [(0, .0080), (.7, .0085), (1, .001)], nu=8, nv=7, capa=.004), lambda c: wood(c, '#b08a58', seed=50), 'chest', wrap=True, dens=.8, name='peg')
# the trap at his hip: jaws, springs, chain
F = Place(b.onbody(.80, 1.42, .068)[0] + v3(0, -.045, 0), axes(x=(0, 0, 1), y=unit(v3(.12, 1, 0)))); irn = lambda c: iron(c, '#5b5954', .8, .45, 51, .5, 1, .8)
for s_ in (-1, 1):
    q = np.array([(s_ * .010, np.sin(a) * .098, np.cos(a) * .098) for a in np.linspace(0, PI, 15)]); m.add(F(loft(q, .0068, .0045, nu=7, nv=18, up=(1, 0, 0), power=3)), irn, 'hips', wrap=True, dens=.9, name='jaw')
    for i in range(9): a = (i + .8) * PI / 10.6; o = v3(s_ * .008, np.sin(a) * .096, np.cos(a) * .096); m.add(F(loft([o, o * np.array([.2, .80, .80])], [(0, .0085), (1, .0006)], [(0, .004), (1, .0006)], nu=6, nv=3, up=(1, 0, 0))), irn, 'hips', wrap=True, dens=.6, name='fang')
    m.add(F(loft([(0, .0, s_ * .098), (0, -.006, s_ * .135), (.010, -.002, s_ * .160), (.016, .004, s_ * .110)], .010, .0035, nu=7, nv=10, up=(0, 0, 1) if False else (1, 0, 0))), irn, 'hips', wrap=True, dens=.7, name='spring')
m.add(F(loft([(0, 0, -.100), (0, 0, .100)], .011, .005, nu=7, nv=4, up=(1, 0, 0), power=3)), irn, 'hips', wrap=True, dens=.8, name='base'); m.add(F(ball((0, .012, 0), (.006, .030, .034), 12, 8)), irn, 'hips', wrap=True, dens=.8, name='pan')
tc = [F(v3(0, 0, .10)), F(v3(.01, -.06, .11)), F(v3(.014, -.12, .06)), F(v3(.008, -.06, .0)), F(v3(0, 0, -.04))]; chainlinks(m, tc, .0095, .0030, 'hips', paint=irn)
# fox pelt on the other hip
fx = lambda c: (lambda k: (k.paint(rgb('#efe6d4'), ss(.86, .92, c.v) * .95), k.paint(rgb('#2a1a14'), ss(.80, .84, c.v) * ss(.90, .86, c.v) * .5), k)[2])(fur(c, rgb('#a8481c'), rgb('#e58a44'), .026, 55, .016))
p = b.onbody(.850, -1.45, .045)[0]; nm = m.chain('fox', 'hips', [p, p + v3(-.01, -.12, -.012), p + v3(-.02, -.25, -.012), p + v3(-.03, -.38, 0)], stiff=.08, damp=.07, rad=.045, wind=.7)
m.add(loft([p + v3(0, .03, .01), p + v3(-.01, -.12, -.012), p + v3(-.02, -.25, -.012), p + v3(-.03, -.40, 0)], [(0, .016), (.2, .032), (.6, .052), (.9, .032), (1, .004)], nu=14, nv=16), fx, (lambda P, U, V, nm=nm: {n: np.clip(1 - np.abs(V * 3 - j), 0, 1) for j, n in enumerate(nm)}), wrap=True, dens=1.0, name='fox')

# --- arms: rolled plaid, thick bare forearms, fur cuffs, half gloves
for k in 'RL':
    b.sleeve(k, lambda c: grime(plaid(c, 60), c, .3, seed=61), -.34, .98, [(-.34, .062), (0, .088), (.45, .080), (.9, .076), (.98, .080)], nu=18, nv=14, prof=wrinkle(.05, 5, 2, .8))
    b.sleeve(k, lambda c: skin(c, SKIN, seed=62, age=.3), .85, 1.70, [(.85, .058), (1.2, .064), (1.7, .050)], nu=16, nv=9, name='fore')
    b.sleeve(k, br(63, .020), 1.46, 1.86, [(1.46, .066), (1.6, .076), (1.86, .064)], nu=18, nv=7, dens=1.0, name='cuff')
    b.sleeve(k, lambda c: stitches(leather(c, rgb('#4a3322'), .007, .6, 64), c, c.y - c.h * .5, c.x, '#d5c08c'), 1.74, 1.99, [(1.74, .058), (1.99, .054)], nu=16, nv=5, dens=1.1, name='wrist')
    b.glove(k, lambda c: leather(c, rgb('#53371f'), .007, .6, 65), lambda c: (lambda q: (q.over(leather(c, rgb('#53371f'), .007, .6, 66), ss(.44, .40, c.v), .002), q)[1])(skin(c, SKIN, seed=67)), fat=1.06)
# --- legs: canvas with sewn knees, laced boots with fur at the top
def tro(c):
    k = cloth(c, rgb('#4c4536'), .0056, 'canvas', wear=.5, seed=70, fold=.003, folddir=(3, 8)); k.h += creases(c, .004, .60, .08, 28, 71); x = (c.u - .5) * c.w; q = np.maximum(np.abs(x) - .052, np.abs(c.y - c.h * .585) - .058); k.over(leather(c, rgb('#6e4c2c'), .008, .6, 72), ss(.002, -.002, q), .003); stitches(k, c, q + .007, x + c.y, '#d5c08c', .013, .008, .0018); n = fbm(c.P, 10, 4, 73); k.paint(rgb('#383a22'), ss(.10, .16, n) * (q > .004) * .6); return grime(k, c, .4, up=1 - c.v * .7, seed=74)
def boot(c):
    k = leather(c, rgb('#4d3421'), .008, .7, 75, .5); y = c.P[..., 1]; d = np.angle(np.exp(1j * (c.u - .5) * TAU)) * .066; t = (c.y / .024) % 1; la = np.minimum(np.abs(d - (t - .5) * .044), np.abs(d + (t - .5) * .044)); k.tint(.4, ss(.024, .018, np.abs(d)) * (c.v < .50) * .8); k.over(rope(c, '#c2a46a', .012, 76), ss(.0036, .0022, la) * (np.abs(d) < .022) * (c.v < .50), .003); stitches(k, c, c.y - c.h * .56, c.x, '#c2a46a', .013, .008, .0016); return grime(k, c, .5, up=np.clip(y / .14, 0, 1), col='#30271d', seed=77)
for k in 'RL':
    b.limb(k, tro, -.18, 1.46, [(-.18, .108), (.05, .114), (.5, .100), (.95, .084), (1.1, .080), (1.46, .076)], nu=18, nv=16, prof=wrinkle(.024, 4, 1, .85))
    b.boot(k, boot, sole=lambda c: leather(c, rgb('#241a14'), .010, .6, 78), top=.27, r=.064, width=.068)
    A = b.leg[k]; b.limb(k, br(79, .022), 1.18, 1.46, [(1.18, .072), (1.32, .088), (1.46, .074)], nu=18, nv=7, name='fur')

# --- the felling axe and the hatchet
def axe(F, bn, y0, y1, hw, hh, s, col='#8b9099', w=.0145):
    P = loft([(.018 * np.sin(t * PI * 1.6 + .3) - .010, lerp(y0, y1, t), 0) for t in np.linspace(0, 1, 9)], [(0, w * 1.5), (.06, w * 1.1), (.5, w), (1, w * 1.15)], [(0, w * .9), (.06, w * .75), (1, w * .72)], nu=10, nv=16, up=(1, 0, 0), capa=.008, capb=.004); m.add(F(P), lambda c: (lambda k: (k.over(leather(c, rgb('#4a2f1c'), .005, .6, s + 1), ss(.30, .28, c.v) * ss(.06, .08, c.v), .002), k.tint(.6, ss(.85, 1, c.v) * .6), k)[2])(wood(c, '#9a6a38', seed=s)), bn, wrap=True, dens=1.0, name='haft')
    def head(U, V):       # poll at -x, a wide bitten edge at +x
        x = lerp(-.045, hw, V); g = sst(.35, 1, V); hy = lerp(hh * .30, hh * .50, g ** 1.6); y = (U - .5) * 2 * hy - g * .012 + .016 * g * (1 - 4 * (U - .5) ** 2) * 0; bow = .020 * (1 - (2 * U - 1) ** 2) * g ** 3
        return np.stack([x + bow, y1 - .045 + y, U * 0], -1)
    U, V = grid(12, 16); C = head(U, V); th = lerp(.0170, .0008, np.clip((V - .30) / .70, 0, 1) ** .62) * (1 - .30 * np.abs(U * 2 - 1) ** 3); f = C.copy(); f[..., 2] = th; g = C[:, ::-1].copy(); g[..., 2] = -th[:, ::-1]; Q = np.concatenate([f, g, f[:, :1]], 1); caps = [np.concatenate([np.repeat(Q[:1].mean(1, keepdims=True), Q.shape[1], 1)], 0)]; Q = np.concatenate([caps[0], Q], 0)
    def hp(c):
        k = iron(c, '#4a4b50', .7, .22, s + 2, .5, .9, .9); L = (c.P - F.o) @ F.R[:, 0]; k.over(iron(c, col, .4, .04, s + 3, .24, 1, .3), ss(hw * .62 + .008, hw * .66 + .010, L), -.0006); k.paint(np.ones(3) * .92, ss(hw * .97, hw * 1.05, L) * .6); x = L; k.tint(.55, ss(.004, .001, np.abs(x - hw * .30)) * .6); return k
    m.add(F(Q), hp, bn, wrap=True, dens=1.25, name='axehead'); ring(m, F, bn, y1 - .045, .026, hh * .52, lambda c: iron(c, '#4a4b50', .7, .22, s + 4, .5), 1.25, 14)
F = b.hold('R'); axe(F, 'wpnR', -.20, .60, .150, .185, 80)
for i in range(3): plume(m, F(v3(-.012, .50 - .02 * i, .014)), F.R @ v3(-.5, -1, .5), F.R @ v3(0, 0, 1), .11, .024, 'wpnR', lambda c: feather(c, rgb('#7a6a4a'), rgb('#e8dcc0'), 90), bend=.1)
F = b.hold('L'); axe(F, 'wpnL', -.09, .30, .098, .110, 95, '#969ba4', .0120)
m.meta['wpn'] = dict(R=dict(y0=.42, y1=.62, x=.09, r=.075, tail=-.20), L=dict(y0=.17, y1=.32, x=.055, r=.06))
m.build(size=int(os.environ.get('SIZE', 2048)))
