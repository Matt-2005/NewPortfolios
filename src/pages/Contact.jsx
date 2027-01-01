import { useRef, useState } from 'react';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PROFILE } from '../data/profile';
import CvButton from '../components/CvButton';
import ProfileFacts from '../components/ProfileFacts';
import Socials from '../components/Socials';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERRORS = {
  name: { fr: 'Indiquez votre nom.', en: 'Enter your name.' },
  email: { fr: 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.ch.', en: 'Enter a valid email address, for example name@company.ch.' },
  message: { fr: 'Écrivez votre message.', en: 'Write your message.' },
};

function Field({ name, label, error, area, ...rest }) {
  const Tag = area ? 'textarea' : 'input';
  const id = 'f-' + name;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id} name={name} {...rest}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? id + '-err' : undefined}
      />
      {error && <p className="err" id={id + '-err'}>{error}</p>}
    </div>
  );
}

export default function Contact() {
  const { t } = useLang();
  const formRef = useRef(null);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState([]);
  useDocumentTitle(
    t('Contact | Matthew Le', 'Contact | Matthew Le'),
    t(
      'Contacter Matthew Le, data, IA et conduite de projet, basé à Lyon et mobile en Suisse : e-mail, téléphone, LinkedIn.',
      'Contact Matthew Le, data, AI and project management, based in Lyon and open to relocating to Switzerland: email, phone, LinkedIn.'
    )
  );

  /* Formulaire → compose un e-mail dans la messagerie du visiteur (sans serveur) */
  const onSubmit = e => {
    e.preventDefault();
    const data = new FormData(e.target);
    const get = k => (data.get(k) || '').toString().trim();
    const bad = [];
    if (!get('name')) bad.push('name');
    if (!EMAIL.test(get('email'))) bad.push('email');
    if (!get('message')) bad.push('message');
    setErrors(bad);
    setSent(false);
    if (bad.length) {
      formRef.current.elements[bad[0]].focus();
      return;
    }
    const company = get('company');
    const subject = get('subject') || t('Prise de contact', 'Getting in touch');
    const body = get('message') + '\n\n' + get('name') + (company ? ', ' + company : '') + '\n' + get('email');
    setSent(true);
    window.location.href = 'mailto:' + PROFILE.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };

  const err = f => (errors.includes(f) ? t(ERRORS[f]) : undefined);

  return (
    <>
      <header className="contact-head">
        <div className="wrap">
          <h1>{t('Contact', 'Contact')}</h1>
          <p className="contact-mail"><a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a></p>
          <div className="contact-row">
            <p>{t(
              'Un poste dans la data ou la conduite de projet, une question sur mon parcours, un entretien : écrivez-moi ou appelez-moi.',
              'A data or project management position, a question about my background, an interview: write or call.'
            )}</p>
            <div className="links">
              <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              <Socials />
              <CvButton />
            </div>
          </div>
        </div>
      </header>

      <section className="contact-form">
        <div className="wrap">
        <div>
          <h2>{t('Écrire un message', 'Write a message')}</h2>
          <p>{t(
            'Ce formulaire prépare un e-mail dans votre messagerie. Il ne vous reste qu’à l’envoyer.',
            'This form prepares an email in your own mail application. You then only need to send it.'
          )}</p>
        </div>
        <form className="form" ref={formRef} onSubmit={onSubmit} noValidate>
          <Field name="name" label={t('Nom', 'Name')} type="text" autoComplete="name" required error={err('name')} />
          <Field name="email" label={t('E-mail', 'Email')} type="email" autoComplete="email" required error={err('email')} />
          <Field name="company" label={t('Entreprise (facultatif)', 'Company (optional)')} type="text" autoComplete="organization" />
          <Field name="subject" label={t('Objet (facultatif)', 'Subject (optional)')} type="text" />
          <Field name="message" label={t('Message', 'Message')} area rows={7} required error={err('message')} />
          <div className="form-end">
            <button type="submit" className="btn">{t('Préparer l’e-mail', 'Prepare the email')}</button>
            <p role="status">{sent && t(
              'Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne se passe, écrivez à ' + PROFILE.email + '.',
              'Your mail application is opening with the message ready to send. If nothing happens, write to ' + PROFILE.email + '.'
            )}</p>
          </div>
        </form>
        </div>
      </section>

      <section className="seek">
        <div className="wrap">
          <h2>{t('Ce que je cherche', 'What I am looking for')}</h2>
          <ProfileFacts />
        </div>
      </section>
    </>
  );
}
