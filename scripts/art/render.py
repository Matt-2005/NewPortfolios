"""Images de synthèse du portfolio : le clavier et les trois objets.

    python render.py keys   [--draft]   clavier large et haut, touches enfoncées, keys.json
    python render.py 404    [--draft]   la même octave avec une touche en moins
    python render.py sncf|vicat|webdesignco [--draft]

Tout est modélisé ici (aucun fichier 3D, aucune image achetée ou générée par IA).
La lumière vient de public/media/portrait.jpg : ses couleurs servent de ciel.
Voir README.md dans ce dossier.
"""
import json
import math
import os
import sys
import tempfile
from pathlib import Path

import mitsuba as mi
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

mi.set_variant('scalar_rgb')
mi.set_log_level(mi.LogLevel.Error)

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public/media/art'
TMP = Path(os.environ.get('ART_TMP') or tempfile.mkdtemp(prefix='art-'))
TMP.mkdir(parents=True, exist_ok=True)
DRAFT = '--draft' in sys.argv
T = mi.ScalarTransform4f

# ————————————————————————————— couleurs —————————————————————————————


def lin(c):
    c = np.asarray(c, dtype=float)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def srgb(c):
    c = np.clip(c, 0, None)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def hexlin(h):
    return lin([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])


def tone(x, exposure=1.0):
    """Courbe douce : les hautes lumières s'arrondissent au lieu de brûler."""
    x = np.clip(x * exposure, 0, None)
    knee = 0.62
    hi = knee + (1 - knee) * (1 - np.exp(-(x - knee) / (1 - knee)))
    return np.where(x < knee, x, hi)


# ————————————————————————————— maillages —————————————————————————————


def write_ply(name, v, f, n=None):
    path = TMP / f'{name}.ply'
    v = np.asarray(v, '<f4')
    props = 'property float x\nproperty float y\nproperty float z\n'
    data = v
    if n is not None:
        props += 'property float nx\nproperty float ny\nproperty float nz\n'
        data = np.hstack([v, np.asarray(n, '<f4')]).astype('<f4')
    f = np.asarray(f, '<i4')
    rec = np.empty(len(f), dtype=[('n', 'u1'), ('i', '<i4', 3)])
    rec['n'] = 3
    rec['i'] = f
    with open(path, 'wb') as o:
        o.write(f'ply\nformat binary_little_endian 1.0\nelement vertex {len(v)}\n{props}element face {len(f)}\n'
                'property list uchar int vertex_indices\nend_header\n'.encode())
        o.write(data.tobytes())
        o.write(rec.tobytes())
    return str(path)


def rounded(poly, radii, steps=6):
    """Polygone (sens direct) aux angles arrondis. Renvoie points et normales sortantes."""
    pts, nrm = [], []
    n = len(poly)
    for i in range(n):
        p0, p, p1 = (np.array(poly[j % n], float) for j in (i - 1, i, i + 1))
        a = (p0 - p) / np.linalg.norm(p0 - p)
        b = (p1 - p) / np.linalg.norm(p1 - p)
        n0, n1 = np.array([-a[1], a[0]]), np.array([b[1], -b[0]])  # normales des deux côtés
        n0, n1 = -np.array([a[1], -a[0]]) * 1.0, n1
        r = radii[i] if hasattr(radii, '__len__') else radii
        cross = -a[0] * b[1] + a[1] * b[0]
        ang = math.acos(np.clip(np.dot(a, b), -1, 1))
        d = r / math.tan(ang / 2)
        s, e = p + a * d, p + b * d
        mid = a + b
        c = p + mid / np.linalg.norm(mid) * (r / math.sin(ang / 2))
        sign = 1 if cross > 0 else -1
        t0, t1 = (s - c), (e - c)
        a0 = math.atan2(t0[1], t0[0])
        da = (math.atan2(t1[1], t1[0]) - a0 + math.pi) % (2 * math.pi) - math.pi
        for k in range(steps + 1):
            th = a0 + da * k / steps
            u = np.array([math.cos(th), math.sin(th)])
            pts.append(c + u * r)
            nrm.append(u * sign)
    return np.array(pts), np.array(nrm)


