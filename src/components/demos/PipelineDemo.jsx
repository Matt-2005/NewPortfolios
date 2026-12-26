import { useEffect, useState } from 'react';
import { useLang } from '../../i18n/lang';

const STAGES = ['validate', 'build', 'test', 'deploy'];
const STEP_MS = 800;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* La vérification est réelle : l'étape demandée doit exister dans STAGES. */
const isValid = stage => STAGES.includes(stage);

/* Mini pipeline de déploiement (simulation). at : étape en cours. */
export default function PipelineDemo() {
  const { t } = useLang();
  const [broken, setBroken] = useState(false);
  const [run, setRun] = useState({ status: 'idle', at: 0 });
  const [version, setVersion] = useState(41);
  const stage = broken ? 'deplyo' : 'deploy';

  const finish = () => { setRun({ status: 'ok', at: STAGES.length }); setVersion(v => v + 1); };
  const fail = () => setRun({ status: 'failed', at: 0 });

  useEffect(() => {
    if (run.status !== 'running') return;
    const id = setTimeout(() => {
      if (run.at === 0 && !isValid(stage)) fail();
      else if (run.at === STAGES.length - 1) finish();
      else setRun({ status: 'running', at: run.at + 1 });
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [run, stage]);

  const start = () => {
    if (!reduced()) setRun({ status: 'running', at: 0 });
    else if (isValid(stage)) finish();
    else fail();
  };

  const stateOf = i => {
    if (run.status === 'idle') return 'wait';
    if (i < run.at) return 'ok';
    if (run.status === 'failed') return i === run.at ? 'failed' : 'skipped';
    return i === run.at ? 'running' : 'wait';
  };
  const LABELS = {
    wait: t('En attente', 'Waiting'), running: t('En cours…', 'Running…'), ok: t('Réussi', 'Passed'),
    failed: t('Échec', 'Failed'), skipped: t('Non lancé', 'Not run'),
  };

  const message = {
    idle: t(`Prêt. Production : version ${version}.`, `Ready. Production: version ${version}.`),
    running: t(`Étape ${STAGES[run.at]} en cours.`, `Stage ${STAGES[run.at]} running.`),
    ok: t(`Déploiement réussi. Production : version ${version}.`, `Deployment successful. Production: version ${version}.`),
    failed: t(
      `Arrêt à la validation : l’étape « ${stage} » n’existe pas. La production n’a pas bougé : version ${version}.`,
      `Stopped at validation: stage “${stage}” does not exist. Production is untouched: version ${version}.`
    ),
  }[run.status];

  return (
    <div className="demo">
      <p>{t(
        'Un pipeline en miniature : lancez-le, puis recommencez avec une erreur pour voir ce qui protège la production.',
        'A miniature pipeline: run it, then try again with an error to see what protects production.'
      )}</p>
      <div className="actions demo-run">
        <button type="button" className="btn solid" onClick={start}>{run.status === 'idle' ? t('Lancer', 'Run') : t('Relancer', 'Run again')}</button>
        <label className="demo-check">
          <input type="checkbox" checked={broken} onChange={e => { setBroken(e.target.checked); setRun({ status: 'idle', at: 0 }); }} />
          {t('Introduire une erreur de configuration', 'Introduce a configuration error')}
        </label>
      </div>
      <ol className="stages">
        {STAGES.map((s, i) => (
          <li key={s} className={stateOf(i)}>
            <span className="stage-name">{s}</span>
            <span>{LABELS[stateOf(i)]}</span>
          </li>
        ))}
      </ol>
      <p className="demo-state" role="status">{message}</p>
      <pre className="code" tabIndex={0} role="region" aria-label={t('Fichier de configuration', 'Configuration file')}><code>{`stages: [${STAGES.join(', ')}]

deploy:
  stage: `}{broken ? <mark>{stage}</mark> : stage}{`
  script:
    - terraform apply`}</code></pre>
      <p className="note demo-note">{t(
        'Simulation dans votre navigateur : rien n’est déployé, et ce n’est pas une configuration de VICAT.',
        'Simulation in your browser: nothing is deployed, and this is not a VICAT configuration.'
      )}</p>
    </div>
  );
}
