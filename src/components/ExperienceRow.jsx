import { Link } from 'react-router-dom';
import { projectPath } from '../data/projects';
import { useLang } from '../i18n/lang';
import PeriodStrip from './PeriodStrip';

/* Une ligne du registre : période / organisation et rôle / contribution.
   Toute la ligne est un seul lien vers la page détaillée. */
export default function ExperienceRow({ p }) {
  const { t } = useLang();
  return (
    <li>
      <Link className="row exp-row" to={projectPath(p)}>
        <span className="row-when">
          {p.period ? t(p.period) : t(p.role)}
          <PeriodStrip to={projectPath(p)} />
        </span>
        <span className="row-body">
          <strong className="row-title">{p.company || t(p.name)}</strong>
          {p.company && <span className="row-role">{t(p.name)}</span>}
          <span className="row-text">{t(p.meta)}</span>
          {p.demo && <span className="row-demo">{t('Avec une démonstration à essayer', 'With a demo to try')}</span>}
          {p.site?.embed && <span className="row-demo">{t('Site à essayer sur la page', 'Website to try on the page')}</span>}
        </span>
      </Link>
    </li>
  );
}
