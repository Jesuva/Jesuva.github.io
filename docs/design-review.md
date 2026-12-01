# Design review — dual navigation & residual emptiness

**Surface:** Jesuva personal portfolio (`http://127.0.0.1:5173/`)  
**Audience:** recruiters / hiring managers  
**Inspected:** rendered UI, desktop 1440×900 (2026-11-30)  
**Confidence:** High (CDP + screenshots)

## Primary tasks

1. Understand who Jesuva is and what he builds  
2. Scan flagship outcomes with numbers  
3. Probe tools / AI capability  
4. Read career timeline  
5. Contact / download résumé  

## Usability findings

| Severity | Issue | Impact | Effort |
| --- | --- | --- | --- |
| **Critical** | **Two section navigations at once** — left `SectionSpine` (ticks + `01 About`… labels) and right `model-stack` (About/Work/… + ⌘K) both jump the same anchors with the same IntersectionObserver | Violates recognition over recall and aesthetic minimalism; two `nav` landmarks compete; keyboard users get duplicate chrome; gutters feel crowded while content still looks empty | S |
| High | Writing remains a single text column (~1120 container, no sticky companion) while Experience/Contact already use dual panes | Mid-to-late scroll feels thinner than Skills/Experience; “empty band” complaint returns here | M |
| Medium | Hero copy + CTAs sit left; fabric occupies right, but below-actions band has no proof density — large dark void before About | After the typewriter, curiosity has nothing tactile until About facts | S–M |
| Medium | Flat `--bg` section bands outside the content column still read as unfinished next to the WebGL hero | Not fixed by wallpaper (rejected); needs layout/interaction claiming width | M |
| Low | Left spine labels (≤1200px show text) duplicate the right rail names with different chrome | Cognitive tax with zero new capability | S (solved by removing spine) |

### Objective vs taste

| Objective defect | Taste (not blocking) |
| --- | --- |
| Duplicate navigations with identical jobs | Whether ticks “look cool” as decoration |
| Writing lacks a useful right-band use of space | Preferring denser article cards |
| Hero has no interactive proof under CTAs | Wanting more WebGL after the hero |

## Task completion notes

- Happy path still works; ⌘K, skills board, role signal, contact tiles remain usable.  
- Failure mode: visitor notices **two side rails** and reads the site as unfinished chrome rather than unfinished content.  
- Empty-space complaint is partly **duplicate chrome stealing attention from real emptiness** (Writing + hero under-CTA).

## What best tech portfolios do (patterns, not clones)

| Reference | Steal | Do not steal |
| --- | --- | --- |
| **Rauno Freiberg** | Every visible control does work; micro-response beats decoration | Copying sparse essay layout wholesale |
| **Bruno Simon** | World reacts as proof of craft | Room-scale WebGL as the résumé |
| **Lee Robinson** | One clear hierarchy; remove accrued chrome | Treating “simple” as “empty” |
| **Linear marketing** | Proof density (real numbers) in the first scrolls | Indigo glow / glass OS chrome |
| **Ryan Cassidy Journey** | Keep WebGL as an alternate *chapter*, not every section | Second free-floating scene behind Writing |

Recruiter-safe rule (unchanged): **one WebGL hero**. Fill later emptiness with **asymmetric content panes** and **clickable proof**, not lights.

## Do / don’t

**Do**

- Keep a **single** desktop section navigator (right model-stack + ⌘K)  
- Fill Writing’s right band with a sticky “in view / reading” signal  
- Add a hero **proof strip** of real metrics that jump to Work / Skills / Experience  
- Absorb spine numbering into the right rail if useful  

**Don’t**

- Keep left spine as a second clickable nav  
- Reintroduce section auras / particle fields  
- Add a second WebGL scene  

## Handoff

→ `docs/ui-ux-specification.md` (v2) supersedes the “include SectionSpine” default.  
→ Implement: remove spine → hero proof strip → Writing dual pane → numbered right rail.  
→ Optional later: `/design-director` independent verdict after ship.