def earcut(p):
    idx = list(range(len(p)))
    tri = []

    def area(a, b, c):
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    guard = 0
    while len(idx) > 3 and guard < 20000:
        guard += 1
        for k in range(len(idx)):
            i, j, l = idx[k - 1], idx[k], idx[(k + 1) % len(idx)]
            if area(p[i], p[j], p[l]) <= 1e-12:
                continue
            if any(m not in (i, j, l) and area(p[i], p[j], p[m]) >= 0 and area(p[j], p[l], p[m]) >= 0
                   and area(p[l], p[i], p[m]) >= 0 for m in idx):
                continue
            tri.append((i, j, l))
            idx.pop(k)
            break
        else:
            idx.pop(0)
    tri.append(tuple(idx))
    return tri


def loft(name, rings, normals):
    """Empile des anneaux de même nombre de points, du bas vers le haut, et ferme le dessus."""
    m = len(rings[0])
    v = np.vstack(rings)
    n = np.vstack(normals)
    f = []
    for r in range(len(rings) - 1):
        for i in range(m):
            j = (i + 1) % m
            a, b, c, d = r * m + i, r * m + j, (r + 1) * m + j, (r + 1) * m + i
            f += [(a, b, c), (a, c, d)]
    base = len(v)
    top = rings[-1]
    v = np.vstack([v, top])
    n = np.vstack([n, np.tile([0, 0, 1], (m, 1))])
    f += [(base + a, base + b, base + c) for a, b, c in earcut(top[:, :2])]
    return write_ply(name, v, f, n)


def slab(name, poly, z0, z1, radius, bevel, steps=6):
    """Prisme à angles arrondis et arête supérieure adoucie."""
    p, nn = rounded(poly, radius)
    ring = lambda inset, z: np.column_stack([p - nn * inset, np.full(len(p), z)])
    rings = [ring(0, z0)]
    norms = [np.column_stack([nn, np.zeros(len(p))])]
    for k in range(steps + 1):
        th = k / steps * math.pi / 2
        rings.append(ring(bevel * (1 - math.cos(th)), z1 - bevel * (1 - math.sin(th))))
        norms.append(np.column_stack([nn * math.cos(th), np.full(len(p), math.sin(th))]))
    return loft(name, rings, norms)


# ————————————————————————————— lumière —————————————————————————————


def sky_map(az_glow=0.0, warm=1.0, low=0.05, floor=(0.004, 0.006, 0.014)):
    """Ciel panoramique dont les couleurs sont celles de la photo (colonne de gauche = lueur).
    az_glow : direction de la lueur, en radians, 0 = +Y (devant la caméra)."""
    photo = lin(np.asarray(ImageOps.exif_transpose(Image.open(ROOT / 'public/media/portrait.jpg')).convert('RGB'), float) / 255)
    left = np.median(photo[:1240, 80:420], axis=1)   # côté du couchant
    right = np.median(photo[:1060, 1100:1380], axis=1)  # côté opposé, plus pâle
    W, H = 1024, 512
    img = np.zeros((H, W, 3), np.float32)
    for y in range(H):
        el = (0.5 - (y + 0.5) / H) * math.pi  # élévation
        if el <= 0:
            img[y, :] = floor
            continue
        # le ciel de la photo couvre 0 à 50° ; au-dessus on garde sa teinte la plus haute
        s = min(1.0, el / math.radians(50))
        a = left[int((1 - s) * (len(left) - 1))]
        b = right[int((1 - s) * (len(right) - 1))]
        for_x = (np.arange(W) + 0.5) / W * 2 * math.pi
        # convention Mitsuba : voir README ; az = 0 vers +Y après rotation
        d = np.cos(for_x - az_glow)
        k = np.clip(d * 0.5 + 0.5, 0, 1)[:, None] ** 1.5
        row = b * (1 - k) + a * k
        band = math.exp(-((el - low) / 0.10) ** 2)
        glow = np.array([1.0, 0.42, 0.12]) * 5.0 * warm * band * np.clip(d, 0, 1)[:, None] ** 6
        img[y] = row * (0.55 + 0.45 * k) + glow
    return img


