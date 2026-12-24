"""A stage: near things painted into one atlas with baked light, far things and sky rendered once into a wide painting."""
import sys, os, json, struct, zlib, time, math
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
from .model import Model, ROOT
from .gear import *
from .body import *

UP = v3(0, 1, 0)


def face(o, du, dv, nu=1, nv=1, disp=None):
    """A flat piece: corner o, along du, down dv. disp(U, V) -> metres outward (du x dv up to sign given by order)."""
    o, du, dv = map(lambda q: np.asarray(q, np.float64), (o, du, dv)); U, V = grid(nu, nv)
    P = o + U[..., None] * du + V[..., None] * dv
    if disp is not None: P = P + unit(np.cross(dv, du))[None, None] * np.asarray(disp(U, V))[..., None]
    return P


def slab(m, lo, hi, paint, sides='xXyYzZ', seg=None, dens=1.0, name='slab', part='set', bev=.0, **k):
    """A block by its corners; every wanted side is its own chart."""
    a, b = np.minimum(lo, hi), np.maximum(lo, hi); s = b - a; out = []
    F = dict(Z=((a[0], b[1], b[2]), (s[0], 0, 0), (0, -s[1], 0), (0, 0, 1)), z=((b[0], b[1], a[2]), (-s[0], 0, 0), (0, -s[1], 0), (0, 0, -1)), X=((b[0], b[1], b[2]), (0, 0, -s[2]), (0, -s[1], 0), (1, 0, 0)), x=((a[0], b[1], a[2]), (0, 0, s[2]), (0, -s[1], 0), (-1, 0, 0)), Y=((a[0], b[1], a[2]), (s[0], 0, 0), (0, 0, s[2]), (0, 1, 0)), y=((a[0], a[1], b[2]), (s[0], 0, 0), (0, 0, -s[2]), (0, -1, 0)))
    for q in sides:
        o, du, dv, n = F[q]; g = seg or .8; nu = max(1, int(np.linalg.norm(du) / g)); nv = max(1, int(np.linalg.norm(dv) / g))
        out.append(m.add(face(o, du, dv, nu, nv), paint, part, out=n, dens=dens, name=name, **k))
    return out


# ---------- walls and floors ----------
def ashlar(c, col, row=.34, brick=.66, seed=1, joint=.010, rough=.85, vary=.22, moss_=.0, streak=.35, bulge=.010, chip=1.0, tex=1.4):
    """Cut stone in courses: every block its own shade, soft worn edges, dark joints, water streaks."""
    wob = fbm(c.P, 3, 3, seed) * .012; y = c.y + wob; r = np.floor(y / row); x = c.x + rnd(r, seed) * brick + wob; i = np.floor(x / brick + (rnd(r, seed + 9) - .5) * .4); bx = x / brick + (rnd(r, seed + 9) - .5) * .4
    long_ = rnd(i * 17 + r * 131, seed + 4); fx = (bx - i) * brick; fy = y - r * row
    d = np.minimum(np.minimum(fx, brick - fx), np.minimum(fy, row - fy)); id_ = i * 57 + r * 113
    k = stone(c, col, seed=seed, rough=rough, chip=chip, scale=tex); sh = 1 + (rnd(id_, seed + 1) - .5) * 2 * vary; k.tint(sh.astype(np.float32), 1); w = (rnd(id_, seed + 2) - .5)
    k.col = np.clip(k.col * (1 + w[..., None] * np.array([.12, .02, -.10], np.float32)), 0, 1)
    e = ss(0, .045, d + fbm(c.P, 22, 3, seed + 6) * .012); k.h += e * bulge + (rnd(id_, seed + 3) - .5) * .008
    j = ss(joint * 1.3, joint * .5, d + fbm(c.P, 40, 2, seed + 7) * .004); k.over(M(c, shade(rgb('#2a2723'), 1 + .3 * fbm(c.P, 30, 3, seed + 8)), -.006, .95), j); k.tint(.6, ss(joint * 4, joint, d) * (1 - j) * .6)
    if streak: s = ss(.05, .7, fbm(np.stack([c.x * 5, c.y * .35, c.P[..., 2] * 3], -1), 1, 4, seed + 12)); k.tint(np.array([.55, .55, .52], np.float32), s * streak)
    if moss_: moss(k, c, moss_ * (ss(.03, 0, d) * .8 + ss(0, .6, fbm(c.P, 1.6, 4, seed + 13)) * .6), seed + 14)
    return k


def flags(c, col, size=.9, seed=1, joint=.012, vary=.20, rough=.8, moss_=.0, bulge=.007, wear=.5):
    """Paving slabs of uneven sizes, dished by centuries of feet."""
    row = size * .62; wob = fbm(c.P, 1.6, 3, seed) * .03; y = c.P[..., 2] + 100 + wob; r = np.floor(y / row); br = size * (.75 + .6 * rnd(r, seed + 3)); x = c.P[..., 0] + 100 + rnd(r, seed) * size + wob; i = np.floor(x / br); fx = x - i * br; fy = y - r * row
    sp = rnd(i * 31 + r * 77, seed + 5) > .66; half = sp & (fx > br * .5); fx = np.where(sp, np.where(half, fx - br * .5, fx), fx); bw = np.where(sp, br * .5, br); id_ = i * 57 + r * 113 + half * 29
    d = np.minimum(np.minimum(fx, bw - fx), np.minimum(fy, row - fy)); k = stone(c, col, seed=seed, rough=rough, scale=1.2)
    k.tint((1 + (rnd(id_, seed + 1) - .5) * 2 * vary).astype(np.float32), 1); w = rnd(id_, seed + 2) - .5; k.col = np.clip(k.col * (1 + w[..., None] * np.array([.10, .02, -.08], np.float32)), 0, 1)
    nx, ny = rnd(id_, seed + 7) - .5, rnd(id_, seed + 8) - .5; k.h += ss(0, .035, d + fbm(c.P, 26, 3, seed + 6) * .008) * bulge + (nx * (fx - bw / 2) + ny * (fy - row / 2)) * .018 * wear + rnd(id_, seed + 9) * .004
    j = ss(joint * 1.2, joint * .4, d + fbm(c.P, 34, 2, seed + 10) * .005); k.over(M(c, shade(rgb('#1f1d1a'), 1 + .4 * fbm(c.P, 30, 3, seed + 11)), -.008, .95), j); k.tint(.62, ss(joint * 4, joint, d) * (1 - j) * .6)
    cr = ss(.982, .998, 1 - np.abs(fbm(c.P, 1.3, 4, seed + 12))) * (rnd(id_, seed + 13) > .84); k.h -= cr * .006; k.tint(.4, cr)
    if moss_: moss(k, c, moss_ * (ss(.03, 0, d) + ss(0, .6, fbm(c.P, 1.1, 4, seed + 14)) * .5), seed + 15)
    return k


