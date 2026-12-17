import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, motion as motionComponent, useIsPresent, useReducedMotion } from 'framer-motion';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOG_POSTS, PHOTOS, PROJECTS } from '../../constants';
import type { Project } from '../../types';
import Squircle from '../UI/Squircle';
import { PANE_PAD, PANE_TITLE, PULL, usePaneClosing, usePaneHeld, usePaneLook, usePaneSettled, usePaneTitle, usePieceMotion, type PaneLook, type Rect } from './SectionPane';
import { SECTION_PATHS, photoPath } from './routes';
// The museum is a room of its own, outside the one page.
import { MUSEUM } from './addresses';
import { usePhotoGestures } from './photoGestures';
import { cascade, useRevealed } from '../UI/cascade';
import { useRoomy, useTouch } from './touch';

const motion = motionComponent as any;

const { useLocation, useNavigate } = ReactRouterDOM as any;

/**
 * What the pane shows, from the site's own lists: each section's list, and a
 * photo open on its own. A link to a project or a post opens it in the pane
 * to read, and carries the site's arrow, sliding in beside it on hover. On a
 * phone, each list keeps to the least it takes to choose from it.
 */

/**
 * A name on a list, or a heading on a pane: the headings' face, Switzer, medium, tracked in a touch, as a piece's
 * headings are (WritingLayout, Prose), so the lists and the pieces read as one, over Clash Grotesk's text.
 */
const HEADING = 'font-heading font-normal tracking-[-0.01em] text-charcoal';

// Strong enough to read on the glass wherever it floats: 4.5:1 and up, as small text needs. A touch smaller on a phone.
const DETAIL = 'font-sans text-[10.5px] uppercase tracking-[0.15em] roomy:text-[11.5px] roomy:tracking-[0.16em]';
const META = `${DETAIL} text-charcoal/75`;
const BODY = 'font-sans text-[15.5px] leading-relaxed text-charcoal/80';
// A row's line about it: on a phone, a step down from its name, so the name leads.
const LINE = 'font-sans text-[14px] leading-[1.45] text-charcoal/75 roomy:text-[15.5px] roomy:leading-relaxed roomy:text-charcoal/80';

/**
 * A row or a tile pointed at, or tapped (`useTapLift`), is lifted onto the
 * site's off-white. On a list's frost that's plain to see; on the thickened
 * glass of a list opened out, a faint edge and shadow show it too. A phone's
 * rows are on cards of their own instead (`CardFill`).
 */
const LIFT =
  'transition-[background-color,box-shadow] duration-300 roomy:hover:bg-background/80 roomy:focus-visible:bg-background/80 ' +
  'roomy:data-[lifted]:bg-background/80 roomy:data-[lifted]:duration-0';
const LIFT_EDGED = `${LIFT} roomy:hover:shadow-[0_0_0_1px_rgba(51,51,51,0.08),0_10px_28px_-14px_rgba(0,0,0,0.22)] roomy:focus-visible:shadow-[0_0_0_1px_rgba(51,51,51,0.08),0_10px_28px_-14px_rgba(0,0,0,0.22)] roomy:data-[lifted]:shadow-[0_0_0_1px_rgba(51,51,51,0.08),0_10px_28px_-14px_rgba(0,0,0,0.22)]`;
const lift = (look: PaneLook) => (look === 'view' ? LIFT_EDGED : LIFT);

/** Held down on a touch screen, a row stays lifted, rather than iOS peeking at its page or selecting its words. */
const HELD = '[@media(hover:none)]:select-none [@media(hover:none)]:[-webkit-touch-callout:none]';

/**
 * A tap on a row lifts it, as pointing at it does: a beat after the finger
 * lands, so a list scrolled by a finger on a row doesn't flash, or as it
 * lifts, for a quick tap. Chosen, the row is held lifted a moment before its
 * piece opens, so it's plain which was chosen; and it stays lifted as the
 * list goes. A tap that doesn't choose it — the finger held, say — lets it go.
 */
const TAP = { lift: 70, hold: 110, letGo: 300 };
let pressed: { row: HTMLElement; timer: number } | null = null;
let opening: { row: HTMLElement; timer: number } | null = null;

const setLifted = (row: HTMLElement, on: boolean) => {
  if (on) row.dataset.lifted = '';
  else delete row.dataset.lifted;
};

const letGo = () => {
  if (!pressed) return;
  window.clearTimeout(pressed.timer);
  setLifted(pressed.row, false);
  pressed = null;
};

/** The handlers for a row of a list, to lift it as it's tapped and open its piece once it's been seen to lift. */
const useTapLift = () => {
  const navigate = useNavigate();
  return useMemo(
    () => ({
      onPointerDown: (e: React.PointerEvent<HTMLAnchorElement>) => {
        if (e.pointerType === 'mouse') return;
        letGo();
        const row = e.currentTarget;
        pressed = { row, timer: window.setTimeout(() => setLifted(row, true), TAP.lift) };
      },
      // The finger scrolled the list instead.
      onPointerCancel: letGo,
      onPointerUp: (e: React.PointerEvent<HTMLAnchorElement>) => {
        if (pressed?.row !== e.currentTarget) return;
        window.clearTimeout(pressed.timer);
        setLifted(pressed.row, true);
        pressed.timer = window.setTimeout(letGo, TAP.letGo);
      },
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (pressed?.row !== e.currentTarget) return;
        // Followed by the router after the hold, as any link within the site is (HomeHero), so Back counts the step.
        e.preventDefault();
        window.clearTimeout(pressed.timer);
        const row = pressed.row;
        const to = row.getAttribute('href')!;
        pressed = null;
        // Another chosen before the last had opened: this one opens instead.
        if (opening) {
          window.clearTimeout(opening.timer);
          if (opening.row !== row) setLifted(opening.row, false);
        }
        opening = { row, timer: window.setTimeout(() => ((opening = null), navigate(to)), TAP.hold) };
      },
    }),
    [navigate],
  );
};

/**
 * On a phone, where nothing points at them, the un-selected works and the
 * posts are cards from the first: each on a fill of its own, so it's plain
 * each is a way in — the fill's enough, with no arrow, so its words have the
 * room. A card keeps to the column, its edges in line with the list's name
 * and the selected works' pictures, and its words sit 16px in. Its corners
 * are the museum card's on a phone.
 */
const CARD_RADIUS = 18;

/**
 * A phone's card, behind its row — which is `isolate`d, so it sits over the
 * row's own background and under what's on it. Tapped, it lifts to the
 * off-white at once (`useTapLift`).
 */
const CardFill: React.FC = () => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 roomy:hidden">
    <Squircle
      radius={CARD_RADIUS}
      smoothing={1}
      className="h-full w-full bg-wash/50 transition-colors duration-300 group-hover:bg-background/80 group-focus-visible:bg-background/80 group-data-[lifted]:bg-background/80 group-data-[lifted]:duration-0"
    />
  </span>
);

/**
 * A card's arrow: hidden until the card is pointed at, then sliding in from the left, as on the home page's cards.
 * Or always `shown`, where nothing will point at it — a touch screen — and it's the sign there's somewhere to go.
 * In moss, or in the `tone` of what it's on (a selected work's card, in the card's ink).
 */
const CardArrow: React.FC<{ size?: number; className?: string; shown?: boolean; tone?: string }> = ({ size = 22, className = '', shown = false, tone = 'text-moss' }) => (
  <ArrowRight
    size={size}
    strokeWidth={1.5}
    aria-hidden="true"
    className={`shrink-0 ${tone} transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] ${
      shown
        ? ''
        : 'opacity-0 -translate-x-3 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-data-[lifted]:translate-x-0 group-data-[lifted]:opacity-100'
    } ${className}`}
  />
);

