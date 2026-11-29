# UI/UX specification — Signal Room

Date: 2026-11-30. Status: proposal. No production UI was implemented. A new visual direction and a new 3D library need Jesuva’s approval before build.

This replaces a generic “add Three.js and more animation” pass. The site should feel like a night-shift instrument for one engineer’s production work. Creativity is in service of the recruiter tasks in `docs/design-review.md`.

Skill template `docs/templates/ui-ux-specification.md` was not in the repo. This file is the spec.

## Outcome

In the first screen a recruiter can:

1. Read the name and one agreed title.
2. See one scale metric with its unit.
3. Download the résumé.
4. Open the notifications story, or write an email.

The 3D scene is the picture of that same metric. It is not a separate toy.

## Audience and context

- Primary: recruiter or hiring manager on a laptop, often skimming.
- Secondary: an engineer who opens the command menu and the case studies.
- Platform: the existing GitHub Pages React app. No new backend.
- Constraint: content that is not already in `src/data/content.js` is a placeholder until Jesuva writes it. This spec does not invent employers, metrics, or project narratives.

## Design system to reuse

From `src/index.css` and the live components:

- Keep Space Grotesk, Inter, and JetBrains Mono.
- Keep `.btn`, `.tag`, `.eyebrow`, `.section-heading`, `.reveal`, the timeline, and the article rows.
- Keep the terminal command menu as the power-user control.
- Keep reduced-motion behavior.

Do not add a second palette in canvas code. The scene reads `--accent` and `--amber`.

## Theme

Working name: **Signal Room**.

The page stays dark so a luminous diagram can sit in the hero. The change from today’s theme is depth and restraint, not a new brand universe.

| Token | Today | Proposal |
|---|---|---|
| `--bg` | `#0a0e14` | `#07090d` |
| `--surface` | `#121820` | `#10161e` with a 1px inner highlight `rgba(255,255,255,0.06)` |
| `--text-primary` | `#e9eef3` | keep |
| `--text-secondary` | `#97a4b3` | keep (measured 7.62:1 on the hero summary) |
| `--text-muted` | `#64707e` (3.83:1) | `#9aa7b5` or higher until labels clear 4.5:1 on `--bg` and on `--surface` |
| `--accent` | `#5eead4` everywhere | Keep for live state only: focus, status, links, the active command, the metric number |
| `--amber` | kicker and “current” | Keep for the human note: the whoami chip and the current-role pill |
| Name | Surname in accent | Name in `--text-primary`. Accent stays on the metric and the typed craft, so color means “this is the signal” |

Hero field: transparent, so the scene shows through. From `#about` downward, sections keep a solid background so long text stays readable. That also fixes today’s bug, where an opaque `.main-content` covers the canvas.

Optional, and not required for the first build: a display serif for the name only (for example Fraunces or Instrument Serif). Marked as a brand decision. If it is not approved, Space Grotesk stays.

No custom cursor. No sound. No scroll hijacking. No 3D model of a person, laptop, or city.

## Information architecture

One URL. Order changes so proof comes before the résumé dump.

1. **Hero** — identity, metric instrument, résumé, contact
2. **Systems** — three flagship instruments open by default in the layout; three more sit behind “more systems”
3. **Experience** — compact log, each role expands
4. **Writing** — keep
5. **Stack and credentials** — one section, two columns
6. **Contact** — keep the current heading if Jesuva still likes it

Rationale: today the résumé-shaped timeline arrives before the six metrics, and both are long. A recruiter who never scrolls past the hero must already have the PDF and the best number.

## Primary flow

```
Land on hero
  → read name, title, one sentence
  → see the metric with its unit on the instrument
  → Résumé (download)  or  View the system (opens notifications case)
  → optional: command menu for the rest of the page
  → contact mailto
```

### Hero

- Kicker stays: `$ whoami — open to new challenges`.
- H1 stays the name.
- Role line: `{agreed title}` plus a typed craft. The typed words must wrap as whole words. Remove the `ch` min-width that currently clips the phrase.
- Summary: one short paragraph. Delete the hourly/daily contradiction. Placeholder until Jesuva confirms the unit: “I design and scale high-availability systems. The notifications platform behind this page moves {N} messages a {unit} at {uptime}.”
- Actions, in this order: `Download résumé` (primary), `View the system` (ghost, opens the notifications case and scrolls to it).
- Social row stays: email, LinkedIn, Medium. Add GitHub only if a URL is supplied.
- Status panel becomes the same object as the notifications metric:
  - Label `system.status` stays.
  - Badge stays `OPERATIONAL` with helper text `illustrated from the notifications story` so it is not pretending to be a live probe.
  - Throughput prints the number and the unit (`messages / day` or whatever is confirmed).
  - Uptime stays.
  - Sparkline stays as a drawing of a healthy line, with `aria-hidden`.
  - The panel is a button. Activating it opens the notifications case study.
