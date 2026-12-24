"""Two typefaces drawn by pen strokes: 'Parcombat' (cut capitals for titles and buttons) and 'Parcombat Text' (small print).
Each letter is a list of strokes; a broad nib walks along them, ends flare like a chisel mark."""
import os, sys, math
import numpy as np
import pathops
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); UPM = 1000

def bez(p, n=18):
    p = np.asarray(p, float); t = np.linspace(0, 1, n)[:, None]
    if len(p) == 2: return p[0] * (1 - t) + p[1] * t
    if len(p) == 3: return (1 - t) ** 2 * p[0] + 2 * t * (1 - t) * p[1] + t * t * p[2]
    return (1 - t) ** 3 * p[0] + 3 * t * (1 - t) ** 2 * p[1] + 3 * t * t * (1 - t) * p[2] + t ** 3 * p[3]
def arc(cx, cy, rx, ry, a0, a1, n=30, sq=1.0):
    a = np.radians(np.linspace(a0, a1, n)); c, s = np.cos(a), np.sin(a); return np.stack([cx + rx * np.sign(c) * np.abs(c) ** sq, cy + ry * np.sign(s) * np.abs(s) ** sq], 1)
def join(*ps):
    o = [np.asarray(ps[0], float)]
    for p in ps[1:]: p = np.asarray(p, float); o.append(p[1:] if np.hypot(*(p[0] - o[-1][-1])) < 1 else p)
    return np.concatenate(o)

class Pen:
    def __init__(s, thick, thin, flare, flen, nib=0, cut=0): s.k, s.t, s.f, s.fl, s.nib, s.cut = thick, thin, flare, flen, nib, cut
    def outline(s, pts, e0=1, e1=1, w=1.0, thin=None):
        P = np.asarray(pts, float); d = np.gradient(P, axis=0); L = np.hypot(d[:, 0], d[:, 1]) + 1e-9; d /= L[:, None]; seg = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; T = seg[-1]
        # resample evenly so the flares are smooth
        n = max(8, int(T / 9)); u = np.linspace(0, T, n); P = np.stack([np.interp(u, seg, P[:, 0]), np.interp(u, seg, P[:, 1])], 1); d = np.gradient(P, axis=0); d /= np.hypot(d[:, 0], d[:, 1])[:, None] + 1e-9
        a = np.arctan2(d[:, 1], d[:, 0]) - math.radians(s.nib); th = s.t if thin is None else thin; W = th + (s.k * w - th) * np.abs(np.sin(a)) ** 1.35
        fl = s.f * (e0 * np.exp(-(u / s.fl) ** 1.25) + e1 * np.exp(-((T - u) / s.fl) ** 1.25)); W = W * (1 + fl * 1.0) + fl * 14
        n_ = np.stack([-d[:, 1], d[:, 0]], 1); A = P + n_ * W[:, None] / 2; B = P - n_ * W[:, None] / 2
        # the end is cut slightly hollow
        def cap(p, dr, w_, e):
            if not e: return []
            c = p - dr * s.cut * e; return [c]
        return np.concatenate([A] + ([np.array(cap(P[-1], d[-1], W[-1], e1))] if e1 and s.cut else []) + [B[::-1]] + ([np.array(cap(P[0], -d[0], W[0], e0))] if e0 and s.cut else []))

