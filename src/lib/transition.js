/* Fondu entre deux pages (View Transitions). La route est affichée par React un peu
   après le clic : la transition attend le signal « page affichée » envoyé par App. */
let shown = null;

export const pageShown = () => { if (shown) { shown(); shown = null; } };

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function withTransition(navigate) {
  if (!document.startViewTransition || still()) { navigate(); return; }
  const t = document.startViewTransition(() => new Promise(resolve => {
    shown = resolve;
    setTimeout(resolve, 400); // garde-fou : la page n'est jamais bloquée
    navigate();
  }));
  // une transition interrompue par un autre clic n'est pas une erreur
  t.ready.catch(() => {});
  t.finished.catch(() => {});
}
