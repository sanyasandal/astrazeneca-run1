# Mapping brief — myastrazeneca.co.uk × OneAZ Design System (Figma)

Content: three UK HCP product pages (user-requested scope, `ledger.json#delivery` subset).
Donor: OneAZ Design System Pilot (Figma `zxQQTIE6G89gdm9c2gFgCd`, version 2430910641206695077),
vocabulary `stardust/reskin/donor-modules.md` (M1–M25), tokens `stardust/reskin/donor-tokens.json`
(pinned: Product Details 1554:16825 @1440, mode AstraZeneca).

Slugs: `bladder` = `imfinzi-bladder-cancer-html`, `hcc` = `imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html`,
`fluenz` = `fluenz-html` (the Page column uses the full slugs).

| Page | # | Content | Donor module | Rationale | Status |
|---|---|---|---|---|---|
| _chrome | header | HCP-only disclaimer line + link (chrome s01) | M1b (Header Disclaimer) | the kit's Header_Disclaimer strip carries exactly one centred notice line with an underlined link | chrome |
| _chrome | nav | logo + 4 top-level nav items with dropdowns (chrome s02) | M1 (Header) | logo left, centred nav items with chevrons = Header main bar | chrome |
| _chrome | footer | logo, portal description, legal paragraphs, links (chrome s03) | M2 (Footer) | logo + description left, link columns, job code = Footer anatomy | chrome |
| imfinzi-bladder-cancer-html | s01 | 2 links: product Prescribing Information + Adverse Event Reporting | M16 (In-page navigation) | a horizontal row of bold underlined links, no heading = Links horizontal | mapped |
| imfinzi-bladder-cancer-html | s02 | breadcrumb trail, 2 items | M17 (Breadcrumb) | trail of link + current item = Breadcrumb | mapped |
| imfinzi-bladder-cancer-html | s03 | product sub-navigation, 4 links | M16 (In-page navigation) | section jump links in a horizontal row = Links horizontal | mapped |
| imfinzi-bladder-cancer-html | s04 | brand logo, h1, 2 paragraphs, image right | M3 (Home Hero Branded) | parts compared: logo / display headline / subheading / image right — all four filled; button absent (source has none) | mapped |
| imfinzi-bladder-cancer-html | s05 | one indication paragraph | M4 (Text Container) | body paragraph with no repeating unit; heading part absent | mapped |
| imfinzi-bladder-cancer-html | s06 | h3, 3 × (icon image + stat paragraph), 2 footnotes | M11c (List item) | repeating icon + supporting-text rows = List item rows with leading image slot; heading and footnotes flow around the list | mapped |
| imfinzi-bladder-cancer-html | s07 | h3 + one infographic image | M6 (Light band) | parts compared: the Product Details platinum Text Container (1554:23673) gives the title a place, its media follows below; body absent. Remapped from M13 (Media Container has no text part, so the Figma gate cannot root it — gates.md § Fallback ladder; user-approved) | mapped |
| imfinzi-bladder-cancer-html | s08 | one h3 statement | M5 (Tinted CTA band) | centred heading-only statement band = the mulberry Text Container band | mapped |
| imfinzi-bladder-cancer-html | s09 | one CTA button | M5 (Tinted CTA band) | the band's optional button; kept in its own slot as captured | mapped |
| imfinzi-bladder-cancer-html | s10 | one footnote paragraph | M4 (Text Container) | body paragraph, heading absent | mapped |
| imfinzi-bladder-cancer-html | s11 | h4 "Abbreviations and References" disclosure: abbreviations, 10 references, job code | M10 (Accordion) | one collapsible row with title + panel = Accordion; behaviour accordion kept | mapped |
| imfinzi-bladder-cancer-html | s12 | adverse-event reporting paragraph with 2 links | M8 (Teaser Banner) | bordered panel holding a short notice = Teaser / Banner; image, input and button absent | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s01 | 3 links: IMFINZI PI, IMJUDO PI (▼ marker), AE reporting | M16 (In-page navigation) | horizontal link row = Links horizontal | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s02 | breadcrumb trail, 3 items | M17 (Breadcrumb) | trail = Breadcrumb | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s03 | indication sub-navigation, 5 links | M16 (In-page navigation) | horizontal jump links = Links | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s04 | brand logo, h1, 2 paragraphs, image right | M3 (Home Hero Branded) | logo / display headline / subheading / image right filled; button absent | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s05 | h4 + 2 indication paragraphs | M4 (Text Container) | heading + body, no repeat = Text Container | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s06 | h2 + 5 × (icon image + h6 reason) | M11c (List item) | 5 repeating icon + headline rows = List item rows with leading image; the h2 heads the list | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s07 | one h4 SmPC statement | M5 (Tinted CTA band) | centred statement band, button absent | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s08 | HIMALAYA footnote, then "Abbreviations and References" disclosure: abbreviations, 6 refs, job code | M10 (Accordion) | footnote paragraph before one collapsible row = Accordion; behaviour accordion kept | mapped |
| imfinzi-gastrointestinal-cancer-imfinzi-hcc-why-stride-html | s09 | adverse-event reporting paragraph with 2 links | M8 (Teaser Banner) | bordered notice panel | mapped |
| fluenz-html | s01 | 2 links: Prescribing Information, Adverse Event Reporting | M16 (In-page navigation) | horizontal link row | mapped |
| fluenz-html | s02 | breadcrumb trail, 2 items | M17 (Breadcrumb) | trail | mapped |
| fluenz-html | s03 | product sub-navigation, 6 links | M16 (In-page navigation) | horizontal jump links | mapped |
| fluenz-html | s04 | h2 headline, h5 lede, paragraph, image right (empty h6) | M3 (Home Hero Branded) | display headline / subheading / image right filled; logo and button absent | mapped |
| fluenz-html | s05 | h4 + paragraph + "Discover Fluenz" CTA | M4 (Text Container) | heading + body + one button = Text Container with button group | mapped |
| fluenz-html | s06 | 2 × (h4, image, paragraph, CTA) | M11 (Cards Container) | two repeating image + title + body + button units = cards, 2 columns (one Figma card absent) | mapped |
| fluenz-html | s07 | image left + h4 + paragraph + 2 CTAs | M7 (Teaser Text + Image) | image beside heading, body and buttons = Teaser Text + Image (image left) | mapped |
| fluenz-html | s08 | carousel: 2 pages × 3 (h4, image, paragraph, CTA) + page dots "first"/"second" | M11 (Cards Container) | 6 repeating cards; pages kept as the source's tabs behaviour, each page its own 3-up card grid | mapped |
| fluenz-html | s09 | 2 tiles: title paragraph + paragraph + CTA each | M11 (Cards Container) | two repeating text + button units = cards, 2 columns, image part absent | mapped |
| fluenz-html | s10 | "Abbreviations and References" disclosure: 1 ref + job code | M10 (Accordion) | collapsible row = Accordion; behaviour accordion kept | mapped |
| fluenz-html | s11 | adverse-event reporting paragraph with 2 links | M8 (Teaser Banner) | bordered notice panel | mapped |

