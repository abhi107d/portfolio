"""The low-poly portrait on the start page, step 1: skin and hair as distance fields, turned into dense meshes.

    python model.py <folder>                                                      (numpy)
    blender -b --factory-startup --python reduce.py -- <folder> 3800 1500         (fewer facets)
    python finish.py <folder> ../../src/me.data.js                                (numpy, scipy: colours, brows, lips)

Origin between the eyes, x to the viewer's right, y up, z towards the viewer; the head is about 2.4 units tall."""
import sys
import numpy as np

STEP = 0.03
LO, HI = np.array([-1.5, -2.5, -1.6]), np.array([1.5, 1.85, 1.6])
N = np.ceil((HI - LO) / STEP).astype(int)
X, Y, Z = np.meshgrid(*[LO[i] + STEP * np.arange(N[i]) for i in range(3)], indexing='ij')


def length(*v):
    return np.sqrt(sum(c * c for c in v))


def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k / 4


def smax(a, b, k):
    return -smin(-a, -b, k)


def turn(x, y, z, rx=0, ry=0, rz=0):
    """Into the frame of a shape that is turned by rz, then ry, then rx."""
    c, s = np.cos(-rx), np.sin(-rx)
    y, z = c * y - s * z, s * y + c * z
    c, s = np.cos(-ry), np.sin(-ry)
    x, z = c * x + s * z, -s * x + c * z
    c, s = np.cos(-rz), np.sin(-rz)
    x, y = c * x - s * y, s * x + c * y
    return x, y, z


def ellipsoid(c, r, rot=(0, 0, 0), x=None, y=None, z=None):
    x, y, z = (X if x is None else x) - c[0], (Y if y is None else y) - c[1], (Z if z is None else z) - c[2]
    if any(rot):
        x, y, z = turn(x, y, z, *rot)
    k0 = length(x / r[0], y / r[1], z / r[2])
    k1 = length(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2)
    return np.where(k0 < 1e-6, -min(r), k0 * (k0 - 1) / np.maximum(k1, 1e-9))


