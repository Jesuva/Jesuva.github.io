# Architecture

Documented: 2026-11-30 from the repository. This is the onboarding architecture note, not a full `/codebase-audit`.

## Shape

A static React single-page app. Vite compiles `src/` to `dist/`. GitHub Actions publishes `dist/` to GitHub Pages. The browser is the only runtime.

```
index.html
  └─ src/main.jsx
       └─ src/App.jsx
            ├─ NetworkBackground     canvas, no React state
            ├─ Nav                    scroll spy + command palette
            ├─ sections               presentational
            └─ src/data/content.js    sole content module
src/index.css                        all presentation
```

There is no client router, no global store, no data-fetching layer, and no server.

## Boundaries

| Module | Owns | Talks to |
|---|---|---|
| `src/data/content.js` | Profile, jobs, systems, skills, certs, articles, education | Imported by section components |
| `src/components/*` | Markup for one region | Content module, hooks, lucide icons |
| `src/hooks/useReveal.js` | One-shot intersection reveal | The DOM node it is given |
| `src/hooks/useCountUp.js` | Number tween | `StatusPanel` |
| `src/index.css` | Tokens and every visual rule | Class names from components |
| `vite.config.js` | Build output and `base: '/'` | Vite |
| `.github/workflows/deploy.yml` | CI build and Pages deploy | GitHub Actions |

Coupling worth knowing before a redesign:

- Visual changes almost all land in `src/index.css` (about 1,270 lines). Components have little inline style; `SectionHeading` and `Contact` do use inline style for alignment and reveal delay.
- A new page or case-study route needs a router. Nothing in the app assumes one.
- Content edits do not require a component change if the object shape stays the same.

## Runtime behavior

- `Nav` observes section ids with `rootMargin: '-45% 0px -45% 0px'` and shows the active path in the prompt. `#credentials` is not in that list.
- `Experience` measures scroll to paint the timeline fill.
- `NetworkBackground` draws a 2D graph at about 30fps, pauses when `document.hidden`, and draws once when `prefers-reduced-motion` is set. The canvas is `position: fixed; z-index: 0`. `.main-content` is `z-index: 2` with an opaque `background: var(--bg)`, so the canvas and the grain overlay sit behind the page and do not show. Confirmed in the browser: computed `main` background `rgb(10, 14, 20)`, hero background transparent, and the desktop hero is a flat field.
- Hero typewriter and the throughput count-up respect reduced motion.

## Build and publish

`vite.config.js` writes to `dist/` with `assetsDir: 'assets'`. The workflow checks out the repo, runs `npm ci` and `npm run build`, and uploads that fresh `dist/`. Files that exist only in the committed `dist/` and not in `public/` are dropped. That includes the résumé PDF.

## What a redesign has to respect

- Keep content in `src/data/content.js` (or a successor module). Do not scatter copy into JSX.
- Keep the Pages `base: '/'` unless the site moves off the user/org Pages root.
- Any 3D scene is a new client-only subtree. It must not become required for the name, the proof metric, the résumé, or contact to render.
- There is no backend to receive a contact form. Contact stays `mailto` and outbound profile links unless a service is approved later.

## Out of scope / not reviewed

- Dependency CVE scan
- Bundle size measurement (dev server could not start; production bundle was not downloaded for byte counts)
- Lighthouse run
- Git history rewrite options for the committed `node_modules`
