# EDS conversion log — OneAZ reskin, Phase 5 (e) deployed leg (deploy Steps 1–9 + local QA)

Run 2026-12-10, branch `stardust-reskin-oneaz`, prototypes = the three gated reskin pages
(`stardust/reskin/pages/*.html`). Nothing pushed, nothing written to DA.

## Block inventory (one block per section[data-slot]; Step 2 triage)

| block (variants) | module | slots | tier |
|---|---|---|---|
| links | M16 | s01, s03 (all pages) | reconstructive; link to the current page gets aria-current (kit active weight 500) |
| breadcrumbs | M17 | s02 | template-slotted (one authored `<ul>`, EW5) |
| hero (branded) | M3 | s04 | template-slotted: media / logo heading / copy, LCP eager |
| cards (default, list, center) | M11, M11c (list), centred bands (center) | fluenz s06/s08/s09, imfinzi s06 | reconstructive, 2-cell rows (image, body) |
| columns (media) | M7 | fluenz s07 | in place |
| accordion | M10 | bladder s11, HCC s08, fluenz s10 | reconstructive, EW7 head/toggle |
| header / footer | M1 + M1b, M2 | chrome | template-slotted by section contract |
| feature `scripts/hcp-gate.js` + `styles/hcp-gate.css` | M21 | site-wide | delayed, `<dialog>` outside `<main>` |

Default content: M4 (no style), M6 → `light`, M5 → `cta-band`, M8 → `banner`; every section carries a
`slot` section-metadata row. M11c is `cards (list)` per the brief; `stream-render --deploy-map` prints
`m11c` (mapping.json has no `blocks.M11c` entry), so block-roundtrip ran with `--map 'cards=…s06'`.

## Decisions

- Tokens: every donor-sheet leaf as a path-named custom property, plus `body.imfinzi` / `body.fluenz`
  overriding only the theme files' `overrides` paths (and the foundation names those paths win) —
  generated into the `stardust:tokens` block of styles/styles.css by `node stardust/deploy/gen-tokens.mjs`
  (in styles.css so the harness tools, which inline styles.css alone, see them). The foundation-css block is
  last; rules that must recolour per theme (main headings, `main .section a.button.primary`) out-rank its
  literal values through `var()`.
- Fonts: Inter + Roboto Slab in styles/fonts.css; the sheet's second families (Arial, Georgia) are re-declared
  in styles.css as local faces with the brand faces' measured metrics (per weight) — the sheet's stacks stay
  verbatim.
- Images: 26 files rehosted to DA `media/oneaz/` (manifest stardust/deploy/media-manifest.json); three SVGs
  embedding raster data (imfinzi-logo, target-v2, fluenz-logo) rasterized to PNG at intrinsic size (#99).
- Chrome per product (nav/footer metadata rows): bladder → /imfinzi/*, HCC → /imfinzi/gastrointestinal-cancer/*
  (no Login, its own logo and job code), fluenz → /fluenz/*. Footer copy follows the source capture
  (astrazeneca.co.uk inside the description paragraph), not the reskin page's list.
- HCC card headings keep the source's line breaks as `<br>`; cards.js wraps each line before a break in
  `span.card-line` (presentation only).

## Residuals / known deltas

- fluenz `ul.small` lists render 16/24 (source 14/21): s02 +3 px, the s08 "first / second" list.
- Accordion toggle is a 24 px button (a11y) — title box 288 vs 304 px on mobile, same wrap.
- Source bladder page has two `<h1>` (one empty); the reskin page and the EDS page have one.
- design-seed / design-validate (Step 7) not run: the project has no `design/` context (reskin flow).
- vocabulary-check: 18 PASS / 19 FAIL — the unused donor modules are not built; M21 is a feature here while
  donor-modules.md records it as `block modal`.
