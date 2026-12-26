/* Fiche profil : source unique des informations que les recruteurs cherchent
   (contact, statut, langues, disponibilité). Tout le site lit ce fichier. */

export const PROFILE = {
  name: 'Matthew Le',
  discipline: {
    fr: 'Data, IA et conduite de projet',
    en: 'Data, AI and project management',
  },
  email: 'contact@matthewle.fr',
  phone: '+33 6 15 80 22 46',
  phoneHref: 'tel:+33615802246',
  location: { fr: 'Lyon, France', en: 'Lyon, France' },

  /* CV : déposez le fichier PDF à cet endroit. Le bouton
     « Télécharger le CV » n'apparaît que si le fichier existe. */
  cv: '/media/cv-matthew-le.pdf',

  /* Une entrée avec url: '' est masquée. */
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/matthewle' },
    { label: 'GitHub', url: 'https://github.com/Matt-2005' },
    { label: 'YouTube', url: '' },
  ],
};

/* L'alternance n'existe pas sous ce nom en Suisse : on l'explique là où
   les expériences sont listées. */
export const WORK_STUDY = {
  fr: 'En France, l’alternance associe des études et un emploi en entreprise, menés en parallèle.',
  en: 'In France, a work-study contract (“alternance”) combines a degree course and a job in a company, in parallel.',
};

/* « Profil » : affiché sur l'accueil et la page contact. */
export const FACTS = [
  {
    k: { fr: 'Poste recherché', en: 'Position sought' },
    v: { fr: 'Premier poste data : ingénieur BI, data engineer ou chef de projet data junior', en: 'First data position: BI engineer, data engineer or junior data project manager' },
  },
  {
    k: { fr: 'Objectif', en: 'Goal' },
    v: { fr: 'Data manager, en prenant des responsabilités par étapes', en: 'Data manager, taking on responsibility step by step' },
  },
  {
    k: { fr: 'Disponibilité', en: 'Availability' },
    v: { fr: '2028, à l’issue du Master', en: '2028, on completion of the Master’s degree' },
  },
  {
    k: { fr: 'Formation', en: 'Education' },
    v: {
      fr: 'Master of Engineering, spécialisation data et IA, SUPINFO Lyon (4e année sur 5)',
      en: 'Master of Engineering, data and AI specialisation, SUPINFO Lyon (year 4 of 5)',
    },
  },
  {
    k: { fr: 'Langues', en: 'Languages' },
    v: {
      fr: 'Français et russe (langues maternelles), anglais (B1–B2)',
      en: 'French and Russian (native), English (B1–B2)',
    },
  },
  {
    k: { fr: 'Autorisation de travail', en: 'Work authorisation' },
    v: {
      fr: 'Nationalité française (UE/AELE : libre circulation) ; permis B ou G selon le lieu de résidence, à demander avec le contrat de travail',
      en: 'French citizen (EU/EFTA free movement); B or G permit depending on place of residence, to be requested with the employment contract',
    },
  },
  {
    k: { fr: 'Lieu', en: 'Location' },
    v: {
      fr: 'Lyon ; mobile en Suisse, notamment à Genève et à Lausanne',
      en: 'Lyon; open to relocating to Switzerland, including Geneva and Lausanne',
    },
  },
];
