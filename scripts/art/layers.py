"""Découpe la photo en deux plans (ciel, crête) pour la séquence « 2028 », puis exporte
toutes les images en WebP, avec l'image de partage.

    python layers.py horizon    plans du ciel et de la crête
    python layers.py export     PNG de rendu (ART_TMP) → public/media/art/*.webp et keys.json
    python layers.py share      og-image.jpg
    python layers.py icons      icônes de l'application
"""
import json
import os
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public/media/art'
TMP = Path(os.environ.get('ART_TMP', '.'))
PHOTO = ROOT / 'public/media/portrait.jpg'
OUT.mkdir(parents=True, exist_ok=True)


def horizon():
    im = ImageOps.exif_transpose(Image.open(PHOTO)).convert('RGB')
    a = np.asarray(im, float)
    top, bottom = 620, 1560  # bande utile : du bleu au pied de la crête
    a = a[top:bottom]
    lum = a @ [0.2126, 0.7152, 0.0722]
    h, w = lum.shape
    # le sol commence au premier pixel sombre en partant du haut, colonne par colonne
    soft = np.clip((92 - lum) / 54, 0, 1)
    first = np.array([np.argmax(soft[240:, x] > 0.5) + 240 for x in range(w)])
    yy = np.arange(h)[:, None]
    mask = np.where(yy > first[None, :] + 3, 1.0, soft * (yy > first[None, :] - 5))
    # contours de la silhouette : les trous clairs entre bras et corps restent du ciel
    for x in range(1060, 1160):
        col = soft[:, x]
        mask[:, x] = np.where(yy[:, 0] < 590, np.where(yy[:, 0] > first[x] - 5, col, 0), mask[:, x])
    mask = np.clip(mask, 0, 1)
    # ciel reconstruit derrière la crête : chaque ligne relie les couleurs visibles de part et d'autre
    sky = a.copy()
    seen = yy < first[None, :] - 9
    seen[:, 1058:1168] &= yy < 425
    for y in range(h):
        xs = np.flatnonzero(seen[y])
        if len(xs) < 30:
            sky[y:] = sky[y - 1]
            break
        for c in range(3):
            sky[y, :, c] = np.interp(np.arange(w), xs, a[y, xs, c])
        # à droite de la dernière colonne visible, le ciel garde sa couleur du dessus
        hold = np.clip((np.arange(w) - xs.max()) / 320, 0, 1)[:, None]
        sky[y] = sky[y] * (1 - hold) + sky[y - 1] * hold
    s = Image.fromarray(sky.astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))
    low = Image.fromarray(sky.astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))
    under = Image.fromarray(np.where(seen, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))
    s = Image.composite(low, s, under)
    ridge = np.dstack([np.minimum(a, 58), mask * 255]).astype(np.uint8)
    # le bas de la crête rejoint l'encre de la page
    ink = np.array([12, 18, 38])
    k = np.clip((yy - 640) / 250, 0, 1)[..., None]
    ridge[..., :3] = (ridge[..., :3] * (1 - k) + ink * k).astype(np.uint8)
    r = Image.fromarray(ridge, 'RGBA')
    for im, name in ((s, 'horizon-sky'), (r, 'horizon-ridge')):
        im.save(OUT / f'{name}.webp', quality=82, method=6, alpha_quality=90)
        im.resize((800, round(800 * h / w)), Image.LANCZOS).save(OUT / f'{name}-800.webp', quality=80, method=6, alpha_quality=88)
    test = s.convert('RGBA')
    test.alpha_composite(r)
    test.convert('RGB').save(TMP / 'horizon-check.jpg')
    print(w, h)


def save(im, name, width=None, q=80):
    if width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f'{name}.webp', quality=q, method=6, alpha_quality=85)
    print(name, im.size, (OUT / f'{name}.webp').stat().st_size // 1024, 'ko')


def export():
    keys = {}
    for view in ('wide', 'tall'):
        keys[view] = json.loads((TMP / f'keys-{view}.json').read_text())
        save(Image.open(TMP / f'keys-{view}.png'), f'keys-{view}', q=78)
        save(Image.open(TMP / f'keys-{view}-down.png'), f'keys-{view}-down', q=72)
    save(Image.open(TMP / 'keys-wide.png'), 'keys-sm', 1400, 78)
    save(Image.open(TMP / 'keys-missing.png'), 'keys-missing', 1600, 76)
    (ROOT / 'src/data/keys.json').write_text(json.dumps(keys, separators=(',', ':')) + '\n')
    for n in [x for x in ('sncf', 'vicat', 'webdesignco') if (TMP / f'{x}.png').exists()]:
        im = Image.open(TMP / f'{n}.png').convert('RGB')
        save(im, n, q=84)
        save(im, f'{n}-800', 800, 82)


def share():
    """Image affichée quand le lien est partagé. Polices : TTF tirés des woff2 du site (voir README)."""
    W, H = 1200, 630
    k = Image.open(TMP / 'keys-wide.png')
    k = k.resize((1290, round(1290 * k.height / k.width)), Image.LANCZOS)
    top = H - k.height + 120
    line = top + round(k.height * 0.148)
    stops = [(0, (22, 36, 77)), (.46, (39, 81, 154)), (.72, (63, 98, 168)), (.85, (111, 125, 187)), (.955, (246, 227, 181)), (1, (240, 138, 60))]
    a = np.zeros((H, W, 3), np.uint8)
    for y in range(H):
        t = min(1, y / line)
        a[y] = [np.interp(t, [s[0] for s in stops], [s[1][c] for s in stops]) for c in range(3)]
    im = Image.fromarray(a).convert('RGBA')
    im.alpha_composite(k.crop((45, 0, 45 + W, H - top)), (0, top))
    d = ImageDraw.Draw(im)
    d.text((56, 30), 'Matthew Le', font=ImageFont.truetype(str(TMP / 'g5.ttf'), 118), fill='#F5F6FA')
    d.text((62, 178), 'Premier poste data en Suisse, 2028', font=ImageFont.truetype(str(TMP / 'g5.ttf'), 34), fill='#F5F6FA')
    im.convert('RGB').save(ROOT / 'public/og-image.jpg', quality=86, optimize=True)


def icons():
    """Deux touches blanches, une noire, sur la nuit du site."""
    S = 1024
    im = Image.new('RGB', (S, S), '#16244D')
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([168, -60, 500, 800], 56, fill='#F5F6FA')
    d.rounded_rectangle([524, -60, 856, 880], 56, fill='#F5F6FA')
    d.rounded_rectangle([524, 780, 856, 880], 56, fill='#F08A3C')
    d.rectangle([524, 780, 856, 826], fill='#F08A3C')
    d.rounded_rectangle([404, -60, 620, 470], 40, fill='#0C1226')
    for name, n in (('icon-512', 512), ('icon-192', 192), ('apple-touch-icon', 180)):
        im.resize((n, n), Image.LANCZOS).save(ROOT / f'public/{name}.png', optimize=True)


if __name__ == '__main__':
    globals()[sys.argv[1]]()
