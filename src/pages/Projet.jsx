import { Suspense, lazy } from 'react';
import { useParams } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFileExists } from '../hooks/useFileExists';
import { PROJECTS, artFor, childProjects, findProject, logoFor, projectPath, todoFor } from '../data/projects';
import ArtImage from '../components/ArtImage';
import ExperienceRow from '../components/ExperienceRow';
import LiveSite from '../components/LiveSite';
import PageLink from '../components/PageLink';
import { Facts } from '../components/ProfileFacts';
import Section from '../components/Section';
import Todo from '../components/Todo';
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
  const art = artFor(p);
  const logo = logoFor(p);
  const Demo = DEMOS[p.demo];
  const d = p.detail || {};
  const name = t(p.name);
  const title = isExp ? p.company : name;
  const parent = p.parent ? findProject(p.parent) : null;
  const children = childProjects(p.id);
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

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
      <header className={'job-head tone-' + (art ? art.tone : 'night') + (art ? ' has-art' : '')}>
        {art && <ArtImage p={p} eager sizes="(max-width: 799px) 100vw, 60vw" />}
        <div className="wrap">
          <p className="back">
            <PageLink className="link" to={parent ? projectPath(parent) : '/projets'}>
              {parent ? t('Retour à ', 'Back to ') + parent.company : t('Toutes les expériences', 'All experience')}
            </PageLink>
          </p>
          <h1>{title}</h1>
          <div className="job-intro">
            {isExp && <p className="job-role">{name}</p>}
            <p className="lead">{t(d.intro || p.meta)}</p>
            {logo && (
              <span className={'logo' + (logo.tone === 'light' ? ' on-night' : '')}>
                <img src={logo.src} width={logo.w} height={logo.h} alt={t('Logo ', 'Logo ') + title} />
              </span>
            )}
          </div>
        </div>
      </header>

      {p.img && <Capture src={p.img} alt={t('Capture : ', 'Screenshot: ') + title} />}

      {facts.length > 0 && <Section title={t('En bref', 'In brief')}><Facts items={facts} /></Section>}

      {Demo && (
        <Section className="demo-sec" title={t('À essayer', 'Try it')}>
          <Suspense fallback={<p className="demo-wait">{t('Chargement…', 'Loading…')}</p>}><Demo /></Suspense>
        </Section>
      )}

      {p.site && <LiveSite site={p.site} name={title} />}

      {d.context && (
        <Section title={t('Le contexte', 'Context')}>
          {d.context.map(c => <p key={c.fr}>{t(c)}</p>)}
        </Section>
      )}

      {d.missions && (
        <Section title={t('Ce que j’ai fait', 'What I did')}>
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
        <Section title={t('Les sites livrés', 'Websites delivered')}>
          <ul className="lines">{children.map(c => <ExperienceRow p={c} key={c.id} />)}</ul>
        </Section>
      )}

      {d.results && (
        <Section title={t('Ce que ça a changé', 'What changed')}>
          {d.results.map(c => <p className="lead" key={c.fr}>{t(c)}</p>)}
        </Section>
      )}

      <div className="wrap"><Todo items={todoFor(p.id)} /></div>

      <nav className={'next tone-' + (artFor(next)?.tone || 'night')} aria-label={t('Page suivante', 'Next page')}>
        <PageLink className="wrap" to={projectPath(next)}>
          <span>{t('Ensuite', 'Next')}</span>
          <strong>{next.company || t(next.name)}</strong>
        </PageLink>
      </nav>
    </>
  );
}
