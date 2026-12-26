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
npm run mesure   # Lighthouse sur le build → src/data/mesures.js (Chrome requis)
npm run preview  # prévisualiser le build → http://localhost:4173
```

## Structure

```
index.html              entrée Vite : balises de partage, schema.org, polices
public/fonts/           Libre Caslon Display et Libre Franklin (licence OFL)
public/media/           photos, logos, CV, film : voir le README dedans
scripts/check.mjs       contrôles lancés par npm test
scripts/sitemap.mjs     sitemap.xml, généré après chaque build
src/
  App.jsx               routes, en-tête, pied de page, focus à chaque page
  i18n/lang.jsx         langue FR / EN : t('fr', 'en') ou t({ fr, en })
  data/
    profile.js          contact, statut, langues, disponibilité, liens, CV
    content.js          parcours, frise (TIMELINE) et compétences
    mesures.js          résultats Lighthouse, écrits par npm run mesure
    projects.js         expériences et projets
  components/           Nav, FsMenu (téléphone), Footer, Section, ExperienceRow…
  pages/                /  /a-propos  /projets  /projets/:id  /contact  404
  styles/               base.css (éléments communs), sections.css (pages),
                        signature.css (frise, démonstrations, code)
legacy/                 ancienne version statique (référence, supprimable)
```

## Principes de design

- Trame de 12 colonnes : intitulé en colonnes 1–4, contenu en 5–12.
- Titres en Libre Caslon Display, tout le reste en Libre Franklin.
- Blanc, gris froid, bleu nuit ; le rouge ne sert qu'à la page active, au
  curseur de date de la frise et aux erreurs.
- Pas de carte, d'ombre, de dégradé ni d'animation au défilement. Le mouvement
  ne suit qu'une action du visiteur.

## Signature technique

- **Frise** (`Timeline.jsx`) : dessinée depuis `TIMELINE`. Barre pleine =
  période effectuée ; trait fin = futur, ou année dont le mois est inconnu.
- **Démonstrations** (`components/demos/`) : champ `demo` d'un projet. Chargées
  seulement sur leur page, avec des données fictives signalées comme telles.
- **Sites en direct** (`LiveSite.jsx`) : champ `site`. Si un site refuse d'être
  intégré, mettre `embed: false` : il ne reste que le lien.
- **Chiffres** (`SiteFigures.jsx`) : relevés dans le navigateur du visiteur.
  Lighthouse apparaît après `npm run build`, `npm run mesure`, puis un nouveau
  `npm run build`. Ne jamais remplir `mesures.js` à la main.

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
