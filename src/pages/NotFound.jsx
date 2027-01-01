import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageLink from '../components/PageLink';

/* Page introuvable : jamais indexée par les moteurs de recherche. */
export default function NotFound() {
  const { t } = useLang();
  useDocumentTitle(t('Page introuvable | Matthew Le', 'Page not found | Matthew Le'), null, { noindex: true });

  return (
    <section className="hero lost">
      <div className="wrap">
        <h1>{t('Il manque une touche', 'A key is missing')}</h1>
        <p>{t(
          'Cette page n’existe pas ou a changé d’adresse (erreur 404).',
          'This page does not exist or has moved (error 404).'
        )}</p>
        <div className="actions">
          <PageLink className="btn" to="/">{t('Retour à l’accueil', 'Back to home')}</PageLink>
          <PageLink className="btn line" to="/projets">{t('Expériences', 'Experience')}</PageLink>
        </div>
      </div>
      <div className="kb"><img src="/media/art/keys-missing.webp" width="1600" height="632" alt={t('Clavier de piano auquel il manque une touche', 'Piano keyboard with one key missing')} draggable="false" /></div>
    </section>
  );
}
