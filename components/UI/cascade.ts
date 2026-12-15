import type React from 'react';
import { useEffect, useState } from 'react';

/**
 * A cascade: a set of things coming in one after another the first time they're in view, each rising a little as it
 * fades up, a beat after the one before. A piece's galleries came in this way first (`Gallery.tsx`); About's blocks,
 * the mosaic's rows, Work's tiles and rows, and the posts come in the same way.
 *
 * `transform` and `opacity` only, and once: after that they're simply there, with no transform left on them.
 */

/** The curve they come in on: a long ease out, as a piece's galleries have. */
export const CASCADE_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

export interface CascadeStep {
  /** Between one and the next, in ms. */
  stagger: number;
  /** How far each rises from, in px. */
  rise: number;
}

/**
 * Whether `ref`'s element has come into view yet: once it has, it stays so. Already true with reduced motion, so
 * nothing waits on it.
 */
export const useRevealed = (ref: React.RefObject<Element | null>, still: boolean, threshold = 0.15) => {
  const [revealed, setRevealed] = useState(still);
  useEffect(() => {
    const el = ref.current;
    if (revealed || !el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, revealed, threshold]);
  return revealed;
};

/** The `index`th one's style: unseen and lowered until `shown`, then in, after its beat. */
export const cascade = (index: number, shown: boolean, step: CascadeStep, still: boolean): React.CSSProperties => {
  // Asked for less motion, it's there as soon as it's ready, with no rise and no fade.
  if (still) return shown ? {} : { opacity: 0 };
  const delay = index * step.stagger;
  return {
    opacity: shown ? 1 : 0,
    transform: shown ? 'none' : `translateY(${step.rise}px)`,
    transition: `opacity 0.6s ${CASCADE_EASE} ${delay}ms, transform 0.8s ${CASCADE_EASE} ${delay}ms`,
  };
};
