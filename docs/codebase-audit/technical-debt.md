# Technical debt

Initial inventory from onboarding on 2026-11-30. Severity is about impact on the portfolio’s job (a recruiter can trust and use the site), not about taste. Deepen with `/codebase-audit` before a large rewrite. No application code was changed.

| ID | Severity | Evidence | Impact | Next action |
|---|---|---|---|---|
| D1 | High | `README.md` links to `/Jesuva_Arockiadoss_Resume.pdf`. File is only `dist/Jesuva_Arockiadoss_Resume.pdf`. `public/` has `favicon.svg` only. `deploy.yml` uploads a fresh `npm run build` output. Production `HEAD` on 2026-11-30 returned 404. `Nav.jsx` `runCommand` never handles `id === 'resume'`. Hero has no résumé control. | The main recruiter artifact is advertised and then missing. The in-page command is a no-op. | Put the PDF in `public/`, wire the command and a visible button to that URL, then redeploy. Needs Jesuva’s confirmation that `dist/Jesuva_Arockiadoss_Resume.pdf` is the file to publish. |
| D2 | High | `src/data/content.js` summary: “2 million messages an hour”. Same file, experience bullet and `systems` metric: “2M+ messages/day”. About repeats the hourly sentence and then says “two million messages a day”. Rendered on the live hero. | A hiring manager who reads both will distrust the numbers. | Jesuva picks the true unit and both the summary and the metrics use it. |
| D3 | Medium | `index.html` title and meta: “Senior Full Stack Engineer”. `profile.role`: “Full Stack Engineer”. About fact: “SDE II @ High-Growth SaaS Platform”. | The first thing a search result and the first screen disagree. | Pick one public title. |
| D4 | Medium | `.main-content` background is opaque and stacked above `.network-bg` (`src/index.css`). Desktop screenshot of the live hero is a flat field. | The only custom ambient graphic never appears. | Either clip the scene to a transparent hero, or delete the canvas until the redesign. |
| D5 | Medium | Hero role row sets `--typed-ch` to the longest tagline (`Hero.jsx`, `index.css`). On the 1440px live hero the typed phrase sat alone on the next line and was cut off mid-word (“tech wri”). | The signature typewriter looks broken on a common laptop width. | Let the phrase wrap as a whole, or reserve width without forcing a mid-word clip. |
| D6 | Medium | `--text-muted: #64707e` on `--bg: #0a0e14`. Computed contrast on `.status-panel__title` was 3.83:1. | Labels, footer, and social links fail WCAG AA for normal text (4.5:1). | Raise muted text until labels clear 4.5:1. |
| D7 | Medium | No `.gitignore`. `git ls-files` includes `node_modules` and `dist`. Local `npm run dev` failed: missing `@rolldown/binding-darwin-arm64` while a Linux binding is present. | Installs and reviews are noisy. This Mac cannot run Vite from the committed install. CI rebuilds `dist`, so committed build output is not what production serves. | Add a gitignore and stop tracking dependencies and build output. Do this in its own change; it is large. |
| D8 | Low | `Nav.jsx` section list omits `#credentials`. | Keyboard and command users cannot jump to certifications. | Add the section, or drop the number gap in the page. |
| D9 | Low | `Contact.jsx` shares one ref across five `.reveal` nodes. | Reveal can wait on the last node. On the current short section this is unlikely to hide the heading for long. | One observer per node, or one observer on the section. |
| D10 | Low | No tests, no lint, no CI check other than “build succeeds”. | A résumé regression like D1 can ship. | After the redesign, a small Playwright or static check that the PDF URL returns 200 and the hero metric string matches the systems metric. |
| D11 | Low | Employers are role descriptions, not names (`content.js`). | Some recruiters treat unnamed employers as unverifiable. | Product decision. See the UX spec. |

## Not debt

- No router, no CMS, and no test suite are reasonable for this size of site. They become debt only if the redesign adds routes or a content workflow.
- Framer Motion on two hero elements is a small, working dependency.
- Reduced-motion handling already exists in CSS and in the typewriter and count-up hooks.

## Suggested order before visual work

1. D1 and D2, because they change what a recruiter believes.
2. D7 only if Jesuva wants local dev and cleaner reviews. It is independent of the theme.
3. D4, D5, and D6 fold into the design implementation instead of a drive-by patch, unless the theme work waits.
