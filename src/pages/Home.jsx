import { Link } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HOME_PROJECTS } from '../data/projects';
import { KEY_FIGURES, LEARNING, SKILLS, TRAJECTORY } from '../data/content';
import { PROFILE, WORK_STUDY } from '../data/profile';
import ContactBlock from '../components/ContactBlock';
import CvButton from '../components/CvButton';
import DotField from '../components/DotField';
import ExperienceRow from '../components/ExperienceRow';
import ProfileFacts from '../components/ProfileFacts';
import Section from '../components/Section';
import Timeline from '../components/Timeline';

export default function Home() {
  const { t } = useLang();
  useDocumentTitle(
    t('Matthew Le, data, IA et conduite de projet', 'Matthew Le, data, AI and project management'),
    t(
      'Data, IA et conduite de projet : en alternance à la SNCF et en Master à SUPINFO Lyon. Recherche un premier poste data en Suisse à partir de 2028.',
      'Data, AI and project management: work-study at SNCF and Master’s at SUPINFO Lyon. Looking for a first data position in Switzerland from 2028.'
    )
  );

  return (
    <>
      <section className="hero wrap grid">
        <div className="hero-name"><h1>{PROFILE.name}</h1></div>
        <p className="hero-line">{t(PROFILE.discipline)}</p>
        <div className="hero-body">
          <p className="lead">{t(
            'À la SNCF, je développe une application utilisée par des responsables cybersécurité et des RSSI, et j’en construis le reporting. En Master à SUPINFO Lyon, je me spécialise en data et IA. Je cherche un premier poste data en Suisse à partir de 2028, avec un objectif : devenir data manager.',
            'At SNCF, I develop an application used by cybersecurity managers and CISOs, and build its reporting. In my Master’s at SUPINFO Lyon, I specialise in data and AI. I am looking for a first data position in Switzerland from 2028, with one goal: becoming a data manager.'
          )}</p>
          <div className="actions">
            <Link className="btn solid" to="/contact">{t('Me contacter', 'Get in touch')}</Link>
            <CvButton />
          </div>
        </div>
      </section>

      <Timeline />

      <dl className="figures wrap">
        {KEY_FIGURES.map(f => (
          <div key={f.n.fr} className={f.dots ? 'charted' : undefined}>
            <dt>{t(f.n)}</dt>
            <dd>
              {f.dots && <DotField n={f.dots} cols={f.cols} />}
              <p>{t(f.label)}</p>
            </dd>
          </div>
        ))}
      </dl>

      <Section
        id="trajectoire" className="wide" title={t('Vers la conduite de projet', 'Towards project management')}
        note={t('Ce que l’on m’a confié, étape par étape, et la suite que je vise.', 'What I have been trusted with, step by step, and where I am heading.')}
      >
        <ol className="stairs">
          {TRAJECTORY.map((s, i) => (
            <li key={s.title.fr} className={'is-' + s.state} style={{ '--i': i }} aria-current={s.state === 'now' ? 'step' : undefined}>
              <span className="stair-n" aria-hidden="true">{i + 1}</span>
              <p className="stair-when">{t(s.when)}</p>
              <h3>{t(s.title)}</h3>
              <p className="stair-text">{t(s.text)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <div className="band">
        <picture>
          <source media="(max-width: 799px)" srcSet="/media/alpes-mobile.webp" width="900" height="1125" />
          <img
            src="/media/alpes-large.webp"
            srcSet="/media/alpes-large-800.webp 800w, /media/alpes-large.webp 1500w"
            sizes="100vw"
            width="1500" height="750" loading="lazy"
            alt={t(
              'Silhouette de Matthew Le sur une crête, face aux montagnes, à l’heure bleue',
              'Silhouette of Matthew Le on a ridge, facing the mountains at blue hour'
            )}
          />
        </picture>
      </div>

      <Section id="work" className="wide" title={t('Expérience', 'Experience')} note={t(WORK_STUDY)}>
        <ul className="rows">{HOME_PROJECTS.map(p => <ExperienceRow p={p} key={p.id} />)}</ul>
        <p className="after"><Link className="link" to="/projets">{t('Toutes les expériences et réalisations', 'All experience and work')}</Link></p>
      </Section>

      <Section id="apprendre" title={t('Apprendre, puis appliquer', 'Learning, then applying')}>
        <div className="contribs learn">
          {LEARNING.map(l => (
            <article key={l.what.fr} className={l.next ? 'ongoing' : undefined}>
              <h3>{t(l.what)}</h3>
              <dl>
                <div><dt>{l.next ? t('En cours', 'Ongoing') : t('Appris', 'Learned')}</dt><dd>{t(l.how)}</dd></div>
                <div><dt>{l.next ? t('À venir', 'Next') : t('Appliqué', 'Applied')}</dt><dd>{t(l.use)}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" className="wide" title={t('Compétences', 'Skills')}>
        <dl className="index">
          {SKILLS.map(s => (
            <div key={s.title.fr}>
              <dt>{t(s.title)}</dt>
              <dd className="index-desc">{t(s.desc)}</dd>
              <dd className="index-tools"><span className="sr">{t('Outils : ', 'Tools: ')}</span>{s.tools.map(x => t(x)).join(', ')}</dd>
            </div>
          ))}
        </dl>
        <p className="after"><Link className="link" to="/a-propos">{t('Parcours et compétences en détail', 'Background and skills in detail')}</Link></p>
      </Section>

      <Section id="profil" title={t('Profil', 'Profile')} className="tint">
        <ProfileFacts />
      </Section>

      <ContactBlock />
    </>
  );
}