def build(name, fam, glyphs, metrics, out, style='Regular', kern=None):
    names = ['.notdef', 'space'] + [g for g in glyphs if g not in ('space',)]; tt = {}; adv = {}; cmap = {32: 'space', 0xa0: 'space'}
    for g in names:
        pen = TTGlyphPen(None)
        if g in glyphs:
            polys, w, codes = glyphs[g]; path = pathops.Path()
            for pl, sub in polys:
                q = pathops.Path(); p2 = q.getPen(); p2.moveTo(tuple(pl[0])); [p2.lineTo(tuple(z)) for z in pl[1:]]; p2.closePath(); q.simplify(fix_winding=True); path = pathops.op(path, q, pathops.PathOp.DIFFERENCE if sub else pathops.PathOp.UNION)
            path.simplify(fix_winding=True); path.draw(pen) if False else None
            for c in path.contours:
                pts = np.array([p for _, a in c.segments for p in a if a], float)
                if len(pts) < 3: continue
                pts = simplify(pts, .9); pen.moveTo(tuple(int(round(v)) for v in pts[0])); [pen.lineTo(tuple(int(round(v)) for v in p)) for p in pts[1:]]; pen.closePath()
            adv[g] = int(w)
            for c in codes: cmap[c] = g
        else: adv[g] = int(metrics['space'])
        tt[g] = pen.glyph()
    fb = FontBuilder(UPM, isTTF=True); fb.setupGlyphOrder(names); fb.setupCharacterMap(cmap); fb.setupGlyf(tt); fb.setupHorizontalMetrics({g: (adv[g], tt[g].xMin if hasattr(tt[g], 'xMin') and tt[g].numberOfContours else 0) for g in names}); fb.setupHorizontalHeader(ascent=metrics['asc'], descent=metrics['desc']); fb.setupNameTable(dict(familyName=fam, styleName=style)); fb.setupOS2(sTypoAscender=metrics['asc'], sTypoDescender=metrics['desc'], usWinAscent=metrics['asc'], usWinDescent=-metrics['desc'], sCapHeight=metrics['cap'], sxHeight=metrics['x'], usWeightClass=700 if style == 'Bold' else 400); fb.setupPost()
    if kern:
        from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
        inv = {g: g for g in names}; lines = [f'pos {a} {b} {v};' for a, b, v in kern if a in inv and b in inv]; addOpenTypeFeaturesFromString(fb.font, 'feature kern {\n' + '\n'.join(lines) + '\n} kern;')
    fb.font.flavor = 'woff2'; os.makedirs(os.path.dirname(out), exist_ok=True); fb.font.save(out); print(name, len(names), 'signs', os.path.getsize(out) // 1024, 'KB')

def simplify(p, eps):
    # Douglas-Peucker on a closed ring
    def dp(a):
        if len(a) < 3: return a
        d = a[-1] - a[0]; l = np.hypot(*d); q = np.abs(d[0] * (a[:, 1] - a[0, 1]) - d[1] * (a[:, 0] - a[0, 0])) / (l + 1e-9) if l > 1e-6 else np.hypot(*(a - a[0]).T); i = int(np.argmax(q))
        return np.concatenate([dp(a[:i + 1])[:-1], dp(a[i:])]) if q[i] > eps else a[[0, -1]]
    k = int(np.argmax(np.hypot(*(p - p[0]).T))); return np.concatenate([dp(p[:k + 1])[:-1], dp(np.concatenate([p[k:], p[:1]]))[:-1]])

# ------------------------------------------------ capitals: H = 700, one skeleton for both faces
def capitals(R=1.0):
    """name -> (strokes, width). stroke: (points, end0, end1, weight). R: how square the bowls are."""
    H = 700; q = .92 * R; S = {}
    S['A'] = ([(bez([(28, 0), (292, 700)]), 1, 0, .62), (bez([(280, 712), (566, 0)]), 0, 1, 1), (bez([(112, 232), (462, 232)]), 0, 0, 1)], 594)
    S['B'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (join([(60, 684), (250, 684)], arc(250, 530, 160, 154, 90, -90, sq=q), [(250, 376), (92, 376)]), 0, 0, .95), (join([(250, 376), (280, 376)], arc(280, 196, 190, 180, 90, -90, sq=q), [(280, 16), (60, 16)]), 0, 0, 1)], 520)
    S['C'] = ([(join(arc(350, 350, 300, 336, 48, 312, sq=q)), 1, 1, 1)], 590)
    S['D'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (join([(60, 684), (270, 684)], arc(270, 350, 300, 334, 90, -90, 40, sq=q), [(270, 16), (60, 16)]), 0, 0, 1)], 620)
    S['E'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (bez([(60, 684), (430, 684)]), 0, 1, 1), (bez([(92, 366), (370, 366)]), 0, 1, 1), (bez([(60, 16), (446, 16)]), 0, 1, 1)], 486)
    S['F'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (bez([(60, 684), (424, 684)]), 0, 1, 1), (bez([(92, 350), (366, 350)]), 0, 1, 1)], 460)
    S['G'] = ([(arc(350, 350, 300, 336, 48, 332, sq=q), 1, 0, 1), (bez([(585, 330), (585, 60)]), 1, 0, 1), (bez([(400, 318), (640, 318)]), 1, 1, 1)], 664)
    S['H'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (bez([(540, 0), (540, 700)]), 1, 1, 1), (bez([(92, 364), (540, 364)]), 0, 0, 1)], 632)
    S['I'] = ([(bez([(96, 0), (96, 700)]), 1, 1, 1)], 192)
    S['J'] = ([(join([(210, 700), (210, 120)], bez([(210, 120), (206, -70), (60, -96), (10, -60)], 16)), 1, 1, 1)], 306)
    S['K'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (bez([(520, 700), (110, 316)]), 1, 0, .62), (bez([(214, 418), (556, 0)]), 0, 1, 1)], 572)
    S['L'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (bez([(60, 16), (436, 16)]), 0, 1, 1)], 462)
    S['M'] = ([(bez([(70, 0), (110, 700)]), 1, 0, .60), (bez([(104, 712), (366, 60)]), 0, 0, 1), (bez([(356, 40), (616, 700)]), 0, 0, .60), (bez([(612, 712), (668, 0)]), 0, 1, 1)], 742)
    S['N'] = ([(bez([(92, 0), (92, 700)]), 1, 0, .62), (bez([(84, 716), (544, -6)]), 0, 0, 1), (bez([(540, 0), (540, 700)]), 0, 1, .62)], 632)
    S['O'] = ([(arc(350, 350, 300, 336, 0, 360, 70, sq=q), 0, 0, 1)], 700)
    S['P'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (join([(60, 684), (252, 684)], arc(252, 504, 186, 180, 90, -90, sq=q), [(252, 324), (92, 324)]), 0, 0, 1)], 490)
    S['Q'] = ([(arc(350, 350, 300, 336, 0, 360, 70, sq=q), 0, 0, 1), (bez([(360, 130), (470, 40), (560, -130), (700, -110)]), 0, 1, .9)], 700)
    S['R'] = ([(bez([(92, 0), (92, 700)]), 1, 1, 1), (join([(60, 684), (252, 684)], arc(252, 512, 180, 172, 90, -90, sq=q), [(252, 340), (92, 340)]), 0, 0, 1), (bez([(236, 340), (536, 0)]), 0, 1, 1)], 552)
    S['S'] = ([(join(arc(250, 520, 176, 166, 38, 180, 24, sq=q), bez([(74, 520), (74, 400), (420, 330), (420, 180)], 20)[1:], arc(244, 180, 176, 166, 0, -146, 26, sq=q)[1:]), 1, 1, 1)], 494)
    S['T'] = ([(bez([(270, 0), (270, 690)]), 1, 0, 1), (bez([(20, 684), (520, 684)]), 1, 1, 1)], 540)
    S['U'] = ([(join([(88, 700), (88, 250)], bez([(88, 250), (88, -60), (512, -60), (512, 250)], 26)[1:], [(512, 250), (512, 700)]), 1, 1, .92)], 600)
    S['V'] = ([(bez([(24, 700), (296, -8)]), 1, 0, 1), (bez([(286, -4), (560, 700)]), 0, 1, .62)], 584)
    S['W'] = ([(bez([(22, 700), (232, -8)]), 1, 0, 1), (bez([(224, -4), (430, 660)]), 0, 0, .62), (bez([(420, 700), (630, -8)]), 0, 0, 1), (bez([(622, -4), (828, 700)]), 0, 1, .62)], 850)
    S['X'] = ([(bez([(36, 700), (540, 0)]), 1, 1, 1), (bez([(528, 700), (28, 0)]), 1, 1, .62)], 568)
    S['Y'] = ([(bez([(22, 700), (278, 330)]), 1, 0, 1), (bez([(540, 700), (272, 320)]), 1, 0, .62), (bez([(274, 350), (274, 0)]), 0, 1, 1)], 560)
    S['Z'] = ([(bez([(40, 684), (500, 684)]), 1, 0, 1), (bez([(490, 690), (50, 10)]), 0, 0, .95), (bez([(40, 16), (520, 16)]), 0, 1, 1)], 552)
    # figures
    S['zero'] = ([(arc(270, 350, 220, 336, 0, 360, 64, sq=q), 0, 0, 1)], 540); S['one'] = ([(bez([(200, 0), (200, 700)]), 1, 0, 1), (bez([(210, 694), (150, 620), (60, 570)]), 0, 1, .7)], 330)
    S['two'] = ([(join(arc(236, 500, 180, 186, 160, -12, 26, sq=q), bez([(412, 462), (390, 300), (140, 160), (50, 24)], 20)[1:]), 1, 0, 1), (bez([(40, 16), (450, 16)]), 0, 1, 1)], 484)
    S['three'] = ([(join(arc(220, 520, 176, 166, 150, -90, 28, sq=q), [(220, 354), (170, 354)]), 1, 0, .95), (join([(170, 368), (230, 368)], arc(226, 190, 196, 178, 90, -150, 30, sq=q)[1:]), 0, 1, 1)], 480)
    S['four'] = ([(bez([(330, 700), (40, 216)]), 0, 0, .62), (bez([(28, 210), (490, 210)]), 0, 1, 1), (bez([(350, 0), (350, 700)]), 1, 0, 1)], 516)
    S['five'] = ([(bez([(110, 684), (420, 684)]), 0, 1, 1), (bez([(112, 690), (90, 380)]), 0, 0, .6), (join(bez([(90, 390), (180, 440), (420, 460), (420, 220)], 20), arc(222, 200, 198, 188, 4, -150, 24, sq=q)[1:]), 0, 1, 1)], 480)
    S['six'] = ([(bez([(400, 690), (180, 640), (62, 440), (62, 216)]), 1, 0, 1), (arc(250, 212, 188, 198, 0, 360, 54, sq=q), 0, 0, 1)], 494); S['seven'] = ([(bez([(36, 684), (450, 684)]), 1, 0, 1), (bez([(440, 690), (300, 420), (190, 200), (160, 0)]), 0, 1, 1)], 474)
    S['eight'] = ([(arc(250, 524, 164, 162, 0, 360, 48, sq=q), 0, 0, .9), (arc(250, 190, 196, 176, 0, 360, 54, sq=q), 0, 0, 1)], 500); S['nine'] = ([(arc(246, 488, 188, 198, 0, 360, 54, sq=q), 0, 0, 1), (bez([(434, 484), (434, 260), (300, 60), (90, 10)]), 0, 1, 1)], 494)
    return S
