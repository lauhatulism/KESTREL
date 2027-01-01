"""Draws a small TEST film: a clay pot that sinks back to a lump and is thrown again.

It exists so the page code runs before any Blender render is ready. It is NOT the quality a
finished site needs: replace it with pictures from scripts/render.py (Blender), then scripts/pack.py.
Needs numpy and Pillow.   python scripts/test_film.py            both film sets and the stills, about 10 minutes
"""
import os, sys
import numpy as np
from PIL import Image

N = 180                                   # pictures in the film, same number as in src/story.js
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'raw')
GLAZE = {'ash': (.60, .66, .58), 'iron': (.33, .15, .09), 'sky': (.35, .53, .62), 'snow': (.86, .84, .78)}

def ease(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * t * (t * (6 * t - 15) + 10)

# radius at 9 heights from foot to lip, total height, how deep it is hollow, wall thickness
SHAPES = {
    'lump':   ([.50, .60, .64, .64, .61, .55, .46, .32, .03], .74, .00, .30),
    'centre': ([.56, .57, .57, .57, .56, .55, .53, .47, .03], .58, .00, .30),
    'open':   ([.56, .60, .63, .65, .66, .67, .68, .69, .69], .46, .72, .13),
    'tube':   ([.45, .43, .42, .41, .41, .41, .42, .43, .44], 1.22, .90, .07),
    'vase':   ([.33, .47, .58, .62, .58, .45, .29, .23, .31], 1.50, .93, .045),
}
ROAD = [(0, 'vase'), (16, 'vase'), (34, 'tube'), (46, 'open'), (58, 'lump'), (72, 'lump'),
        (88, 'centre'), (104, 'open'), (128, 'tube'), (152, 'vase'), (N - 1, 'vase')]

def shape(f):
    for (a, p), (b, q) in zip(ROAD, ROAD[1:]):
        if f <= b:
            k = ease(f, a, b) if p != q else 0
            return [np.asarray(u, 'f') * (1 - k) + np.asarray(v, 'f') * k for u, v in zip(SHAPES[p], SHAPES[q])]
    return [np.asarray(u, 'f') for u in SHAPES['vase']]

def curve(points):                        # smooth line through the 9 points, as a fine table
    x = np.linspace(0, 8, 400); i = np.clip(x.astype(int), 0, 7); u = x - i
    p = np.concatenate([[points[0]], points, [points[-1]]])
    a, b, c, d = p[i], p[i + 1], p[i + 2], p[i + 3]
    return (.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u**2 + (3 * b - a - 3 * c + d) * u**3)).astype('f')

