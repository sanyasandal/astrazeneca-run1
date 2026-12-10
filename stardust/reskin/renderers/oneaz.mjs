#!/usr/bin/env node
/**
 * stardust/reskin/renderers/oneaz.mjs — the archetype renderer for the OneAZ product pages
 * (program: imfinzi-bladder-cancer-html, imfinzi-…-hcc-why-stride-html; landing: fluenz-html).
 *
 * stream-render.mjs renders every slot; this renderer runs it unchanged and adds only what it falls short of
 * (reskin reference/render.md § "write a per-archetype renderer only where it falls short"). Every string,
 * href and image URL below comes from the page's content-model.json; nothing is retyped.
 *
 *   R0  Per-page chrome. The source's header and footer differ per product (job codes, a Login action), so
 *       each page renders with its own chrome capture: stream-render gets a copy of mapping.json whose
 *       chrome.model is reskin/content-model/_chrome-<slug> when that capture exists (else mapping.json's).
 *   R1  A heading with no text whose content is linked images (the product logos the source keeps in an
 *       empty <h5>/<h6> in the hero): stream-render emits it empty and drops the images. It is filled from
 *       the model node. In a split slot it moves after the split image in the DOM (the source's image order:
 *       the hero image first) and is placed above the copy by grid placement.
 *   R2  Headings with inline structure (<sup> footnote markers, <strong>, a linked title): stream-render emits
 *       a heading's flat text. The heading is rebuilt from its children (marks, links, seps) and must
 *       reproduce the flat text exactly, else this throws.
 *   R3  A link whose href is a bare "#": written as the model's absolute href (the same target).
 *   R4  Kit module patterns stream-render has no layout for, as CSS through the donor's var(--…) tokens only.
 *
 * Images the source CDN refuses to non-browser clients come from stardust/.work/img-cache (fetched through a
 * real Chrome page by stardust/.work/img-download.mjs) via the fetch shim preloaded into stream-render.
 *
 * Usage: node stardust/reskin/renderers/oneaz.mjs <slug> --type <page type>
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const [slug, flag, type] = process.argv.slice(2);
if (!slug || flag !== '--type' || !type) { console.error('usage: oneaz.mjs <slug> --type <page type>'); process.exit(2); }
const dir = 'stardust';
const page = join(dir, 'reskin', 'pages', `${slug}.html`);

// R0 — per-page chrome model.
const mapping = JSON.parse(readFileSync(join(dir, 'reskin/mapping.json'), 'utf8'));
const ownChrome = join(dir, 'reskin/content-model', `_chrome-${slug}`);
if (existsSync(join(ownChrome, 'content-model.json'))) mapping.chrome = { ...mapping.chrome, model: ownChrome };
const pageMapping = join(dir, '.work', `mapping-${slug}.json`);
writeFileSync(pageMapping, JSON.stringify(mapping, null, 2));

execFileSync(process.execPath, ['--import', './stardust/.work/fetch-shim.mjs', join(dir, 'scripts/reskin/stream-render.mjs'),
  slug, '--mapping', pageMapping, '--register', '--type', type, '--localize-images'], { stdio: 'inherit' });

const { localSubpath } = await import(pathToFileURL(join(dir, 'scripts/reskin/stream-render.mjs')).href);
const model = JSON.parse(readFileSync(join(dir, 'reskin/content-model', slug, 'content-model.json'), 'utf8'));
const index = JSON.parse(readFileSync(join(dir, '.work/img-cache/index.json'), 'utf8'));
let html = readFileSync(page, 'utf8');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The rendered HTML of one slot: [start, end) offsets of its top-level <section>.
function sectionRange(slot) {
  const start = html.search(new RegExp(`<section[^>]*data-slot="${slot}"`));
  if (start < 0) throw new Error(`${slot}: no section[data-slot] in the rendered page`);
  const end = html.indexOf('</section>', start);
  return [start, end];
}
function editSection(slot, fn) {
  const [a, b] = sectionRange(slot);
  html = html.slice(0, a) + fn(html.slice(a, b)) + html.slice(b);
}

// Local copy of a source image (the layout stream-render --localize-images writes), else the remote URL.
function localImg(u) {
  const hit = index[u];
  if (!hit) return { src: u };
  const sub = localSubpath(u, hit.type || '');
  for (const f of [join(dir, 'prototypes', 'assets', sub), join(dir, 'reskin', 'pages', 'assets', sub)]) {
    mkdirSync(dirname(f), { recursive: true });
    if (!existsSync(f)) copyFileSync(join(dir, '.work/img-cache', hit.file), f);
  }
  return { src: `assets/${sub}`, source: u };
}

const textOf = (n) => (n.text || '') + (n.children || []).map(textOf).join('');
const all = (n, kind, out = []) => { if (n.kind === kind) out.push(n); (n.children || []).forEach((c) => all(c, kind, out)); return out; };
const cssOrder = [];

// R1 — text-free headings holding linked images.
let r1 = 0;
for (const s of model.sections) {
  const split = mapping.pages?.[slug]?.slots?.[s.slot]?.layout?.split(/\s+/).includes('split');
  for (const n of (s.ordered || []).filter((x) => x.kind === 'heading' && !(x.text || '').trim())) {
    const imgs = all(n, 'image');
    if (!imgs.length) continue;
    if (norm(textOf(n))) throw new Error(`${s.slot}: heading ${n.level} holds text — R1 fills only text-free logo headings`);
    const parts = [];
    const walk = (x) => {
      if (x.kind === 'image') {
        const r = localImg(x.currentSrc || x.src);
        parts.push(`<img class="brand-logo" src="${esc(r.src)}"${r.source ? ` data-source-src="${esc(r.source)}"` : ''} alt="${esc(x.alt)}">`);
      } else if (x.kind === 'cta') {
        const before = parts.length; (x.children || []).forEach(walk);
        const inner = parts.splice(before).join('');
        parts.push(`<a href="${esc(x.absHref || x.href)}">${inner}</a>`);
      } else (x.children || []).forEach(walk);
    };
    walk(n);
    const filledTag = `<${n.level} class="heading heading-logo">${parts.join('')}</${n.level}>`;
    editSection(s.slot, (sec) => {
      const empty = `<${n.level} class="heading"></${n.level}>`;
      if (!sec.includes(empty)) throw new Error(`${s.slot}: no empty ${empty} to fill — stream-render output changed`);
      if (!split) return sec.replace(empty, filledTag);
      const out = sec.replace(empty, '');
      const m = out.match(/<img class="split-img"[^>]*>/);
      if (!m) throw new Error(`${s.slot}: split slot without .split-img`);
      return out.replace(m[0], `${m[0]}${filledTag}`);
    });
    r1 += 1;
  }
}

// R2 — headings rebuilt from their inline children.
const MARK = { sup: 'sup', sub: 'sub', strong: 'strong', em: 'em' };
function inline(nodes) {
  return nodes.map((c) => {
    const pre = esc(c.sep ?? '');
    let body;
    if (c.kind === 'text') {
      body = esc(c.text);
      for (const m of c.marks || []) if (MARK[m]) body = `<${MARK[m]}>${body}</${MARK[m]}>`;
    } else if (c.kind === 'cta') {
      body = `<a class="link" href="${esc(c.absHref || c.href)}">${c.children?.length ? inline(c.children) : esc(c.text)}</a>`;
    } else if (c.kind === 'image' || c.kind === 'formControl') {
      throw new Error(`R2: ${c.kind} inside a heading with text — not rebuilt`);
    } else {
      const inner = c.children?.length ? inline(c.children) : esc(c.text);
      body = c.display === 'block' ? `<span class="heading-line">${inner}</span>` : inner;
    }
    return pre + body;
  }).join('');
}
let r2 = 0;
for (const s of model.sections) {
  const heads = []; (s.ordered || []).forEach((n) => all(n, 'heading', heads));
  for (const n of heads) {
    if (!norm(n.text) || !n.children?.length) continue;
    const rich = (x) => (x.marks || []).some((m) => MARK[m]) || x.kind === 'cta' || (x.children || []).some(rich);
    if (!n.children.some(rich)) continue;
    if (heads.some((h) => h !== n && all(h, 'heading').includes(n))) continue; // a heading nested in another is rebuilt by it
    const built = inline(n.children);
    if (norm(unesc(built)) !== norm(n.text)) throw new Error(`${s.slot}: R2 rebuild of ${n.level} "${n.text.slice(0, 40)}" does not reproduce its text`);
    editSection(s.slot, (sec) => {
      const re = new RegExp(`(<${n.level} class="heading">)([^<]*)(</${n.level}>)`, 'g');
      let done = false;
      const out = sec.replace(re, (all0, a, t, b) => {
        if (done || norm(unesc(t)) !== norm(n.text)) return all0;
        done = true; return `${a}${built}${b}`;
      });
      if (!done) throw new Error(`${s.slot}: R2 found no flat <${n.level}> "${n.text.slice(0, 40)}" to rebuild`);
      return out;
    });
    r2 += 1;
  }
}

// R3 — bare "#" links take the model's absolute href.
let r3 = 0;
for (const s of model.sections) {
  for (const c of s.ctas || []) {
    if (c.href !== '#' || !c.absHref) continue;
    editSection(s.slot, (sec) => sec.replace(new RegExp(`href="#">(${reEsc(esc(c.text))})<`), (m0, t) => { r3 += 1; return `href="${esc(c.absHref)}">${t}<`; }));
  }
}

// R5 — the HCP disclaimer strip (chrome slot s01, kit M1b): stream-render's header rows are link-only and refuse
// its text, so it is rendered here from the chrome model, as the first row of the header (the EDS nav document's
// first section), its paragraph rebuilt with inline() like R2.
const chromeModel = JSON.parse(readFileSync(join(mapping.chrome.model, 'content-model.json'), 'utf8'));
const disc = chromeModel.sections.find((x) => x.slot === 's01');
let r5 = 0;
if (disc && !(mapping.chrome.header || []).includes('s01')) {
  const para = (disc.ordered || []).find((n) => n.kind === 'paragraph');
  if (!para) throw new Error('R5: chrome s01 has no paragraph');
  const built = inline(para.children || []);
  if (norm(unesc(built)) !== norm(para.text)) throw new Error('R5: disclaimer rebuild does not reproduce its text');
  const open = '<header class="site-header" data-canon="header">';
  if (!html.includes(open)) throw new Error('R5: no site header');
  html = html.replace(/<div class="disclaimer-bar"[\s\S]*?<\/div><\/div>\n?/, '');
  html = html.replace(open, `${open}\n  <div class="disclaimer-bar" data-module="M1b"><div class="container"><p>${built}</p></div></div>\n`);
  r5 = 1;
}

// R4 — kit module patterns, donor tokens only.
const CSS = `<style data-renderer="oneaz">
  /* Donor faces, self-hosted (curation-rules familyEquivalence): Inter (OFL), Roboto Slab for licensed Lexia (Apache-2.0) */
  @font-face { font-family: "Inter"; src: url("../../../fonts/inter-latin.woff2") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; }
  @font-face { font-family: "Roboto Slab"; src: url("../../../fonts/roboto-slab-latin.woff2") format("woff2"); font-weight: 100 900; font-style: normal; font-display: swap; }
  /* M1b Header Disclaimer: full-width platinum strip, one centred line, underlined link (R5) */
  .site-header .disclaimer-bar { background: var(--palette-light-band-bg); text-align: center; font-size: var(--type-small-font-size); line-height: var(--type-small-line-height); padding: 8px 0; }
  .site-header .disclaimer-bar p { margin: 0; }
  .site-header .disclaimer-bar a { color: inherit; text-decoration: underline; }
  /* M16 In-page navigation (Links), M17 Breadcrumb: one horizontal row of links */
  .site-main [data-module="M16"] .flow, .site-main [data-module="M17"] .flow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; font-size: var(--body-sm); }
  .site-main [data-module="M16"] .flow > *, .site-main [data-module="M17"] .flow > * { margin: 0; }
  .site-main [data-module="M16"] .list, .site-main [data-module="M17"] .list { display: flex; flex-wrap: wrap; gap: 8px 24px; list-style: none; margin: 0; padding: 0; }
  .site-main [data-module="M16"] .list > li, .site-main [data-module="M17"] .list > li { margin: 0; padding: 0; }
  .site-main [data-module="M16"] a { font-weight: var(--type-h2-font-weight); }
  .site-main [data-module="M17"] .list > li + li::before { content: ""; display: inline-block; width: 6px; height: 6px; margin-right: 12px; border-right: 1px solid currentColor; border-top: 1px solid currentColor; transform: rotate(45deg); vertical-align: middle; }
  .site-main [data-module="M17"] .list > li:last-child { color: var(--palette-accent); }
  /* M11c List item: leading image slot beside its text, one row per item, a divider between rows */
  .site-main [data-module="M11c"] .card { display: grid; grid-template-columns: 96px 1fr; gap: 0 24px; align-items: center; background: var(--palette-page-bg); border-radius: 0; padding: 16px 0; border-bottom: 1px solid var(--palette-border); }
  .site-main [data-module="M11c"] .card > .media { grid-row: 1 / span 9; margin: 0; }
  .site-main [data-module="M11c"] .card > .media img { width: 96px; height: auto; object-fit: contain; }
  .site-main [data-module="M11c"] .card > :not(.media) { grid-column: 2; margin: 0; }
  /* M8 Teaser / Banner: the bordered panel */
  .site-main [data-module="M8"] .panel { border: 1px solid var(--palette-body-fg); border-radius: var(--radii-button); padding: 24px; }
  .site-main [data-module="M8"] a { overflow-wrap: anywhere; }
  /* M5 Tinted CTA band: centred */
  .site-main [data-module="M5"] .flow { text-align: center; }
  /* h5 / h6 in the heading colour; a logo heading is its images only (R1) */
  .site-main h5, .site-main h6 { color: var(--palette-heading-fg); font-family: var(--type-heading-family); }
  .site-main .heading-logo { margin: 0 0 16px; line-height: 0; font-weight: var(--type-display-font-weight); display: flex; flex-wrap: wrap; gap: 16px; }
  .site-main .heading-logo img { max-width: 271px; height: auto; }
  .site-main .heading-line { display: block; }
  /* a slot mapped heading: display sets its title in the display role, weight included (an h2 hero title) */
  .site-main .heading-display .heading { font-weight: var(--type-display-font-weight); }
  .site-main .layout-split .panel:has(> .heading-logo) { grid-template-rows: auto 1fr; }
  .site-main .layout-split .panel > .heading-logo { grid-column: 1; grid-row: 1; }
  .site-main .layout-split .panel:has(> .heading-logo) > .flow { grid-column: 1; grid-row: 2; }
  .site-main .layout-split .panel:has(> .heading-logo) > .split-img { grid-column: 2; grid-row: 1 / span 2; }
  @media (max-width: 899px) {
    .site-main .layout-split .panel:has(> .heading-logo) > *, .site-main .layout-split .panel:has(> .heading-logo) > .split-img, .site-main .layout-split .panel:has(> .heading-logo) > .flow { grid-column: 1; grid-row: auto; }
    .site-main .layout-split .panel:has(> .heading-logo) > .split-img { order: -2; }
    .site-main .layout-split .panel > .heading-logo { order: -1; }
  }
  @media (max-width: 639px) {
    .site-main [data-module="M11c"] .card { grid-template-columns: 64px 1fr; }
    .site-main [data-module="M11c"] .card > .media img { width: 64px; }
  }
  /* Phase 5 (d) frame fit — kit geometry from the Figma variants (figma-checks), donor tokens only */
  /* M16 Links: .NavLink items padded 4px 16px, no gap between items; Mobile=Vertical stacks them */
  .site-main [data-module="M16"] .flow, .site-main [data-module="M16"] .list { gap: 0; }
  .site-main [data-module="M16"] a { display: inline-block; padding: 4px 16px; }
  /* M17 Breadcrumb: label, 8px, 20px caret, 8px, label (mobile 2px) — the caret sits in the gap between items */
  .site-main [data-module="M17"] .list { column-gap: 36px; }
  .site-main [data-module="M17"] .list > li { position: relative; }
  .site-main [data-module="M17"] .list > li + li::before { position: absolute; left: -21px; top: 50%; margin: -3px 0 0; }
  /* M3 Home Hero Branded: the band paints the platinum ground; 574px text column, 32px gap, 574px image */
  .site-main [data-module="M3"].tone-light { background: var(--palette-light-band-bg); }
  .site-main [data-module="M3"] .panel { background: transparent; border-radius: 0; padding: 0; column-gap: 32px; }
  /* M4 Text Container: title, 16px, body */
  .site-main [data-module="M4"] .flow > .heading { margin: 0 0 16px; }
  .site-main [data-module="M4"] .flow > .heading + * { margin-top: 0; }
  /* M6 Light band: the platinum Text Container band, content 1180 wide, its media below */
  .site-main [data-module="M6"].tone-light { background: var(--palette-light-band-bg); }
  .site-main [data-module="M6"] .panel { background: transparent; border-radius: 0; padding: 0; }
  /* M5 mulberry Text Container: a full-width band, 40px top and bottom, content 1180 wide */
  .site-main [data-module="M5"].tone-dark { background: var(--palette-dark-band-bg); color: var(--palette-dark-band-fg); }
  .site-main [data-module="M5"] .panel { background: transparent; border-radius: 0; padding: 0; }
  /* M11c List item row: 8px 16px padding, 16px between the leading slot and the text */
  .site-main [data-module="M11c"] .card { padding: 8px 16px; column-gap: 16px; }
  /* M10 Accordion: header container 40px top / 20px bottom, content 20px top and bottom */
  .site-main [data-module="M10"] .accordion-item > summary { padding: 40px 0 20px; }
  .site-main [data-module="M10"] .accordion-panel { padding: 20px 0; }
  /* M8 Teaser / Banner: 40px panel padding */
  .site-main [data-module="M8"] .panel { padding: 40px; }
  /* M11 Cards Container: 3-up tracks (16px gap) whatever the card count; image flush top, content padded 24px */
  .site-main [data-module="M11"] .cards { gap: 16px; }
  .site-main [data-module="M11"] .card { display: flex; flex-direction: column; padding: 0; overflow: hidden; }
  .site-main [data-module="M11"] .card > .media { order: -1; margin: 0; }
  .site-main [data-module="M11"] .card > :not(.media) { margin: 0 var(--card-padding) 16px; }
  .site-main [data-module="M11"] .card > :not(.media):first-child { margin-top: var(--card-padding); }
  .site-main [data-module="M11"] .card > :last-child { margin-bottom: var(--card-padding); }
  .site-main [data-module="M11"] .card .aux .link { display: inline-flex; align-items: center; min-height: var(--button-height); padding: var(--buttons-primary-padding); background: var(--buttons-primary-background); color: var(--buttons-primary-color); border-radius: var(--buttons-primary-border-radius); text-decoration: none; }
  /* M7 Teaser / Text + Image: image and content 574px each, 32px apart */
  .site-main [data-module="M7"] .panel { column-gap: 32px; }
  .site-main [data-module="M7"] .panel > img { width: 100%; }
  @media (min-width: 901px) {
    .site-main [data-module="M11"] .cards { grid-template-columns: repeat(var(--cards-columns, 3), calc((100% - 32px) / 3)); }
  }
  @media (max-width: 899px) {
    .site-main [data-module="M16"] .flow, .site-main [data-module="M16"] .list { flex-direction: column; align-items: flex-start; }
    .site-main [data-module="M17"] .list { column-gap: 24px; }
    .site-main [data-module="M17"] .list > li + li::before { left: -15px; }
    .site-main [data-module="M3"] .split-img { width: calc(100% + 2 * var(--gutter-mobile)); max-width: none; margin-inline: calc(-1 * var(--gutter-mobile)); }
    .site-main [data-module="M5"] .btn { width: 100%; }
  }
</style>`;
html = html.replace(/<style data-renderer="oneaz">[\s\S]*?<\/style>\s*/, '');
html = html.includes('<style data-figma-type') ? html.replace('<style data-figma-type', `${CSS}\n<style data-figma-type`) : html.replace('</head>', `${CSS}\n</head>`);
writeFileSync(page, html);
console.log(`oneaz: ${slug} — R0 chrome ${mapping.chrome?.model}, R1 ${r1} logo heading(s), R2 ${r2} heading(s) rebuilt, R3 ${r3} "#" link(s), R4 module CSS, R5 disclaimer ${r5}; sha ${createHash('sha256').update(html).digest('hex').slice(0, 12)}`);
