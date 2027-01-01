import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';
import CvButton from './CvButton';
import PageLink from './PageLink';
import Socials from './Socials';

export default function ContactBlock() {
  const { t } = useLang();
  return (
    <section className="contact-band" id="contact">
      <div className="wrap">
        <h2>{t('Écrivez-moi', 'Write to me')}</h2>
        <p className="contact-mail"><a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a></p>
        <div className="contact-row">
          <p>{t(
            'Par téléphone, en visioconférence ou à Genève. Je suis disponible dès maintenant pour un échange.',
            'By phone, by video call or in Geneva. I am available now for a conversation.'
          )}</p>
          <div className="links">
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            <Socials />
            <PageLink to="/contact">{t('Formulaire de contact', 'Contact form')}</PageLink>
            <CvButton />
          </div>
        </div>
      </div>
    </section>
  );
}
