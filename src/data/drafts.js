/* Lu en développement uniquement (npm run dev) : rien de ce fichier n'est publié.
   DRAFTS : projets data PROPOSÉS, non réalisés.
   TODO   : informations encore attendues, par expérience ou projet. */

const T = (fr, en) => ({ fr, en });

export const DRAFTS = [
  {
    id: 'cff', type: 'proj', draft: true, cats: ['data'],
    img: '/media/projets/cff.jpg',
    period: T('2026', '2026'),
    name: T('Ponctualité CFF', 'SBB punctuality'),
    role: T('Projet personnel', 'Personal project'),
    meta: T(
      'Ingestion quotidienne des données ouvertes de circulation (opentransportdata.swiss), modélisation dans PostgreSQL et tableau de bord Power BI des retards par ligne et par gare.',
      'Daily ingestion of open train data (opentransportdata.swiss), modelling in PostgreSQL and a Power BI dashboard of delays by line and station.'
    ),
    tags: ['Python', 'SQL', 'Power BI'],
  },
  {
    id: 'logement-ge', type: 'proj', draft: true, cats: ['data'],
    img: '/media/projets/logement-ge.jpg',
    period: T('2026', '2026'),
    name: T('Logement à Genève', 'Housing in Geneva'),
    role: T('Projet personnel', 'Personal project'),
    meta: T(
      'Modèle en étoile construit sur les données de l’OCSTAT : loyers, taux de vacance et construction par commune, restitués dans un tableau de bord interactif.',
      'Star schema built on OCSTAT open data: rents, vacancy rates and construction by municipality, delivered as an interactive dashboard.'
    ),
    tags: ['SQL', T('Modèle en étoile', 'Star schema'), 'Power BI'],
  },
  {
    id: 'energie-ch', type: 'proj', draft: true, cats: ['data'],
    img: '/media/projets/energie-ch.jpg',
    period: T('2026', '2026'),
    name: T('Énergie suisse', 'Swiss energy'),
    role: T('Projet personnel', 'Personal project'),
    meta: T(
      'Production et consommation d’électricité en Suisse (données ouvertes) : ingestion avec Kafka et Python, tests de qualité automatisés et tableau de bord Power BI.',
      'Electricity production and consumption in Switzerland (open data): ingestion with Kafka and Python, automated data quality checks and a Power BI dashboard.'
    ),
    tags: ['Kafka', 'Python', 'Power BI'],
  },
];

export const TODO = {
  'sncf': [
    'Résultats chiffrés communicables : nombre de tableaux de bord, d’utilisateurs, temps de requête gagné',
    'La SNCF autorise-t-elle ce niveau de détail ?',
  ],
  'vicat': [
    'Résultats chiffrés communicables : nombre de pipelines, temps de déploiement, taux d’échec avant / après',
    'VICAT autorise-t-il ce niveau de détail ?',
  ],
  'webdesignco': [
    'Date de création exacte (mois/année) et nom de ton associé·e (si tu veux le citer)',
    'Nombre de clients / de sites livrés',
    'Ce que la gestion d’entreprise implique pour toi : devis, prospection, facturation… ?',
  ],
  'hola-la-deco': [
    'Activité de Hola la Déco (boutique ? décoratrice ?) et URL du site',
    'Fonctionnalités clés (pages, e-commerce, formulaire, SEO…)',
    'Un résultat concret (mise en ligne, trafic, retour du client…)',
    'Une capture d’écran : public/media/projets/hola-la-deco.jpg',
  ],
  'thermipose': [
    'Année et durée du projet',
    'Ton rôle exact et la stack (React ? WordPress ?)',
    'Fonctionnalités clés et un résultat concret',
    'Une capture d’écran : public/media/projets/thermipose.jpg',
  ],
  'geae-batiment': [
    'Activité de GEAE Bâtiment et URL du site',
    'Année et durée du projet',
    'Ton rôle exact et la stack (React ? WordPress ?)',
    'Fonctionnalités clés et un résultat concret',
    'Une capture d’écran : public/media/projets/geae-batiment.jpg',
  ],
  'belki': [
    'Projet réalisé avec WebDesign&Co ? (si oui, je le range avec les autres sites clients)',
    'Contexte du client et fonctionnement du moteur de réservation',
    'Une capture d’écran : public/media/projets/belki.jpg',
  ],
  'petits-reves': [
    'Projet réalisé avec WebDesign&Co ?',
    'URL, CMS utilisé et ton rôle exact',
    'Une capture d’écran : public/media/projets/petits-reves.jpg',
  ],
  piano: [
    'Depuis quand joues-tu, et comment as-tu appris ?',
    'Ce que tu aimes jouer (morceaux, styles), ce que tu travailles en ce moment',
    'Un enregistrement de toi, même au téléphone : public/media/piano.mp3',
  ],
  langues: ['L’histoire du russe chez toi (famille, enfance), si tu veux la raconter', 'Un certificat d’anglais (TOEIC, IELTS…) ?'],
  etudes: [
    'Bureau des étudiants : depuis quand, combien de membres, ce que tu as organisé',
    'Ambassadeur : salons, journées portes ouvertes, interventions ?',
  ],
  passions: [
    'Moto : laquelle, depuis quand, une route que tu aimes ?',
    'Randonnée : où a été prise la photo de la crête ? Une sortie marquante ?',
    'Cuisine et jeux de société : un plat, un jeu préféré ?',
    'Tes outils : lesquels peut-on citer ici (LifeOS, Compta, Fonte…) ?',
  ],
  ailleurs: ['Une ou deux photos de toi dont tu es content', 'Trois mots que tes proches diraient de toi'],
  histoire: ['Ton histoire en quelques lignes : d’où tu viens, ce qui t’a mené à la data', 'Le travail dont tu es le plus fier, et pourquoi'],
};
