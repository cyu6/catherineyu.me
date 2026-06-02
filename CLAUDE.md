# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start        # dev server at http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build locally
npm run deploy   # build + deploy to GitHub Pages (gh-pages -d dist)
```

## Architecture

Personal website built with **Vite + React 18 + TypeScript**, deployed to GitHub Pages at `catherineyu.me`. Uses `HashRouter` (not `BrowserRouter`) for GitHub Pages compatibility.

**Stack:** Vite 5, React 18, React Router v6, MUI v5 (`@mui/material`), Emotion, TypeScript 5.

**Routing** (`src/main.tsx` → `src/Routes.tsx`): five routes — `/` (Home), `/projects`, `/blog` (nested, dormant), `/random`, with `path="*"` catch-all `ErrorPage`.

**Pages:**
- `Home.tsx` — landing page with Vanta.js fog background (Three.js via `useRef`-based effect cleanup), bio, and social icon links
- `Projects.tsx` — hardcoded grid of `ProjectCard` components; project data lives inline
- `Blog.tsx` — dormant; `BlogMain` + `BlogPiece` are exported named components rendered via `<Outlet />` from the nested Route; posts are gated behind `piecePathToPost` map (currently empty); pieces load from Notion via potion-api
- `Random.tsx` — easter egg page linked from the cat avatar on the home page

**Styling:** MUI v5 `sx` prop and `styled()` throughout (no `makeStyles`). Global theme in `src/theme.ts` — primary color `#016C84`, font Rubik (bundled in `src/fonts/`). `ThemeProvider` is set once in `src/main.tsx`.

**Vanta effect:** `Home.tsx` uses a `useRef` to hold the Vanta instance (rather than state) so cleanup works correctly with React 18 StrictMode's double-invoke behavior.

**Types:** `vanta/dist/vanta.fog.min` is declared in `src/vite-env.d.ts`. Three.js ships its own types starting at `^0.128.0`.

## Deployment

The site deploys to GitHub Pages via `gh-pages`. The `CNAME` file sets the custom domain. Run `npm run deploy` to publish (runs build first, outputs to `dist/`).

## Adding blog posts

Add an entry to `piecePathToPost` in `src/Blog.tsx` with the URL slug as key and a `Post` object as value. Post data lives in `src/Post.ts`.