- Scroll cue stays.

### 3D scene (hero only)

One shallow scene called the message fabric: a few dozen nodes and a handful of packets moving along links. It is the notifications system, in space, behind the type.

Behavior:

- Pointer moves the camera a few degrees. It does not move the text.
- Packets use `--accent` and occasionally `--amber`.
- The scene mounts after the name and the résumé button are painted.
- It pauses when the tab is hidden and when the hero is off screen.
- Pixel ratio capped, node count lower on small screens (the current canvas already uses 22 vs 12).
- `prefers-reduced-motion`: a static SVG of the same graph, no loop.
- WebGL unavailable or context lost: the same SVG. The hero text does not wait on the scene.

This is the only WebGL on the page. Cards may tilt with CSS `transform` on hover (about 4 degrees). That is not a second 3D engine.

Proposed libraries, pending approval: `three`, `@react-three/fiber`, `@react-three/drei`. If those are declined, ship the SVG diagram and CSS tilt only. The rest of the spec still stands.

### Systems

Each system is a case study, not a dead card.

Collapsed card, reused from today’s card: org, name, one sentence, metric, unit, tags.

Expanded panel, desktop: the card’s grid row grows. Mobile: an accordion under the card. Content slots, all required before the panel is called “done”:

| Slot | Source today | Needs Jesuva |
|---|---|---|
| Context | first sentence of `description` | Confirm |
| Constraint | — | Placeholder: one sentence on what was breaking or slow |
| Decision | — | Placeholder: one sentence on the approach |
| Result | `metric` + `metricLabel` | Confirm the number and unit |
| Stack | `tags` | Confirm |

Do not generate the constraint and decision from imagination and present them as fact. The build can ship the expand behavior with those two slots visibly marked draft, or wait for the sentences.

Default open on desktop: none. The hero instrument opens Notifications. “View the system” does the same.

Show three cards, then a control `Show 3 more systems` so the first view is the strongest trio: Notifications, Infrastructure Stability, Frontend Performance. Order can change when Jesuva ranks them. The other three remain one click away.

Hover glow (the existing `--mx` / `--my` radial) stays.

### Experience

Keep the timeline and the scroll-filled line. Default each role to period, title, company, location, and the single strongest bullet. A `Show the rest` control reveals the other bullets and the tags. The current role stays fully open.

Company names: if they must stay anonymized, add one honest line under the heading: `Company names withheld.` That reads as a choice. The current labels read as missing data.

### Stack and credentials

- Skills stay grouped. Add a filter row of the existing categories. Choosing a category highlights matching tags and, if a case study is open, matching stack tags. This is the interactive layer. It does not need 3D.
- Certifications and education move beside the stack on wide screens and stack under it on small screens. They are linked from the command menu.

### Writing and contact

- Writing rows stay. They are already the best list on the site.
- Contact stays centered, with mailto as the primary action. No form.
- Footer stays.

### Command menu

Keep it. Changes:

- Closed label adds a visible hint: `jump` or a `⌘K` mark, so it is recognizable as navigation.
- The input is not nested inside the button. Closed state is a button. Open state is a combobox.
- Commands: about, systems, experience, stack, writing, contact, credentials, résumé, mail, LinkedIn.
- Résumé runs `window.location` to `/Jesuva_Arockiadoss_Resume.pdf` only after that file is in `public/` and returns 200. Until then the command is omitted, not shown as a dead `open`.

## States

| State | Behavior |
|---|---|
| First paint | The app is a client bundle, so the first React paint must already include the name, summary, résumé link, and contact link. Do not wait on the 3D scene for those. |
| 3D loading | Hero text is fully visible. Scene fades in. |
| 3D failed / reduced motion | Static SVG in the same slot. |
| Case study closed | Metric card. |
| Case study open | Panel with the five slots. Second activate collapses it. Escape collapses it. |
| Case study draft copy | If constraint/decision are still placeholders, show a short “details coming” line rather than fake specifics. |
| Menu empty filter | Keep the current empty message. |
| Résumé asset missing in a preview | Hide the control. Do not link to a 404. |
| Narrow viewport | Single column. Scene simplifies. Case studies are accordions. Résumé button remains in the hero. Command menu remains the section index. No hover-only action. |

## Accessibility

