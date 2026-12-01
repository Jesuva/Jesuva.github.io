# UI/UX specification — creative content entrances (v4)

**Status:** shipped  
**Product:** Jesuva.github.io portfolio  
**Reference:** [lenis.dev](https://lenis.dev/) content-arrival patterns only  
**Explicitly out of scope:** Lenis / smooth-scroll / scrolljacking  

## Requirement (founder)

Do **not** make scroll feel smoother. Make each block of content **arrive** in a creative, non-traditional way — unique per section — and deepen interactions on existing elements.

## What we steal from lenis.dev (arrivals only)

| Pattern | Adaptation |
| --- | --- |
| Masked / shutter typography | Word-by-word mask rise on section titles + hero name |
| Cards that feel physical | Work cards `unfold` (perspective rotateX) |
| Editorial lateral reveals | Experience `slide-left`, Contact split L/R |
| Soft materialization | Skills board `zoom` (blur → sharp) |
| Horizontal wipe | Writing rows + contact tiles `wipe-x` |
| Vertical shutter | About panel `wipe-y` |

## Entrance grammar (`data-enter`)

| Token | Used on |
| --- | --- |
| word-mask | SectionHeading words, hero name |
| `fan` | About signal map |
| `wipe-y` | About panel, CertEdu |
| `slide-left` | About facts, Experience roles |
| `unfold` | Work system cards |
| `zoom` | Skills transformer |
| `wipe-x` | Writing articles, contact tiles |
| `slide-right` | Role signal, reading signal, contact board |
| `curtain` | Hero proof strip |

## Interactions (existing elements)

- Work cards: pointer tilt (kept) + story open via clip wipe  
- About facts: accent bar + padding shift on hover  
- Contact tiles / hero CTAs: magnetic (kept)  
- Proof cells: magnetic + curtain enter  

## Reduced motion

All `data-enter` / word-mask / story animations collapse to final state.

## Forbidden

- Re-adding Lenis or any smooth-scroll library  
- Same fade+translateY on every block  
- Random particle wallpaper  

## Handoff checklist

- [x] No Lenis dependency  
- [x] Unique enter per section family  
- [x] Word-mask headings  
- [x] Build passes  
