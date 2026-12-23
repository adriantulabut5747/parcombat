"""Weapons and worn things made of several pieces."""
from .body import *


def blade(m, F, bone, L=0.78, w=0.030, back=0.0075, curve_=0.05, tip=0.06, col='#aeb4bd', hamon=True, seed=1, dens=1.3, y0=0.0, taper=0.72, single=True, dark='#4c5058', fuller=0.0):
    """A blade in the grip frame: y up the blade, +x the edge."""
    nv = 22
    def shape(U, V):
        # u 0 = edge, 1 = back
        t = V
        wid = w * (1 - (1 - taper) * t)
        tp = sst(1 - tip / L * 1.0, 1.0, t)
        wid = wid * (1 - tp ** 1.6 * .98)
        cx = -curve_ * t ** 2 * 1.0
        x = cx + wid * (0.5 - U) + (w * .5 * tp ** 1.4) * (0 if not single else -1) * .9
        return x, y0 + t * L
    def th(U, V):
        t = V; tp = sst(1 - tip / L, 1.0, t)
        k = np.where(U < .62, U / .62, 1.0) if single else np.sin(np.clip(U, 0, 1) * PI)
        return (back / 2) * k * (1 - .45 * t) * (1 - tp * .9) + 0.0002
    def pt(c):
        m_ = iron(c, rgb(col), .4, 0.0, seed, .20, .55, .05, .5, .16)
        a = c.u
        ridge = ss(.60, .62, a)
        m_.col = mix(m_.col, shade(rgb(dark), 1.0 + .12 * fbm(np.stack([c.x * 300, c.y * 6, c.x * 0], -1), 1, 2, seed)), ridge * .75)
        if hamon:
            line = .27 + .055 * np.sin(c.y * 95 + 2 * np.sin(c.y * 37)) + .03 * fbm(np.stack([c.y * 60, c.y * 0, c.y * 0], -1), 1, 3, seed)
            k = ss(line + .05, line - .02, a) if True else 0
            m_.col = mix(m_.col, rgb('#eef1f4'), k * .72); m_.rough += k * .10
        m_.paint(rgb('#ffffff'), ss(.05, .0, a) * .7)
        m_.metal[:] = .72; m_.col = shade(m_.col, 1.12)
        if fuller:
            g = np.exp(-((a - .74) / .06) ** 2) * ss(.02, .08, c.v) * ss(.80, .72, c.v)
            m_.h -= g * fuller; m_.tint(.5, g * .6)
        return m_
    U, V = grid(6 if single else 8, nv); x, y = shape(U, V); z = th(U, V)
    P1, P2 = F(np.stack([x, y, z], -1)), F(np.stack([x, y, -z], -1))
    zdir = F.R[:, 2]
    m.add(P1, pt, bone, dens=dens, out=zdir, name='blade'); m.add(P2, pt, bone, dens=dens, out=-zdir, name='blade')
    if single:
        S = np.stack([P1[:, -1], P2[:, -1]], 1)
        m.add(S, lambda c: iron(c, rgb(dark), .4, 0, seed + 1, .3, .5), bone, dens=.5, out=-F.R[:, 0], name='spine')
    m.meta.setdefault('blade', {})


def wrapgrip(m, F, bone, L=0.2, r=0.0155, y0=None, col='#1b1a1f', under='#d9cfb8', seed=3, power=2.3, nu=12, cross=0.024, dens=1.2, flat=1.25):
    """A handle bound in crossed cord over ray skin."""
    y0 = -L if y0 is None else y0
    P = F(loft([(0, y0, 0), (0, y0 + L, 0)], r * flat, r, nu=nu, nv=8, up=(1, 0, 0), power=power))
    def pt(c):
        f1, f2, _ = voronoi(c.P, 260, seed)
        m_ = M(c, shade(rgb(under), .8 + .3 * (1 - f1)), (1 - f1) * .0006, .6)
        a = c.u * 2 * PI; k = c.y / cross
        d = np.minimum(_tri(k + c.u * 2), _tri(k - c.u * 2))
        cord = ss(.36, .30, d)
        th = np.sin((c.x + c.y) * 2600) * .5 + .5
        m_.over(M(c, shade(rgb(col), .85 + .3 * th), .0016 + th * .0003, .8, 0, 0, .4), cord)
        return m_
    return m.add(P, pt, bone, wrap=True, dens=dens, name='grip')


