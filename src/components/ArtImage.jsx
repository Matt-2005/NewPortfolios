import { artFor } from '../data/projects';
import { useLang } from '../i18n/lang';

/* Objet d'une expérience. Son fond a exactement la couleur de la page : il s'y fond.
   Le nom de transition relie l'image de la liste à celle de la page ouverte. */
export default function ArtImage({ p, sizes = '(max-width: 799px) 100vw, 62vw', eager = false }) {
  const { t } = useLang();
  const art = artFor(p);
  const src = '/media/art/' + p.id;
  return (
    <img
      className="art" style={{ viewTransitionName: 'art-' + p.id }}
      src={src + '.webp'} srcSet={`${src}-800.webp 800w, ${src}.webp 1600w`} sizes={sizes}
      width="1600" height="1200" alt={t(art.alt)} loading={eager ? 'eager' : 'lazy'} draggable="false"
    />
  );
}
