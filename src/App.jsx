import { useMemo, useState } from "react";
import catalog from "./data/catalog";
import TitleCard from "./components/TitleCard";
import DetailsPanel from "./components/DetailsPanel";
import "./App.css";

const filters = ["All", "Action", "Drama", "Sci-Fi", "Thriller", "Adventure", "Mystery", "Fantasy", "Comedy"];

function App() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("streambox-watchlist") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const visibleTitles = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return catalog.filter((item) => {
      const matchesText = !normalized || [item.title, item.genre, item.director, item.cast]
        .some((value) => value.toLowerCase().includes(normalized));
      const matchesGenre = activeFilter === "All" || item.genre === activeFilter;
      const matchesSaved = !showSavedOnly || savedIds.includes(item.id);
      return matchesText && matchesGenre && matchesSaved;
    });
  }, [query, activeFilter, showSavedOnly, savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((current) => {
      const next = current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id];
      window.localStorage.setItem("streambox-watchlist", JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark" aria-label="StreamBox home">STREAM<span>BOX</span></div>
        <nav className="nav-links">
          <button className="nav-active">Discover</button>
          <button onClick={() => setShowSavedOnly(false)}>Catalog</button>
          <button onClick={() => setShowSavedOnly(true)}>My List ({savedIds.length})</button>
        </nav>
        <label className="search-box">
          <span>⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, genres, directors..."
            aria-label="Search catalog"
          />
        </label>
      </header>

      <main>
        <section className="hero-block">
          <div className="hero-copy">
            <p className="eyebrow">WEEKLY SPOTLIGHT</p>
            <h1>Stories worth<br /><em>staying up for.</em></h1>
            <p className="hero-text">Browse a curated collection of films, save the ones you want to revisit, and open any title for more details.</p>
            <button className="primary-action" onClick={() => setSelected(catalog[3])}>Explore featured title</button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="film-strip" />
          </div>
        </section>

        <section className="catalog-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOU</p>
              <h2>{showSavedOnly ? "Your watchlist" : "Browse titles"}</h2>
            </div>
            <p className="result-count">{visibleTitles.length} titles</p>
          </div>

          <div className="filter-row">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter active" : "filter"}
                onClick={() => {
                  setActiveFilter(filter);
                  setShowSavedOnly(false);
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          {visibleTitles.length ? (
            <div className="title-grid">
              {visibleTitles.map((item) => (
                <TitleCard
                  key={item.id}
                  item={item}
                  saved={savedIds.includes(item.id)}
                  onOpen={setSelected}
                  onToggleSave={toggleSaved}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Nothing matched that search.</h3>
              <p>Try another title, genre, or director.</p>
              <button className="secondary-action" onClick={() => { setQuery(""); setActiveFilter("All"); setShowSavedOnly(false); }}>Reset filters</button>
            </div>
          )}
        </section>
      </main>

      <footer>StreamBox · A React catalog interface</footer>
      <DetailsPanel item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;
