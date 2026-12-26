"""Colours, brows and lips for the reduced meshes, packed into one JavaScript module.
python finish.py <folder> <out.js>"""
import base64
import sys

import numpy as np
from scipy.ndimage import map_coordinates

import model as M

folder, out = sys.argv[1:3]
rng = np.random.default_rng(2)
_d = np.load(folder + '/skin.npz')
FACE = _d['v'][_d['f']]
_f = np.load(folder + '/fields.npz')
SKIN, HAIR = _f['skin'], _f['hair']
ALL = np.minimum(SKIN, HAIR)
sample = lambda field, p: map_coordinates(field, ((np.asarray(p, float) - M.LO) / M.STEP).T, order=1, mode='nearest')
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
mix = lambda a, b, k: a + (b - a) * np.asarray(k)[..., None]
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def front(x, y, spread=.02):
    """Depth of the faceted face around (x, y)."""
    best = 0
    for px, py in ((x, y), (x + spread, y), (x - spread, y), (x, y + spread), (x, y - spread)):
        a, b, c = FACE[:, 0], FACE[:, 1], FACE[:, 2]
        e, g, h = b - a, c - a, np.array([px, py]) - a[:, :2]
        det = e[:, 0] * g[:, 1] - e[:, 1] * g[:, 0]
        det = np.where(np.abs(det) < 1e-9, 1e-9, det)
        s, t = (h[:, 0] * g[:, 1] - h[:, 1] * g[:, 0]) / det, (e[:, 0] * h[:, 1] - e[:, 1] * h[:, 0]) / det
        hit = (s >= 0) & (t >= 0) & (s + t <= 1)
        best = max(best, (a[:, 2] + s * e[:, 2] + t * g[:, 2])[hit].max(initial=0))
    return best


def faces(v, f):
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    n = np.cross(b - a, c - a)
    return (a + b + c) / 3, n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


def shade(c, n, field=ALL, reach=((.07, .3), (.16, .35), (.34, .35))):
    """How open a facet is to the light around it."""
    return sum(w * np.clip(sample(field, c + n * h) / h, 0, 1) for h, w in reach)


def slope(field, p, h=.02):
    """Direction in which a field grows: the true normal of the surface."""
    g = np.stack([sample(field, p + e) - sample(field, p - e) for e in np.eye(3) * h], 1)
    return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)


# Skin: colour and normal at every point, so it shades softly ---
d = np.load(folder + '/skin.npz')
v, f = d['v'], d['f']
n = slope(SKIN, v)
spot = lambda cx, cy, rx, ry: np.exp(-((np.abs(x) - cx) / rx) ** 2 - ((y - cy) / ry) ** 2)
x, y, z = v.T
tone = np.tile(rgb('#f9dcc2'), (len(v), 1))
tone = mix(tone, rgb('#f8bfab'), .50 * spot(.39, -.33, .20, .15) * (z > .2))  # cheeks
tone = mix(tone, rgb('#f2bba4'), .40 * spot(0, -.345, .13, .10) * (z > .8))  # tip of the nose
tone = mix(tone, rgb('#f0c6a6'), .55 * step(.50, .70, np.abs(x)) * (y < .2))  # towards the ears
tone = mix(tone, rgb('#e8ab8c'), .24 * spot(.27, .03, .18, .09) * (z > .5))  # around the eyes
tone = mix(tone, rgb('#efab93'), .40 * (np.abs(x) > .76) * (y > -.7))  # ears
tone = mix(tone, rgb('#f1cbab'), .75 * step(-1.05, -1.35, y))  # neck
light = .80 + .20 * shade(v, n)
light = np.where((np.abs(x) > .76) & (y > -.7), np.maximum(light, .93), light)  # clean ears
under = np.clip(M.skull(x, y, z) / .05, 0, 1) * step(-.55, -.8, y) * step(-1.62, -1.12, y) * step(.62, .5, z)
light = light * (1 - .24 * under)  # the jaw throws its shadow on the neck
skin = dict(v=v, f=f, n=n, c=mix(np.zeros_like(tone), tone, light), w=np.where(y > -.8, 1, 1 - step(.03, .52, M.skull(*v.T))))

# Hair ---
d = np.load(folder + '/hair.npz')
v, f = d['v'], d['f']
c, n = faces(v, f)
light = shade(c, n, HAIR, ((.05, .35), (.12, .35), (.25, .3)))
tone = mix(np.tile(rgb('#0c0b0e'), (len(f), 1)), rgb('#2c282d'), np.clip(light, 0, 1) ** 1.5 * rng.uniform(.75, 1, len(f)))
hair = dict(v=v, f=f, c=tone)