## Stats

- Content slots: 32 (bladder 12, hcc 9, fluenz 11); mapped 32 → **100% mapped** (≥ 80% bar met).
- New modules: none.
- Carried-invisible: none.
- Chrome rows: 3 (header disclaimer, header nav, footer) from the shared chrome model `content-model/_chrome` (captured on the HCC page).

## Deltas

- **D1 header swap.** The source's HCP disclaimer bar (`#grey-bg-header`) and global nav (`#one-az-hcp-uk-global-nav` / `#login-header-container`) are replaced by the kit Header (M1) with the Header Disclaimer strip (M1b), carrying the source's labels and destinations. Out of the content-gate scope.
- **D1a disclaimer strip (renderer limit).** `stream-render` renders a header row as links only and refuses the disclaimer's plain text (it never drops chrome text), so the local reskin page has no M1b strip. The strip is chrome, outside the content gate, and is carried verbatim in the EDS header (the nav fragment's first section). Logged as a residual (`gate.limitation`).
- **D2 footer swap.** The source footer (`#symbicort-primary-container-bg` / `#container-41c8bb43aa`) becomes the kit Footer (M2) carrying its text and links. Out of the content-gate scope.
- **D3 HCP self-certification gate.** The site-wide "Welcome to this UK AstraZeneca produced and funded website" interstitial (`.cmp-experiencefragment--self-certification`) is chrome. It stays outside every capture scope (it was not dismissed or removed) and is rebuilt as the kit Modal (M21) site feature. Not page content.
- **D4 one chrome model.** The bladder page uses the source's older header fragment (`--Header2`); HCC and Fluenz use `--Header6`. The shared chrome model is taken from the HCC page (the commoner header); the bladder page gets the same kit header.
- **N-D1** cookie/consent chrome removal (default ledger).
- **N-D2** de-carousel slick/swiper/splide/glide (default ledger): every slide kept, clones and arrows removed.
- **N2** remove the CookieReports consent panel (`#CookieReportsPanel`) by exact id.
- **N3** remove the timed popup-survey modal (`#popup-survey`), a marketing overlay that is not page content.

## Casing policy

Captured text is rendered-case and stays byte-faithful; casing is applied with CSS `text-transform` only. The kit is sentence case everywhere and the source renders sentence case, so no transform is needed.

## Judgment calls

- **Product theming (user decision).** The pages are built and gated in the captured AstraZeneca mode. Each product's Semantic Tokens mode (Imfinzi + Imjudo; Fluenz) is applied in EDS as a `theme` that overrides the palette custom properties with that mode's variable values (`reskin/themes/*.json`).
- **Hero logos.** The Imfinzi pages carry the product logo inside an empty `h5` in the hero. It is kept as the hero's brand-logo part. On Fluenz the empty `h6` carries no text and is emitted as captured.
- **Fluenz carousel → paged card grid.** The source carousel shows pages of 3 cards. The kit Carousel slide holds one image + text unit, so the 6 cards map to the Cards Container. The source's two pages are kept as its tabs behaviour, with the dot labels "first"/"second" kept as tab labels (they are in the source's innerText).
- **Fluenz has no h1** (its headline is an h2). Flagged, not fixed.
- **Source garbage, flagged not fixed:** the HCC PI link text carries a literal "▼" dropdown marker. The bladder AE box links `www.mhra.gov.uk/yellowcard` as written. Both are carried verbatim.
- **Section rhythm.** The light band (M6, section-style `light`) is applied as `tone: light` on the hero and the media slot, following the Product Details reference.
