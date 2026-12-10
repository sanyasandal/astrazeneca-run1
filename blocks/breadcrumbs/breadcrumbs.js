/**
 * breadcrumbs — kit M17 Breadcrumb: Home > label > current (accent), caret separators.
 * Schema: stardust/eds-schema/<page>.json, section s02 (LI) of every page.
 *
 * Authoring: one cell holding ONE list (EW5: a trail is one editable unit) — each ancestor
 * an <li> with its link, the current page the last <li> as plain text.
 *
 * @variants block: small (default) — small: the trail's line box at the small type
 *
 * Decode tier: template-slotted — the authored <ul> is MOVED into a labelled <nav>; the
 * last item is marked aria-current="page". The landmark's accessible name is the
 * aria-label attribute (no visible words are added).
 */
export default function decorate(block) {
  const nav = document.createElement('nav');
  nav.className = 'breadcrumbs-trail';
  nav.setAttribute('aria-label', 'Breadcrumb');
  const lists = [...block.querySelectorAll('ul, ol')];
  if (lists.length) lists.forEach((l) => nav.append(l));
  else {
    // harness-only shape: move whatever the cells hold
    [...block.querySelectorAll(':scope > div > div > *')].forEach((n) => nav.append(n));
  }
  const items = nav.querySelectorAll('li');
  if (items.length) items[items.length - 1].setAttribute('aria-current', 'page');
  block.replaceChildren(nav);
}
