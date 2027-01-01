"""Les trois objets : rail (SNCF), béton en trois blocs (VICAT), fenêtres de verre (WebDesign&Co).

    python objects.py sncf|vicat|webdesignco [--draft]

Chaque objet est posé sur une laque de la couleur de sa page. Une deuxième image, sans
l'objet, sert de référence : en divisant l'une par l'autre, le fond redevient exactement
la couleur CSS et l'ombre comme les reflets sont conservés. L'image se fond donc dans la page.
"""
from render import *  # noqa: F401,F403

COLORS = {'sncf': '#27519A', 'vicat': '#6F7DBB', 'webdesignco': '#F6E3B5'}


def noise(shape, seed, octaves=6, base=3, gain=0.55):
    """Bruit fractal en 3D, échantillonné par interpolation : sert à user les surfaces."""
    rng = np.random.default_rng(seed)
    grids = [rng.standard_normal((base * 2 ** o + 2,) * 3) for o in range(octaves)]

    def f(p):  # p dans [0, 1]^3
        out = np.zeros(len(p))
        amp = 1.0
        for o, g in enumerate(grids):
            q = np.clip(p, 0, 0.9999) * (base * 2 ** o)
            i = q.astype(int)
            t = q - i
            t = t * t * (3 - 2 * t)
            v = 0
            for dx in (0, 1):
                for dy in (0, 1):
                    for dz in (0, 1):
                        w = ((t[:, 0] if dx else 1 - t[:, 0]) * (t[:, 1] if dy else 1 - t[:, 1]) * (t[:, 2] if dz else 1 - t[:, 2]))
                        v = v + w * g[i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz]
            out += amp * v
            amp *= gain
        return out
    return f


