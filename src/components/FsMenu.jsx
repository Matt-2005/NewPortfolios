import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PAGES, isActive } from '../data/pages';
import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';

/* Menu du téléphone. <dialog> natif : Échap le ferme, le focus y reste
   et revient sur le bouton « Menu » à la fermeture. */
export default function FsMenu({ open, onClose }) {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const { t } = useLang();

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  /* Passage en grand écran (rotation, fenêtre agrandie) : la barre
     complète réapparaît, le menu n'a plus lieu d'être. */
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia('(min-width: 800px)');
    const onChange = () => { if (wide.matches) onClose(); };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, [open, onClose]);

  /* fermé tout de suite : le focus peut alors aller sur la page ouverte */
  const leave = () => { ref.current.close(); };

  return (
    <dialog className="menu" ref={ref} onClose={onClose} aria-label={t('Menu', 'Menu')}>
      <div className="menu-top wrap">
        <span className="brand">{PROFILE.name}</span>
        <button type="button" className="menu-btn" onClick={leave}>{t('Fermer', 'Close')}</button>
      </div>
      <nav className="menu-list wrap" aria-label={t('Pages', 'Pages')}>
        {PAGES.map(l => (
          <Link key={l.to} to={l.to} aria-current={isActive(pathname, l.to) ? 'page' : undefined} onClick={leave}>{t(l.label)}</Link>
        ))}
      </nav>
      <div className="menu-foot wrap">
        <a className="link" href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
        <a className="link" href={PROFILE.phoneHref}>{PROFILE.phone}</a>
      </div>
    </dialog>
  );
}
