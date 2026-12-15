import React from 'react';
import { motion as motionComponent } from 'framer-motion';
import type { Rect } from './SectionPane';

const motion = motionComponent as any;

/**
 * The section's word, flying between the home page's stack and a room's column (matched geometry, as Apple's own
 * transitions carry a thing from where it was to where it's going).
 *
 * - **In:** the word pressed in the stack, small capitals at the top right, travels to the column and grows into the
 *   room's large lit name, cross-fading from the stack's capitals to the column's title case on the way.
 * - **Out:** going home from a room, the lit name flies back to its place in the stack and becomes the capitals again.
 *
 * One flyer, laid out at the room's name's own place and size, carrying both: the name, and the capitals at the
 * inverse of its scale. It's moved and scaled whole (a transform from its top left), on the pane's spring, so it lands
 * as the glass does. Meanwhile the word it stands in for, at either end, is hidden; it's shown again as the flyer
 * lands, and the flyer goes.
 */

/** One end of a flight: the word's box on the screen, and its size. */
export interface FlightEnd {
  rect: Rect;
  fontSize: number;
}

export interface Flight {
  /** The section. */
  id: string;
  label: string;
  way: 'in' | 'out';
  /** The word in the home page's stack. */
  stack: FlightEnd;
  /** The name in the room's column. */
  room: FlightEnd;
}

/** The word's box and size, read off the page. */
export const flightEnd = (el: Element): FlightEnd => {
  const r = el.getBoundingClientRect();
  return { rect: { x: r.left, y: r.top, w: r.width, h: r.height }, fontSize: parseFloat(getComputedStyle(el).fontSize) };
};

const SPRING = { type: 'spring', stiffness: 170, damping: 28, mass: 1 };
/** The cross-fade, over the flight: how long it takes, and its curve. */
const FADE = { duration: 0.6, ease: 'easeInOut' };

/**
 * Its fades, by name, so the page drawing again mid-flight never starts them over: coming, the capitals give way to
 * the name between a quarter and nine-tenths of the way; going, the name gives way to the capitals.
 */
const TITLE = {
  in: { from: { opacity: 0 }, to: { opacity: [0, 0, 1, 1], transition: { ...FADE, times: [0, 0.25, 0.9, 1] } } },
  out: { from: { opacity: 1 }, to: { opacity: [1, 1, 0, 0], transition: { ...FADE, times: [0, 0.1, 0.6, 1] } } },
};
// Each fade holds its last value to the end: a keyframe list that stops short of the end runs back to where it began.
const CAPS = {
  in: { from: { opacity: 1 }, to: { opacity: [1, 1, 0, 0], transition: { ...FADE, times: [0, 0.25, 0.9, 1] } } },
  out: { from: { opacity: 0 }, to: { opacity: [0, 0, 1, 1], transition: { ...FADE, times: [0, 0.45, 0.95, 1] } } },
};

const NameFlight: React.FC<{ flight: Flight; onDone: () => void }> = React.memo(({ flight, onDone }) => {
  const { stack, room, label, way } = flight;
  const to = room.rect;
  // The flyer is the room's name; at the stack's end it's scaled to the stack word's size, its left edge on the
  // word's, and its middle on the word's middle.
  const s = stack.fontSize / room.fontSize;
  const tx = stack.rect.x - to.x;
  const ty = stack.rect.y + stack.rect.h / 2 - to.y - (to.h * s) / 2;
  // The capitals, inside it, at the inverse of its scale, so at the stack's end they're exactly the stack's word.
  const capsTop = (stack.rect.y - to.y - ty) / s;
  const small = `translate(${tx}px, ${ty}px) scale(${s})`;
  const large = 'translate(0px, 0px) scale(1)';
  const coming = way === 'in';

  return (
    <motion.div
      aria-hidden="true"
      className="name-flight"
      style={{ left: to.x, top: to.y, width: to.w, height: to.h }}
      initial={{ transform: coming ? small : large }}
      animate={{ transform: coming ? large : small }}
      transition={SPRING}
      onAnimationComplete={onDone}
    >
      <motion.span className="name-flight-title" style={{ fontSize: room.fontSize }} variants={TITLE[way]} initial="from" animate="to">
        {label}
      </motion.span>
      <motion.span
        className="name-flight-caps"
        style={{ top: capsTop, fontSize: stack.fontSize, transform: `scale(${1 / s})` }}
        variants={CAPS[way]}
        initial="from"
        animate="to"
      >
        {label}
      </motion.span>
    </motion.div>
  );
});

export default NameFlight;
