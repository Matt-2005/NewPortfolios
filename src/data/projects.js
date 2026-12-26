/* Source unique des expériences ET des projets.
   Chaque entrée a une ligne (accueil, /projets) et sa page détaillée
   (/projets/<id>). Ordre du tableau = ordre d'affichage.

   type: 'exp'  → expérience professionnelle      type: 'proj' → projet
   parent       → id de l'expérience dont le projet fait partie
                  (ex. les sites clients de WebDesign&Co)
   home: true   → affiché sur l'accueil
   draft: true  → projet data PROPOSÉ, non réalisé : visible en dev uniquement
   todo         → infos manquantes : liste des questions affichée en dev
                  sur la page du projet (jamais en production)
   img          → capture facultative, affichée seulement si le fichier existe

   demo         → démonstration jouable : 'report' ou 'pipeline'
   site         → { url, embed } : site en ligne ; embed: true permet de
                  l'essayer dans la page (false : lien seul)

   detail : contenu de la page
     intro     paragraphe d'ouverture
     facts     fiche [{ k, v }]
     context   paragraphes « Contexte »
     missions  [{ title, text }] « Contributions »
     results   paragraphes « Résultats »
   Tous les textes sont { fr, en }.

   Garder la forme « id: '…', » en début de ligne : scripts/sitemap.mjs la lit. */

const T = (fr, en) => ({ fr, en });

