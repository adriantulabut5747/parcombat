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
    ck = cracks(c.P, .75, 18, .022) * ss(1.0, 2.0, r); k.h -= ck * .012; k.tint(.35, ck)
    for gx in (-4.1, 4.1):       # iron drains
        dx, dz = np.abs(x - gx) - .34, np.abs(z + 1.5) - .20; g = ss(.004, -.004, np.maximum(dx, dz)); bars = (np.abs(((x - gx) / .085) % 1 - .5) < .28); k.over(M(c, rgb('#050506'), -.03, .4), g); k.over(iron(c, '#3a3d43', .5, .6, 19, .5), g * np.maximum(bars, (np.abs(dz + .20) < .02) | (dx > -.035) | (dz > -.035)), .02)
    return k
for i, (x0, x1) in enumerate(((-10.5, -5.2), (-5.2, 0), (0, 5.2), (5.2, 10.5))): s.add(face((x0, 0, -3.35), (x1 - x0, 0, 0), (0, 0, 8.2), 6, 8), floor, out=UP, dens=(1.0 if i in (1, 2) else .55), name='floor')

def M_tile(c, seed, row=.0):
    k = plain(c, '#3a4860', .46); k.tint((.66 + .55 * (.5 + fbm(c.P, 3.1, 4, seed))).astype(np.float32), 1); k.h += fbm(c.P, 22, 4, seed + 1) * .002; k.paint(rgb('#59636f'), ss(.15, .45, fbm(c.P, 9, 4, seed + 2)) * .5)
    if row: q = (c.y / row) % 1; e = ss(.10, .0, np.minimum(q, 1 - q)); k.h -= e * .006; k.tint(.45, e); k.tint((.85 + .3 * rnd(np.floor(c.y / row) + seed * 7, 3)).astype(np.float32), 1)
    return moss(k, c, .28 * ss(.1, .8, c.N[..., 1]), seed + 3)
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
for x in (-4.7, 0, 4.7):      # each hangs from an iron crook let into the cap
    q = 1 if x <= 0 else -1; irn = lambda c: iron(c, '#2f3238', .6, .5, 32); top = 3.02; s.add(loft([(x - q * .20, 2.02, -3.62), (x - q * .20, 2.62, -3.62), (x - q * .17, 2.94, -3.60), (x - q * .06, top, -3.54), (x + q * .04, top - .06, -3.50), (x + q * .03, top - .15, -3.49), (x - q * .02, top - .15, -3.50)], [(0, .026), (.5, .021), (1, .010)], nu=8, nv=24, capb=.01), irn, wrap=True, dens=.9)
    s.add(loft([(x - q * .20, 2.52, -3.62), (x - q * .06, 2.70, -3.58), (x - q * .09, 2.86, -3.57), (x - q * .16, 2.84, -3.59)], .010, nu=6, nv=14, capb=.006), irn, wrap=True, dens=.7); s.add(lathe([(.075, 0), (.075, .025), (.045, .045), (.030, .11), (.024, .12)], 10, 6, c=(x - q * .20, 2.075, -3.62)), irn, wrap=True, dens=.8); lamp(x, -3.50, top - .06 - .56, 1.10, False)
