import { useLang } from '../i18n/lang';

const ART = '/media/art/horizon-';
const layer = name => ({
  src: `${ART}${name}.webp`, srcSet: `${ART}${name}-800.webp 800w, ${ART}${name}.webp 1500w`,
  sizes: '(max-width: 799px) 260vw, 100vw', width: 1500, height: 940, loading: 'lazy', draggable: 'false',
});

/* La photo en deux plans, avec l'objectif qui se lève derrière la crête.
   Le mouvement est en CSS ; sans prise en charge, l'image est simplement posée. */
export default function Horizon() {
  const { t } = useLang();
  return (
    <section className="horizon" aria-labelledby="horizon-title">
      <div className="horizon-view">
        <img className="h-sky" alt="" {...layer('sky')} />
        <h2 id="horizon-title"><span className="sr">{t('Objectif ', 'Goal: ')}</span>2028</h2>
        <img
          className="h-ridge" {...layer('ridge')}
          alt={t('Silhouette de Matthew Le debout sur une crête, face au couchant', 'Silhouette of Matthew Le standing on a ridge, facing the sunset')}
        />
      </div>
      <p className="wrap horizon-text">{t(
        'Un premier poste data en Suisse à la fin de mon Master. Ensuite, prendre des responsabilités par étapes, jusqu’à devenir data manager.',
        'A first data position in Switzerland when I finish my Master’s. Then more responsibility, step by step, until I become a data manager.'
      )}</p>
    </section>
  );
}
