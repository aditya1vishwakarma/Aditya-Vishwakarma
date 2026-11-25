import React, { useEffect, useRef, useState } from 'react';
import { usePaneSettled } from '../Home/SectionPane';
import { useTheme } from '../Home/theme';
import { LEAD_CLASS, LEAD_STYLE } from './lead';

interface PrototypeFrameProps {
  /** The prototype's own page, served from `public/`. */
  src: string;
  /** What it is, for a screen reader. */
  title: string;
  /**
   * The prefix of the messages it and the page trade: `<channel>:ready` from it once it's drawn, and
   * `<channel>:theme` to it, when the site's look turns over.
   */
  channel: string;
  /**
   * A line under it: what it is, or what it isn't. It sits in the clear band the prototype keeps at its foot (room
   * for the phone's shadow), so it takes no height from the prototype or the piece's first lines.
   */
  caption?: string;
  className?: string;
}

/**
 * A working prototype, in an iframe, as the first thing in a piece: the screen, with only the first lines of the
 * piece showing beneath it.
 *
 * Its box is the one for what leads a piece (`lead.ts`). The prototype fits itself to the box it's given, and is
 * transparent, so the glass shows through.
 *
 * Like a pane's pictures, it waits for the glass to land and the card to come in (`usePaneSettled`) before it
 * loads, and fades up once it's drawn. The site's look is passed on as it's chosen, so it's never the other way out.
 */
const PrototypeFrame: React.FC<PrototypeFrameProps> = ({ src, title, channel, caption, className = '' }) => {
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

  // The look it starts in, in its address: chosen again later, it's told, so it isn't loaded again.
  const [url] = useState(() => `${src}${src.includes('?') ? '&' : '?'}embed=1&theme=${theme}`);

  const tell = (message: object) => frame.current?.contentWindow?.postMessage(message, window.location.origin);

  useEffect(() => {
    const heard = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.data?.type !== `${channel}:ready`) return;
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
      style={LEAD_STYLE}
      className={`relative select-none [-webkit-touch-callout:none] h-[var(--lead-h)] ${LEAD_CLASS} ${className}`}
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
          className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {caption && (
        // Stacked, it starts at the gutter and stops short of the scroll ring, which floats over the glass's foot
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-1 pl-4 pr-16 text-left text-[12px] leading-4 text-charcoal/75 split:px-4 split:text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default PrototypeFrame;
