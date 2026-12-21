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
  sortBy = "recommended",
} = {}) {
  const normalized = String(query).trim().toLowerCase();

  const filtered = catalog.filter((item) => {
    const searchable = [item.title, item.genre, item.director, item.cast]
      .map((value) => String(value ?? "").toLowerCase());
    const matchesText = !normalized || searchable.some((value) => value.includes(normalized));
    const matchesGenre = activeFilter === "All" || item.genre === activeFilter;
    const matchesSaved = !showSavedOnly || savedIds.includes(item.id);
    return matchesText && matchesGenre && matchesSaved;
  });
  const sorted = [...filtered];
  if (sortBy === "rating") sorted.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0) || String(a.title).localeCompare(String(b.title)));
  else if (sortBy === "year") sorted.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || String(a.title).localeCompare(String(b.title)));
  else if (sortBy === "title") sorted.sort((a, b) => String(a.title).localeCompare(String(b.title)));
  return sorted;
}
