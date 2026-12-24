"""Struck metal for the screens: icons, frames, bars, buttons, the name of the game. Flat shapes are given height, then lit like gold and iron."""
import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
from lib.paint import *; from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as gf, zoom
PI, TAU = np.pi, 2 * np.pi
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); OUT = f'{ROOT}/assets/ui/'; os.makedirs(OUT, exist_ok=True); SS = 4
def field(h, w, s=1, o=0): y, x = np.mgrid[0:h, 0:w].astype(np.float32); return np.stack([x * s, y * s, np.full_like(x, o)], -1)
ENVG = np.array([[-1, .05, .032, .012], [-.55, .20, .115, .035], [-.2, .42, .26, .08], [.05, .78, .53, .20], [.28, .55, .36, .12], [.5, 1.0, .80, .42], [.68, 1.6, 1.42, .95], [.8, .95, .72, .34], [1, .70, .48, .19]]); ENVI = np.array([[-1, .010, .010, .012], [-.5, .040, .040, .045], [-.1, .10, .10, .11], [.15, .19, .19, .21], [.35, .12, .12, .135], [.6, .34, .34, .37], [.75, .60, .60, .65], [.85, .28, .28, .31], [1, .20, .20, .22]])
def lit(h, mat='gold', scale=1.0, wear=1.0, seed=3, base=None): # h in pixels -> colour (linear)
    gy, gx = np.gradient(h); n = fbm(field(*h.shape, .09 * scale), 1, 4, seed); sc = np.zeros_like(h)
    for a, s in ((.5, 5), (-.9, 8), (1.9, 11)): F = field(*h.shape); u = F[..., 0] * np.cos(a) + F[..., 1] * np.sin(a); v = -F[..., 0] * np.sin(a) + F[..., 1] * np.cos(a); q = fbm(np.stack([u * .008 * scale, v * .9 * scale, u * 0 + s], -1), 1, 2, seed + s); sc += ss(.50, .62, q) * .5
    gx = gx + np.gradient(n, axis=1) * 5 * wear; gy = gy + np.gradient(n, axis=0) * 5 * wear; k = 1 / np.sqrt(gx ** 2 + gy ** 2 + 1); nx, ny, nz = -gx * k, -gy * k, k; t = np.clip(-ny * .80 - nx * .42 + nz * .10 + n * .10 * wear, -1, 1); E = ENVG if mat == 'gold' else ENVI; c = np.stack([np.interp(t, E[:, 0], E[:, i]) for i in (1, 2, 3)], -1)
    if base is not None: c = c * np.asarray(base)
    c *= (1 - sc * .32 * wear)[..., None] * (1 + .25 * n * wear)[..., None]; dirt = ss(.35, -.3, fbm(field(*h.shape, .03 * scale), 1, 5, seed + 2)) * .35 * wear; return c * (1 - dirt)[..., None]
