# HRV Pharma 2027 — design brief

## Subject and audience
HRV holds regulatory filings and oversees batches its partner plants manufacture. Readers are procurement and regulatory leads at pharma companies, prospective manufacturing partners, candidates and investors. The site's job: make the dual-site, filing-owner model obvious and trustworthy, then route people to an enquiry, a role or a document.

The one idea both versions dramatise: **"When a plant stops, supply shouldn't."** One molecule, filed at two qualified sites. The logo's faceted squares become the visual unit for that idea.

## Shared brand orange
| Token | Hex | Use |
|---|---|---|
| `--hrv-orange` | `#F26A21` | Primary accent: CTAs, key numbers, focus |
| `--hrv-orange-soft` | `#FF8A3D` | Accent on dark surfaces |
| `--hrv-orange-deep` | `#C2460E` | Orange text/links on light (AA contrast) |
| `--hrv-orange-wash` | `#FFF1E8` | Light tint for hovers and quiet panels |

Logo gradient (`#F7931E` to `#E01E4B`) is reserved for the logo mark and the hero facets.

## Lumen (light)
- Palette: porcelain `#F4F5F3` (cool, deliberately not cream), ink `#101214`, slate `#5B6168`, line `#DCDFDC`, white `#FFFFFF`, plus brand orange.
- Type: Instrument Sans only, using weight and width for hierarchy. Large, tight display sizes; body at 17-19px, line length under 70ch.
- Signature moment: a pinned hero grid of orange facets that splits into two clusters as you scroll (one molecule, two sites).
- Layout: left-aligned, generous whitespace, 12-column grid, images full-bleed with soft radius.

## Noir (dark)
- Palette: obsidian `#0A0908` (warm, true near-black), umber `#171412`, ash `#A39E98`, bone `#F3EFEA`, rule `#2A2522`, plus brand orange soft.
- Type: Newsreader (optical-size serif) for display, Inter Tight for UI and body.
- Signature moment: a WebGL low-poly faceted molecule in brand orange that rotates and separates into two halves with scroll.
- Layout: cinematic full-viewport chapters, scrubbed timelines, glass surfaces only for navigation.

## Rules (both)
- One orchestrated motion moment per section at most; no fade-up on everything.
- Numbered markers only where content is a sequence (services workflow, model steps).
- No all-caps eyebrows, no middle-dot meta strings in headings, no arrow glyphs appended to button text.
- `prefers-reduced-motion`: Lenis off, pins removed, content static and complete.
- Images: 3840px masters, AVIF/WebP from 640 to 3840 via srcset, hero preloaded.

## References used
- Anthropic `frontend-design` skill (anti-template checklist above).
- GSAP 3.13+ docs: SplitText `autoSplit`/`onSplit`/`mask`, ScrollTrigger pin and scrub, `useGSAP`.
- Lenis (darkroom.engineering) synced to `gsap.ticker`.
- 21st.dev and React Bits patterns adapted: split text reveal, magnetic button, scroll-velocity marquee, count-up, spotlight card.
