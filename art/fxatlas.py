"""The little pictures every effect is made of: smoke, sparks, feathers, leaves, drops, ink, cracks. 4 x 4 cells."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib.paint import *; from PIL import Image
N = 256; y, x = np.mgrid[0:N, 0:N].astype(np.float32); u = (x + .5) / N * 2 - 1; v = (y + .5) / N * 2 - 1; r = np.hypot(u, v); a = np.arctan2(v, u)
P = lambda s, o=0: np.stack([u * s, v * s, np.full_like(u, o)], -1)
cells = []   # each: (rgb light 0..1, alpha 0..1)
for i in range(4):                       # smoke
    n = fbm(P(2.2, i * 7), 1, 6, i); w = r + n * .30; al = ss(.92, .25, w) * (.55 + .45 * ss(-.4, .5, fbm(P(4, i * 3 + 1), 1, 5, i + 9))); li = .5 + .5 * np.clip(-v * .5 + .5 + n * .8 + fbm(P(5, i), 1, 4, i + 20) * .5, 0, 1); cells.append((li, al))
cells.append((np.ones_like(u), np.clip(np.exp(-(v / (.10 * (1 - .8 * np.abs(u)) + .004)) ** 2) * ss(1, .2, np.abs(u)), 0, 1)))        # spark
st = np.exp(-(v * 26) ** 2) * ss(1, 0, np.abs(u)) ** 2 + np.exp(-(u * 26) ** 2) * ss(1, 0, np.abs(v)) ** 2 + .6 * np.exp(-((u + v) * 22) ** 2) * ss(.6, 0, r) + .6 * np.exp(-((u - v) * 22) ** 2) * ss(.6, 0, r) + np.exp(-(r * 4.2) ** 2)
cells.append((np.ones_like(u), np.clip(st, 0, 1)))                                                                                        # flare
cells.append((np.ones_like(u), np.exp(-((r - .80) / .045) ** 2) * (.7 + .5 * fbm(P(5), 1, 4, 3)) + .25 * ss(.45, .82, r) * ss(.84, .80, r)))   # ring
sp = np.zeros_like(u); 
for i in range(26):
    q = rnd(i, 3) * TAU; w = .03 + .10 * rnd(i, 4); L = .35 + .62 * rnd(i, 5); d = np.abs(np.angle(np.exp(1j * (a - q)))); sp = np.maximum(sp, ss(w, 0, d * (.35 + r)) * ss(L, L * .4, r))
cells.append((np.ones_like(u), np.clip(sp + np.exp(-(r * 5) ** 2), 0, 1)))                                                                 # burst
q = (v + 1) / 2; wd = .34 * np.sqrt(np.clip(np.sin(np.clip(q * .95 + .03, 0, 1) ** .8 * np.pi), 0, 1)); cu = u - .12 * np.sin(q * 2.6); f = np.abs(cu) / (wd + 1e-3); sl = fbm(np.stack([q * 14 - np.abs(cu) * 7, np.sign(cu), cu * 0], -1), 1, 2, 5)
al = ss(1.02, .94, f) * (1 - ss(.35, .5, sl) * ss(.3, 1, f)); sh = ss(.022, .010, np.abs(cu)) * ss(1.0, .97, q); cells.append((np.clip(.35 + .25 * np.sin(q * 190 - np.abs(cu) * 80) * .5 + .5 * sh + .2 * (cu > 0), 0, 1), np.maximum(al, sh)))      # feather
wd = .46 * np.sin(np.clip(q, 0, 1) * np.pi) ** .8; f = np.abs(u) / (wd + 1e-3); vn = ss(.05, .02, np.abs(np.sin((q * 9 - np.abs(u) * 5) * np.pi)) * .3) * .4; cells.append((np.clip(.55 + .3 * fbm(P(4), 1, 4, 6) - vn + ss(.03, .01, np.abs(u)) * .4, 0, 1), ss(1.02, .92, f)))                 # leaf
w = r + .10 * np.sin(a * 5 + 1) + .16 * fbm(P(3), 1, 4, 8); cells.append((np.clip(.55 - v * .5 + .5 * np.exp(-((u + .2) ** 2 + (v + .3) ** 2) * 30), 0, 1), ss(.62, .52, w)))    # drop
w = r + .42 * fbm(P(3.2), 1, 5, 9) + .12 * np.sin(a * 7); al = ss(.62, .55, w); 
for i in range(30):
    q_ = rnd(i, 13) * TAU; R_ = .55 + .4 * rnd(i, 14); s_ = .015 + .05 * rnd(i, 15) ** 2; al = np.maximum(al, ss(s_, s_ * .6, np.hypot(u - np.cos(q_) * R_, v - np.sin(q_) * R_)))
cells.append((np.full_like(u, .5), al))                                                                                                    # ink blot
ck = np.full_like(u, 9.0)                                                                                                                  # cracks in the ground
for i in range(11):
    ang = i / 11 * TAU + rnd(i, 21) * .4; px = py = 0.0; L = .5 + .45 * rnd(i, 22)
    for j in range(9):
        ang += (rnd(i * 31 + j, 23) - .5) * .9; nx, ny = px + np.cos(ang) * L / 9, py + np.sin(ang) * L / 9; t = np.clip(((u - px) * (nx - px) + (v - py) * (ny - py)) / ((L / 9) ** 2), 0, 1); d = np.hypot(u - px - t * (nx - px), v - py - t * (ny - py)); ck = np.minimum(ck, d / (.020 * (1 - j / 9.5) + .002)); px, py = nx, ny
cells.append((np.clip(ck * .4, 0, 1), ss(1.6, .7, ck) * .95 + ss(.5, .0, r) * .25))
bx = np.maximum(np.abs(u * .9 + v * .4), np.abs(v * .8 - u * .3)) + .1 * fbm(P(3), 1, 3, 30); cells.append((np.clip(.5 + .3 * fbm(P(6), 1, 4, 31) + .3 * (u * .9 + v * .4 > .1), 0, 1), ss(.52, .49, bx)))      # chip
s = .5 * np.exp(-((v - .28 * np.sin(u * 3.4)) / .05) ** 2) + np.exp(-((v + .1 - .3 * np.sin(u * 2.6 + 1)) / .035) ** 2) + .7 * np.exp(-((v - .1 + .2 * np.sin(u * 4 + 2)) / .03) ** 2); cells.append((np.ones_like(u), np.clip(s * ss(1, .5, np.abs(u)), 0, 1)))   # wisps
cells.append((np.ones_like(u), np.exp(-(r * 2.6) ** 2) * ss(1, .7, r)))                                                                     # soft glow
im = np.zeros((N * 4, N * 4, 4), np.uint8); edge = ss(1, .94, np.maximum(np.abs(u), np.abs(v)))
for i, (li, al) in enumerate(cells):
    cy, cx = divmod(i, 4); im[cy * N:(cy + 1) * N, cx * N:(cx + 1) * N, :3] = (np.clip(li, 0, 1) * 255)[..., None]; im[cy * N:(cy + 1) * N, cx * N:(cx + 1) * N, 3] = np.clip(al * edge, 0, 1) * 255
os.makedirs('../assets/fx', exist_ok=True); Image.fromarray(im).save('../assets/fx/atlas.webp', quality=90, exact=True, method=6); bg = Image.new('RGBA', im.shape[1::-1], (60, 70, 90, 255)); bg.alpha_composite(Image.fromarray(im)); bg.save(os.environ.get('OUT', '/tmp/x.png'))
