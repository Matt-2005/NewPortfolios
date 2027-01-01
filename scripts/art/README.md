# Images du site

Tout est modélisé par ces scripts : aucun fichier 3D acheté, aucune image générée
par IA. La lumière et les couleurs viennent de `public/media/portrait.jpg`.
Ces outils ne font pas partie du site livré.

```bash
python3.13 -m venv /tmp/art-venv
/tmp/art-venv/bin/pip install mitsuba pillow numpy
export ART_TMP=/tmp/art            # dossier de travail, même valeur pour toute la suite
P=/tmp/art-venv/bin/python

$P scripts/art/render.py keys          # clavier large et haut + check-*.png à regarder
$P scripts/art/render.py crops wide    # touches enfoncées
$P scripts/art/render.py crops tall
$P scripts/art/render.py 404           # octave à laquelle il manque le sol
$P scripts/art/objects.py sncf         # puis vicat, webdesignco (quelques minutes chacun)
$P scripts/art/layers.py horizon       # ciel et crête
$P scripts/art/layers.py export        # WebP + src/data/keys.json
$P scripts/art/layers.py icons
$P scripts/art/layers.py share         # demande g5.ttf : Geologica 560 convertie en TTF dans ART_TMP
```

- `--draft` donne un essai rapide (640 px). Ne jamais l'exporter : `npm test` refuse
  un objet de moins de 1600 px.
- Les contours des touches (`keys.json`) sont la projection du modèle : changer la
  caméra oblige à tout refaire, `crops` compris.
- Le fond des objets est ramené exactement à la couleur CSS de leur page
  (`COLORS` dans `objects.py`, `--cobalt`, `--peri`, `--dawn` dans `base.css`).
