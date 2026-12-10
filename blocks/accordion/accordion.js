/**
 * accordion — kit M10 Accordion (Block Collection accordion): the Abbreviations and
 * References disclosure. Title row with trailing chevron, panel of body text and lists.
 * Schema: stardust/eds-schema/<page>.json — imfinzi s11 / s08, fluenz s10.
 *
 * Authoring (Block Collection, D5): one row per item — a title cell (the heading, any
 * level) and a body cell (paragraphs, lists). Footnotes and the job code around it stay
 * default content in the same section.
 *
 * Decode tier: reconstructive. EW7: the authored title is MOVED into div.accordion-title
 * (a <button>/<summary> cannot host the inline editor); the whole head row toggles, and a
 * chevron-only <button> labelled by the title carries aria-expanded. The body is MOVED into
 * the panel (hidden while collapsed, still in the DOM). No words are added (#100).
 */

let seq = 0;

function toggle(item, open) {
  const button = item.querySelector('.accordion-toggle');
  const panel = item.querySelector('.accordion-panel');
  item.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}

export default function decorate(block) {
  const items = [...block.children].map((row) => {
    const [titleCell, ...bodyCells] = [...row.children];
    seq += 1;
    const id = `accordion-${seq}`;
    const item = document.createElement('div');
    item.className = 'accordion-item';

    const head = document.createElement('div');
    head.className = 'accordion-head';
    const title = document.createElement('div');
    title.className = 'accordion-title';
    title.id = `${id}-title`;
    if (titleCell) title.append(...titleCell.childNodes);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'accordion-toggle';
    button.setAttribute('aria-controls', `${id}-panel`);
    button.setAttribute('aria-labelledby', title.id);
    head.append(title, button);

    const panel = document.createElement('div');
    panel.className = 'accordion-panel';
    panel.id = `${id}-panel`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', title.id);
    bodyCells.forEach((cell) => panel.append(...cell.childNodes));

    item.append(head, panel);
    head.addEventListener('click', (e) => {
      if (e.target.closest('a')) return; // a link in the title still navigates
      toggle(item, !item.classList.contains('is-open'));
    });
    toggle(item, false);
    return item;
  });
  block.replaceChildren(...items);
}
