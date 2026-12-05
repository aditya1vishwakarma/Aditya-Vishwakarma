import type React from 'react';
import { HEAD_BOTTOM, HEAD_ROW, HEAD_TOP } from '../Home/SectionPane';

/**
 * The first thing in a piece, before any of its words: what was built, up front. A working prototype
 * (`PrototypeFrame`), or pictures of it (`MediaGallery`'s `lead`). Either way it's given the same box.
 *
 * It runs the column's whole width to its margins, split in two, and to the glass's edges, stacked. Its height,
 * `--lead-h`, is the glass's less the first lines of the piece (`PEEK`), so it's plain there's more below; stacked,
 * less the pane's head too, which floats over it once it's scrolled to.
 */

/** How much of the piece shows under it, at the foot of the glass. */
const PEEK = { split: '104px', stacked: '88px' };

/** The least it's ever given: on a phone held sideways, the glass is shorter than a phone drawn at any useful size. */
const LEAST = '360px';

/** Its height, split in two and stacked: `LEAD_CLASS` picks the one that applies as `--lead-h`. */
export const LEAD_STYLE = {
  '--lead-split': `max(${LEAST}, calc(var(--pane-h) - var(--col-y) - ${PEEK.split}))`,
  '--lead-stacked': `max(${LEAST}, calc(var(--pane-h) - ${HEAD_TOP} - ${HEAD_ROW} - ${HEAD_BOTTOM} - ${PEEK.stacked}))`,
} as React.CSSProperties;

/**
 * A prototype that only plays itself (on a phone) shows less of the piece under it, stacked: its own words, under the
 * phone, are what's read there, and the phone is given the room. The rest of the piece is still a scroll away.
 */
const PEEK_WATCHING = '40px';

/** Its height for a prototype that only plays itself: `LEAD_STYLE`, with less of the piece showing under it. */
export const LEAD_STYLE_WATCHING = {
  ...LEAD_STYLE,
  '--lead-stacked': `max(${LEAST}, calc(var(--pane-h) - ${HEAD_TOP} - ${HEAD_ROW} - ${HEAD_BOTTOM} - ${PEEK_WATCHING}))`,
} as React.CSSProperties;

/** Its width, out to the margins (or the glass's edges), and the space under it before the words. */
export const LEAD_CLASS =
  'mb-6 [--lead-h:var(--lead-stacked)] split:[--lead-h:var(--lead-split)] mx-[calc((var(--text)_-_100cqi)/2_-_var(--pad-x))] split:mx-[calc((var(--text)_-_100cqi)/2_+_var(--gutter))]';
