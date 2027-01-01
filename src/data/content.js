/* Contenus éditoriaux : parcours, frise et compétences (FR / EN). */

export const PARCOURS = [
  {
    period: { fr: 'Depuis juillet 2026', en: 'Since July 2026' },
    title: { fr: 'Développeur et ingénieur BI en alternance, SNCF', en: 'Developer and BI engineer (work-study), SNCF' },
    to: '/projets/sncf',
    text: {
      fr: 'Développement d’une application interne de suivi de conformité et construction de son reporting Power BI, à la direction Cybersécurité de SNCF Holding. L’équipe est petite : j’y ai un rôle très large, j’apprends vite et on me confie de plus en plus de gestion de projet. Entrée en cycle Master (4e année sur 5).',
      en: 'Development of an internal compliance-tracking application and its Power BI reporting, in the cybersecurity division of SNCF Holding. The team is small, so my role is very broad, I learn fast and I am trusted with more and more project management. Start of the Master’s cycle (year 4 of 5).',
    },
  },
  {
    period: { fr: 'Octobre 2025 – juin 2026', en: 'October 2025 – June 2026' },
    title: { fr: 'Ingénieur DevOps en alternance, VICAT', en: 'DevOps engineer (work-study), VICAT' },
    to: '/projets/vicat',
    text: {
      fr: 'Plusieurs projets au sein d’une grande équipe : pipelines GitLab CI/CD, infrastructure AWS décrite en Terraform et montée de version de la passerelle d’API d’un groupe industriel international.',
      en: 'Several projects within a large team: GitLab CI/CD pipelines, AWS infrastructure defined in Terraform and the upgrade of the API gateway of an international industrial group.',
    },
  },
  {
    period: { fr: 'Décembre 2024 – mars 2025', en: 'December 2024 – March 2025' },
    title: { fr: 'Stage à temps partiel, Hola la Déco', en: 'Part-time internship, Hola la Déco' },
    to: '/projets/hola-la-deco',
    text: {
      fr: 'Conception et développement du site WordPress, seul en charge du projet, du recueil du besoin à la mise en ligne.',
      en: 'Design and development of the WordPress website, with sole responsibility from requirements to launch.',
    },
  },
  {
    period: { fr: 'Fondée en 2024, en suspens', en: 'Founded in 2024, on hold' },
    title: { fr: 'Cofondateur, WebDesign&Co', en: 'Co-founder, WebDesign&Co' },
    to: '/projets/webdesignco',
    text: {
      fr: 'Agence de création de sites web, aujourd’hui en suspens. J’y ai assuré la conception, le développement, la maintenance et la gestion de l’entreprise, en parallèle des études.',
      en: 'Web design agency, currently on hold. I handled design, development, maintenance and running the business, alongside my studies.',
    },
  },
  {
    period: { fr: 'Depuis 2023', en: 'Since 2023' },
    title: { fr: 'Master of Engineering, SUPINFO Lyon', en: 'Master of Engineering, SUPINFO Lyon' },
    text: {
      fr: 'Cursus de cinq ans, spécialisation data et IA : bases de données, développement, réseaux et cloud. Président du bureau des étudiants et ambassadeur de l’école.',
      en: 'Five-year programme, specialising in data and AI: databases, software development, networking and cloud. President of the student union and school ambassador.',
    },
    study: {
      fr: 'Le cursus dure cinq ans : bases de données, développement, réseaux et cloud, puis la spécialité data et IA que j’ai choisie. Je termine en 2028.',
      en: 'The programme lasts five years: databases, software development, networking and cloud, then the data and AI specialisation I chose. I finish in 2028.',
    },
  },
];

/* Partition du parcours (ScorePlayer). Dates : 'AAAA-MM', ou 'AAAA' avec yearOnly quand le mois
   n'est pas connu. end: null → en cours. planned → pas encore commencé. paused → en suspens,
   depuis une date inconnue : la barre reste un contour. */
export const TIMELINE = [
  { id: 'supinfo', label: { fr: 'SUPINFO Lyon', en: 'SUPINFO Lyon' }, start: '2023', end: '2028', yearOnly: true, to: '/a-propos#etudes' },
  { id: 'webdesignco', label: { fr: 'WebDesign&Co', en: 'WebDesign&Co' }, start: '2024', end: null, yearOnly: true, paused: true, to: '/projets/webdesignco' },
  { id: 'hola-la-deco', label: { fr: 'Hola la Déco', en: 'Hola la Déco' }, start: '2024-12', end: '2025-03', to: '/projets/hola-la-deco' },
  { id: 'vicat', label: { fr: 'VICAT', en: 'VICAT' }, start: '2025-10', end: '2026-06', to: '/projets/vicat' },
  { id: 'sncf', label: { fr: 'SNCF', en: 'SNCF' }, start: '2026-07', end: null, to: '/projets/sncf' },
  { id: 'suisse', label: { fr: 'Premier poste en Suisse', en: 'First position in Switzerland' }, start: '2028', end: '2028', yearOnly: true, planned: true, to: '/contact' },
];