# ---------- torn banners on iron poles
def banner(x, w=.70, L=1.7, y=3.5, z=-3.60, seed=1):
    # the pole stands well behind the cloth; an arm reaches forward and holds the cross-bar
    zb = z - .24; irn = lambda c: iron(c, '#33363d', .5, .4, 41); s.add(loft([(x, 1.9, zb), (x, y + .25, zb)], .030, nu=8, nv=4), irn, wrap=True, dens=.6); s.add(lathe([(.080, 0), (.080, .03), (.050, .05), (.034, .13), (.030, .14)], 10, 6, c=(x, 2.0, zb)), irn, wrap=True, dens=.7); s.add(loft([(x, y + .02, zb), (x, y + .03, z + .01)], .017, nu=7, nv=3, capb=.01), irn, wrap=True, dens=.7)
    s.add(loft([(x - w * .62, y, z), (x + w * .62, y, z)], .018, nu=8, nv=3, capa=.01, capb=.01), lambda c: iron(c, '#33363d', .5, .4, 42), wrap=True, dens=.7); s.add(ball((x, y + .30, zb), (.045, .07, .045), 10, 8), lambda c: gold(c, seed=43), wrap=True); [s.add(ball((x + q * w * .64, y, z), (.030, .030, .030), 8, 6), lambda c: gold(c, seed=43), wrap=True, dens=.6) for q in (-1, 1)]
    def fn(U, V): a = U - .5; return np.stack([x + a * w * (1 - .06 * V), y - V * (L - .22 * np.abs(a) * 2 + .05 * np.sin(U * 31 + seed)), z + .05 * np.sin(U * 9 + seed) * V + .02], -1)
    def pt(c):
        k = cloth(c, rgb(RED), .006, 'canvas', wear=.35, seed=44 + seed, fold=.006, folddir=(1.5, 9)); e = np.minimum(c.px, c.pw - c.px); k.over(cloth(c, rgb('#17151a'), .006, seed=45), ss(.06, .056, e)); k.over(gold(c, seed=46), ss(.007, .005, np.abs(e - .066)))
        # the keep's arms: a tower with an open gate in a ring, over a blade
        u, v = c.px - c.pw / 2, c.y - .60; r = np.hypot(u, v); au = np.abs(u); g_ = gold(c, seed=47, dirt=.5)
        ring = np.minimum(np.abs(r - .215) - .009, np.abs(r - .190) - .003); body_ = np.maximum(au - .070 - .018 * ss(.06, .14, v), np.maximum(-v - .070, v - .135)); head_ = np.maximum(au - .098, np.maximum(-v - .128, v + .062)); teeth = np.maximum(np.maximum(-v - .165, v + .12), np.minimum(au - .020, np.abs(au - .075) - .023)); gate = np.minimum(np.maximum(au - .030, np.maximum(.070 - v, v - .2)), np.hypot(u, v - .070) - .030); slit = np.maximum(au - .009, np.abs(v + .015) - .032)
        tw = np.maximum(np.minimum(np.minimum(body_, head_), teeth), -np.minimum(gate, slit)); y_ = c.y; bl = np.maximum(au - .020 * np.clip((1.36 - y_) / .16, 0, 1), np.abs(y_ - 1.10) - .26); hilt = np.maximum(au - .080, np.abs(y_ - .865) - .011); f = np.minimum(np.minimum(ring, tw), np.minimum(bl, hilt))
        k.tint(.45, ss(.012, .0, f)); k.over(g_, ss(.002, -.002, f), .0015); return grime(k, c, .45, up=1 - c.v, seed=48)
    P, pu, sd = panel(fn, 10, 18, .012); s.add(P, pt, 'cloth', wind=lambda U, V: np.clip(V * 1.1, 0, 1) ** 1.3, wrap=True, pu=pu, side=sd, dens=1.15)
