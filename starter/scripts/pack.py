"""Cuts each rendered picture to its visible part and saves it as WebP. Writes src/boxes.json.

raw/w/0000.png ...   wide film (computers)      ->  public/film/w
raw/t/0000.png ...   tall film (phones)         ->  public/film/t
raw/stills/*.png     single pictures            ->  public/img
Transparent pictures only. Needs Pillow.   python scripts/pack.py [quality]
"""
import glob, json, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..'); Q = int(sys.argv[1]) if len(sys.argv) > 1 else 78
boxes = {}
for name in 'wt':
    files = sorted(glob.glob(f'{ROOT}/raw/{name}/[0-9][0-9][0-9][0-9].png')); out = f'{ROOT}/public/film/{name}'; os.makedirs(out, exist_ok=True)
    if [int(os.path.basename(f)[:4]) for f in files] != list(range(len(files))) or not files: sys.exit(f'raw/{name}: pictures are missing')
    for old in glob.glob(out + '/*.webp'): os.remove(old)
    at, size, total = [], None, 0
    for f in files:
        img = Image.open(f).convert('RGBA'); size = size or img.size
        if img.size != size: sys.exit(f'{f} has another size')
        # two pixels of air, so scaled edges stay soft
        a = img.getchannel('A').point(lambda v: 255 if v > 3 else 0).getbbox() or (0, 0, 2, 2)
        b = (max(0, a[0] - 2), max(0, a[1] - 2), min(size[0], a[2] + 2), min(size[1], a[3] + 2))
        target = f'{out}/{os.path.basename(f)[:4]}.webp'; img.crop(b).save(target, quality=Q, method=4)
        at.append([b[0], b[1], b[2] - b[0], b[3] - b[1]]); total += os.path.getsize(target)
    boxes[name] = {'size': size, 'at': at}; print(name, len(files), 'pictures', round(total / 1e6, 1), 'MB')
json.dump(boxes, open(f'{ROOT}/src/boxes.json', 'w'), separators=(',', ':'))
for f in glob.glob(f'{ROOT}/raw/stills/*.png'):
    Image.open(f).save(f'{ROOT}/public/img/{os.path.basename(f)[:-4]}.webp', quality=86, method=6)