/**
 * Pictures come on a few at a time, a frame apart, in the order they're laid
 * out: a grid of them never asks the browser to fetch, decode and draw them
 * all in one frame, and they sweep in across it.
 */
const PER_FRAME = 4;
const waiting: (() => void)[] = [];
let ticking = 0;
const tick = () => {
  waiting.splice(0, PER_FRAME).forEach((go) => go());
  ticking = waiting.length ? requestAnimationFrame(tick) : 0;
};
const inTurn = (go: () => void) => {
  waiting.push(go);
  ticking ||= requestAnimationFrame(tick);
  return () => {
    const at = waiting.indexOf(go);
    if (at >= 0) waiting.splice(at, 1);
  };
};

/**
 * Pictures in hand: fetched and decoded ahead (`preloadHeld`), or already shown once this visit. Kept here so the
 * browser holds on to them, and drawn at once when a pane opens again: no wait, and no fade, as if loading afresh.
 */
const heldImages = new Map<string, HTMLImageElement>();

/**
 * A picture in a pane, filling its frame. It's drawn once the pane and its
 * card have come to rest — so fetching and decoding it never holds up the
 * glass, or the card coming in — in its turn among the others, and fades up
 * once it's decoded, so drawing it never waits on that either. It grows a
 * touch while its card is pointed at.
 *
 * Never lazy: a pane's pictures are all in view as it rests, and Safari can
 * leave a lazy one in a clipped frame unloaded — so it never fades up. One
 * already in hand when it's drawn is shown as soon as it's decoded, load
 * event or no.
 */
/**
 * How a picture grows as its card is pointed at, and pulls into focus as it comes in: held or not, the same. Tailwind
 * grows things by `scale`, a property of its own, not by `transform`: both are eased, or the growing snaps.
 */
const GROW_EASE = 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), scale 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
const PaneImage: React.FC<{ src: string; grow: string; alt?: string; onError?: React.ReactEventHandler<HTMLImageElement> }> = ({ src, grow, alt = '', onError }) => {
  const settled = usePaneSettled();
  // Already in hand (fetched and decoded ahead, or shown before): it comes in with its card, with no wait and no fade.
  const [held] = useState(() => heldImages.has(src));
  const [turn, setTurn] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => (settled ? inTurn(() => setTurn(true)) : undefined), [settled]);
  const ready = useCallback(
    (img: HTMLImageElement) => {
      // Not decoded after all (it's been given another picture to fall back on, say): shown if it's there to show.
      img.decode().then(
        () => {
          setShown(true);
          // Held from now on, so coming back to this pane later draws it at once
          if (!heldImages.has(src)) preloadHeld(src);
        },
        () => img.complete && img.naturalWidth > 0 && setShown(true),
      );
    },
    [src],
  );
  const inHand = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete && img.naturalWidth) ready(img);
    },
    [ready],
  );
  if (held) return <img src={src} alt={alt} decoding="sync" className={`h-full w-full object-cover ${grow}`} style={{ transition: GROW_EASE }} />;
  if (!settled || !turn) return null;
  return (
    <img
      ref={inHand}
      src={src}
      alt={alt}
      decoding="async"
      onLoad={(e) => ready(e.currentTarget)}
      onError={onError}
      // Coming in, it pulls into focus as it fades up, as a lens finding it would.
      className={`h-full w-full object-cover ${grow} ${shown ? 'opacity-100' : 'opacity-0 motion-safe:scale-[1.02] motion-safe:blur-[6px]'}`}
      style={{ transition: `opacity 0.45s ease, filter 0.45s ease, ${GROW_EASE}` }}
    />
  );
};

/** Start a picture loading ahead of the pane that shows it, so it's in hand by the time the pane opens. */
const preload = (src: string) => {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  // Decoded too, off the page's own work, so drawing it in the pane later costs next to nothing.
  img.decode?.().catch(() => {});
  return img;
};

/** As `preload`, and noted once it's decoded, so a `PaneImage` showing it comes in with its card. */
const preloadHeld = (src: string) => {
  const img = preload(src);
  img.decode?.().then(() => heldImages.set(src, img), () => {});
};

/**
 * How tall the pane's reading area is from the top of `inside` down, inside
 * the scroll's bottom padding — for a section that fills the pane, or keeps
 * something at its foot. Whatever is above it on the glass is taken off: the
 * head the scroll starts beneath, and a list's line about itself.
 */
const usePaneRoom = (inside: React.RefObject<HTMLElement | null>) => {
  const [room, setRoom] = useState<number | null>(null);
  // Made while the glass is still on its way: the height the scroll will have, not the one it has this frame.
  const held = usePaneHeld();
  useLayoutEffect(() => {
    const el = inside.current;
    const scroller = el?.closest<HTMLElement>('[data-pane-scroll]');
    if (!el || !scroller) return;
    const measure = () => {
      // How far down the scroll it starts, by layout — not by where its card is, turned, on its way in.
      let top = 0;
      let at: HTMLElement | null = el;
      while (at && at !== scroller) {
        top += at.offsetTop;
        at = at.offsetParent as HTMLElement | null;
      }
      if (!at) top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      setRoom((held ?? scroller.clientHeight) - top - (parseFloat(getComputedStyle(scroller).paddingBottom) || 0));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(scroller);
    if (el.parentElement) ro.observe(el.parentElement);
    measure();
    return () => ro.disconnect();
  }, [inside, held]);
  return room;
};

/* ─── Work ─────────────────────────────────────────────────────── */

let workAsked = false;

/** Start the projects' pictures loading, once, so the cards are full by the time Work opens: the selected works', then the un-selected's stills. */
export const prefetchWork = () => {
  if (workAsked) return;
  workAsked = true;
  for (const p of PROJECTS) if (p.isSelected && p.imageUrl) preload(p.imageUrl);
  for (const p of PROJECTS) {
    for (const ph of p.preview?.phones ?? []) preload(ph.still);
    if (p.preview?.window) preload(p.preview.window.src);
  }
};

/**
 * The corners of a picture set on the glass as a card of its own — a phone's selected work, About's portrait, the way
 * to the museum: 18px, smoothed 100% (12px on a phone).
 */
const pictureCorner = (roomy: boolean) => (roomy ? 18 : 12);

/**
 * A selected work on a phone: a row, its small picture beside its name and what it is, lifted onto the off-white as
 * it's tapped. It nests its picture's corners in its own: its radius is the picture's and the room between.
 */
const SelectedWork: React.FC<{ p: Project }> = ({ p }) => {
  const picture = pictureCorner(false);
  const tile = picture + 8;
  const tap = useTapLift();
  return (
    <a href={p.path} {...tap} className={`group relative flex items-center gap-4 p-2 focus-visible:outline-none ${HELD}`}>
      {/* Lifted, pointed at or tapped: the site's off-white, in a squircle as the glass is. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[lifted]:opacity-100 group-data-[lifted]:duration-0"
      >
        <Squircle radius={tile} smoothing={1} className="h-full w-full bg-background/80" />
      </span>
      {p.imageUrl && (
        <Squircle
          radius={picture}
          smoothing={1}
          shadow="0 10px 24px -14px rgba(0,0,0,0.35)"
          wrapperClassName="relative aspect-[16/10] w-[38%] max-w-[180px] shrink-0"
          className="h-full w-full bg-charcoal/5"
        >
          <PaneImage src={p.imageUrl} grow="group-hover:scale-[1.03]" />
        </Squircle>
      )}
      <div className="relative min-w-0">
        <h3 className={`text-[17px] leading-[1.15] ${HEADING}`}>{p.title}</h3>
        <p className={`mt-1.5 ${META}`}>{p.category}</p>
      </div>
    </a>
  );
};

/**
 * A selected work in a room: its picture, and under it its name and line, and what it is in a line of small capitals.
 * No card round it: the picture is the thing. Pointed at, focused or tapped, all of it grows a little, as one piece;
 * and where its picture has a phone in it with a recording of the work (`live`), that phone's screen plays it, in
 * place, from the screen the picture shows.
 * - **The picture** is in a frame of its own shape (16:9), its corners `WORK_CORNER`, smoothed, its own colour
 *   (`field`) while it loads. It's drawn larger than the frame, so what's pictured (`art`) fills it but for a margin:
 *   `ART_MARGIN` of the frame's height above and below, or of its width at the sides where what's pictured is wide.
 * - **The words:** the name on a line of its own, in the headings' face at the size of an un-selected work's, with
 *   the site's green arrow at its right; the line about it under it, two lines at most, cut with an ellipsis past
 *   that; and its `facts`, each a tag (`FACT`).
 * - **The recording** fades in over the phone's screen once it's playing, and out as the pointer leaves, back to its
 *   start, so the next time it starts where the picture is. Where there's a pointer it's loaded once the room's
 *   settled, so it starts as soon as it's pointed at. On a touch screen, where nothing points, it plays while the
 *   picture's in view. Never with reduced motion, nor where the browser won't play it (iOS in Low Power Mode): the
 *   picture stays as it is.
 * Anywhere on it, the pointer is the iPad's disc (`data-media`, `MediaCursor.tsx`), as over a picture.
 */
const WORK_CORNER = 24;
/** The room the frame keeps round what's pictured, as shares of its height and width: 24px of a 484 by 272 frame. */
const ART_MARGIN = { y: 24 / 272, x: 24 / 484 };
/** A phone's screen's corners, as shares of the screen's width and height. */
const SCREEN_CORNER = '14% / 6.5%';
/** Pointed at, focused or tapped: all of it grows, on the room's names' ease, and the picture's shadow deepens. */
const WORK_EASE = 'duration-[600ms] ease-[cubic-bezier(0.2,0.9,0.25,1)]';
const WORK_ON = 'group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[lifted]:opacity-100';
const WORK_GROW =
  'motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03] motion-safe:group-data-[lifted]:scale-[1.03]';
/**
 * One of its facts, a tag: the small capitals in a box with its corners just softened. A step darker than the glass by
 * day, charcoal at 7% (0.042 in OKLCH lightness from the paper), and the same step lighter by night, cream at 5.7% on
 * the slate. Its words keep over 5:1 on it, either way.
 */
const FACT = 'rounded-[5px] bg-charcoal/[0.07] px-2 py-[3px] leading-[1.5] text-charcoal/75 dark:bg-charcoal/[0.057]';

/**
 * A fact's words in small capitals, but for a name that's spelt with a small letter first and a capital after it
 * (iOS, iPadOS, macOS): that one keeps its own spelling, so iOS never reads IOS.
 */
const FactWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\s+)/).map((word, i) =>
      /^[a-z]+[A-Z]/.test(word) ? (
        <span key={i} className="normal-case">
          {word}
        </span>
      ) : (
        word
      ),
    )}
  </>
);

