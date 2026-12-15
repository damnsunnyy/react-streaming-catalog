export default function TitleCard({ item, saved, onOpen, onToggleSave }) {
  return (
    <article className="title-card">
      <div className="poster-wrap">
        <button className="poster-open" type="button" onClick={() => onOpen(item)} aria-label={`Open details for ${item.title}`}>
          <img
            src={item.poster}
            alt={`${item.title} poster`}
            loading="lazy"
            decoding="async"
            onError={(event) => { event.currentTarget.dataset.failed = "true"; }}
          />
        </button>
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          type="button"
          aria-label={saved ? `Remove ${item.title} from watchlist` : `Save ${item.title}`}
          aria-pressed={saved}
          onClick={() => onToggleSave(item.id)}
        >
          {saved ? "✓" : "+"}
        </button>
      </div>
      <button className="card-copy card-open" type="button" onClick={() => onOpen(item)} aria-label={`Open ${item.title} details`}>
        <h3>{item.title}</h3>
        <div className="card-meta">
          <span>{item.year}</span>
          <span>{item.genre}</span>
          <span>★ {item.rating}</span>
        </div>
      </button>
    </article>
  );
}
