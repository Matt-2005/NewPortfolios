import { FACTS } from '../data/profile';
import { useLang } from '../i18n/lang';

/* Liste « intitulé / valeur » : profil et fiches de projet. */
export function Facts({ items }) {
  const { t } = useLang();
  return (
    <dl className="facts">
      {items.map(f => (
        <div key={f.k.fr}>
          <dt>{t(f.k)}</dt>
          <dd>{t(f.v)}</dd>
        </div>
      ))}
    </dl>
  );
}

/* Les réponses aux questions qu'un recruteur se pose en premier. */
export default function ProfileFacts() {
  return <Facts items={FACTS} />;
}
