# StreamBox Catalog

[![Pages deployment](https://github.com/damnsunnyy/react-streaming-catalog/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/damnsunnyy/react-streaming-catalog/actions/workflows/pages.yml)

**Live demo:** [https://damnsunnyy.github.io/react-streaming-catalog/](https://damnsunnyy.github.io/react-streaming-catalog/)

A responsive React + Vite movie discovery interface. Browse a curated catalog, search titles and credits, filter by genre, open title details, and keep a personal watchlist in this browser.

## Features

- Search by title, genre, director, or cast
- Genre filters and responsive title grid
- Browser-local watchlist with malformed-storage recovery and safe persistence
- Keyboard-accessible title cards and details dialog
- Lazy-loaded poster artwork with a resilient visual fallback
- Detailed title modal and featured hero section
- GitHub Actions lint, build, and GitHub Pages deployment on pushes to `main`

## Run locally

```bash
npm ci
npm run dev
```

## Build

```bash
npm test
npm run lint
npm run build
```

The catalog uses bundled sample content; it does not stream films or provide a streaming service. The watchlist stays in the current browser's local storage.

## Quality checks

GitHub Actions runs unit tests for search, genre filtering, watchlist composition, storage recovery, and add/remove behaviour before linting, building, and deploying Pages. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
