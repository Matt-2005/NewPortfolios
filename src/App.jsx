import { useLayoutEffect } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { useLang } from './i18n/lang';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import APropos from './pages/APropos';
import Projets from './pages/Projets';
import Projet from './pages/Projet';
import NotFound from './pages/NotFound';
import Contact from './pages/Contact';

/* À chaque navigation : haut de page (ou ancre) et focus sur le contenu,
   pour le clavier et les lecteurs d'écran. Au retour arrière, le navigateur
   restaure lui-même la position de lecture. */
function useRouteFocus() {
  const { key, hash } = useLocation();
  const type = useNavigationType();
  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (key === 'default') { // première page ouverte
      if (target) target.scrollIntoView();
      return;
    }
    document.getElementById('main').focus({ preventScroll: true });
    if (type === 'POP') return;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [key, hash, type]);
}

export default function App() {
  const { t } = useLang();
  useRouteFocus();

  const skip = e => {
    e.preventDefault();
    const main = document.getElementById('main');
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  };

  return (
    <>
      <a className="skip" href="#main" onClick={skip}>{t('Aller au contenu', 'Skip to content')}</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/projets/:id" element={<Projet />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
