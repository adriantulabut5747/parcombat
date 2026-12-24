"""Collects patches, packs their charts into one atlas, paints, bakes shade with Cycles, writes the asset."""
import json, os, struct, time, zlib
import numpy as np
from PIL import Image
from numba import njit, prange
from .patch import Patch, unit
from .paint import M, mix, shade, rgb, ss
from .noise import fbm

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))


class Chart:
    pass


@njit(cache=True, parallel=True)
def _bilerp(P, gx, gy):
    nv, nu, k = P.shape
    n = gx.shape[0]; m = gx.shape[1]
    out = np.empty((n, m, k), np.float32)
    for i in prange(n):
        for j in range(m):
            x = gx[i, j]; y = gy[i, j]
            a = int(x); b = int(y)
            if a > nu - 2: a = nu - 2
            if b > nv - 2: b = nv - 2
            if a < 0: a = 0
            if b < 0: b = 0
            fx = x - a; fy = y - b
            for q in range(k):
                out[i, j, q] = (P[b, a, q] * (1 - fx) + P[b, a + 1, q] * fx) * (1 - fy) + (P[b + 1, a, q] * (1 - fx) + P[b + 1, a + 1, q] * fx) * fy
    return out


def chart_of(p, tw, th, pad):
    """The texel grid of patch p at tw x th texels plus padding."""
    c = Chart()
    ii = (np.arange(-pad, tw + pad) + 0.5) / tw
    jj = (np.arange(-pad, th + pad) + 0.5) / th
    uu = ii % 1.0 if p.wrap else np.clip(ii, 0, 1)
    vv = np.clip(jj, 0, 1)
    c.u, c.v = [a.astype(np.float32) for a in np.meshgrid(uu, vv)]
    c.w, c.h, c.wrap = p.w, p.h, p.wrap
    c.x = c.u * p.w; c.y = c.v * p.h
    gx = c.u * p.nu; gy = c.v * p.nv
    c.P = _bilerp(np.ascontiguousarray(p.P), gx, gy)
    c.N = _bilerp(np.ascontiguousarray(p.N), gx, gy)
    if p.pu is not None:
        q = np.asarray(p.pu)
        c.pu = np.interp(c.u * p.nu, np.arange(p.nu + 1), q).astype(np.float32)
        s = np.asarray(p.side)
        c.side = (np.interp(c.u * p.nu, np.arange(p.nu + 1), s) > 0.5).astype(np.float32)
        c.pw = p.w / 2
        c.px = c.pu * c.pw
    return c


def shelf_pack(sizes, W, pad):
    """Rectangles -> places. Tall first, skyline bottom-left. Returns None if they do not fit in W x W."""
    order = sorted(range(len(sizes)), key=lambda i: -sizes[i][1])
    sky = [(0, 0, W)]
    out = [None] * len(sizes)
    for i in order:
        w, h = sizes[i][0] + pad * 2, sizes[i][1] + pad * 2
        best = None
        for k in range(len(sky)):
            x = sky[k][0]
            if x + w > W:
                break
            y = 0; rem = w; j = k
            while rem > 0:
                y = max(y, sky[j][1]); rem -= sky[j][2]; j += 1
            if y + h > W:
                continue
            if best is None or (y, x) < best[:2]:
                best = (y, x, k)
        if best is None:
            return None
        y, x, _ = best
        out[i] = (x + pad, y + pad)
        new = []
        for (sx, sy, sw) in sky:
            if sx + sw <= x or sx >= x + w:
                new.append((sx, sy, sw))
            else:
                if sx < x:
                    new.append((sx, sy, x - sx))
                if sx + sw > x + w:
                    new.append((x + w, sy, sx + sw - x - w))
        new.append((x, y + h, w)); new.sort()
        sky = []
        for s in new:
            if sky and sky[-1][1] == s[1]:
                sky[-1] = (sky[-1][0], s[1], sky[-1][2] + s[2])
            else:
                sky.append(s)
    return out