def _tri(x):
    f = x - np.floor(x); return np.abs(f - .5) * 1.0


def ring(m, F, bone, y, r, h=0.012, paint=None, flat=1.0, nu=18, dens=1.0, power=2.0, bulge=.003):
    """A collar or guard round the shaft at height y."""
    P = loft([(0, y - h / 2, 0), (0, y, 0), (0, y + h / 2, 0)], [(0, .001), (.02, r * .92), (.12, r), (.5, r + bulge), (.88, r), (.98, r * .92), (1, .001)], [(0, .001), (.02, r * .92 / flat), (.12, r / flat), (.5, (r + bulge) / flat), (.88, r / flat), (.98, r * .92 / flat), (1, .001)], nu=nu, nv=10, up=(1, 0, 0), power=power)
    return m.add(F(P), paint or (lambda c: gold(c)), bone, wrap=True, dens=dens, name='ring')


def shaft(m, F, bone, y0, y1, r=0.014, paint=None, nu=10, nv=10, dens=.8, prof=None, bend=0.0, r1=None):
    P = loft([(bend * np.sin(PI * t), lerp(y0, y1, t), 0) for t in np.linspace(0, 1, 7)], [(0, r), (1, r1 or r)], nu=nu, nv=nv, up=(1, 0, 0), prof=prof, capa=.006, capb=.006)
    return m.add(F(P), paint or (lambda c: wood(c)), bone, wrap=True, dens=dens, name='shaft')


def tails(m, name, parent, p0, dirs, L, w, paint, segs=3, nv=8, nu=4, t=0.007, side=(0, 0, 1), taper=1.15, dens=1.0, ragged=0.0, pinch=.5, **k):
    """A hanging strip of cloth on a chain. dirs: way it falls."""
    p0 = np.asarray(p0, np.float64); d = unit(np.asarray(dirs, np.float64)); s = unit(np.asarray(side, np.float64))
    pts = [p0 + d * L * i / segs for i in range(segs + 1)]
    names = m.chain(name, parent, pts, **k)
    def fn(U, V):
        wd = w * (pinch + (taper - pinch) * sst(0, .35, V)) if pinch < 1 else w * (1 + (taper - 1) * V)
        P = p0 + d * (V * L)[..., None] + s * ((U - .5) * wd)[..., None]
        n = np.cross(d, s); P = P + n * (np.sin(U * PI) * .010 + .006 * np.sin(V * 9 + U * 2))[..., None]
        if ragged:
            P = P + d * ((ragged * (np.sin(U * 23) * .5 + np.sin(U * 9 + 1) * .5)) * sst(.8, 1, V))[..., None]
        return P
    P, pu, side_ = panel(fn, nu, nv, t)
    def wt(P_, U, V):
        y = V * segs
        return {n: np.clip(1 - np.abs(y - i), 0, 1) for i, n in enumerate(names)}
    return m.add(P, paint, wt, wrap=True, pu=pu, side=side_, dens=dens, name=name)


def chainlinks(m, pts, r=0.011, wire=0.0034, bone=None, names=None, paint=None, stretch=1.35, nu=6, seg=10, dens=.45):
    """Real links along a path of points; every other one turned."""
    pts = np.asarray(pts, np.float64); L = np.linalg.norm(np.diff(pts, axis=0), axis=1).sum()
    step = r * 2 * stretch - wire * 1.6
    n = max(2, int(L / step)); t = (np.arange(n) + .5) / n
    C = spline(pts, t); T, A, B = frames(spline(pts, np.linspace(0, 1, 60))); ix = np.clip((t * 59).astype(int), 0, 59)
    for i in range(n):
        T_, A_ = T[ix[i]], (A if i % 2 else B)[ix[i]]
        th = np.linspace(0, TAU, seg + 1)
        rg = C[i] + T_ * (np.cos(th) * r * stretch)[:, None] + A_ * (np.sin(th) * r)[:, None]
        rg[-1] = rg[0]
        P = loft_closed(rg, wire, nu=nu, up=np.cross(T_, A_), power=2)
        if names is not None:
            y = t[i] * (len(names) - 1); a = min(int(y), len(names) - 2); f = y - a
            b = (lambda a, f: (lambda P, U, V: {names[a]: np.full(U.shape, 1 - f), names[a + 1]: np.full(U.shape, f)}))(a, f)
        else:
            b = bone
        m.add(P, paint or (lambda c: iron(c, '#5d626b', .4, .1, 4, .35)), b, wrap=True, dens=dens, name='link')