/** Where a picture's drawn in its frame, as shares of the frame, so what's pictured fills it but for the margin. */
const fitArt = (art: [number, number, number, number] = [0, 0, 1, 1]) => {
  const [left, top, right, foot] = art;
  const k = Math.max(1, Math.min((1 - 2 * ART_MARGIN.y) / (foot - top), (1 - 2 * ART_MARGIN.x) / (right - left)));
  // Centred on what's pictured, but never so far that the frame shows past the picture's edge.
  const x = Math.min(0, Math.max(1 - k, 0.5 - (k * (left + right)) / 2));
  const y = Math.min(0, Math.max(1 - k, 0.5 - (k * (top + foot)) / 2));
  return { k, x, y };
};
const pct = (v: number) => `${(v * 100).toFixed(3)}%`;

/** A work's recording, over the phone's screen in its picture: shown once it's playing, while `on`. */
const LiveScreen: React.FC<{ src: string; on: boolean; style: React.CSSProperties }> = ({ src, on, style }) => {
  const video = useRef<HTMLVideoElement>(null);
  const settled = usePaneSettled();
  const touch = useTouch();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (on) {
      v.play().catch(() => {});
      return;
    }
    v.pause();
    setPlaying(false);
    // Back to its start once it's faded, so the next time it starts on the picture's screen.
    const back = window.setTimeout(() => {
      if (v.paused) v.currentTime = 0;
    }, 600);
    return () => window.clearTimeout(back);
  }, [on]);
  return (
    <video
      ref={video}
      src={src}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload={settled && !touch ? 'auto' : 'none'}
      onPlaying={() => setPlaying(true)}
      aria-hidden="true"
      className={`absolute object-cover transition-opacity duration-500 ${playing && on ? 'opacity-100' : 'opacity-0'}`}
      style={{ ...style, borderRadius: SCREEN_CORNER }}
    />
  );
};

/**
 * Whether a work's recordings play: while it's pointed at or focused, where there's a pointer; on a touch screen,
 * where nothing points, while its picture's in view (`live`: it has one to play). Never with reduced motion. Its
 * handlers go on the work's link.
 */
const useWorkPlays = (frame: React.RefObject<HTMLElement | null>, live: boolean) => {
  const still = !!useReducedMotion();
  const touch = useTouch();
  const [pointed, setPointed] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = frame.current;
    if (!touch || !live || !el) return;
    const io = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].intersectionRatio >= 0.6), {
      threshold: [0, 0.6, 1],
    });
    io.observe(el);
    return () => io.disconnect();
  }, [frame, touch, live]);
  return {
    on: !still && (touch ? inView : pointed),
    handlers: {
      onPointerEnter: (e: React.PointerEvent) => e.pointerType !== 'touch' && setPointed(true),
      onPointerLeave: () => setPointed(false),
      onFocus: () => setPointed(true),
      onBlur: () => setPointed(false),
    },
  };
};

/** A work's facts, a tag each (`FACT`); `small`, a step down, in a phone's small capitals at any size (10.5px). */
const Facts: React.FC<{ facts: string[]; className?: string; small?: boolean }> = ({ facts, className = '', small = false }) => (
  <ul className={`flex flex-wrap gap-1.5 ${className}`}>
    {facts.map((f) => (
      <li key={f} className={`${FACT} ${small ? 'font-sans text-[10.5px] uppercase tracking-[0.15em]' : DETAIL}`}>
        <FactWords text={f} />
      </li>
    ))}
  </ul>
);

