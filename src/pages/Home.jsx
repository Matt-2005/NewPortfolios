import { Link } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HOME_PROJECTS } from '../data/projects';
import { SKILLS } from '../data/content';
import { PROFILE, WORK_STUDY } from '../data/profile';
import ContactBlock from '../components/ContactBlock';
import CvButton from '../components/CvButton';
import ExperienceRow from '../components/ExperienceRow';
import ProfileFacts from '../components/ProfileFacts';
import Section from '../components/Section';
import SiteFigures from '../components/SiteFigures';
import Timeline from '../components/Timeline';

export default function Home() {
  const { t } = useLang();
  useDocumentTitle(
    t('Matthew Le, ingénierie des données et BI', 'Matthew Le, data engineering and BI'),
    t(
      'Développeur et ingénieur BI en alternance à la SNCF, Master en ingénierie data à SUPINFO Lyon. Recherche un premier poste en Suisse à partir de 2028.',
      'Developer and BI engineer (work-study) at SNCF, Master’s in data engineering at SUPINFO Lyon. Looking for a first position in Switzerland from 2028.'
    )
  );

  return (
    <>
      <section className="hero wrap grid">
        <h1>{PROFILE.name}</h1>
        <p className="hero-line">{t(PROFILE.discipline)}</p>
        <div className="hero-body">
          <p className="lead">{t(
            'Développeur et ingénieur BI en alternance à la SNCF, je prépare un Master en ingénierie data à SUPINFO Lyon. Je recherche un premier poste en Suisse à partir de 2028.',
            'I work as a developer and BI engineer at SNCF while completing a Master’s in data engineering at SUPINFO Lyon. I am looking for a first position in Switzerland from 2028.'
          )}</p>
          <div className="actions">
            <Link className="btn solid" to="/contact">{t('Me contacter', 'Get in touch')}</Link>
            <CvButton />
          </div>
        </div>
      </section>

      <Timeline />

      <div className="band">
        <picture>
          <source media="(max-width: 799px)" srcSet="/media/alpes-mobile.webp" width="900" height="1125" />
          <img
            src="/media/alpes-large.webp"
            srcSet="/media/alpes-large-800.webp 800w, /media/alpes-large.webp 1500w"
            sizes="(min-width: 1280px) 1152px, 90vw"
            width="1500" height="750" loading="lazy"
            alt={t(
              'Silhouette de Matthew Le sur une crête, face aux montagnes, à l’heure bleue',
              'Silhouette of Matthew Le on a ridge, facing the mountains at blue hour'
            )}
          />
        </picture>
      </div>

      <Section id="work" title={t('Expérience', 'Experience')} note={t(WORK_STUDY)}>
        <ul className="rows">{HOME_PROJECTS.map(p => <ExperienceRow p={p} key={p.id} />)}</ul>
        <p className="after"><Link className="link" to="/projets">{t('Toutes les expériences et réalisations', 'All experience and work')}</Link></p>
      </Section>

      <Section id="skills" title={t('Compétences', 'Skills')}>
        <dl className="defs">
          {SKILLS.map(s => (
            <div key={s.title.fr}>
              <dt>{t(s.title)}</dt>
              <dd>{t(s.desc)}</dd>
            </div>
          ))}
        </dl>
        <p className="after"><Link className="link" to="/a-propos">{t('Parcours et compétences en détail', 'Background and skills in detail')}</Link></p>
      </Section>

      <SiteFigures />

      <Section id="profil" title={t('Profil', 'Profile')} className="tint">
        <ProfileFacts />
      </Section>

      <ContactBlock />
    </>
  );
}
