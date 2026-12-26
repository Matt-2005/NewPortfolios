import { Link } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/* Page introuvable : jamais indexée par les moteurs de recherche. */
export default function NotFound() {
  const { t } = useLang();
  useDocumentTitle(t('Page introuvable | Matthew Le', 'Page not found | Matthew Le'), null, { noindex: true });

  return (
    <section className="page-head not-found wrap grid">
      <h1>{t('Page introuvable', 'Page not found')}</h1>
      <div className="page-intro">
        <p className="lead">{t(
          'Cette adresse n’existe pas ou a changé (erreur 404).',
          'This address does not exist or has changed (error 404).'
        )}</p>
        <div className="actions">
          <Link className="btn solid" to="/">{t('Retour à l’accueil', 'Back to home')}</Link>
          <Link className="btn" to="/projets">{t('Expériences', 'Experience')}</Link>
        </div>
      </div>
    </section>
  );
}
