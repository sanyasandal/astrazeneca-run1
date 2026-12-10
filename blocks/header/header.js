import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * header — kit M1 Header with the M1b Header Disclaimer strip (OneAZ).
 *
 * The nav document (default /nav, per page via the `nav` metadata row) is template-slotted
 * by its fixed section contract, in order:
 *   1. disclaimer — the HCP-only notice (one paragraph, its link)          → .nav-disclaimer
 *   2. brand      — the logo, linked                                        → .nav-brand
 *   3. sections   — one list of nav items; an item with a nested list is a
 *                   dropdown, a text-only item is a menu label             → .nav-sections
 *   4. tools      — optional: buttons (<strong><a> = primary, e.g. Login)   → .nav-tools
 * Layout: logo left, nav centred, actions right on desktop; logo, actions and a menu
 * toggle on mobile, the nav opening as a column under the row.
 */

// media query match that indicates mobile/tablet width
const isDesktop = window.matchMedia('(width >= 900px)');

function toggleAllNavSections(sections, expanded = false) {
  if (!sections) return;
  sections.querySelectorAll('.nav-drop > .nav-menu').forEach((button) => {
    button.setAttribute('aria-expanded', expanded);
    button.closest('.nav-drop').classList.toggle('is-open', expanded === true || expanded === 'true');
  });
  sections.querySelector('.nav-list')?.classList.remove('is-drilled');
}

function toggleMenu(nav, navSections, forceExpanded = null) {
  const expanded = forceExpanded !== null ? !forceExpanded : nav.getAttribute('aria-expanded') === 'true';
  const button = nav.querySelector('.nav-hamburger button');
  if (isDesktop.matches) nav.removeAttribute('aria-expanded');
  else nav.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  toggleAllNavSections(navSections, false);
  if (button) {
    button.setAttribute('aria-expanded', expanded || isDesktop.matches ? 'false' : 'true');
    button.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  }
}

function closeOnEscape(e) {
  if (e.code !== 'Escape') return;
  const nav = document.getElementById('nav');
  if (!nav) return;
  const navSections = nav.querySelector('.nav-sections');
  const open = navSections && navSections.querySelector('[aria-expanded="true"]');
  if (open && isDesktop.matches) {
    toggleAllNavSections(navSections);
    open.focus();
  } else if (!isDesktop.matches && nav.getAttribute('aria-expanded') === 'true') {
    toggleMenu(nav, navSections, false);
    nav.querySelector('.nav-hamburger button').focus();
  }
}

function closeOnFocusLost(e) {
  const nav = e.currentTarget;
  if (nav.contains(e.relatedTarget)) return;
  const navSections = nav.querySelector('.nav-sections');
  if (isDesktop.matches) toggleAllNavSections(navSections, false);
  else if (nav.getAttribute('aria-expanded') === 'true') toggleMenu(nav, navSections, false);
}

// the delivered nav wraps an item's label or trigger link in a <p> (#98): unwrap it
function unwrapItemParagraphs(list) {
  list.querySelectorAll('li > p').forEach((p) => p.replaceWith(...p.childNodes));
}

// MOVE an item's own nodes (everything but its nested list) into a new element
function takeLabel(li, subList, el) {
  [...li.childNodes].forEach((node) => { if (node !== subList) el.append(node); });
  li.prepend(el);
  return el;
}

/*
 * stardust-module: M1c header nav .nav-drop
 * Megamenu (kit M1c): a top item with a nested list opens a panel — desktop: columns, each
 * a group title (Lexia 16px) over its child links (or sub-group labels over theirs), on the
 * platinum surface with the dropdown shadow; mobile: a drill-down (the opened item replaces
 * the list, a back control returns). Closed at rest; click / Enter / Space toggle, Escape,
 * focus-out and an outside click close. Labels and links are the nav document's, moved.
 */
