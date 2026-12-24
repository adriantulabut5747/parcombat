"""Smaller copies of the big pictures for phones: python3 tools/small.py (stages to 2048, fighters to 1024)."""
import glob, os
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
tot = [0, 0]
for f in glob.glob(R + '/s/*/a_[an].webp') + glob.glob(R + '/f/*/[an].webp'):
    o = f[:-5] + '-s.webp'
    if not os.path.exists(o) or os.path.getmtime(o) < os.path.getmtime(f):
        im = Image.open(f).convert('RGBA' if Image.open(f).mode == 'RGBA' else 'RGB'); n = 2048 if '/s/' in f else 1024; im = im.resize((n, n), Image.LANCZOS) if im.size[0] > n else im; im.save(o, quality=80 if f.endswith('a.webp') else 82, method=5, exact=True)
    tot[0] += os.path.getsize(f); tot[1] += os.path.getsize(o)
print('big %d KB, small %d KB' % (tot[0] // 1024, tot[1] // 1024))
