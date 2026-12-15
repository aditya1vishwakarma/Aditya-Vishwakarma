import { useEffect, useState } from 'react';
import { MOBILE_MAX, SHORT_MAX, SPLIT_QUERY } from '../../constants';

const useMedia = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);
  return matches;
};

/**
 * Whether the screen is touched rather than pointed at: it can't hover. A
 * phone, or a tablet with no mouse. There, what a pointer would hover, a tap
 * opens; and what buttons would step through, a swipe does.
 */
const TOUCH = '(hover: none)';

export const useTouch = () => useMedia(TOUCH);

/**
 * Whether there's room for a desktop's or a tablet's layout rather than a phone's: `roomy:` in index.css, for what's
 * sized in script. A desktop's lists sit beside the tree rather than over it, and a piece's progress is its floor plan
 * rather than the ring.
 */
const ROOMY = `(width >= ${MOBILE_MAX}px) and (height >= ${SHORT_MAX}px)`;

export const useRoomy = () => useMedia(ROOMY);

/** Whether a piece is split in two, its details in a column beside what's read: `split:` in index.css. */
export const useSplit = () => useMedia(SPLIT_QUERY);
