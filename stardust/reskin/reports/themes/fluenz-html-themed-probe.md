# Design-adoption gate — donor token probe

- Tokens: stardust/reskin/themes/fluenz/donor-tokens.json
- Rendered: https://stardust-reskin-oneaz--astrazeneca-run1--sanyasandal.aem.page/fluenz
- Spec: stardust/reskin/themes/fluenz/tokens-spec.fluenz-html.json
- Generated: 2026-12-10T10:47:08.606Z

## Assertions — 72/73 pass

- [x] page bg = rgb(255, 255, 255) — rgb(255, 255, 255)
- [x] body fg = rgb(79, 85, 85) — rgb(79, 85, 85)
- [x] font-family token string = "Inter", Arial, sans-serif — Inter, Arial, sans-serif
- [x] body font size = 16px — 16px
- [ ] heading color — no page-level heading: all 1 match(es) sit inside a block or a card, and no --pair-page to pair one by text
- [x] primary button bg (theme fluenz) = rgb(0, 116, 224) — rgb(0, 116, 224)
- [x] primary button fg = rgb(255, 255, 255) — rgb(255, 255, 255)
- [x] primary button radius = 4px — 4px
- [x] primary button padding (±2px) = 0px 16px — 0px 16px
- [x] primary button font size = 16px — 16px
- [x] :root --heading-font-family = "Roboto Slab", Georgia, serif — "Roboto Slab", Georgia, serif
- [x] :root --body-font-family = "Inter", Arial, sans-serif — "Inter", Arial, sans-serif
- [x] :root --heading-xxl = 60px — 60px
- [x] :root --heading-xl = 48px — 48px
- [x] :root --heading-lg = 36px — 36px
- [x] :root --heading-md = 24px — 24px
- [x] :root --body = 16px — 16px
- [x] :root --body-sm = 14px — 14px
- [x] :root --line-height-heading = 76.38px — 76.38px
- [x] :root --line-height-body = 24px — 24px
- [x] :root --color-bg = rgb(255, 255, 255) — rgb(255, 255, 255)
- [x] :root --color-fg = rgb(79, 85, 85) — rgb(79, 85, 85)
- [x] :root --color-accent = rgb(208, 0, 111) — rgb(208, 0, 111)
- [x] :root --section-padding = 40px — 40px
- [x] :root --max-width = 1180px — 1180px
- [x] :root --radius = 4px — 4px
- [x] :root --card-bg = rgb(235, 239, 238) — rgb(235, 239, 238)
- [x] :root --card-radius = 8px — 8px
- [x] :root --card-padding = 24px — 24px
- [x] :root --card-title-color = rgb(208, 0, 111) — rgb(208, 0, 111)
- [x] :root --button-height = 42px — 42px
- [x] :root --section-padding-mobile = 20px — 20px
- [x] :root --gutter-mobile = 16px — 16px
- [x] :root --type-display-size = 60px — 60px
- [x] :root --type-display-line-height = 76.38px — 76.38px
- [x] :root --type-display-weight = 400 — 400
- [x] :root --type-display-letter-spacing = normal — normal
- [x] :root --type-h2-size = 48px — 48px
- [x] :root --type-h2-line-height = 57.6px — 57.6px
- [x] :root --type-h2-weight = 700 — 700
- [x] :root --type-h2-letter-spacing = normal — normal
- [x] :root --type-h3-size = 36px — 36px
- [x] :root --type-h3-line-height = 43.2px — 43.2px
- [x] :root --type-h3-weight = 700 — 700
- [x] :root --type-h3-letter-spacing = normal — normal
- [x] :root --type-h4-size = 24px — 24px
- [x] :root --type-h4-line-height = 28.13px — 28.13px
- [x] :root --type-h4-weight = 400 — 400
- [x] :root --type-h4-letter-spacing = normal — normal
- [x] :root --type-body-size = 16px — 16px
- [x] :root --type-body-line-height = 24px — 24px
- [x] :root --type-body-weight = 400 — 400
- [x] :root --type-body-letter-spacing = normal — normal
- [x] :root --type-lede-size = 18px — 18px
- [x] :root --type-lede-line-height = 27px — 27px
- [x] :root --type-lede-weight = 400 — 400
- [x] :root --type-lede-letter-spacing = normal — normal
- [x] :root --type-small-size = 14px — 14px
- [x] :root --type-small-line-height = 21px — 21px
- [x] :root --type-small-weight = 400 — 400
- [x] :root --type-small-letter-spacing = normal — normal
- [x] :root --type-table-size = 14px — 14px
- [x] :root --type-table-line-height = 21px — 21px
- [x] :root --type-table-weight = 400 — 400
- [x] :root --type-table-letter-spacing = normal — normal
- [x] theme fluenz --palette-accent = rgb(0, 116, 224) — rgb(0 116 224)
- [x] theme fluenz --palette-accent-hover = rgb(64, 163, 255) — rgb(64 163 255)
- [x] theme fluenz --palette-heading-fg = rgb(0, 116, 224) — rgb(0 116 224)
- [x] theme fluenz --palette-dark-band-bg = rgb(0, 116, 224) — rgb(0 116 224)
- [x] theme fluenz --palette-light-band-bg = rgb(198, 237, 249) — rgb(198 237 249)
- [x] theme fluenz --palette-link-hover-fg = rgb(0, 116, 224) — rgb(0 116 224)
- [x] theme fluenz h1/h2 colour = rgb(0, 116, 224) — rgb(0, 116, 224)
- [x] no horizontal overflow @1440 — overflow=0px

**Overall: FAIL**

> The probe proves tokens; it does not prove the page READS as the donor.
> Complete the gate with the side-by-side eyeball vs the donor screenshots
> (stardust/canon-source/assets/screenshots/) per reference/gates.md.
