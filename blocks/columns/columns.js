/**
 * columns — Block Collection columns; variant `media` is kit M7 Teaser / Text + Image:
 * the image (half width) beside heading, body and buttons; image left or right as authored;
 * mobile stacks the image above the copy.
 * Schema: stardust/eds-schema/fluenz-html.json, section s07.
 *
 * Authoring: one row, one cell per column (≤ 4, D10). For `media`: a lone <picture> cell
 * and a copy cell (heading, paragraphs, CTAs as <strong><a> / <em><a>, one per paragraph).
 *
 * @variants block: media (default plain columns)
 *
 * Decode tier: reconstructive and in place — cells keep their authored children; the
 * block only classes its own row/cell wrappers (EW2).
 */
export default function decorate(block) {
  const first = block.firstElementChild;
  const cols = first ? [...first.children] : [];
  block.classList.add(`columns-${cols.length}-cols`);
  [...block.children].forEach((row) => {
    row.classList.add('columns-row');
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture, img');
      // a delivered <picture> wraps its own <img>: count pictures, else bare images
      const pics = col.querySelectorAll('picture').length || col.querySelectorAll('img').length;
      const onlyPic = pic && !col.textContent.trim() && pics === 1;
      col.classList.add(onlyPic ? 'columns-img-col' : 'columns-body-col');
    });
  });
}
