import { useState } from 'react';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { VISIBLE_PROJECTS, FILTERS, GROUPS } from '../data/projects';
import { WORK_STUDY } from '../data/profile';
import ContactBlock from '../components/ContactBlock';
import ExperienceRow from '../components/ExperienceRow';
import Section from '../components/Section';

/* On ne propose que les filtres qui ont au moins un projet. */
const ACTIVE_FILTERS = FILTERS.filter(f => f.cat === 'all' || VISIBLE_PROJECTS.some(p => p.cats.includes(f.cat)));

export default function Projets() {
  const { t } = useLang();
  const [cat, setCat] = useState('all');
  useDocumentTitle(
    t('Expériences | Matthew Le', 'Experience | Matthew Le'),
    t(
      'Expériences et réalisations de Matthew Le : alternances à la SNCF et chez VICAT, agence WebDesign&Co, sites web et films.',
      'Matthew Le’s experience and work: work-study positions at SNCF and VICAT, the WebDesign&Co agency, websites and films.'
    )
  );

  const visible = VISIBLE_PROJECTS.filter(p => cat === 'all' || p.cats.includes(cat));
  const groups = GROUPS.map(g => ({ ...g, items: visible.filter(g.has) })).filter(g => g.items.length);

  return (
    <>
      <header className="page-head wrap grid">
        <h1>{t('Expériences', 'Experience')}</h1>
        <div className="page-intro">
          <p className="lead">{t(
            'Deux alternances dans de grands groupes, une agence web cofondée et des réalisations pour des clients.',
            'Two work-study positions in large groups, a web agency I co-founded and work for clients.'
          )}</p>
          <div className="filters" role="group" aria-label={t('Filtrer par domaine', 'Filter by field')}>
            {ACTIVE_FILTERS.map(f => (
              <button key={f.cat} type="button" aria-pressed={cat === f.cat} onClick={() => setCat(f.cat)}>{t(f.label)}</button>
            ))}
          </div>
          <p className="sr" role="status">{visible.length} {t('résultats affichés', 'results shown')}</p>
          <div className="sql">
            {t('Équivalent SQL', 'SQL equivalent')}
            <code>
              SELECT * FROM experiences{cat !== 'all' && <> WHERE '{cat}' = ANY(domaines)</>};
              {' '}-- {visible.length} {visible.length > 1 ? t('lignes', 'rows') : t('ligne', 'row')}
            </code>
          </div>
        </div>
      </header>

      {groups.map((g, i) => (
        <Section key={g.title.fr} className="wide" title={t(g.title)} note={i === 0 && g.items[0].type === 'exp' ? t(WORK_STUDY) : undefined}>
          <ul className="rows">{g.items.map(p => <ExperienceRow p={p} key={p.id} />)}</ul>
        </Section>
      ))}

      <ContactBlock />
    </>
  );
}
