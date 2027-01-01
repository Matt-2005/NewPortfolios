import { useState } from 'react';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { childProjects, findProject, projectPath } from '../data/projects';
import { PERSONAL } from '../data/personal';
import { PROFILE, WORK_STUDY } from '../data/profile';
import ArtImage from '../components/ArtImage';
import ContactBlock from '../components/ContactBlock';
import CvButton from '../components/CvButton';
import Horizon from '../components/Horizon';
import Keyboard from '../components/Keyboard';
import PageLink from '../components/PageLink';
import ProfileFacts from '../components/ProfileFacts';
import ScorePlayer from '../components/ScorePlayer';
import SoundButton from '../components/SoundButton';

/* Les sept touches blanches : le parcours. Les noires (PERSONAL.passions) : le plaisir. */
const CHAPTERS = {
  C: {
    label: { fr: 'SNCF', en: 'SNCF' }, to: '/projets/sncf',
    text: { fr: 'Mon poste actuel, depuis juillet 2026 : une application interne et son reporting Power BI, à la cybersécurité.', en: 'My current position, since July 2026: an internal application and its Power BI reporting, in cybersecurity.' },
    link: { fr: 'Ce que je fais à la SNCF', en: 'What I do at SNCF' },
  },
  D: {
    label: { fr: 'VICAT', en: 'VICAT' }, to: '/projets/vicat',
    text: { fr: 'Neuf mois de DevOps chez un cimentier présent dans 12 pays, d’octobre 2025 à juin 2026.', en: 'Nine months of DevOps at a cement group operating in 12 countries, October 2025 to June 2026.' },
    link: { fr: 'Ce que j’ai fait chez VICAT', en: 'What I did at VICAT' },
  },
  E: {
    label: { fr: 'WebDesign&Co', en: 'WebDesign&Co' }, to: '/projets/webdesignco',
    text: { fr: 'L’agence web que j’ai cofondée en 2024, à côté de mes études. Elle est en suspens.', en: 'The web agency I co-founded in 2024, alongside my studies. It is on hold.' },
    link: { fr: 'L’agence et ses sites', en: 'The agency and its websites' },
  },
  F: {
    label: { fr: 'SUPINFO', en: 'SUPINFO' }, to: '/a-propos#etudes',
    text: { fr: 'Master of Engineering à Lyon, spécialité data et IA. J’y préside le bureau des étudiants.', en: 'Master of Engineering in Lyon, specialising in data and AI. I am president of the student union there.' },
    link: { fr: 'Mes études', en: 'My studies' },
  },
  G: {
    label: { fr: 'Piano', en: 'Piano' }, to: '/a-propos#piano',
    text: { fr: 'J’en joue depuis mes 6 ans. Vous venez de trouver pourquoi ce site a un clavier.', en: 'I have played since I was 6. You have just found out why this website has a keyboard.' },
    link: { fr: 'Jouer, ou écouter Chopin', en: 'Play, or listen to Chopin' },
  },
  A: {
    label: { fr: 'Langues', en: 'Languages' }, to: '/a-propos#langues',
    text: { fr: 'Français et russe depuis toujours, anglais B1–B2.', en: 'French and Russian are native, English is B1–B2.' },
    link: { fr: 'Les trois, dans le texte', en: 'Read all three' },
  },
  B: {
    label: { fr: 'Suisse 2028', en: 'Switzerland' }, to: '/contact',
    text: { fr: 'Là où je veux commencer en 2028 : ingénieur BI, data engineer ou chef de projet data junior.', en: 'Where I want to start in 2028: BI engineer, data engineer or junior data project manager.' },
    link: { fr: 'Me contacter', en: 'Get in touch' },
  },
};
const { passions } = PERSONAL;
for (const { note, label, text } of [...passions.items, passions.make]) {
  CHAPTERS[note] = { label, text, to: '/a-propos#passions', link: { fr: 'Ce que j’aime faire', en: 'What I enjoy' } };
}

