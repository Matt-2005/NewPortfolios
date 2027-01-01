import { artFor, projectPath } from '../data/projects';
import { useLang } from '../i18n/lang';
import ArtImage from './ArtImage';
import PageLink from './PageLink';

/* Une réalisation dans une liste. Avec un objet : grand panneau de sa couleur.
   Sans objet : une ligne de texte. Tout le bloc est un seul lien. */
export default function ExperienceRow({ p }) {
  const { t } = useLang();
  const art = artFor(p);
  if (art) {
    return (
      <li className={'panel tone-' + art.tone + ' p-' + p.id}>
        <PageLink to={projectPath(p)}>
          <ArtImage p={p} />
          <span className="panel-text">
            <strong>{p.company}</strong>
            <span>{t(p.name)}</span>
            <span className="small">{t(p.period)}</span>
          </span>
        </PageLink>
      </li>
    );
  }
  return (
    <li className="line">
      <PageLink to={projectPath(p)}>
        <strong>{t(p.name)}</strong>
        <span>{t(p.meta)}</span>
      </PageLink>
    </li>
  );
}