- Contrast: muted labels at least 4.5:1 on both `--bg` and `--surface`.
- The 3D canvas is `aria-hidden`. The metric text next to it is the accessible name of the story.
- Status panel control has an accessible name like `Open the notifications system, 2 million messages per day`.
- Case study toggle is a button, `aria-expanded`.
- Focus order on the hero: kicker is not a control, then résumé, then view system, then social links, then the status control, then the command menu (the menu is fixed, so its DOM order should be early; today `Nav` is already before `<main>`, which is good).
- Visible `:focus-visible` ring stays.
- Reduced motion covers the scene, typewriter, count-up, and card tilt.
- No information is conveyed by color alone. The unit is text.

## Responsive

| Width | Layout |
|---|---|
| ≥ 980px | Hero two columns. Systems three columns. Expanded case spans the row. |
| 640–979px | Hero stacks, instrument under the copy. Systems two columns. |
| < 640px | One column. Hero actions wrap. Menu width already uses `min(300px, 84vw)`. |

Check both a laptop width and a 390px width before calling the build done. Today’s 1440px hero already clips the typewriter; that check is part of the work.

## Components

| Piece | Decision | Why |
|---|---|---|
| `.btn`, `.tag`, `.eyebrow`, `SectionHeading` | Reuse | They already match the voice |
| `Nav` | Adapt | The idea is the original interaction; the résumé action and the nested input are the defects |
| `StatusPanel` | Adapt | Tie it to a real case study and print the unit |
| `NetworkBackground` | Replace | It is invisible 2D. The hero scene or its SVG fallback takes this slot |
| `Systems` cards | Adapt | Same data, add expand |
| `Experience` | Adapt | Collapse extra bullets |
| `Skills`, `CertEdu` | Adapt | Combine layout, add filter |
| `Writing`, `Contact`, `Footer` | Reuse | Tasks already complete |
| `HeroScene` | New | The one 3D surface. Justified because the current canvas cannot show depth and is not visible |
| `CaseStudy` | New | Cards cannot complete the “open the work” task |
| Résumé link | Reuse `.btn--primary` | The missing primary action |

No other new visual library. Framer Motion stays for the hero entrance. Do not add a second animation library.

## Content fixes that ship with the theme

These are part of the design because they are what the screen says:

1. One throughput number and one unit, in the summary, the instrument, the systems card, the about line, and the README.
2. One title string in `index.html` and `profile.role`.
3. Résumé file at `public/Jesuva_Arockiadoss_Resume.pdf`.
4. Company line: real names, or an explicit “names withheld”.
5. Case-study constraint and decision sentences, written by Jesuva. Placeholders stay labeled.

## Out of scope for this spec

- A blog inside the site. Medium stays the writing host.
- A contact form or any new hosted service.
- Light mode.
- A custom WebGL framework.
- Illustrations of Jesuva.
- Animating every section on scroll beyond the reveal that already exists.

## Phases

**Phase A — trust, can ship without the new look.** Résumé file and links, metric copy, title string, command-menu résumé action, un-nest the input, add credentials to the menu. This is worth doing even if the theme waits.

**Phase B — Signal Room.** Token updates, transparent hero, SVG fallback, case studies, experience collapse, skill filter, contrast. Still no new dependency if the SVG ships first.

**Phase C — message fabric.** Add the approved 3D libraries and replace the SVG when WebGL is available. Keep the SVG as the fallback.

Phase C without A still leaves a recruiter unable to download a résumé from inside a more impressive page.

## Open questions

1. Approve the Signal Room direction?
2. Approve `three`, `@react-three/fiber`, and `@react-three/drei` for Phase C? If no, Phase B is the whole visual change.
3. What is the true throughput, including the unit?
4. What public title should the hero and the document title share?
5. Is `dist/Jesuva_Arockiadoss_Resume.pdf` the file to publish?
6. Company names on the page, or an explicit withheld line?
7. GitHub URL, if any?
8. Sentences for constraint and decision on the six systems. The spec will not invent them.
9. Optional serif for the name, or keep Space Grotesk?

## Handoff

Implementation waits for approval of questions 1 and 2, and for answers to 3, 4, and 5. Those three change copy and the résumé asset. Questions 6–9 can use the defaults in this spec (names withheld line, no GitHub, draft case-study slots, Space Grotesk) if Jesuva would rather start.

Next skill after approval: `/frontend-development`. An independent pass on this direction can go through `/design-director` before build. Engineering cleanup of committed `node_modules` is a separate change from the theme (`docs/codebase-audit/technical-debt.md` D7).
