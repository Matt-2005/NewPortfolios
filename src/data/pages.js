/* Pages du site : source unique pour le menu et le pied de page. */
export const PAGES = [
  { label: { fr: 'Accueil', en: 'Home' }, to: '/' },
  { label: { fr: 'À propos', en: 'About' }, to: '/a-propos' },
  { label: { fr: 'Expériences', en: 'Experience' }, to: '/projets' },
  { label: { fr: 'Contact', en: 'Contact' }, to: '/contact' },
];

/* Une page reste « active » sur ses sous-pages (ex. /projets/sncf → Expériences). */
export const isActive = (pathname, to) =>
  pathname === to || (to !== '/' && pathname.startsWith(to + '/'));