class Model:
    def __init__(s, name, seed=0):
        s.name, s.seed = name, seed
        s.bones = []          # [name, parent, pos]
        s.bi = {}
        s.patches = []
        s.chains = []
        s.meta = {}

    def bone(s, name, parent, pos):
        assert name not in s.bi, name
        s.bi[name] = len(s.bones)
        s.bones.append([name, parent, [round(float(x), 5) for x in pos]])
        return name

    def pos(s, name):
        return np.array(s.bones[s.bi[name]][2])

    def add(s, P, paint, bone, **k):
        p = Patch(P, paint, bone, **k)
        s.patches.append(p)
        return p

    def fluff(s, base, n, L, w, col, tip, lift=.45, spread=.5, seed=1, where=None, flow=1, dens=1.0, droop=.25, slots=8, bone=None, back=.55):
        """Real tufts standing out of a painted pelt: small bent leaves, all sharing one little painting.
        They grow along the chart of `base` (flow: +1 down it, -1 up it); where(P, N, U, V) -> 0..1 thins them."""
        r = np.random.default_rng(seed); A = np.linalg.norm(np.cross(np.diff(base.P, axis=1)[:-1], np.diff(base.P, axis=0)[:, :-1]), axis=-1); pr = A.ravel() / A.sum()
        k = r.choice(len(pr), n * 6, p=pr); y, x = np.divmod(k, base.nu); fx, fy = r.random(len(k)), r.random(len(k))
        def at(Q): return (Q[y, x] * (1 - fx)[:, None] + Q[y, x + 1] * fx[:, None]) * (1 - fy)[:, None] + (Q[y + 1, x] * (1 - fx)[:, None] + Q[y + 1, x + 1] * fx[:, None]) * fy[:, None]
        P, N, D = at(base.P), unit(at(base.N)), at(np.gradient(base.P, axis=0)) * flow; U, V = (x + fx) / base.nu, (y + fy) / base.nv; ok = np.ones(len(P), bool)
        if base.side is not None: ok &= np.asarray(base.side)[x] > .5; ok &= np.asarray(base.side)[x + 1] > .5
        if where is not None: ok &= r.random(len(P)) < where(P, N, U, V)
        pick = []; gap = (w * .55) ** 2     # spread out: none grows out of another
        for i in np.flatnonzero(ok):
            if len(pick) >= n: break
            if not pick or ((P[pick] - P[i]) ** 2).sum(1).min() > gap: pick.append(i)
        P, N, D, U, V = P[pick], N[pick], D[pick], U[pick], V[pick]; n = len(P); D = unit(D - N * (D * N).sum(-1, keepdims=True)); S = unit(np.cross(N, D)); a = r.normal(0, spread, n)[:, None]; D, S = D * np.cos(a) + S * np.sin(a), S * np.cos(a) - D * np.sin(a)
        l = (L * r.uniform(.65, 1.25, n))[:, None]; ww = (w * r.uniform(.7, 1.2, n))[:, None] * .5; li = (lift * r.uniform(.6, 1.5, n))[:, None]; dn = np.array([0, -1.0, 0])
        q0, q1, q2 = P - N * .004 - D * l * .12, P + D * l * .45 + N * l * li * .52, P + D * l + N * l * li * .62 + dn * l * droop; b = np.empty((3, n * 3, 3)); nn = np.empty_like(b)
        for j, (q, e, h) in enumerate(((q0, 1.0, .30), (q1, .82, .42), (q2, .06, 0))):
            for i, z in enumerate((-1, 0, 1)): b[j, i::3] = q + S * ww * e * z + N * ww * h * (z == 0); nn[j, i::3] = unit(N + S * z * .55 + D * (j - 1) * .28)
        b2 = b; pn = lambda c: (lambda t, sd: M(c, mix(shade(rgb(col), back + .50 * c.v + .20 * np.sin(sd * 9.1) + .22 * fbm(np.stack([c.u * slots * 9, c.v * 1.5, c.u * 0], -1), 1, 2, seed)), rgb(tip), ss(.45, 1.15, c.v + .18 * np.sin(sd * 5.3)) * .55), t * .0012, .88, 0, 0, .5))(fbm(np.stack([c.u * slots * 14, c.v * 2, c.u * 0], -1), 1, 2, seed + 3), np.floor(c.u * slots))
        if bone is not None or not callable(base.bone): wt = bone or base.bone
        else:
            W = base.bone(P[None], U[None], V[None]); wt = {k_: np.repeat(np.broadcast_to(v_, (1, n))[0], 3)[None] for k_, v_ in W.items()}; W3 = wt; wt = lambda P_, U_, V_: W3
        p = Patch(b2, pn, wt, out=N.mean(0) + 1e-6, dens=dens, name=(base.name or 'fur') + '_t', size=(w * slots, L)); p.N = nn; p.flip = np.sum(np.cross(b[0, 2::3] - b[0, 0::3], b[2, 1::3] - b[0, 1::3]) * N) < 0; p.cut = 3
        sl = r.integers(0, slots, n); p.uvx = np.stack([np.broadcast_to(((np.repeat(sl, 3) + np.tile([.04, .5, .96], n)) / slots)[None], (3, n * 3)), np.broadcast_to(np.array([.02, .5, .98])[:, None], (3, n * 3))], -1); s.patches.append(p); return p

    # weights ------------------------------------------------------
    def along(s, names, blend=0.09, tip=None):
        """Smooth weights along a run of bones (their positions are the joints)."""
        J = [s.pos(n) for n in names]
        bl = blend if isinstance(blend, (list, tuple)) else [blend] * len(names)

        def f(P, U, V):
            W = {n: None for n in names}
            left = np.ones(P.shape[:-1])
            for i in range(len(names) - 1):
                a, b = J[i], J[i + 1]
                nxt = J[i + 2] if i + 2 < len(J) else (np.asarray(tip) if tip is not None else b + (b - a))
                d = unit(unit(b - a) + unit(nxt - b))
                t = (P - b) @ d
                w = np.clip(t / (2 * bl[i + 1]) + 0.5, 0, 1); w = w * w * (3 - 2 * w)
                W[names[i]] = left * (1 - w)
                left = left * w
            W[names[-1]] = left
            return W
        return f

    def ylevels(s, items):
        """Weights by height: [(bone, y), ...] from low to high."""
        ys = [y for _, y in items]

        def f(P, U, V):
            y = P[..., 1]
            W = {}
            for i, (n, _) in enumerate(items):
                w = np.interp(y, ys, [1.0 if j == i else 0.0 for j in range(len(ys))])
                W[n] = W.get(n, 0) + w * w * (3 - 2 * w)
            return W
        return f

    def chain(s, name, parent, pts, stiff=0.25, damp=0.08, rad=0.03, wind=1.0, grav=1.0, link=None, lens=None, **k):
        """Swinging bones: pts (n,3) from the root down; the first is held by its parent."""
        ids = []
        par = parent
        for i, p in enumerate(pts):
            par = s.bone(f'{name}_{i}', par, p); ids.append(s.bi[par])
        s.chains.append(dict(b=ids, stiff=stiff, damp=damp, rad=rad, wind=wind, grav=grav, **({'link': link} if link is not None else {}), **k))
        return [f'{name}_{i}' for i in range(len(pts))]

    def cloth(s, name, parent, fn, cols, rows, **k):
        """A sheet of chains under a cloth panel fn(u, v). parent: a name, or a list per column. Returns its weights function."""
        base = len(s.chains)
        for c in range(cols):
            u = c / (cols - 1) if cols > 1 else 0.5
            V = np.linspace(0, 1, rows + 1)[:rows + 1]
            pts = fn(np.full(rows + 1, u), V)
            s.chain(f'{name}{c}', parent[c] if isinstance(parent, (list, tuple)) else parent, pts, link=(base + c - 1 if c else None), **k)

        def f(P, U, V):
            W = {}
            x = U * (cols - 1) if cols > 1 else U * 0
            y = V * rows
            for c in range(cols):
                wx = np.clip(1 - np.abs(x - c), 0, 1) if cols > 1 else 1.0
                for r in range(rows + 1):
                    wy = np.clip(1 - np.abs(y - r), 0, 1)
                    W[f'{name}{c}_{r}'] = wx * wy
            return W
        return f

    # build --------------------------------------------------------
    def mesh(s):
        V, N, W, B, I, UVp = [], [], [], [], [], []
        off = 0
        s.ranges = []
        for p in s.patches:
            nv, nu = p.nv + 1, p.nu + 1
            U, Vv = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv))
            if callable(p.bone):
                pu = np.broadcast_to(p.pu, U.shape) if p.pu is not None else U
                w = p.bone(p.P, pu, Vv)
            else:
                w = {p.bone: np.ones(U.shape)}
            names = list(w)
            A = np.stack([np.broadcast_to(w[n], U.shape) for n in names], -1).reshape(-1, len(names))
            ids = np.array([s.bi[n] for n in names])
            o = np.argsort(-A, 1)[:, :4]
            wt = np.take_along_axis(A, o, 1); bi = ids[o]
            if wt.shape[1] < 4:
                k = 4 - wt.shape[1]
                wt = np.pad(wt, ((0, 0), (0, k))); bi = np.pad(bi, ((0, 0), (0, k)))
            wt = wt / (wt.sum(1, keepdims=True) + 1e-9)
            V.append(p.P.reshape(-1, 3)); N.append(p.N.reshape(-1, 3)); W.append(wt); B.append(bi)
            UVp.append(np.stack([U, Vv], -1).reshape(-1, 2) if getattr(p, 'uvx', None) is None else p.uvx.reshape(-1, 2))
            a = (np.arange(nv - 1)[:, None] * nu + np.arange(nu - 1)[None]).ravel() + off
            if getattr(p, 'cut', None): a = a[(np.arange(len(a)) % (nu - 1)) % p.cut != p.cut - 1]      # many small pieces in one sheet
            q = np.stack([a, a + 1, a + nu, a + 1, a + nu + 1, a + nu], 1).reshape(-1, 3)
            if p.flip:
                q = q[:, ::-1]
            Vf = np.concatenate(V) if False else None
            pts = p.P.reshape(-1, 3)
            t = q - off
            area = np.linalg.norm(np.cross(pts[t[:, 1]] - pts[t[:, 0]], pts[t[:, 2]] - pts[t[:, 0]]), axis=1)
            q = q[area > 1e-10]
            I.append(q)
            s.ranges.append((off, nv * nu))
            off += nv * nu
        s.vn = [len(v) for v in V]; s.V, s.N, s.W, s.B, s.UVp = map(np.concatenate, (V, N, W, B, UVp))
        x = [p.name.endswith(('_t', '_s')) for p in s.patches]; s.lo = sum(len(i) for i, q in zip(I, x) if not q); s.I = np.concatenate([i for i, q in zip(I, x) if not q] + [i for i, q in zip(I, x) if q])      # tufts and loose strands last: weak phones leave them out
        s.Vpatch = np.concatenate([np.full(r[1], i) for i, r in enumerate(s.ranges)])

    def pack(s, size, pad=3):
        lo, hi = 0.5, 4000.0
        best = None
        for _ in range(18):
            k = (lo + hi) / 2
            top = int(size * .46); lim = lambda q: q if q <= top else min(size - 2 * pad, int(top + (q - top) * .55))       # one huge piece must not make all the others coarse
            sz = [(max(6, lim(int(p.w * p.dens * k))), max(6, lim(int(p.h * p.dens * k)))) for p in s.patches]
            r = shelf_pack(sz, size, pad)
            if r:
                best = (k, sz, r); lo = k
            else:
                hi = k
        s.scale, s.sizes, s.places = best
        used = sum(a * b for a, b in s.sizes) / size ** 2
        print(f'  atlas {size}: {s.scale:.0f} texels a metre, {used:.0%} used, {len(s.patches)} pieces')
        UV = np.empty((len(s.V), 2))
        for i, (o, n) in enumerate(s.ranges):
            x, y = s.places[i]; w, h = s.sizes[i]
            UV[o:o + n, 0] = (x + s.UVp[o:o + n, 0] * w) / size
            UV[o:o + n, 1] = (y + s.UVp[o:o + n, 1] * h) / size
        s.UV = UV

    def paint(s, size, pad=3):
        shp = (size, size)
        col = np.zeros(shp + (3,), np.float32); nrm = np.zeros(shp + (2,), np.float32)
        rough = np.full(shp, 0.8, np.float32); metal = np.zeros(shp, np.float32); glow = np.zeros(shp, np.float32); kind = np.zeros(shp, np.float32)
        cav = np.zeros(shp, np.float32)
        s.mask = np.zeros(shp, bool)
        for i, p in enumerate(s.patches):
            w, h = s.sizes[i]; x, y = s.places[i]
            c = chart_of(p, w, h, pad)
            c.px_m = p.w / w
            m = p.paint(c)
            hx = max(p.w, .004) / w; hy = max(p.h, .004) / h
            gy, gx = np.gradient(m.h)
            sl = slice(y - pad, y + h + pad), slice(x - pad, x + w + pad)
            nrm[sl] = np.stack([-gx / hx, -gy / hy], -1)
            # light catches raised places, dirt sits in low ones
            from scipy.ndimage import gaussian_filter
            r = max(1.5, 0.004 / hx)
            cv = m.h - gaussian_filter(m.h, r, mode='nearest')
            cv = np.clip(cv / 0.0012, -1, 1)
            k = np.where(cv < 0, 1 + cv * 0.38, 1 + cv * 0.13)
            cc = m.col * k[..., None]
            col[sl] = np.clip(cc, 0, 1)
            rough[sl] = np.clip(m.rough + np.clip(-cv, 0, 1) * 0.1, 0.05, 1); metal[sl] = np.clip(m.metal, 0, 1); glow[sl] = np.clip(m.glow, 0, 1); kind[sl] = np.clip(m.kind, 0, 1)
            s.mask[y:y + h, x:x + w] = True
        s.tex = dict(col=col, nrm=nrm, rough=rough, metal=metal, glow=glow, kind=kind)

    def ao(s, res=1024, samples=24, dist=0.35):
        """Soft contact shade, traced by Cycles on the resting pose."""
        import bpy
        bpy.ops.wm.read_factory_settings(use_empty=True)
        sc = bpy.context.scene
        sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples; sc.cycles.use_denoising = False
        sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = dist
        me = bpy.data.meshes.new('m')
        Vb = s.V.copy(); at = np.r_[0, np.cumsum(s.vn)]
        for p, a_, b_ in zip(s.patches, at[:-1], at[1:]):
            if p.name == 'mouth': Vb[a_:b_, 0] += 4       # shut most of the time: it must not leave its shade on the face
        me.from_pydata(Vb.tolist(), [], s.I.tolist())
        uv = me.uv_layers.new(name='a')
        li = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', li)
        fl = s.UV[li].copy(); uv.data.foreach_set('uv', fl.astype(np.float32).ravel())
        me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
        ob = bpy.data.objects.new('o', me); sc.collection.objects.link(ob)
        im = bpy.data.images.new('ao', res, res, float_buffer=True)
        mt = bpy.data.materials.new('mt'); mt.use_nodes = True
        nd = mt.node_tree.nodes.new('ShaderNodeTexImage'); nd.image = im; mt.node_tree.nodes.active = nd
        me.materials.append(mt)
        ob.select_set(True); bpy.context.view_layer.objects.active = ob
        sc.render.bake.margin = 4
        bpy.ops.object.bake(type='AO')
        px = np.empty(res * res * 4, np.float32); im.pixels.foreach_get(px)
        a = px.reshape(res, res, 4)[..., 0]     # row 0 = v 0
        from scipy.ndimage import gaussian_filter
        s.aotex = np.clip(gaussian_filter(a, 0.9), 0, 1)

    def export(s, out, size, half=True, q=(84, 88, 80)):
        os.makedirs(out, exist_ok=True)
        t = s.tex
        ao = np.asarray(Image.fromarray((s.aotex * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC), np.float32) / 255
        col = t['col'] * (0.55 + 0.45 * ao[..., None])
        # soften the empty texels so small mips do not bleed black
        n = t['nrm']; l = np.sqrt(n[..., 0] ** 2 + n[..., 1] ** 2 + 1)
        nx, ny = n[..., 0] / l, n[..., 1] / l
        A = (np.clip(col, 0, 1) * 255 + 0.5).astype(np.uint8)
        B = (np.stack([nx * 0.5 + 0.5, ny * 0.5 + 0.5, t['rough']], -1) * 255 + 0.5).astype(np.uint8)
        C = np.stack([ao, t['metal'], np.where(t['glow'] > 0.02, 0.56 + 0.44 * t['glow'], t['kind'] * 0.44)], -1)
        C = (np.clip(C, 0, 1) * 255 + 0.5).astype(np.uint8)
        Image.fromarray(A).save(f'{out}/a.webp', quality=q[0], method=5)
        Image.fromarray(B).save(f'{out}/n.webp', quality=q[1], method=5)
        Image.fromarray(C).resize((size // 2, size // 2), Image.BOX).save(f'{out}/m.webp', quality=q[2], method=5)
        # tangents along the atlas x axis
        T = np.zeros_like(s.V); 
        S = np.ones(len(s.V))
        for i, p in enumerate(s.patches):
            o, k = s.ranges[i]
            if p.wrap:
                Q = np.concatenate([p.P[:, -2:-1], p.P, p.P[:, 1:2]], 1); du = Q[:, 2:] - Q[:, :-2]
            else:
                du = np.gradient(p.P, axis=1)
            dv = np.gradient(p.P, axis=0)
            for a, b in ((0, 1), (-1, -2)):
                if np.linalg.norm(du[a]).max() < 1e-7: du[a] = du[b]
            N = p.N; du = unit(du - N * np.sum(du * N, -1, keepdims=True))
            T[o:o + k] = du.reshape(-1, 3)
            S[o:o + k] = np.where(np.sum(np.cross(N, du) * dv, -1) < 0, -1, 1).ravel()
        lo = s.V.min(0); hi = s.V.max(0); ext = float((hi - lo).max())
        pos = np.round((s.V - lo) / ext * 65535).astype(np.uint16)
        nor = np.round(np.clip(s.N, -1, 1) * 127).astype(np.int8)
        tan = np.round(np.clip(np.concatenate([T, S[:, None]], 1), -1, 1) * 127).astype(np.int8)
        uv = np.round(np.clip(s.UV, 0, 1) * 65535).astype(np.uint16)
        w8 = np.round(s.W * 255).astype(np.int32); w8[:, 0] += 255 - w8.sum(1); w8 = np.clip(w8, 0, 255).astype(np.uint8)
        b8 = s.B.astype(np.uint8)
        idx = s.I.astype(np.uint32 if len(s.V) > 65535 else np.uint16)
        arrs = [('pos', pos), ('nor', nor), ('tan', tan), ('uv', uv), ('w', w8), ('b', b8), ('i', idx)]
        head = dict(name=s.name, n=len(s.V), t=len(s.I), few=s.lo, lo=[float(x) for x in lo], ext=ext, bones=s.bones, chains=s.chains, meta=s.meta, arr=[])
        blob = b''
        for n_, a in arrs:
            while len(blob) % 4: blob += b'\0'
            head['arr'].append([n_, str(a.dtype), len(blob), int(a.size), int(a.shape[1]) if a.ndim > 1 else 1]); blob += a.tobytes()
        h = json.dumps(head, separators=(',', ':')).encode()
        while (len(h) + 4) % 4: h += b' '
        raw = struct.pack('<I', len(h)) + h + blob
        open(f'{out}/mesh.bin', 'wb').write(zlib.compress(raw, 9))
        json.dump(dict(bones=s.bones, meta=s.meta), open(f'{out}/rig.json', 'w'), separators=(',', ':'))
        sz = {f: os.path.getsize(f'{out}/{f}') // 1024 for f in ('mesh.bin', 'a.webp', 'n.webp', 'm.webp')}
        print(f'  {len(s.V)} points, {len(s.I)} triangles, {len(s.bones)} bones, KB: {sz}')

    def build(s, out=None, size=2048, ao=True, samples=24):
        t = time.time()
        s.mesh(); s.pack(size); s.paint(size)
        t1 = time.time()
        if ao: s.ao(min(1024, size), samples)
        else: s.aotex = np.ones((64, 64), np.float32)
        s.export(out or f'{ROOT}/assets/f/{s.name}', size)
        print(f'  {s.name}: painted in {t1 - t:.0f}s, all in {time.time() - t:.0f}s')
