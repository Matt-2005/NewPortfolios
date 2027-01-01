# Portfolio de Matthew Le

Site personnel en français et en anglais, destiné aux recruteurs suisses.
React 19, Vite et react-router. Le site livré n'utilise aucune bibliothèque
d'animation : le défilement est celui du navigateur.

## Commandes

```bash
npm install      # première fois
npm run dev      # développement → http://localhost:5173
npm test         # contrôles (voir plus bas)
npm run build    # build de production → dist/
npm run preview  # prévisualiser le build → http://localhost:4173
```

## Structure

```
index.html              entrée Vite : balises de partage, schema.org, polices
public/fonts/           Geologica et Literata, latin et cyrillique (licence OFL)
public/media/           photo, logos, CV, piano.mp3 : voir le README dedans
public/media/audio/     Chopin : enregistrement libre, dessin des notes, LICENCE.md
public/media/art/       clavier, objets, horizon : produits par scripts/art
scripts/art/            modèles 3D et découpe de la photo (Python, hors du site)
scripts/check.mjs       contrôles lancés par npm test
scripts/piano-roll.mjs  notes estimées depuis le MP3, à lancer à la main (ffmpeg)
scripts/sitemap.mjs     sitemap.xml, généré après chaque build
src/
  App.jsx               routes, focus à chaque page, silence à chaque changement
  i18n/lang.jsx         langue FR / EN : t('fr', 'en') ou t({ fr, en })
  data/
    profile.js          contact, statut, langues, disponibilité, liens, CV
    personal.js         histoire, piano, langues, études, passions, caractère, photos
    relief.json         altitudes réelles du trajet Bruxelles – Valais
    content.js          parcours, partition (TIMELINE) et compétences
    projects.js         expériences et projets
    drafts.js           brouillons et questions en attente (développement seul)
    keys.json           contours des touches, calculés par scripts/art
  lib/                  score.js (dates → notes), piano.js (son), timeline.js
  components/story/     RoadScene, PianoScene, IceBreaker (page « Moi »)
  components/           Keyboard, ScorePlayer, Horizon, PageLink, Nav, FsMenu…
  pages/                /  /a-propos  /projets  /projets/:id  /contact  404
  styles/               base.css, sections.css, instrument.css, story.css
legacy/                 ancienne version statique (référence, supprimable)
```

## Idée directrice

Matthew joue du piano et travaille avec des données : le site est un instrument
alimenté par ses vraies dates. Recherche, choix et revue critique :
`docs/direction-2027-01.md`.

- **Clavier** (`Keyboard.jsx`) : les touches blanches ouvrent le parcours, les
  noires les passions. L'image et les boutons partagent la même boîte : ne jamais
  la recadrer.
- **Partition** (`ScorePlayer.jsx`) : chaque entrée de `TIMELINE` tient une note
  de son début à sa fin. Le son est synthétisé, et coupé tant qu'on ne le demande pas.
- **Horizon 2028** (`Horizon.jsx`) : la photo en deux plans, l'année derrière la crête.
- **Route** (`RoadScene.jsx`, `lib/relief.js`) : son histoire sur le vrai relief du
  trajet. La moto avance avec le défilement grâce à `ViewTimeline`, sans écouteur.
- **Pièce** (`PianoScene.jsx`) : Chopin par un autre pianiste, crédité. Le fichier
  n'est chargé qu'au clic ; les touches descendent avec les notes estimées.
- **Dé** (`IceBreaker.jsx`) : six questions à lui poser.
- Une couleur par expérience, prise dans la photo. Les touches servent aussi de
  navigation, de filtres et de boutons.
- Mouvement en CSS et transitions de page du navigateur. Ni WebGL, ni bibliothèque
  d'animation, ni écoute du défilement. Tout est fixe avec `prefers-reduced-motion`.
- **Démonstrations** (`components/demos/`) : champ `demo` d'un projet, données
  fictives signalées. **Sites en direct** (`LiveSite.jsx`) : champ `site`.

## Contrôles (`npm test`)

Le contrôle échoue si l'enregistrement perd sa licence, si une touche du clavier ne tombe plus sur son image, si la
partition ne suit plus les dates, si un brouillon est publié, si un effet qui ralentissait le défilement revient (boucle
d'animation, écoute du défilement, canvas, flou…), si une police est chargée
depuis un autre site, si un texte manque dans une langue ou si un fichier cité
n'existe pas.

## Ménage restant

Les fichiers de l'ancien design sont encore là, mais plus rien ne les importe :
ils ne sont pas chargés par les visiteurs. À supprimer par petits lots, chacun
dans son propre changement, en relançant `npm test` et `npm run build` :

1. `src/pages/home/` et `src/pages/apropos/` ;
2. les composants de la liste « À supprimer plus tard » donnée par `npm test` ;
3. le reste de cette liste (`context`, `hooks`, `lib`, `styles/signature.css`) ;
4. `public/media/alpes-*.webp`, les polices Archivo et Libre, leurs licences ;
5. `npm uninstall gsap lenis`, une fois les lots 1 à 3 faits.

## Notes

- **Photos** : déposer les fichiers dans `public/media/photos/` et les citer dans
  `PERSONAL.photos` (`personal.js`). Rien ne s'affiche tant que la liste est vide.
- **Textes** : n'écrire que des faits vérifiables. Les questions en attente
  sont dans `TODO` (`drafts.js`), affichées seulement avec `npm run dev`.
- **Projets « brouillon »** (`DRAFTS`, `drafts.js`) : proposés, non réalisés,
  visibles seulement avec `npm run dev`.
- **Référencement** : titre, description et adresse canonique mis à jour à
  chaque page (`src/hooks/useDocumentTitle.js`). Le domaine (matthewle.fr) est
  défini dans ce fichier, dans `index.html`, `public/robots.txt` et
  `scripts/sitemap.mjs`.
- **Déploiement** : sur Vercel, `vercel.json` renvoie toutes les routes vers
  `index.html`. Les fichiers de `/fonts/` sont gardés un an en cache : changer
  leur nom si on les remplace.
