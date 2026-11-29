# Engineering conventions

Documented: 2026-11-30 from the code that is actually in the repo. There is no CONTRIBUTING, ESLint, Prettier, or EditorConfig file.

## Language and modules

- ES modules (`"type": "module"` in `package.json`).
- Components are default-exported function components in `src/components/`.
- Shared copy is named exports from `src/data/content.js`.
- Hooks are named exports from `src/hooks/`.
- File names are PascalCase for components, camelCase for hooks.

## React

- React 18 `createRoot` and `StrictMode` (`src/main.jsx`).
- Local `useState` / `useEffect` / `useRef` / `useMemo` only. No context provider.
- Lists use stable ids from content (`job.id`, `system.id`, `article.id`) except certification cards, which key on `cert.name`, and timeline bullets, which key on `b.slice(0, 24)`.
- Motion props are plain objects in the component file, not a shared variant module.

## CSS

- One file, section banners in comments (`NAV`, `HERO`, `ABOUT`, …).
- Class names are BEM-like: `block__element--modifier` (`.term-nav--open`, `.btn--primary`).
- Design values that repeat go in `:root`. One-off colors still appear in SVG stops and canvas code (`#5eead4` in `StatusPanel.jsx` and rgba literals in `NetworkBackground.jsx`).
- Breakpoints in use: 980, 900, 860, 768, 720, 640, 480. They are local to each component block, not tokenized.
- Hover motion is transform/border/background. Focus uses `:focus-visible` with the accent outline.

## Content

- New portfolio facts are added in `src/data/content.js`, then rendered by the matching section.
- `README.md` duplicates the same career story for GitHub. It is hand-maintained and can drift from `content.js` (both currently say “2 million messages an hour” in the intro).

## Commands that exist

```
npm run dev
npm run build
npm run preview
```

CI (`deploy.yml`) uses `npm ci` then `npm run build`. Do not invent a lint or test command; none is configured.

## Gaps a later change should not copy

- No `.gitignore`. `node_modules` (thousands of files) and `dist/` are tracked.
- Unused imports: `ArrowUpRight` in `Hero.jsx`, `Phone` in `Contact.jsx`.
- `profile.status.latencyMs` is never read.
- `Nav` `runCommand` has no branch for `resume`, so the menu item closes the menu and does nothing. Confirmed in the browser on https://jesuva.github.io: choosing “open ./resume.pdf” left the URL unchanged.
- The open nav is a `<button>` that contains an `<input>`.
- `Contact` passes one `useReveal` ref to five nodes. Only the last attachment is observed.
- `useReveal` disables the exhaustive-deps lint with a comment even though ESLint is not installed.

## Changing the theme later

Put new colors and type in `:root` first. Components should keep using variables. A 3D scene should read the same accent from computed style, the way `NetworkBackground` already tries to, instead of hard-coding a second palette.