def tiles(c, col, w=.20, h=.24, seed=1, rough=.4, glaze=.0, vary=.3, moss_=0):
    """Rows of rounded roof tiles."""
    r = np.floor(c.y / h); x = c.x / w + (r % 2) * .5; i = np.floor(x); fx = x - i; fy = c.y / h - r; id_ = i * 57 + r * 113
    b = np.sqrt(np.clip(1 - (2 * fx - 1) ** 2 * .92, 0, 1)); k = stone(c, col, seed=seed, rough=rough, scale=3, chip=.5); k.tint((1 + (rnd(id_, seed) - .5) * 2 * vary).astype(np.float32), 1)
    k.h += b * .020 + fy * .016; k.tint((.45 + .6 * b).astype(np.float32), 1); k.tint(.35, ss(.10, 0, fy) * .9); k.tint(1.2, ss(.86, .97, fy) * .5); k.rough[:] = np.clip(k.rough - glaze, .1, 1)
    if moss_: moss(k, c, moss_ * ss(-.2, .5, fbm(c.P, 2, 4, seed + 3)) * (1 - b * .5), seed + 4)
    return k


def planks(c, col='#6b4d33', w=.18, seed=1, gap=.006, axis='v', nails=True, **kw):
    """Boards side by side. axis v: boards run down the chart."""
    a, b = (c.x, c.y) if axis == 'v' else (c.y, c.x); i = np.floor(a / w); f = a - i * w; d = np.minimum(f, w - f); c2 = type('C', (), {})(); c2.__dict__.update(c.__dict__); c2.x = c.x + (rnd(i, seed) * 9 if axis == 'v' else 0); c2.y = c.y + (rnd(i, seed) * 9 if axis != 'v' else rnd(i, seed + 5) * 7)
    c2.P = c.P + np.stack([rnd(i, seed + 1) * 9, rnd(i, seed + 2) * 9, rnd(i, seed + 3) * 9], -1); k = wood(c2, col, seed=seed, along=axis, **kw); k.tint((.74 + .5 * rnd(i, seed + 4)).astype(np.float32), 1)
    k.h += ss(0, .014, d) * .005 + rnd(i, seed + 6) * .004; k.over(M(c, rgb('#120d09'), -.012, .95), ss(gap, gap * .4, d))
    if nails:
        q = b / .9 + rnd(i, seed + 7) * .1; t = np.abs(q - np.round(q)) * .9; n = np.minimum(np.hypot(f - w * .25, t), np.hypot(f - w * .75, t)); k.over(iron(c, '#4a4643', .5, .5, seed), ss(.0085, .006, n), .002)
    return k


def mudground(c, col='#4a3826', seed=1, wet=.5):
    big = fbm(c.P, .9, 5, seed); mid = fbm(c.P, 4.2, 5, seed + 1); fine = fbm(c.P, 34, 4, seed + 2); h = big * .05 + mid * .018 + fine * .003; k = .9 + mid * .28 + fine * .2; m = M(c, shade(rgb(col), k), h, .9 - .4 * wet * ss(.1, -.4, big + mid * .5)); m.paint(rgb('#241a11'), ss(.05, -.45, big + mid * .6) * .7); f1, _, cid = voronoi(c.P, 9, seed + 3); p = ss(.26, .16, f1) * (cid > .72); m.over(stone(c, '#7a7266', seed + 4, scale=3), p, .008); return m


def drape(fn, nu, nv, t=.012): return panel(fn, nu, nv, t)


BEND = 1.3; MIDLAT = .18
def unbend(back, w, h):
    """Which way each column and row of the stored far view looks."""
    l0, l1, a0, a1 = back; u = (np.arange(w) + .5) / w * 2 - 1; lo = np.tan(u * math.atan(l1 * BEND)) / BEND; t0, t1 = math.atan((a0 - MIDLAT) * BEND), math.atan((a1 - MIDLAT) * BEND); v = 1 - (np.arange(h) + .5) / h; return lo.astype(np.float64), (np.tan(t0 + v * (t1 - t0)) / BEND + MIDLAT).astype(np.float64)

def saveback(P, f):
    """Dark hills and skies break into squares when squeezed: a breath of grain, and more bytes the darker it is."""
    v = np.clip(P, 0, 1) ** (1 / 2.2); g = np.random.default_rng(1).normal(size=v.shape[:2] + (1,)); v = v + g * .0045; Image.fromarray((np.clip(v, 0, 1) * 255 + .5).astype(np.uint8)).save(f, quality=94 if np.median(v) < .30 else 90, method=5)

