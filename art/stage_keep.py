"""Storm Keep: a castle terrace at night. Rain, wet flags, storm lamps in iron cages, torn banners, a drowned drop to towers with lit windows."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.stage import *
s = Stage('keep'); GREY, SLATE, DARK, RED, GOLD = '#5d6069', '#39424f', '#3c3f47', '#7c1f1b', '#c79a45'
s.world = (.030, .040, .062); s.sun = ((-.45, .85, .55), (.62, .74, 1.0), .55, .10); s.meta['emit'] = 9.0

# ---------- the floor: worn flags round a carved wheel of swords
def floor(c):
    k = flags(c, GREY, .86, 3, moss_=.10, vary=.24); x, z = c.P[..., 0], c.P[..., 2] + .1; r = np.hypot(x, z * 1.0); a = np.arctan2(z, x)
    ins = ss(1.92, 1.90, r); w = stone(c, '#464a54', seed=9, scale=1.3); d = np.minimum(np.abs(r - 1.86), np.abs(r - 1.50)); k.over(w, ins, 0)
    seg = a / TAU * 16; f = np.abs(seg - np.floor(seg) - .5); ray = ss(.012, .004, (.5 - f) * TAU / 16 * r) * ss(1.50, 1.52, r) * ins; k.h -= ray * .006; k.tint(.4, ray)
    br = ss(.018, .012, d) * ins; k.over(gold(c, seed=11, wear=.8, dirt=.9), br * .92, -.001)
    # eight blades pointing in, a tower in the middle
    q = np.abs(np.angle(np.exp(1j * (a * 8)))) / 8 * r; L = (r - .52) / .92; blade_ = ss(.004, -.004, q - .050 * np.clip(1 - np.abs(L - .55) * 1.05, 0, 1) * (L > .0) * (L < 1) - .004) * (L > 0) * (L < 1); k.over(iron(c, '#8a909c', .5, .5, 12, .4, .9, .9), blade_ * .9, .001); k.over(gold(c, seed=13, dirt=.9), ss(.010, .006, np.abs(r - 1.16)) * ss(.13, .12, q) * .9, .002)
    k.over(stone(c, '#6b5a43', seed=14, scale=2), ss(.44, .43, r)); k.over(gold(c, seed=15, dirt=.9), ss(.012, .008, np.abs(r - .43)), .001); tw = np.maximum(np.abs(x) - .13 - .05 * (z < -.12) * (np.abs(np.abs(x) - .12) < .06), np.abs(z) - .24); k.over(iron(c, '#30333b', .4, .2, 16), ss(.006, -.004, tw) * (r < .43), .003)
    ck = ss(.985, .998, 1 - np.abs(fbm(c.P + 5, .45, 5, 18))) * ss(1.0, 2.0, r) * ss(.0, .3, fbm(c.P, .3, 2, 77)); k.h -= ck * .012; k.tint(.35, ck)
    for gx in (-4.1, 4.1):       # iron drains
        dx, dz = np.abs(x - gx) - .34, np.abs(z + 1.5) - .20; g = ss(.004, -.004, np.maximum(dx, dz)); bars = (np.abs(((x - gx) / .085) % 1 - .5) < .28); k.over(M(c, rgb('#050506'), -.03, .4), g); k.over(iron(c, '#3a3d43', .5, .6, 19, .5), g * np.maximum(bars, (np.abs(dz + .20) < .02) | (dx > -.035) | (dz > -.035)), .02)
    return k
for i, (x0, x1) in enumerate(((-10.5, -5.2), (-5.2, 0), (0, 5.2), (5.2, 10.5))): s.add(face((x0, 0, -3.35), (x1 - x0, 0, 0), (0, 0, 8.2), 6, 8), floor, out=UP, dens=(1.0 if i in (1, 2) else .55), name='floor')

wall = lambda c: ashlar(c, DARK, .30, .58, 21, moss_=.25, streak=.6)
def cope(c): return ashlar(c, '#565a64', .5, .9, 24, joint=.008, moss_=.35, streak=.4)
# ---------- parapet with merlons
slab(s, (-10.5, 0, -3.95), (10.5, .82, -3.35), wall, 'Z', dens=.8); slab(s, (-10.5, .82, -4.02), (10.5, .95, -3.27), cope, 'ZYy', dens=.75)
mx = [-9.3, -7.0, -4.7, -2.35, 0, 2.35, 4.7, 7.0, 9.3]
for i, x in enumerate(mx):
    w = .52; slab(s, (x - w, .95, -3.93), (x + w, 1.78, -3.40), wall, 'xXZ', dens=.8)
    P = np.array([[(x - w - .07, 1.78, -3.33), (x + w + .07, 1.78, -3.33)], [(x - w - .07, 1.87, -3.33), (x + w + .07, 1.87, -3.33)], [(x - .30, 2.10, -3.66), (x + .30, 2.10, -3.66)]], float); s.add(P, cope, out=(0, .5, 1), dens=.8); 
    for sg in (-1, 1): s.add(np.array([[(x + sg * (w + .07), 1.78, -3.98), (x + sg * (w + .07), 1.78, -3.33)], [(x + sg * (w + .07), 1.87, -3.98), (x + sg * (w + .07), 1.87, -3.33)], [(x + sg * .30, 2.10, -3.68), (x + sg * .30, 2.10, -3.66)]], float), cope, out=(sg, .4, 0), dens=.6)
# ---------- storm lamps in iron cages on the merlons, warm in the blue
def lamp(x, z, y, k=1.0, arm=True):
    F = Place((x, y, z), np.eye(3) * k); irn = lambda c: iron(c, '#2f3238', .6, .5, 31, .45, .6, .9)
    if arm: s.add(loft([(x, y - .55 * k, z - .10), (x, y - .20 * k, z + .02), (x, y + .02, z)], .024, nu=8, nv=6), irn, wrap=True, dens=.8)
    s.add(F(lathe([(0, .02), (.085, .02), (.10, .045), (.09, .065), (.03, .075)], 10, 6)), irn, wrap=True); s.add(F(lathe([(.02, .42), (.045, .40), (.115, .335), (.125, .31), (.10, .305), (.02, .31)], 10, 7)), irn, wrap=True); s.add(F(loft_closed(np.array([(np.cos(a) * .035, .455 + np.sin(a) * .035, 0) for a in np.linspace(0, TAU, 13)]), .008, nu=6)), irn, wrap=True, dens=.7)
    for i in range(6): a = i / 6 * TAU; s.add(F(loft([(np.cos(a) * .092, .05, np.sin(a) * .092), (np.cos(a) * .118, .18, np.sin(a) * .118), (np.cos(a) * .104, .32, np.sin(a) * .104)], .0075, nu=5, nv=5)), irn, wrap=True, dens=.6)
    def fl(c): m_ = plain(c, '#ffb45a', .4); m_.glow += .55 + .45 * np.sin(c.v * PI); m_.paint(rgb('#fff0c8'), ss(.3, .8, np.sin(c.v * PI)) * ss(.2, .7, fbm(c.P, 14, 2, 3) + .6)); return m_
    s.add(F(lathe([(0, .07), (.05, .075), (.075, .14), (.078, .20), (.055, .27), (0, .30)], 12, 8)), fl, 'glass', wrap=True, dens=.7); s.lamp((x, y + .18 * k, z), (1.0, .56, .22), 26 * k)
for x in (-4.7, 0, 4.7): lamp(x, -3.45, 2.13 + .02, 1.15, False)
# ---------- torn banners on iron poles
def banner(x, w=.62, L=1.7, y=3.5, z=-3.62, seed=1):
    s.add(loft([(x, 1.9, z - .03), (x, y + .25, z - .03)], .026, nu=8, nv=4), lambda c: iron(c, '#33363d', .5, .4, 41), wrap=True, dens=.6); s.add(loft([(x - w * .62, y, z), (x + w * .62, y, z)], .018, nu=8, nv=3, capa=.01, capb=.01), lambda c: iron(c, '#33363d', .5, .4, 42), wrap=True, dens=.7); s.add(ball((x, y + .30, z - .03), (.045, .07, .045), 10, 8), lambda c: gold(c, seed=43), wrap=True)
    def fn(U, V): a = U - .5; return np.stack([x + a * w * (1 - .06 * V), y - V * (L - .22 * np.abs(a) * 2 + .05 * np.sin(U * 31 + seed)), z + .05 * np.sin(U * 9 + seed) * V + .02], -1)
    def pt(c):
        k = cloth(c, rgb(RED), .006, 'canvas', wear=.35, seed=44 + seed, fold=.006, folddir=(1.5, 9)); e = np.minimum(c.px, c.pw - c.px); k.over(cloth(c, rgb('#17151a'), .006, seed=45), ss(.06, .056, e)); k.over(gold(c, seed=46), ss(.007, .005, np.abs(e - .066)))
        u, v = c.px - c.pw / 2, c.y - .62; t = np.maximum(np.abs(u) - .10 - .035 * (v < -.12) * (np.abs(np.abs(u) - .09) < .045), np.abs(v) - .20); bl = np.maximum(np.abs(u) - .022 * np.clip(1.2 - (v - .2) / .5, .1, 1), np.abs(v - .42) - .24); k.over(gold(c, seed=47, dirt=.8), ss(.003, -.003, np.minimum(t, bl)), .001); return grime(k, c, .5, up=1 - c.v, seed=48)
    P, pu, sd = panel(fn, 10, 18, .012); s.add(P, pt, 'cloth', wind=lambda U, V: np.clip(V * 1.1, 0, 1) ** 1.3, wrap=True, pu=pu, side=sd, dens=.9)
for i, x in enumerate((-7.0, -2.35, 2.35, 7.0)): banner(x, seed=i + 1)
# ---------- the ends: walls with a skirt of glazed tiles that shatter
for sg in (-1, 1):
    X = sg * 6.55; q = 'X' if sg < 0 else 'x'; lo, hi = (X - .9, X) if sg < 0 else (X, X + .9)
    slab(s, (lo, 0, -3.35), (hi, 2.5, .95), wall, q + 'Z', dens=.9); slab(s, (lo, 0, .95), (hi, .55, 2.3), wall, q + 'Z', dens=.8); slab(s, (lo - .03, .55, .95), (hi + .03, .66, 2.34), cope, 'XxZY', dens=.7)
    slab(s, (lo - .06, 2.5, -3.35), (hi + .06, 2.64, 1.02), cope, 'XxZY', dens=.7)
    for i, (z0, y0, y1) in enumerate(((-2.95, .95, 2.15), (-1.72, .95, 2.15), (-.49, .95, 2.15))):      # panels of old blue glaze
        def tp(c): k = tiles(c, '#24506b', .13, .15, 51, .22, .15, .35); f = np.minimum(np.minimum(c.x, c.w - c.x), np.minimum(c.y, c.h - c.y)); k.over(iron(c, '#3a3a3e', .5, .5, 52), ss(.035, .03, f), .01); return k
        x = X + (.012 if sg < 0 else -.012); P = face((x, y1, z0 + .78) if sg < 0 else (x, y1, z0), (0, 0, -.78) if sg < 0 else (0, 0, .78), (0, y0 - y1, 0), 2, 2); s.add(P, tp, 'tile' + ('L' if sg < 0 else 'R') + str(i), out=(-sg, 0, 0), dens=1.1)
    # little roof
    for (a, b_, n) in (((X + sg * .05 - sg * .45, 2.62), (X + sg * .55, 3.10), -1), ):
        P = np.array([[(b_[0], b_[1], z) for z in np.linspace(-3.5, 1.2, 7)], [(a[0], a[1], z) for z in np.linspace(-3.5, 1.2, 7)]], float); s.add(P, lambda c: tiles(c, '#2e3b4d', .17, .20, 53, .35, .1, .3, .25), out=(-sg, 1, 0), dens=.9)
        s.add(np.array([[(b_[0], b_[1], 1.20), (b_[0], b_[1], 1.20)], [(b_[0], 2.6, 1.20), (a[0], 2.62, 1.20)]], float), wall, out=(0, 0, 1), dens=.6)
    lamp(X - sg * .22, .55, 1.95, .95, False); s.add(loft([(X, 2.45, .55), (X - sg * .12, 2.52, .55), (X - sg * .22, 2.44, .55)], .016, nu=6, nv=8), lambda c: iron(c, '#2f3238', .6, .5, 33), wrap=True, dens=.7)
    # chain and winch by the wall, a stack of shields
    for j in range(3): f = Place((X - sg * (.20 + .10 * j), .36, -3.02 + .13 * j), axes(x=unit(v3(-sg * .9, .30, .5)), y=(0, 1, 0))); s.add(f(ball((0, 0, 0), (.07, .36, .30), 18, 10)), (lambda j: lambda c: rivet(band(planks(c, ['#5b2a22', '#2a3b4a', '#4a4030'][j], .09, 60 + j, nails=False), c, c.h * .05, .02, iron(c, seed=61)), c, [c.w * .5], [c.h * .5], .05, o=iron(c, seed=62), lift=.02))(j), wrap=True, dens=.7)
# a stone hound on each side of the parapet, spitting rain
for sg in (-1, 1):
    g = lambda c: moss(stone(c, '#6a6d75', seed=70, scale=2.4), c, .30 * ss(.2, 1, c.N[..., 1]), 71); x = sg * 5.85; z = -3.05
    slab(s, (x - .30, 0, z - .28), (x + .30, .62, z + .28), cope, 'xXZY', dens=.8)
    s.add(loft([(x, .62, z - .12), (x, .95, z - .10), (x - sg * .02, 1.16, z)], [(0, .22), (.5, .19), (1, .13)], [(0, .19), (.5, .16), (1, .11)], nu=14, nv=8), g, wrap=True); s.add(loft([(x, 1.18, z - .02), (x - sg * .10, 1.27, z + .05), (x - sg * .22, 1.23, z + .12), (x - sg * .32, 1.17, z + .17)], [(0, .12), (.4, .145), (.75, .085), (1, .05)], nu=12, nv=10, capa=.05, capb=.03), g, wrap=True)
    for t in (-1, 1): s.add(loft([(x + t * .075, 1.33, z - .02), (x + t * .10, 1.44, z - .06), (x + t * .10, 1.51, z - .12)], [(0, .045), (1, .008)], nu=7, nv=4), g, wrap=True, dens=.7); s.add(loft([(x + t * .13, .64, z + .22), (x + t * .13, .80, z + .16), (x + t * .11, .98, z + .02)], [(0, .055), (1, .07)], nu=8, nv=5, capa=.02), g, wrap=True, dens=.8)
    for k_, a in enumerate((-.8, .8)): s.add(loft([(x + .05 * a, 1.05, z - .15), (x + .30 * a, 1.35, z - .30), (x + .42 * a, 1.65, z - .34)], [(0, .10), (.5, .13), (1, .02)], [(0, .03), (1, .01)], nu=8, nv=8, up=(0, 0, 1)), g, wrap=True, dens=.7)

# ---------- far: the keep across the gorge
F = s.far; win = []
def tower(x, z, r, y0, y1, seed, roof=1.5, wn=6):
    def pt(c):
        k = ashlar(c, '#4c505b', 1.1, 2.0, seed, joint=.05, bulge=.03, streak=.7); a = c.u * wn * 2; fy = c.y / 5.0; i, j = np.floor(a), np.floor(fy); on = (rnd(i * 7 + j * 31, seed) > .55) & (i % 2 < 1); dx, dy = (a - i - .5) * c.w / wn / 2, (fy - j - .5) * 5.0; w = ss(.05, -.05, np.maximum(np.abs(dx) - .38, np.maximum(dy - .8, -(dy + .8) - .0) + np.where(dy < -.55, (np.abs(dx) / .38) ** 2 * .3, 0))) * on * (j >= 1)
        fr = ss(.25, .1, np.maximum(np.abs(dx) - .38, np.abs(dy) - .8)) * on * (j >= 1); k.tint(1.35, fr * (1 - w)); q = plain(c, '#ffb866', .5); q.glow += 1.0 * (.5 + .5 * rnd(i + j * 9, seed + 4)); q.tint(.25, (np.abs(dx) < .045) | (np.abs(dy % .5 - .25) < .03)); k.over(q, w); return k
    F.add(loft([(x, y0, z), (x, y1 - 1.2, z), (x, y1 - .9, z), (x, y1, z)], [(0, r * 1.15), (.8, r), (.90, r * 1.15), (1, r * 1.16)], nu=28, nv=12), pt, 'x', wrap=True, dens=1.0)
    for i in range(12): a = i / 12 * TAU; p = v3(x + np.cos(a) * r * 1.1, y1, z + np.sin(a) * r * 1.1); F.add(box(Place(p + v3(0, .45, 0), axes(x=(np.cos(a), 0, np.sin(a)), y=(0, 1, 0))), (.5, .9, r * .32), nu=12), lambda c: ashlar(c, '#4c505b', .8, 1.4, seed), 'x', wrap=True, dens=.5)
    if roof: F.add(loft([(x, y1 + .3, z), (x, y1 + r * roof * 1.2, z), (x, y1 + r * roof * 2.6, z)], [(0, r * 1.02), (.5, r * .52), (1, .05)], nu=24, nv=10), lambda c: tiles(c, '#2c3a4d', .55, .6, seed + 1, .5, 0, .35), 'x', wrap=True, dens=.7); F.add(loft([(x, y1 + r * roof * 2.55, z), (x, y1 + r * roof * 2.55 + 2.2, z)], .06, nu=6, nv=2), lambda c: iron(c), 'x', wrap=True, dens=.3)
def curtain(x0, z0, x1, z1, y0, y1, seed): d = v3(x1 - x0, 0, z1 - z0); F.add(face((x0, y1, z0), d, (0, y0 - y1, 0), 10, 6), lambda c: ashlar(c, '#454954', 1.0, 1.9, seed, joint=.05, bulge=.03, streak=.8), 'x', out=np.cross(d, (0, -1, 0)) if np.cross(d, (0, -1, 0))[2] > 0 else np.cross(d, (0, 1, 0)), dens=.8); n = int(np.linalg.norm(d) / 2.2); [F.add(box(Place(v3(x0, y1 + .55, z0) + d * ((i + .5) / n), axes(x=unit(d), y=(0, 1, 0))), (1.15, 1.1, .7), nu=12), lambda c: ashlar(c, '#454954', .8, 1.4, seed), 'x', wrap=True, dens=.4) for i in range(n)]
tower(-15, -34, 4.2, -26, 13, 101, 1.4, 8); tower(-4, -44, 5.6, -26, 20, 103, 1.5, 10); tower(7.5, -40, 3.4, -26, 15, 105, 1.6, 7); tower(19, -34, 4.6, -26, 10, 107, 1.3, 8); tower(1.5, -52, 3.0, -26, 31, 109, 1.8, 6); tower(-27, -30, 3.0, -26, 7, 111, 1.7, 6); tower(31, -26, 3.4, -26, 6, 113, 1.6, 6)
curtain(-27, -30, -15, -34, -26, 3, 121); curtain(-15, -34, -4, -44, -26, 6, 122); curtain(-4, -44, 7.5, -40, -26, 8, 123); curtain(7.5, -40, 19, -34, -26, 5, 124); curtain(19, -34, 31, -26, -26, 2, 125)
def rock(P, D): n = fbm(P.astype(np.float32), .12, 6, 7) * .5 + (1 - np.abs(fbm(P.astype(np.float32), .06, 5, 9))) * .4; return P + D * (n * 9)[..., None]
for i, (x, y, z, r, q) in enumerate(((-34, -26, -40, 17, 1), (0, -34, -48, 30, .8), (38, -28, -40, 19, 1), (-62, -20, -70, 34, 1.1), (64, -22, -72, 36, 1.0), (10, -22, -120, 60, .8))): F.add(ball((x, y, z), (r * 1.2, r * q * (1.0 if i < 3 else 1.15), r * .8), 40, 26, rock), lambda c: moss(stone(c, '#3e434d', seed=130, scale=.25), c, .25 * ss(.3, .9, c.N[..., 1]), 131), 'x', wrap=True, dens=.10 if i < 3 else .035)
# an arched bridge to the gate
for i in range(5):
    x0 = -9 + i * 3.0; F.add(np.stack([np.stack([x0 + 1.5 + np.cos(a) * r_ * np.ones(2), -7 + np.sin(a) * r_ * np.ones(2) - .0, np.full(2, -24.0)], -1) for a, r_ in [(t, 1.2) for t in np.linspace(0, PI, 9)]]), lambda c: stone(c, '#2a2c33'), 'x', out=(0, 0, 1), dens=.2) if False else None
F.add(face((-34, -4.4, -22), (68, 0, 0), (0, -1.6, 0), 30, 2), lambda c: ashlar(c, '#50545f', .5, 1.2, 141, joint=.03), 'x', out=(0, 0, 1), dens=.8); F.add(face((-34, -4.4, -24.5), (68, 0, 0), (0, 0, 2.5), 10, 1), lambda c: flags(c, '#5a5e68', 1.4, 142), 'x', out=UP, dens=.4)
for i in range(9): x = -32 + i * 8; F.add(box(Place((x, -15, -23.2), np.eye(3)), (1.7, 20, 2.4), nu=12), lambda c: ashlar(c, '#474b55', .8, 1.5, 143, joint=.04), 'x', wrap=True, dens=.5); s.lamp((x, -3.0, -21.8), (1, .6, .25), 260, .2, far=True); F.add(ball((x, -3.3, -22), (.18, .28, .18), 8, 6), lambda c: (lambda q: (q.glow.__iadd__(1), q)[1])(plain(c, '#ffbf70')), 'x', wrap=True, dens=.5)
for x, y, z in ((-15, 14, -29), (-4, 21, -37), (7.5, 16, -35), (19, 11, -28)): s.lamp((x, y, z), (.45, .6, 1.0), 2600, 2.0, far=True)
def sky(d):
    c = clouds(d, 3.2, 3); c2 = clouds(d, 8.0, 8); k = np.clip(c * .75 + c2 * .35, 0, 1); lo = np.array([.020, .028, .046], np.float32); hi = np.array([.16, .20, .29], np.float32); m = unit(v3(-.40, .42, -.80)); g = np.clip(d @ m.astype(np.float32), 0, 1); out = lo + (hi - lo) * (ss(.45, .95, k) ** 1.5)[..., None]; out = out * (1 + 3.2 * g[..., None] ** 14 + 1.0 * g[..., None] ** 3); gap = ss(.52, .36, c); out = out + (gap * g ** 30 * 1.4)[..., None] * np.array([.8, .9, 1.0], np.float32)
    hz = np.exp(-np.maximum(d[..., 1] - .02, 0) * 6)[..., None]; return (out * (1 - hz * .9) + np.array([.060, .078, .115], np.float32) * hz * (.75 + .25 * k[..., None])).astype(np.float32)
s.sky = sky; s.fog = (np.array([.050, .066, .098], np.float32), 18, .0165)
if __name__ == '__main__': s.build()
