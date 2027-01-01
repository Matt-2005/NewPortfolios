import { PAGES } from '../data/pages';
import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';
import LangSwitch from './LangSwitch';
import PageLink from './PageLink';
import Socials from './Socials';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="foot">
      <div className="wrap grid">
        <div className="foot-id">
          <p className="foot-name">{PROFILE.name}</p>
          <p>{t(PROFILE.discipline)}</p>
        </div>
        <div className="foot-col foot-contact">
          <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
          <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
          <Socials />
        </div>
        <nav className="foot-col foot-pages" aria-label={t('Pied de page', 'Footer')}>
          {PAGES.map(l => <PageLink key={l.to} to={l.to}>{t(l.label)}</PageLink>)}
        </nav>
        <div className="foot-lang"><LangSwitch full /></div>
        <p className="foot-legal">© {new Date().getFullYear()} Matthew Le. {t(PROFILE.location)}</p>
      </div>
    </footer>
  );
}
