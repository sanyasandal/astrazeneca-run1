/**
 * hero — kit M3 Home Hero Branded (variant `branded`): product logo and copy beside the
 * hero image on the platinum band; on mobile the image leads, full bleed.
 * Schema: stardust/eds-schema/<page>.json, section s04 of every page.
 *
 * Authoring (simple shape, one property per row, any order):
 *   - the hero image: a lone <picture>
 *   - the copy: the product logo heading(s) (a heading holding only linked or bare images),
 *     then the headline (<h1>, or the source's own level), optional sub-heading, paragraphs
 *     and CTAs (<strong><a> primary, <em><a> secondary).
 *
 * Decode tier: template-slotted. Authored nodes are MOVED by role into .hero-logo,
 * .hero-copy and .hero-media (EW1); the first image is the LCP: loading=eager,
 * fetchpriority=high, its slot reserved by the pipeline's width/height attributes.
 */

const isLogoHeading = (el) => /^H[1-6]$/.test(el.tagName)
  && !el.textContent.trim() && !!el.querySelector('img');

function collect(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    // wrapTextNodes (#104) folds a picture-led cell into one <p>: expand it back
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
      && kids[0].children.length > 1) kids = [...kids[0].children];
    out.push(...kids);
  });
  return out;
}

export default function decorate(block) {
  const nodes = collect(block);
  const panel = document.createElement('div');
  panel.className = 'hero-panel';
  const logo = document.createElement('div');
  logo.className = 'hero-logo';
  const copy = document.createElement('div');
  copy.className = 'hero-copy';
  const media = document.createElement('div');
  media.className = 'hero-media';

  nodes.forEach((n) => {
    const lonePic = (n.matches('picture, img') || (n.tagName === 'P' && n.querySelector('picture, img')
      && !n.textContent.trim() && !n.querySelector('a')));
    if (isLogoHeading(n)) logo.append(n);
    else if (lonePic && !media.children.length) media.append(n.matches('picture, img') ? n : (n.querySelector('picture') || n));
    else copy.append(n);
  });

  const lcp = media.querySelector('img');
  if (lcp) {
    lcp.loading = 'eager';
    lcp.fetchPriority = 'high';
  }
  // DOM order = the reskin page's (copy, hero image, then the logos — the source's image order);
  // the grid places them: logo over copy on the left, the image on the right / first on mobile
  panel.append(copy);
  if (media.children.length) panel.append(media);
  if (logo.children.length) panel.append(logo);
  block.replaceChildren(panel);
}
