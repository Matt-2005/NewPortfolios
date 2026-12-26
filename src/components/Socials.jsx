import { PROFILE } from '../data/profile';

/* Liens de profil (LinkedIn, GitHub…), lus depuis data/profile.js. */
export default function Socials() {
  return PROFILE.socials.filter(s => s.url).map(s => (
    <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
  ));
}
