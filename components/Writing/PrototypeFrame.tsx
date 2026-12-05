import React, { useEffect, useRef, useState } from 'react';
import { usePaneSettled } from '../Home/SectionPane';
import { useTheme } from '../Home/theme';
import { LEAD_CLASS, LEAD_STYLE, LEAD_STYLE_WATCHING } from './lead';

interface PrototypeFrameProps {
  /** The prototype's own page, served from `public/`. */
  src: string;
  /** What it is, for a screen reader. */
  title: string;
  /**
   * The prefix of the messages it and the page trade: `<channel>:ready` from it once it's drawn, `<channel>:watch`
   * from it as it starts or stops only playing itself (on a phone), and `<channel>:theme` to it, when the site's
   * look turns over.
   */
  channel: string;
  /**
   * A line under it, centred: what it is, or what it isn't. It sits in the clear band the prototype keeps at its foot
   * (room for the phone's shadow), so it takes no height from the prototype or the piece's first lines. While the
   * prototype only plays itself (a phone), where the band is too tight for it, it's set under the prototype instead,
   * and the prototype is given what's left of the box: so the room over it is the same however many lines it runs to.
   */
  caption?: string;
  /** More for the caption while the prototype only plays itself (on a phone): what there is on a desktop. */
  watchNote?: string;
  className?: string;
}

/**
 * A working prototype, in an iframe, as the first thing in a piece: the screen, with only the first lines of the
 * piece showing beneath it.
 *
 * Its box is the one for what leads a piece (`lead.ts`): a little taller while it only plays itself, on a phone. The
 * prototype fits itself to the box it's given, and is transparent, so the glass shows through.
 *
 * Like a pane's pictures, it waits for the glass to land and the card to come in (`usePaneSettled`) before it
 * loads, and fades up once it's drawn. The site's look is passed on as it's chosen, so it's never the other way out.
 */
const PrototypeFrame: React.FC<PrototypeFrameProps> = ({ src, title, channel, caption, watchNote, className = '' }) => {
  const frame = useRef<HTMLIFrameElement>(null);
  const theme = useTheme();
  const themeNow = useRef(theme);
  themeNow.current = theme;

  const settled = usePaneSettled();
  const [mounted, setMounted] = useState(settled);
  useEffect(() => {
    if (settled) setMounted(true);
  }, [settled]);
  const [ready, setReady] = useState(false);
  // Whether it only plays itself, as it says once it's drawn. Until then, as a phone's screen would have it, so its box
  // starts at the height it'll keep.
  const [watching, setWatching] = useState(() => window.matchMedia('(max-width: 659px)').matches);

  // The look it starts in, in its address: chosen again later, it's told, so it isn't loaded again.
  const [url] = useState(() => `${src}${src.includes('?') ? '&' : '?'}embed=1&theme=${theme}`);

  const tell = (message: object) => frame.current?.contentWindow?.postMessage(message, window.location.origin);

  useEffect(() => {
    const heard = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      if (e.data?.type === `${channel}:watch`) setWatching(!!e.data.watch);
      if (e.data?.type !== `${channel}:ready`) return;
      setReady(true);
      // The look may have turned over while it loaded.
      tell({ type: `${channel}:theme`, theme: themeNow.current });
    };
    window.addEventListener('message', heard);
    return () => window.removeEventListener('message', heard);
  }, [channel]);

  useEffect(() => {
    if (ready) tell({ type: `${channel}:theme`, theme });
  }, [theme, ready, channel]);

  return (
    <figure
      style={watching ? LEAD_STYLE_WATCHING : LEAD_STYLE}
      className={`relative select-none [-webkit-touch-callout:none] h-[var(--lead-h)] ${watching ? 'flex flex-col' : ''} ${LEAD_CLASS} ${className}`}
    >
      <p
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 grid place-items-center text-[11.5px] uppercase tracking-[0.16em] text-charcoal/75 transition-opacity duration-500 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Loading the prototype
      </p>
      {mounted && (
        <iframe
          ref={frame}
          src={url}
          title={title}
          // Its own page's load is the fallback, should it never say it's ready.
          onLoad={() => setReady(true)}
          className={`w-full border-0 bg-transparent transition-opacity duration-500 ${watching ? 'relative min-h-0 flex-1' : 'absolute inset-0 h-full'} ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {caption && (
        // Stacked, as far from either side as the scroll ring is from the right, which floats over the glass's foot
        <figcaption
          className={`pointer-events-none px-16 text-center text-[12px] leading-4 text-charcoal/75 split:px-4 ${
            watching ? 'mt-auto shrink-0 pt-3.5' : 'absolute inset-x-0 bottom-1'
          }`}
        >
          {caption}
          {watching && watchNote ? ` ${watchNote}` : ''}
        </figcaption>
      )}
    </figure>
  );
};

export default PrototypeFrame;
