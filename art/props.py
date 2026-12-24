"""Things the fighters leave behind or throw: log, crow, bear trap, net, earth wall, Greg the dog, hook, log splinters."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.model import *; from lib.gear import *
from lib.body import box, loft_closed, buckle
from scipy.ndimage import gaussian_filter1d
which = sys.argv[1:] or ['log', 'crow', 'trap', 'net', 'netd', 'wall', 'dog', 'hook']
def out(m, size): m.meta['S'] = {}; m.build(f'{ROOT}/assets/p/{m.name}', size=size, samples=20)

def log():
    m = Model('log'); m.bone('log', None, (0, .5, 0))
    def wob(U, V, r, y): a = U * TAU; return r * (1 + .05 * np.sin(a * 3 + 1) + .03 * np.sin(a * 7 + V * 3) + .025 * np.sin(V * 9 + a)), y
    def bark(c):
        a = c.x / .14; k = wood(c, '#5a4029', 20, 3, .9, 'v', .2, .9); f = fbm(np.stack([c.x * 46, c.y * 7, c.x * 0], -1), 1, 4, 5); r = ss(-.1, .35, f); k.tint(np.array([.55, .52, .5], np.float32), (1 - r) * .8); k.h += r * .009; return moss(k, c, ss(.1, .6, fbm(c.P, 5, 4, 9)) * .6)
    P = lathe([(.135, .86), (.150, .80), (.155, .50), (.160, .20), (.150, .02)], 30, 18, wob=wob); m.add(P, bark, 'log', wrap=True, dens=1, name='bark')
    def cut(c):
        r = np.hypot(c.P[..., 0], c.P[..., 2]); a = np.arctan2(c.P[..., 2], c.P[..., 0]); w = r * 150 + 3 * fbm(c.P, 9, 3, 2); k = plain(c, shade(rgb('#b98c55'), .82 + .22 * np.sin(w) + .1 * fbm(c.P, 60, 2, 3)), .85); k.paint(rgb('#3a2616'), ss(.03, .0, np.abs(np.sin(a * 2.5 + 1)) * (.2 + r)) * ss(.02, .1, r) * .8); k.paint(rgb('#38281a'), ss(.128, .14, r)); return k
    for y, s in ((.86, 1), (.02, -1)): m.add(lathe([(.002, y + .004 * s), (.07, y + .004 * s), (.136, y)] if s > 0 else [(.150, y), (.07, y - .004), (.002, y - .004)], 30, 4), cut, 'log', wrap=True, dens=.9, name='cut')
    # his scarf tied round it, still warm, and a paper charm
    for i, y in enumerate((.60, .575, .555)): ropetube(m, [(np.cos(t) * .163, y + .004 * np.sin(t * 3 + i), np.sin(t) * .163) for t in np.linspace(0, TAU, 21)], .0085, 'log', '#a88a5a', closed=True, seed=i)
    def scarf(U, V): a = (U - .5) * 1.0 + .5; return np.stack([np.cos(a) * (.168 + .03 * V + .012 * np.sin(U * 9 + V * 3)), .56 - V * .30 - .02 * np.sin(U * 6), np.sin(a) * (.168 + .03 * V + .012 * np.sin(U * 9))], -1)
    P, pu, sd = panel(scarf, 10, 8, .006); m.add(P, lambda c: cloth(c, rgb('#1f2848'), .0045, 'twill', wear=.5, fold=.003), 'log', wrap=True, pu=pu, side=sd, name='scarf')
    for a, L in ((.2, .10), (2.3, .07)): m.add(loft([(np.cos(a) * .13, .70, np.sin(a) * .13), (np.cos(a) * (.16 + L), .74 + L * .5, np.sin(a) * (.16 + L))], [(0, .032), (1, .022)], nu=10, nv=4, capb=.004), bark, 'log', wrap=True, name='stub')
    out(m, 512)

def crow():
    m = Model('crow'); m.bone('body', None, (0, 0, 0)); m.bone('head', 'body', (.075, .02, 0)); m.bone('tail', 'body', (-.08, 0, 0))
    fea = lambda c: plumage(c, rgb('#15161c'), rgb('#39405a'), .030, .020, 3); blk = lambda c: feather(c, rgb('#14151b'), rgb('#3a415a'), 4)
    m.add(loft([(-.10, .0, 0), (-.05, .002, 0), (.02, .0, 0), (.09, .012, 0)], [(0, .012), (.3, .040), (.7, .046), (1, .026)], nu=14, nv=10, up=(0, 1, 0)), fea, 'body', wrap=True, name='body')
    m.add(ball((.105, .028, 0), (.038, .034, .032), 14, 10), fea, 'head', wrap=True, name='head'); m.add(loft([(.130, .028, 0), (.158, .024, 0), (.186, .010, 0)], [(0, .015), (.5, .011), (1, .002)], nu=8, nv=6, up=(0, 1, 0)), lambda c: leather(c, rgb('#2a2a30'), .003, .3, 11, .25), 'head', wrap=True, name='bill')
    for z in (-1, 1): m.add(ball((.122, .036, z * .028), (.007, .007, .004), 8, 6), lambda c: plain(c, '#d8362a', .2, glow=.8), 'head', wrap=True, name='eye')
    for i in range(6): plume(m, (-.07, 0, (i - 2.5) * .010), v3(-1, -.05, (i - 2.5) * .16), (0, 1, 0), .15, .034, 'tail', blk, nu=2, nv=3)
    for k, z in (('R', 1), ('L', -1)):
        m.bone('w1' + k, 'body', (.02, .02, z * .03)); m.bone('w2' + k, 'w1' + k, (.03, .025, z * .15))
        for i in range(5): plume(m, (.045 - .022 * i, .022, z * (.035 + .022 * i)), v3(-.75, 0, z * (.35 + .1 * i)), (0, 1, 0), .15, .046, 'w1' + k, blk, nu=2, nv=3)
        for i in range(8): plume(m, (.045 - .010 * i, .026, z * (.145 + .010 * i)), v3(-.75 + .16 * i * .7, 0, z * (.55 + .12 * i)), (0, 1, 0), .20 - .004 * i, .040, 'w2' + k, blk, nu=2, nv=3)
        m.add(loft([(.02, .022, z * .02), (.045, .030, z * .09), (.045, .028, z * .16)], [(0, .020), (1, .010)], [(0, .012), (1, .007)], nu=8, nv=5), fea, 'w1' + k, wrap=True, name='arm'); m.add(loft([(.045, .028, z * .15), (.055, .028, z * .22), (.02, .026, z * .30)], [(0, .012), (1, .004)], [(0, .008), (1, .003)], nu=8, nv=5), fea, 'w2' + k, wrap=True, name='arm2')
    out(m, 512)

def trap():
    m = Model('trap'); m.bone('base', None, (0, 0, 0)); m.bone('pan', 'base', (0, .035, 0)); m.bone('jawA', 'base', (0, .03, 0)); m.bone('jawB', 'base', (0, .03, 0)); irn = lambda c: grime(iron(c, '#6a6a6e', .7, .55, 3, .45, 1, .8), c, .5)
    rg = np.array([(np.cos(t) * .20, .014, np.sin(t) * .15) for t in np.linspace(0, TAU, 25)]); m.add(loft_closed(rg, .012, .010, 8, power=3.5), irn, 'base', wrap=True, name='ring'); m.add(box(Place((0, .012, 0)), (.42, .016, .040)), irn, 'base', wrap=True, name='bar'); m.add(box(Place((0, .012, 0)), (.040, .016, .32)), irn, 'base', wrap=True, name='bar2')
    m.add(lathe([(.002, .045), (.055, .046), (.062, .040), (.055, .034), (.002, .034)], 18, 6), lambda c: irn(c), 'pan', wrap=True, name='pan')
    for s in (-1, 1): # leaf springs, and a hinge post
        m.add(loft([(s * .20, .02, 0), (s * .27, .05, 0), (s * .335, .022, 0)], .008, .026, 10, 8, 3.5, up=(0, 1, 0)), irn, 'base', wrap=True, name='spring'); m.add(loft([(s * .20, .008, 0), (s * .27, .006, 0), (s * .335, .018, 0)], .008, .026, 10, 6, 3.5, up=(0, 1, 0)), irn, 'base', wrap=True, name='spring2'); m.add(box(Place((s * .19, .03, 0)), (.03, .05, .05)), irn, 'base', wrap=True, name='post')
    for k, s in (('jawA', 1), ('jawB', -1)): # lying open: half rings with teeth, turn about x to close
        A = np.linspace(.0, PI, 15); pts = np.array([(np.cos(a) * .185, .032, s * np.sin(a) * .175) for a in A]); m.add(loft(pts, .010, .013, 8, 18, 3.5, up=(0, 1, 0)), irn, k, wrap=True, name=k)
        for i in range(9): a = .22 + (PI - .44) * i / 8; p = v3(np.cos(a) * .185, .040, s * np.sin(a) * .175); m.add(loft([p, p + v3(0, .046, 0)], [(0, .015), (1, .001)], [(0, .008), (1, .001)], nu=6, nv=3), irn, k, wrap=True, dens=.8, name='tooth')
    chainlinks(m, [(.33, .015, 0), (.40, .012, .05), (.47, .012, .02), (.53, .012, .08)], .014, .0045, 'base', paint=irn); m.add(loft([(.54, .0, .085), (.54, .09, .085)], .010, nu=8, nv=3, capb=.005), irn, 'base', wrap=True, name='peg'); out(m, 512)

def netgrid(m, fn, n=9, r=.006, closed=False):
    """Knotted cords over a surface fn(u, v)."""
    for i in range(n):
        t = i / (n - 1); s = np.linspace(0, 1, 15)
        for q in (0, 1):
            pts = np.array([fn(t, x) if q else fn(x, t) for x in s]); m.add(loft(pts, r * (1.5 if i in (0, n - 1) else 1), nu=5, nv=16), lambda c: rope(c, '#9c7d4e', .02, 3), 'net', wrap=True, dens=.45, name='cord')
    for i in range(1, n - 1):
        for j in range(1, n - 1): m.add(ball(fn(i / (n - 1), j / (n - 1)), r * 1.9, 6, 4), lambda c: rope(c, '#8a6d42', .01, 4), 'net', wrap=True, dens=.35, name='knot')
    for i in range(n - 1):
        for u, v in ((i / (n - 1), 0), (1, i / (n - 1)), (1 - i / (n - 1), 1), (0, 1 - i / (n - 1))):
            if i % 2 == 0: m.add(ball(fn(u, v), .021, 9, 7), lambda c: iron(c, '#5b5d63', .4, .3, 5, .45), 'net', wrap=True, dens=.5, name='lead')
def net(): # opened in the air like a hand
    m = Model('net'); m.bone('net', None, (0, 0, 0))
    def fn(u, v): x, y = u * 2 - 1, v * 2 - 1; r = np.hypot(x, y) / 1.414; k = 1 / max(1e-6, max(abs(x), abs(y))) * np.hypot(x, y); s = .80 * (1 if k == 0 else 1 / k) if max(abs(x), abs(y)) > 1e-6 else .8; return v3(-.34 * r * r + .02 * np.sin(x * 7 + y * 5), y * s, x * s)
    netgrid(m, fn, 9, .0065); out(m, 256)
def netd(): # thrown over someone: a knotted mesh of diamonds, clinging to head, shoulders and hips, leads swinging at the hem
    m = Model('netd'); m.bone('net', None, (0, 0, 0)); Y = np.array([1.86, 1.845, 1.79, 1.70, 1.56, 1.42, 1.30, 1.16, 1.02, .88, .72, .56, .46]); Rr = np.array([.045, .12, .225, .295, .325, .295, .245, .285, .275, .255, .290, .350, .400])
    y = np.linspace(Y[0], Y[-1], 240); r = gaussian_filter1d(np.interp(-y, -Y, Rr), 5); ds = np.hypot(np.gradient(y), np.gradient(r)); tw = np.cumsum(ds / np.maximum(r, .10)) * .92; T_ = np.linspace(0, 1, 240)
    def S(a, t): yy, rr = np.interp(t, T_, y), np.interp(t, T_, r); rr = rr * (1 + (.075 * np.sin(2 * a + 1 + 3 * yy) + .055 * np.sin(5 * a + 7 * yy) + .03 * np.sin(9 * a - 5 * yy)) * min(1, t * 4)); return v3(np.cos(a) * rr, yy - .055 * np.sin(3 * a + .4) * t ** 2 - .035 * np.sin(7 * a) * t ** 3 - .015 * np.sin(4 * a + yy * 6), np.sin(a) * rr)
    cord = lambda c: rope(c, '#a98a58', .018, 3); N = 11
    for i in range(N):
        for q in (-1, 1): m.add(loft(np.array([S(i / N * TAU + q * float(np.interp(t, T_, tw)), t) for t in np.linspace(0, 1, 40)]), .0062, nu=4, nv=40), cord, 'net', wrap=True, dens=.45, name='cord')
    for t0, rad in ((0, .011), (1, .0095)): rg = np.array([S(a, t0) for a in np.linspace(0, TAU, 45)]); rg[-1] = rg[0]; m.add(loft_closed(rg, rad, nu=5), cord, 'net', wrap=True, dens=.5, name='rim')
    for i in range(N): a = i / N * TAU + tw[-1]; m.add(ball(S(a, 1) - v3(0, .014, 0), (.019, .025, .019), 8, 6), lambda c: iron(c, '#5b5d63', .4, .3, 5, .45), 'net', wrap=True, dens=.5, name='lead')
    # knots where the cords cross
    for i in range(N):
        for k in range(1, 40):
            q = k * PI / N
            if q < tw[0] or q > tw[-1]: continue
            t = float(np.interp(q, tw, T_)); m.add(ball(S(i / N * TAU + q, t), .0115, 5, 3), cord, 'net', wrap=True, dens=.25, name='knot')
    out(m, 512)

def wall():
    m = Model('wall'); rs = np.random.RandomState(4)
    def rock(c):
        k = stone(c, '#6f6252', 7, moss=.55, scale=1.3); y = c.P[..., 1]; k.over(M(c, shade(rgb('#4a3423'), .9 + .35 * fbm(c.P, 26, 4, 5)), .006 * fbm(c.P, 30, 4, 6), .95, 0, 0, .2), ss(.55, .05, y + .22 * fbm(c.P, 5, 3, 8))); return k
    for i in range(5):
        z = (i - 2) * .36 + rs.uniform(-.03, .03); h = [1.15, 1.55, 1.80, 1.45, 1.05][i] * rs.uniform(.95, 1.05); m.bone(f's{i}', None, (0, 0, z)); w, d = .40, .30
        def df(P, D, i=i, h=h): n = fbm(np.stack([D[..., 0] * 2 + i * 9, D[..., 1] * 3, D[..., 2] * 2], -1), 1, 4, 5); q = (np.abs(D) ** 3.2).sum(-1, keepdims=True) ** (-1 / 3.2); return D * q * np.array([.17, h * .56, .215]) * (1 + n[..., None] * .22) * (1 - .28 * np.clip(D[..., 1:2], 0, 1) * np.array([1, 0, 1]))
        m.add(ball((rs.uniform(-.03, .03), h * .42, z), 1, 20, 18, df), rock, f's{i}', wrap=True, dens=.8, name='slab')
        for j in range(4): p = v3(rs.uniform(-.2, .2), rs.uniform(-.02, .05), z + rs.uniform(-.2, .2)); s = rs.uniform(.05, .12); m.add(ball(p, 1, 9, 7, lambda P, D, s=s, j=j: D * s * (1 + .5 * fbm(D * 1.6 + j * 5, 1, 3, 9)[..., None])), rock, f's{i}', wrap=True, dens=.6, name='rub')
        for j in range(2): a = rs.uniform(-1, 1); q = v3(.15 * (1 if j else -1), h * .75, z + a * .1); m.add(loft([q, q + v3(.05 * (1 if j else -1), -.10, .03), q + v3(.02, -.28, .05)], [(0, .012), (1, .003)], nu=6, nv=7), lambda c: wood(c, '#4e3823', 30, 4), f's{i}', wrap=True, dens=.6, name='root')
    out(m, 1024)

def dog():
    m = Model('dog'); B, W = rgb('#8a5a32'), rgb('#ece3d3')
    for n, p, q in (('body', None, (-.12, .30, 0)), ('chest', 'body', (.10, .31, 0)), ('neck', 'chest', (.20, .36, 0)), ('head', 'neck', (.25, .45, 0)), ('jaw', 'head', (.31, .42, 0)), ('earR', 'head', (.235, .555, .085)), ('earL', 'head', (.235, .555, -.085)), ('tail', 'body', (-.25, .36, 0)), ('tail2', 'tail', (-.33, .43, 0)), ('eyeR', 'head', (.355, .497, .056)), ('eyeL', 'head', (.355, .497, -.056))): m.bone(n, p, q)
    for k, z in (('R', 1), ('L', -1)):
        for n, par, x in (('f', 'chest', .13), ('b', 'body', -.18)): m.bone(n + '1' + k, par, (x, .27, z * .075)); m.bone(n + '2' + k, n + '1' + k, (x + (-.02 if n == 'b' else .005), .14, z * .078)); m.bone(n + '3' + k, n + '2' + k, (x + .005, .035, z * .078))
    def tuft(q, n, sd, L=.050):
        for w, a, b in ((0, '#8a5a32', '#c08a52'), (1, '#e0d6c4', '#fffaf0')): m.fluff(q, n if not w else n // 2, L, .013, a, b, .30, .28, sd + w, flow=-1, back=.62, where=lambda P, N, U, V: brown(P) != bool(w))
    def coat(c):
        P = c.P; n = fbm(P, 9, 4, 3) * .5; white = np.maximum.reduce([ss(.255, .225, P[..., 1] + n * .05) * ss(-.5, .1, P[..., 0]), ss(.10, .17, P[..., 0] + n * .10) * ss(.42, .36, P[..., 1]), ss(.13, .09, P[..., 1] + n * .03)]); k = fur(c, B, rgb('#c08a52'), .030, 5, .020); k.over(fur(c, W, rgb('#fffaf0'), .030, 6, .020), np.clip(white, 0, 1)); k.paint(rgb('#5b3a20'), ss(.02, .10, fbm(P + 4, 5, 3, 7) - .18) * ss(.30, .38, P[..., 1]) * .5); return k
    m.add(loft([(-.255, .315, 0), (-.17, .325, 0), (-.04, .310, 0), (.10, .315, 0), (.20, .345, 0)], [(0, .055), (.2, .092), (.5, .088), (.78, .108), (1, .070)], [(0, .050), (.2, .083), (.5, .078), (.78, .095), (1, .062)], nu=20, nv=18, up=(0, 1, 0), capa=.05), coat, m.along(['body', 'chest'], .10), wrap=True, dens=1.1, name='body'); brown = lambda P: np.maximum.reduce([ss(.255, .225, P[..., 1]) * ss(-.5, .1, P[..., 0]), ss(.10, .17, P[..., 0]) * ss(.42, .36, P[..., 1])]) < .5; tuft(m.patches[-1], 210, 21)
    m.add(loft([(.15, .33, 0), (.21, .39, 0), (.255, .46, 0)], [(0, .085), (1, .070)], [(0, .078), (1, .066)], nu=16, nv=7), coat, m.along(['chest', 'neck'], .05), wrap=True, name='neck'); tuft(m.patches[-1], 90, 23)
    def hd(P, D): f = np.clip(D[..., 0:1], 0, 1); return P * (1 + .05 * f) + v3(0, -.012, 0) * f
    def face(c):
        x, y, z = c.P[..., 0] - .275, c.P[..., 1] - .492, c.P[..., 2]; bl = ss(.030, .018, np.abs(z) - .010 * np.sin(y * 30) + (y > .1) * .02) * ss(-.02, .06, x); mz = ss(.0, -.03, y + .012 * fbm(c.P, 14, 3, 4)) * ss(.0, .05, x); k = fur(c, B, rgb('#bf8850'), .022, 8, .015); k.over(fur(c, W, rgb('#fffaf0'), .022, 9, .015), np.clip(np.maximum(bl, mz), 0, 1)); e = np.hypot((np.arctan2(z, x) * .12 - .068), y - .012); k.paint(rgb('#4c2f1a'), ss(.055, .030, e) * .75); return k
    m.add(ball((.275, .492, 0), (.112, .108, .112), 24, 18, hd), face, 'head', wrap=True, dens=1.4, name='head')
    m.add(loft([(.33, .462, 0), (.385, .458, 0), (.435, .455, 0)], [(0, .046), (.6, .037), (1, .028)], [(0, .055), (.6, .044), (1, .034)], nu=16, nv=9, up=(0, 1, 0), capb=.025), lambda c: fur(c, W, rgb('#fffaf0'), .016, 10, .012), 'head', wrap=True, dens=1.3, name='muzzle')
    m.add(ball((.442, .478, 0), (.020, .016, .023), 12, 8), lambda c: leather(c, rgb('#1c1614'), .004, .1, 4, .25), 'head', wrap=True, dens=1.2, name='nose')
    m.add(loft([(.32, .430, 0), (.37, .422, 0), (.418, .424, 0)], [(0, .016), (1, .010)], [(0, .040), (1, .024)], nu=12, nv=7, up=(0, 1, 0), capb=.012), lambda c: fur(c, W, None, .014, 11, .011), 'jaw', wrap=True, name='jaw'); m.add(loft([(.33, .441, 0), (.38, .438, 0), (.424, .430, 0)], [(0, .004), (1, .004)], [(0, .024), (1, .016)], nu=10, nv=6, up=(0, 1, 0), capb=.008), lambda c: skin(c, '#d5646a', seed=3), 'jaw', wrap=True, name='tongue')
    for z in (-1, 1):
        for x in (.425, .40): m.add(loft([(x, .438, z * .020), (x + .003, .421, z * .021)], [(0, .005), (1, .001)], nu=6, nv=2), lambda c: plain(c, '#f4eee0', .3), 'head', wrap=True, dens=.6, name='tooth')
        k = 'R' if z > 0 else 'L'; m.add(ball((.364, .500, z * .058), (.012, .022, .016), 12, 9), lambda c: (lambda q: (q.paint(rgb('#ffffff'), ss(.0062, .0045, np.hypot(c.P[..., 1] - .508, c.P[..., 2] - z * .060)) * (c.P[..., 0] > .364)), q)[1])(plain(c, '#120c0a', .12)), 'eye' + k, wrap=True, dens=1.5, name='eye')
        def ear(U, V, z=z): w = .052 * np.sin(np.clip(V * .86 + .14, 0, 1) * PI) ** .55; return np.stack([.235 + (U - .5) * 2 * w + V * .010, .565 + .018 * np.sin(V * PI) - V * .115 * 1.0, z * (.082 + .036 * np.sin(np.minimum(V * 2.2, 1.6)) - .010 * V)], -1)
        P, pu, sd = panel(ear, 6, 8, .012); m.add(P, lambda c: fur(c, rgb('#5f3c22'), rgb('#8a5a32'), .02, 12, .014), 'ear' + k, wrap=True, pu=pu, side=sd, name='ear')
        for n, x, r in (('f', .13, .036), ('b', -.18, .046)):
            J = [(x, .30, z * .070), (x + (-.02 if n == 'b' else .005), .14, z * .078), (x + .005, .035, z * .078)]; m.add(loft([J[0], J[1], (J[2][0], .02, J[2][2])], [(0, r * 1.15), (.45, r * .75), (1, r * .62)], nu=12, nv=12, up=(1, 0, 0), capa=.03), coat, m.along([n + '1' + k, n + '2' + k, n + '3' + k], .03), wrap=True, name='leg'); m.add(ball((x + .020, .024, z * .078), (.040, .026, .032), 12, 8), lambda c: fur(c, W, None, .012, 13, .010), n + '3' + k, wrap=True, name='paw')
    m.add(loft([(-.245, .35, 0), (-.30, .40, 0), (-.34, .46, 0), (-.33, .52, 0)], [(0, .024), (.5, .032), (1, .010)], nu=10, nv=9, capb=.01), lambda c: (lambda k: (k.over(fur(c, W, None, .02, 15, .014), ss(.44, .48, c.P[..., 1])), k)[1])(fur(c, B, rgb('#c08a52'), .025, 14, .016)), m.along(['tail', 'tail2'], .04), wrap=True, name='tail')
    # red neckerchief and a brass cog for a tag
    rg = np.array([(.205 + np.cos(t) * .084 + .012, .385 - np.cos(t) * .040, np.sin(t) * .078) for t in np.linspace(0, TAU, 25)]); m.add(loft_closed(rg, .011, .016, 8, up=(-.5, 1, 0)), lambda c: cloth(c, rgb('#b8261e'), .004, 'plain', fold=.002), 'neck', wrap=True, name='scarf')
    def bib(U, V): w = .085 * (1 - V) + .004; return np.stack([.288 + V * .012 + .012 * np.sin(V * PI), .352 - V * .10, (U - .5) * 2 * w], -1)
    P, pu, sd = panel(bib, 8, 6, .005); m.add(P, lambda c: cloth(c, rgb('#b8261e'), .004, 'plain', fold=.002, wear=.4), 'neck', wrap=True, pu=pu, side=sd, name='bib'); m.add(lathe([(.002, .007), (.017, .006), (.020, 0), (.017, -.006), (.002, -.007)], 20, 6, wob=lambda U, V, r, y: (r * (1 + .16 * (np.sin(U * TAU * 8) > 0) * (r > .015)), y)) @ rot((0, 0, 1), PI / 2).T + v3(.312, .318, 0), lambda c: gold(c, .5), 'neck', wrap=True, name='tag')
    out(m, 1024)

def hook():
    m = Model('hook'); m.bone('hook', None, (0, 0, 0)); irn = lambda c: iron(c, '#8b8f96', .7, .25, 3, .3)
    A = np.linspace(-1.2, 3.4, 16); m.add(loft([(-.13, .0, 0), (-.06, .0, 0)] + [(.0 + .055 * np.sin(a) * 1.0, -.055 + .055 * np.cos(a) + .0, 0) for a in A[5:]], [(0, .010), (.7, .011), (1, .002)], nu=9, nv=26), irn, 'hook', wrap=True, name='hook'); m.add(loft([(-.045, -.075, 0), (-.018, -.105, 0)], [(0, .003), (1, .009)], [(0, .002), (1, .004)], nu=6, nv=3), irn, 'hook', wrap=True, name='barb'); m.add(ball((-.15, 0, 0), (.032, .024, .024), 14, 10), lambda c: gold(c, .5), 'hook', wrap=True, name='weight')
    for i in range(5): a = i / 5 * TAU; plume(m, (-.125, .012 * np.cos(a), .012 * np.sin(a)), (.8, .45 * np.cos(a), .45 * np.sin(a)), (0, np.cos(a), np.sin(a)), .085, .020, 'hook', lambda c: feather(c, rgb('#b5402a') if i % 2 else rgb('#d9b45a'), None, 4), nu=2, nv=3)
    out(m, 256)
for w in which: globals()[w]()
