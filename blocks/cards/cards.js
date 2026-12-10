/**
 * cards — kit M11 Cards Container (default: 3-up grid of image-topped cards) with variants
 *   list   — kit M11c List item: leading image slot beside its text, one row per item
 *   center — the card copy centred (the source's centred card bands)
 * Schema: stardust/eds-schema/<page>.json — fluenz s06 / s08 / s09 (M11), imfinzi s06 (M11c).
 *
 * Authoring (Block Collection cards, container shape): one row per card — an image cell
 * (a lone <picture>; optional) and a body cell (heading, paragraphs, a CTA link alone in its
 * paragraph). The section head and any footnotes stay default content before / after the
 * block (D1). An image-less, heading-less card's first paragraph is its title.
 *
 * @variants block: list | center (default grid)
 *
 * Decode tier: reconstructive. Authored nodes are MOVED (EW1): the image into .card-media,
 * the rest into .card-body; a lone-link paragraph is wrapped in .card-cta and an image-less
 * card's title paragraph in .card-title (wrappers carry the classes, EW2).
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

function wrap(node, className) {
  const w = document.createElement('div');
  w.className = className;
  node.replaceWith(w);
  w.append(node);
  return w;
}

// a cell's authored nodes; wrapTextNodes (#104) folds a picture-led cell into one <p>
function nodesOf(cell) {
  const kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
    && kids[0].children.length > 1) return [...kids[0].children];
  if (!kids.length && cell.textContent.trim()) {
    const p = document.createElement('p'); // harness-only shape: move the text node, never copy it
    p.append(...cell.childNodes);
    return [p];
  }
  return kids;
}

const isLonePicture = (n) => n.matches('picture, img')
  || (n.tagName === 'P' && !!n.querySelector('picture, img') && !n.textContent.trim() && !n.querySelector('a'));
const isCta = (n) => n.tagName === 'P' && n.querySelectorAll('a').length === 1
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

// A heading whose authored lines are separated by <br>: every line before a break is MOVED into
// an inline span.card-line (the source's per-line heading spans; presentation only, EW2 — the
// heading element and its children are the authored ones, nothing is copied).
function markLines(heading) {
  if (!heading.querySelector(':scope > br')) return;
  let line = [];
  [...heading.childNodes].forEach((n) => {
    if (n.nodeName === 'BR') {
      if (line.length) {
        const span = document.createElement('span');
        span.className = 'card-line';
        n.before(span);
        span.append(...line);
      }
      line = [];
    } else line.push(n);
  });
}

export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'cards-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'card';
    const media = document.createElement('div');
    media.className = 'card-media';
    const body = document.createElement('div');
    body.className = 'card-body';
    [...row.children].forEach((cell) => {
      nodesOf(cell).forEach((n) => {
        if (isLonePicture(n) && !media.children.length) media.append(n);
        else body.append(n);
      });
    });
    [...body.children].filter(isCta).forEach((p) => wrap(p, 'card-cta'));
    body.querySelectorAll(HEADING).forEach(markLines);
    if (!media.children.length && !body.querySelector(HEADING)) {
      const first = body.querySelector(':scope > p');
      if (first) wrap(first, 'card-title');
    }
    if (media.children.length) li.append(media);
    else li.classList.add('card-no-media');
    li.append(body);
    list.append(li);
  });
  block.replaceChildren(list);
}