function Hero() {
  const { t } = useLang();
  const [note, setNote] = useState(null);
  const c = note && CHAPTERS[note];
  const chapters = Object.fromEntries(Object.entries(CHAPTERS).map(([k, v]) => [k, { label: t(v.label) }]));
  return (
    <section className="hero">
      <div className="hero-id">
        <h1>{PROFILE.name}</h1>
        <div className="hero-line">
          <p>{t(
            'Développeur et ingénieur BI en alternance à la SNCF. Je cherche un premier poste data en Suisse pour 2028.',
            'Developer and BI engineer on a work-study contract at SNCF. Looking for a first data position in Switzerland in 2028.'
          )}</p>
          <div className="actions">
            <PageLink className="btn" to="/contact">{t('Me contacter', 'Get in touch')}</PageLink>
            <CvButton />
            <SoundButton />
          </div>
        </div>
      </div>
      <Keyboard eager chapters={chapters} selected={note} onSelect={setNote} label={t('Clavier de piano : mon parcours et mes passions', 'Piano keyboard: my story and my interests')} />
      <div className="chapter" aria-live="polite">
        {c ? (
          <div key={note} className="chapter-in">
            <h2>{t(c.label)}</h2>
            <p>{t(c.text)}</p>
            <PageLink className="link" to={c.to}>{t(c.link)}</PageLink>
          </div>
        ) : (
          <div>
            <h2>{t('Appuyez sur une touche', 'Press a key')}</h2>
            <p>{t('Les blanches racontent mon parcours. Les noires, ce que je fais pour le plaisir.', 'The white keys tell my story. The black ones are what I do for fun.')}</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Exp({ id, children }) {
  const { t } = useLang();
  const p = findProject(id);
  return (
    <div className="exp-text">
      <p className="exp-role">{t(p.name)}</p>
      <p className="small">{t(p.period)}</p>
      <p className="exp-meta">{t(p.meta)}</p>
      {children}
    </div>
  );
}

export default function Home() {
  const { t } = useLang();
  const [sncf, vicat, wdc] = ['sncf', 'vicat', 'webdesignco'].map(findProject);
  useDocumentTitle(
    t('Matthew Le, data, IA et conduite de projet', 'Matthew Le, data, AI and project management'),
    t(
      'Data, IA et conduite de projet : en alternance à la SNCF et en Master à SUPINFO Lyon. Recherche un premier poste data en Suisse à partir de 2028.',
      'Data, AI and project management: work-study at SNCF and Master’s at SUPINFO Lyon. Looking for a first data position in Switzerland from 2028.'
    )
  );

  return (
    <>
      <Hero />

      <section className="exp exp-sncf tone-cobalt" id="work">
        <ArtImage p={sncf} sizes="(max-width: 799px) 100vw, 68vw" />
        <div className="wrap">
          <h2>SNCF</h2>
          <Exp id="sncf">
            <PageLink className="btn" to="/projets/sncf">{t('Lire la suite, avec une démo', 'Read on, with a demo')}</PageLink>
          </Exp>
        </div>
      </section>

      <section className="exp exp-vicat tone-peri">
        <div className="wrap">
          <ArtImage p={vicat} />
          <div>
            <h2>VICAT</h2>
            <Exp id="vicat">
              <PageLink className="btn" to="/projets/vicat">{t('Le chantier en détail', 'The project in detail')}</PageLink>
            </Exp>
          </div>
        </div>
      </section>

      <section className="exp exp-wdc tone-dawn">
        <div className="wrap">
          <h2>WebDesign&Co</h2>
          <div className="wdc-body">
            <Exp id="webdesignco">
              <PageLink className="btn" to="/projets/webdesignco">{t('Découvrir l’agence', 'See the agency')}</PageLink>
            </Exp>
            <ArtImage p={wdc} />
          </div>
          <div className="wdc-sites">
            <p>{t('Trois sites livrés à des clients', 'Three websites delivered to clients')}</p>
            <ul>{childProjects('webdesignco').map(p => <li key={p.id}><PageLink to={projectPath(p)}>{t(p.name)}</PageLink></li>)}</ul>
          </div>
          <p className="small exp-note">{t(WORK_STUDY)}</p>
        </div>
      </section>

      <ScorePlayer />

      <section className="prose" id="skills">
        <div className="wrap">
          <h2>{t('Ce que je sais faire', 'What I can do')}</h2>
          <p>{t(
            'Je pars de ce que les gens demandent : je montre, j’écoute, je trie les priorités, puis je livre. Avec les données, je croise plusieurs sources dans un modèle en étoile, j’écris et j’optimise du SQL, et j’en tire des tableaux de bord Power BI. Je sais aussi déployer sur AWS avec Terraform, Docker et GitLab, et faire évoluer une application Angular, Spring Boot ou React. En ce moment, j’apprends dbt, Airflow et Spark.',
            'I start from what people ask for: I demo, I listen, I sort the priorities, then I deliver. With data, I combine several sources in a star schema, write and tune SQL, and turn it into Power BI dashboards. I can also deploy to AWS with Terraform, Docker and GitLab, and extend an Angular, Spring Boot or React application. Right now I am learning dbt, Airflow and Spark.'
          )}</p>
          <PageLink className="link" to="/a-propos#skills">{t('Le détail, domaine par domaine', 'The detail, field by field')}</PageLink>
        </div>
      </section>

      <section className="beyond">
        <div className="wrap">
          <PageLink className="beyond-piano" to="/a-propos#piano">
            <img src="/media/art/keys-sm.webp" width="1400" height="553" alt="" loading="lazy" draggable="false" />
            <strong>{t(PERSONAL.piano.title)}</strong>
          </PageLink>
          <div className="beyond-text">
            <p className="beyond-ru" lang="ru">{PERSONAL.langues.lines[1].text}</p>
            <p className="small">{t('Le français et le russe sont mes langues maternelles.', 'Russian for: “Russian and French are my native languages.”')}</p>
            <p>{t(
              'Je suis né à Bruxelles d’une mère russe et d’un père vietnamien, et j’ai grandi tout près de la Suisse, où je rêve d’habiter.',
              'I was born in Brussels to a Russian mother and a Vietnamese father, and grew up close to Switzerland, where I dream of living.'
            )}</p>
            <p>{t(passions.text)}</p>
            <div className="links">
              <PageLink to="/a-propos#histoire">{t('Mon histoire', 'My story')}</PageLink>
              <PageLink to="/a-propos#passions">{t('Mes passions', 'What I love')}</PageLink>
            </div>
          </div>
        </div>
      </section>

      <Horizon />

      <section className="seek" id="profil">
        <div className="wrap">
          <h2>{t('Ce que je cherche', 'What I am looking for')}</h2>
          <ProfileFacts />
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