def env(img, scale=1.0):
    path = TMP / f'env-{abs(hash(img.tobytes()))}.exr'
    mi.Bitmap(img).write(str(path))
    # l'axe vertical des cartes d'environnement est Y : on le redresse vers Z
    return {'type': 'envmap', 'filename': str(path), 'scale': scale,
            'to_world': T().rotate([1, 0, 0], 90)}


def soft(name, rgb):
    """Panneau lumineux dont les bords s'estompent, pour des reflets sans découpe nette."""
    y, x = np.mgrid[-1:1:64j, -1:1:64j]
    k = np.clip(1 - np.sqrt(x ** 2 + y ** 2), 0, 1) ** 1.2
    path = TMP / f'{name}.exr'
    mi.Bitmap((k[..., None] * np.array(rgb)).astype(np.float32)).write(str(path))
    return str(path)


def softbox(origin, target, w, h, rgb):
    if isinstance(rgb, str):
        radiance = {'type': 'bitmap', 'filename': rgb, 'raw': True}
        return {'type': 'rectangle', 'to_world': T().look_at(origin=origin, target=target, up=[0, 0, 1]) @ T().scale([w, h, 1]),
                'emitter': {'type': 'area', 'radiance': radiance}}
    return {'type': 'rectangle', 'to_world': T().look_at(origin=origin, target=target, up=[0, 0, 1]) @ T().scale([w, h, 1]),
            'emitter': {'type': 'area', 'radiance': {'type': 'rgb', 'value': [float(c) for c in rgb]}}}


# ————————————————————————————— caméra —————————————————————————————


class Camera:
    def __init__(self, eye, target, fov, w, h, shift=0.0):
        self.eye, self.target = np.array(eye, float), np.array(target, float)
        self.fov, self.w, self.h, self.shift = fov, w, h, shift
        f = self.target - self.eye
        self.f = f / np.linalg.norm(f)
        r = np.cross(self.f, [0, 0, 1])
        self.r = r / np.linalg.norm(r)
        self.u = np.cross(self.r, self.f)

    def project(self, p):
        d = np.asarray(p, float) - self.eye
        k = self.w / 2 / math.tan(math.radians(self.fov) / 2) / (d @ self.f)
        return [self.w / 2 + d @ self.r * k, self.h / 2 - d @ self.u * k + self.shift * self.h]

    def sensor(self, spp, crop=None, scale=1.0):
        film = {'type': 'hdrfilm', 'width': round(self.w * scale), 'height': round(self.h * scale), 'pixel_format': 'rgba',
                'component_format': 'float32', 'rfilter': {'type': 'gaussian'}}
        if crop:
            x, y, w, h = crop
            film.update(crop_offset_x=x, crop_offset_y=y, crop_width=w, crop_height=h)
        return {'type': 'perspective', 'fov': self.fov, 'fov_axis': 'x', 'near_clip': 0.1, 'far_clip': 1000,
                'principal_point_offset_y': -self.shift,
                'to_world': T().look_at(origin=self.eye.tolist(), target=self.target.tolist(), up=[0, 0, 1]),
                'film': film, 'sampler': {'type': 'independent', 'sample_count': spp}}


def render(scene, cam, spp, crop=None, scale=1.0, depth=7, seed=0):
    s = mi.load_dict({'type': 'scene', 'integrator': {'type': 'path', 'max_depth': depth, 'hide_emitters': True},
                      'sensor': cam.sensor(spp, crop, scale), **scene})
    return np.array(mi.render(s, seed=seed))


# ————————————————————————————— clavier —————————————————————————————

