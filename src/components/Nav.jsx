import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PAGES, isActive } from '../data/pages';
import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';
import FsMenu from './FsMenu';
import LangSwitch from './LangSwitch';

export default function Nav() {
  const { pathname } = useLocation();
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link to="/" className="brand" aria-label={t('Matthew Le, accueil', 'Matthew Le, home')}>{PROFILE.name}</Link>
        <nav className="nav-links" aria-label={t('Navigation principale', 'Main navigation')}>
          {PAGES.map(l => (
            <Link key={l.to} to={l.to} aria-current={isActive(pathname, l.to) ? 'page' : undefined}>{t(l.label)}</Link>
          ))}
        </nav>
        <LangSwitch />
        <button type="button" className="menu-btn" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          {t('Menu', 'Menu')}
        </button>
      </div>
      <FsMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
