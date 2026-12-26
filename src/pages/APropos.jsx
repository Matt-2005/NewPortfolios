import { Link } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFileExists } from '../hooks/useFileExists';
import { PARCOURS, SKILLS } from '../data/content';
import { WORK_STUDY } from '../data/profile';
import ContactBlock from '../components/ContactBlock';
import Section from '../components/Section';

const FILM = '/media/immersive.mp4';

export default function APropos() {
  const { t } = useLang();
  const hasFilm = useFileExists(FILM);
  useDocumentTitle(
    t('À propos | Matthew Le', 'About | Matthew Le'),
    t(
      'Parcours et compétences de Matthew Le : Master of Engineering à SUPINFO Lyon, alternances à la SNCF et chez VICAT, BI, données et cloud.',
      'Background and skills of Matthew Le: Master of Engineering at SUPINFO Lyon, work-study positions at SNCF and VICAT, BI, data and cloud.'
    )
  );

  return (
    <>
      <header className="page-head wrap grid">
        <h1>{t('À propos', 'About')}</h1>
        <div className="page-intro">
          <p className="lead">{t(
            'Je suis en quatrième année de Master of Engineering à SUPINFO Lyon, avec une spécialisation data et IA, et en deuxième année d’alternance. Je m’oriente vers la conduite de projets data.',
            'I am a fourth-year Master of Engineering student at SUPINFO Lyon, specialising in data and AI, and in my second year of work-study. I am moving towards managing data projects.'
          )}</p>
          <p>{t(
            'Chez VICAT puis à la SNCF, j’ai travaillé sur des systèmes que d’autres avaient construits et dont des équipes entières dépendent. J’y ai pris l’habitude de comprendre l’existant, de documenter et de tester avant de modifier. Je souhaite mettre cette méthode au service d’une équipe data en Suisse, et devenir à terme data manager.',
            'At VICAT and then at SNCF, I have worked on systems built by others, on which whole teams depend. There I learned to understand what exists, document and test before making changes. I would like to bring this approach to a data team in Switzerland and, in time, become a data manager.'
          )}</p>
        </div>
      </header>

      <Section id="parcours" title={t('Parcours', 'Background')} note={t(WORK_STUDY)}>
        <ol className="rows">
          {PARCOURS.map(item => (
            <li className="row" key={item.title.fr}>
              <span className="row-when">{t(item.period)}</span>
              <div className="row-body">
                <h3 className="row-title">{item.to ? <Link to={item.to}>{t(item.title)}</Link> : t(item.title)}</h3>
                <p className="row-text">{t(item.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title={t('Compétences', 'Skills')}>
        <div className="skills">
          {SKILLS.map(s => (
            <article key={s.title.fr}>
              <h3>{t(s.title)}</h3>
              <div>
                <p>{t(s.desc)}</p>
                <ul>{t(s.points).map(pt => <li key={pt}>{pt}</li>)}</ul>
                <p className="tools"><span className="sr">{t('Outils : ', 'Tools: ')}</span>{s.tools.map(x => t(x)).join(', ')}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title={t('En dehors du travail', 'Outside work')}>
        <p>{t(
          <>Je pilote un drone FPV et je réalise des <Link className="link" to="/projets">films courts</Link>, de la prise de vue au montage.</>,
          <>I fly an FPV drone and make <Link className="link" to="/projets">short films</Link>, from filming to editing.</>
        )}</p>
        {hasFilm && (
          <video className="film" src={FILM} controls preload="none" playsInline poster="/media/alpes-large.webp" aria-label={t('Film tourné au drone', 'Film shot by drone')} />
        )}
      </Section>

      <ContactBlock />
    </>
  );
}