def grid_box(name, size, res, displace):
    """Boîte finement maillée, déformée par displace(points, normales)."""
    sx, sy, sz = size
    V, F = [], []
    base = 0
    for axis in range(3):
        for sign in (-1, 1):
            u, v = [a for a in range(3) if a != axis]
            nu, nv = max(2, int(size[u] * res)), max(2, int(size[v] * res))
            a, b = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv), indexing='ij')
            p = np.zeros((nu * nv, 3))
            p[:, u], p[:, v], p[:, axis] = a.ravel(), b.ravel(), (sign + 1) / 2
            V.append(p)
            i = np.arange((nu - 1) * nv).reshape(nu - 1, nv)[:, :-1].ravel()
            q = np.stack([i, i + nv, i + nv + 1, i + 1], 1)
            flip = (sign > 0) ^ (axis == 1)
            t = np.vstack([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
            F.append((t if flip else t[:, ::-1]) + base)
            base += len(p)
    V = np.vstack(V)
    F = np.vstack(F)
    return write_ply(name, displace(V) , F)


def sky(scale, glow=-0.5):
    return env(sky_map(az_glow=glow, warm=0.8, floor=(0.03, 0.04, 0.07)), scale)


def lacquer(color, alpha=0.32):
    return {'type': 'rectangle', 'to_world': T().scale([400, 400, 1]),
            'bsdf': {'type': 'roughplastic', 'alpha': alpha, 'int_ior': 1.45, 'nonlinear': True,
                     'diffuse_reflectance': {'type': 'rgb', 'value': [float(c) for c in hexlin(color)]}}}


def sncf():
    """Un tronçon de voie : deux rails, des traverses en béton, leurs attaches."""
    d = {}
    steel = {'type': 'roughconductor', 'material': 'Cr', 'alpha': 0.16, 'distribution': 'ggx', 'id': 'steel'}
    worn = {'type': 'roughconductor', 'material': 'Cr', 'alpha': 0.05, 'distribution': 'ggx', 'id': 'worn'}
    rust = {'type': 'roughplastic', 'alpha': 0.3, 'diffuse_reflectance': {'type': 'rgb', 'value': [0.20, 0.095, 0.055]}, 'id': 'rust'}
    d.update(steel=steel, worn=worn, rust=rust)
    # profil de rail (patin, âme, champignon), demi-largeurs selon la hauteur
    prof = [(0.75, 0), (0.75, 0.10), (0.70, 0.15), (0.30, 0.30), (0.10, 0.45), (0.085, 0.7), (0.085, 1.05), (0.12, 1.22),
            (0.355, 1.36), (0.37, 1.42), (0.37, 1.60)]
    head = [(0.37, 1.60), (0.36, 1.66), (0.32, 1.71), (0.25, 1.74), (0.12, 1.755), (0.0, 1.76)]
    R = 0.62  # échelle du rail : 17 cm de haut pour 1,435 m d'écartement
    prof, head = ([(w * R, z * R) for w, z in q] for q in (prof, head))
    L = 15.5

    def extrude(name, half):
        side = half + [(-w, z) for w, z in half[::-1] if w > 0]
        v = [(x, y, z) for y in (-L / 2, L / 2) for x, z in side]
        m = len(side)
        f = []
        for i in range(m - 1):
            f += [(i, i + 1 + m, i + 1), (i, i + m, i + 1 + m)]
        caps = earcut(np.array(side))
        f += [(a, b, c) for a, b, c in caps] + [(m + c, m + b, m + a) for a, b, c in caps]
        return write_ply(name, v, [t[::-1] for t in f])
    body, cap = extrude('rail', prof), extrude('head', head)
    gauge = 5.5
    for side, x in (('l', -gauge / 2), ('r', gauge / 2)):
        place = T().translate([x, 0, 0.98])
        d[f'rail{side}'] = {'type': 'ply', 'filename': body, 'face_normals': True, 'to_world': place, 'bsdf': {'type': 'twosided', 'b': {'type': 'ref', 'id': 'rust'}}}
        d[f'head{side}'] = {'type': 'ply', 'filename': cap, 'to_world': place, 'face_normals': False, 'bsdf': {'type': 'twosided', 'b': {'type': 'ref', 'id': 'worn'}}}
    grain = noise(None, 4)
    for k in range(6):
        def shape(p, k=k):
            q = p.copy()
            n = grain((p * [0.9, 0.25, 0.25] + [0.01, 0.08 * k, 0.1]) % 1.0)
            c = np.abs(p[:, 0] - 0.5) * 2
            top = 1.05 - 0.10 * np.exp(-((c - 0.0) / 0.3) ** 2)
            taper = 1 - 0.16 * p[:, 2]
            out = np.empty_like(q)
            out[:, 0] = (q[:, 0] - 0.5) * 9.6 + n * 0.006
            out[:, 1] = (q[:, 1] - 0.5) * 1.15 * taper + n * 0.008
            out[:, 2] = q[:, 2] * top + n * 0.008 * p[:, 2]
            return out
        y = (k - 2.5) * 2.45
        d[f'sleeper{k}'] = {'type': 'ply', 'filename': grid_box(f'sl{k}', (9.6, 1.1, 1.0), 26, shape), 'to_world': T().translate([0, y, 0]),
                            'bsdf': {'type': 'twosided', 'b': {'type': 'diffuse', 'reflectance': {'type': 'rgb', 'value': [0.40, 0.385, 0.37]}}}}
        for x in (-gauge / 2, gauge / 2):
            for s in (-1, 1):
                i = f'{k}{int(x * 10)}{s}'.replace('-', 'm')
                d['clip' + i] = {'type': 'cube', 'to_world': T().translate([x + s * 0.5, y, 1.09]) @ T().rotate([0, 1, 0], s * 14) @ T().scale([0.15, 0.2, 0.04]),
                                 'bsdf': {'type': 'ref', 'id': 'steel'}}
                d['bolt' + i] = {'type': 'cylinder', 'p0': [x + s * 0.57, y, 0.95], 'p1': [x + s * 0.57, y, 1.24], 'radius': 0.07, 'bsdf': {'type': 'twosided', 'b': {'type': 'ref', 'id': 'steel'}}}
                d['cap' + i] = {'type': 'sphere', 'center': [x + s * 0.57, y, 1.24], 'radius': 0.1, 'bsdf': {'type': 'ref', 'id': 'steel'}}
    light = {'sky': sky(2.6, glow=0.5),
             'sun': softbox([-24, 22, 11], [0, 0, 1], 2.0, 2.0, [900, 440, 190]),
             'west': softbox([10, 40, 14], [0, 0, 1], 16, 6, [5, 2.6, 1.3]),
             'top': softbox([-4, -16, 20], [0, 0, 0], 9, 9, [3.4, 3.7, 4.4])}
    return d, light, Camera([-13.5, -20.5, 11.5], [0.35, -0.35, 0.1], 40, 1600, 1200)


def vicat():
    """Un bloc de béton fendu en trois : la passerelle d'API séparée en trois images."""
    d = {}
    n1, n2, n3 = noise(None, 11, 6, 3, 0.56), noise(None, 23, 7, 4, 0.72), noise(None, 31, 6, 7, 0.72)
    H, D, W = 4.6, 3.6, [2.3, 1.7, 2.5]
    cuts = [0, W[0], W[0] + W[1], sum(W)]
    tot = cuts[-1]
    gaps = [-1.0, 0.0, 1.05]
    for k in range(3):
        def shape(p, k=k):
            x = cuts[k] + p[:, 0] * W[k]
            g = np.column_stack([x / tot, p[:, 1], p[:, 2]])
            # surface de coffrage : lisse, quelques bulles ; surface fendue : rugueuse
            fine = n2(g)
            pore = np.clip(n3(g) - 2.1, 0, None) * 0.06
            out = np.column_stack([x, p[:, 1] * D, p[:, 2] * H])
            edge = np.minimum.reduce([np.where(q < 0.5, q, 1 - q) * s for q, s in ((p[:, 1], D), (p[:, 2], H))])
            for face, inner in ((0, k > 0), (1, k < 2)):
                on = np.abs(p[:, 0] - face) < 1e-6
                if inner:
                    cut = k if face == 0 else k + 1
                    h = np.column_stack([np.full(on.sum(), 0.2 + 0.3 * cut), p[on, 1], p[on, 2]])
                    out[on, 0] += n1(h) * 0.17 + n2(h) * 0.035
                else:
                    out[on, 0] += fine[on] * 0.006 * (1 if face else -1) - pore[on] * (1 if face else -1)
            # le bord des autres faces suit la cassure
            for face, inner in ((0, k > 0), (1, k < 2)):
                if inner:
                    cut = k if face == 0 else k + 1
                    t = p[:, 0] if face == 0 else 1 - p[:, 0]
                    m = (np.abs(p[:, 0] - face) >= 1e-6)
                    h = np.column_stack([np.full(m.sum(), 0.2 + 0.3 * cut), p[m, 1], p[m, 2]])
                    out[m, 0] += (n1(h) * 0.17 + n2(h) * 0.035) * np.clip(1 - t[m] * 3, 0, 1)
            for ax in (1, 2):
                for face in (0, 1):
                    on = np.abs(p[:, ax] - face) < 1e-6
                    s = 1 if face else -1
                    out[on, ax] += s * (fine[on] * 0.005 - pore[on])
            # arêtes légèrement épaufrées
            wear = np.clip(0.07 - edge, 0, None) * 0.35
            c = np.array([0, D / 2, H / 2])
            out[:, 1:] -= (out[:, 1:] - c[1:]) / c[1:] * wear[:, None]  # proportionnel : aucune couture au milieu
            out[:, 2] -= out[:, 2].min()
            return out - [tot / 2, D / 2, 0]
        mesh = grid_box(f'blk{k}', (W[k], D, H), int(next((a[6:] for a in sys.argv if a.startswith('--res=')), 20 if DRAFT else 64)), shape)
        turn = [-7, 3, 12][k]
        d[f'block{k}'] = {'type': 'ply', 'filename': mesh, 'face_normals': DRAFT,
                          'to_world': T().translate([gaps[k], [0.25, -0.35, 0.5][k], 0]) @ T().translate([(cuts[k] + cuts[k + 1] - tot) / 2, 0, 0]) @ T().rotate([0, 0, 1], turn)
                          @ T().translate([-(cuts[k] + cuts[k + 1] - tot) / 2, 0, 0]),
                          'bsdf': {'type': 'twosided', 'b': {'type': 'diffuse', 'reflectance': {'type': 'rgb', 'value': [0.50, 0.485, 0.46]}}}}
    light = {'sky': sky(2.2, glow=-0.9),
             'sun': softbox([-11, 13, 27], [0, 0, 1.5], 1.9, 1.9, [620, 305, 128]),
             'top': softbox([10, -14, 18], [0, 0, 0], 8, 8, [1.9, 2.2, 3.2])}
    return d, light, Camera([-3.4, -19, 7.0], [0.5, 0, 1.75], 38, 1600, 1200)


def webdesignco():
    """Des fenêtres de verre superposées, comme des pages ouvertes."""
    d = {}
    panes = [
        # x, y, largeur, hauteur, teinte
        (-1.2, 2.1, 6.4, 4.6, [0.30, 0.48, 0.86]),
        (1.5, 0.5, 5.4, 3.7, [0.97, 0.42, 0.14]),
        (-0.9, -0.9, 3.9, 2.9, [0.62, 0.68, 0.93]),
        (3.0, -2.1, 1.9, 3.3, [0.96, 0.93, 0.88]),
    ]
    for i, (x, y, w, h, tint) in enumerate(panes):
        t = 0.16
        def plate(name, pw, ph, r, th):
            p = [(-pw / 2, -ph / 2), (pw / 2, -ph / 2), (pw / 2, ph / 2), (-pw / 2, ph / 2)]
            pts, n = rounded(p, r, 14)
            m = len(pts)
            b = 0.035
            rings = []
            for inset, z in ((b, -th / 2), (0, -th / 2 + b), (0, th / 2 - b), (b, th / 2)):
                rings.append(np.column_stack([pts - n * inset, np.full(m, z)]))
            v = np.vstack(rings)
            f = [(r_ * m + a, r_ * m + (a + 1) % m, (r_ + 1) * m + (a + 1) % m) for r_ in range(3) for a in range(m)]
            f += [(r_ * m + a, (r_ + 1) * m + (a + 1) % m, (r_ + 1) * m + a) for r_ in range(3) for a in range(m)]
            f += [(3 * m + a, 3 * m + b_, 3 * m + c) for a, b_, c in earcut(pts)]
            f += [(c, b_, a) for a, b_, c in earcut(pts)]
            return write_ply(name, v, f)
        stand = T().translate([x, y, h / 2 + 0.02]) @ T().rotate([0, 0, 1], [-5, 4, -3, 7][i]) @ T().rotate([1, 0, 0], 90)
        d[f'glass{i}'] = {'type': 'ply', 'filename': plate(f'g{i}', w, h, 0.34, t), 'face_normals': True, 'to_world': stand,
                          'bsdf': {'type': 'principledthin', 'base_color': {'type': 'rgb', 'value': tint}, 'roughness': 0.035,
                                   'spec_trans': 0.86, 'eta': 1.5, 'diff_trans': 0.9}}
        # barre de titre : une réglette plus claire en haut de chaque fenêtre
        d[f'bar{i}'] = {'type': 'ply', 'filename': plate(f'bar{i}', w - 0.5, 0.2, 0.09, 0.08), 'face_normals': True,
                        'to_world': stand @ T().translate([0, h / 2 - 0.36, 0.13]),
                        'bsdf': {'type': 'roughplastic', 'alpha': 0.08, 'diffuse_reflectance': {'type': 'rgb', 'value': [0.9, 0.88, 0.83]}}}
    light = {'sky': sky(2.0, glow=0.6),
             'sun': softbox([13, 19, 42], [0, 0, 1], 9, 9, [92, 60, 38]),
             'top': softbox([-9, -12, 16], [0, 0, 1], 8, 8, [5.0, 5.0, 5.3])}
    return d, light, Camera([-5.6, -19.5, 9.2], [-0.15, 0, 1.6], 35.5, 1600, 1200)


def smooth(img, sigma):
    """Flou large appliqué au fond seul : la référence ne doit apporter aucun bruit."""
    pad = int(sigma * 3)
    k = np.exp(-np.arange(-pad, pad + 1) ** 2 / (2 * sigma ** 2))
    k /= k.sum()
    for ax in (0, 1):
        p = np.pad(img, [(pad, pad) if a == ax else (0, 0) for a in range(3)], mode='edge')
        img = np.apply_along_axis(lambda m: np.convolve(m, k, 'valid'), ax, p)
    return img


def main(name):
    objects, light, cam = {'sncf': sncf, 'vicat': vicat, 'webdesignco': webdesignco}[name]()
    scale, spp = (0.4, 64) if DRAFT else (1.0, 900)
    floor = {'floor': lacquer(COLORS[name])}
    # plusieurs passes indépendantes : on écarte les extrêmes, donc les points blancs parasites
    def robust(sc, n):
        runs = np.sort(np.stack([render({**sc, **light}, cam, n // 9, scale=scale, depth=10, seed=i)[..., :3] for i in range(9)]), axis=0)
        return runs[1:-2].mean(axis=0)
    save = TMP / f'{name}-{scale}.npz'
    if '--finish' in sys.argv:  # reprend un calcul déjà fait : seules les retouches changent
        full, plate, mask = (np.load(save)[k] for k in ('full', 'plate', 'mask'))
    else:
        full = robust({**objects, **floor}, spp)
        plate = smooth(robust(floor, spp), 7 * scale)
        mask = render({**objects, **light}, cam, 32, scale=scale)[..., 3:4]
        np.savez(save, full=full, plate=plate, mask=mask)
    flat = hexlin(COLORS[name])
    light_rgb = np.maximum(plate, 1e-4) / flat  # lumière reçue par le sol, pixel par pixel
    grey = light_rgb @ np.array([0.2126, 0.7152, 0.0722])
    # grain du sol : flou pondéré qui n'emprunte rien à l'objet
    hole = 1 - np.clip(mask, 0, 1)
    bare = np.asarray(Image.fromarray(((hole[..., 0] > 0.999) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)), float)[..., None] / 255
    soft_floor = smooth(full * bare, 6 * scale) / np.maximum(smooth(bare, 6 * scale), 1e-3)
    soft_floor = np.where(smooth(bare, 6 * scale) > 0.02, soft_floor, full)
    full = full * (1 - hole) + soft_floor * hole
    # sol : ramené à la couleur exacte de la page ; objet : garde la teinte de sa lumière
    keep = 0.3 if name == 'webdesignco' else 0.8  # le verre laisse voir le sol : il suit sa teinte
    white = (keep * grey[..., None] + (1 - keep) * light_rgb) * mask + light_rgb * (1 - mask)
    out = full / white
    # courbe douce qui laisse la couleur du fond intacte
    over = np.maximum(out / np.maximum(flat.max(), 0.55), 0)
    lim = max(float(flat.max()), 0.55)
    out = np.where(over < 1, out, lim + (1.02 - lim) * (1 - np.exp(-(out - lim) / (1.02 - lim))))
    img = Image.fromarray((np.clip(srgb(out), 0, 1) * 255 + 0.5).astype(np.uint8))
    # les bords rejoignent exactement la couleur de la page
    w, h = img.size
    m = Image.new('L', (w, h), 0)
    ImageDraw.Draw(m).rectangle([w * 0.05, h * 0.05, w * 0.95, h * 0.95], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(w * 0.018))
    flat8 = Image.new('RGB', (w, h), COLORS[name])
    Image.composite(img, flat8, m).save(TMP / f'{name}.png')


if __name__ == '__main__':
    main(sys.argv[1])
