import { DEFAULT_NORMALIZE, DEFAULT_LEDGER } from '../../scripts/reskin/source-normalize.mjs';

export const LEDGER = [
  ...DEFAULT_LEDGER,
  { id: 'N2', what: 'remove the CookieReports consent panel (#CookieReportsPanel)', why: 'CMP chrome; N-D1 matches it only by pattern, the exact id keeps it deterministic' },
  { id: 'N3', what: 'remove the popup survey modal (#popup-survey and its .modal wrapper)', why: 'timed marketing survey overlay ("Enhance your knowledge, stay informed"), not page content' },
];

export const NORMALIZE = `${DEFAULT_NORMALIZE};(() => {
  // N2 — CookieReports CMP
  document.querySelector('#CookieReportsPanel')?.remove();
  // N3 — popup survey
  document.querySelectorAll('[id="#popup-survey"], #popup-survey').forEach((e) => (e.closest('.modal') || e).remove());
})()`;
