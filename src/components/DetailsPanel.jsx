export default function DetailsPanel({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="overlay" role="presentation" onClick={onClose} onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <section className="details-panel" role="dialog" aria-modal="true" aria-labelledby="details-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
        <button className="panel-close" type="button" onClick={onClose} aria-label="Close details">×</button>
        <img className="details-image" src={item.poster} alt="" />
        <div className="details-body">
          <p className="eyebrow">STREAMBOX ORIGINAL CATALOG</p>
          <h2 id="details-title">{item.title}</h2>
          <div className="details-meta">
            <span>★ {item.rating}</span>
            <span>{item.year}</span>
            <span>{item.runtime}</span>
            <span>{item.genre}</span>
          </div>
          <p className="description">{item.description}</p>
          <dl>
            <div><dt>Director</dt><dd>{item.director}</dd></div>
            <div><dt>Cast</dt><dd>{item.cast}</dd></div>
          </dl>
          <button className="primary-action" type="button" onClick={onClose}>Back to catalog</button>
        </div>
      </section>
    </div>
  );
}