const SelectedCard: React.FC<{ p: Project }> = ({ p }) => {
  const tap = useTapLift();
  const frame = useRef<HTMLDivElement>(null);
  const { k, x, y } = useMemo(() => fitArt(p.art), [p.art]);
  const { on, handlers } = useWorkPlays(frame, !!p.live);

  return (
    <a href={p.path} {...tap} data-media="" {...handlers} className={`group relative block focus-visible:outline-none ${HELD}`}>
      <div className={`relative transition-[scale] ${WORK_EASE} ${WORK_GROW}`}>
        <div ref={frame} className="relative aspect-[16/9]">
          {/* Focused: a ring round the picture, clear of it. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[5px] border-2 border-charcoal opacity-0 group-focus-visible:opacity-100"
            style={{ borderRadius: WORK_CORNER + 5 }}
          />
          {/* The deeper shadow it has as it's pointed at, fading in under it: opacity alone. */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-0 shadow-[0_2px_4px_rgba(0,0,0,0.08),0_30px_50px_-28px_rgba(0,0,0,0.5)] transition-opacity dark:shadow-[0_2px_4px_rgba(0,0,0,0.3),0_30px_50px_-28px_rgba(0,0,0,0.8)] ${WORK_EASE} ${WORK_ON}`}
            style={{ borderRadius: WORK_CORNER }}
          />
          <Squircle
            radius={WORK_CORNER}
            smoothing={1}
            shadow="0 1px 2px rgba(0,0,0,0.06), 0 20px 36px -26px rgba(0,0,0,0.4)"
            wrapperClassName="relative h-full"
            className="relative h-full w-full"
            style={{ backgroundColor: p.field }}
          >
            {p.imageUrl && (
              <div className="absolute" style={{ left: pct(x), top: pct(y), width: pct(k), height: pct(k) }}>
                <PaneImage src={p.imageUrl} grow="" />
              </div>
            )}
            {p.live && (
              <LiveScreen
                src={p.live.src}
                on={on}
                style={{
                  left: pct(x + k * p.live.screen[0]),
                  top: pct(y + k * p.live.screen[1]),
                  width: pct(k * p.live.screen[2]),
                  height: pct(k * p.live.screen[3]),
                }}
              />
            )}
          </Squircle>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <h3 className={`text-[clamp(21px,2vw,27px)] leading-[1.15] ${HEADING}`}>{p.title}</h3>
          <CardArrow size={22} className="shrink-0" />
        </div>
        <p className="mt-1.5 line-clamp-2 font-sans text-[15px] leading-[1.45] text-charcoal/75">{p.description}</p>
        {p.facts && <Facts facts={p.facts} className="mt-3" />}
      </div>
    </a>
  );
};

/**
 * An un-selected work in a room: a step down from a selected one, the same card smaller, three to a row (two where
 * the room is narrow), so it reads as coming second. Its own colour (`preview.field`, a colour or a gradient), and on
 * it the work in its own shape, as it was made: a phone's screens, each a still that plays its recording in place
 * (`preview.phones`), or a Mac's window (`preview.window`). Under it, its name with the green arrow beside it, its
 * line cut to two, and its facts as tags, a step down too (`Facts` small). Pointed at, focused or tapped it grows as a
 * selected work does, its shadow deepens, and its phones play together, on the same terms (`useWorkPlays`).
 */
const PREVIEW_CORNER = 18;
/** A phone's screen, as the recordings are: 828 by 1798. */
const PHONE_SHAPE = 'aspect-[828/1798]';
/** A Mac's window, as its picture's cut: 1440 by 1024. */
const WINDOW_SHAPE = 'aspect-[1440/1024]';

const UnselectedCard: React.FC<{ p: Project }> = ({ p }) => {
  const tap = useTapLift();
  const frame = useRef<HTMLDivElement>(null);
  const pv = p.preview;
  const { on, handlers } = useWorkPlays(frame, !!pv?.phones?.some((ph) => ph.loop));

  return (
    <a href={p.path} {...tap} data-media="" {...handlers} className={`group relative block focus-visible:outline-none ${HELD}`}>
      <div className={`relative transition-[scale] ${WORK_EASE} ${WORK_GROW}`}>
        <div ref={frame} className="relative aspect-[16/9]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[5px] border-2 border-charcoal opacity-0 group-focus-visible:opacity-100"
            style={{ borderRadius: PREVIEW_CORNER + 5 }}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-0 shadow-[0_2px_4px_rgba(0,0,0,0.08),0_24px_40px_-24px_rgba(0,0,0,0.5)] transition-opacity dark:shadow-[0_2px_4px_rgba(0,0,0,0.3),0_24px_40px_-24px_rgba(0,0,0,0.8)] ${WORK_EASE} ${WORK_ON}`}
            style={{ borderRadius: PREVIEW_CORNER }}
          />
          <Squircle
            radius={PREVIEW_CORNER}
            smoothing={1}
            shadow="0 1px 2px rgba(0,0,0,0.06), 0 16px 30px -22px rgba(0,0,0,0.4)"
            wrapperClassName="relative h-full"
            className="relative flex h-full w-full items-center justify-center gap-[5%]"
            style={{ background: pv?.field ?? p.field }}
          >
            {pv?.phones?.map((ph) => (
              <div
                key={ph.still}
                className={`relative h-[82%] ${PHONE_SHAPE} overflow-hidden bg-[#111] shadow-[0_0_0_2px_#1d1d1f,0_10px_20px_-10px_rgba(0,0,0,0.45)]`}
                style={{ borderRadius: SCREEN_CORNER }}
              >
                <PaneImage src={ph.still} alt={ph.alt} grow="" />
                {ph.loop && <LiveScreen src={ph.loop} on={on} style={{ left: 0, top: 0, width: '100%', height: '100%' }} />}
              </div>
            ))}
            {pv?.window && (
              <div
                className={`relative h-[82%] ${WINDOW_SHAPE} overflow-hidden rounded-[6px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.2),0_10px_22px_-10px_rgba(0,0,0,0.35)]`}
              >
                <PaneImage src={pv.window.src} alt={pv.window.alt} grow="" />
              </div>
            )}
          </Squircle>
        </div>
        <div className="mt-3.5 flex items-center gap-2">
          <h3 className={`text-[clamp(17px,1.3vw,19px)] leading-[1.2] ${HEADING}`}>{p.title}</h3>
          <CardArrow size={18} className="shrink-0" />
        </div>
        <p className="mt-1 line-clamp-2 font-sans text-[14px] leading-[1.45] text-charcoal/75">{p.description}</p>
        {p.facts && <Facts facts={p.facts} className="mt-2.5" small />}
      </div>
    </a>
  );
};

/**
 * The selected works, and then the un-selected, a section of their own. In a
 * room, a step down from the selected: smaller cards, three to a row
 * (`UnselectedCard`). Elsewhere a row each, its name, its line and its facts;
 * on a phone, a card each: its name, and its line cut to two.
 */
/** Work's cards and rows, and the posts, as they come in: each a beat after the last. */
const LIST_IN = { stagger: 50, rise: 12 };