def draw(f, w, h, camera, glaze=None, glaze_line=None):
    radii, H, deep, wall = shape(f); table = curve(radii); H = float(H); wall = float(wall); floor = H * (1 - float(deep))
    if glaze_line is None:                # the glaze leaves first and comes back last
        glaze_line = 1 - ease(f, 2, 24) * (1 - ease(f, 152, 178)) * 1.15 if 2 < f < 178 else 1.0
        glaze_line = 1 - glaze_line       # 0 = glazed to the foot, above 1 = bare clay
    R = lambda z: np.interp(z / H, np.linspace(0, 1, 400), table).astype('f')
    def solid(x, y, z):                   # below zero = inside the clay
        r = np.hypot(x, y)
        body = np.maximum(r - R(z), np.maximum(-z, z - H))
        if deep < .01: return body
        hole = np.maximum(r - (R(z) - wall), floor - z)
        return np.maximum(body, -hole)
    def wheel(x, y, z):                   # the plaster disc on the wheel, light enough for words to cross it
        return np.maximum(np.hypot(x, y) - .98, np.maximum(z, -.07 - z))
    dist, high, look, angle = camera
    eye = np.array([0, -dist * np.cos(high), look + dist * np.sin(high)], 'f')
    fwd = np.array([0, np.cos(high), -np.sin(high)], 'f'); up = np.array([0, np.sin(high), np.cos(high)], 'f')
    half = (w + 1) // 2                   # the shape is the same left and right, so only one half is traced
    t = np.tan(angle / 2)
    px = (np.arange(half) + .5 - w / 2) / (h / 2) * t; py = (h / 2 - np.arange(h) - .5) / (h / 2) * t
    X, Y = np.meshgrid(px.astype('f'), py.astype('f'))
    D = np.stack([X, fwd[1] + up[1] * Y, fwd[2] + up[2] * Y], -1); D /= np.linalg.norm(D, axis=-1, keepdims=True)
    def trace(field):                     # walk each ray forward by the distance that is surely free
        s = np.full(X.shape, np.inf, 'f'); idx = np.flatnonzero(np.ones(X.size, bool)); d = D.reshape(-1, 3)
        at = np.full(X.size, dist - 1.9, 'f')
        for _ in range(70):
            q = d[idx] * at[idx][:, None] + eye; free = field(q[:, 0], q[:, 1], q[:, 2])
            near = free < .0012; s.reshape(-1)[idx[near]] = at[idx[near]]
            at[idx] += np.maximum(free, .001) * .62; idx = idx[~near & (at[idx] < dist + 1.9)]
            if not len(idx): break
        return s
    a, b = trace(solid), trace(wheel); pot = a <= b; s = np.minimum(a, b); hit = np.isfinite(s)
    def mirror(v, flip=False):
        other = v[:, ::-1][:, w % 2:]; return np.concatenate([v, -other if flip else other], 1)
    P = D * np.where(hit, s, dist)[..., None] + eye
    x, y, z = mirror(P[..., 0], True), mirror(P[..., 1]), mirror(P[..., 2]); hit, pot = mirror(hit), mirror(pot)
    e = .004
    def normal(field):
        n = np.stack([field(x + e, y, z) - field(x - e, y, z), field(x, y + e, z) - field(x, y - e, z), field(x, y, z + e) - field(x, y, z - e)], -1)
        return n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-6)
    n = np.where(pot[..., None], normal(solid), normal(wheel))
    around = np.arctan2(x, -y); r = np.hypot(x, y)
    # finger lines left by throwing: a fine spiral, strongest while the clay is wet
    spiral = np.sin(z * 95 + around + f * .9) * .5 + np.sin(z * 41 - around * 2 + f * .9) * .5
    wet = ease(f, 60, 80) * (1 - ease(f, 150, 172)); n[..., 2] += np.where(pot, spiral * (.05 + .10 * wet), np.sin(r * 130) * .05)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    view = eye - np.stack([x, y, z], -1); view /= np.linalg.norm(view, axis=-1, keepdims=True)
    grain = np.random.default_rng(3).random((h, w)).astype('f')
    clay = np.array([.58, .33, .22], 'f') * (.94 + .1 * grain[..., None])
    edge = glaze_line * H + .035 * np.sin(around * 3 + 1) + .03 * np.sin(around * 7)
    on = np.clip((z - edge) / .012, 0, 1) * pot if glaze_line <= 1.05 else np.zeros_like(z)
    g = np.array(GLAZE[glaze or 'ash'], 'f') * (.90 + .16 * (.5 + .5 * np.sin(z * 23 + np.sin(around * 5))))[..., None]
    g = g * (1 - .35 * np.clip(np.abs(spiral) - .7, 0, 1))[..., None]
    base = np.where(pot[..., None], clay * (1 - on[..., None]) + g * on[..., None], np.array([.66, .59, .50], 'f'))
    colour = np.zeros((h, w, 3), 'f')
    shade = np.where(pot, 1, np.clip((r - float(table[0])) / .36, .42, 1))      # soft contact shadow on the wheel
    if deep > .01: shade = np.where(pot & (r < R(z) - wall * .6) & (z < H - .004), np.clip(1 - (H - z) * 1.5, .12, 1), shade)
    for at, tint, power in [((-3.2, -3.4, 4.2), (1, .93, .84), 1.18), ((3.6, -2.2, 1.6), (.74, .84, 1), .34), ((1.5, 3.6, 3.2), (1, .86, .70), .45)]:
        L = np.array(at, 'f'); L /= np.linalg.norm(L); d = np.clip((n @ L + .12) / 1.12, 0, 1)
        half_way = L + view; half_way /= np.linalg.norm(half_way, axis=-1, keepdims=True)
        gloss = np.clip((n * half_way).sum(-1), 0, 1); wetness = np.where(pot, .10 + .28 * wet + .55 * on, .12)
        colour += (base * d[..., None] + (gloss**60 * wetness)[..., None]) * np.array(tint, 'f') * power * shade[..., None]
    colour += base * .16 * shade[..., None]
    colour = np.clip(colour, 0, 1) ** (1 / 1.35)
    return Image.fromarray((np.dstack([colour, hit.astype('f')]) * 255).astype('uint8'))

def save(img, w, h, path):                # drawn larger, then made smaller: clean edges
    a = np.asarray(img).astype('f'); a[..., :3] *= a[..., 3:] / 255
    small = np.asarray(Image.fromarray(a.astype('uint8')).resize((w, h), Image.LANCZOS)).astype('f')
    small[..., :3] = np.clip(small[..., :3] / np.maximum(small[..., 3:] / 255, 1e-3), 0, 255)
    os.makedirs(os.path.dirname(path), exist_ok=True); Image.fromarray(small.astype('uint8')).save(path)

WIDE, TALL = (7.2, .26, .66, .345), (7.6, .30, .60, .40)                         # the phone gets its own camera
JOBS = {'w': ((760, 800), WIDE), 't': ((560, 660), TALL)}
if __name__ == '__main__':                # parts can run side by side: test_film.py w & test_film.py t 0-89 & test_film.py t 90-179 & test_film.py stills
    part, span = (sys.argv[1:] + ['', ''])[:2]; first, last = map(int, span.split('-')) if span else (0, N - 1)
    for name in [part] if part in JOBS else JOBS if not part else []:
        (w, h), camera = JOBS[name]
        for f in range(first, last + 1): save(draw(f, w * 3 // 2, h * 3 // 2, camera), w, h, f'{OUT}/{name}/{f:04d}.png')
        print(name, first, 'to', last, 'done', flush=True)
    if part in ('', 'stills'):
        for g in GLAZE: save(draw(N - 1, 1140, 1200, WIDE, g, .16), 760, 800, f'{OUT}/stills/pot-{g}.png')
        save(draw(N - 1, 1140, 1200, WIDE, 'ash', 1.2), 760, 800, f'{OUT}/stills/pot-bare.png'); print('stills done')
