export default function DetailsPanel({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <section className="details-panel" onClick={(event) => event.stopPropagation()}>
        <button className="panel-close" onClick={onClose} aria-label="Close details">×</button>
        <img className="details-image" src={item.poster} alt="" />
        <div className="details-body">
          <p className="eyebrow">STREAMBOX ORIGINAL CATALOG</p>
          <h2>{item.title}</h2>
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
          <button className="primary-action" onClick={onClose}>Back to catalog</button>
        </div>
      </section>
    </div>
  );
}
