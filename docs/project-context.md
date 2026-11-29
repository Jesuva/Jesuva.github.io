# Project context — Jesuva portfolio

Documented: 2026-11-30. Source of truth is the repository at this date plus the rendered production site. Skill templates under `docs/templates/` were not present in the repo or the skill pack, so this file follows the onboarding outline directly.

## Product

Personal portfolio for Jesuva Arockiadoss S, aimed at recruiters and hiring managers. One long page: identity, impact, experience, skills, credentials, writing, and contact. Public URL in `README.md`: https://jesuva.github.io

## Stack

| Layer | Choice | Evidence |
|---|---|---|
| UI | React 18 | `package.json`, `src/main.jsx` |
| Build | Vite 8 + `@vitejs/plugin-react` | `package.json`, `vite.config.js` |
| Motion | Framer Motion 11 | `package.json`, `src/components/Hero.jsx`, `src/components/StatusPanel.jsx` |
| Icons | lucide-react | `package.json` |
| Styling | One global stylesheet, CSS variables | `src/index.css` |
| Package manager | npm | `package-lock.json`, `npm ci` in `.github/workflows/deploy.yml` |
| Language | JavaScript (JSX). No TypeScript, no CSS modules | `src/**/*.jsx` |
| Host | GitHub Pages via Actions | `.github/workflows/deploy.yml`, `vite.config.js` comment |

## How to run

Discovered from `package.json` and `.github/workflows/deploy.yml`. No test, lint, or typecheck script exists.

| Command | Source | Result on 2026-11-30 |
|---|---|---|
| `npm run dev` | `package.json` | Failed. Vite could not load `@rolldown/binding-darwin-arm64`. `node_modules` is committed and includes a Linux rolldown binding. |
| `npm run build` | `package.json` | Not run during onboarding (would rewrite `dist/`). |
| `npm run preview` | `package.json` | Not run. Same Vite binary as `dev`. |
| CI | `.github/workflows/deploy.yml` | On push to `master` and `workflow_dispatch`: `npm ci`, `npm run build`, upload `dist/`, deploy with `actions/deploy-pages@v4`. Node 20. |

Production was inspected in a browser at https://jesuva.github.io because the local dev server could not start. Production HTML last-modified `Wed, 08 Jul 2026`. Its script is `/assets/index-VFIVez_Q.js`. The committed build is `dist/assets/index-bPtPgaPA.js`. CSS hash matches (`index-DF5RWcOO.css`). Rendered copy matches `src/data/content.js`.

## Repository map

```
index.html              document shell, fonts, meta
vite.config.js          base: '/'
src/main.jsx            React root
src/App.jsx             single-page composition
src/index.css           tokens, layout, every component style
src/data/content.js     all portfolio copy
src/components/         one file per section
src/hooks/              useReveal, useCountUp
public/favicon.svg      only static asset in public/
dist/                   committed build + résumé PDF
.github/workflows/deploy.yml
README.md               profile mirror, not an engineering guide
```

Entry: `index.html` loads `/src/main.jsx` in dev and the hashed bundle after build.

There is no router. Section jumps use element ids and `scrollIntoView` (`src/components/Nav.jsx`, `src/components/Hero.jsx`).

## Frontend

Single page, top to bottom (`src/App.jsx`):

1. `NetworkBackground` — fixed canvas
2. grain overlay
3. `Nav` — terminal-style command menu
4. `Hero` + `StatusPanel`
5. `About`
6. `Experience`
7. `Systems`
8. `Skills`
9. `CertEdu` (`#credentials`)
10. `Writing`
11. `Contact`
12. `Footer`

Copy lives in `src/data/content.js`. Components do not fetch data.

### Design system

No separate token package or component library. Tokens are the `:root` block in `src/index.css`:

- Colors: `--bg #0a0e14`, `--surface #121820`, `--text-primary #e9eef3`, `--text-secondary #97a4b3`, `--text-muted #64707e`, `--accent #5eead4`, `--amber #f5a623`, `--red #ff6b6b` (red is unused in components)
- Type: Space Grotesk, Inter, JetBrains Mono, loaded from Google Fonts in `index.html`
- Layout: `--container: 1120px`, section padding 64px (84px under 768px)
- Radii: 6 / 10 / 16
- Motion: `--ease: cubic-bezier(0.16, 1, 0.3, 1)`, reveal class, Framer Motion on the hero and status panel
- `prefers-reduced-motion` short-circuits CSS animation and the typewriter / count-up hooks

Reusable patterns: `.btn`, `.tag`, `.eyebrow`, `.section-heading`, `.reveal`. Everything else is section-specific BEM-like classes in the same file.

## Backend, data, auth

| Area | Status |
|---|---|
| Backend / API | None. No server routes. |
| Database / migrations | None. |
| Auth | None. |
| Env files | None in the repo. |

## External services

Names only. No secrets are stored in the repo.

| Service | Use | Evidence |
|---|---|---|
| GitHub Pages | Hosting | `deploy.yml`, README badge |
| Google Fonts | Space Grotesk, Inter, JetBrains Mono | `index.html` |
| LinkedIn | Profile link | `src/data/content.js` `profile.linkedin` |
| Medium | Articles | `profile.medium`, `articles[].url` |
| Email | `mailto:jesrasto@gmail.com` | `profile.email` |

No analytics, error reporting, or CMS client was found in `src/`.

## Deployment

- User/org Pages site. `vite.config.js` sets `base: '/'`.
- Workflow permissions: `contents: read`, `pages: write`, `id-token: write`.
- Concurrency group `pages`, cancel in progress.
- Environment name: `github-pages`.

The résumé linked from `README.md` (`/Jesuva_Arockiadoss_Resume.pdf`) is tracked only at `dist/Jesuva_Arockiadoss_Resume.pdf`. It is not in `public/`. A clean `npm run build` emits a new `dist/` from `public/` plus the bundle, so the PDF is not part of the CI artifact. Production request on 2026-11-30 returned **404**.

## Unknowns

| Topic | How to resolve |
|---|---|
| Legal company names | Copy uses “High-Growth SaaS Platform”, “EdTech · Digital Learning Platform”, “Early-Stage SMB Analytics Startup”. Confirm whether that is intentional. |
| Canonical throughput | Hero/README say “2 million messages an hour”. Experience, systems, and about say per day. Jesuva needs to pick one figure. |
| Canonical title | `<title>` says “Senior Full Stack Engineer”. Hero role is “Full Stack Engineer”. About says “SDE II”. |
| GitHub profile URL | Not in `content.js`. Add only if it should be public. |
| Portrait or extra brand assets | None in `public/` besides `favicon.svg`. |
| Why `node_modules` and `dist` are committed | No `.gitignore`. Ask before adding one; it will be a large history change. |
| Local Vite on this Mac | Reinstall dependencies so the darwin rolldown binding is present, after deciding whether `node_modules` stays tracked. |