export const PROJECTS = [
  /* ——————————————— Expériences ——————————————— */
  {
    id: 'sncf', type: 'exp', home: true, cats: ['exp', 'data'],
    period: T('Juillet 2026 – aujourd’hui', 'July 2026 – present'),
    company: 'SNCF', demo: 'report',
    name: T('Développeur et ingénieur BI en alternance', 'Developer and BI engineer (work-study)'),
    meta: T(
      'Je fais évoluer une application de suivi de conformité utilisée par une trentaine de responsables cybersécurité et de RSSI, pour environ 1 000 projets, et je construis le reporting Power BI de la direction.',
      'I develop a compliance-tracking application used by around thirty cybersecurity managers and CISOs, covering some 1,000 projects, and build the Power BI reporting for senior management.'
    ),
    tags: ['Power BI', 'DAX', 'SQL', 'PostgreSQL', 'Spring Boot', 'Angular'],
    detail: {
      intro: T(
        'À la direction Cybersécurité de SNCF Holding, à Lyon, je partage mon temps entre le développement d’une application interne et la Business Intelligence.',
        'In the cybersecurity division of SNCF Holding in Lyon, I divide my time between developing an internal application and business intelligence.'
      ),
      facts: [
        { k: T('Période', 'Period'), v: T('Juillet 2026 – aujourd’hui', 'July 2026 – present') },
        { k: T('Contrat', 'Contract'), v: T('Alternance, deuxième année d’expérience', 'Work-study, second year of experience') },
        { k: T('Lieu', 'Location'), v: T('Lyon', 'Lyon') },
        { k: T('Équipe', 'Team'), v: T('5 personnes', '5 people') },
        { k: T('Utilisateurs', 'Users'), v: T('Une trentaine : responsables cybersécurité et RSSI', 'Around thirty: cybersecurity managers and CISOs') },
      ],
      context: [
        T(
          'Le groupe ferroviaire SNCF compte environ 284 000 collaborateurs ; sa Holding assure les services communs, dont la cybersécurité. Mon équipe accompagne la mise en conformité des projets informatiques du groupe, du cahier des charges à la mise en production.',
          'The SNCF rail group has around 284,000 employees; its Holding provides shared services, including cybersecurity. My team supports the compliance of the group’s IT projects, from specifications to production.'
        ),
      ],
      missions: [
        {
          title: T('Recueil et priorisation des besoins', 'Gathering and prioritising requirements'),
          text: T(
            'Je présente les nouveautés aux utilisateurs, recueille leurs retours et évalue la portée de chaque demande. Les priorités et les choix techniques sont arrêtés deux fois par semaine avec mon tuteur et la responsable de projet.',
            'I demonstrate new features to users, collect their feedback and assess the scope of each request. Priorities and technical choices are settled twice a week with my mentor and the project manager.'
          ),
        },
        {
          title: T('Reporting Power BI pour la direction', 'Power BI reporting for senior management'),
          text: T(
            'Je croise les données de l’application avec d’autres sources internes : nettoyage des tables, modèle en étoile et mesures DAX. La direction dispose ainsi d’une vue d’ensemble de l’avancement des projets.',
            'I combine the application’s data with other internal sources: table cleaning, star schema and DAX measures. This gives senior management an overall view of project progress.'
          ),
        },
        {
          title: T('Évolution de l’application de suivi', 'Development of the tracking application'),
          text: T(
            'J’ai repris le développement d’une application Angular et Spring Boot, successeur d’un outil Power Apps. J’en assure la maintenance et j’y ajoute les fonctions demandées par les utilisateurs, avec un contrôle des droits d’accès au niveau de l’API.',
            'I took over development of an Angular and Spring Boot application that replaced a Power Apps tool. I maintain it and add the features users request, with access rights enforced at API level.'
          ),
        },
        {
          title: T('Performance de la base de données', 'Database performance'),
          text: T(
            'J’analyse les temps d’exécution et j’optimise les requêtes SQL sur PostgreSQL, afin que l’application reste rapide avec environ 1 000 projets enregistrés.',
            'I analyse execution times and tune SQL queries on PostgreSQL, so that the application stays fast with around 1,000 projects on record.'
          ),
        },
        {
          title: T('Vers la gestion du projet', 'Towards managing the project'),
          text: T(
            'En 2027, je dois prendre en charge la plus grande partie de la gestion du projet, toujours en alternance et sous la responsabilité de mon tuteur.',
            'In 2027, I am due to take on most of the management of the project, still on a work-study contract and under my mentor’s responsibility.'
          ),
        },
      ],
      results: [
        T(
          'Les responsables concernés consultent en un seul endroit l’avancement des projets de leur périmètre, et la direction suit l’ensemble dans Power BI.',
          'The managers concerned can check the progress of projects in their remit in one place, and senior management follows the whole portfolio in Power BI.'
        ),
      ],
    },
    todo: [
      'Résultats chiffrés communicables : nombre de tableaux de bord, d’utilisateurs, temps de requête gagné',
      'La SNCF autorise-t-elle ce niveau de détail ?',
    ],
  },
  {
    id: 'vicat', type: 'exp', home: true, cats: ['exp'],
    period: T('Octobre 2025 – juin 2026', 'October 2025 – June 2026'),
    company: 'VICAT', demo: 'pipeline',
    name: T('Ingénieur DevOps en alternance', 'DevOps engineer (work-study)'),
    meta: T(
      'J’ai fiabilisé les pipelines de déploiement et mené la montée de version de la passerelle d’API d’un groupe cimentier présent dans 12 pays, dont la Suisse.',
      'I made deployment pipelines more reliable and led the API gateway upgrade for a cement group operating in 12 countries, including Switzerland.'
    ),
    tags: ['AWS', 'Terraform', 'Docker', 'Kafka', 'WSO2', 'GitLab CI/CD'],
    detail: {
      intro: T(
        'À la direction informatique du groupe VICAT, j’ai automatisé, fiabilisé et sécurisé le déploiement des applications, entre les équipes de développement et d’exploitation.',
        'In the IT department of the VICAT group, I automated, secured and improved the reliability of application deployments, working between the development and operations teams.'
      ),
      facts: [
        { k: T('Période', 'Period'), v: T('Octobre 2025 – juin 2026', 'October 2025 – June 2026') },
        { k: T('Contrat', 'Contract'), v: T('Alternance : 3 jours en entreprise et 2 jours à l’école par semaine', 'Work-study: 3 days at work and 2 days at school per week') },
        { k: T('Lieu', 'Location'), v: T('L’Isle-d’Abeau (Isère), siège du groupe', 'L’Isle-d’Abeau (Isère, France), group headquarters') },
        { k: T('Équipe', 'Team'), v: T('Pôle DevOps de la direction informatique', 'DevOps team, IT department') },
      ],
      context: [
        T(
          'Fondé en 1853, VICAT produit du ciment, du béton et des granulats : plus de 10 000 collaborateurs dans 12 pays, dont la Suisse. Le pôle DevOps assure la disponibilité, la sécurité et la mise à jour des applications du groupe, hébergées chez AWS.',
          'Founded in 1853, VICAT produces cement, concrete and aggregates, with over 10,000 employees in 12 countries including Switzerland. The DevOps team keeps the group’s applications, hosted on AWS, available, secure and up to date.'
        ),
      ],
      missions: [
        {
          title: T('Montée de version de la passerelle d’API', 'API gateway upgrade'),
          text: T(
            'J’ai fait passer WSO2 API Manager de la version 4.2 à la version 4.6. Cette évolution imposait de séparer les composants : j’ai réparti les conteneurs Docker en trois images et redéfini l’architecture AWS en Terraform, pour une gestion des API plus robuste et plus sûre.',
            'I upgraded WSO2 API Manager from version 4.2 to 4.6. The new version required separate components: I split the Docker containers into three images and redefined the AWS architecture in Terraform, making API management more robust and secure.'
          ),
        },
        {
          title: T('Fiabilité des pipelines CI/CD', 'CI/CD pipeline reliability'),
          text: T(
            'J’ai repris les pipelines GitLab existants, identifié les points de blocage et corrigé les configurations YAML et Terraform, afin que les équipes de développement puissent livrer sans interruption.',
            'I took over the existing GitLab pipelines, identified the blocking points and corrected the YAML and Terraform configurations, so that development teams could release without interruption.'
          ),
        },
        {
          title: T('Migration d’une application vers AWS', 'Migration of an application to AWS'),
          text: T(
            'Une application développée hors de l’infrastructure du groupe devait la rejoindre. J’ai créé l’environnement AWS nécessaire, migré l’interface, le serveur et la base de données, puis redéployé l’ensemble en production après validation.',
            'An application built outside the group’s infrastructure had to be brought in. I created the AWS environment, migrated the front end, back end and database, then redeployed everything to production after review.'
          ),
        },
        {
          title: T('Messagerie Kafka et alignement des environnements', 'Kafka messaging and environment alignment'),
          text: T(
            'Sur un projet d’échanges entre applications par Kafka, j’ai aligné les environnements local et de production, pour supprimer les anomalies dues aux écarts de configuration et accélérer les mises en production.',
            'On a project connecting applications through Kafka, I aligned the local and production environments to remove faults caused by configuration differences and speed up releases.'
          ),
        },
      ],
      results: [
        T(
          'Les pipelines sont de nouveau opérationnels, les erreurs de déploiement ont diminué et la passerelle d’API a été mise à niveau.',
          'The pipelines are operational again, deployment errors have decreased and the API gateway has been upgraded.'
        ),
      ],
    },
    todo: [
      'Résultats chiffrés communicables : nombre de pipelines, temps de déploiement, taux d’échec avant / après',
      'VICAT autorise-t-il ce niveau de détail ?',
    ],
  },
  {
    id: 'webdesignco', type: 'exp', home: true, cats: ['exp', 'dev'],
    period: T('2024 – aujourd’hui', '2024 – present'),
    company: 'WebDesign&Co',
    name: T('Cofondateur', 'Co-founder'),
    meta: T(
      'J’ai cofondé une agence de création de sites web, dont j’assure la conception, le développement, la maintenance et la gestion.',
      'I co-founded a web design agency, where I handle design, development, maintenance and running the business.'
    ),
    site: { url: 'https://webdesignco.agency/', embed: true },
    tags: ['React', 'WordPress', 'Figma'],
    detail: {
      intro: T(
        'Agence de création de sites web professionnels, cofondée en 2024 et menée en parallèle de mes études.',
        'A professional web design agency, co-founded in 2024 and run alongside my studies.'
      ),
      facts: [
        { k: T('Période', 'Period'), v: T('2024 – aujourd’hui', '2024 – present') },
        { k: T('Rôle', 'Role'), v: T('Cofondateur', 'Co-founder') },
        { k: T('Activité', 'Business'), v: T('Création et maintenance de sites web', 'Website design, development and maintenance') },
      ],
      missions: [
        {
          title: T('Sites des clients', 'Client websites'),
          text: T(
            'Je conduis les projets du besoin du client à la mise en ligne : maquettes, développement et suivi.',
            'I take projects from the client’s requirements to launch: mock-ups, development and follow-up.'
          ),
        },
        {
          title: T('Site de l’agence', 'Agency website'),
          text: T(
            'J’ai conçu le site sous Figma et l’ai développé en React ; j’en assure la maintenance.',
            'I designed the website in Figma and built it in React; I also maintain it.'
          ),
        },
        {
          title: T('Gestion de l’entreprise', 'Running the business'),
          text: T(
            'Je participe à la gestion de l’entreprise, en parallèle de mes études et de mon alternance.',
            'I take part in running the business, alongside my studies and my work-study position.'
          ),
        },
      ],
    },
    todo: [
      'Date de création exacte (mois/année) et nom de ton associé·e (si tu veux le citer)',
      'Nombre de clients / de sites livrés',
      'Ce que la gestion d’entreprise implique pour toi : devis, prospection, facturation… ?',
    ],
  },

  /* ——————————————— Projets ——————————————— */
  {
    id: 'hola-la-deco', type: 'proj', parent: 'webdesignco', cats: ['dev'],
    period: T('Décembre 2024 – mars 2025', 'December 2024 – March 2025'),
    img: '/media/projets/hola-la-deco.jpg',
    name: T('Hola la Déco', 'Hola la Déco'),
    meta: T(
      'Conception et développement du site WordPress, seul en charge du projet, du recueil du besoin à la mise en ligne.',
      'Design and development of the WordPress website, with sole responsibility from requirements to launch.'
    ),
    tags: ['WordPress', 'Figma'],
    detail: {
      facts: [
        { k: T('Période', 'Period'), v: T('Décembre 2024 – mars 2025', 'December 2024 – March 2025') },
        { k: T('Cadre', 'Setting'), v: T('Stage à temps partiel', 'Part-time internship') },
        { k: T('Rôle', 'Role'), v: T('Seul en charge du projet', 'Sole responsibility for the project') },
      ],
      missions: [
        {
          title: T('Conduite du projet', 'Project management'),
          text: T(
            'J’ai piloté le projet seul, du recueil du besoin à la mise en ligne.',
            'I ran the project on my own, from gathering requirements to launch.'
          ),
        },
        {
          title: T('Maquettes et développement', 'Mock-ups and development'),
          text: T('J’ai dessiné les maquettes sous Figma, puis développé le site sous WordPress.', 'I drew the mock-ups in Figma, then built the website in WordPress.'),
        },
      ],
    },
    todo: [
      'Activité de Hola la Déco (boutique ? décoratrice ?) et URL du site',
      'Fonctionnalités clés (pages, e-commerce, formulaire, SEO…)',
      'Un résultat concret (mise en ligne, trafic, retour du client…)',
      'Une capture d’écran : public/media/projets/hola-la-deco.jpg',
    ],
  },
  {
    id: 'thermipose', type: 'proj', parent: 'webdesignco', cats: ['dev'],
    img: '/media/projets/thermipose.jpg',
    site: { url: 'https://thermipose.fr/', embed: true },
    name: T('Thermipose', 'Thermipose'),
    meta: T('Site web réalisé pour Thermipose avec WebDesign&Co.', 'Website built for Thermipose with WebDesign&Co.'),
    role: T('Conception et développement', 'Design and development'),
    todo: [
      'Année et durée du projet',
      'Ton rôle exact et la stack (React ? WordPress ?)',
      'Fonctionnalités clés et un résultat concret',
      'Une capture d’écran : public/media/projets/thermipose.jpg',
    ],
  },
  {
    id: 'geae-batiment', type: 'proj', parent: 'webdesignco', cats: ['dev'],
    img: '/media/projets/geae-batiment.jpg',
    name: T('GEAE Bâtiment', 'GEAE Bâtiment'),
    meta: T('Site web réalisé pour GEAE Bâtiment avec WebDesign&Co.', 'Website built for GEAE Bâtiment with WebDesign&Co.'),
    role: T('Conception et développement', 'Design and development'),
    todo: [
      'Activité de GEAE Bâtiment et URL du site',
      'Année et durée du projet',
      'Ton rôle exact et la stack (React ? WordPress ?)',
      'Fonctionnalités clés et un résultat concret',
      'Une capture d’écran : public/media/projets/geae-batiment.jpg',
    ],
  },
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
  {
    id: 'belki', type: 'proj', cats: ['dev'],
    img: '/media/projets/belki.jpg',
    site: { url: 'https://cabanebelki.matthewle.fr/', embed: true },
    period: T('2024', '2024'),
    name: T('Cabanes Belki', 'Cabanes Belki'),
    role: T('Conception et développement', 'Design and development'),
    meta: T(
      'Site sur mesure avec réservation en ligne pour des hébergements en pleine nature, de la maquette à la mise en production.',
      'Custom website with online booking for nature lodges, from mock-up to production.'
    ),
    tags: ['React', 'GSAP'],
    todo: [
      'Projet réalisé avec WebDesign&Co ? (si oui, je le range avec les autres sites clients)',
      'Contexte du client et fonctionnement du moteur de réservation',
      'Une capture d’écran : public/media/projets/belki.jpg',
    ],
  },
  {
    id: 'petits-reves', type: 'proj', cats: ['dev'],
    img: '/media/projets/petits-reves.jpg',
    period: T('2024', '2024'),
    name: T('Petits Rêves d’Enfants', 'Petits Rêves d’Enfants'),
    role: T('Intégration', 'Front-end integration'),
    meta: T(
      'Site d’une association humanitaire, avec collecte de dons en ligne et une attention portée à l’accessibilité.',
      'Website for a humanitarian charity, with online donations and attention to accessibility.'
    ),
    tags: ['CMS', 'SEO'],
    todo: [
      'Projet réalisé avec WebDesign&Co ?',
      'URL, CMS utilisé et ton rôle exact',
      'Une capture d’écran : public/media/projets/petits-reves.jpg',
    ],
  },
  {
    id: 'above-geneve', type: 'proj', cats: ['creative'],
    img: '/media/projets/above-lyon.jpg',
    period: T('2025', '2025'),
    name: T('Above Genève', 'Above Geneva'),
    role: T('Pilotage du drone et montage', 'Drone pilot and editor'),
    meta: T(
      'Court-métrage tourné au drone FPV au-dessus de la ville : prise de vue, étalonnage et montage.',
      'Short film shot with an FPV drone above the city: filming, colour grading and editing.'
    ),
    tags: ['DaVinci Resolve'],
    todo: ['Genève ou Lyon ? (l’image attendue s’appelle above-lyon.jpg)', 'Lien vers la vidéo'],
  },
  {
    id: 'sunset-ride', type: 'proj', cats: ['creative'],
    img: '/media/projets/sunset-ride.jpg',
    period: T('2025', '2025'),
    name: T('450 Sunset Ride', '450 Sunset Ride'),
    role: T('Réalisation et montage', 'Director and editor'),
    meta: T(
      'Film d’une sortie à moto au coucher du soleil : réalisation, étalonnage et montage.',
      'Film of a motorbike ride at sunset: direction, colour grading and editing.'
    ),
    todo: ['Lien vers la vidéo'],
  },
];