for i, x in enumerate((-7.0, -2.35, 2.35, 7.0)): banner(x, seed=i + 1)
# ---------- the ends: walls with a skirt of glazed tiles that shatter
for sg in (-1, 1):
    X = sg * 6.55; q = 'X' if sg < 0 else 'x'; lo, hi = (X - .9, X) if sg < 0 else (X, X + .9)
    slab(s, (lo, 0, -3.35), (hi, 2.5, .95), wall, q + 'Z', dens=.9); slab(s, (lo, 0, .95), (hi, .55, 2.3), wall, q + 'Z', dens=.8); slab(s, (lo - .03, .55, .95), (hi + .03, .66, 2.34), cope, 'XxZY', dens=.7)
    slab(s, (lo - .06, 2.5, -3.35), (hi + .06, 2.64, 1.02), cope, 'XxZY', dens=.7)
    for i, (z0, y0, y1) in enumerate(((-2.95, .95, 2.15), (-1.72, .95, 2.15), (-.49, .95, 2.15))):      # panels of old blue glaze
        def tp(c): k = tiles(c, '#24506b', .13, .15, 51, .22, .15, .35); f = np.minimum(np.minimum(c.x, c.w - c.x), np.minimum(c.y, c.h - c.y)); k.over(iron(c, '#3a3a3e', .5, .5, 52), ss(.035, .03, f), .01); return k
        x = X + (.012 if sg < 0 else -.012); P = face((x, y1, z0 + .78) if sg < 0 else (x, y1, z0), (0, 0, -.78) if sg < 0 else (0, 0, .78), (0, y0 - y1, 0), 2, 2); s.add(P, tp, 'tile' + ('L' if sg < 0 else 'R') + str(i), out=(-sg, 0, 0), dens=1.1)
    # a pent roof of round tiles laid over flat ones, on a timber plate, with a gutter's worth of overhang
    e0, r0 = v3(X - sg * .30, 2.70, 0), v3(X + sg * .62, 3.52, 0); dr = unit(r0 - e0); nr = unit(v3(-sg * .82, .92, 0)); nr = unit(nr - dr * (nr @ dr)); LR = np.linalg.norm(r0 - e0); wet = lambda c: tiles(c, '#33415a', .30, .22, 53, .35, .30, .35, .25)
    for j in range(5): a_, b_ = e0 + dr * LR * j / 5 + nr * .050, e0 + dr * LR * min(1, (j + 1.12) / 5) + nr * .012; s.add(np.array([[q_ + v3(0, 0, z) for z in np.linspace(-3.55, 1.25, 8)] for q_ in (b_, a_, a_ - nr * .035)]), lambda c: M_tile(c, 53 + j), out=tuple(nr), dens=.8)
    for i_ in range(18): z = -3.46 + i_ * .272; s.add(loft([e0 + nr * .055 - dr * .03 + v3(0, 0, z), e0 + dr * LR * .5 + nr * .045 + v3(0, 0, z), r0 + nr * .035 + v3(0, 0, z)], .058, nu=8, nv=10, capa=.012), lambda c: M_tile(c, 60 + i_, row=.19), wrap=True, dens=.6)
    s.add(loft([(r0[0], r0[1] + .05, -3.6), (r0[0], r0[1] + .05, 1.3)], .10, nu=10, nv=12, capa=.03, capb=.03), lambda c: M_tile(c, 58, row=.34), wrap=True, dens=.7)
    for z in np.arange(-3.3, 1.2, .62): s.add(box(Place(e0 + dr * .34 - nr * .055 + v3(0, 0, z), axes(x=dr, y=nr)), (.80, .075, .085), nu=8), lambda c: wood(c, '#3a2b20', seed=57, along='h'), wrap=True, dens=.7)
    s.add(np.array([[tuple(r0 + v3(0, 0, 1.2)), tuple(r0 + v3(0, 0, 1.2))], [(r0[0], 2.6, 1.20), (e0[0] + sg * .3, 2.64, 1.20)]], float), wall, out=(0, 0, 1), dens=.6)
    # piers between the glazed panels, a plinth along the foot
    for z in (-1.945, -.715): slab(s, (min(X, X - sg * .10), .30, z - .11), (max(X, X - sg * .10), 2.5, z + .11), cope, q + 'Zz', dens=.8); slab(s, (min(X, X - sg * .15), 2.32, z - .16), (max(X, X - sg * .15), 2.5, z + .16), cope, q + 'Zzy', dens=.8)
    slab(s, (min(X, X - sg * .15), 0, -3.35), (max(X, X - sg * .15), .30, .95), cope, q + 'ZY', dens=.8)
    lamp(X - sg * .22, .55, 1.95, .95, False); s.add(loft([(X, 2.45, .55), (X - sg * .12, 2.52, .55), (X - sg * .22, 2.44, .55)], .016, nu=6, nv=8), lambda c: iron(c, '#2f3238', .6, .5, 33), wrap=True, dens=.7)
    # round shields leant on the plinth, and a stand of halberds
    for j, (z, R, col, cb) in enumerate(((-1.32, .33, '#6b2520', '#b99a5a'), (-.72, .30, '#25384c', '#8f959e'), (-2.32, .31, '#4b4231', '#6b2520'))):
        n = unit(v3(-sg * .93, .36, .05)); u_ = unit(v3(0, 1, 0) - n * n[1]); o = v3(X - sg * (.17 + R * .36), R * u_[1] + .006, z); A = axes(y=n, z=u_); fr = Place(o, A)
        def sh(c, o=o, n=n, u_=u_, R=R, col=col, cb=cb, j=j):
            L = c.P - o.astype(np.float32); a = L @ np.cross(u_, n).astype(np.float32); b = L @ u_.astype(np.float32); r = np.hypot(a, b) / R; w = wood(c, '#6b4c33', seed=60 + j); g_ = (a / .085) % 1; gap = ss(.05, .015, np.minimum(g_, 1 - g_)); k = w; pn = plain(c, col, .62); pn.over(plain(c, cb, .62), ss(-.004, .004, a * b)); chip = ss(.10, .28, fbm(c.P, 9, 5, 63 + j)); k.over(pn, (1 - chip) * .92, .0006); k.h -= gap * .004; k.tint(.4, gap); irn = iron(c, '#4a4d55', .6, .5, 61); k.over(irn, ss(.875, .90, r), .004); an = np.arctan2(b, a) / TAU * 12; rv = np.hypot((an - np.floor(an) - .5) / 12 * TAU * r, r - .935); k.h += ss(.030, .018, rv) * .005; k.over(irn, ss(.27, .25, r), .003); return grime(k, c, .5, seed=64 + j, scale=6)
        s.add(fr(lathe([(0, .085), (R * .10, .080), (R * .22, .050), (R * .27, .030), (R * .60, .020), (R * .90, .004), (R * .97, .006), (R, -.006), (R * .95, -.020), (R * .5, -.004), (0, .0)], 30, 26)), sh, wrap=True, dens=1.0)
    for j, z in enumerate((-3.02, -2.86, -2.72)):
        a_, b_ = v3(X - sg * (.36 - .03 * j), .30 if False else .02, z + .02 * j), v3(X - sg * .05, 2.06 + .07 * j, z); d_ = unit(b_ - a_); s.add(loft([a_, (a_ + b_) / 2, b_], .017, nu=8, nv=4, capa=.01), lambda c: wood(c, '#5a412c', seed=66 + j), wrap=True, dens=.8); st = lambda c: iron(c, '#8b919b', .35, .35, 67 + j, .35); h_ = v3(0, 0, 1); P0 = b_
        s.add(loft([P0 - d_ * .10, P0 + d_ * .05, P0 + d_ * .32], [(0, .026), (.35, .020), (1, .002)], [(0, .026), (.35, .007), (1, .001)], nu=8, nv=8, up=tuple(h_)), st, wrap=True, dens=.9)
        W_ = .19; q_ = np.array([[P0 + d_ * (.07 - .02 * abs(t_) + e_ * (.10 + .06 * t_)) + h_ * (.01 + W_ * t_) + np.cross(d_, h_) * .006 * (1 - t_) * w_ for e_, w_ in ((-1, 0), (0, 1), (1, 0), (0, -1), (-1, 0))] for t_ in np.linspace(0, 1, 6)]); s.add(q_, st, wrap=True, dens=1.0); s.add(loft([P0 + d_ * .05, P0 + d_ * .05 - h_ * .09, P0 + d_ * .01 - h_ * .16], [(0, .014), (1, .002)], nu=6, nv=5), st, wrap=True, dens=.8)