class Stage(Model):
    """near: patches (part name in place of a bone); far: patches only the big painting sees."""
    def __init__(s, name, half=6.0, cen=(0, 1.25, 1.2)):
        super().__init__(name); s.half = half; s.cen = cen; s.far = Model(name + '-far'); s.lamps = []; s.partinfo = {}; s.sky = lambda d: np.zeros(d.shape, np.float32); s.world = (.02, .03, .05); s.sun = None; s.fog = None; s.lk = 1.0; s.back = (-1.75, 1.75, -.42, .85); s.farlamps = []; s.lv = []

    def add(s, P, paint, part='set', wind=None, **k):
        thin = k.pop('thin', 0); p = Model.add(s, P, paint, part, **k); p.windf = wind; p.thin = thin; return p

    def lamp(s, p, col, power, r=.08, far=False): (s.farlamps if far else s.lamps).append((tuple(p), tuple(col), float(power), float(r)))

    # ---- geometry without bones
    # clouds of real leaves for the far view: each leaf is a small folded blade of its own colour
    def leaf(s, p, r, n, size, cols, seed=1, kind='leaf', shell=.62, gap=.35, up=.25):
        g = np.random.default_rng(seed); d = unit(g.normal(size=(n, 3))); p = np.asarray(p, float); r = np.asarray(r, float) * np.ones(3); q = d * r; lump = fbm((q + p).astype(np.float32), 1.6 / max(r.mean(), .3), 4, seed)[:, None]; k = (shell + (1 - shell) * g.random((n, 1)) ** .5) * (1 + lump * .9); C = p + q * k; keep = fbm(C.astype(np.float32), 2.4 / max(r.mean(), .3), 3, seed + 5) > gap - .5 - .2; C, d, k = C[keep], d[keep], k[keep]; n = len(C); N = unit(d + v3(0, up, 0) + g.normal(size=(n, 3)) * .55); T = unit(np.cross(N, g.normal(size=(n, 3)))); B = np.cross(N, T); sz = size * (.6 + .8 * g.random((n, 1)))
        L_, W_ = dict(leaf=(1.0, .42), needle=(1.5, .16), blade=(2.2, .10), round=(.8, .62))[kind]; V = np.stack([C - B * sz * L_, C + T * sz * W_ + N * sz * .10, C + B * sz * L_ - N * sz * .22, C - T * sz * W_ + N * sz * .10], 1); c = np.stack([rgb(x) if isinstance(x, str) else np.asarray(x) for x in cols]); c = c[g.integers(0, len(c), n)] * (.55 + .75 * g.random((n, 1))) * (.55 + .45 * np.clip((k - .4) / .6, 0, 1)); s.lv.append((V, unit(N * .55 + d), c))
    def mesh(s):
        s.bi = {}; keep = [p.bone for p in s.patches]
        for p in s.patches: p.bone = 'x'
        s.bi['x'] = 0; Model.mesh(s)
        for p, b in zip(s.patches, keep): p.bone = b

    def _scene(s, near=True, far=True, tex=True):
        import bpy
        bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = False; sc.render.threads_mode = 'AUTO'
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (*s.world, 1); bg.inputs[1].default_value = 1
        obs = []
        for m, on in ((s, near), (s.far, far)):
            if not on or not m.patches: continue
            T = m.tex; n = T['col'].shape[0]
            def img(nm, a, cs):
                im = bpy.data.images.new(nm, n, n, float_buffer=False, alpha=False); im.colorspace_settings.name = cs; px = np.ones((n, n, 4), np.float32); px[..., :a.shape[-1]] = a[::-1]; im.pixels.foreach_set(px.ravel()); return im
            me = bpy.data.meshes.new('m'); B = m.V @ np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float); me.from_pydata(B.tolist(), [], m.I.tolist()); uv = me.uv_layers.new(name='a'); li = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', li); q = m.UV[li].copy(); q[:, 1] = 1 - q[:, 1]; uv.data.foreach_set('uv', q.astype(np.float32).ravel()); me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
            ob = bpy.data.objects.new('near' if m is s else 'far', me); sc.collection.objects.link(ob); mt = bpy.data.materials.new('mt'); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes.get('Principled BSDF')
            a = nt.nodes.new('ShaderNodeTexImage'); a.image = img('a', T['col'], 'sRGB'); nt.links.new(a.outputs[0], bs.inputs['Base Color']); r = nt.nodes.new('ShaderNodeTexImage'); r.image = img('r', np.stack([T['rough'], T['metal'], T['glow']], -1), 'Non-Color'); sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(r.outputs[0], sp.inputs[0]); nt.links.new(sp.outputs[0], bs.inputs['Roughness']); nt.links.new(sp.outputs[1], bs.inputs['Metallic'])
            nt.links.new(a.outputs[0], bs.inputs['Emission Color']); mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = s.meta.get('emit', 4.0); nt.links.new(sp.outputs[2], mu.inputs[0]); nt.links.new(mu.outputs[0], bs.inputs['Emission Strength'])
            nn = T['nrm']; l = np.sqrt(nn[..., 0] ** 2 + nn[..., 1] ** 2 + 1); nm = nt.nodes.new('ShaderNodeTexImage'); nm.image = img('n', np.stack([nn[..., 0] / l * .5 + .5, -nn[..., 1] / l * .5 + .5, 1 / l * .5 + .5], -1), 'Non-Color'); nq = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(nm.outputs[0], nq.inputs['Color']); nt.links.new(nq.outputs[0], bs.inputs['Normal']); me.materials.append(mt); obs.append(ob)
        if far and s.lv:
            V = np.concatenate([a.reshape(-1, 3) for a, _, _ in s.lv]); N = np.repeat(np.concatenate([b for _, b, _ in s.lv]), 4, 0); C = np.repeat(np.concatenate([c for _, _, c in s.lv]), 4, 0); X = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float); n = len(V) // 4; me = bpy.data.meshes.new('lv'); me.vertices.add(n * 4); me.vertices.foreach_set('co', (V @ X).astype(np.float32).ravel()); me.loops.add(n * 4); me.loops.foreach_set('vertex_index', np.arange(n * 4, dtype=np.int32)); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(n, dtype=np.int32) * 4); me.update(calc_edges=True)
            a = me.attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([np.clip(C, 0, 1), np.ones((n * 4, 1))], 1).astype(np.float32).ravel()); a = me.attributes.new('nn', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', (N @ X).astype(np.float32).ravel()); ob = bpy.data.objects.new('leaves', me); sc.collection.objects.link(ob); mt = bpy.data.materials.new('lm'); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'c'; an = nt.nodes.new('ShaderNodeAttribute'); an.attribute_name = 'nn'; pb = nt.nodes.new('ShaderNodeBsdfPrincipled'); pb.inputs['Roughness'].default_value = .55; tr = nt.nodes.new('ShaderNodeBsdfTranslucent'); mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .38; o = nt.nodes.new('ShaderNodeOutputMaterial')
            for x, y in ((at.outputs['Color'], pb.inputs['Base Color']), (at.outputs['Color'], tr.inputs['Color']), (an.outputs['Vector'], pb.inputs['Normal']), (pb.outputs[0], mx.inputs[1]), (tr.outputs[0], mx.inputs[2]), (mx.outputs[0], o.inputs[0])): nt.links.new(x, y)
            me.materials.append(mt)
        def light(p, col, pw, r, kind='POINT'):
            l = bpy.data.lights.new('l', kind); l.energy = pw; l.color = col; l.shadow_soft_size = r; o = bpy.data.objects.new('l', l); o.location = (p[0], -p[2], p[1]); sc.collection.objects.link(o); return o
        for L in s.lamps + (s.farlamps if far else []): light(*L)
        if s.sun:
            d, col, pw, ang = s.sun; l = bpy.data.lights.new('sun', 'SUN'); l.energy = pw; l.color = col; l.angle = ang; o = bpy.data.objects.new('sun', l); import mathutils; dv = unit(np.asarray(d, float)); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = mathutils.Vector((dv[0], -dv[2], dv[1])).to_track_quat('Z', 'Y'); sc.collection.objects.link(o)
        return bpy, sc, obs

    def bake(s, res=1536, samples=96):
        bpy, sc, obs = s._scene(near=True, far=False); ob = obs[0]; sc.cycles.samples = samples; sc.cycles.max_bounces = 3; sc.cycles.diffuse_bounces = 3; sc.cycles.sample_clamp_indirect = 4
        im = bpy.data.images.new('lm', res, res, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; nt = ob.data.materials[0].node_tree; nd = nt.nodes.new('ShaderNodeTexImage'); nd.image = im; nt.nodes.active = nd
        for l in list(nt.links):   # smooth faces for the light, bumps come later
            if l.to_socket.name == 'Normal': nt.links.remove(l)
        ob.select_set(True); bpy.context.view_layer.objects.active = ob; sc.render.bake.margin = 3; sc.render.bake.use_pass_direct = True; sc.render.bake.use_pass_indirect = True; sc.render.bake.use_pass_color = False
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}); px = np.empty(res * res * 4, np.float32); im.pixels.foreach_get(px); L = px.reshape(res, res, 4)[::-1, :, :3].copy()
        # quiet the grain inside each chart
        size = s.tex['col'].shape[0]; k = res / size; out = L.copy()
        for p, (x, y), (w, h) in zip(s.patches, s.places, s.sizes):
            x0, y0, x1, y1 = int(x * k), int(y * k), int(np.ceil((x + w) * k)), int(np.ceil((y + h) * k)); a = L[y0:y1, x0:x1]
            if a.size == 0: continue
            med = np.percentile(a.sum(-1), 99.7); f = np.minimum(1, med / (a.sum(-1) + 1e-6)); a = a * f[..., None]; b = np.stack([gaussian_filter(a[..., q], 1.3, mode='nearest') for q in range(3)], -1)
            if getattr(p, 'thin', 0): b = b * .85 + p.thin * b[:, ::-1] * np.array([1.0, .84, .62], np.float32)      # thin cloth: some of the light on its other side comes through
            out[y0:y1, x0:x1] = b
            pad = 2; yy0, xx0 = max(0, y0 - pad), max(0, x0 - pad); yy1, xx1 = min(res, y1 + pad), min(res, x1 + pad); iy = np.clip(np.arange(yy0, yy1), y0, y1 - 1); ix = np.clip(np.arange(xx0, xx1), x0, x1 - 1); out[yy0:yy1, xx0:xx1] = out[iy][:, ix]
        s.light = out; s.lk = float(np.percentile(out.max(-1)[out.max(-1) > 0], 99.6)); print(f'   light: brightest {s.lk:.2f}, middle {np.median(out):.3f}')

    def pano(s, path_w=3072, samples=48, env=True):
        bpy, sc, obs = s._scene(); cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (s.cen[0], -s.cen[2], s.cen[1]); cam.rotation_euler = (math.pi / 2, 0, 0); cd.type = 'PANO'; h = cd if hasattr(cd, 'panorama_type') else cd.cycles; h.panorama_type = 'EQUIRECTANGULAR'; cd.clip_end = 3000
        sc.render.film_transparent = True; sc.cycles.max_bounces = 4; sc.cycles.sample_clamp_indirect = 6; sc.view_settings.view_transform = 'Raw'; sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'; sc.render.image_settings.color_mode = 'RGBA'
        def shoot(l0, l1, a0, a1, w, hh, spp, dn=True):
            h.longitude_min, h.longitude_max, h.latitude_min, h.latitude_max = l0, l1, a0, a1; sc.render.resolution_x, sc.render.resolution_y = w, hh; sc.cycles.samples = spp; sc.cycles.use_denoising = dn; f = f'/tmp/_pano_{s.name}.exr'; sc.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; px = np.empty(w * hh * 4, np.float32); im.pixels.foreach_get(px); bpy.data.images.remove(im); return px.reshape(hh, w, 4)[::-1].copy()
        def dirs(l0, l1, a0, a1, w, hh):
            lo = l0 + (l1 - l0) * (np.arange(w) + .5) / w; la = a1 - (a1 - a0) * (np.arange(hh) + .5) / hh; lo, la = np.meshgrid(lo, la); return np.stack([np.sin(lo) * np.cos(la), np.sin(la), -np.cos(lo) * np.cos(la)], -1).astype(np.float32)
        near = bpy.data.objects.get('near')
        if env:
            a = shoot(-math.pi, math.pi, -math.pi / 2, math.pi / 2, 256, 128, 64); d = dirs(-math.pi, math.pi, -math.pi / 2, math.pi / 2, 256, 128); E = a[..., :3] + s.sky(d) * (1 - a[..., 3:]); E = np.roll(E, -64, 1); s.envk = float(np.percentile(E.max(-1), 99.5)); s.envim = np.clip(E / s.envk, 0, 1)
        near and near.__setattr__('hide_render', True); l0, l1, a0, a1 = s.back
        fo = bpy.data.objects.get('far'); lv = bpy.data.objects.get('leaves'); m0 = fo.data.materials[0]; m1 = lv and lv.data.materials[0]
        dm = bpy.data.materials.new('dist'); dm.use_nodes = True; nt = dm.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); cdn = nt.nodes.new('ShaderNodeCameraData'); nt.links.new(cdn.outputs['View Distance'], e.inputs['Strength']); nt.links.new(e.outputs[0], o.inputs[0])
        def view(l0, l1, a0, a1, w, hh):
            fo.data.materials[0] = m0; lv and lv.data.materials.__setitem__(0, m1); a = shoot(l0, l1, a0, a1, w, hh, samples); d = dirs(l0, l1, a0, a1, w, hh)
            fo.data.materials[0] = dm; lv and lv.data.materials.__setitem__(0, dm); z = shoot(l0, l1, a0, a1, w // 2, hh // 2, 4, False)[..., 0]; z = np.asarray(Image.fromarray(z).resize((w, hh), Image.BILINEAR))      # distance, for haze
            c = a[..., :3]; al = a[..., 3:]; sky = s.sky(d)
            if s.fog: fc, k0, k1 = s.fog; f = 1 - np.exp(-np.maximum(z - k0, 0) * k1); f = np.clip(f, 0, .97)[..., None]; hz = fc(d) if callable(fc) else np.asarray(fc, np.float32); c = c * (1 - f) + hz * f * al
            c = c + sky * (1 - al); return (s.post(c, np.where(al[..., 0] > .5, z, 400.0), d) if getattr(s, 'post', None) else c).astype(np.float32)
        # the middle, which the fight looks at, gets twice the points: the picture is stored bent (panUV in shaders.js bends it back)
        W, H_ = path_w, path_w // 2; lo, la = unbend(s.back, W, H_); k = W / 3072
        def pick(P, box, w, hh): x = (lo - box[0]) / (box[1] - box[0]) * w - .5; y = (box[3] - la) / (box[3] - box[2]) * hh - .5; Y, X = np.meshgrid(y, x, indexing='ij'); return np.stack([map_coordinates(P[..., q], [Y, X], order=3, mode='nearest', prefilter=False) if False else map_coordinates(P[..., q], [Y, X], order=1, mode='nearest') for q in range(3)], -1)
        w0, h0 = int(2600 * k), int(2600 * k * (a1 - a0) / (l1 - l0)); wide = view(l0, l1, a0, a1, w0, h0); out = pick(wide, (l0, l1, a0, a1), w0, h0)
        bx = (-.95, .95, -.12, .56); w1, h1 = int(3400 * k), int(3400 * k * (bx[3] - bx[2]) / (bx[1] - bx[0])); mid = view(*bx, w1, h1); mm = pick(mid, bx, w1, h1)
        f = lambda v, a, b, e: np.clip(np.minimum(v - a, b - v) / e, 0, 1); m = (f(la, bx[2], bx[3], .05)[:, None] * f(lo, bx[0], bx[1], .06)[None])[..., None]; s.pan = np.clip(out * (1 - m) + mm * m, 0, None)

    def write(s, res=1536, q=(82, 84)):
        out = f'{ROOT}/assets/s/{s.name}'; os.makedirs(out, exist_ok=True); T = s.tex; n = T['nrm']; l = np.sqrt(n[..., 0] ** 2 + n[..., 1] ** 2 + 1); size = T['col'].shape[0]
        Image.fromarray((np.clip(T['col'], 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/a_a.webp', quality=q[0], method=5); Image.fromarray((np.clip(np.stack([n[..., 0] / l * .5 + .5, n[..., 1] / l * .5 + .5, T['rough']], -1), 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/a_n.webp', quality=q[1], method=5)
        L = np.sqrt(np.clip(s.light / s.lk, 0, 1)); r = L.shape[0]; g = np.asarray(Image.fromarray(np.clip(T['glow'], 0, 1)).resize((r, r), Image.BOX)); A = np.where(g > .02, .5 * (1 - g) * .98, 1.0); Image.fromarray((np.concatenate([L, A[..., None]], -1) * 255 + .5).astype(np.uint8)).save(f'{out}/a_l.webp', quality=86, method=5, exact=True)
        if s.pan is None: j = json.load(open(f'{out}/stage.json')); s.bk, s.envk, s.back = j['bk'], j['envk'], j['back'] # STEPS=n: the far view stays as it was painted
        else: P = s.pan; bk = float(np.percentile(P.max(-1), getattr(s, 'pk', 99.7))); s.bk = max(bk, .05); saveback(P / s.bk, f'{out}/back.webp'); Image.fromarray((s.envim ** (1 / 2.2) * 255 + .5).astype(np.uint8)).save(f'{out}/env.webp', quality=88, method=5)
        # mesh, sorted by part so each part is one run of triangles
        Tn = np.zeros_like(s.V); S = np.ones(len(s.V)); wind = np.zeros(len(s.V)); parts = {}; tri_patch = s.Vpatch[s.I[:, 0]]
        for i, p in enumerate(s.patches):
            o, k = s.ranges[i]; Q = p.P; du = np.concatenate([Q[:, -2:-1], Q, Q[:, 1:2]], 1); du = du[:, 2:] - du[:, :-2] if p.wrap else np.gradient(Q, axis=1); dv = np.gradient(Q, axis=0); 
            for a, b in ((0, 1), (-1, -2)):
                if np.linalg.norm(du[a]).max() < 1e-7: du[a] = du[b]
            N = p.N; du = unit(du - N * np.sum(du * N, -1, keepdims=True)); Tn[o:o + k] = du.reshape(-1, 3); S[o:o + k] = np.where(np.sum(np.cross(N, du) * dv, -1) < 0, -1, 1).ravel(); parts.setdefault(p.bone, []).append(i)
            if p.windf is not None: U, V = np.meshgrid(np.asarray(p.pu) if p.pu is not None else np.linspace(0, 1, p.nu + 1), np.linspace(0, 1, p.nv + 1)); wind[o:o + k] = p.windf(U, V).ravel()
        I = []; plist = []; off = 0
        for nm, ids in parts.items(): t = s.I[np.isin(tri_patch, ids)]; I.append(t); plist.append(dict(name=nm, o=off * 3, n=len(t) * 3, atlas='a_', **s.partinfo.get(nm, {}))); off += len(t)
        I = np.concatenate(I); lo, hi = s.V.min(0), s.V.max(0); ext = float((hi - lo).max()); arrs = [('pos', np.round((s.V - lo) / ext * 65535).astype(np.uint16)), ('nor', np.round(np.clip(s.N, -1, 1) * 127).astype(np.int8)), ('tan', np.round(np.clip(np.concatenate([Tn, S[:, None]], 1), -1, 1) * 127).astype(np.int8)), ('uv', np.round(np.clip(s.UV, 0, 1) * 65535).astype(np.uint16)), ('m', np.round(np.clip(np.stack([wind, wind * 0], 1), 0, 1) * 255).astype(np.uint8)), ('i', I.astype(np.uint32))]
        head = dict(name=s.name, lo=[float(x) for x in lo], ext=ext, parts=plist, atlases=['a_'], arr=[]); blob = b''
        for n_, a in arrs:
            while len(blob) % 4: blob += b'\0'
            head['arr'].append([n_, str(a.dtype), len(blob), int(a.size), int(a.shape[1]) if a.ndim > 1 else 1]); blob += a.tobytes()
        h = json.dumps(head, separators=(',', ':')).encode()
        while (len(h) + 4) % 4: h += b' '
        open(f'{out}/mesh.bin', 'wb').write(zlib.compress(struct.pack('<I', len(h)) + h + blob, 9)); json.dump(dict(lk=s.lk, bk=s.bk, envk=s.envk, back=s.back, cen=s.cen, **{k: v for k, v in s.meta.items() if k != 'emit'}), open(f'{out}/stage.json', 'w'))
        print('  ', s.name, len(s.V), 'points', len(s.I), 'triangles, KB', {f: os.path.getsize(f'{out}/{f}') // 1024 for f in os.listdir(out)})

    def build(s, size=3072, farsize=2048, res=1536, samples=None, pano=None, steps='blpw'):
        t = time.time(); q = float(os.environ.get('Q', 1)); only = os.environ.get('STEPS') == 'p'
        if only:
            f = s.far
            for p in f.patches: f.bi = {'x': 0}; p.bone = 'x'
            Model.mesh(f); f.pack(int(farsize * (1 if q >= 1 else .5))); Model.paint(f, int(farsize * (1 if q >= 1 else .5))); keep, s.patches = s.patches, []; s.pano(int((pano or 3072) * (1 if q >= 1 else .5)), max(6, int(48 * q)), env=False); out = f'{ROOT}/assets/s/{s.name}'; P = s.pan; s.bk = max(float(np.percentile(P.max(-1), getattr(s, 'pk', 99.7))), .05); saveback(P / s.bk, os.environ.get('OUT') or f'{out}/back.webp')
            if not os.environ.get('OUT'): j = json.load(open(f'{out}/stage.json')); j['bk'] = s.bk; json.dump(j, open(f'{out}/stage.json', 'w'))
            print('   far view only,', len(s.lv) and sum(len(a) for a, _, _ in s.lv), f'leaves, {time.time() - t:.0f}s'); return
        size = int(size * (1 if q >= 1 else .5)); s.mesh(); s.pack(size); Model.paint(s, size)
        if s.far.patches:
            f = s.far
            for p in f.patches: f.bi = {'x': 0}; p.bone = 'x'
            Model.mesh(f); f.pack(int(farsize * (1 if q >= 1 else .5))); Model.paint(f, int(farsize * (1 if q >= 1 else .5)))
        t1 = time.time(); s.bake(int(res * (1 if q >= 1 else .5)), int((samples or 96) * q) or 8); t2 = time.time(); s.pan = None; near = os.environ.get('STEPS') == 'n'; near or s.pano(int((pano or 3072) * (1 if q >= 1 else .5)), max(6, int(48 * q))); t3 = time.time(); s.write(); print(f'   painted {t1 - t:.0f}s, light {t2 - t1:.0f}s, far view {t3 - t2:.0f}s')


# ---------- sky helpers: d is a field of directions ----------
def dome(d, top, mid, low, y0=.0, y1=.7):
    y = d[..., 1:2]; k = np.clip((y - y0) / (y1 - y0), 0, 1); return np.where(y < y0, np.asarray(low, np.float32), np.asarray(mid, np.float32) * (1 - k ** .7) + np.asarray(top, np.float32) * k ** .7).astype(np.float32)
def clouds(d, scale=3.0, seed=1, stretch=3.0, warp=.6):
    """Layered cloud thickness 0..1 for directions d (flat ceiling seen from below near the horizon)."""
    y = np.abs(d[..., 1]) + .16; P = np.stack([d[..., 0] / y * scale * .33, d[..., 2] / y * scale * .33, d[..., 0] * 0 + seed], -1); w = fbm(P * .7, 1, 3, seed + 5); return fbm(P + warp * w[..., None], 1, 7, seed) * .5 + .5


# ---------- things more than one place needs ----------
def _flame(s, p, h, group=0): s.meta.setdefault('flames', []).append([round(float(q), 3) for q in p] + [round(float(h), 3), group])
Stage.flame = _flame

def wax(c, col='#dccba0', seed=1):
    k = plain(c, col, .38); n = fbm(c.P, 30, 3, seed); k.tint((.86 + .3 * n).astype(np.float32), 1); k.h += fbm(np.stack([c.P[..., 0] * 60, c.P[..., 1] * 7, c.P[..., 2] * 60], -1), 1, 3, seed + 1) * .004; k.glow += .22 * ss(.35, 0, c.v); k.paint(rgb('#ffd890'), ss(.4, 0, c.v) * .5); return k

def candle(s, x, y, z, h=.22, r=.026, seed=1, lit=True, part='set', group=0, pool=True):
    """A thick candle with runs of wax, standing in what has already melted."""
    g = np.random.default_rng(seed); a = g.uniform(0, 6)
    def wob(U, V): return r * (.10 * np.sin(U * TAU * 3 + a) + .16 * np.clip(np.sin(U * TAU * 5 + a * 2), 0, 1) * (V > .3) * (1 - V))
    s.add(lathe([(0, h - .012), (r * .55, h - .014), (r * .92, h), (r, h * .94), (r * 1.03, h * .6), (r * 1.1, h * .25), (r * 1.35, .012), (r * 1.5, 0)], 10, 10, c=(x, y, z)), lambda c: wax(c, seed=seed), part, wrap=True, dens=1.0)
    if pool: s.add(ball((x + r * .3, y + .004, z + r * .4), (r * 3.0, .010, r * 2.6), 12, 4), lambda c: wax(c, '#cbb78a', seed=seed + 3), part, wrap=True, dens=.6)
    s.add(loft([(x, y + h - .015, z), (x + .002, y + h + .014, z)], .0022, nu=4, nv=1), lambda c: plain(c, '#120d0a', .9), part, wrap=True, dens=.4)
    if lit: s.flame((x, y + h + .006, z), .085 + r * .9, group)

def brick(c, col='#5a4a3c', seed=1, w=.26, h=.085, mortar='#2a2620', vary=.30, soot=.3):
    k = ashlar(c, col, h, w, seed, joint=.007, vary=vary, streak=soot, bulge=.006, rough=.9); return k

def logs(s, x0, x1, y, z, r, part='set', seed=1, n=1, col='#5f452c', dens=.9, axis='x', ends=True):
    """A felled trunk lying along x: bark, knots, sawn ends with rings."""
    def bark(c):
        k = wood(c, col, seed=seed, along='u' if False else 'v', wear=.2); p = np.stack([c.P[..., 0] * 2.2, c.P[..., 1] * 14, c.P[..., 2] * 14], -1); b = fbm(p, 1, 5, seed + 2, ridged=True); k.h += b * .018; k.tint((.62 + .62 * b).astype(np.float32), 1); k.paint(rgb('#8d6b45'), ss(.55, .8, fbm(c.P, 1.7, 4, seed + 4)) * .5); return moss(k, c, .35 * ss(.1, .9, c.N[..., 1]), seed + 5)
    def end(c): d = np.hypot(c.P[..., 1] - y, c.P[..., 2] - z); k = plain(c, '#b58a57', .8); q = .5 + .5 * np.sin(d * 210 + 5 * fbm(c.P, 9, 3, seed)); k.tint((.68 + .4 * q).astype(np.float32), 1); k.h -= q * .002; k.over(M(c, rgb('#3c2a1a'), 0, .9), ss(r * .86, r * .93, d)); cr = ss(.05, .0, np.abs(np.sin(np.arctan2(c.P[..., 1] - y, c.P[..., 2] - z) * 2.5 + seed))) * ss(0, r * .8, d); k.h -= cr * .006; k.tint(.4, cr * .8); return k
    L = x1 - x0; pts = [(x0 + L * t, y + .012 * np.sin(t * 9 + seed), z + .014 * np.sin(t * 7 + seed * 2)) for t in (0, .33, .66, 1)]; s.add(loft(pts, [(0, r), (.4, r * 1.04), (1, r * .95)], nu=12, nv=max(3, int(L * 2.2))), bark, part, wrap=True, dens=dens)
    if ends:
        for x, sg in ((x0, -1), (x1, 1)): s.add(ball((x, y, z), (.012, r, r), 12, 6) if False else np.array([[(x + sg * .004, y + q * r * np.cos(a), z + q * r * np.sin(a)) for a in np.linspace(0, TAU, 13)] for q in (1.0, .5, .01)]), end, part, out=(sg, 0, 0), dens=.8)

def grass(c, col='#4f6b34', tip='#93a45a', seed=1):
    k = plain(c, col, .7); k.paint(rgb(tip), ss(.35, .0, c.v) * .8); k.paint(rgb('#2a2a18'), ss(.7, 1, c.v) * .7); k.tint((.8 + .4 * rnd(np.floor(c.P[..., 0] * 40), seed)).astype(np.float32), 1); k.h += ss(.5, 0, np.abs(c.u - .5)) * .002; return k

def reeds(m, x, y, z, n, h, spread, part='cloth', seed=1, col='#53663a', tip='#9a9a58', w=.016, plume=0.0, lean=.18, wind=True, dens=.55):
    """A clump of blades, each its own curve."""
    g = np.random.default_rng(seed)
    for i in range(n):
        a = g.uniform(0, TAU); r = np.sqrt(g.random()) * spread; b = v3(x + np.cos(a) * r, y, z + np.sin(a) * r * .5); H = h * g.uniform(.55, 1.1); L = v3(g.normal() * lean, 0, g.normal() * lean * .6) * H; ww = w * g.uniform(.7, 1.3); f = g.uniform(-.5, .5); side = v3(np.cos(f), 0, np.sin(f)); t = np.linspace(1, 0, 6)
        P = np.array([[b + v3(0, H * q * (1 - .12 * q * q), 0) + L * q * q + side * s_ * ww * (.25 + .75 * (1 - q) ** .6) for s_ in (-.5, .5)] for q in t]); k = dict(wind=lambda U, V: np.clip(1 - V, 0, 1) ** 1.7 * .5) if wind and isinstance(m, Stage) else {}
        m.add(P, (lambda j: lambda c: grass(c, col, tip, j))(i + seed), part, out=(0, .2, 1), dens=dens, **k)
        if plume and g.random() < plume: e = b + v3(0, H * .88, 0) + L; m.add(loft([e, e + v3(0, .09, 0) + L * .06, e + v3(0, .19, 0) + L * .14], [(0, .010), (.5, .017), (1, .008)], nu=6, nv=4, capa=.004, capb=.004), lambda c: fur(c, rgb('#5b4026'), rgb('#8c6a42'), .02, 5), part, wrap=True, dens=.6, **k)

def strands(m, x, y, z, n, L, spread, part='cloth', seed=1, col='#4d6038', tip='#8c9a55', w=.045, wind=True, dens=.42, step=.045, fall=.9):
    """Hanging branches with leaves in pairs."""
    g = np.random.default_rng(seed)
    for i in range(n):
        a = v3(x + g.uniform(-1, 1) * spread, y + g.uniform(-.2, .2), z + g.uniform(-.35, .35)); l = L * g.uniform(.55, 1.1); N = max(4, int(l / step)); q = np.linspace(0, 1, N + 1); ph = g.uniform(0, 6); cx = a[0] + .07 * np.sin(q * 5 + ph) * q; cy = a[1] - q * l; tw = g.uniform(-.7, .7); alt = np.where(np.arange(N + 1) % 2 == 0, 1.0, .12) * w * (1 - .55 * q) * np.clip(q * 8, .1, 1)
        rows = [[(cx[j] - np.cos(tw) * alt[j], cy[j] - alt[j] * fall, a[2] - np.sin(tw) * alt[j]), (cx[j], cy[j], a[2] + .006), (cx[j] + np.cos(tw) * alt[(j + 1) % (N + 1)], cy[j] - alt[(j + 1) % (N + 1)] * fall, a[2] + np.sin(tw) * alt[(j + 1) % (N + 1)])] for j in range(N + 1)]
        k = dict(wind=lambda U, V: np.clip(V, 0, 1) ** 1.2 * .55) if wind and isinstance(m, Stage) else {}
        m.add(np.array(rows, float), (lambda j: lambda c: (lambda k_: (k_.paint(rgb(tip), ss(-.2, .5, fbm(c.P, 9, 3, j)) * .7), k_.paint(rgb('#2f2818'), ss(.06, .03, np.abs(c.u - .5))), k_)[2])(plain(c, col, .65)))(i + seed), part, out=(0, 0, 1), dens=dens, **k)

def boulder(m, x, y, z, r, seed=1, col='#5d5a52', part='set', green=.35, dens=.6, nu=22, nv=16):
    def d(P, D): p = P.astype(np.float32); n = fbm(p, 1.1 / max(r), 5, seed) * .42 + (1 - np.abs(fbm(p, .8 / max(r), 4, seed + 1))) * .22; return P + D * (n * np.mean(r))[..., None]
    m.add(ball((x, y, z), r, nu, nv, d), lambda c: moss(stone(c, col, seed=seed, scale=1.5), c, green * ss(.0, .8, c.N[..., 1]), seed + 2), part, wrap=True, dens=dens)

def hiproof(m, x, y0, y1, z, r0, r1, paint, part='x', lift=.5, dens=.6, n=12, under=None, curl=1.7, sq=1.0):
    """Four curved slopes with corners that sweep up."""
    for k in range(4):
        a = k * PI / 2; d = v3(np.sin(a), 0, np.cos(a)); t = v3(np.cos(a), 0, -np.sin(a)); U, V = grid(n, 7); u = U * 2 - 1; R = r1 + (r0 - r1) * V; sx, sz = (1, sq)
        P = v3(x, 0, z) + (d * R[..., None] + t * (u * R)[..., None]) * v3(sx, 0, sz) + v3(0, 1, 0) * (y0 + (y1 - y0) * (1 - V) ** curl + lift * np.abs(u) ** 3 * V ** 2)[..., None]; m.add(P, paint, part, out=d + v3(0, 1, 0), dens=dens)
        if under is not None: Q = v3(x, 0, z) + (d * R[..., None] + t * (u * R)[..., None]) * v3(sx, 0, sz) + v3(0, 1, 0) * (y0 - .06 - .10 * (1 - V) + lift * np.abs(u) ** 3 * V ** 2)[..., None]; m.add(Q, under, part, out=v3(0, -1, 0), dens=dens * .5)
