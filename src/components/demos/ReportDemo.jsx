import { useState } from 'react';
import { useLang } from '../../i18n/lang';

/* Mini rapport BI. Données FICTIVES, en modèle en étoile :
   deux dimensions (domaine, année) et une table de faits. */
const DOMAINES = [
  { id: 1, name: { fr: 'Applications', en: 'Applications' } },
  { id: 2, name: { fr: 'Données', en: 'Data' } },
  { id: 3, name: { fr: 'Infrastructure', en: 'Infrastructure' } },
  { id: 4, name: { fr: 'Réseaux', en: 'Networks' } },
];
const ANNEES = [2024, 2025, 2026];
const OK = 'Conforme';
const EN_COURS = 'En cours';
const FAITS = [
  [1, 2024, OK], [1, 2024, OK], [1, 2024, EN_COURS], [1, 2025, OK], [1, 2025, EN_COURS], [1, 2026, OK], [1, 2026, EN_COURS], [1, 2026, EN_COURS],
  [2, 2024, OK], [2, 2025, OK], [2, 2025, OK], [2, 2025, EN_COURS], [2, 2026, OK], [2, 2026, OK],
  [3, 2024, OK], [3, 2024, EN_COURS], [3, 2025, OK], [3, 2025, OK], [3, 2026, OK], [3, 2026, EN_COURS],
  [4, 2025, OK], [4, 2025, EN_COURS], [4, 2026, OK], [4, 2026, EN_COURS],
].map(([domaine, annee, statut]) => ({ domaine, annee, statut }));

const measure = rows => {
  const ok = rows.filter(r => r.statut === OK).length;
  return { total: rows.length, ok, rate: rows.length ? ok / rows.length : null };
};

function Choice({ label, value, options, onChange }) {
  return (
    <div className="demo-choice">
      <p id={'c-' + options[1].id}>{label}</p>
      <div className="filters" role="group" aria-labelledby={'c-' + options[1].id}>
        {options.map(o => (
          <button key={String(o.id)} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export default function ReportDemo() {
  const { t, lang } = useLang();
  const [domaine, setDomaine] = useState(null);
  const [annee, setAnnee] = useState(null);

  const ofYear = FAITS.filter(r => annee === null || r.annee === annee);
  const m = measure(ofYear.filter(r => domaine === null || r.domaine === domaine));
  const rate = m.rate === null ? '–' : m.rate.toLocaleString(lang, { style: 'percent' });
  const max = Math.max(...DOMAINES.map(d => FAITS.filter(r => r.domaine === d.id).length));

  const context = [
    domaine !== null && `Domaines[Nom] = "${DOMAINES.find(d => d.id === domaine).name.fr}"`,
    annee !== null && `Dates[Année] = ${annee}`,
  ].filter(Boolean).join(', ') || t('aucun filtre', 'no filter');

  return (
    <div className="demo">
      <p>{t(
        'Un rapport en miniature : choisissez un domaine ou une année, les mesures se recalculent.',
        'A miniature report: pick a field or a year and the measures recalculate.'
      )}</p>
      <Choice
        label={t('Domaine', 'Field')} value={domaine} onChange={setDomaine}
        options={[{ id: null, label: t('Tous', 'All') }, ...DOMAINES.map(d => ({ id: d.id, label: t(d.name) }))]}
      />
      <Choice
        label={t('Année', 'Year')} value={annee} onChange={setAnnee}
        options={[{ id: null, label: t('Toutes', 'All') }, ...ANNEES.map(y => ({ id: y, label: y }))]}
      />

      <dl className="demo-totals">
        <div><dt>{t('Projets', 'Projects')}</dt><dd>{m.total}</dd></div>
        <div><dt>{t('Conformes', 'Compliant')}</dt><dd>{m.ok}</dd></div>
        <div><dt>{t('Taux de conformité', 'Compliance rate')}</dt><dd>{rate}</dd></div>
      </dl>
      <p className="demo-state" role="status">
        {m.total === 0
          ? t('Aucun projet pour cette sélection : le taux reste vide.', 'No project for this selection: the rate stays blank.')
          : `${m.ok} ${t('sur', 'of')} ${m.total} ${t('projets conformes', 'projects compliant')}`}
      </p>

      <ul className="demo-bars">
        {DOMAINES.map(d => {
          const x = measure(ofYear.filter(r => r.domaine === d.id));
          return (
            <li key={d.id} className={domaine !== null && domaine !== d.id ? 'off' : ''}>
              <span>{t(d.name)}</span>
              <span className="demo-bar" aria-hidden="true">
                <i style={{ width: (x.total / max) * 100 + '%' }} />
                <i className="ok" style={{ width: (x.ok / max) * 100 + '%' }} />
              </span>
              <span className="demo-num">{x.ok} / {x.total}</span>
            </li>
          );
        })}
      </ul>
      <p className="small">{t('Barre foncée : projets conformes. Barre claire : tous les projets.', 'Dark bar: compliant projects. Light bar: all projects.')}</p>

      <p className="demo-code-title">{t('La mesure DAX correspondante', 'The matching DAX measure')}</p>
      <pre className="code" tabIndex={0} role="region" aria-label={t('Mesure DAX', 'DAX measure')}><code>{`-- ${t('Contexte', 'Context')} : ${context}
Taux de conformité =
DIVIDE(
    CALCULATE(COUNTROWS(Projets), Projets[Statut] = "Conforme"),
    COUNTROWS(Projets)
)`}</code></pre>
      <p className="small demo-note">{t(
        'Données fictives, sans lien avec la SNCF. Calcul refait ici en JavaScript.',
        'Fictitious data, unrelated to SNCF. The calculation is redone here in JavaScript.'
      )}</p>
    </div>
  );
}
