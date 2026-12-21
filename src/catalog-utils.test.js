import test from "node:test";
import assert from "node:assert/strict";
import {
  filterCatalog,
  readWatchlist,
  toggleSavedId,
  WATCHLIST_STORAGE_KEY,
} from "./catalog-utils.js";

const catalog = [
  { id: 1, title: "Dangal", genre: "Drama", director: "Nitesh Tiwari", cast: "Aamir Khan", rating: 8.3, year: 2016 },
  { id: 2, title: "Interstellar", genre: "Sci-Fi", director: "Christopher Nolan", cast: "Matthew McConaughey", rating: 8.7, year: 2014 },
  { id: 3, title: "Inception", genre: "Sci-Fi", director: "Christopher Nolan", cast: "Leonardo DiCaprio", rating: 8.8, year: 2010 },
];

test("search matches title, genre, director, and cast case-insensitively", () => {
  assert.deepEqual(filterCatalog(catalog, { query: "nOlAn" }).map((item) => item.id), [2, 3]);
  assert.deepEqual(filterCatalog(catalog, { query: "aamir" }).map((item) => item.id), [1]);
});

test("genre and saved-only filters compose", () => {
  assert.deepEqual(filterCatalog(catalog, { activeFilter: "Sci-Fi" }).map((item) => item.id), [2, 3]);
  assert.deepEqual(filterCatalog(catalog, { activeFilter: "Sci-Fi", showSavedOnly: true, savedIds: [3] }).map((item) => item.id), [3]);
});

test("empty query and All genre return the complete catalog", () => {
  assert.deepEqual(filterCatalog(catalog), catalog);
  assert.deepEqual(filterCatalog(catalog, { query: "  ", activeFilter: "All" }), catalog);
});

test("watchlist toggling adds, removes, and de-duplicates ids", () => {
  assert.deepEqual(toggleSavedId([], 2), [2]);
  assert.deepEqual(toggleSavedId([1, 2], 2), [1]);
  assert.deepEqual(toggleSavedId([1, 2], 3), [1, 2, 3]);
  assert.deepEqual(toggleSavedId([1], null), [1]);
});

test("watchlist loading recovers from malformed and non-array storage", () => {
  assert.deepEqual(readWatchlist({ getItem: () => "not-json" }), []);
  assert.deepEqual(readWatchlist({ getItem: () => JSON.stringify({ id: 1 }) }), []);
  assert.deepEqual(readWatchlist({ getItem: () => JSON.stringify([1, 1, "2", null, {}]) }), [1, "2"]);
  assert.equal(WATCHLIST_STORAGE_KEY, "streambox-watchlist");
});


test("sorting supports rating, release year, and title without mutating the catalog", () => {
  assert.deepEqual(filterCatalog(catalog, { sortBy: "rating" }).map((item) => item.id), [3, 2, 1]);
  assert.deepEqual(filterCatalog(catalog, { sortBy: "year" }).map((item) => item.id), [1, 2, 3]);
  assert.deepEqual(filterCatalog(catalog, { sortBy: "title" }).map((item) => item.id), [1, 3, 2]);
  assert.deepEqual(catalog.map((item) => item.id), [1, 2, 3]);
});