def dot(x, y, r, sq=1.0): return arc(x, y, r, r, 0, 354, 22, sq)
def signs(d, th):
    """punctuation shared by both: polygons, already filled"""
    r = d; diamond = lambda x, y, k=1: np.array([(x, y + r * 1.25 * k), (x + r * 1.05 * k, y), (x, y - r * 1.25 * k), (x - r * 1.05 * k, y)]); bar = lambda x0, y0, x1, y1: np.array([(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
    g = {'period': ([diamond(90, 60)], 180, '.'), 'comma': ([np.array([(60, 90), (118, 118), (150, 60), (96, -110), (72, -104), (92, 20)])], 190, ','), 'colon': ([diamond(90, 90), diamond(90, 400)], 180, ':'), 'semicolon': ([diamond(94, 400), np.array([(60, 90), (118, 118), (150, 60), (96, -110), (72, -104), (92, 20)])], 190, ';'), 'exclam': ([diamond(96, 60), np.array([(46, 710), (146, 710), (112, 200), (80, 200)])], 192, '!'),
         'hyphen': ([np.array([(40, 262), (300, 292), (300, 292 + th), (40, 262 + th)])], 340, '-'), 'endash': ([bar(30, 270, 470, 270 + th)], 500, '–'), 'plus': ([bar(50, 300, 450, 300 + th), bar(250 - th / 2, 120, 250 + th / 2, 500)], 500, '+'), 'slash': ([np.array([(20, -60), (20 + th * 1.5, -60), (380, 760), (380 - th * 1.5, 760)])], 400, '/'), 'quotesingle': ([np.array([(46, 730), (130, 730), (100, 480), (76, 480)])], 176, "'’‘"), 'quotedbl': ([np.array([(46, 730), (130, 730), (100, 480), (76, 480)]), np.array([(206, 730), (290, 730), (260, 480), (236, 480)])], 336, '"“”'),
         'percent': (None, 0, '%'), 'periodcentered': ([diamond(110, 350)], 220, '·'), 'multiply': ([np.array([(60, 160), (60 + th, 130), (440, 500), (440 - th, 530)]), np.array([(440, 160), (440 - th, 130), (60, 500), (60 + th, 530)])], 500, '×'), 'greater': ([np.array([(60, 560), (60 + th * .6, 600), (420, 340 + th / 2), (420, 340 - th / 2), (60 + th * .6, 80), (60, 120), (330, 340)])], 460, '>›'), 'less': ([np.array([(400, 560), (400 - th * .6, 600), (40, 340 + th / 2), (40, 340 - th / 2), (400 - th * .6, 80), (400, 120), (130, 340)])], 460, '<‹'), 'equal': ([bar(50, 200, 450, 200 + th), bar(50, 400, 450, 400 + th)], 500, '='), 'bar': ([bar(80, -80, 80 + th, 760)], 160 + int(th), '|')}
    del g['percent']; return g
KERN = [('A', 'V', -80), ('A', 'Y', -76), ('A', 'T', -70), ('A', 'W', -60), ('V', 'A', -80), ('Y', 'A', -76), ('T', 'A', -70), ('W', 'A', -60), ('L', 'T', -80), ('L', 'Y', -76), ('L', 'V', -76), ('P', 'A', -76), ('F', 'A', -60), ('R', 'T', -20), ('R', 'Y', -30), ('T', 'O', -26), ('O', 'V', -24), ('O', 'Y', -28), ('D', 'Y', -28), ('K', 'O', -28), ('Y', 'O', -30), ('A', 'C', -22), ('A', 'G', -22), ('A', 'O', -22), ('C', 'O', -14), ('T', 'C', -26), ('L', 'O', -20)]
CODE = {n: 48 + i for i, n in enumerate(['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'])}

def display():
    pen = Pen(108, 34, .34, 64, cut=9); caps = capitals(); G = {}; s0 = 26
    for n, (st, w) in caps.items():
        pl = [(pen.outline(p, a, b, k) + [s0, 0], 0) for p, a, b, k in st]; codes = [CODE[n]] if n in CODE else [ord(n)]; G[n] = (pl, w + s0 * 2, codes)
        if n not in CODE: # small capitals sit where the small letters are
            k_ = .80; p2 = Pen(108 / k_ * .93, 34 / k_, .34, 64, cut=9); G[n.lower()] = ([(p2.outline(p, a, b, k) * k_ + [s0 * .9, 0], 0) for p, a, b, k in st], w * k_ + s0 * 1.8, [ord(n.lower())])
    for n, (ps, w, ch) in signs(56, 58).items(): G[n] = ([(np.asarray(p, float), 0) for p in ps], w + 20, [ord(c) for c in ch])
    ql = [(pen.outline(join(arc(210, 520, 160, 170, 160, -40, 26), bez([(336, 414), (220, 330), (206, 280), (206, 200)], 14)[1:]), 1, 1, .9), 0), (np.array([(206, 135), (260, 62), (206, -10), (152, 62)], float), 0)]; G['question'] = (ql, 420, [63])
    G['parenleft'] = ([(pen.outline(bez([(250, 780), (60, 560), (60, 120), (250, -110)], 26), 1, 1, .8), 0)], 280, [40]); G['parenright'] = ([(pen.outline(bez([(50, 780), (240, 560), (240, 120), (50, -110)], 26), 1, 1, .8), 0)], 280, [41]); G['ampersand'] = ([(pen.outline(join(bez([(560, 0), (330, 260), (150, 420), (150, 560)], 24), arc(270, 570, 120, 116, 180, 0, 20)[1:], bez([(390, 570), (390, 430), (60, 360), (60, 180)], 20)[1:], bez([(60, 180), (60, -50), (480, -60), (540, 330)], 24)[1:]), 1, 1, .9), 0)], 620, [38])
    small = [(a.lower(), b.lower(), int(v * .8)) for a, b, v in KERN]; mixed = [(a, b.lower(), int(v * .8)) for a, b, v in KERN if a in 'TVWYPF']
    build('display', 'Parcombat', G, dict(space=230, asc=900, desc=-220, cap=700, x=560), f'{ROOT}/assets/ui/parcombat.woff2', kern=KERN + small + mixed)

def text(style, k, thin):
    """Upright, open, nearly even strokes: easy at small sizes."""
    pen = Pen(k, thin, .10, 40, cut=3); G = {}; s0 = 34; caps = capitals(.94); f = lambda st: [(pen.outline(p, a, b, max(w, .86), thin=thin), 0) for p, a, b, w in st]
    for n, (st, w) in caps.items():
        c = .96; G[n] = ([(p * [c, 1] + [s0, 0], 0) for p, _ in f(st)], w * c + s0 * 2 - 10, [CODE[n]] if n in CODE else [ord(n)])
    X = 500; L = {}; o = 14; h = 720; q = .92
    bowl = lambda cx, r=212: arc(cx, X / 2, r, X / 2 - 6, 0, 360, 56, sq=q)
    L['a'] = ([(join(bez([(66, 400), (120, 500), (200, 494), (230, 494)], 12), bez([(230, 494), (330, 494), (376, 440), (376, 350)], 12)[1:], [(376, 350), (376, 0)]), 1, 1, 1), (join([(376, 296), (230, 296)], bez([(230, 296), (20, 290), (20, 6), (200, 6)], 26)[1:], bez([(200, 6), (290, 6), (350, 60), (376, 130)], 12)[1:]), 0, 0, 1)], 440)
    L['b'] = ([(bez([(64, 0), (64, h)]), 1, 1, 1), (join(bez([(64, 330), (90, 440), (180, 494), (256, 494)], 14), arc(256, 250, 196, 244, 90, -90, 34, sq=q)[1:], bez([(256, 6), (170, 6), (90, 60), (64, 160)], 14)[1:]), 0, 0, 1)], 504); L['c'] = ([(arc(262, 250, 206, 244, 50, 310, 44, sq=q), 1, 1, 1)], 430)
    L['d'] = ([(bez([(440, 0), (440, h)]), 1, 1, 1), (join(bez([(440, 330), (414, 440), (324, 494), (248, 494)], 14), arc(248, 250, 196, 244, 90, 270, 34, sq=q)[1:], bez([(248, 6), (334, 6), (414, 60), (440, 160)], 14)[1:]), 0, 0, 1)], 504); L['e'] = ([(join([(60, 262), (446, 262)], arc(258, 250, 204, 244, 4, 312, 52, sq=q)), 0, 1, 1)], 498)
    L['f'] = ([(join([(130, 0), (130, 560)], bez([(130, 560), (130, 720), (240, 736), (300, 706)], 14)[1:]), 1, 1, 1), (bez([(20, 478), (280, 478)]), 0, 0, 1)], 296)
    L['g'] = ([(join([(440, 500), (440, 0)], bez([(440, 0), (440, -200), (190, -230), (80, -150)], 20)[1:]), 1, 1, 1), (join(bez([(440, 330), (414, 440), (324, 494), (248, 494)], 14), arc(248, 250, 196, 244, 90, 270, 34, sq=q)[1:], bez([(248, 6), (334, 6), (414, 60), (440, 160)], 14)[1:]), 0, 0, 1)], 504)
    L['h'] = ([(bez([(64, 0), (64, h)]), 1, 1, 1), (join(bez([(64, 320), (90, 430), (160, 494), (250, 494)], 14), bez([(250, 494), (370, 494), (404, 420), (404, 310)], 14)[1:], [(404, 310), (404, 0)]), 0, 1, 1)], 468); L['i'] = ([(bez([(64, 0), (64, X)]), 1, 1, 1), ('dot', 64, 650)], 128); L['j'] = ([(join([(84, X), (84, -40)], bez([(84, -40), (84, -180), (0, -204), (-50, -180)], 12)[1:]), 1, 1, 1), ('dot', 84, 650)], 156)
    L['k'] = ([(bez([(64, 0), (64, h)]), 1, 1, 1), (bez([(390, X), (76, 210)]), 1, 0, 1), (bez([(176, 304), (420, 0)]), 0, 1, 1)], 430); L['l'] = ([(join([(64, h), (64, 100)], bez([(64, 100), (64, 10), (100, 0), (160, 8)], 10)[1:]), 1, 1, 1)], 186)
    L['m'] = ([(bez([(64, 0), (64, X)]), 1, 1, 1), (join(bez([(64, 320), (84, 430), (150, 494), (226, 494)], 12), bez([(226, 494), (330, 494), (360, 420), (360, 320)], 12)[1:], [(360, 320), (360, 0)]), 0, 1, 1), (join(bez([(360, 320), (380, 430), (446, 494), (522, 494)], 12), bez([(522, 494), (626, 494), (656, 420), (656, 320)], 12)[1:], [(656, 320), (656, 0)]), 0, 1, 1)], 720); L['n'] = ([(bez([(64, 0), (64, X)]), 1, 1, 1), L['h'][0][1]], 468); L['o'] = ([(bowl(262), 0, 0, 1)], 524)
    L['p'] = ([(bez([(64, -210), (64, X)]), 1, 1, 1), L['b'][0][1]], 504); L['q'] = ([(bez([(440, -210), (440, X)]), 1, 1, 1), L['d'][0][1]], 504); L['r'] = ([(bez([(64, 0), (64, X)]), 1, 1, 1), (bez([(64, 300), (84, 430), (180, 510), (290, 482)], 16), 0, 1, 1)], 306)
    L['s'] = ([(join(arc(200, 372, 134, 122, 40, 180, 18, sq=q), bez([(66, 372), (66, 270), (334, 250), (334, 136)], 16)[1:], arc(196, 136, 138, 130, 0, -146, 20, sq=q)[1:]), 1, 1, 1)], 400); L['t'] = ([(join([(120, 650), (120, 130)], bez([(120, 130), (120, 0), (200, -10), (276, 16)], 12)[1:]), 1, 1, 1), (bez([(20, 478), (264, 478)]), 0, 0, 1)], 296); L['u'] = ([(join([(64, X), (64, 190)], bez([(64, 190), (64, 80), (100, 6), (218, 6)], 14)[1:], bez([(218, 6), (310, 6), (378, 70), (404, 180)], 14)[1:]), 1, 0, 1), (bez([(404, X), (404, 0)]), 1, 1, 1)], 468)
    L['v'] = ([(bez([(20, X), (212, 0)]), 1, 0, 1), (bez([(204, 0), (396, X)]), 0, 1, 1)], 416); L['w'] = ([(bez([(20, X), (172, 0)]), 1, 0, 1), (bez([(164, 0), (320, 480)]), 0, 0, 1), (bez([(312, 480), (468, 0)]), 0, 0, 1), (bez([(460, 0), (612, X)]), 0, 1, 1)], 632); L['x'] = ([(bez([(28, X), (390, 0)]), 1, 1, 1), (bez([(384, X), (22, 0)]), 1, 1, 1)], 412); L['y'] = ([(bez([(20, X), (214, 10)]), 1, 0, 1), (join([(398, X), (200, -40)], bez([(200, -40), (160, -160), (110, -210), (30, -196)], 12)[1:]), 1, 1, 1)], 418); L['z'] = ([(bez([(40, 478), (362, 478)]), 1, 0, 1), (bez([(352, 480), (44, 20)]), 0, 0, 1), (bez([(34, 22), (378, 22)]), 0, 1, 1)], 412)
    for n, (st, w) in L.items(): G[n] = ([(dot(z[1], z[2], k * .66) + [s0 - 8, 0], 0) if isinstance(z[0], str) else (pen.outline(z[0], z[1], z[2], z[3], thin=thin) + [s0 - 8, 0], 0) for z in st], w + (s0 - 8) * 2 - 8, [ord(n)])
    for n, (ps, w, ch) in signs(k * .62, thin).items(): G[n] = ([(np.asarray(p, float), 0) for p in ps], w, [ord(c) for c in ch])
    G['question'] = ([(pen.outline(join(arc(210, 530, 160, 170, 160, -40, 26), bez([(336, 424), (220, 340), (206, 290), (206, 200)], 14)[1:]), 1, 1, 1, thin=thin), 0), (dot(206, 50, k * .66), 0)], 420, [63]); G['parenleft'] = ([(pen.outline(bez([(230, 780), (60, 560), (60, 120), (230, -110)], 26), 0, 0, .8, thin=thin), 0)], 260, [40]); G['parenright'] = ([(pen.outline(bez([(30, 780), (200, 560), (200, 120), (30, -110)], 26), 0, 0, .8, thin=thin), 0)], 260, [41]); G['percent'] = ([(pen.outline(arc(170, 540, 120, 140, 0, 360, 40), 0, 0, .8, thin=thin), 0), (pen.outline(arc(560, 160, 120, 140, 0, 360, 40), 0, 0, .8, thin=thin), 0), (pen.outline(bez([(560, 700), (170, 0)]), 0, 0, .8, thin=thin), 0)], 740, [37])
    build('text ' + style, 'Parcombat Text', G, dict(space=240, asc=940, desc=-260, cap=700, x=500), f'{ROOT}/assets/ui/text{"b" if style == "Bold" else ""}.woff2', style, kern=KERN)
display(); text('Regular', 84, 62); text('Bold', 124, 88)