def cone(a, b, ra, rb, x=None):
    """Capsule whose radius runs from ra to rb."""
    x = X if x is None else x
    a, b = np.array(a, float), np.array(b, float)
    d = b - a
    t = np.clip(((x - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1)
    return length(x - a[0] - t * d[0], Y - a[1] - t * d[1], Z - a[2] - t * d[2]) - (ra + (rb - ra) * t)


def curve(points):
    """Smooth curve through (y, value) pairs, monotone between them."""
    y, v = np.array(sorted(points), float).T
    h = np.diff(y)
    s = np.diff(v) / h
    m = np.zeros_like(v)
    m[1:-1] = np.where(s[:-1] * s[1:] > 0, 3 * (h[:-1] + h[1:]) / ((2 * h[1:] + h[:-1]) / np.where(s[:-1] == 0, 1, s[:-1]) + (h[1:] + 2 * h[:-1]) / np.where(s[1:] == 0, 1, s[1:])), 0)
    m[0], m[-1] = s[0], s[-1]

    def f(q):
        i = np.clip(np.searchsorted(y, q) - 1, 0, len(h) - 1)
        t = np.clip((q - y[i]) / h[i], 0, 1)
        return (1 + 2 * t) * (1 - t) ** 2 * v[i] + t * (1 - t) ** 2 * h[i] * m[i] + t * t * (3 - 2 * t) * v[i + 1] + t * t * (t - 1) * h[i] * m[i + 1]
    return f


TOP, CHIN = 1.17, -1.13
# Half the width of the head, its front and its back, by height
wide = curve([(CHIN, .09), (-1.105, .180), (-1.06, .272), (-1.0, .356), (-.94, .428), (-.87, .498), (-.79, .558), (-.70, .604), (-.58, .642), (-.43, .670), (-.25, .692), (-.05, .710), (.12, .732), (.3, .75), (.55, .752), (.75, .70), (.92, .60), (1.05, .45), (1.13, .28), (TOP, .10)])
front = curve([(CHIN, .69), (-1.10, .775), (-1.04, .835), (-.94, .868), (-.80, .88), (-.57, .885), (-.3, .87), (0, .855), (.15, .892), (.3, .895), (.55, .85), (.75, .74), (.92, .57), (1.05, .36), (1.13, .16), (TOP, .02)])
back = curve([(CHIN, .38), (-1.09, .17), (-1.0, -.02), (-.85, -.28), (-.67, -.55), (-.4, -.82), (0, -1.02), (.3, -1.08), (.6, -1.02), (.85, -.85), (1.05, -.56), (1.13, -.36), (TOP, -.2)])


def skull(x, y, z):
    yy = np.clip(y, CHIN, TOP)
    w, f, b = wide(yy), front(yy), back(yy)
    c = np.where(yy < -.6, -.02 + (-.6 - yy) * .55, -.02)
    c = np.minimum(c, (f + b) / 2 + .35 * (f - b) / 2)
    n = 2.22 + .13 * np.clip((yy + .35) / .4, 0, 1)  # flatter at the brow, rounder at the mouth
    q = np.where(z > c, ((np.abs(x) / w) ** n + (np.abs(z - c) / (f - c)) ** n) ** (1 / n), length(x / w, (z - c) / (c - b)))
    d = (q - 1) * np.minimum(w, .75)
    over = np.maximum(y - TOP, CHIN - y)
    return np.where(over > 0, np.maximum(d, 0) + over, d)


def skin():
    d = skull(X, Y, Z)
    ax = np.abs(X)
    side = lambda c, r, rot=(0, 0, 0): ellipsoid(c, r, rot, x=ax)
    jaw = [(.14, -.995, .725), (.345, -.885, .47), (.505, -.715, .10), (.60, -.45, -.06)]  # from the chin to the ear
    for a, b, ra, rb in zip(jaw, jaw[1:], (.09, .085, .08), (.085, .08, .055)):
        d = smin(d, cone(a, b, ra, rb, ax), .12)
    d = smin(d, side((.27, -.235, .60), (.25, .185, .205)), .24)  # under the eyes
    d = smin(d, side((.27, .150, .770), (.30, .08, .100), (0, .30, .03)), .20)  # brow
    d = smin(d, ellipsoid((0, .16, .80), (.22, .16, .115)), .16)  # smooth between the brows
    d = smin(d, ellipsoid((0, -.965, .765), (.215, .14, .155)), .18)  # chin
    d = smin(d, ellipsoid((0, -.655, .80), (.33, .23, .125)), .22)  # around the mouth
    d = smin(d, cone((0, .17, .80), (0, -.26, .985), .078, .088), .17)  # nose: bridge, tip, wings
    d = smin(d, ellipsoid((0, -.322, .985), (.098, .086, .095)), .07)
    d = smin(d, side((.110, -.356, .915), (.069, .062, .095)), .055)
    d = smax(d, -side((.262, -.024, 1.0), (.212, .092, .245)), .085)  # room for the eyes
    ear = side((.805, -.26, -.12), (.060, .325, .205), (.12, -.42, -.10))
    ear = smax(ear, -side((.91, -.23, -.03), (.075, .19, .115), (.12, -.42, -.10)), .06)
    d = smin(d, ear, .07)
    neck = np.maximum(length(X / .49, (Z + .13 + (Y + 1.2) * -.10) / .50) - 1, 0) * .5 + np.minimum(length(X / .49, (Z + .13 + (Y + 1.2) * -.10) / .50) - 1, 0) * .5
    neck = smax(neck, Y + .35, .1)
    d = smin(d, neck, .06)
    chest = ellipsoid((0, -2.14, -.12), (1.25, .60, .58))
    d = smin(d, chest, .28)
    return np.maximum(d, -(Y + 2.3))


def hairline(x):
    """Height of the hair above the face, seen from the front. A lobe hangs over the forehead on the viewer's left."""
    return curve([(-.80, .05), (-.70, .23), (-.55, .36), (-.38, .41), (-.22, .40), (-.08, .47), (.08, .585), (.28, .62), (.48, .56), (.62, .40), (.70, .23), (.80, .05)])(np.clip(x, -.8, .8))


def hair(seed=5):
    rng = np.random.default_rng(seed)
    # Points on the scalp, spread evenly
    n = 5200
    i = np.arange(n) + .5
    v = np.stack([np.cos(np.pi * (1 + 5 ** .5) * i) * np.sqrt(1 - (1 - 2 * i / n) ** 2), 1 - 2 * i / n, np.sin(np.pi * (1 + 5 ** .5) * i) * np.sqrt(1 - (1 - 2 * i / n) ** 2)], 1)
    origin = np.array([0, .28, -.08])
    lo, hi = np.zeros(n), np.full(n, 2.)
    for _ in range(26):
        mid = (lo + hi) / 2
        inside = skull(*(origin + v * mid[:, None]).T) < 0
        lo, hi = np.where(inside, mid, lo), np.where(inside, hi, mid)
    p = origin + v * lo[:, None]
    x, y, z = p.T
    low = np.where(z > .42, hairline(x) + .07, np.where(z > .10, -.03 + (z - .10) * .6, np.where(z > -.42, .08, -.28)))  # face, sideburn, ear, neck
    keep = y > low
    p, v = p[keep], v[keep]
    order = rng.permutation(len(p))
    curls = []
    for k in order:
        x, y, z = p[k]
        up = np.clip((y - .05) / .75, 0, 1)
        lift = .105 + .105 * np.clip(y / .5, 0, 1) + .03 * np.sin(5 * x + 2) * up  # full on top and above the ears
        r = .10 + .098 * up
        r *= rng.uniform(.84, 1.18)
        c = p[k] + v[k] * (lift - r * .42)
        if all(np.linalg.norm(c - q[:3]) > .80 * (r + q[3]) * .92 for q in curls):
            curls.append([*c, r])
    # Locks that fall over the forehead, and a few that stand out
    for c in [(-.62, .43, .72, .15), (-.44, .50, .86, .165), (-.24, .52, .94, .165), (-.06, .60, .95, .15), (.12, .74, .90, .17), (.34, .76, .84, .17), (.54, .64, .72, .15), (.68, .42, .52, .12), (-.72, .30, .52, .115),
              (-.90, .60, .1, .16), (-.79, .93, .1, .16), (.90, .70, .12, .16), (.80, .98, .05, .16), (.56, 1.17, .12, .16), (.20, 1.27, .16, .17), (-.18, 1.25, .2, .17), (-.52, 1.13, .18, .16), (.95, .46, .0, .12), (.72, 1.16, -.1, .12), (.05, 1.36, -.05, .12)]:
        curls.append(c)
    curls = np.array(curls)
    d = np.full(X.shape, 9.)
    for cx, cy, cz, r in curls:
        i0 = np.clip(((np.array([cx, cy, cz]) - r - .2 - LO) / STEP).astype(int), 0, N)
        i1 = np.clip(((np.array([cx, cy, cz]) + r + .2 - LO) / STEP).astype(int) + 1, 0, N)
        s = tuple(slice(a, b) for a, b in zip(i0, i1))
        d[s] = smin(d[s], length(X[s] - cx, Y[s] - cy, Z[s] - cz) - r, .045)
    # Fill under the curls
    cap = skull(X, Y, Z) - (.05 + .11 * np.clip((Y - .1) / .7, 0, 1))
    low = np.where(Z > .42, hairline(X) + .02, np.where(Z > .12, -.05 + (Z - .12) * .8, np.where(Z > -.42, .05, -.36)))
    cap = np.maximum(cap, (low - Y) * .8)
    d = smin(d, cap, .05)
    print('curls', len(curls))
    return d


def nets(d):
    """Surface of a sampled field: one point per crossed cell, one quad per crossed edge."""
    inside = d < 0
    cell = np.zeros(tuple(np.array(d.shape) - 1), int)
    total = np.zeros(cell.shape + (3,))
    count = np.zeros(cell.shape)
    corners = [(a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1)]
    s = lambda o: tuple(slice(o[i], d.shape[i] - 1 + o[i]) for i in range(3))
    for a in corners:
        for ax in range(3):
            if a[ax]:
                continue
            b = list(a); b[ax] = 1
            da, db = d[s(a)], d[s(b)]
            hit = (da < 0) != (db < 0)
            t = np.where(hit, da / np.where(hit, da - db, 1), 0)
            for k in range(3):
                total[..., k] += np.where(hit, a[k] + (t if k == ax else 0), 0)
            count += hit
    used = count > 0
    cell[used] = np.arange(used.sum())
    grid = np.stack(np.nonzero(used), 1)
    verts = LO + STEP * (grid + total[used] / count[used][:, None])
    quads = []
    for ax in range(3):
        u, w = (ax + 1) % 3, (ax + 2) % 3
        a = [slice(1, -1)] * 3; a[ax] = slice(0, -1)
        b = [slice(1, -1)] * 3; b[ax] = slice(1, None)
        i0, i1 = inside[tuple(a)], inside[tuple(b)]
        at = np.stack(np.nonzero(i0 != i1), 1)
        flip = i0[i0 != i1]
        base = at + 1; base[:, ax] -= 1
        def q(du, dw):
            c = base.copy(); c[:, u] -= du; c[:, w] -= dw
            return cell[c[:, 0], c[:, 1], c[:, 2]]
        f = np.stack([q(0, 0), q(1, 0), q(1, 1), q(0, 1)], 1)
        f[~flip] = f[~flip][:, ::-1]
        quads.append(f)
    return verts, np.concatenate(quads)


if __name__ == '__main__':
    out = sys.argv[1]
    body = skin()
    v, f = nets(body)
    np.savez(out + '/skin_dense.npz', v=v, f=f)
    print('skin', v.shape, f.shape)
    curls = hair()
    np.savez(out + '/fields.npz', skin=body.astype('f4'), hair=curls.astype('f4'))
    v, f = nets(curls)
    np.savez(out + '/hair_dense.npz', v=v, f=f)
    print('hair', v.shape, f.shape)
