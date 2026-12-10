/**
 * links — kit M16 In-page navigation (Links): a row of bold underlined jump links.
 * Schema: stardust/eds-schema/<page>.json, sections s01 (P.aux) and s03 (LI) of every page.
 *
 * Authoring (D5 simple inferred list): one cell holding the links — either one paragraph
 * per link or one list of links. Links stay plain <a> (no emphasis: they are not buttons).
 * The link to the current page is marked aria-current="page" (kit: the active item
 * reads at medium weight).
 *
 * Option — dropdowns: a list item holding a nested list (the source's product sub-nav
 * children) gets a chevron toggle; the nested list stays closed at rest (the visible text is
 * the top items only), opens on click / Enter / Space and closes on Escape, focus-out or an
 * outside click. The toggle is labelled by its item's link (no words are added).
 *
 * Decode tier: reconstructive (authors add and remove links). Every authored <p>/<ul>
 * is MOVED into the .links-list wrapper (EW1); nothing is rebuilt.
 */

let dropSeq = 0;

function closeAll(root, except = null) {
  root.querySelectorAll('.links-drop.is-open').forEach((li) => {
    if (li === except) return;
    li.classList.remove('is-open');
    li.querySelector(':scope > .links-toggle')?.setAttribute('aria-expanded', 'false');
  });
}

function decorateDropdowns(list) {
  list.querySelectorAll('li').forEach((li) => {
    const sub = li.querySelector(':scope > ul');
    if (!sub) return;
    dropSeq += 1;
    li.classList.add('links-drop');
    sub.id = `links-drop-${dropSeq}`;
    const link = li.querySelector(':scope > a, :scope > p > a');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'links-toggle';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', sub.id);
    if (link) {
      link.id = link.id || `${sub.id}-label`;
      button.setAttribute('aria-labelledby', link.id);
    }
    sub.before(button);
    button.addEventListener('click', () => {
      const open = !li.classList.contains('is-open');
      closeAll(list, li);
      li.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
    });
  });
  if (!list.querySelector('.links-drop')) return;
  list.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = list.querySelector('.links-drop.is-open');
    if (!open) return;
    closeAll(list);
    open.querySelector(':scope > .links-toggle')?.focus();
  });
  list.addEventListener('focusout', (e) => { if (!list.contains(e.relatedTarget)) closeAll(list); });
  document.addEventListener('click', (e) => { if (!list.contains(e.target)) closeAll(list); });
}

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
  decorateDropdowns(list);
  block.replaceChildren(list);
}
