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
public/fonts/           Archivo et Libre Caslon Display (licence OFL)
public/media/           photos, logos, CV, film : voir le README dedans
scripts/check.mjs       contrôles lancés par npm test
scripts/sitemap.mjs     sitemap.xml, généré après chaque build
src/
  App.jsx               routes, en-tête, pied de page, focus à chaque page
  i18n/lang.jsx         langue FR / EN : t('fr', 'en') ou t({ fr, en })
  data/
    profile.js          contact, statut, langues, disponibilité, liens, CV
    content.js          parcours, frise (TIMELINE) et compétences
    projects.js         expériences et projets
  components/           Nav, FsMenu (téléphone), Footer, Section, ExperienceRow…
  pages/                /  /a-propos  /projets  /projets/:id  /contact  404
  styles/               base.css (éléments communs), sections.css (pages),
                        signature.css (frise, démonstrations, code)
legacy/                 ancienne version statique (référence, supprimable)
```

## Message du site

Montrer à un recruteur un profil data et IA qui va vers la conduite de projet,
avec l'objectif de devenir data manager. Dans `content.js` : `KEY_FIGURES`
(repères), `TRAJECTORY` (responsabilités), `LEARNING` (appris puis appliqué).
Ce qui n'a pas encore eu lieu porte la mention « prévu » ou « objectif ».

## Principes de design

- Idée directrice : le vrai parcours, dessiné comme des données, est l'identité
  graphique. Aucun graphique décoratif : tout vient de `content.js`.
- Trame de 12 colonnes : intitulé en 1–4 et contenu en 5–12, ou section `wide`
  (intitulé au-dessus, contenu sur toute la largeur).
- Archivo pour les titres, le texte et les chiffres (resserrés à 75 %).
  Libre Caslon Display seulement à partir de 26 px : introductions, date de la
  frise, e-mail, page suivante.
- Blanc, gris froid, bleu nuit. Le rouge veut dire « maintenant, et contact » :
  mois en cours, étape actuelle, bloc contact, page active (et les erreurs).
- Pas de carte, d'ombre portée ni de dégradé décoratif.
- Mouvement en CSS seulement : la frise se trace à l'ouverture ; au défilement,
  les filets se tracent et les blocs montent de 24 px (`animation-timeline`).
  Le texte n'est jamais masqué, et tout est fixe avec `prefers-reduced-motion`.

## Signature technique

- **Frise** (`Timeline.jsx`) : dessinée depuis `TIMELINE`. Une case =
  un mois ; pleine = effectué, contour = futur ou année dont le mois est inconnu.
  `PeriodStrip.jsx` en reprend le dessin en petit sur les expériences.
- **Points** (`DotField.jsx`) : champ `dots` de `KEY_FIGURES`, un point par unité.
- **Escalier** : `state` de `TRAJECTORY` (`done`, `now`, `next`).
- **Démonstrations** (`components/demos/`) : champ `demo` d'un projet. Chargées
  seulement sur leur page, avec des données fictives signalées comme telles.
- **Sites en direct** (`LiveSite.jsx`) : champ `site`. Si un site refuse d'être
  intégré, mettre `embed: false` : il ne reste que le lien.

## Contrôles (`npm test`)

Le contrôle échoue si un effet qui ralentissait le défilement revient (boucle
d'animation, écoute du défilement, canvas, flou…), si une police est chargée
depuis un autre site, si un texte manque dans une langue ou si un fichier cité
n'existe pas.

## Ménage restant

Les fichiers de l'ancien design (animations) sont encore dans `src/`, mais plus
rien ne les importe : ils ne sont pas livrés aux visiteurs. `npm test` en donne
la liste. À supprimer par petits lots, puis `npm uninstall gsap lenis`.

## Notes

- **Textes** : n'écrire que des faits vérifiables. Les questions en attente
  sont dans les champs `todo` de `projects.js`, affichés seulement avec
  `npm run dev`.
- **Projets « brouillon »** : `draft: true` = projet proposé, non réalisé,
  visible seulement avec `npm run dev`.
- **Référencement** : titre, description et adresse canonique mis à jour à
  chaque page (`src/hooks/useDocumentTitle.js`). Le domaine (matthewle.fr) est
  défini dans ce fichier, dans `index.html`, `public/robots.txt` et
  `scripts/sitemap.mjs`.
- **Déploiement** : sur Vercel, `vercel.json` renvoie toutes les routes vers
  `index.html`. Les fichiers de `/fonts/` sont gardés un an en cache : changer
  leur nom si on les remplace.