export const WorkSection: React.FC = () => {
  const look = usePaneLook();
  const tap = useTapLift();
  const still = !!useReducedMotion();
  const tiles = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLUListElement>(null);
  const tilesIn = useRevealed(tiles, still);
  const rowsIn = useRevealed(rowsRef, still, 0.05);
  const cards = useRef<HTMLDivElement>(null);
  const cardsIn = useRevealed(cards, still, 0.05);
  const selected = PROJECTS.filter((p) => p.isSelected);
  const more = PROJECTS.filter((p) => !p.isSelected && !p.isRedirect);
  const archive = PROJECTS.find((p) => p.isRedirect);
  const room = look === 'room';

  return (
    <div className="flex flex-col gap-10 roomy:gap-20">
      {room ? (
        // Two up, wherever there's room for two: each its picture and its words, their edges in line with the list's
        // name and the rows under it.
        <div ref={tiles} data-pane-part="selected" className="@container mt-2.5">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 @min-[560px]:grid-cols-2">
            {selected.map((p, i) => (
              <div key={p.path} style={cascade(i, tilesIn, LIST_IN, still)}>
                <SelectedCard p={p} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        // A phone's rows: their own room hangs past the column, so their pictures line up with everything else.
        <div ref={tiles} data-pane-part="selected" className="-mx-2">
          <div className="grid gap-1.5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr))]">
            {selected.map((p, i) => (
              <div key={p.path} style={cascade(i, tilesIn, LIST_IN, still)}>
                <SelectedWork p={p} />
              </div>
            ))}
          </div>
        </div>
      )}

      {more.length > 0 && (
        <section aria-labelledby="unselected-works" data-pane-part="unselected">
          {/* Its heading, and its line beside it where there's room, the line's last baseline on the heading's; where
              there isn't, under it, across the list's whole width. */}
          <div className="flex flex-wrap gap-x-10 gap-y-4 [align-items:last_baseline]">
            <h2 id="unselected-works" className={`flex-none ${PANE_TITLE}`}>
              {archive?.title ?? 'Un-Selected Works'}
            </h2>
            {archive && <p className={`min-w-0 flex-[1_1_440px] ${BODY}`}>{archive.description}</p>}
          </div>
          {room ? (
            // A step down from the selected works: the same cards, smaller, three to a row (two where it's narrow).
            <div ref={cards} className="@container mt-6">
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 @min-[720px]:grid-cols-3">
                {more.map((p, i) => (
                  <div key={p.path} style={cascade(i, cardsIn, LIST_IN, still)}>
                    <UnselectedCard p={p} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <ul ref={rowsRef} className="mt-5 flex flex-col gap-2 roomy:mt-6 roomy:block">
              {more.map((p, i) => (
                <li key={p.path} className="roomy:border-b roomy:border-charcoal/10 roomy:last:border-b-0" style={cascade(i, rowsIn, LIST_IN, still)}>
                  <a
                    href={p.path}
                    {...tap}
                    className={`group relative isolate flex items-center gap-3 rounded-[20px] p-4 focus-visible:outline-none roomy:-mx-4 roomy:gap-6 roomy:py-6 ${lift(look)} ${HELD}`}
                  >
                    <CardFill />
                    <div className="min-w-0 flex-1">
                      <h3 className={`text-[18px] leading-[1.2] transition-transform duration-300 group-hover:translate-x-1 roomy:text-[clamp(21px,2vw,27px)] roomy:leading-snug ${HEADING}`}>
                        {p.title}
                      </h3>
                      <p className={`mt-1 line-clamp-2 max-w-[68ch] roomy:mt-3 roomy:line-clamp-none ${LINE}`}>{p.description}</p>
                      {p.facts && (
                        <div className="hidden roomy:block">
                          <Facts facts={p.facts} className="mt-3" />
                        </div>
                      )}
                    </div>
                    <CardArrow size={24} className="hidden roomy:block" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};

/* ─── Writing ──────────────────────────────────────────────────── */

/** Where else there's writing of mine, at the head of the list. */
export const WRITING_CAPTION = (
  <>
    Some of my thoughts and ramblings.
  </>
);

const CATEGORIES = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

const CHIP =
  'rounded-full px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss';
const CHIP_ON = 'bg-wash/65 text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_1px_2px_rgba(0,0,0,0.06),0_3px_10px_-3px_rgba(0,0,0,0.12)]';
const CHIP_OFF = 'text-charcoal/65 hover:bg-wash/30 hover:text-charcoal';

/**
 * The posts, under a compact choice of what they're on — chips, the one
 * chosen on a pill as the nav's open section is. Each post: when, and how
 * long to read; its name; a line about it. On a phone, a card each: its
 * name, its line cut to two, and how long it is to read.
 */
export const WritingSection: React.FC = () => {
  const look = usePaneLook();
  const tap = useTapLift();
  const [only, setOnly] = useState('All');
  const posts = only === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === only);
  const still = !!useReducedMotion();
  const list = useRef<HTMLUListElement>(null);
  const listIn = useRevealed(list, still, 0.05);
  return (
    <>
      {/* Tucked up under the line about the list, its first chip's word level with it. */}
      <div role="group" aria-label="Show posts on" className="-ml-3 -mt-2 mb-5 flex flex-wrap gap-1">
        {CATEGORIES.map((c) => (
          <button key={c} type="button" aria-pressed={only === c} onClick={() => setOnly(c)} className={`${CHIP} ${only === c ? CHIP_ON : CHIP_OFF}`}>
            {c}
          </button>
        ))}
      </div>
      <ul ref={list} className="flex flex-col gap-2 roomy:block roomy:divide-y roomy:divide-charcoal/10 roomy:border-y roomy:border-charcoal/10">
        {posts.map((post, i) => (
          <li key={post.path} style={cascade(i, listIn, LIST_IN, still)}>
            <a
              href={post.path}
              {...tap}
              className={`group relative isolate flex items-center gap-3 rounded-[20px] p-4 focus-visible:outline-none roomy:-mx-4 roomy:my-1 roomy:block roomy:py-6 ${lift(look)} ${HELD}`}
            >
              <CardFill />
              <div className="min-w-0 flex-1">
                <p className={`mb-2.5 hidden roomy:block ${META}`}>
                  {post.date} · {post.readTime}
                </p>
                <div className="flex items-start justify-between gap-4">
                  <h3 className={`text-[18px] leading-[1.15] roomy:text-[25px] roomy:leading-[1.1] ${HEADING}`}>{post.title}</h3>
                  <CardArrow className="mt-1.5 hidden roomy:block" />
                </div>
                <p className={`mt-1 line-clamp-2 max-w-[60ch] roomy:mt-3 roomy:line-clamp-none ${LINE}`}>{post.excerpt}</p>
                <p className={`mt-2.5 roomy:hidden ${META}`}>{post.readTime}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};

/* ─── Photos ───────────────────────────────────────────────────── */

let photosAsked = false;

/** Start the gallery's previews loading, once, so they're in hand by the time the pane opens. About 2 MB in all. */
export const prefetchPhotos = () => {
  if (photosAsked) return;
  photosAsked = true;
  for (const photo of PHOTOS) preloadHeld(photo.preview);
};

/**
 * A preview that won't decode — some of the old ones are AVIF tiled in a grid,
 * which Firefox refuses — is swapped for the full image, so the cell is never
 * left empty. Once the previews are rebuilt (devtools/make-previews.mjs), this
 * never fires.
 */
const fallBackToFull = (full: string) => (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.dataset.fellBack) return;
  img.dataset.fellBack = 'true';
  img.src = full;
};

/** What the photos are, at the head of the grid. */
export const PHOTOS_CAPTION = "I'm also a hobbyist photographer. Here are some of my favourites! I shoot on a Fujifilm XT-4";

/** Between photos in the mosaic: even all round, as Apple's own grids keep theirs. */
const GAP = 8;
/** A photo's corners in the mosaic: only enough to take the edge off. */
const PHOTO_CORNER = 4;

/** About's own portrait, which heads About rather than joining the photos under it. */
const isPortrait = (photo: { preview: string }) => photo.preview.includes('/pfp.');

/** The photos in About's mosaic, each with its place in `PHOTOS`, which its address counts by (`photoPath`). */
export const GALLERY = PHOTOS.map((photo, index) => ({ photo, index })).filter(({ photo }) => !isPortrait(photo));

/** How tall the mosaic's rows are drawn toward: on a desktop's glass, and a phone's. */
const ROW_HEIGHT = { roomy: 220, compact: 150 };

/** A photo laid in the mosaic: its place in `GALLERY`, and its row's height. */
interface Laid {
  at: number;
  height: number;
}

/**
 * The mosaic's rows: the photos in order, each at its own shape (`ratio`, from devtools/photo-shapes.mjs), a row
 * filled until it's as near `want` tall as it can be at the column's `width` — with the last photo or without it,
 * whichever is nearer — then set to fill the width exactly. The last row keeps `want`, short of the width, as Photos
 * leaves it.
 */
const justify = (ratios: number[], width: number, want: number): { items: Laid[]; full: boolean }[] => {
  const rows: { items: Laid[]; full: boolean }[] = [];
  const heightOf = (from: number, to: number) => {
    let sum = 0;
    for (let i = from; i < to; i++) sum += ratios[i];
    return (width - (to - from - 1) * GAP) / sum;
  };
  const off = (h: number) => Math.abs(Math.log(h / want));
  let start = 0;
  for (let end = 1; end <= ratios.length; end++) {
    const h = heightOf(start, end);
    if (h > want) continue;
    // Short of the height wanted: this photo in the row, or left for the next, whichever lands nearer.
    const without = end - 1 > start ? heightOf(start, end - 1) : Infinity;
    const take = off(h) <= off(without) ? end : end - 1;
    const height = heightOf(start, take);
    rows.push({ items: Array.from({ length: take - start }, (_, k) => ({ at: start + k, height })), full: true });
    start = take;
    end = take;
  }
  if (start < ratios.length) {
    const height = Math.min(want, heightOf(start, ratios.length));
    rows.push({ items: Array.from({ length: ratios.length - start }, (_, k) => ({ at: start + k, height })), full: false });
  }
  return rows;
};

const RATIOS = GALLERY.map(({ photo }) => photo.ratio);

/**
 * Every photo, in About, under its heading: a mosaic of rows, each photo at its own shape and whole, its corners all
 * but square, and its own colour (`tone`) filling it until it's in. Pointed at, a photo lifts out of the mosaic,
 * grown from its outer side, so it stays inside the column; each opens on its own to look at.
 */
/** The mosaic's rows, as they come in: top to bottom, a beat apart. */
const ROWS_IN = { stagger: 40, rise: 10 };

const PhotoGrid: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const roomy = useRoomy();
  const still = !!useReducedMotion();
  const shown = useRevealed(root, still, 0.02);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => setWidth((w) => (Math.abs(w - el.clientWidth) < 0.5 ? w : el.clientWidth));
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);
  const rows = useMemo(() => (width ? justify(RATIOS, width, roomy ? ROW_HEIGHT.roomy : ROW_HEIGHT.compact) : []), [width, roomy]);

  return (
    <div ref={root} role="list" className="flex flex-col" style={{ gap: GAP }}>
      {rows.map((row, r) => (
        <div key={row.items[0].at} className="flex" style={{ gap: GAP, height: row.items[0].height, ...cascade(r, shown, ROWS_IN, still) }}>
          {row.items.map(({ at, height }, k) => {
            const { photo, index } = GALLERY[at];
            const x = row.items.length === 1 ? 'center' : k === 0 ? 'left' : k === row.items.length - 1 ? 'right' : 'center';
            const y = rows.length === 1 ? 'center' : r === 0 ? 'top' : r === rows.length - 1 ? 'bottom' : 'center';
            return (
              // Held above its neighbours until it's finished settling back, rather than dropping behind them on the way.
              <div
                key={photo.preview}
                role="listitem"
                className="relative z-0 min-w-0 transition-[z-index] delay-[240ms] duration-0 hover:z-10 hover:delay-0 focus-within:z-10 focus-within:delay-0"
                // A full row's photos share its width by their shapes; the last row's keep the height asked for.
                style={row.full ? { flex: `${photo.ratio} 1 0` } : { flex: 'none', width: photo.ratio * height }}
              >
                <a
                  href={photoPath(index)}
                  aria-label={`Open photo ${at + 1} of ${GALLERY.length}`}
                  data-photo-cell={index}
                  onPointerEnter={prefetchPhotos}
                  className="group relative block h-full w-full transition-transform duration-[240ms] ease-[cubic-bezier(0.33,0,0.2,1)] hover:scale-[1.06] focus-visible:scale-[1.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
                  style={{ transformOrigin: `${x} ${y}`, borderRadius: PHOTO_CORNER }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] transition-opacity duration-[240ms] ease-[cubic-bezier(0.33,0,0.2,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
                    style={{ borderRadius: PHOTO_CORNER }}
                  />
                  <span className="absolute inset-0 overflow-hidden" style={{ borderRadius: PHOTO_CORNER, background: photo.tone }}>
                    <PaneImage src={photo.preview} onError={fallBackToFull(photo.full)} grow="" />
                  </span>
                </a>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const STEP_BUTTON =
  'flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10 bg-wash/60 text-charcoal/75 shadow-sm transition-colors duration-300 ' +
  'hover:bg-wash/90 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss';

/** On a touch screen, a photo reaches past the pane's padding, to this near the glass's sides. */
const PHOTO_BLEED = 8;
/** A photo's corners, open on its own: a touch more than in the mosaic, for its size. */
const VIEWER_CORNER = 6;
/** The filmstrip under a photo: its photos' height, the room between them, and between it and the photo. */
const STRIP = { height: 52, gap: 4, above: 14 };
/** The pane's spring, which a photo flies on, out of its cell and back, in step with the glass opening round it. */
const FLIGHT = { type: 'spring', stiffness: 170, damping: 28, mass: 1 } as const;
const FLIGHT_BACK = { type: 'spring', stiffness: 240, damping: 31, mass: 1 } as const;

/** Where the filmstrip was scrolled, so the next photo's starts there and glides on to its own. */
let stripLeft = 0;

/** Full-size photos already shown this visit: coming back to one, it's drawn as soon as the pane rests, with no fade. */
const shownPhotos = new Set<string>();

/** The transform that puts a box laid out at `at` over `to` instead, from its top left. */
const flip = (at: DOMRect, to: Rect) => `translate(${to.x - at.left}px, ${to.y - at.top}px) scale(${to.w / at.width}, ${to.h / at.height})`;

/**
 * One photo, open on its own to look at: as large as the pane allows, with the ones either side a press or an arrow
 * key away, and all of them along a filmstrip at its foot. Opened from its cell in About's mosaic (`from`), it flies
 * out of the cell as the glass opens round it, on the preview the cell had, the full photo coming in over it; and it
 * flies back into the cell as the glass closes (`usePaneClosing`). On a touch screen there are no arrows to press: the
 * photo takes the pane's whole width, a swipe steps along, and a pinch or a double tap zooms in (`photoGestures.ts`).
 * The arrows are still there for a screen reader.
 */
export const PhotoPiece: React.FC<{ index: number; from?: Rect }> = ({ index, from }) => {
  const navigate = useNavigate();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const room = usePaneRoom(root);
  const settled = usePaneSettled();
  const closeTo = usePaneClosing();
  // Going back into its cell, if the pane's closing that way.
  const closing = closeTo && 'rect' in closeTo ? closeTo.rect : null;
  const current = useIsPresent();
  const named = usePaneTitle();
  const touch = useTouch();
  const { photo: shot } = PHOTOS[index] ? { photo: PHOTOS[index] } : GALLERY[0];
  // Where it is in the mosaic's order, which the arrows and the filmstrip step through: the portrait isn't in it.
  const at = GALLERY.findIndex((g) => g.index === index);
  const count = GALLERY.length;
  // Seen before this visit: drawn straight away, without waiting for the pane to rest or fading up.
  const [seen] = useState(() => shownPhotos.has(shot.full));
  const [shown, setShown] = useState(seen);
  // Each step along stands in for the last, so Back still goes straight to the mosaic. Marked as a step, so the next
  // photo fades in rather than flying.
  const step = useCallback(
    (to: number, by: number) => navigate(photoPath(GALLERY[(to + count) % count].index), { replace: true, state: { photoStep: by } }),
    [count, navigate],
  );
  const move = useCallback((by: number) => step((at < 0 ? (by > 0 ? -1 : 0) : at) + by, by), [at, step]);
  // Opened without a cell to fly from, it's pulled in from the right as a piece's title is (`usePieceMotion`), once
  // it's there to show. Stepped to, there's no way, and it just fades.
  const { way, wait } = usePieceMotion();
  const pull = PULL.title;
  const flies = !!from;
  // Only the photo on show answers a touch, not the one going.
  usePhotoGestures(touch && current && !closing, stage, photo, move);

  useEffect(() => {
    if (at < 0) return;
    preload(GALLERY[(at + 1) % count].photo.full);
    preload(GALLERY[(at - 1 + count) % count].photo.full);
  }, [at, count]);

  // Only the photo on show answers the arrows, not the one going.
  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') move(-1);
      else if (e.key === 'ArrowRight') move(1);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, move]);

  // The photo's frame, fitted to the stage at the photo's own shape, so it has its size before the photo's loaded: the
  // preview fills it from the first, and it can fly from the cell before the full photo's in.
  const [fit, setFit] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el || room === null) return;
    const measure = () => {
      const style = getComputedStyle(el);
      const w = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const h = el.clientHeight;
      const fw = Math.max(0, Math.min(w, h * shot.ratio));
      setFit((f) => (f && Math.abs(f.w - fw) < 0.5 ? f : { w: fw, h: fw / shot.ratio }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [room, shot.ratio]);

  // Out of its cell: laid out where it belongs, put over the cell, and let go to fly home on the glass's spring.
  const flown = useRef(false);
  useLayoutEffect(() => {
    const el = frame.current;
    if (!from || !fit || !el || flown.current) return;
    flown.current = true;
    const rest = el.getBoundingClientRect();
    el.style.transformOrigin = '0 0';
    animate(el, { transform: [flip(rest, from), 'translate(0px, 0px) scale(1, 1)'] }, FLIGHT).then(() => {
      el.style.transform = '';
    });
  }, [from, fit]);
  // And back into it, as the glass closes round the cell.
  useLayoutEffect(() => {
    const el = frame.current;
    if (!closing || !el) return;
    photo.current?.style.removeProperty('transform');
    const rest = el.getBoundingClientRect();
    el.style.transformOrigin = '0 0';
    animate(el, { transform: flip(rest, closing) }, FLIGHT_BACK);
  }, [closing]);

  // The filmstrip starts where the last left it, and glides on to centre this photo.
  useLayoutEffect(() => {
    const el = strip.current;
    const thumb = el?.querySelector<HTMLElement>('[aria-current]');
    if (!el || !thumb) return;
    el.scrollLeft = stripLeft;
    const left = thumb.offsetLeft - (el.clientWidth - thumb.offsetWidth) / 2;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left, behavior: flies || reduced ? 'auto' : 'smooth' });
    const keep = () => (stripLeft = el.scrollLeft);
    el.addEventListener('scroll', keep, { passive: true });
    return () => el.removeEventListener('scroll', keep);
  }, [index, flies]);

  const full = (settled || seen || flies) && (
    <img
      ref={photo}
      src={shot.full}
      alt={`Photo ${at + 1} of ${count}`}
      decoding="async"
      draggable={false}
      onLoad={() => {
        setShown(true);
        shownPhotos.add(shot.full);
      }}
      className={`absolute inset-0 h-full w-full object-cover ${shown || (way && !flies) ? 'opacity-100' : 'opacity-0'}`}
      style={{ borderRadius: VIEWER_CORNER, transition: 'opacity 0.45s ease' }}
    />
  );

  return (
    <div ref={root} data-pane-fills="" className="flex flex-col" style={room !== null ? { height: room } : undefined}>
      <h2 {...named} className="sr-only">
        Photo {at + 1} of {count}
      </h2>
      {/* On a touch screen, the photo's room reaches nearly to the glass's sides; zoomed in, the photo is clipped to
          that room, rather than spilling under the head. */}
      <div
        ref={stage}
        className={
          touch
            ? 'relative flex min-h-0 flex-1 touch-none select-none items-center justify-center rounded-[14px] data-[zoomed]:overflow-hidden'
            : 'relative flex min-h-0 flex-1 items-center justify-center px-14'
        }
        style={touch ? { marginInline: `calc(${PHOTO_BLEED}px - ${PANE_PAD.sides})` } : undefined}
      >
        {/* Pulled in from the side when it wasn't opened from a cell; the photo moves on its frame, and zooms on itself. */}
        <motion.div
          className="flex h-full w-full items-center justify-center"
          initial={way && !flies ? { x: way * pull.from, opacity: 0 } : false}
          animate={way && !flies ? { x: shown ? 0 : way * pull.from, opacity: shown ? 1 : 0 } : undefined}
          transition={{
            x: { type: 'spring', ...pull.spring, delay: seen ? wait : 0 },
            opacity: { duration: pull.fade, delay: seen ? wait : 0, ease: 'easeOut' },
          }}
        >
          {fit && (
            <div
              ref={frame}
              className="relative shrink-0 shadow-[0_22px_44px_-20px_rgba(0,0,0,0.45)]"
              style={{ width: fit.w, height: fit.h, borderRadius: VIEWER_CORNER, background: shot.tone }}
            >
              {/* The preview, in hand from the mosaic, until the full photo's in over it. */}
              {!shown && (
                // Decoded already, in the cell it flew from: drawn in the same frame, not a frame or two on.
                <img
                  src={shot.preview}
                  alt=""
                  aria-hidden="true"
                  decoding="sync"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ borderRadius: VIEWER_CORNER }}
                />
              )}
              {full}
            </div>
          )}
        </motion.div>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => move(-1)}
          className={touch ? 'sr-only' : `${STEP_BUTTON} absolute left-0 top-1/2 -translate-y-1/2 transition-opacity duration-150 ${closing ? 'opacity-0' : ''}`}
        >
          <ChevronLeft size={24} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => move(1)}
          className={touch ? 'sr-only' : `${STEP_BUTTON} absolute right-0 top-1/2 -translate-y-1/2 transition-opacity duration-150 ${closing ? 'opacity-0' : ''}`}
        >
          <ChevronRight size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* The filmstrip: every photo at its own shape, the one on show lifted and ringed; each a way to it. */}
      <div
        className={`flex shrink-0 items-center gap-4 transition-opacity duration-150 ${closing ? 'opacity-0' : ''}`}
        style={{ marginTop: STRIP.above }}
      >
        <p className="hidden w-[68px] shrink-0 font-sans text-[11px] uppercase tabular-nums tracking-[0.16em] text-charcoal/75 roomy:block">
          {at >= 0 ? `${at + 1} of ${count}` : ''}
        </p>
        <div
          ref={strip}
          className="flex min-w-0 flex-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ gap: STRIP.gap, paddingInline: 4 }}
        >
          {GALLERY.map(({ photo: p, index: i }, k) => (
            <a
              key={p.preview}
              href={photoPath(i)}
              aria-label={`Photo ${k + 1} of ${count}`}
              aria-current={k === at ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                if (k !== at) step(k, k > at ? 1 : -1);
              }}
              className="relative shrink-0 overflow-hidden opacity-55 outline-offset-2 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-moss aria-[current]:opacity-100 aria-[current]:outline aria-[current]:outline-2 aria-[current]:outline-charcoal"
              style={{ width: STRIP.height * p.ratio, height: STRIP.height, borderRadius: 3, background: p.tone }}
            >
              <img src={p.preview} alt="" draggable={false} decoding="async" className="h-full w-full object-cover" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── About ────────────────────────────────────────────────────── */

const APPROACH = [
  {
    title: 'My approach to the “what”',
    text: "Solve the user's problem. Find the signal in the noise, define the product's core issue, and make sure every design decision is in service of a singular, impactful user experience.",
  },
  {
    title: 'My approach to the “how”',
    text: 'Bridge the gap of user experience with human intuition as guidance and data as my backup. The final output has to be a natural evolution that is as functional as it is beautiful.',
  },
];

/** Me, for About: the portrait among the photos. */
const PORTRAIT = PHOTOS.find(isPortrait);

/**
 * The museum's shelves, cut out of the room: a render on a black wall and a
 * white one, the difference kept as transparency, so only the shelving and
 * what stands on it are left. About 24 KB, so it's kept with the site rather
 * than on R2.
 */
const MUSEUM_SHELVES = '/museum/shelves.webp';

let aboutAsked = false;

/**
 * Start About's own pictures loading, once, the last thing the page does on arrival, so they're in hand when About
 * opens: the portrait and the museum's shelves. Its photos are the gallery's previews (`prefetchPhotos`).
 */
export const prefetchAbout = () => {
  if (aboutAsked) return;
  aboutAsked = true;
  if (PORTRAIT) preloadHeld(PORTRAIT.preview);
  preload(MUSEUM_SHELVES);
};

/**
 * The shelves' edges fade into the banner, as the room runs off both edges of the screen. They're cut out without
 * the room's own shadows, which pool into smudges on the glass; a soft drop shadow, worked out from their outline,
 * stands them off it instead.
 */
const SHELVES_SHADOW = 'drop-shadow-[0_5px_7px_rgba(40,52,20,0.18)]';
const SHELVES_FADE: React.CSSProperties = {
  maskImage: 'linear-gradient(to right, transparent, #000 22%, #000 94%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)',
  WebkitMaskImage: 'linear-gradient(to right, transparent, #000 22%, #000 94%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
};

/**
 * The way to the museum, a banner across the column: its name at the left, an invitation in the headings' face, and
 * its shelves running off to the right. Pointed at, it lifts onto the off-white, and its arrow slides in.
 */
const MuseumBanner: React.FC = () => {
  const touch = useTouch();
  const corner = pictureCorner(useRoomy());
  return (
    // Its corners as a selected work's picture's, smoothed 100%: cut on the card inside it, so the focus ring outside
    // it isn't cut away too.
    <a
      href={MUSEUM}
      className="group relative isolate block h-[clamp(140px,17cqw,210px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
      style={{ borderRadius: corner }}
    >
      <Squircle
        radius={corner}
        smoothing={1}
        className="absolute inset-0 bg-background/35 shadow-[inset_0_0_0_1px_rgba(51,51,51,0.08)] transition-colors duration-300 group-hover:bg-background/75 group-focus-visible:bg-background/75"
      >
        <span className="absolute inset-y-0 right-0 w-[72%] @min-[620px]:w-[66%]" style={SHELVES_FADE}>
          <PaneImage src={MUSEUM_SHELVES} grow={`${SHELVES_SHADOW} group-hover:scale-[1.025]`} />
        </span>
      </Squircle>
      <span className="relative flex h-full flex-col justify-center gap-2.5 px-[clamp(20px,3.2cqw,40px)]">
        <span className={META}>Step inside</span>
        <span className="flex items-center gap-3">
          <span className={`text-[clamp(26px,3.4cqw,44px)] leading-[0.95] ${HEADING}`}>
            My Mind
            <br />
            Museum
          </span>
          <CardArrow size={26} shown={touch} className="mt-1 self-end" />
        </span>
      </span>
    </a>
  );
};

/** On the way here from `/photos` (P, or an old link to the grid): About opens on its photos. */
const usePhotosAsked = () => {
  const { pathname } = useLocation();
  return pathname.replace(/\/+$/, '').toLowerCase() === SECTION_PATHS.photos;
};

/** Where `el` starts down its scroll's content, by layout. */
const topIn = (el: HTMLElement, scroller: HTMLElement) => {
  let top = 0;
  for (let at: HTMLElement | null = el; at && at !== scroller; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
  return top;
};

/** The last address About saw: coming back to the photos from one of them, it stays where the reader left it. */
let aboutLastPath = '';

/**
 * Who I am, at a glance: a picture of me, and beside it a few lines and how I work, the picture as tall as they are;
 * a banner across to the museum; and my photos, all of them, under their heading. Where there isn't the width, one
 * under another, the picture after the words.
 */
/** About's blocks, as it comes in: the picture, the opening lines, the approaches, the museum, the photos' heading. */
const ABOUT_IN = { stagger: 55, rise: 12 };

export const AboutSection: React.FC = () => {
  const roomy = useRoomy();
  const photography = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const headIn = useRevealed(head, still, 0.05);
  const restIn = useRevealed(photography, still, 0.02);
  const photosAsked = usePhotosAsked();
  const { pathname } = useLocation();

  // Opened on its photos: there at once if About's only now opening, or by a glide if it was already open. Not coming
  // back from a photo, though, which finds the grid where it was.
  const opened = useRef(false);
  useEffect(() => {
    const from = aboutLastPath;
    aboutLastPath = pathname;
    const el = photography.current;
    const scroller = el?.closest<HTMLElement>('[data-pane-scroll]');
    const fromPhoto = /^\/photos\/\d+/i.test(from);
    // From a photo it was opened from, About was already where the reader left it; from one opened by its address,
    // it's still at its top, and goes to its photos all the same.
    let frame = 0;
    if (photosAsked && el && scroller && (!fromPhoto || scroller.scrollTop === 0)) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const smooth = opened.current && !reduced;
      // A frame on, once the mosaic's laid out its rows (they wait to know their width), so there's room to go to them.
      frame = requestAnimationFrame(() => {
        // Clear of what floats over the top of the glass: a pane's head (a phone's), or a room's top margin.
        const head = scroller.parentElement?.querySelector('header')?.offsetHeight ?? 0;
        const clear = head ? head + 8 : parseFloat(getComputedStyle(scroller).paddingTop) || 0;
        const top = Math.max(0, topIn(el, scroller) - clear);
        scroller.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
      });
    }
    opened.current = true;
    return () => cancelAnimationFrame(frame);
  }, [pathname, photosAsked]);

  useEffect(prefetchPhotos, []);

  return (
    <div ref={head} className="@container flex flex-col gap-[clamp(40px,7vh,76px)]">
      {/* The picture beside the words, as tall as they are; from 760px across, the two approaches side by side. */}
      <div className="grid gap-5 @min-[620px]:grid-cols-[clamp(180px,27%,300px)_minmax(0,1fr)] @min-[620px]:gap-x-[clamp(24px,3.2cqw,44px)] @min-[620px]:gap-y-[clamp(20px,3vh,30px)]">
        {/* Its corners as a selected work's picture's, smoothed 100%. */}
        {PORTRAIT && (
          <Squircle
            radius={pictureCorner(roomy)}
            smoothing={1}
            className="relative order-last aspect-[5/4] w-full bg-charcoal/5 @min-[620px]:order-none @min-[620px]:row-span-2 @min-[620px]:aspect-auto @min-[620px]:min-h-[220px]"
            style={cascade(0, headIn, ABOUT_IN, still)}
          >
            <span className="absolute inset-0">
              <PaneImage src={PORTRAIT.preview} alt="Aditya Vishwakarma" onError={fallBackToFull(PORTRAIT.full)} grow="" />
            </span>
          </Squircle>
        )}
        <p style={cascade(1, headIn, ABOUT_IN, still)} className="room-lede font-sans text-[16.5px] leading-[1.55] text-charcoal/85 roomy:text-[clamp(17px,1.3vw,20px)] roomy:leading-[1.5]">
          I'm a Bay Area native who grew up in Cupertino. Previously, I was helping marketing teams scale growth via GTM internal tools. My goal in life is
          to make products that real people use, and help the world be a more beautiful and intentional place.
        </p>
        <div style={cascade(2, headIn, ABOUT_IN, still)} className="grid gap-5 @min-[760px]:grid-cols-2 @min-[760px]:gap-x-[clamp(24px,3.2cqw,44px)]">
          {APPROACH.map((a) => (
            <div key={a.title} className="border-t border-charcoal/10 pt-4">
              <h3 className={`text-[18px] leading-tight roomy:text-[clamp(18px,1.4vw,21px)] ${HEADING}`}>{a.title}</h3>
              <p className={`mt-2.5 ${BODY}`}>{a.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={cascade(3, headIn, ABOUT_IN, still)}>
        <MuseumBanner />
      </div>

      <section ref={photography} aria-labelledby="about-photography">
        {/* Its heading, and on the same line, a line about them. */}
        <div style={cascade(0, restIn, ABOUT_IN, still)} className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 border-b border-charcoal/10 pb-4">
          <h2 id="about-photography" className={`text-[clamp(26px,2.4vw,34px)] leading-none ${HEADING}`}>
            Photography
          </h2>
          <p className="font-sans text-[15px] leading-snug text-charcoal/75">— {PHOTOS_CAPTION}</p>
        </div>
        <div className="mt-5">
          <PhotoGrid />
        </div>
      </section>
    </div>
  );
};