/* Des premiers projets à l'objectif. Le futur est annoncé comme tel.
   state : done (fait), now (aujourd'hui, une seule étape), next (à venir). */
export const TRAJECTORY = [
  {
    state: 'done',
    when: { fr: '2024 – 2025', en: '2024 – 2025' },
    title: { fr: 'Mener un projet seul', en: 'Running a project alone' },
    text: {
      fr: 'Cofondation de WebDesign&Co, puis site de Hola la Déco : seul en charge du projet, du recueil du besoin à la mise en ligne.',
      en: 'Co-founding WebDesign&Co, then the Hola la Déco website: sole responsibility, from requirements to launch.',
    },
  },
  {
    state: 'done',
    when: { fr: '2025 – 2026', en: '2025 – 2026' },
    title: { fr: 'Faire aboutir un chantier technique', en: 'Seeing a technical project through' },
    text: {
      fr: 'Chez VICAT, montée de version de la passerelle d’API d’un groupe présent dans 12 pays : composants séparés et architecture AWS redéfinie.',
      en: 'At VICAT, upgrading the API gateway of a group operating in 12 countries: separate components and a redefined AWS architecture.',
    },
  },
  {
    state: 'now',
    when: { fr: 'Aujourd’hui', en: 'Today' },
    title: { fr: 'Faire le lien entre les utilisateurs et la technique', en: 'Linking users and technology' },
    text: {
      fr: 'À la SNCF, je présente les nouveautés à des responsables cybersécurité et à des RSSI, je recueille leurs besoins et j’évalue chaque demande. Les priorités se décident deux fois par semaine avec mon tuteur et la responsable de projet.',
      en: 'At SNCF, I demonstrate new features to cybersecurity managers and CISOs, gather their needs and assess each request. Priorities are settled twice a week with my mentor and the project manager.',
    },
  },
  {
    state: 'next',
    when: { fr: 'Prévu mi-2027', en: 'Planned for mid-2027' },
    title: { fr: 'Gérer l’essentiel d’un projet', en: 'Handling most of a project' },
    text: {
      fr: 'À la SNCF, je dois prendre en charge la plus grande partie de la gestion de ce projet. Un rôle proche de celui d’un chef de projet, sans en avoir le titre : je serai toujours en alternance, sous la responsabilité de mon tuteur.',
      en: 'At SNCF, I am due to take on most of the management of this project. A role close to a project manager’s, without the title: I will still be on a work-study contract, under my mentor’s responsibility.',
    },
  },
  {
    state: 'next',
    when: { fr: 'Objectif', en: 'Goal' },
    title: { fr: 'Devenir data manager', en: 'Becoming a data manager' },
    text: {
      fr: 'Commencer en 2028 par un poste data en Suisse, au plus près des données et des équipes, puis prendre progressivement la responsabilité de projets et d’une équipe data.',
      en: 'Start in 2028 with a data position in Switzerland, close to the data and the teams, then gradually take responsibility for projects and a data team.',
    },
  },
];

/* Ce que j'ai appris, et ce que j'en ai fait. */
export const LEARNING = [
  {
    what: { fr: 'AWS, Terraform et GitLab CI/CD', en: 'AWS, Terraform and GitLab CI/CD' },
    how: { fr: 'Un premier mois d’autoformation chez VICAT, avec les formations officielles AWS.', en: 'A first month of self-study at VICAT, including the official AWS training.' },
    use: { fr: 'J’ai ensuite remis en état les pipelines, migré une application vers AWS et redéfini en Terraform l’architecture de la passerelle d’API.', en: 'I then repaired the pipelines, migrated an application to AWS and redefined the API gateway’s architecture in Terraform.' },
  },
  {
    what: { fr: 'Power BI et DAX', en: 'Power BI and DAX' },
    how: { fr: 'Formations de niveaux intermédiaire et expert pendant mon alternance.', en: 'Intermediate and expert training during my work-study contract.' },
    use: { fr: 'Je construis aujourd’hui le reporting de la direction Cybersécurité de SNCF Holding.', en: 'I now build the reporting for the cybersecurity division of SNCF Holding.' },
  },
  {
    next: true, // pas encore appliqué : affiché « À venir »
    what: { fr: 'Data et IA', en: 'Data and AI' },
    how: { fr: 'Spécialisation choisie pour mon Master à SUPINFO Lyon. En cours d’apprentissage : dbt, Airflow et Spark.', en: 'The specialisation I chose for my Master’s at SUPINFO Lyon. Currently learning: dbt, Airflow and Spark.' },
    use: { fr: 'La data doit devenir ma mission principale à la SNCF.', en: 'Data is due to become my main assignment at SNCF.' },
  },
];

