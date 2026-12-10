/*
 * stardust-module: M21 dialog.hcp-gate
 *
 * The site-wide HCP self-certification gate (source: .cmp-experiencefragment--self-certification,
 * reskin mapping delta D3), styled as kit M21 Modal. A feature no author places (vocabulary
 * kind 7): loaded from loadDelayed(), after LCP, never in <main>.
 *
 * Content is the authored fragment /fragments/hcp-gate (title heading, body paragraphs, two
 * action links): the <strong> link is the confirmation ("I am a Healthcare Professional"),
 * the <em> link leaves for its own destination ("I am not a Healthcare Professional").
 * Confirming stores the choice in localStorage and closes the dialog; until then the dialog
 * cannot be dismissed with Escape. The dialog is appended to <body>, outside <main>: the
 * page content stays in the DOM, untouched and server-rendered.
 */
import { loadCSS } from './aem.js';

const STORAGE_KEY = 'hcp-gate';
const FRAGMENT = '/fragments/hcp-gate';

function confirmed() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return !!saved && saved.choice === 'hcp';
  } catch (e) {
    return false;
  }
}

function remember() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice: 'hcp', at: new Date().toISOString() }));
  } catch (e) {
    // storage unavailable: the gate shows again next visit
  }
}

async function openGate() {
  if (confirmed() || document.querySelector('dialog.hcp-gate')) return;
  const base = window.hlx?.codeBasePath || '';
  const [{ loadFragment }] = await Promise.all([
    import(`${base}/blocks/fragment/fragment.js`),
    loadCSS(`${base}/styles/hcp-gate.css`),
  ]);
  const fragment = await loadFragment(FRAGMENT);
  if (!fragment || confirmed()) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'hcp-gate';
  const box = document.createElement('div');
  box.className = 'hcp-gate-box';
  // move the authored content (never copy it)
  fragment.querySelectorAll('.default-content-wrapper').forEach((w) => box.append(...w.childNodes));

  const title = box.querySelector('h1, h2, h3, h4, h5, h6');
  if (title) {
    title.id = title.id || 'hcp-gate-title';
    dialog.setAttribute('aria-labelledby', title.id);
  }
  const actions = document.createElement('div');
  actions.className = 'hcp-gate-actions';
  [...box.querySelectorAll('p.button-wrapper')].forEach((p) => actions.append(p));
  box.append(actions);

  const confirm = actions.querySelector('a.button.primary, a.button.accent');
  if (confirm) {
    confirm.addEventListener('click', (e) => {
      e.preventDefault();
      remember();
      dialog.close();
      dialog.remove();
    });
  }
  dialog.addEventListener('cancel', (e) => e.preventDefault()); // a choice is required
  dialog.append(box);
  dialog.tabIndex = -1;
  document.body.append(dialog);
  dialog.showModal();
  dialog.focus(); // land on the dialog, not on the first link of its copy
}

function whenIdle(fn) {
  const run = () => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 2000 })
    : setTimeout(fn, 0));
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run, { once: true });
}

if (!confirmed()) whenIdle(() => { openGate(); });
