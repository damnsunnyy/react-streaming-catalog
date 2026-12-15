export const WATCHLIST_STORAGE_KEY = "streambox-watchlist";

export function readWatchlist(storage) {
  try {
    const saved = JSON.parse(storage.getItem(WATCHLIST_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.filter((id) => typeof id === "number" || typeof id === "string"))];
  } catch {
    return [];
  }
}

export function toggleSavedId(savedIds, id) {
  if (id === undefined || id === null) return [...savedIds];
  return savedIds.includes(id)
    ? savedIds.filter((savedId) => savedId !== id)
    : [...new Set([...savedIds, id])];
}

export function filterCatalog(catalog, {
  query = "",
  activeFilter = "All",
  showSavedOnly = false,
  savedIds = [],
} = {}) {
  const normalized = String(query).trim().toLowerCase();

  return catalog.filter((item) => {
    const searchable = [item.title, item.genre, item.director, item.cast]
      .map((value) => String(value ?? "").toLowerCase());
    const matchesText = !normalized || searchable.some((value) => value.includes(normalized));
    const matchesGenre = activeFilter === "All" || item.genre === activeFilter;
    const matchesSaved = !showSavedOnly || savedIds.includes(item.id);
    return matchesText && matchesGenre && matchesSaved;
  });
}