/* Les brouillons ne sortent jamais en production.
   « ?. » : Node lit aussi ce fichier (scripts/check.mjs), sans import.meta.env. */
const SHOW_DRAFTS = Boolean(import.meta.env?.DEV);
export const VISIBLE_PROJECTS = PROJECTS.filter(p => SHOW_DRAFTS || !p.draft);

export const HOME_PROJECTS = VISIBLE_PROJECTS.filter(p => p.home);

export const projectPath = p => '/projets/' + p.id;
export const findProject = id => VISIBLE_PROJECTS.find(p => p.id === id);
export const childProjects = id => VISIBLE_PROJECTS.filter(p => p.parent === id);

/* Groupes de la page /projets, dans l'ordre d'affichage. */
export const GROUPS = [
  { title: T('Expérience professionnelle', 'Professional experience'), has: p => p.type === 'exp' },
  { title: T('Sites réalisés pour des clients', 'Client websites'), has: p => p.type === 'proj' && Boolean(p.parent) },
  { title: T('Autres réalisations', 'Other work'), has: p => p.type === 'proj' && !p.parent },
];

export const FILTERS = [
  { cat: 'all', label: T('Tout', 'All') },
  { cat: 'exp', label: T('Expériences', 'Experience') },
  { cat: 'data', label: T('Data', 'Data') },
  { cat: 'dev', label: T('Web et applications', 'Web and applications') },
  { cat: 'creative', label: T('Vidéo', 'Video') },
];

/* Logos (480 px max, WebP) affichés sur les pages détaillées.
   tone 'light' : logo clair, posé sur un fond bleu nuit. */
const LOGOS = {
  sncf: { src: '/media/logos/sncf.webp', w: 480, h: 251 },
  vicat: { src: '/media/logos/vicat.webp', w: 480, h: 414 },
  webdesignco: { src: '/media/logos/webdesignco.webp', w: 150, h: 150 },
  'hola-la-deco': { src: '/media/logos/hola-la-deco.webp', w: 480, h: 362, tone: 'light' },
  thermipose: { src: '/media/logos/thermipose.webp', w: 480, h: 448 },
  'geae-batiment': { src: '/media/logos/geae-batiment.webp', w: 178, h: 130 },
};
export const logoFor = p => LOGOS[p.id] || null;