NOTES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
# axe de chaque touche noire, en largeurs de touche blanche (décalages réels d'un piano)
BLACKS = {'Db': 0.92, 'Eb': 2.08, 'Gb': 3.88, 'Ab': 5.0, 'Bb': 6.12}
WHITES = {'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6}
LEN, FRONT, BW, GAP = 6.4, 2.35, 0.58, 0.022
TOP_W, DROP, PIVOT = 0.46, 0.36, 9.5


def white_poly(i, octave=0):
    """Contour d'une touche blanche, entailles des touches noires comprises."""
    l, r = i + GAP, i + 1 - GAP
    cut = lambda c, side: c + side * (BW / 2 + 0.035)
    left = next((cut(c, 1) for c in BLACKS.values() if abs(c - i) < 0.4), None)
    right = next((cut(c, -1) for c in BLACKS.values() if abs(c - (i + 1)) < 0.4), None)
    p = [(l, 0), (r, 0)]
    rad = [0.075, 0.075]
    if right:
        p += [(r, FRONT - 0.04), (right, FRONT - 0.04), (right, LEN)]
        rad += [0.04, 0.04, 0.04]
    else:
        p += [(r, LEN)]
        rad += [0.04]
    if left:
        p += [(left, LEN), (left, FRONT - 0.04), (l, FRONT - 0.04)]
        rad += [0.04, 0.04, 0.04]
    else:
        p += [(l, LEN)]
        rad += [0.04]
    return [(x + octave * 7, y) for x, y in p], rad


def white_mesh(i):
    p, rad = white_poly(i)
    return slab(f'w{i}', p, -0.95, 0, rad, 0.032)


def black_mesh(note):
    """Ébène : plus étroite en haut, nez incliné, arêtes douces."""
    c = BLACKS[note]
    levels = [(BW, 0.0, -0.9), (BW, 0.0, -0.02)]
    rect = lambda w, y0: [(c - w / 2, FRONT + y0), (c + w / 2, FRONT + y0), (c + w / 2, LEN), (c - w / 2, LEN)]
    rings, norms = [], []
    nose, top, bev = 0.34, 0.5, 0.07
    for w, y0, z in levels:
        p, n = rounded(rect(w, y0), [0.075, 0.075, 0.075, 0.075])
        rings.append(np.column_stack([p, np.full(len(p), z)]))
        norms.append(np.column_stack([n, np.full(len(p), 0.15)]))
    p, n = rounded(rect(TOP_W + 2 * 0.02, nose - 0.04), [0.075, 0.075, 0.075, 0.075])
    tilt = np.where(n[:, 1] < -0.5, 0.62, 0.18)
    for k in range(7):
        th = k / 6 * math.pi / 2
        q = p - n * bev * (1 - math.cos(th))
        rings.append(np.column_stack([q, np.full(len(p), top - bev * (1 - math.sin(th)))]))
        m = np.column_stack([n * math.cos(th), tilt * math.cos(th) + math.sin(th)])
        norms.append(m)
    norms = [m / np.linalg.norm(m, axis=1, keepdims=True) for m in norms]
    return loft(f'b{note}', rings, norms)


IVORY = {'type': 'roughplastic', 'distribution': 'ggx', 'alpha': 0.045, 'int_ior': 1.52, 'nonlinear': True,
         'diffuse_reflectance': {'type': 'rgb', 'value': [0.86, 0.845, 0.80]}}
EBONY = {'type': 'roughplastic', 'distribution': 'ggx', 'alpha': 0.07, 'int_ior': 1.55,
         'diffuse_reflectance': {'type': 'rgb', 'value': [0.006, 0.006, 0.008]}}


def press(on):
    a = math.degrees(math.asin(DROP / PIVOT))
    return T().translate([0, PIVOT, 0]) @ T().rotate([1, 0, 0], a) @ T().translate([0, -PIVOT, 0]) if on else T()


def piano(pressed=(), missing=(), span=(-2, 3)):
    whites = {n: white_mesh(i) for n, i in WHITES.items()}
    blacks = {n: black_mesh(n) for n in BLACKS}
    d = {'ivory': {**IVORY, 'id': 'ivory'}, 'ebony': {**EBONY, 'id': 'ebony'}}
    for o in range(*span):
        for n, path in {**whites, **blacks}.items():
            if o == 0 and n in missing:
                continue
            d[f'k{o + 9}{n}'] = {'type': 'ply', 'filename': path,
                                 'to_world': T().translate([o * 7, 0, 0]) @ press(o == 0 and n in pressed),
                                 'bsdf': {'type': 'ref', 'id': 'ivory' if n in WHITES else 'ebony'}}
    # lit de feutre rouge sous les touches, visible seulement dans les interstices
    d['bed'] = {'type': 'rectangle', 'to_world': T().translate([3.5, LEN / 2, -1.0]) @ T().scale([30, LEN / 2, 1]),
                'bsdf': {'type': 'diffuse', 'reflectance': {'type': 'rgb', 'value': [0.05, 0.012, 0.01]}}}
    return d


def piano_light():
    return {
        'sky': env(sky_map(az_glow=-0.45, warm=1.0), 1.9),
        # soleil rasant, derrière à gauche : ombres longues des touches noires
        'sun': softbox([-13, 15, 5.2], [3, 2, 0], 0.8, 0.8, [1500, 640, 230]),
        # bande de couchant qui se reflète dans le vernis de l'ivoire
        'west': softbox([-5, 24, 9.5], [3.5, 3, 0], 12, 5, soft('west', [10.5, 4.3, 1.5])),
        # ciel froid au-dessus, qui garde l'ivoire lisible
        'top': softbox([7, -8, 13], [3.5, 2.5, 0], 5, 4, [2.0, 2.4, 3.5]),
    }


def framed(eye, target, w, margin=0.012, lip=-0.9):
    """Cadre l'octave bord à bord : 7 touches blanches sur toute la largeur."""
    cam = Camera(eye, target, 40, w, w)
    span = cam.project([7.03, 0, 0])[0] - cam.project([-0.03, 0, 0])[0]
    cam.fov = math.degrees(2 * math.atan(math.tan(math.radians(20)) * span / w))
    top = min(cam.project([x, LEN, 0.5])[1] for x in (0, 3.5, 7)) - margin * w
    bottom = min(cam.project([x, 0, lip])[1] for x in (0, 3.5, 7))
    cam.h = int(round(bottom - top))
    # recentrage vertical par décalage optique : les verticales restent droites
    cam.shift = ((w - cam.h) / 2 - top) / cam.h
    return cam


VIEWS = {
    'wide': framed([3.5, -11.2, 4.7], [3.5, 2.3, 0.0], 2400, lip=-0.8),
    'tall': framed([3.5, -7.6, 11.6], [3.5, 2.6, 0.0], 1080),
}


def outline(cam, note):
    """Contour cliquable, calculé en projetant la géométrie."""
    if note in WHITES:
        p, _ = white_poly(WHITES[note])
        pts = [(x, y, 0) for x, y in p]
        l, r = pts[0], pts[1]
        # la face avant appartient aussi à la touche
        pts = [(l[0], 0, -0.95), (r[0], 0, -0.95)] + pts[1:] + [pts[0]]
        return [cam.project(q) for q in pts]
    c = BLACKS[note]
    w, t = BW / 2, TOP_W / 2
    pts = [cam.project(q) for q in [
        (c - w, FRONT, 0), (c + w, FRONT, 0), (c + w, LEN, 0), (c - w, LEN, 0),
        (c - t, FRONT + 0.34, 0.5), (c + t, FRONT + 0.34, 0.5), (c + t, LEN, 0.5), (c - t, LEN, 0.5)]]
    return hull(pts)


def hull(pts):
    pts = sorted(map(tuple, pts))

    def half(ps):
        h = []
        for p in ps:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (p[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (p[0] - h[-2][0]) <= 0:
                h.pop()
            h.append(p)
        return h[:-1]
    return [list(p) for p in half(pts) + half(pts[::-1])]


def clip_poly(poly, w, h):
    return [[round(min(max(x, 0), w), 1), round(min(max(y, 0), h), 1)] for x, y in poly]


def finish(px, exposure=1.0):
    """Linéaire prémultiplié → image RGBA."""
    a = np.clip(px[..., 3:4], 0, 1)
    rgb = np.where(a > 1e-4, px[..., :3] / np.maximum(a, 1e-4), 0)
    out = np.concatenate([srgb(tone(rgb, exposure)), a], axis=-1)
    return Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA')


def keys():
    scale = 0.4 if DRAFT else 1.0
    spp = 64 if DRAFT else 640
    data = {}
    for view, cam in VIEWS.items():
        light = piano_light()
        up = render({**piano(), **light}, cam, spp, scale=scale)
        np.save(TMP / f'{view}.npy', up)
        img = finish(up)
        img.save(TMP / f'keys-{view}.png')
        data[view] = {'w': cam.w, 'h': cam.h, 'keys': []}
        for n in NOTES:
            poly = clip_poly(outline(cam, n), cam.w, cam.h)
            data[view]['keys'].append({'note': n, 'black': n in BLACKS, 'poly': poly})
        check = img.convert('RGBA').resize((cam.w, cam.h))
        dr = ImageDraw.Draw(check)
        for k in data[view]['keys']:
            dr.line([tuple(p) for p in k['poly'] + k['poly'][:1]], fill=(255, 0, 80, 255), width=4)
        check.save(TMP / f'check-{view}.png')
    (TMP / 'keys.json').write_text(json.dumps(data))
    print(TMP)
    return data


def feather(a, inside, crop, cam, width):
    """Fond la découpe dans le clavier : l'ombre déplacée ne s'arrête jamais net au bord du cadre."""
    x, y, w, h = crop
    yy, xx = np.mgrid[0:h, 0:w]
    far = np.full((h, w), 1e9)
    for d, free in ((xx, x > 0), (w - 1 - xx, x + w < cam.w), (yy, y > 0), (h - 1 - yy, y + h < cam.h)):
        if free:
            far = np.minimum(far, d)
    ramp = np.clip(far / width, 0, 1)
    a[..., 3] *= np.maximum(ramp * ramp * (3 - 2 * ramp), inside)


def crops(view):
    """Chaque touche enfoncée, réduite à ce qui change vraiment, rangée sur une planche."""
    cam = VIEWS[view]
    data = json.loads((TMP / 'keys.json').read_text())[view]
    up = np.load(TMP / f'{view}.npy')
    light = piano_light()
    parts = []
    for k in data['keys']:
        xs, ys = [p[0] for p in k['poly']], [p[1] for p in k['poly']]
        pad = 46 if view == 'wide' else 26
        x0, y0 = max(0, int(min(xs)) - pad), max(0, int(min(ys)) - 8)
        x1, y1 = min(cam.w, int(max(xs)) + pad), min(cam.h, int(max(ys)) + pad)
        crop = (x0, y0, x1 - x0, y1 - y0)
        down = render({**piano(pressed=(k['note'],)), **light}, cam, 512, crop=crop)
        a = np.asarray(finish(down), float)
        b = np.asarray(finish(up[y0:y1, x0:x1]), float)
        diff = np.abs(a - b).max(axis=-1)
        m = Image.fromarray(np.clip(diff * 10, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))
        m = np.clip((np.asarray(m, float) - 34) / 46, 0, 1)
        m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4)), float) / 255
        # la touche elle-même est toujours remplacée en entier
        inside = Image.new('L', (x1 - x0, y1 - y0), 0)
        ImageDraw.Draw(inside).polygon([(px - x0, py - y0) for px, py in k['poly']], fill=255)
        core = np.asarray(inside.filter(ImageFilter.GaussianBlur(1.5)), float) / 255
        a[..., 3] = a[..., 3] * np.maximum(m, core)
        feather(a, core, crop, cam, pad * 0.9)
        parts.append((k, crop, Image.fromarray(a.astype(np.uint8), 'RGBA')))
    # planche : rangement simple en lignes
    W = 2400 if view == 'wide' else 1080
    x = y = row = 0
    for k, c, im in parts:
        if x + c[2] > W:
            x, y, row = 0, y + row + 4, 0
        k['crop'] = dict(x=c[0], y=c[1], w=c[2], h=c[3])
        k['atlas'] = dict(x=x, y=y)
        x += c[2] + 4
        row = max(row, c[3])
    sheet = Image.new('RGBA', (W, y + row), (0, 0, 0, 0))
    for k, c, im in parts:
        sheet.paste(im, (k['atlas']['x'], k['atlas']['y']))
    data['atlas'] = dict(w=W, h=y + row)
    sheet.save(TMP / f'keys-{view}-down.png')
    (TMP / f'keys-{view}.json').write_text(json.dumps(data))


if __name__ == '__main__':
    what = sys.argv[1]
    if what == 'keys':
        keys()
    elif what == 'crops':
        crops(sys.argv[2])
    elif what == '404':
        cam = VIEWS['wide']
        finish(render({**piano(missing=('G',)), **piano_light()}, cam, 64 if DRAFT else 512, scale=0.4 if DRAFT else 2 / 3)).save(TMP / 'keys-missing.png')