let panelSeq = 0;
function decoratePanel(panel) {
  panelSeq += 1;
  panel.classList.add('nav-panel');
  panel.id = `nav-panel-${panelSeq}`;
  panel.querySelectorAll('li').forEach((li) => {
    const sub = li.querySelector(':scope > ul');
    if (!sub) return;
    const label = document.createElement('span');
    label.className = li.parentElement === panel ? 'nav-group-title' : 'nav-subgroup-title';
    takeLabel(li, sub, label);
  });
}

function decorateSections(navSections) {
  const list = navSections.querySelector('ul');
  if (!list) return;
  list.classList.add('nav-list');
  unwrapItemParagraphs(list);
  [...list.children].forEach((li) => {
    const subList = li.querySelector(':scope > ul');
    const link = li.querySelector(':scope > a');
    if (link && !subList) return; // a plain link item (Contact us)
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-menu';
    takeLabel(li, subList, button);
    if (!subList) return; // a menu label with no panel
    li.classList.add('nav-drop');
    decoratePanel(subList);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', subList.id);
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'nav-back';
    back.setAttribute('aria-label', 'Back');
    button.after(back); // after the item's own button: the item is labelled by it, not by Back
    back.addEventListener('click', () => {
      toggleAllNavSections(navSections, false);
      button.focus();
    });
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      toggleAllNavSections(navSections, false);
      if (expanded) return;
      button.setAttribute('aria-expanded', 'true');
      li.classList.add('is-open');
      if (!isDesktop.matches) list.classList.add('is-drilled');
    });
  });
  document.addEventListener('click', (e) => {
    if (!isDesktop.matches || navSections.contains(e.target)) return;
    toggleAllNavSections(navSections, false);
  });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  block.textContent = '';
  if (!fragment) return;

  const [disclaimer, brand, sections, tools] = [...fragment.children];

  const wrapper = document.createElement('div');
  wrapper.className = 'nav-wrapper';

  if (disclaimer) {
    disclaimer.classList.add('nav-disclaimer');
    wrapper.append(disclaimer);
  }

  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Main');
  const row = document.createElement('div');
  row.className = 'nav-row';

  if (brand) {
    brand.classList.add('nav-brand');
    const brandLink = brand.querySelector('a.button');
    if (brandLink) { // a linked logo is never a button
      brandLink.className = '';
      brandLink.closest('.button-wrapper')?.classList.remove('button-wrapper');
    }
    row.append(brand);
  }

  let navSections = null;
  if (sections) {
    navSections = sections;
    navSections.classList.add('nav-sections');
    navSections.id = 'nav-sections';
    decorateSections(navSections);
    row.append(navSections);
  }

  const navTools = tools || document.createElement('div');
  navTools.classList.add('nav-tools');

  const hamburger = document.createElement('div');
  hamburger.className = 'nav-hamburger';
  const hamburgerButton = document.createElement('button');
  hamburgerButton.type = 'button';
  hamburgerButton.setAttribute('aria-controls', 'nav-sections');
  hamburgerButton.setAttribute('aria-label', 'Open navigation');
  hamburgerButton.setAttribute('aria-expanded', 'false');
  const icon = document.createElement('span');
  icon.className = 'nav-hamburger-icon';
  icon.setAttribute('aria-hidden', 'true');
  hamburgerButton.append(icon);
  hamburger.append(hamburgerButton);
  hamburgerButton.addEventListener('click', () => toggleMenu(nav, navSections));
  navTools.append(hamburger);
  row.append(navTools);

  nav.append(row);
  nav.setAttribute('aria-expanded', 'false');
  toggleMenu(nav, navSections, isDesktop.matches);
  isDesktop.addEventListener('change', () => toggleMenu(nav, navSections, isDesktop.matches));
  window.addEventListener('keydown', closeOnEscape);
  nav.addEventListener('focusout', closeOnFocusLost);

  wrapper.append(nav);
  block.append(wrapper);
}
