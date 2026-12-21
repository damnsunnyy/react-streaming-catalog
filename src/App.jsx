import { useEffect, useMemo, useState } from "react";
import { filterCatalog, readWatchlist, toggleSavedId, WATCHLIST_STORAGE_KEY } from "./catalog-utils.js";
import catalog from "./data/catalog";
import TitleCard from "./components/TitleCard";
import DetailsPanel from "./components/DetailsPanel";
import "./App.css";

const filters = ["All", "Action", "Drama", "Sci-Fi", "Thriller", "Adventure", "Mystery", "Fantasy", "Comedy"];

function App() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [savedIds, setSavedIds] = useState(() => readWatchlist(window.localStorage));
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [activeNav, setActiveNav] = useState("discover");

  const visibleTitles = useMemo(
    () => filterCatalog(catalog, { query, activeFilter, showSavedOnly, savedIds, sortBy }),
    [query, activeFilter, showSavedOnly, savedIds, sortBy]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // The catalog remains usable if browser storage is disabled or full.
    }
  }, [savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((current) => toggleSavedId(current, id));
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark" aria-label="StreamBox home">STREAM<span>BOX</span></div>
        <nav className="nav-links">
          <button className={activeNav === "discover" ? "nav-active" : ""} aria-pressed={activeNav === "discover"} onClick={() => { setActiveNav("discover"); setShowSavedOnly(false); setActiveFilter("All"); setQuery(""); }}>Discover</button>
          <button className={activeNav === "catalog" ? "nav-active" : ""} aria-pressed={activeNav === "catalog"} onClick={() => { setActiveNav("catalog"); setShowSavedOnly(false); }}>Catalog</button>
          <button className={activeNav === "saved" ? "nav-active" : ""} aria-pressed={activeNav === "saved"} onClick={() => { setActiveNav("saved"); setShowSavedOnly(true); }}>My List ({savedIds.length})</button>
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
            <div className="catalog-controls">
              <p className="result-count">{visibleTitles.length} titles</p>
              <label className="sort-control">Sort
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort titles">
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest rated</option>
                  <option value="year">Newest releases</option>
                  <option value="title">Title A–Z</option>
                </select>
              </label>
            </div>
          </div>

          <div className="filter-row">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter active" : "filter"}
                onClick={() => {
                  setActiveFilter(filter);
                  setShowSavedOnly(false);
                  setActiveNav("catalog");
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
              <h3>{showSavedOnly ? "Your watchlist is empty." : "Nothing matched that search."}</h3>
              <p>{showSavedOnly ? "Save titles with the + button and they will appear here." : "Try another title, genre, or director."}</p>
              <button className="secondary-action" onClick={() => { setQuery(""); setActiveFilter("All"); setShowSavedOnly(false); setActiveNav("catalog"); }}>Browse catalog</button>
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