# ---------- a winged stone hound on a plinth at each end of the parapet, wet and moss-eaten
def hound(x, y, z, yaw, k, seed):
    A = rot((0, 1, 0), yaw); F = Place((x, y, z), A * k); fw = A @ v3(0, 0, 1)
    def g(c):
        m = stone(c, '#585c66', seed=seed, scale=2.2); up = c.N[..., 1]; m.tint(.62, ss(.1, -.7, up) * .8); m.tint((.86 + .28 * ss(-.2, .8, up)).astype(np.float32), 1); st = ss(.05, .5, fbm(np.stack([c.P[..., 0] * 16, c.P[..., 1] * 1.6, c.P[..., 2] * 16], -1), 1, 4, seed + 1)); m.tint(np.array([.62, .64, .62], np.float32), st * .6); return moss(m, c, .55 * ss(.35, 1, up) + .25 * ss(.45, .0, c.P[..., 1] - y), seed + 2)
    def ridge(n, amp, sd=0):
        def f(c): m = g(c); w = np.abs(((c.u * n + .25 * np.sin(c.v * 7 + sd)) % 1) - .5) * 2; m.h += w ** .6 * amp; m.tint(.55, ss(.25, .0, w) * .8); return m
        return f
    add = lambda P, p=g, d=1.0: s.add(F(P), p, wrap=True, dens=d)
    add(loft([(0, .10, -.20), (0, .24, -.17), (0, .42, -.05), (0, .60, .07), (0, .72, .10)], [(0, .13), (.2, .195), (.5, .175), (.8, .165), (1, .115)], [(0, .12), (.2, .19), (.5, .165), (.8, .15), (1, .11)], nu=20, nv=18, capa=.04)); add(ball((0, .50, .135), (.145, .17, .115), 16, 12))
    for t in (-1, 1):
        add(ball((t * .150, .170, -.075), (.100, .165, .195), 16, 12)); add(loft([(t * .165, .070, .02), (t * .170, .045, .14), (t * .165, .040, .24)], [(0, .075), (.6, .055), (1, .060)], [(0, .06), (.6, .040), (1, .038)], nu=12, nv=8, capa=.03, capb=.03))
        add(loft([(t * .115, .575, .09), (t * .125, .40, .165), (t * .115, .22, .185), (t * .112, .07, .180)], [(0, .095), (.35, .072), (.7, .050), (1, .052)], nu=13, nv=14, capa=.03)); add(ball((t * .112, .045, .225), (.062, .045, .085), 12, 8)); [add(ball((t * .112 + j * .036, .038, .292), (.021, .030, .030), 8, 6), d=.7) for j in (-1, 0, 1)]; [add(ball((t * .165 + j * .034, .034, .275), (.020, .028, .028), 8, 6), d=.7) for j in (-1, 0, 1)]
        # wings: a thick arm and three ranks of feathers folded down the back
        add(loft([(t * .11, .60, -.02), (t * .21, .82, -.13), (t * .23, .93, -.20), (t * .20, .84, -.30)], [(0, .075), (.55, .050), (1, .018)], nu=10, nv=12, capb=.01))
        for j in range(8):
            q = j / 7; a0 = v3(t * (.13 + .085 * q), .62 + .27 * q, -.06 - .15 * q); L = .40 + .30 * q; d = unit(v3(t * (.10 - .02 * q), -.95 + .10 * q, -.52 - .10 * q)); add(loft([a0, a0 + d * L * .5 + v3(t * .035, 0, -.02), a0 + d * L], [(0, .030), (.45, .052), (.85, .040), (1, .006)], [(0, .014), (.5, .013), (1, .003)], nu=8, nv=9, up=(0, .3, 1)), (lambda c: (lambda m, w: (m.tint(.55, ss(.10, .03, np.abs(w - .5)) * .6), m)[1])(g(c), (c.u * 2) % 1)), d=.8)
        # horns, ears, brow
        add(loft([(t * .070, .985, .10), (t * .115, 1.065, .055), (t * .150, 1.085, -.035), (t * .150, 1.030, -.100), (t * .130, .975, -.080)], [(0, .036), (.5, .027), (1, .005)], nu=9, nv=18, capb=.004), ridge(1, 0) if False else (lambda c: (lambda m, r_: (m.h.__iadd__(r_ * .004), m.tint(.7, ss(.3, .0, r_) * .6), m)[2])(g(c), .5 + .5 * np.sin(c.v * 70))), .9)
        add(loft([(t * .095, .930, .075), (t * .165, .945, .035), (t * .215, .915, -.010)], [(0, .040), (.5, .036), (1, .006)], [(0, .020), (.5, .012), (1, .004)], nu=9, nv=7, up=(0, 1, 0)), d=.8); add(loft([(t * .025, .965, .245), (t * .070, .985, .220), (t * .112, .955, .165)], [(0, .018), (.5, .024), (1, .012)], nu=8, nv=7, capa=.01, capb=.01), d=.8)
        add(ball((t * .066, .938, .222), (.021, .019, .016), 9, 7), lambda c: (lambda m: (m.tint(.18, 1), m)[1])(g(c)), .8)
        for j in range(3): add(loft([(t * (.062 - .012 * j), .858, .245 + .045 * j), (t * (.060 - .012 * j), .825, .250 + .045 * j)], [(0, .012), (1, .002)], nu=6, nv=3), d=.6)
    add(loft([(0, .62, .04), (0, .78, .08), (0, .90, .10), (0, .97, .10)], [(0, .165), (.4, .150), (.8, .125), (1, .06)], [(0, .15), (.4, .145), (.8, .12), (1, .06)], nu=22, nv=16, capb=.02), ridge(13, .012)); add(loft([(0, .915, .06), (0, .930, .150), (0, .905, .255), (0, .880, .340), (0, .872, .372)], [(0, .100), (.25, .115), (.6, .078), (.9, .062), (1, .035)], [(0, .095), (.25, .090), (.6, .056), (.9, .046), (1, .026)], nu=16, nv=16, capa=.04, capb=.02))
    add(loft([(0, .840, .12), (0, .795, .22), (0, .785, .310), (0, .792, .335)], [(0, .080), (.5, .058), (.9, .046), (1, .026)], [(0, .040), (.5, .026), (1, .018)], nu=12, nv=10, capb=.015)); add(ball((0, .900, .372), (.030, .021, .018), 9, 7), d=.8); add(loft([(0, .845, .16), (0, .826, .25), (0, .822, .30)], [(0, .05), (1, .03)], [(0, .012), (1, .008)], nu=8, nv=5, up=(0, 1, 0)), lambda c: (lambda m: (m.tint(.25, 1), m)[1])(g(c)), .6)
    add(loft([(0, .10, -.30), (.16, .055, -.36), (.29, .045, -.22), (.30, .045, .00), (.27, .050, .10)], [(0, .055), (.6, .040), (.85, .036), (.93, .060), (1, .02)], nu=9, nv=22, capb=.02))
