import { Suspense, lazy } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFileExists } from '../hooks/useFileExists';
import { VISIBLE_PROJECTS, childProjects, findProject, logoFor, projectPath } from '../data/projects';
import ExperienceRow from '../components/ExperienceRow';
import LiveSite from '../components/LiveSite';
import PeriodStrip from '../components/PeriodStrip';
import { Facts } from '../components/ProfileFacts';
import Section from '../components/Section';
import NotFound from './NotFound';

/* Démonstrations : chargées seulement sur leur page. Si le fichier ne peut pas
   être chargé (réseau coupé), un message remplace la démo, pas toute la page. */
const demo = load => lazy(() => load().catch(() => ({ default: DemoError })));
const DEMOS = {
  report: demo(() => import('../components/demos/ReportDemo')),
  pipeline: demo(() => import('../components/demos/PipelineDemo')),
};
function DemoError() {
  const { t } = useLang();
  return <p>{t('La démonstration n’a pas pu être chargée. Rechargez la page pour réessayer.', 'The demo could not be loaded. Reload the page to try again.')}</p>;
}

/* Page détaillée d'une expérience ou d'un projet : /projets/:id */
export default function Projet() {
  const { id } = useParams();
  const p = findProject(id);
  if (!p) return <NotFound />; // projet inconnu ou brouillon : vraie page 404
  return <ProjetPage p={p} key={p.id} />;
}

/* Capture d'écran facultative : rien tant que le fichier n'est pas déposé. */
function Capture({ src, alt }) {
  if (!useFileExists(src)) return null;
  return <div className="wrap"><img className="capture" src={src} alt={alt} loading="lazy" /></div>;
}

function ProjetPage({ p }) {
  const { t } = useLang();
  const isExp = p.type === 'exp';
  const logo = logoFor(p);
  const Demo = DEMOS[p.demo];
  const d = p.detail || {};
  const name = t(p.name);
  const title = isExp ? p.company : name;
  const parent = p.parent ? findProject(p.parent) : null;
  const children = childProjects(p.id);
  const next = VISIBLE_PROJECTS[(VISIBLE_PROJECTS.indexOf(p) + 1) % VISIBLE_PROJECTS.length];

  useDocumentTitle((isExp ? p.company + ', ' + name : name) + ' | Matthew Le', t(p.meta));

  const facts = [...(d.facts || [])];
  if (!d.facts && p.period) facts.push({ k: { fr: 'Période', en: 'Period' }, v: p.period });
  if (!d.facts && p.role) facts.push({ k: { fr: 'Rôle', en: 'Role' }, v: p.role });
  if (p.tags) {
    const list = lang => p.tags.map(x => (typeof x === 'string' ? x : x[lang])).join(', ');
    facts.push({ k: { fr: 'Outils', en: 'Tools' }, v: { fr: list('fr'), en: list('en') } });
  }

  return (
    <>
      <header className="page-head wrap grid">
        <div className="page-title">
          <p className="back">
            <Link className="link" to={parent ? projectPath(parent) : '/projets'}>{parent ? parent.company : t('Expériences', 'Experience')}</Link>
          </p>
          <h1>{title}</h1>
          {isExp && <p className="hero-line">{name}</p>}
        </div>
        <PeriodStrip to={projectPath(p)} />
        <div className="page-intro">
          {logo && (
            <img
              className={'logo' + (logo.tone === 'light' ? ' on-night' : '')}
              src={logo.src} width={logo.w} height={logo.h} alt={t('Logo ', 'Logo ') + title}
            />
          )}
          <p className="lead">{t(d.intro || p.meta)}</p>
          {p.url && !p.site && <p><a className="link" href={p.url} target="_blank" rel="noreferrer">{t('Consulter le site', 'Visit the website')}</a></p>}
        </div>
      </header>

      {p.img && <Capture src={p.img} alt={t('Capture : ', 'Screenshot: ') + title} />}

      {facts.length > 0 && <Section title={t('Fiche', 'Key facts')} className="tint"><Facts items={facts} /></Section>}

      {Demo && (
        <Section title={t('Démonstration', 'Demonstration')}>
          <Suspense fallback={<p className="demo-wait">{t('Chargement…', 'Loading…')}</p>}><Demo /></Suspense>
        </Section>
      )}

      {p.site && <LiveSite site={p.site} name={title} />}

      {d.context && (
        <Section title={t('Contexte', 'Context')}>
          {d.context.map(c => <p key={c.fr}>{t(c)}</p>)}
        </Section>
      )}

      {d.missions && (
        <Section title={t('Contributions', 'Contributions')}>
          <div className="contribs">
            {d.missions.map(m => (
              <article key={m.title.fr}>
                <h3>{t(m.title)}</h3>
                <p>{t(m.text)}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      {children.length > 0 && (
        <Section title={t('Sites réalisés', 'Websites delivered')} className="wide">
          <ul className="rows">{children.map(c => <ExperienceRow p={c} key={c.id} />)}</ul>
        </Section>
      )}

      {d.results && (
        <Section title={t('Résultats', 'Results')}>
          {d.results.map(c => <p className="lead" key={c.fr}>{t(c)}</p>)}
        </Section>
      )}

      {import.meta.env.DEV && p.todo && (
        <Section title="À compléter (visible en développement uniquement)">
          <ul>{p.todo.map(q => <li key={q}>{q}</li>)}</ul>
        </Section>
      )}

      <nav className="next wrap grid" aria-label={t('Page suivante', 'Next page')}>
        <span>{t('Suivant', 'Next')}</span>
        <Link to={projectPath(next)}>{next.company || t(next.name)}</Link>
      </nav>
    </>
  );
}
