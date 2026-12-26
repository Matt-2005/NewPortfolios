import { useId } from 'react';

/* n points, cols par ligne : un point = une unité. Un seul motif répété,
   pas n éléments. Décoratif pour les lecteurs d'écran : le nombre est écrit à côté. */
export default function DotField({ n, cols }) {
  const id = useId();
  const rows = n / cols;
  return (
    <svg className={'dots' + (n < 100 ? ' few' : '')} viewBox={`0 0 ${cols * 10} ${rows * 10}`} aria-hidden="true">
      <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="5" cy="5" r="3.4" fill="currentColor" />
      </pattern>
      <rect width={cols * 10} height={rows * 10} fill={`url(#${id})`} />
    </svg>
  );
}