for sg in (-1, 1):
    x = sg * 5.80; z = -2.98; slab(s, (x - .36, .10, z - .36), (x + .36, .52, z + .36), cope, 'xXZ', dens=.8); slab(s, (x - .42, 0, z - .37), (x + .42, .12, z + .42), cope, 'xXZY', dens=.8); slab(s, (x - .41, .52, z - .37), (x + .41, .62, z + .41), cope, 'xXZYy', dens=.8); hound(x, .62, z - .02, -sg * .62, 1.0, 70 + sg)

# ---------- far: the keep across the gorge
F = s.far; win = []
def far_wall(c, col, seed, y1, ledge=6.4):
    """A castle wall seen from afar: courses of uneven stones, bands that throw a shadow, rain that has run down it for centuries, moss where it stays wet."""
    a = ashlar(c, col, .56, 1.02, seed, joint=.028, bulge=.022, streak=0, tex=.16, chip=0, vary=.34); b = ashlar(c, col, .78, 1.44, seed + 3, joint=.030, bulge=.026, streak=0, tex=.16, chip=0, vary=.30); big = ss(-.06, .06, fbm(c.P, .16, 3, seed + 21)); k = a.over(b, big)
    pl = ss(.16, .30, fbm(c.P, .34, 5, seed + 22)); k.over(plain(c, shade(rgb(col), 1.22 + .5 * fbm(c.P, 1.1, 4, seed + 23)), .9), pl * .62, .02)      # old plaster still holding on
    y = c.P[..., 1]; f = (y - y1) % ledge; k.tint(1.32, ss(.34, .28, f)); k.tint(.52, ss(ledge - 1.5, ledge - .05, f) * .75); k.h += ss(.36, .28, f) * .10
    q = np.stack([c.x * 2.6, y * .10, c.x * 0], -1).astype(np.float32); st = fbm(q, 1, 5, seed + 24); k.tint(np.array([.46, .50, .56], np.float32), ss(.08, .55, st) * .8); k.tint(np.array([1.25, 1.22, 1.15], np.float32), ss(.18, .6, -st) * .5); return moss(k, c, .5 * ss(.05, .5, fbm(c.P, .5, 4, seed + 25)) * ss(.0, .4, st + .1), seed + 26)
