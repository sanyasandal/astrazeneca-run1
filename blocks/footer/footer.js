import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * footer — kit M2 Footer (OneAZ). The footer document (default /footer, per page via the
 * `footer` metadata row) is template-slotted by its fixed section contract, in order:
 *   1. brand — the logo and the portal description paragraph        → .footer-brand
 *   2. links — one list of legal / site links                        → .footer-links
 *   3. legal — the copyright and job-code line                       → .footer-legal
 * Desktop: brand over legal in the left third, the links in two columns on the right.
 */
const ROLES = ['brand', 'links', 'legal'];

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  block.textContent = '';
  if (!fragment) return;
  const footer = document.createElement('div');
  footer.className = 'footer-grid';
  [...fragment.children].forEach((section, i) => {
    if (ROLES[i]) section.classList.add(`footer-${ROLES[i]}`);
    footer.append(section);
  });
  block.append(footer);
}