# Brows, lips and nostrils: small sheets lying on the face ---
def sheet(rows, colors):
    """rows[i][j] = (x, y, how far it stands out), one row per line along the face; one colour per row."""
    rows = np.array(rows, float)
    h, w = rows.shape[:2]
    v = np.array([[px, py, front(px, py) + o] for row in rows for px, py, o in row])
    f = np.array([t for i in range(h - 1) for j in range(w - 1) for a in [i * w + j] for t in ((a, a + w, a + 1), (a + 1, a + w, a + w + 1))])
    _, m = faces(v, f)
    if m[:, 2].sum() < 0:
        f, m = f[:, ::-1], -m
    n = np.zeros_like(v)
    for k in range(3):
        np.add.at(n, f[:, k], m)
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    return dict(v=v, f=f, n=n, c=np.repeat(np.array(colors, float), w, axis=0))


def mirror(s):
    return dict(v=s['v'] * [-1, 1, 1], f=s['f'][:, ::-1], n=s['n'] * [-1, 1, 1], c=s['c'])


def join(*parts):
    at, f = 0, []
    for s in parts:
        f.append(s['f'] + at); at += len(s['v'])
    return dict(f=np.concatenate(f), **{k: np.concatenate([s[k] for s in parts]) for k in 'vnc'})


def along(points, n):
    """n places on a smooth curve through (x, y, ...) points."""
    p = np.array(points, float)
    return np.stack([np.linspace(p[0, 0], p[-1, 0], n)] + [M.curve(p[:, [0, k]].tolist())(np.linspace(p[0, 0], p[-1, 0], n)) for k in range(1, p.shape[1])], 1)


# x, middle, half the thickness, how far it stands out
b = along([(.155, .134, .008, .003), (.182, .140, .027, .014), (.24, .152, .038, .024), (.33, .170, .041, .028), (.43, .178, .036, .025), (.52, .153, .027, .017), (.610, .090, .006, .003)], 14)
brow = sheet([[(px, py + h * k, o * e - .003) for px, py, h, o in b] for k, e in ((1, 0), (.5, 1), (-.4, .9), (-1, 0))], [rgb('#7a6152'), rgb('#40312a'), rgb('#3b2c26'), rgb('#5f4a3e')])

W = .252  # half the width of the mouth
t = np.linspace(-1, 1, 17)
px = W * np.sin(t * np.pi / 2)
q = np.abs(px) / W
middle = -.664 + .035 * q ** 2.4 + .005 * np.exp(-(q / .14) ** 2)
top = middle + .003 + .065 * (1 - q ** 1.8) - .012 * np.exp(-(q / .12) ** 2)
low = middle - .003 - .095 * np.clip(1 - (q / .97) ** 2.2, 0, 1) ** .8
full = (1 - q ** 2) ** .8
SKIN_TONE = rgb('#f0cdb1')
row = lambda k, o: list(zip(px, np.where(k > 0, middle + (top - middle) * k, middle + (middle - low) * k), o))
lips = sheet([row(1.18, 0 * px - .004), row(.94, .004 + .008 * full), row(.5, .006 + .014 * full), row(.1, .004 + .012 * full), row(-.04, -.004 + .004 * full), row(-.17, .004 + .017 * full), row(-.55, .006 + .024 * full), row(-.94, .004 + .010 * full), row(-1.2, 0 * px - .004)],
             [SKIN_TONE, mix(rgb('#d6a591'), SKIN_TONE, np.array(.35)), rgb('#d4a28d'), rgb('#c6907b'), rgb('#9d6b57'), rgb('#dca994'), rgb('#eabda9'), mix(rgb('#e8b8a2'), SKIN_TONE, np.array(.4)), SKIN_TONE])

a = np.linspace(0, 2 * np.pi, 9)
hole = sheet([[(.082 + .001 * np.cos(k), -.394 + .001 * np.sin(k), .004) for k in a], [(.082 + .032 * np.cos(k), -.394 + .30 * .032 * np.cos(k) + .016 * np.sin(k), .003) for k in a]], [rgb('#6b3a30'), rgb('#8f5545')])

face = join(brow, mirror(brow), lips, hole, mirror(hole))


def pack(s):
    """Points, corners, colours (one per point if there are normals, else one per facet), normals, turn."""
    raw = np.round(np.asarray(s['v']) * 10000).astype('<i2').tobytes() + np.asarray(s['f']).astype('<u2').tobytes() + np.clip(np.round(s['c']), 0, 255).astype('u1').tobytes()
    if 'n' in s:
        raw += np.round(s['n'] * 127).astype('i1').tobytes()
    if 'w' in s:
        raw += np.round(np.asarray(s['w']) * 255).astype('u1').tobytes()
    return len(s['v']), len(s['f']), base64.b64encode(raw).decode()


with open(out, 'w', newline='\n') as fh:
    fh.write('// Made by tools/portrait: [points, facets, positions + corners + colours + normals + how far each point turns with the head].\n')
    for name, s in (('skin', skin), ('hair', hair), ('face', face)):
        a, b, text = pack(s)
        fh.write(f"export const {name} = [{a}, {b}, '{text}'];\n")
        print(name, a, b, len(text))
