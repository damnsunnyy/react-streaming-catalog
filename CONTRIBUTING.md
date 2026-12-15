# Contributing to StreamBox

StreamBox is a catalog interface prototype. It does not stream copyrighted media or provide a video subscription service.

## Local checks

```bash
npm ci
npm test
npm run lint
npm run build
```

## Engineering guidelines

- Keep catalog filtering and watchlist operations in testable pure utilities.
- Keep local storage resilient to malformed or unavailable browser data.
- Use semantic controls and keyboard-accessible dialogs.
- Keep poster loading lazy and provide a fallback for failed remote artwork.
- Do not add remote tracking or transmit watchlist data without an explicit privacy review.

## Pull requests

Describe the user-visible change, accessibility impact, and checks performed.
