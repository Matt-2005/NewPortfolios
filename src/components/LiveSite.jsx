import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/lang';

/* Site d'un client ouvert dans la page. Rien n'est chargé avant le clic. */
export default function LiveSite({ site, name }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);
  const openBtn = useRef(null);
  const closeBtn = useRef(null);
  const touched = useRef(false);

  /* Le bouton cliqué disparaît : le focus passe à celui qui le remplace. */
  useEffect(() => {
    if (touched.current) (open ? closeBtn : openBtn).current?.focus({ preventScroll: true });
  }, [open]);
  const toggle = next => { touched.current = true; setOpen(next); };

  return (
    <section className="sec">
      <div className="wrap grid">
        <div className="sec-side"><h2>{t('Le site en direct', 'The live website')}</h2></div>
        <div className="sec-main">
          <p>{site.embed
            ? t('Le vrai site, tel qu’il est en ligne aujourd’hui.', 'The real website, as it is online today.')
            : t('Le site est en ligne.', 'The website is online.')}</p>
          <div className="actions live-actions">
            {site.embed && !open && (
              <button ref={openBtn} type="button" className="btn" onClick={() => toggle(true)}>{t('Essayer le site ici', 'Try the website here')}</button>
            )}
            {open && (
              <>
                <span className="live-sizes" role="group" aria-label={t('Taille d’affichage', 'Display size')}>
                  <button type="button" className="btn line" aria-pressed={!phone} onClick={() => setPhone(false)}>{t('Ordinateur', 'Desktop')}</button>
                  <button type="button" className="btn line" aria-pressed={phone} onClick={() => setPhone(true)}>{t('Téléphone', 'Phone')}</button>
                </span>
                <button ref={closeBtn} type="button" className="btn line" onClick={() => toggle(false)}>{t('Fermer', 'Close')}</button>
              </>
            )}
            <a className="link" href={site.url} target="_blank" rel="noreferrer">{t('Ouvrir le site', 'Open the website')}</a>
          </div>
        </div>
      </div>
      {open && (
        <div className="wrap">
          <iframe
            className={'live-frame' + (phone ? ' phone' : '')}
            src={site.url} title={t('Site en direct : ', 'Live website: ') + name}
            loading="lazy" referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
          <p className="small live-note">{t(
            'Rien ne s’affiche ? Le site refuse peut-être d’être intégré : utilisez « Ouvrir le site ».',
            'Nothing showing? The website may refuse to be embedded: use “Open the website”.'
          )}</p>
        </div>
      )}
    </section>
  );
}
