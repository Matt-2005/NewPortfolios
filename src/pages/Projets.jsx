import { useState } from 'react';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PROJECTS, FILTERS, GROUPS } from '../data/projects';
import { WORK_STUDY } from '../data/profile';
import ContactBlock from '../components/ContactBlock';
import ExperienceRow from '../components/ExperienceRow';

/* On ne propose que les filtres qui ont au moins un projet. */
const ACTIVE_FILTERS = FILTERS.filter(f => f.cat === 'all' || PROJECTS.some(p => p.cats.includes(f.cat)));

export default function Projets() {
  const { t } = useLang();
  const [cat, setCat] = useState('all');
  useDocumentTitle(
    t('Expériences | Matthew Le', 'Experience | Matthew Le'),
    t(
      'Expériences et réalisations de Matthew Le : alternances à la SNCF et chez VICAT, agence WebDesign&Co et sites web pour des clients.',
      'Matthew Le’s experience and work: work-study positions at SNCF and VICAT, the WebDesign&Co agency and websites for clients.'
    )
  );

  const visible = PROJECTS.filter(p => cat === 'all' || p.cats.includes(cat));
  const groups = GROUPS.map(g => ({ ...g, items: visible.filter(g.has) })).filter(g => g.items.length);

  return (
    <>
      <header className="work-head">
        <div className="wrap">
          <h1>{t('Expériences', 'Experience')}</h1>
          <p className="lead">{t(
            'Deux grands groupes, une agence que j’ai cofondée, et des sites pour des clients.',
            'Two large groups, an agency I co-founded, and websites for clients.'
          )}</p>
          <div className="filters" role="group" aria-label={t('Filtrer par domaine', 'Filter by field')}>
            {ACTIVE_FILTERS.map(f => (
              <button key={f.cat} type="button" aria-pressed={cat === f.cat} onClick={() => setCat(f.cat)}>{t(f.label)}</button>
            ))}
          </div>
          <p className="sr" role="status">{visible.length} {visible.length > 1 ? t('résultats affichés', 'results shown') : t('résultat affiché', 'result shown')}</p>
        </div>
      </header>

      <div className="work">
        {groups.map(g => (
          <section key={g.title.fr} className="wrap">
            <h2>{t(g.title)}</h2>
            {g.items[0].type === 'exp' && <p className="small">{t(WORK_STUDY)}</p>}
            <ul className={g.items[0].type === 'exp' ? 'panels' : 'lines'}>{g.items.map(p => <ExperienceRow p={p} key={p.id} />)}</ul>
          </section>
        ))}
      </div>

      <ContactBlock />
    </>
  );
}
