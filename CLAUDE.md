# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start        # dev server at http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build locally
```

## Architecture

Personal website built with **Vite + React 18 + TypeScript**, deployed to Vercel at `catherineyu.me`. Uses `BrowserRouter`; `vercel.json` rewrites all paths to `index.html` so direct visits work, and `src/main.tsx` redirects old hash URLs (`/#/projects`).

**Stack:** Vite 5, React 18, React Router v6, MUI v5 (`@mui/material`), Emotion, TypeScript 5.

**Routing** (`src/main.tsx` → `src/Routes.tsx`): five routes — `/` (Home), `/projects`, `/blog` (nested, dormant), `/random`, with `path="*"` catch-all `ErrorPage`.

**Pages:**
- `Home.tsx` — landing page with the fog background, bio, and social icon links
- `Projects.tsx` — responsive grid of `ProjectCard`s rendered from the inline `projects` array; images are resized copies in `src/images/projects/` (originals in `src/images/`)
- `Blog.tsx` — dormant; `BlogMain` + `BlogPiece` are exported named components rendered via `<Outlet />` from the nested Route; posts are gated behind `piecePathToPost` map (currently empty); pieces load from Notion via potion-api
- `Random.tsx` — easter egg page linked from the cat avatar on the home page

**Styling:** MUI v5 `sx` prop and `styled()` throughout (no `makeStyles`). Global theme in `src/theme.ts` — primary color `#016C84`, font Rubik (bundled in `src/fonts/`). `ThemeProvider` is set once in `src/main.tsx`.

**Vanta effect:** `FogBackground.tsx` (used by Home, Projects and Random; the `wash` prop adds a cream layer for readability) uses a `useRef` to hold the Vanta instance (rather than state) so cleanup works correctly with React 18 StrictMode's double-invoke behavior.

**Types:** `vanta/dist/vanta.fog.min` is declared in `src/vite-env.d.ts`. Three.js ships its own types starting at `^0.128.0`.

## Deployment

The site is hosted on Vercel (project `catherineyu-me`), which is connected to the GitHub repo. Pushing to `master` builds and deploys to production; other branches get preview deployments. `dist/` is build output and is not committed.

The custom domain is set in the Vercel project settings, with DNS managed at Namecheap. `www` redirects to `catherineyu.me`.

## Adding blog posts

Add an entry to `piecePathToPost` in `src/Blog.tsx` with the URL slug as key and a `Post` object as value. Post data lives in `src/Post.ts`.
