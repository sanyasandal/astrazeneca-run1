/**
 * links — kit M16 In-page navigation (Links): a row of bold underlined jump links.
 * Schema: stardust/eds-schema/<page>.json, sections s01 (P.aux) and s03 (LI) of every page.
 *
 * Authoring (D5 simple inferred list): one cell holding the links — either one paragraph
 * per link or one list of links. Links stay plain <a> (no emphasis: they are not buttons).
 * The link to the current page is marked aria-current="page" (kit: the active item
 * reads at medium weight).
 *
 * Decode tier: reconstructive (authors add and remove links). Every authored <p>/<ul>
 * is MOVED into the .links-list wrapper (EW1); nothing is rebuilt.
 */

const norm = (path) => path.replace(/\.html$/, '').replace(/\/$/, '') || '/';

export default function decorate(block) {
  const list = document.createElement('div');
  list.className = 'links-list';
  // capture the authored nodes before moving any (EW1)
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  nodes.forEach((n) => list.append(n));
  // any bare text left in a cell (harness-only shape) is moved, never copied
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    if (cell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      list.append(p);
    }
  });
  const here = norm(window.location.pathname);
  list.querySelectorAll('a[href]').forEach((a) => {
    if (a.getAttribute('href').startsWith('#')) return; // an in-page jump link
    try {
      const url = new URL(a.href, window.location.href);
      if (url.origin === window.location.origin && norm(url.pathname) === here) a.setAttribute('aria-current', 'page');
    } catch { /* not a URL: leave it */ }
  });
  block.replaceChildren(list);
}
