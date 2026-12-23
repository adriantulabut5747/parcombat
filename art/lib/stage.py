"""A stage: near things painted into one atlas with baked light, far things and sky rendered once into a wide painting."""
import sys, os, json, struct, zlib, time, math
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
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
def ashlar(c, col, row=.34, brick=.66, seed=1, joint=.010, rough=.85, vary=.22, moss_=.0, streak=.35, bulge=.010, chip=1.0):
    """Cut stone in courses: every block its own shade, soft worn edges, dark joints, water streaks."""
    wob = fbm(c.P, 3, 3, seed) * .012; y = c.y + wob; r = np.floor(y / row); x = c.x + rnd(r, seed) * brick + wob; i = np.floor(x / brick + (rnd(r, seed + 9) - .5) * .4); bx = x / brick + (rnd(r, seed + 9) - .5) * .4
    long_ = rnd(i * 17 + r * 131, seed + 4); fx = (bx - i) * brick; fy = y - r * row
    d = np.minimum(np.minimum(fx, brick - fx), np.minimum(fy, row - fy)); id_ = i * 57 + r * 113
    k = stone(c, col, seed=seed, rough=rough, chip=chip, scale=1.4); sh = 1 + (rnd(id_, seed + 1) - .5) * 2 * vary; k.tint(sh.astype(np.float32), 1); w = (rnd(id_, seed + 2) - .5)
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


class Stage(Model):
    """near: patches (part name in place of a bone); far: patches only the big painting sees."""
    def __init__(s, name, half=6.0, cen=(0, 1.25, 1.2)):
        super().__init__(name); s.half = half; s.cen = cen; s.far = Model(name + '-far'); s.lamps = []; s.partinfo = {}; s.sky = lambda d: np.zeros(d.shape, np.float32); s.world = (.02, .03, .05); s.sun = None; s.fog = None; s.lk = 1.0; s.back = (-1.75, 1.75, -.42, .85); s.farlamps = []

    def add(s, P, paint, part='set', wind=None, **k):
        p = Model.add(s, P, paint, part, **k); p.windf = wind; return p

    def lamp(s, p, col, power, r=.08, far=False): (s.farlamps if far else s.lamps).append((tuple(p), tuple(col), float(power), float(r)))

    # ---- geometry without bones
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
        for (x, y), (w, h) in zip(s.places, s.sizes):
            x0, y0, x1, y1 = int(x * k), int(y * k), int(np.ceil((x + w) * k)), int(np.ceil((y + h) * k)); a = L[y0:y1, x0:x1]
            if a.size == 0: continue
            med = np.percentile(a.sum(-1), 99.7); f = np.minimum(1, med / (a.sum(-1) + 1e-6)); a = a * f[..., None]; b = np.stack([gaussian_filter(a[..., q], 1.3, mode='nearest') for q in range(3)], -1); out[y0:y1, x0:x1] = b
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
        near.hide_render = True; l0, l1, a0, a1 = s.back; H_ = int(path_w * (a1 - a0) / (l1 - l0)); a = shoot(l0, l1, a0, a1, path_w, H_, samples); d = dirs(l0, l1, a0, a1, path_w, H_)
        # distance, for haze
        dm = bpy.data.materials.new('dist'); dm.use_nodes = True; nt = dm.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); cdn = nt.nodes.new('ShaderNodeCameraData'); nt.links.new(cdn.outputs['View Distance'], e.inputs['Strength']); nt.links.new(e.outputs[0], o.inputs[0]); fo = bpy.data.objects.get('far'); fo.data.materials[0] = dm; z = shoot(l0, l1, a0, a1, path_w // 2, H_ // 2, 4, False)[..., 0]; z = np.asarray(Image.fromarray(z).resize((path_w, H_), Image.BILINEAR))
        c = a[..., :3]; al = a[..., 3:]; sky = s.sky(d)
        if s.fog: fc, k0, k1 = s.fog; f = 1 - np.exp(-np.maximum(z - k0, 0) * k1); f = np.clip(f, 0, .97)[..., None]; hz = fc(d) if callable(fc) else np.asarray(fc, np.float32); c = c * (1 - f) + hz * f * al
        s.pan = c + sky * (1 - al); s.depth = z

    def write(s, res=1536, q=(82, 84)):
        out = f'{ROOT}/assets/s/{s.name}'; os.makedirs(out, exist_ok=True); T = s.tex; n = T['nrm']; l = np.sqrt(n[..., 0] ** 2 + n[..., 1] ** 2 + 1); size = T['col'].shape[0]
        Image.fromarray((np.clip(T['col'], 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/a_a.webp', quality=q[0], method=5); Image.fromarray((np.clip(np.stack([n[..., 0] / l * .5 + .5, n[..., 1] / l * .5 + .5, T['rough']], -1), 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/a_n.webp', quality=q[1], method=5)
        L = np.sqrt(np.clip(s.light / s.lk, 0, 1)); r = L.shape[0]; g = np.asarray(Image.fromarray(np.clip(T['glow'], 0, 1)).resize((r, r), Image.BOX)); A = np.where(g > .02, .5 * (1 - g) * .98, 1.0); Image.fromarray((np.concatenate([L, A[..., None]], -1) * 255 + .5).astype(np.uint8)).save(f'{out}/a_l.webp', quality=86, method=5, exact=True)
        P = s.pan; bk = float(np.percentile(P.max(-1), 99.7)); s.bk = max(bk, .05); Image.fromarray((np.clip(P / s.bk, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8)).save(f'{out}/back.webp', quality=84, method=5); Image.fromarray((s.envim ** (1 / 2.2) * 255 + .5).astype(np.uint8)).save(f'{out}/env.webp', quality=88, method=5)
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
        t = time.time(); q = float(os.environ.get('Q', 1)); size = int(size * (1 if q >= 1 else .5)); s.mesh(); s.pack(size); Model.paint(s, size)
        if s.far.patches:
            f = s.far
            for p in f.patches: f.bi = {'x': 0}; p.bone = 'x'
            Model.mesh(f); f.pack(int(farsize * (1 if q >= 1 else .5))); Model.paint(f, int(farsize * (1 if q >= 1 else .5)))
        t1 = time.time(); s.bake(int(res * (1 if q >= 1 else .5)), int((samples or 96) * q) or 8); t2 = time.time(); s.pano(int((pano or 3072) * (1 if q >= 1 else .5)), max(6, int(48 * q))); t3 = time.time(); s.write(); print(f'   painted {t1 - t:.0f}s, light {t2 - t1:.0f}s, far view {t3 - t2:.0f}s')


# ---------- sky helpers: d is a field of directions ----------
def dome(d, top, mid, low, y0=.0, y1=.7):
    y = d[..., 1:2]; k = np.clip((y - y0) / (y1 - y0), 0, 1); return np.where(y < y0, np.asarray(low, np.float32), np.asarray(mid, np.float32) * (1 - k ** .7) + np.asarray(top, np.float32) * k ** .7).astype(np.float32)
def clouds(d, scale=3.0, seed=1, stretch=3.0, warp=.6):
    """Layered cloud thickness 0..1 for directions d (flat ceiling seen from below near the horizon)."""
    y = np.abs(d[..., 1]) + .16; P = np.stack([d[..., 0] / y * scale * .33, d[..., 2] / y * scale * .33, d[..., 0] * 0 + seed], -1); w = fbm(P * .7, 1, 3, seed + 5); return fbm(P + warp * w[..., None], 1, 7, seed) * .5 + .5
