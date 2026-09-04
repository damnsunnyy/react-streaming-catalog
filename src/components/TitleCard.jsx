export default function TitleCard({ item, saved, onOpen, onToggleSave }) {
  return (
    <article className="title-card" onClick={() => onOpen(item)}>
      <div className="poster-wrap">
        <img src={item.poster} alt={`${item.title} poster`} />
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          aria-label={saved ? `Remove ${item.title} from watchlist` : `Save ${item.title}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleSave(item.id);
          }}
        >
          {saved ? "✓" : "+"}
        </button>
      </div>
      <div className="card-copy">
        <h3>{item.title}</h3>
        <div className="card-meta">
          <span>{item.year}</span>
          <span>{item.genre}</span>
          <span>★ {item.rating}</span>
        </div>
      </div>
    </article>
  );
}