srgb = lambda c: np.clip(np.clip(c, 0, 1) ** (1 / 2.2), 0, 1); shrink = lambda a, k=SS: a.reshape(a.shape[0] // k, k, a.shape[1] // k, k, -1).mean((1, 3))
def height(m, bev, dep, dome=0): d = edt(m > .5); t = np.clip(d / bev, 0, 1); h = np.sqrt(1 - (1 - t) ** 2) * dep; return h + (dome * np.sqrt(np.clip(d / max(1, d.max()), 0, 1)) if dome else 0)
def put(rgba, name, q=90): Image.fromarray((np.clip(rgba, 0, 1) * 255 + .5).astype(np.uint8)).save(OUT + name, quality=q, method=6, exact=False); print(name, rgba.shape, os.path.getsize(OUT + name) // 1024, 'KB')
def comp(col, a, sh=None): # colour with its own soft shadow under it
    c = srgb(col); A = np.squeeze(a)
    if sh is not None: o = A + sh * (1 - A); c = c * (A / np.maximum(o, 1e-4))[..., None]; A = o
    return np.concatenate([c, A[..., None]], -1)

# ------------------------------------------------ icons, drawn on a 100 x 100 field
class Dr:
    def __init__(s, n): s.n = n; s.im = Image.new('L', (n, n), 0); s.d = ImageDraw.Draw(s.im); s.k = n / 100; s.ln = Image.new('L', (n, n), 0); s.l = ImageDraw.Draw(s.ln)
    def P(s, p): return [(x * s.k, y * s.k) for x, y in p]
    def poly(s, *p, f=255): s.d.polygon(s.P(p), fill=f)
    def cir(s, x, y, r, f=255): s.d.ellipse([(x - r) * s.k, (y - r) * s.k, (x + r) * s.k, (y + r) * s.k], fill=f)
    def el(s, x, y, a, b, rot=0, f=255): t = np.linspace(0, TAU, 60); c, q = np.cos(rot), np.sin(rot); s.d.polygon(s.P([(x + np.cos(i) * a * c - np.sin(i) * b * q, y + np.cos(i) * a * q + np.sin(i) * b * c) for i in t]), fill=f)
    def st(s, pts, w, f=255, w1=None): # a stroke, may thin out
        p = np.array(pts, float); t = np.linspace(0, 1, 40); q = np.stack([np.interp(t, np.linspace(0, 1, len(p)), p[:, i]) for i in (0, 1)], 1) if len(p) < 3 else bz(p, 40); ws = np.linspace(w, w if w1 is None else w1, len(q))
        for (x, y), r in zip(q, ws): s.cir(x, y, r / 2, f)
        for a, b, r in zip(q[:-1], q[1:], ws): s.d.line(s.P([a, b]), fill=f, width=max(1, int(r * s.k)))
    def cut(s, pts, w): p = np.array(pts, float); q = bz(p, 40) if len(p) > 2 else p; s.l.line(s.P(q), fill=255, width=max(1, int(w * s.k)), joint='curve')
    def ring(s, x, y, r, w): s.cir(x, y, r + w / 2); s.cir(x, y, r - w / 2, 0)
def bz(p, n):
    t = np.linspace(0, 1, n); P = np.concatenate([[2 * p[0] - p[1]], p, [2 * p[-1] - p[-2]]]); s = t * (len(p) - 1); i = np.minimum(s.astype(int), len(p) - 2); f = (s - i)[:, None]; a, b, c, d = P[i], P[i + 1], P[i + 2], P[i + 3]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3)
I = {}
def ic(f): I[f.__name__] = f; return f
@ic
def fast(d): # a fist driving forward, speed behind it
    d.poly((28, 36), (46, 34), (50, 24), (62, 20), (84, 22), (94, 30), (96, 44), (94, 60), (86, 72), (62, 76), (48, 72), (44, 64), (28, 62)); d.st([(4, 32), (22, 34)], 4, w1=7); d.st([(0, 49), (20, 49)], 5, w1=9); d.st([(6, 66), (22, 64)], 4, w1=7)
    for y in (34, 47, 60): d.cut([(68, y), (94, y - 2)], 2.8)
    d.cut([(68, 21), (66, 48), (68, 75)], 2.8); d.cut([(50, 38), (58, 40), (66, 52)], 2.8); d.cut([(36, 36), (36, 62)], 2.4)
@ic
def heavy(d): # a great blade falling
    d.poly((18, 82), (26, 88), (86, 26), (90, 8), (72, 14)); d.cut([(24, 82), (84, 16)], 2.6); d.poly((10, 70), (32, 92), (26, 96), (6, 76)); d.st([(16, 86), (8, 94)], 9); d.st([(52, 14), (30, 28), (18, 48)], 4.5, w1=1); d.st([(92, 50), (76, 72), (56, 84)], 4.5, w1=1)
@ic
def low(d): # a boot sweeping over the ground
    d.poly((6, 22), (24, 12), (46, 34), (62, 50), (52, 68), (34, 60), (20, 44)); d.poly((56, 46), (70, 44), (84, 52), (96, 50), (98, 64), (90, 74), (58, 76), (46, 66)); d.cut([(60, 48), (52, 68)], 2.6); d.cut([(56, 71), (92, 69)], 2.4); d.cut([(66, 46), (72, 56)], 2); d.cut([(20, 26), (36, 44)], 2)
    d.st([(4, 90), (50, 94), (96, 86)], 6, w1=1.5); d.st([(10, 76), (24, 82), (42, 84)], 4, w1=1.5)
@ic
def grab(d): # an open hand closing
    d.el(50, 64, 21, 22); [d.st(p, w, w1=w * .8) for p, w in (([(34, 56), (24, 38), (30, 20)], 11), ([(43, 48), (39, 26), (45, 9)], 11), ([(55, 48), (58, 26), (63, 11)], 11), ([(66, 55), (76, 38), (79, 24)], 10), ([(36, 74), (18, 66), (10, 52)], 12))]; d.cut([(36, 62), (50, 56), (66, 62)], 2.4); d.cut([(38, 72), (52, 66), (64, 74)], 2.2); d.st([(40, 92), (62, 92)], 9)
@ic
def finisher(d):
    d.poly((50, 2), (60, 34), (95, 26), (68, 50), (90, 80), (57, 68), (50, 98), (43, 68), (10, 80), (32, 50), (5, 26), (40, 34)); d.cir(50, 50, 9, 0); d.cir(50, 50, 5)
@ic
def left(d): d.poly((22, 50), (64, 12), (72, 20), (50, 50), (72, 80), (64, 88)); d.cut([(30, 50), (58, 24)], 2)
@ic
def right(d): d.poly((78, 50), (36, 12), (28, 20), (50, 50), (28, 80), (36, 88)); d.cut([(70, 50), (42, 24)], 2)
@ic
def down(d): d.poly((50, 80), (10, 38), (18, 30), (50, 52), (82, 30), (90, 38)); d.st([(24, 90), (76, 90)], 5)
@ic
def stepin(d): d.poly((50, 14), (84, 50), (74, 58), (50, 38), (26, 58), (16, 50)); d.st([(24, 80), (50, 66), (76, 80)], 6, w1=3)
@ic
def stepout(d): d.poly((50, 86), (84, 50), (74, 42), (50, 62), (26, 42), (16, 50)); d.st([(24, 20), (50, 34), (76, 20)], 6, w1=3)
@ic
def kalpe(d): # smoke and a log
    d.poly((34, 30), (62, 20), (74, 78), (46, 90)); d.el(48, 25, 15, 7, -.34, 0); d.el(48, 25, 14, 6, -.34); d.cut([(42, 40), (48, 78)], 2); d.cut([(56, 36), (62, 74)], 2); d.st([(20, 84), (10, 66), (24, 54), (14, 38), (24, 24)], 6, w1=2); d.st([(84, 88), (94, 70), (82, 56), (92, 40), (84, 26)], 6, w1=2)
@ic
def shade(d): # a crow coming in, wings high
    d.el(52, 56, 24, 12, .35); d.cir(28, 46, 11); d.poly((22, 38), (2, 50), (22, 53)); d.poly((66, 58), (96, 74), (92, 84), (80, 80), (76, 88), (56, 68)); d.poly((40, 50), (34, 26), (30, 4), (42, 14), (46, 2), (54, 14), (60, 6), (64, 20), (74, 16), (74, 34), (66, 56)); d.poly((58, 54), (74, 34), (96, 24), (92, 38), (98, 44), (86, 52), (88, 60), (70, 62)); d.cir(26, 45, 2.6, 0)
    [d.cut(p, 2) for p in ([(48, 48), (42, 16)], [(54, 48), (54, 16)], [(60, 50), (66, 24)], [(68, 56), (90, 40)])]; d.st([(48, 66), (46, 80), (40, 86)], 4, w1=2); d.st([(56, 68), (56, 82), (50, 90)], 4, w1=2)
@ic
def mae(d): # an open umbrella
    d.poly(*[(50 + 46 * np.cos(a), 52 - 42 * np.sin(a)) for a in np.linspace(0, PI, 40)]); [d.cir(4 + 11.5 + 23 * i, 54, 11.5, 0) for i in range(4)]; [d.cut([(50, 10), (x1, 30), (x2, 50)], 2.2) for x1, x2 in ((30, 27), (50, 50), (70, 73))]; d.st([(50, 6), (50, 84), (58, 92), (66, 84)], 5)
@ic
def bourbon(d): # an earth wall
    d.poly((8, 92), (12, 50), (24, 34), (34, 46), (36, 92)); d.poly((33, 92), (36, 30), (50, 8), (64, 30), (67, 92)); d.poly((64, 92), (68, 46), (78, 34), (90, 52), (94, 92)); [d.cut(p, 2.4) for p in ([(50, 14), (46, 40), (54, 60), (48, 90)], [(22, 44), (24, 66), (20, 90)], [(80, 44), (76, 64), (82, 90)])]
@ic
def emman(d): # jaws of iron
    t = np.linspace(PI, TAU, 40); d.st([(50 + 42 * np.cos(a), 66 + 44 * np.sin(a)) for a in np.linspace(PI, TAU, 9)], 7); d.st([(50 + 42 * np.cos(a), 66 + 14 * np.sin(a)) for a in np.linspace(0, PI, 7)], 7); [d.poly(*[(50 + r * np.cos(a + o), 66 + r * 1.05 * np.sin(a + o)) for r, o in ((41, -.10), (24, 0), (41, .10))]) for a in np.linspace(PI + .3, TAU - .3, 7)]; [d.poly((x - 5, 78), (x, 58), (x + 5, 78)) for x in (26, 38, 50, 62, 74)]
@ic
def ken(d): # a net
    for i in range(5): d.st([(10 + 20 * i, 12), (14 + 18 * i, 50), (22 + 14 * i, 82)], 4); d.st([(8 + 2.6 * i, 14 + 17 * i), (50, 20 + 18 * i), (92 - 2.6 * i, 14 + 17 * i)], 4)
    [d.cir(x, y, 6) for x, y in ((22, 86), (50, 94), (78, 86), (9, 12), (91, 12))]
@ic
def harry(d): d.st([(58, 6), (58, 60), (46, 84), (24, 78), (20, 58)], 9, w1=5); d.poly((20, 42), (36, 66), (14, 62)); d.ring(58, 12, 8, 5); d.st([(66, 34), (84, 30), (94, 38)], 4, w1=2); d.st([(66, 44), (82, 44), (90, 54)], 4, w1=2)
@ic
def william(d): # Greg
    d.el(48, 46, 27, 25); d.poly((24, 34), (12, 24), (6, 52), (18, 66), (28, 50)); d.poly((70, 32), (84, 22), (92, 50), (80, 64), (68, 48)); d.el(50, 66, 18, 15); d.el(50, 58, 7, 5, 0, 0); d.el(50, 58, 5.5, 3.6); d.cir(38, 42, 4.4, 0); d.cir(60, 42, 4.4, 0); d.cut([(50, 62), (50, 70), (42, 75)], 2.4); d.cut([(50, 70), (58, 75)], 2.4); d.poly((30, 84), (72, 84), (52, 98))
@ic
def calli(d): d.poly((56, 6), (74, 34), (80, 54), (74, 74), (56, 84), (38, 74), (32, 54), (38, 34)); d.st([(44, 58), (48, 70), (58, 73)], 3.5, 0); [d.cir(*q) for q in ((16, 70, 6), (22, 88, 4.5), (90, 84, 5.5), (10, 50, 3))]; d.st([(24, 94), (56, 92), (88, 94)], 4, w1=1)
@ic
def sniper(d): d.poly((2, 52), (70, 46), (98, 50), (70, 55)); d.cut([(10, 51), (92, 50)], 1.8); d.st([(18, 38), (18, 64)], 6); d.ring(66, 50, 25, 4); [d.st(p, 4) for p in ([(66, 14), (66, 28)], [(66, 72), (66, 86)])]
@ic
def henry(d): d.st([(50, 96), (50, 30)], 6); d.poly((50, 2), (58, 22), (53, 40), (47, 40), (42, 22)); [d.st([(50, 50), (50 + s * 18, 46), (50 + s * 22, 26), (50 + s * 20, 12)], 6, w1=2) for s in (-1, 1)]; [d.poly((50 + s * 14, 22), (50 + s * 20, 6), (50 + s * 28, 20), (50 + s * 22, 30)) for s in (-1, 1)]; [d.st([(50 + s * 10, 74), (50 + s * 26, 64), (50 + s * 42, 78)], 5, w1=2) for s in (-1, 1)]
@ic
def pad(d): d.poly((22, 30), (78, 30), (92, 44), (96, 76), (84, 82), (68, 66), (32, 66), (16, 82), (4, 76), (8, 44)); d.st([(26, 48), (42, 48)], 5, 0); d.st([(34, 40), (34, 56)], 5, 0); d.cir(66, 44, 4.5, 0); d.cir(76, 52, 4.5, 0)
@ic
def keys(d): d.poly((8, 26), (92, 26), (96, 76), (4, 76)); [[d.poly((x, y), (x + 11, y), (x + 11, y + 11), (x, y + 11), f=0) for x in range(13, 84, 16)] for y in (32, 47)]; d.poly((28, 62), (72, 62), (72, 71), (28, 71), f=0)
@ic
def gear(d): [d.poly(*[(50 + r * np.cos(a + o), 50 + r * np.sin(a + o)) for r, o in ((30, -.24), (45, -.15), (45, .15), (30, .24))]) for a in np.linspace(0, TAU, 9)[:-1]]; d.cir(50, 50, 33); d.cir(50, 50, 14, 0)
@ic
def lock(d): d.st([(32, 48), (32, 22), (50, 10), (68, 22), (68, 48)], 9); d.poly((20, 44), (80, 44), (76, 92), (24, 92)); d.cir(50, 62, 7, 0); d.poly((47, 64), (53, 64), (55, 80), (45, 80), f=0)
@ic
def crown(d): d.poly((8, 78), (4, 28), (28, 50), (50, 10), (72, 50), (96, 28), (92, 78)); d.st([(12, 90), (88, 90)], 8); [d.cir(*q) for q in ((4, 24, 6), (50, 8, 7), (96, 24, 6))]; d.cut([(14, 68), (86, 68)], 2.6)
@ic
def swords(d):
    for s in (1, -1): X = lambda x: 50 + (x - 50) * s; d.poly((X(8), 6), (X(20), 8), (X(74), 70), (X(66), 78), (X(8), 18)); d.st([(X(58), 80), (X(82), 62)], 6); d.st([(X(74), 74), (X(90), 90)], 8); d.cut([(X(14), 12), (X(68), 72)], 2)
@ic
def globe(d): d.ring(50, 50, 40, 7); d.st([(12, 50), (88, 50)], 5); d.st([(50, 12), (28, 50), (50, 88)], 5); d.st([(50, 12), (72, 50), (50, 88)], 5)
@ic
def scroll(d): d.poly((20, 18), (80, 18), (80, 82), (20, 82)); d.st([(14, 18), (86, 18)], 12); d.st([(14, 82), (86, 82)], 12); [d.st([(32, y), (68, y)], 4, 0) for y in (36, 48, 60)]
@ic
def pause(d): d.poly((26, 14), (42, 14), (42, 86), (26, 86)); d.poly((58, 14), (74, 14), (74, 86), (58, 86))
@ic
def dummy(d): d.cir(50, 20, 14); d.poly((34, 38), (66, 38), (62, 72), (38, 72)); d.st([(10, 46), (90, 46)], 9); d.st([(50, 70), (50, 94)], 9); d.st([(30, 95), (70, 95)], 6); d.ring(50, 54, 9, 3); d.cir(50, 54, 9, 0); d.cir(50, 54, 5)
def icons():
    names = list(I); n = 128; col = 8; rows = -(-len(names) // col); sheet = np.zeros((rows * n, col * n, 4))
    for i, k in enumerate(names):
        d = Dr(n * SS); I[k](d); pad_ = 7 * SS; m = np.asarray(d.im.resize((n * SS - 2 * pad_,) * 2, Image.LANCZOS), np.float32) / 255; l = np.asarray(d.ln.resize((n * SS - 2 * pad_,) * 2, Image.LANCZOS), np.float32) / 255; m = np.pad(m, pad_); l = np.pad(l, pad_); m = (gf(m, 1.6) > .5).astype(np.float32); h = height(m, 16, 15, 17) - gf(l, 1.0) * 9 * m; c = lit(gf(h, 1.0), 'gold', .5, .7, 3 + i); a = gf(m, .8); ao = np.clip(1 - gf(l, 1.4) * .55, 0, 1); sh = gf(np.roll(m, (7, 3), (0, 1)), 7) * .75; r = shrink(comp(c * ao[..., None], a, sh)); y, x = divmod(i, col); sheet[y * n:(y + 1) * n, x * n:(x + 1) * n] = r
    put(sheet, 'icons.webp', 88); json.dump(dict(names=names, col=col, rows=rows), open(f'{ROOT}/src/gen/icons.json', 'w'))

# ------------------------------------------------ frames
def rrect(h, w, r, inset=0, cutc=0): # distance inside a plate with cut corners
    y, x = np.mgrid[0:h, 0:w] + .5; dx = np.minimum(x, w - x) - inset; dy = np.minimum(y, h - y) - inset; d = np.minimum(dx, dy); return np.minimum(d, (dx + dy - r) / 1.414)
def plate(w, h, name, cut_=26, rim=10, mat='iron', inner='lacquer', riv=True, q=88, alpha=1.0, glowline=True):
    W, H = w * SS, h * SS; d = rrect(H, W, cut_ * SS, 2 * SS); a = ss(-.5, 1.5, d); r = rim * SS; t = np.clip(d / (r * .5), 0, 1); hgt = np.where(d < r, np.sin(np.clip(d / r, 0, 1) * PI) ** .6 * r * .42, 0); c = lit(gf(hgt, 1.2), 'iron' if mat == 'iron' else 'gold', .35, 1.0, 5)
    gl = np.exp(-((d - r * 1.38) / (r * .15)) ** 2); hg = gl * r * .16; g = lit(gf(hg, .8), 'gold', .5, .6, 6); F = field(H, W, 1 / SS); y = F[..., 1] / h
    if inner == 'lacquer': n = fbm(F, .05, 5, 4); br = fbm(F * np.array([.012, .9, 1]), 1, 3, 7); inn = np.array([.0125, .0110, .0100]) * (1.5 - .9 * y + .5 * n + .35 * br)[..., None] + np.array([.05, .032, .012]) * (np.exp(-((y - .02) / .10) ** 2) * .35)[..., None]; dust = (fbm(F, .9, 2, 9) > .62) * ss(.0, .5, fbm(F, .02, 3, 11)); inn += np.array([.5, .33, .10]) * (dust * .16)[..., None]
    else: n = fbm(F, .03, 5, 4); fi = fbm(F * np.array([.5, .06, 1]), 1, 3, 5) + fbm(F * np.array([.07, .6, 1]), 1, 3, 6); inn = rgb('#d9c49a') * (.92 + .14 * n + .07 * fi)[..., None]; ed = ss(r * 5, r * 1.2, d + n * 20); inn = inn * (1 - ed * .55)[..., None] + rgb('#5a3a1c') * (ed * .16)[..., None]; st_ = ss(.35, .5, fbm(F, .012, 4, 12)); inn *= (1 - .12 * st_)[..., None]
    m = ss(r - 1, r + 1, d); c = c * (1 - m)[..., None] + inn * m[..., None] * (1 - .6 * np.exp(-((d - r) / (r * .5)) ** 2) * (d > r))[..., None]
    if glowline: c = c * (1 - gl)[..., None] + g * gl[..., None]
    if riv:
        for x in (cut_ * .86, w - cut_ * .86):
            for yy in (cut_ * .86, h - cut_ * .86): q_ = np.hypot(F[..., 0] - x, F[..., 1] - yy) * SS; R = rim * .52 * SS; hh = np.sqrt(np.clip(1 - (q_ / R) ** 2, 0, 1)) * R * .9; k = ss(R, R - 2, q_); c = c * (1 - .7 * np.exp(-(q_ / (R * 1.5)) ** 4))[..., None]; c = c * (1 - k)[..., None] + lit(hh, 'gold', .5, .5, 8) * k[..., None]
    A = a * np.where(m > .5, alpha, 1); put(shrink(comp(c, A)), name, q)
def tilepaper():
    F = field(512, 512, TAU / 512); P = np.stack([np.cos(F[..., 0]), np.sin(F[..., 0]), np.cos(F[..., 1]), np.sin(F[..., 1])], -1); q = lambda s, o: fbm(P[..., :3] * s + P[..., 3:4] * s * .8 + o, 1, 5, o); n = q(1.2, 3); f = q(16, 7); c = rgb('#d6c096') * (.93 + .13 * n + .12 * f)[..., None]; c = np.where((q(40, 9) > .46)[..., None], c * .82, c); put(srgb(c), 'paper.webp', 72)
def tilelacquer():
    F = field(512, 512, TAU / 512); P = np.stack([np.cos(F[..., 0]), np.sin(F[..., 0]), np.cos(F[..., 1]), np.sin(F[..., 1])], -1); q = lambda s, o: fbm(P[..., :3] * s + P[..., 3:4] * s * .8 + o, 1, 5, o); n = q(1.4, 3); f = q(20, 7); c = np.array([.0115, .0100, .0088]) * (1.1 + .9 * n + .5 * f)[..., None]; c += np.array([.42, .27, .08]) * ((q(60, 9) > .52) * ss(.1, .5, q(2, 13)) * .22)[..., None]; put(srgb(c), 'lacquer.webp', 78)
def roundbtn(name, r_out=1.0, face='iron'):
    n = 256; N = n * SS; y, x = np.mgrid[0:N, 0:N] + .5; u, v = (x / N - .5) * 2, (y / N - .5) * 2; r = np.hypot(u, v); a = ss(.965, .955, r); F = field(N, N, 1 / SS); rim = np.where((r > .80) & (r < .96), np.sin(np.clip((r - .80) / .16, 0, 1) * PI) ** .6 * 26, 0); th = np.arctan2(v, u); kn = (np.abs(((th / TAU * 48) % 1) - .5) < .30) * ((r > .84) & (r < .92)) * 5.0; c = lit(gf(rim + kn, 1.2), 'iron', .35, .9, 4); gl = np.exp(-((r - .775) / .016) ** 2); g = lit(gf(gl * 8, 1), 'gold', .5, .5, 6); inn = lit(gf(np.sqrt(np.clip(1 - (r / .79) ** 2, 0, 1)) * -30 + fbm(F, .06, 5, 3) * 5, 1.5), 'iron', .3, 1.0, 7) * .55 + .004; m = ss(.795, .785, r); c = c * (1 - m)[..., None] + inn * m[..., None] * (.55 + .45 * ss(.8, .6, r))[..., None]; c = c * (1 - gl)[..., None] + g * gl[..., None]; put(shrink(comp(c, a, gf(np.roll(a, 18, 0), 12) * .6 * ss(1.0, .97, r))), name, 86)
def bar(): # the frame of a life bar, drawn for the left side: 640 x 56, the point toward the middle
    w, h = 720, 60; W, H = w * SS, h * SS; y, x = np.mgrid[0:H, 0:W] + .5; x /= SS; y /= SS; top, bot = 9.0, 47.0; sl = .55
    d = np.minimum(np.minimum(y - top, bot - y), np.minimum((x - 6), ((w - 10) - x - (y - top) * sl) / 1.14)) ; a = ss(-.2, .3, d); r = 6.0; hg = np.where(d < r, np.sin(np.clip(d / r, 0, 1) * PI) ** .6 * 10, 0); c = lit(gf(hg, 1.2), 'gold', .4, 1.0, 5); hole = ss(r - .3, r + .3, d); A = a * (1 - hole)
    # small ornaments: a leaf of iron at each quarter, a gem at the point
    for f in (.25, .5, .75): xx = 6 + (w - 16) * f; q = np.maximum(np.abs(x - xx - (bot - y) * -sl * .0) * 1.0, np.abs(y - bot) * 1.4); k = ss(6.5, 5.8, np.abs(x - xx) + np.abs(y - bot + 1) * 1.0); hh = np.clip(6.5 - (np.abs(x - xx) + np.abs(y - bot + 1)), 0, 9) * 3; c = c * (1 - k)[..., None] + lit(gf(hh, 1), 'gold', .5, .6, 9) * k[..., None]; A = np.maximum(A, k)
    put(shrink(comp(c, A, gf(np.roll(a, 3 * SS, 0), 5) * .55 * (1 - hole))), 'bar.webp', 90)
    n1 = fbm(np.stack([x * .02, y * .30, x * 0], -1), 1, 5, 3); n2 = fbm(np.stack([x * .10, y * .10, x * 0 + 4], -1), 1, 5, 8); v = np.clip((y - top) / (bot - top), 0, 1); k = (.62 + .55 * np.exp(-((v - .28) / .16) ** 2) - .30 * v + .16 * n1 + .16 * n2); base = np.stack([k * .92, k * .60, k * .20], -1); put(shrink(np.concatenate([srgb(base), np.ones((H, W, 1))], -1))[9:48, :, :3], 'fill.webp', 82)
def dial(): # the clock's plate and the ring of a portrait
    n = 192; N = n * SS; y, x = np.mgrid[0:N, 0:N] + .5; u, v = (x / N - .5) * 2, (y / N - .5) * 2; r = np.hypot(u, v); dm = np.abs(u) + np.abs(v); F = field(N, N, 1 / SS)
    a = ss(.98, .965, dm); rim = np.where(dm > .80, np.sin(np.clip((dm - .80) / .17, 0, 1) * PI) ** .6 * 22, 0); c = lit(gf(rim, 1.2), 'gold', .4, 1, 5); m = ss(.805, .795, dm); inn = np.array([.012, .0105, .0095]) * (1.4 + .8 * fbm(F, .05, 5, 4))[..., None] + np.array([.10, .06, .02]) * (np.exp(-((dm - .72) / .02) ** 2))[..., None]; c = c * (1 - m)[..., None] + inn * m[..., None]; put(shrink(comp(c, a)), 'clock.webp', 88)
    a = ss(.98, .965, r) * ss(.80, .815, r); rim = np.sin(np.clip((r - .80) / .17, 0, 1) * PI) ** .6 * 22; c = lit(gf(np.where(r > .8, rim, 0), 1.2), 'gold', .4, 1, 7); put(shrink(comp(c, a)), 'ring.webp', 88)
    N = 64 * SS; y, x = np.mgrid[0:N, 0:N] + .5; u, v = (x / N - .5) * 2, (y / N - .5) * 2; dm = np.abs(u) + np.abs(v); f = [];
    for on in (0, 1): a = ss(.97, .93, dm); rim = np.where(dm > .70, np.sin(np.clip((dm - .70) / .25, 0, 1) * PI) ** .6 * 9, 0); c = lit(gf(rim, 1), 'gold', .5, .8, 5); m = ss(.71, .69, dm); gem = (np.array([.95, .30, .05]) * (.25 + 1.3 * np.clip(.5 - v * .9 - u * .5, 0, 1))[..., None] + np.array([1, .8, .5]) * np.exp(-((u + .2) ** 2 + (v + .25) ** 2) * 60)[..., None]) if on else np.array([.014, .012, .011]) * (1.5 - v)[..., None]; f.append(shrink(comp(c * (1 - m)[..., None] + gem * m[..., None], a)))
    put(np.concatenate(f, 1), 'pip.webp', 90)
def logo():
    from fontTools.ttLib import TTFont; f = TTFont(f'{OUT}parcombat.woff2'); f.flavor = None; f.save('/tmp/pc.ttf'); w, h = 1280, 330; W, H = w * 3, h * 3; im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im); txt = 'PARCOMBAT'; F_ = ImageFont.truetype('/tmp/pc.ttf', 172 * 3); tr = 9 * 3; ws = [F_.getlength(c) for c in txt]; kern = {('P', 'A'): -18, ('A', 'T'): -20, ('O', 'M'): 2, ('A', 'R'): 0}; tot = sum(ws) + tr * (len(txt) - 1) + sum(kern.get(p, 0) * 3 for p in zip(txt, txt[1:])); x = (W - tot) / 2
    for i, c in enumerate(txt): d.text((x, 92 * 3), c, 255, font=F_); x += ws[i] + tr + kern.get((c, txt[i + 1] if i + 1 < len(txt) else ''), 0) * 3
    m = np.asarray(im, np.float32) / 255
    # one long blade runs behind the whole name; the letters are cut where it passes
    y, x = np.mgrid[0:H, 0:W] / 3.0; bl = lambda x0, x1, y0, y1, t0: (lambda s: ss(0, .8, t0 * np.sqrt(np.clip(s, 0, 1)) * np.sqrt(np.clip(1 - s, 0, 1)) * 1.9 - np.abs(y - (y0 + (y1 - y0) * s - 22 * np.sin(s * PI)))) * (s > 0) * (s < 1))((x - x0) / (x1 - x0)); sw = bl(28, 1252, 288, 262, 8.5); gap = bl(24, 1256, 288, 262, 13)
    m = m * (1 - gap); hl = height(m, 20, 24, 26); c = lit(gf(hl, 1.4), 'gold', .30, .9, 5); hs = height(sw, 26, 22, 4); cs = lit(gf(hs, 1.2), 'iron', .3, .7, 9) * 1.7; k = ss(.4, .6, sw); c = c * (1 - k)[..., None] + cs * k[..., None]; a = np.maximum(gf(m, .9), gf(sw, .9)); sh = gf(np.roll(np.maximum(m, sw), (14, 4), (0, 1)), 13) * .9; r = comp(c, a, sh); r = shrink(r, 3); put(r, 'logo.webp', 90)
def J():
    icons(); plate(192, 192, 'frame.webp', 26, 9); plate(192, 192, 'framep.webp', 22, 8, inner='paper'); plate(240, 96, 'btn.webp', 20, 7, riv=False); plate(240, 96, 'btng.webp', 20, 9, mat='gold', riv=False); plate(160, 160, 'tile.webp', 18, 6, riv=False); tilepaper(); tilelacquer(); roundbtn('round.webp'); bar(); dial(); logo()
if len(sys.argv) > 1: [globals()[a]() for a in sys.argv[1:]]
else: J()
