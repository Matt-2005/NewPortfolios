import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PAGES, isActive } from '../data/pages';
import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';
import FsMenu from './FsMenu';
import LangSwitch from './LangSwitch';
import PageLink from './PageLink';

/* Les pages sont des touches suspendues au bord de l'écran. Celle de la page en cours
   est enfoncée, donc plus longue. */
export default function Nav() {
  const { pathname } = useLocation();
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <PageLink to="/" className="nkey brand" aria-label={t('Matthew Le, accueil', 'Matthew Le, home')}>{PROFILE.name}</PageLink>
      <nav className="nav-links" aria-label={t('Navigation principale', 'Main navigation')}>
        {PAGES.map(l => (
          <PageLink key={l.to} to={l.to} className="nkey" aria-current={isActive(pathname, l.to) ? 'page' : undefined}>{t(l.label)}</PageLink>
        ))}
      </nav>
      <LangSwitch />
      <button type="button" className="nkey menu-btn" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
        {t('Menu', 'Menu')}
      </button>
      <FsMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