def ropetube(m, pts, r, bone, col='#b08d57', twist=0.03, nu=8, nv=None, dens=.9, closed=False, seed=1, caps=True, samples=None):
    pts = np.asarray(pts, np.float64)
    L = np.linalg.norm(np.diff(pts, axis=0), axis=1).sum(); nv = nv or max(6, int(L / .03))
    if closed:
        P = loft_closed(spline(pts[:-1], np.linspace(0, 1, nv + 1), closed=True), r, nu=nu, power=2)
    else:
        P = loft(pts, r, nu=nu, nv=nv, capa=r if caps else 0, capb=r if caps else 0)
    return m.add(P, lambda c: rope(c, col, twist, seed), bone, wrap=True, dens=dens, name='rope')


def plume(m, p, d, n, L, w, bone, paint, bend=.12, nu=4, nv=5, t=.0022, dens=.9, tip=1.0):
    """One real feather or leaf: from p along d, its flat side facing n."""
    p = np.asarray(p, np.float64); d = unit(np.asarray(d, np.float64)); n = np.asarray(n, np.float64); n = unit(n - d * (n @ d)); s = np.cross(d, n)
    def fn(U, V):
        wd = w * np.sqrt(np.clip(np.sin(np.clip(V * .92 + .08, 0, 1) ** (.8 / tip) * PI), 0.004, 1))
        return p + d * (V * L)[..., None] + s * ((U - .5) * wd)[..., None] + n * (bend * L * V ** 2 - .16 * w * np.abs(U * 2 - 1) ** 2)[..., None]
    P, pu, sd = panel(fn, nu, nv, t)
    return m.add(P, paint, bone, wrap=True, pu=pu, side=sd, dens=dens, name='plume')


def bottle(m, F, bone, r=.013, h=.045, glass='#26343a', glow=0.0, seed=1):
    """A little corked glass, y up."""
    P = lathe([(0, h * 1.18), (r * .42, h * 1.18), (r * .45, h * .98), (r * .5, h * .95), (r * .45, h * .82), (r * .95, h * .66), (r, h * .35), (r * .95, h * .04), (0, 0)], 12, 12)
    def pt(c):
        y = c.v; k = M(c, shade(rgb(glass), .8 + .5 * fbm(c.P, 60, 3, seed)), 0, .12); k.glow += glow * ss(.45, .55, y); 
        k.paint(np.ones(3), ss(.06, .02, np.abs(c.u - .3)) * ss(.45, .5, y) * .35)
        k.over(wood(c, '#a07c4e', seed=seed), ss(.24, .20, y)); k.over(iron(c, '#8a7a55', seed=seed), ss(.03, .02, np.abs(y - .34)))
        return k
    m.add(F(P), pt, bone, wrap=True, dens=1.0, name='bottle')


def plate(m, F, bone, shape, w, h, bulge, paint, t=.006, nu=12, nv=10, dens=1.0, name='plate', curl=0.0):
    """A bent metal or leather plate: x out, y up, z across. shape(v) -> half width share; bulge: how far it bows."""
    def fn(U, V):
        a = (U - .5) * 2; hw = w / 2 * np.interp(V, np.linspace(0, 1, len(shape)), shape)
        return np.stack([bulge * (1 - a * a) + curl * np.sin(V * PI), h / 2 - V * h, a * hw], -1)
    P, pu, sd = panel(fn, nu, nv, t)
    return m.add(F(P), paint, bone, wrap=True, pu=pu, side=sd, dens=dens, name=name)
