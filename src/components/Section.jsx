/* Section courante : titre en colonnes 1–4, contenu en colonnes 5–12. */
export default function Section({ id, title, note, className = '', children }) {
  return (
    <section className={('sec ' + className).trim()} id={id}>
      <div className="wrap grid">
        <div className="sec-side">
          <h2>{title}</h2>
          {note && <p className="small">{note}</p>}
        </div>
        <div className="sec-main">{children}</div>
      </div>
    </section>
  );
}
