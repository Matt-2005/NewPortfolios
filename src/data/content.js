/* Contenus éditoriaux : parcours, frise et compétences (FR / EN). */

export const PARCOURS = [
  {
    period: { fr: 'Depuis juillet 2026', en: 'Since July 2026' },
    title: { fr: 'Développeur et ingénieur BI en alternance, SNCF', en: 'Developer and BI engineer (work-study), SNCF' },
    to: '/projets/sncf',
    text: {
      fr: 'Développement d’une application interne de suivi de conformité et construction de son reporting Power BI, à la direction Cybersécurité de SNCF Holding. Entrée en cycle Master (4e année sur 5).',
      en: 'Development of an internal compliance-tracking application and its Power BI reporting, in the cybersecurity division of SNCF Holding. Start of the Master’s cycle (year 4 of 5).',
    },
  },
  {
    period: { fr: 'Octobre 2025 – juin 2026', en: 'October 2025 – June 2026' },
    title: { fr: 'Ingénieur DevOps en alternance, VICAT', en: 'DevOps engineer (work-study), VICAT' },
    to: '/projets/vicat',
    text: {
      fr: 'Pipelines GitLab CI/CD, infrastructure AWS décrite en Terraform et montée de version de la passerelle d’API d’un groupe industriel international.',
      en: 'GitLab CI/CD pipelines, AWS infrastructure defined in Terraform and the upgrade of the API gateway of an international industrial group.',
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
    period: { fr: 'Depuis 2024', en: 'Since 2024' },
    title: { fr: 'Cofondateur, WebDesign&Co', en: 'Co-founder, WebDesign&Co' },
    to: '/projets/webdesignco',
    text: {
      fr: 'Agence de création de sites web : conception, développement, maintenance et gestion de l’entreprise, en parallèle des études.',
      en: 'Web design agency: design, development, maintenance and running the business, alongside my studies.',
    },
  },
  {
    period: { fr: 'Depuis 2023', en: 'Since 2023' },
    title: { fr: 'Master of Engineering, SUPINFO Lyon', en: 'Master of Engineering, SUPINFO Lyon' },
    text: {
      fr: 'Cursus de cinq ans, spécialité Ingénierie Data : bases de données, développement, réseaux et cloud. Président du bureau des étudiants et ambassadeur de l’école.',
      en: 'Five-year programme, majoring in data engineering: databases, software development, networking and cloud. President of the student union and school ambassador.',
    },
  },
];

/* Frise de l'accueil. Dates : 'AAAA-MM', ou 'AAAA' avec yearOnly quand le mois
   n'est pas connu. end: null → en cours. planned → pas encore commencé. */
export const TIMELINE = [
  { id: 'supinfo', label: { fr: 'SUPINFO Lyon', en: 'SUPINFO Lyon' }, start: '2023', end: '2028', yearOnly: true },
  { id: 'webdesignco', label: { fr: 'WebDesign&Co', en: 'WebDesign&Co' }, start: '2024', end: null, yearOnly: true, to: '/projets/webdesignco' },
  { id: 'hola-la-deco', label: { fr: 'Hola la Déco', en: 'Hola la Déco' }, start: '2024-12', end: '2025-03', to: '/projets/hola-la-deco' },
  { id: 'vicat', label: { fr: 'VICAT', en: 'VICAT' }, start: '2025-10', end: '2026-06', to: '/projets/vicat' },
  { id: 'sncf', label: { fr: 'SNCF', en: 'SNCF' }, start: '2026-07', end: null, to: '/projets/sncf' },
  { id: 'suisse', label: { fr: 'Premier poste en Suisse', en: 'First position in Switzerland' }, start: '2028', end: '2028', yearOnly: true, planned: true },
];

export const SKILLS = [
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
      fr: ['Analyse des temps d’exécution et optimisation des requêtes', 'Modélisation relationnelle', 'Scripts Python de traitement', 'En cours d’apprentissage : dbt, Airflow et Spark'],
      en: ['Execution-time analysis and query tuning', 'Relational modelling', 'Python processing scripts', 'Currently learning: dbt, Airflow and Spark'],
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
      fr: 'Je reprends et fais évoluer des applications en production : Angular et Spring Boot à la SNCF, React pour WebDesign&Co.',
      en: 'I take over and extend applications in production: Angular and Spring Boot at SNCF, React for WebDesign&Co.',
    },
    tools: ['Angular', 'Spring Boot', 'Java', 'React', 'Git'],
    points: {
      fr: ['Reprise et évolution de code existant', 'Gestion des droits et sécurité des API', 'Documentation et gestion de versions', 'Priorisation des besoins avec les utilisateurs'],
      en: ['Taking over and extending existing code', 'Access rights and API security', 'Documentation and version control', 'Prioritising needs with users'],
    },
  },
];
