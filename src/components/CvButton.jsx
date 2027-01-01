import { PROFILE } from '../data/profile';
import { useLang } from '../i18n/lang';
import { useFileExists } from '../hooks/useFileExists';

/* « Télécharger le CV » : n'apparaît que si public/media/cv-matthew-le.pdf existe. */
export default function CvButton() {
  const { t } = useLang();
  if (!useFileExists(PROFILE.cv)) return null;
  return <a className="btn line" href={PROFILE.cv} download>{t('Télécharger le CV', 'Download CV')}</a>;
}