def tower(x, z, r, y0, y1, seed, roof=1.5, wn=6):
    def pt(c):
        k = far_wall(c, ('#4c505b', '#544f52', '#474f5c', '#50504f')[seed // 2 % 4], seed, y1); a = c.u * wn * 2; fy = c.y / 5.0; i, j = np.floor(a), np.floor(fy); on = (rnd(i * 7 + j * 31, seed) > .55) & (i % 2 < 1); dx, dy = (a - i - .5) * c.w / wn / 2, (fy - j - .5) * 5.0; w = ss(.05, -.05, np.maximum(np.abs(dx) - .38, np.maximum(dy - .8, -(dy + .8) - .0) + np.where(dy < -.55, (np.abs(dx) / .38) ** 2 * .3, 0))) * on * (j >= 1)
        fr = ss(.25, .1, np.maximum(np.abs(dx) - .38, np.abs(dy) - .8)) * on * (j >= 1); k.tint(np.array([.50, .52, .56], np.float32), ss(.42, .10, np.abs(dx) + .12 * fbm(c.P, 2, 3, seed + 8)) * ss(-.7, -.9, dy) * ss(-3.6, -1.0, dy) * on * (j >= 1) * .8); k.tint(1.35, fr * (1 - w)); k.tint(np.array([1.5, 1.15, .80], np.float32), np.exp(-np.maximum(np.maximum(np.abs(dx) - .38, np.abs(dy) - .8), 0) * 2.2) * on * (j >= 1) * (1 - w) * .6); q = plain(c, '#ffb866', .5); q.glow += 1.0 * (.5 + .5 * rnd(i + j * 9, seed + 4)); q.tint(.25, (np.abs(dx) < .045) | (np.abs(dy % .5 - .25) < .03)); k.over(q, w); return k
    F.add(loft([(x, y0, z), (x, y1 - 1.2, z), (x, y1 - .9, z), (x, y1, z)], [(0, r * 1.15), (.8, r), (.90, r * 1.15), (1, r * 1.16)], nu=28, nv=12), pt, 'x', wrap=True, dens=1.5)
    for i in range(12): a = i / 12 * TAU; p = v3(x + np.cos(a) * r * 1.1, y1, z + np.sin(a) * r * 1.1); F.add(box(Place(p + v3(0, .45, 0), axes(x=(np.cos(a), 0, np.sin(a)), y=(0, 1, 0))), (.5, .9, r * .32), nu=12), lambda c: ashlar(c, '#4c505b', .8, 1.4, seed, tex=.3), 'x', wrap=True, dens=.5)
    if roof: F.add(loft([(x, y1 + .3, z), (x, y1 + r * roof * 1.2, z), (x, y1 + r * roof * 2.6, z)], [(0, r * 1.02), (.5, r * .52), (1, .05)], nu=24, nv=10), lambda c: tiles(c, '#2c3a4d', .55, .6, seed + 1, .5, 0, .35), 'x', wrap=True, dens=.7); F.add(loft([(x, y1 + r * roof * 2.55, z), (x, y1 + r * roof * 2.55 + 2.2, z)], .06, nu=6, nv=2), lambda c: iron(c), 'x', wrap=True, dens=.3)
def curtain(x0, z0, x1, z1, y0, y1, seed): d = v3(x1 - x0, 0, z1 - z0); F.add(face((x0, y1, z0), d, (0, y0 - y1, 0), 10, 6), lambda c: far_wall(c, '#454954', seed, y1, 7.5), 'x', out=np.cross(d, (0, -1, 0)) if np.cross(d, (0, -1, 0))[2] > 0 else np.cross(d, (0, 1, 0)), dens=.8); n = int(np.linalg.norm(d) / 2.2); [F.add(box(Place(v3(x0, y1 + .55, z0) + d * ((i + .5) / n), axes(x=unit(d), y=(0, 1, 0))), (1.15, 1.1, .7), nu=12), lambda c: ashlar(c, '#454954', .8, 1.4, seed, tex=.3), 'x', wrap=True, dens=.4) for i in range(n)]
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
if __name__ == '__main__': s.build(farsize=3072)
