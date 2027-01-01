/* Informations encore attendues. Visible seulement avec npm run dev. */
export default function Todo({ items }) {
  if (!import.meta.env.DEV || !items?.length) return null;
  return (
    <aside className="todo">
      <strong>À compléter (visible en développement uniquement)</strong>
      <ul>{items.map(q => <li key={q}>{q}</li>)}</ul>
    </aside>
  );
}
