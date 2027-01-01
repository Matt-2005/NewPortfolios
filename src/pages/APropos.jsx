import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFileExists } from '../hooks/useFileExists';
import { LEARNING, PARCOURS, SKILLS, TRAJECTORY } from '../data/content';
import { PERSONAL } from '../data/personal';
import { WORK_STUDY } from '../data/profile';
import { todoFor } from '../data/projects';
import ContactBlock from '../components/ContactBlock';
import PageLink from '../components/PageLink';
import Section from '../components/Section';
import SoundButton from '../components/SoundButton';
import Todo from '../components/Todo';
import IceBreaker from '../components/story/IceBreaker';
import PianoScene from '../components/story/PianoScene';
import RoadScene from '../components/story/RoadScene';

function Recording({ src }) {
  const { t } = useLang();
  if (!useFileExists(src)) return null;
  return <audio className="recording" src={src} controls preload="none" aria-label={t('Matthew Le au piano', 'Matthew Le at the piano')} />;
}

export default function APropos() {
  const { t } = useLang();
  const { histoire, piano, langues, etudes, passions, caractere, ailleurs } = PERSONAL;
  useDocumentTitle(
    t('Moi | Matthew Le', 'Me | Matthew Le'),
    t(
      'Matthew Le en dehors du CV : de Bruxelles à la Haute-Savoie, le piano, la moto, la cuisine, la Suisse. Et son parcours, de VICAT à la SNCF.',
      'Matthew Le beyond the CV: from Brussels to Haute-Savoie, piano, motorcycling, cooking, Switzerland. And his background, from VICAT to SNCF.'
    )
  );

  return (
    <>
      <header className="me-head tone-dawn">
        <div className="wrap">
          <h1>{t(histoire.title)}</h1>
          <div className="me-story">
            <p className="lead">{t(histoire.lead)}</p>
            <p>{t(histoire.text)}</p>
            <Todo items={todoFor('histoire')} />
          </div>
        </div>
      </header>

      <RoadScene />

      <section className="me-lang" id="langues">
        <div className="wrap">
          <h2 className="sr">{t(langues.title)}</h2>
          {langues.lines.map(l => <p key={l.lang} lang={l.lang}>{l.text}</p>)}
          <Todo items={todoFor('langues')} />
        </div>
      </section>

      <section className="me-piano" id="piano">
        <div className="wrap">
          <h2>{t(piano.title)}</h2>
          <div>
            <p>{t(piano.text)} {t('Celui-ci est libre : activez le son et jouez.', 'This one is yours: turn the sound on and play.')}</p>
            <SoundButton />
            <Recording src={piano.recording} />
            <Todo items={todoFor('piano')} />
          </div>
        </div>
        <PianoScene />
      </section>

      <section className="me-else tone-peri" id="passions">
        <div className="wrap">
          <h2>{t(passions.title)}</h2>
          <ul>{passions.items.map(x => <li key={x.note}>{t(x.label)}<p>{t(x.more)}</p></li>)}</ul>
          <div className="me-else-text">
            <p>{t(passions.make.text)}</p>
            <p>{t(ailleurs.text)}</p>
          </div>
          <Todo items={todoFor('passions')} />
          <Todo items={todoFor('ailleurs')} />
        </div>
      </section>

      <section className="me-ice tone-dawn" id="caractere">
        <div className="wrap">
          <div>
            <h2>{t(caractere.title)}</h2>
            <p>{t(caractere.text)}</p>
          </div>
          <IceBreaker />
        </div>
      </section>

      <section className="me-school tone-cobalt" id="etudes">
        <div className="wrap">
          <h2>{t(etudes.title)}</h2>
          <div>
            <p className="lead">{t(etudes.text)}</p>
            <p>{t(PARCOURS[PARCOURS.length - 1].study)}</p>
            <Todo items={todoFor('etudes')} />
          </div>
        </div>
      </section>

      <Section id="parcours" title={t('Mon parcours', 'My background')} note={t(WORK_STUDY)}>
        <ol className="path">
          {PARCOURS.map(item => (
            <li key={item.title.fr}>
              <h3>{item.to ? <PageLink to={item.to}>{t(item.title)}</PageLink> : t(item.title)}</h3>
              <p className="small">{t(item.period)}</p>
              <p>{t(item.text)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="steps" id="trajectoire">
        <div className="wrap">
          <h2>{t('Ce qu’on m’a confié, et la suite', 'What I have been trusted with, and what comes next')}</h2>
        </div>
        <ol className="step-keys">
          {TRAJECTORY.map(s => (
            <li key={s.title.fr} className={'is-' + s.state} aria-current={s.state === 'now' ? 'step' : undefined}>
              <p className="small">{t(s.when)}</p>
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <Section id="apprendre" title={t('Comment j’apprends', 'How I learn')}>
        <div className="learn">
          {LEARNING.map(l => (
            <article key={l.what.fr}>
              <h3>{t(l.what)}</h3>
              <p>{t(l.how)}</p>
              <p>{t(l.use)}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" title={t('Mes outils, domaine par domaine', 'My tools, field by field')}>
        <div className="skills">
          {SKILLS.map(s => (
            <article key={s.title.fr}>
              <h3>{t(s.title)}</h3>
              <p>{t(s.desc)}</p>
              <ul>{t(s.points).map(pt => <li key={pt}>{pt}</li>)}</ul>
              <p className="tools"><span className="sr">{t('Outils : ', 'Tools: ')}</span>{s.tools.map(x => t(x)).join(', ')}</p>
            </article>
          ))}
        </div>
      </Section>

      <ContactBlock />
    </>
  );
}
