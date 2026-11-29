# UI/UX audit — jesuva.github.io

Date: 2026-11-30. Auditor inspected the rendered production site in a browser and the source that matches it.

## Confidence

High for the recruiter tasks below. Production was opened at https://jesuva.github.io (HTML last-modified Wed, 08 Jul 2026). Desktop layout was measured at 1440×900. A native browser width near 644px showed the stacked hero. A 390×844 emulation showed the systems section in a single column. Local `npm run dev` could not start (missing Darwin Vite binding), so the audit used production rather than a local dev server.

The skill template `docs/templates/design-review.md` is not in this repo. This file is the usability report.

## Primary tasks

| Task | Screen | Result in the live UI |
|---|---|---|
| Know who this is and what level, in a few seconds | Hero | Name and “Full Stack Engineer” are immediate. The document title says “Senior”. The about facts say “SDE II”. |
| Believe one proof of scale | Hero status panel, then systems | The panel shows 2,000,000+ and 99.9%. The paragraph above it says the volume is per hour. The systems card says per day. The panel does not print the unit. |
| Download the résumé | README, nav command “open ./resume.pdf” | No résumé link in the hero. The command closes the menu and does not navigate. `https://jesuva.github.io/Jesuva_Arockiadoss_Resume.pdf` returned 404. |
| Open a piece of work | Systems cards, “View the work” | “View the work” scrolls to `#systems`. Cards are `<div>`s. They are not links, buttons, or expandable. The accessibility tree lists no interactive control inside a card. |
| Contact | Hero mail/LinkedIn/Medium, contact section | Mailto and outbound links work as links. There is no form, which matches a site with no backend. |
| Read writing | Writing | Five Medium links, titles, excerpts, dates. This path works. |
| Jump around the page | Terminal nav | Click, `/`, and Cmd/Ctrl+K open a filterable list. Credentials are absent from the list. The closed prompt does not say that it is a menu. |

## Heuristics

| Heuristic | What the UI does |
|---|---|
| Visibility of status | The status panel is decorative. “OPERATIONAL”, the sparkline, and “last deploy: Notification Service” are not live systems. Nothing tells the reader that. |
| Match to the real world | Terminal `cd` / `open` fits an engineering audience. It is a poor match for a recruiter who is scanning, not exploring a shell. |
| User control | Scroll is native. The menu closes on Escape and outside click. No scroll-jacking. |
| Consistency | Section eyebrows, tags, and cards repeat one pattern for the whole ~10,000px page. The title, role, and hourly/daily metric do not match each other. |
| Error prevention | The résumé command looks actionable and fails quietly. |
| Recognition | Section names are clear once the menu is open. The closed control looks like a status chip. |
| Flexibility | Keyboard menu exists. There is no visible list of sections and no skip link. |
| Aesthetic minimalism | The hero is calm and readable. Later sections repeat the same bordered card until the metrics stop feeling chosen. |
| Help and errors | Menu empty state exists (`no match`). Résumé failure has no message. WebGL is not used, so there is no 3D error state. |

## States

| State | Present? |
|---|---|
| Loading | Blank `#root` until the bundle runs. No skeleton. Acceptable at this size if the bundle stays small. |
| Empty | Content is static. No empty-data UI. |
| Error | Not designed. Résumé 404 is the real error and the UI does not surface it. |
| Success | Contact is a mailto handoff. No confirmation, because the mail client owns that. |
| Reduced motion | CSS and the typewriter / count-up honor `prefers-reduced-motion`. The canvas also short-circuits, but it is not visible anyway. |

## Findings

Taste is separated from defects. Severity is about task failure.

### Defects

1. **High — Résumé cannot be completed.** Hero has one button, “View the work”. The nav item “open ./resume.pdf” was activated in the browser and the URL stayed `https://jesuva.github.io/`. The production PDF URL returned 404. Source: `src/components/Nav.jsx` `runCommand` handles mail and LinkedIn only; the PDF is not in `public/`.
2. **High — The headline number contradicts itself.** Rendered hero copy: “2 million messages an hour”. Rendered systems card: “2M+ messages / day at 99.9% uptime”. About uses both. A recruiter cannot tell which number to repeat to a hiring manager.
3. **Medium — Public title does not match the hero.** `<title>` and meta description say “Senior Full Stack Engineer” (`index.html`). The h1 subtitle is “Full Stack Engineer”. About says “SDE II”.
4. **Medium — Flagship work has no second step.** Six cards render the metric and stop. Descriptions are one or two sentences. There is no case study, repo, or diagram. The task “understand how he did it” cannot be finished on this site.
5. **Medium — The typewriter breaks the role line.** At 1440px the words “Full Stack Engineer building” sat on one line and the typed phrase wrapped under them, clipped to “tech wri”. Cause: `.hero__typed` min-width is the longest phrase in `ch` units (`Hero.jsx`, `index.css`).
6. **Medium — Navigation hides the map of the page.** The only section index is inside a control labeled for assistive tech as “Open section navigation”, visually `guest@jesuva:~/about $`. Credentials (`#credentials`) are not in `SECTIONS`.
7. **Medium — Muted text contrast is 3.83:1.** Measured on `.status-panel__title` (`rgb(100, 112, 126)` on `rgb(10, 14, 20)`). Same token is used for social links, footer, card eyebrows, and menu hints. WCAG AA for normal text is 4.5:1.
8. **Low — Signature background is not on screen.** `.network-bg` and `.grain-overlay` are under `.main-content`, which paints an opaque background. The live hero is a flat `#0a0e14` field.
9. **Low — The open command bar is a button around a text field.** `Nav.jsx` keeps `<button class="term-nav">` as the parent when the input is shown. Nested interactive content is unreliable for keyboard and screen readers.
10. **Low — Hero summary is repeated.** About bolds the same paragraph and then adds a shorter version of the same idea. The second screen does not add a new fact before the fact table.

### Taste, not defects

- Dark field, mint accent, mono labels, and pill tags are a familiar 2024–2025 engineer-portfolio look. The craft is tidy. It does not yet have a point of view a recruiter would remember tomorrow.
- Anonymized employers may be deliberate. They also make the timeline harder to verify. That is a content decision, recorded as an open question, not scored as a visual bug.
- No portrait. Fine unless Jesuva wants one. Do not invent one.
- The status panel’s sparkline is a designed fiction. It looks confident. It should be labeled as a picture of the story, or replaced by numbers that are all real and unit-qualified.

### What already works

- One h1, sensible h2/h3 order, visible focus ring, reduced motion, and working Medium links.
- The systems grid is the right idea: metric first, stack second.
- The terminal menu, once opened, is the only interaction that feels authored. Filtering and keyboard hints are real.
- Writing rows are scannable and go somewhere.
- Mobile systems layout at 390px stacks cleanly, and the nav hides the username under 480px as the CSS specifies. No horizontal overflow was measured at 390px.

## Task completion

A recruiter can learn the name, the stack, and that the work claims large production numbers. They cannot download a résumé, reconcile the headline metric, or open a project. Those three are the brief for the design spec.
