import { useLayoutEffect, type RefObject } from 'react';

/** The least the ways to the pieces either side are set at; a name too long for its half at this size wraps. */
const LEAST = 14;

/**
 * Sizes the ways to the pieces before and after, side by side at the foot of a piece: the largest size, no larger
 * than their own (`NEIGHBOUR`), at which each name fits its half on one line. The two share it, so neither is set
 * larger than the other for having the shorter name. Given to the nav as `--neighbour`.
 *
 * Measured again as the nav changes size or the fonts land.
 */
export const useFitNeighbours = (nav: RefObject<HTMLElement | null>, deps: unknown[]) => {
  useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    const fit = () => {
      const names = Array.from(el.querySelectorAll<HTMLElement>('[data-neighbour-name]'));
      if (!names.length) return;
      el.style.removeProperty('--neighbour');
      const most = parseFloat(getComputedStyle(names[0]).fontSize);
      // On one line, each name as wide as its words, and no wider than its half allows
      names.forEach((n) => (n.style.whiteSpace = 'nowrap'));
      // A name's words measured to the fraction of a pixel (a rounded scrollWidth lets one through that then wraps)
      const range = document.createRange();
      const fits = (px: number) => {
        el.style.setProperty('--neighbour', `${px}px`);
        return names.every((n) => {
          range.selectNodeContents(n);
          return range.getBoundingClientRect().width <= n.clientWidth - 0.5;
        });
      };
      let size = LEAST;
      if (fits(most)) size = most;
      else if (fits(LEAST)) {
        let lo = LEAST;
        let hi = most;
        while (hi - lo > 0.25) {
          const mid = (lo + hi) / 2;
          if (fits(mid)) lo = mid;
          else hi = mid;
        }
        size = lo;
      }
      names.forEach((n) => (n.style.whiteSpace = ''));
      el.style.setProperty('--neighbour', `${Math.floor(size * 4) / 4}px`);
    };

    let last = 0;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === last) return;
      last = el.clientWidth;
      fit();
    });
    ro.observe(el);
    const fonts = document.fonts;
    const refit = () => fit();
    fonts?.addEventListener?.('loadingdone', refit);
    let alive = true;
    if (fonts && fonts.status !== 'loaded') fonts.ready.then(() => alive && fit());
    return () => {
      alive = false;
      ro.disconnect();
      fonts?.removeEventListener?.('loadingdone', refit);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
