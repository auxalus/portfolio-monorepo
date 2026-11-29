# Video Editor & Colorist Portfolio Monorepo

A DaVinci Resolve Studio video editor portfolio built as an npm-workspaces monorepo.

## Monorepo Structure

- `packages/portfolio-data` (`@portfolio/data`) — Shared TypeScript types, DaVinci Resolve workflow stages, editor profile, video project catalog (with YouTube link placeholders), and YouTube URL parsing helpers.
- `apps/web` (`@portfolio/web`) — Vite + React + TypeScript portfolio site featuring category filtering (`Commercial`, `Music Video`, `Color Grading`, `Narrative`, `YouTube & Doc`, `Vertical Reel`), DaVinci Resolve cinema slates for placeholder YouTube links, native `<dialog>` video player modal, and an accessible booking inquiry form.

## Replacing YouTube Link Placeholders

All video links live in two files inside `packages/portfolio-data`:

1. **Master Showreel & Profile**: `packages/portfolio-data/src/profile.ts` (`showreelYoutubeUrl`)
2. **Portfolio Projects**: `packages/portfolio-data/src/videos.ts` (`youtubeUrl` on each item in `VIDEO_PROJECTS`)

Supported YouTube URL formats:
- `https://www.youtube.com/watch?v=<ID>`
- `https://youtu.be/<ID>`
- `https://www.youtube.com/shorts/<ID>`
- `https://www.youtube.com/embed/<ID>`

While a URL contains `PLACEHOLDER`, the site displays a DaVinci Resolve cinema slate placeholder instead of an empty embed. Once replaced with a real YouTube link, the thumbnail and privacy-enhanced `youtube-nocookie.com` player load automatically.

## Commands

```bash
# Install workspace dependencies
npm install

# Run unit tests (@portfolio/data)
npm test

# Typecheck all workspaces
npm run typecheck

# Build all workspaces
npm run build

# Start local dev server
npm run dev
```
