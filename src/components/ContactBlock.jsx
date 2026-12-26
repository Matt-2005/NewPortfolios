import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';
import Section from './Section';
import Socials from './Socials';

export default function ContactBlock() {
  const { t } = useLang();
  return (
    <Section id="contact" title={t('Contact', 'Contact')}>
      <p className="lead">{t(
        'Je suis disponible dès maintenant pour un échange, par téléphone, en visioconférence ou à Genève.',
        'I am available now for a conversation, by phone, by video call or in Geneva.'
      )}</p>
      <a className="big-mail" href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
      <div className="links">
        <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
        <Socials />
        <Link to="/contact">{t('Formulaire de contact', 'Contact form')}</Link>
      </div>
    </Section>
  );
}