export const SKILLS = [
  {
    title: { fr: 'Conduite de projet', en: 'Project management' },
    desc: {
      fr: 'Je transforme les demandes des utilisateurs en priorités, puis en fonctions livrées, sur une application utilisée par des responsables cybersécurité et des RSSI.',
      en: 'I turn user requests into priorities, then into delivered features, on an application used by cybersecurity managers and CISOs.',
    },
    tools: [{ fr: 'recueil du besoin', en: 'requirements gathering' }, { fr: 'priorisation', en: 'prioritisation' }, { fr: 'démonstrations', en: 'demos' }],
    points: {
      fr: ['Démonstrations et recueil des retours', 'Évaluation de la portée de chaque demande', 'Priorités arrêtées avec le tuteur et la responsable de projet', 'Projets clients menés du besoin à la mise en ligne'],
      en: ['Demos and feedback gathering', 'Assessing the scope of each request', 'Priorities settled with my mentor and the project manager', 'Client projects taken from requirements to launch'],
    },
  },
  {
    title: { fr: 'Business Intelligence', en: 'Business intelligence' },
    desc: {
      fr: 'Je réunis plusieurs sources de données dans un modèle en étoile et j’en tire des tableaux de bord Power BI destinés à une direction.',
      en: 'I bring several data sources together in a star schema and build Power BI dashboards from it for senior management.',
    },
    tools: ['Power BI', 'DAX', { fr: 'modèle en étoile', en: 'star schema' }],
    points: {
      fr: ['Nettoyage et croisement des sources', 'Modèles en étoile (faits et dimensions)', 'Mesures DAX qui suivent les filtres de l’utilisateur', 'Formation Power BI, niveaux intermédiaire et expert'],
      en: ['Cleaning and combining sources', 'Star schemas (facts and dimensions)', 'DAX measures that follow the user’s filters', 'Power BI training, intermediate and expert levels'],
    },
  },
  {
    title: { fr: 'Ingénierie des données', en: 'Data engineering' },
    desc: {
      fr: 'Je modélise des bases relationnelles, j’écris et j’optimise des requêtes SQL et je travaille avec la messagerie distribuée Kafka.',
      en: 'I model relational databases, write and tune SQL queries, and work with Kafka distributed messaging.',
    },
    tools: ['SQL', 'PostgreSQL', 'Python', 'Kafka'],
    points: {
      fr: ['Analyse des temps d’exécution et optimisation des requêtes', 'Modélisation relationnelle', 'Scripts Python de traitement'],
      en: ['Execution-time analysis and query tuning', 'Relational modelling', 'Python processing scripts'],
    },
  },
  {
    title: { fr: 'Data et IA, en formation', en: 'Data and AI, in training' },
    desc: {
      fr: 'C’est la spécialisation de mon Master. Je la complète avec les outils qui alimentent et préparent les données.',
      en: 'This is the specialisation of my Master’s. I am adding the tools that feed and prepare data.',
    },
    tools: ['dbt', 'Airflow', 'Spark'],
    points: {
      fr: ['Spécialisation data et IA à SUPINFO Lyon', 'En cours d’apprentissage : dbt, Airflow et Spark'],
      en: ['Data and AI specialisation at SUPINFO Lyon', 'Currently learning: dbt, Airflow and Spark'],
    },
  },
  {
    title: { fr: 'Cloud et DevOps', en: 'Cloud and DevOps' },
    desc: {
      fr: 'Neuf mois en alternance chez VICAT m’ont appris à déployer, automatiser et sécuriser une infrastructure AWS.',
      en: 'Nine months on a work-study contract at VICAT taught me to deploy, automate and secure AWS infrastructure.',
    },
    tools: ['AWS', 'Terraform', 'Docker', 'GitLab CI/CD'],
    points: {
      fr: ['Infrastructure AWS décrite en Terraform', 'Pipelines d’intégration et de déploiement continus', 'Architecture de conteneurs Docker', 'Migrations vers le cloud et montées de version'],
      en: ['AWS infrastructure defined in Terraform', 'Continuous integration and deployment pipelines', 'Docker container architecture', 'Cloud migrations and version upgrades'],
    },
  },
  {
    title: { fr: 'Développement d’applications', en: 'Application development' },
    desc: {
      fr: 'Je reprends et fais évoluer une application Angular et Spring Boot à la SNCF. J’ai aussi développé en React pour WebDesign&Co.',
      en: 'I take over and extend an Angular and Spring Boot application at SNCF. I also built in React for WebDesign&Co.',
    },
    tools: ['Angular', 'Spring Boot', 'Java', 'React', 'Git'],
    points: {
      fr: ['Reprise et évolution de code existant', 'Gestion des droits et sécurité des API', 'Documentation et gestion de versions', 'Priorisation des besoins avec les utilisateurs'],
      en: ['Taking over and extending existing code', 'Access rights and API security', 'Documentation and version control', 'Prioritising needs with users'],
    },
  },
];
