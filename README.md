# StreamBox Catalog

**Live demo:** [https://damnsunnyy.github.io/react-streaming-catalog/](https://damnsunnyy.github.io/react-streaming-catalog/)

A responsive React + Vite movie discovery interface. Browse a curated catalog, search titles and credits, filter by genre, open title details, and keep a personal watchlist in this browser.

## Features

- Search by title, genre, director, or cast
- Genre filters and responsive title grid
- Browser-local watchlist that persists between visits
- Detailed title modal and featured hero section
- GitHub Actions lint, build, and GitHub Pages deployment on pushes to `main`

## Run locally

```bash
npm ci
npm run dev
```

## Build

```bash
npm run lint
npm run build
```

The catalog uses bundled sample content; it does not stream films or provide a streaming service.
