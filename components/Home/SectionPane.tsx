import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { AnimatePresence, motion as motionComponent, useIsPresent, usePresenceData, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Maximize2, X } from 'lucide-react';
import Squircle from '../UI/Squircle';
import CircularScrollIndicator from '../Writing/CircularScrollIndicator';
import FloorPlan from '../Writing/FloorPlan';
import { CARD_SHADOW, FROST_NOISE, GLASS_BACKDROP, GLASS_EDGE, GLASS_TINT } from '../UI/glass';
import { isCompact } from '../../constants';
import { useRoomy } from './touch';

const motion = motionComponent as any;

/**
 * The pane: everything on the site opens in it, over the scene. A section
 * chosen from the nav opens its list, on the glass of the mood board's cards,
 * cut as a squircle at full smoothing, below the nav and as wide as the
 * section needs. Something chosen from a list opens to read, and a list
 * opened out to fill the screen is read the same way: the glass fills the
 * screen inside the margins and thickens to nearly solid, under the same
 * head for everything — Back, and a close.
 *
 * The head floats over what's on the glass, which scrolls up beneath it and
 * blurs away into it.
 *
 * Nothing on the glass is ever laid out again while it changes size. Going
 * between two sizes, the glass starts at once, and what was on it fades held
 * at the width it had. The next is made meanwhile, at the size it will have,
 * and fades in as the glass lands. Between two of a size,
 * the next is made beneath the last as soon as the last starts to go — so
 * however long it takes to make, the last is already on its way — and it
 * comes in as the last has gone, like turning to the next of a stack of
 * notecards.
 */

/** What names the pane: a section's name, or the title of what's open to read. */
export const PANE_TITLE_ID = 'section-pane-title';

/** A list's name, at the pane's head — and a part of a list as distinct as a list of its own. */
export const PANE_TITLE = 'font-heading text-[clamp(28px,2.7vw,40px)] font-normal leading-none tracking-[-0.02em] text-charcoal';

/** How long the glass takes to thicken, as something opens to read, and to thin again. */
export const VEIL_MS = 900;

/** Over the glass's own tint, this makes it 94% solid, light or dark. */
const VEIL = 'var(--glass-veil)';

/** The glass taking a new size, with nothing on it. */
const MOVE_MS = 440;
const MOVE = ['top', 'right', 'bottom', 'left'].map((edge) => `${edge} ${MOVE_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`).join(', ');

/** A card going, in seconds. The next one of a size comes in as it has gone. */
const LEAVE = 0.16;

/** The head: room above it, its one row — as tall as a list's name or a button, whichever is taller — and room below. */
export const HEAD_TOP = 'clamp(20px, 2.4vw, 34px)';
export const HEAD_ROW = 'max(40px, clamp(30px, 3.1vw, 46px))';
export const HEAD_BOTTOM = '16px';

/** The room inside the glass, at its sides and its foot: for what's nested in its corners to reach past. */
export const PANE_PAD = { sides: 'clamp(22px, 2.6vw, 40px)', bottom: 'clamp(24px, 2.8vw, 40px)' };

const CAPTION = 'font-sans text-[15.5px] leading-relaxed text-charcoal/80';

/**
 * A list's rail of its parts, in the glass's right-hand padding: in the
 * middle of it, or 4px in at the least. Its width, as drawn; how far a row
 * lifted out, pointed at or tapped, reaches past the list's edge — a
 * desktop's row, or a phone's selected work (its cards keep to the edge);
 * and the room kept between that and the rail.
 */
const RAIL_RIGHT = `max(4px, calc((${PANE_PAD.sides} - 18px) / 2))`;
export const RAIL = { width: 22, lift: 16, liftCompact: 8, clear: 10 };

/**
 * The room a rail needs at the glass's right beyond the usual padding, for a
 * screen this size, so nothing on the list — not even a row lifted out —
 * reaches under it. Worked out as the CSS does `PANE_PAD.sides` and
 * `RAIL_RIGHT`; where the pane fills the screen (`isCompact`, the other side
 * of `roomy:`) the list has a phone's rows. On a desktop the pane is made
 * this much wider for it; a phone's pane is the screen's width, so there the
 * list gives it up.
 */
export const railRoom = (screenWidth: number, screenHeight: number) => {
  const sides = Math.min(40, Math.max(22, 0.026 * screenWidth));
  const right = Math.max(4, (sides - 18) / 2);
  const reach = isCompact(screenWidth, screenHeight) ? RAIL.liftCompact : RAIL.lift;
  return Math.max(0, Math.ceil(right + RAIL.width + RAIL.clear + reach - sides));
};

/**
 * Whether the pane, and the card on it, have come to rest: the glass slid in
 * and done changing size, and the card come in on it. Until then, what's
 * heavy to draw — its pictures, to be fetched and decoded — waits, so the
 * glass and then the card each have the machine to themselves.
 */
const Settled = createContext(true);
export const usePaneSettled = () => useContext(Settled);

/**
 * How the glass looks under a card, for what's on it to suit: a list's frost; thickened to read on; or a section's
 * room (`SectionRoom.tsx`), its frost as wide as the screen leaves it, beside the column at the left.
 */
export type PaneLook = 'select' | 'view' | 'room';
const Look = createContext<PaneLook>('select');
export const usePaneLook = () => useContext(Look);

/**
 * The height the scroll will have once the glass lands, for a card made while
 * it's still on its way — so a list that fills the glass is laid out for
 * where it's going, once, not again every frame of the move. Null at rest.
 */
const Held = createContext<number | null>(null);
export const usePaneHeld = () => useContext(Held);

/**
 * The way Back and the way home, for a piece that draws its own head (`ownHead`): the same as the pane's head
 * offers.
 */
const Actions = createContext<{ back: () => void; close: () => void }>({ back: () => {}, close: () => {} });
export const usePaneActions = () => useContext(Actions);

/** The glass's corner radius, for what's nested in its corners to sit concentric: its radius less the room between. */
const Radius = createContext(44);
export const usePaneRadius = () => useContext(Radius);

/** A box on the screen, in client pixels: where something was touched, or where it's going back to. */
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A box's rect on the screen, for handing from what was touched to what opens out of it. */
export const rectOf = (el: Element): Rect => {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};

/**
 * How the pane is closing, as it goes, for what's on it to go the same way: into the cell of the photo it showed, for
 * the photo to fly back into as the glass closes round it (`PhotoPiece`); or back into a room's column, for a piece's
 * page to slide back under its column as the column narrows (`WritingLayout`). Null at rest, and when it's going any
 * other way.
 */
export type PaneClose = { rect: Rect } | { column: { from: number; to: number } };
const Closing = createContext<PaneClose | null>(null);
export const usePaneClosing = () => useContext(Closing);

/**
 * A piece opening out of a room's column (`stack` on its card), and closing back into it: the column widens from the
 * room's width to the piece's (`widen`), and then the page comes out from under it to the glass's edge, as a card
 * drawn from the bottom of a stack (`card`), on one curve each, which the pane's clip and the page share, so the
 * page's edge and the glass's travel together. Going back, the page slides under first, then the column narrows.
 */
export const STACK = {
  widen: 0.3,
  card: 0.62,
  widenEase: [0.32, 0.72, 0, 1],
  cardEase: [0.16, 1, 0.3, 1],
  back: { card: 0.36, narrow: 0.22, cardEase: [0.55, 0, 0.75, 0.3], narrowEase: [0.32, 0.72, 0, 1] },
} as const;

/** The corners of what a pane opens out of, and closes back into: a photo's cell in About's mosaic. */
const OPEN_CORNER = 4;
/** The pane's spring: its slide in and out, and now its opening out of what was touched. */
const PANE_SPRING = { type: 'spring', stiffness: 170, damping: 28, mass: 1 };
/** Closing back into a cell: a touch quicker, as a thing put away is. */
const CLOSE_SPRING = { type: 'spring', stiffness: 240, damping: 31, mass: 1 };

/**
 * What a card on glass outside the pane is told, as the pane tells its own: whether it's come to rest, so its
 * pictures can come in, and how the glass under it looks. For a section's room (`SectionRoom.tsx`).
 */
export const PaneFrame: React.FC<{ settled: boolean; look: PaneLook; children: React.ReactNode }> = ({ settled, look, children }) => (
  <Settled.Provider value={settled}>
    <Look.Provider value={look}>{children}</Look.Provider>
  </Settled.Provider>
);

/**
 * For whatever names the pane — a section's name, a piece's title — while
 * it's the one on show: the pane is labelled by it, and the reader's focus
 * goes to it as it arrives.
 */
export const usePaneTitle = () => {
  const current = useIsPresent();
  return current ? { id: PANE_TITLE_ID, 'data-pane-focus': '', tabIndex: -1 } : { tabIndex: -1 };
};

export interface PaneBox {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/** What's on the glass: a section's list, or a piece open to read. */
export interface PaneCard {
  /** Which it is: the pane turns over to another card when this changes. */
  key: string;
  /** How the glass looks: a list's frost, or thickened to read on. */
  look: 'select' | 'view';
  /** A list's name, and a line about it, if it has one. A piece has its own title, in it. */
  title?: string;
  caption?: React.ReactNode;
  /** Whether the head offers the way Back — from a piece, or a list opened out — rather than the list's name. */
  back?: boolean;
  /**
   * A piece that, split in two (`split:`), draws its own Back and Home in its left column and fills the glass edge
   * to edge: the pane's head steps aside, and its room under the head goes. Narrower, the head is as for any card.
   */
  ownHead?: boolean;
  /**
   * A list whose name scrolls away with it, rather than staying at the head:
   * Work, whose name would otherwise stack over its second section's.
   */
  titleScrolls?: boolean;
  /** A plain fade from one to the next, for photos, rather than the notecard's turn. */
  fade?: boolean;
  /**
   * A piece slides across rather than turning, as a page turned or a tile slid: in from the right (1), or from the
   * left (-1), going back to the one before. The one it takes the place of slides out the other way as it comes.
   */
  slide?: 1 | -1;
  /** A list's parts, each marked on its glass with `data-pane-part`: a rail by the scrollbar shows them, and which is in view. */
  parts?: { id: string; label: string }[];
  /** Whether a list can be opened out to fill the screen: only those with plenty to look at. */
  expandable?: boolean;
  /**
   * Where it was touched to open it — a photo's cell: the pane, coming, opens out of that rect rather than sliding in,
   * and what's on it flies from there (`PhotoPiece`). Only for the card a pane opens with.
   */
  open?: Rect;
  /**
   * Opened from a room's list, a piece opens out of the room's column (`STACK`): the column's width in the room and in
   * the piece. Only for the card a pane opens with, a piece split in two.
   */
  stack?: { from: number; to: number };
  node: React.ReactNode;
}

interface Props {
  card: PaneCard;
  box: PaneBox;
  /**
   * Which of the pane's layouts the box is: a list, or something to read. The
   * box changing with it is a move, made with nothing on the glass; changing
   * without it — the window resized — the glass just follows.
   */
  layout: string;
  radius: number;
  /** Beyond the usual padding, the room kept at the right for a list's rail of its parts: `railRoom`, or none. */
  railGutter?: number;
  onExpand: () => void;
  onBack: () => void;
  onClose: () => void;
}

const sameBox = (a: PaneBox, b: PaneBox) => a.top === b.top && a.right === b.right && a.bottom === b.bottom && a.left === b.left;

const buttonLook =
  'flex h-10 items-center justify-center rounded-full border border-charcoal/10 bg-wash/45 text-charcoal/75 transition-colors duration-300 ' +
  'hover:border-charcoal/20 hover:bg-wash/75 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss';

const IconButton: React.FC<{ label: string; onClick: () => void; children: React.ReactNode }> = ({ label, onClick, children }) => (
  <button type="button" onClick={onClick} aria-label={label} title={label} className={`${buttonLook} w-10`}>
    {children}
  </button>
);

const BackButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button type="button" onClick={onClick} className={`${buttonLook} gap-2 pl-3.5 pr-[18px] font-sans text-[12px] font-medium uppercase tracking-[0.16em]`}>
    <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
    Back
  </button>
);

/** A list's name, at the head, on one line. */
const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 {...usePaneTitle()} className={`truncate outline-none ${PANE_TITLE}`}>
    {children}
  </h2>
);

/**
 * A list's name over the list itself: under Back, or, for a name that scrolls
 * away, in the head's row — level with its buttons, and `clear` of them.
 */
const ListTitle: React.FC<{ inRow?: boolean; clear?: number; children: React.ReactNode }> = ({ inRow, clear, children }) => (
  <div className="flex items-center" style={{ minHeight: inRow ? HEAD_ROW : undefined, marginBottom: inRow ? HEAD_BOTTOM : 16, paddingRight: inRow ? clear : undefined }}>
    <h2 {...usePaneTitle()} className={`outline-none ${PANE_TITLE}`}>
      {children}
    </h2>
  </div>
);

/** The head's left: a list's name, or Back — going and coming with what's on the glass. */
const HeadItem: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => (
  <motion.div
    className="col-start-1 row-start-1 flex min-w-0 items-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1, transition: { duration: 0.3, delay, ease: 'easeOut' } }}
    exit={{ opacity: 0, transition: { duration: LEAVE * 0.9, ease: 'easeIn' } }}
  >
    {children}
  </motion.div>
);

/**
 * What's scrolled up under the head blurs away into it, the more the higher
 * it goes: layers of blur, each stronger and nearer the top, and a touch of
 * the glass's tint once anything's under it, so the head always reads.
 * Faded never, only the tint: frosted glass under a fade paints white in
 * Safari.
 */
const BLURS = [
  { blur: 2, mask: 'linear-gradient(to bottom, #000 45%, transparent 100%)' },
  { blur: 6, mask: 'linear-gradient(to bottom, #000 30%, transparent 75%)' },
  { blur: 14, mask: 'linear-gradient(to bottom, #000 15%, transparent 50%)' },
];

const Haze: React.FC<{ tinted: boolean; edge: boolean }> = ({ tinted, edge }) => (
  // Under a head with no name in it, only along the glass's top edge, clear of the name resting below.
  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0" style={{ bottom: edge ? undefined : '-2rem', height: edge ? HEAD_TOP : undefined }}>
    {BLURS.map(({ blur, mask }) => (
      <div
        key={blur}
        className="absolute inset-0"
        style={{ backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, maskImage: mask, WebkitMaskImage: mask }}
      />
    ))}
    <div
      className="absolute inset-0 transition-opacity duration-300"
      style={{ background: 'linear-gradient(to bottom, var(--glass-fade), var(--glass-fade-end))', opacity: tinted ? 1 : 0 }}
    />
  </div>
);

/**
 * One card of what's on the glass. Going, it tips back on its top edge as it
 * fades; coming, it settles flat from just beneath. It only ever tips away
 * and draws in on itself, never out past where it started, so a section that
 * fills the pane exactly never brings up its scrollbar; and once flat it has
 * no transform at all, so anything inside that covers the glass is placed
 * against the glass. A piece slides across instead (`slide`), the one going
 * passing under the one coming.
 */
const turned = (tip: number, scale: number) => `perspective(1400px) rotateX(${tip}deg) scale(${scale})`;
const FLAT = turned(0, 1);
const EXPO_OUT = [0.16, 1, 0.3, 1];

/**
 * A piece's slide: its card only fades, quickly, coming and going (how long the one going takes; how soon after it
 * starts the next comes), and the piece moves its own parts across, its title leading (`usePieceMotion`).
 */
const SLIDE = { come: 0.15, leave: 0.26, gap: 0.1 };

/**
 * How a sliding card's parts are pulled across: the lead (a piece's title, or a photo) first, on a lively spring;
 * the rest a beat behind on a softer one. In from `from` px, out by `out`.
 */
export const PULL = {
  title: { from: 120, out: 80, lag: 0, spring: { visualDuration: 0.5, bounce: 0.32 }, fade: 0.18, leave: 0.18, leaveLag: 0 },
  rest: { from: 72, out: 40, lag: 0.09, spring: { visualDuration: 0.62, bounce: 0.18 }, fade: 0.28, leave: 0.22, leaveLag: 0.05 },
};

/**
 * For a piece whose card slides: the way its parts come in from — the right (1) or the left (-1), or 0 for no slide
 * (reduced motion, or not a piece) — and the wait before they start; and, as it goes, the way the next piece is
 * coming from, so its parts go out the other way (0 if what's next isn't a piece: then they just go with the card).
 */
const Way = createContext<{ way: 0 | 1 | -1; wait: number; stack?: { from: number; to: number } }>({ way: 0, wait: 0 });
const NextWay = createContext<0 | 1 | -1>(0);
export const usePieceMotion = () => ({ ...useContext(Way), next: useContext(NextWay) });

const Notecard: React.FC<{
  delay: number;
  turns: boolean;
  fade?: boolean;
  slide?: 1 | -1;
  /** Simply there: the card a pane opens out of a touched rect with, whose glass's opening is its way in. */
  instant?: boolean;
  /** A piece opening out of a room's column: its parts come in as the column widens and the page comes out. */
  stack?: { from: number; to: number };
  width?: number;
  rest: boolean;
  children: React.ReactNode;
}> = ({ delay, turns, fade, slide, instant, stack, width, rest, children }) => {
  const current = useIsPresent();
  // A photo for a photo: a quick fade across, overlapping a touch, and no turn. A piece slides across instead.
  const slides = turns && !fade && !!slide;
  const tips = turns && !fade && !slide;
  const wait = fade ? Math.min(delay, 0.08) : delay;
  const way = useMemo(() => ({ way: slides ? slide! : (0 as const), wait, stack }), [slides, slide, wait, stack]);
  const card = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  // Its pictures wait for it to have come in: the glass lands, then the card, then what's heavy on it. Not a
  // photo after a photo, though, which is all picture, and is stepped through quickly.
  const [landed, setLanded] = useState(!!fade);
  useEffect(() => {
    if (landed) return;
    const done = window.setTimeout(() => setLanded(true), (wait + 0.32) * 1000);
    return () => window.clearTimeout(done);
    // Timed from when it's made, with the wait it was made with.
  }, []);

  // Going, it's held where the reader left it — at the width it had, too, so a glass changing size never lays it
  // out again — while the pane goes back to the top for the next, and it has no more say in how far the pane
  // scrolls, or how wide.
  useLayoutEffect(() => {
    const el = card.current;
    const block = inner.current;
    const scroller = el?.closest<HTMLElement>('[data-pane-scroll]');
    if (current || !el || !block || !scroller) return;
    const held = scroller.scrollTop;
    const s = el.style;
    block.style.width = `${block.offsetWidth}px`;
    s.height = '0px';
    s.contain = 'layout';
    s.translate = `0 ${-held}px`;
    s.transformOrigin = `50% ${held}px`;
    // Chosen again before it had gone.
    return () => {
      s.height = s.contain = s.translate = s.transformOrigin = '';
      block.style.width = '';
    };
  }, [current]);

  return (
    <motion.div
      ref={card}
      inert={!current}
      className="col-start-1 row-start-1 origin-top"
      // Made at the width it will have while the glass is still on its way there: what reaches past is no scroll's.
      style={width ? { contain: 'layout' } : undefined}
      // A piece's card only fades; its parts slide (`usePieceMotion`), and its labels — hidden, shown, gone — are
      // theirs too. Going, it's the next one's way that says whether they slide out (handed down by the presence,
      // `custom`); going anywhere else, the card just fades, as the glass moves.
      custom={slide}
      variants={{
        hidden: {
          opacity: 0,
          ...(tips && { transform: turned(-10, 0.965) }),
        },
        shown: {
          opacity: 1,
          ...(tips && { transform: FLAT, transitionEnd: { transform: 'none' } }),
          transition: {
            opacity: { duration: fade ? 0.24 : slides ? SLIDE.come : 0.32, delay: wait, ease: 'easeOut' },
            transform: { duration: 0.55, delay: wait, ease: EXPO_OUT },
          },
        },
        gone: (way?: 1 | -1) => {
          const across = slides && !!way;
          // A list making way for a piece or a photo sliding in: it goes out the other way rather than tipping, so the
          // whole move reads as one, sideways.
          const aside = tips && !!way;
          return {
            opacity: 0,
            // From flat, not from no transform: framer would make "none" a transform of zeroes, and scale the card from nothing.
            ...(tips && !aside && { transform: [FLAT, turned(-10, 0.97)] }),
            ...(aside && { transform: ['translateX(0px)', `translateX(${-way * PULL.title.out}px)`] }),
            transition: {
              opacity: { duration: fade ? 0.16 : across || aside ? SLIDE.leave : LEAVE * 0.9, ease: across || aside ? [0.7, 0, 1, 1] : 'easeIn' },
              transform: aside ? { duration: SLIDE.leave, ease: [0.4, 0, 1, 1] } : { duration: LEAVE, ease: 'easeIn' },
            },
          };
        },
      }}
      initial={instant ? false : 'hidden'}
      animate="shown"
      exit="gone"
    >
      <div ref={inner} style={width ? { width } : undefined}>
        <Way.Provider value={way}>
          <Settled.Provider value={rest && landed}>{children}</Settled.Provider>
        </Way.Provider>
      </div>
    </motion.div>
  );
};

/** Where `el` starts down its scroll's content, by layout. */
const offsetIn = (el: HTMLElement, scroller: HTMLElement) => {
  let top = 0;
  for (let at: HTMLElement | null = el; at && at !== scroller; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
  return top;
};

/**
 * A list's parts, by its scrollbar: a line for each, as long as the part is
 * tall, its name set along it, and the one in view darker. So it's plain from
 * the first that there's more below; and each is a way there. A pane stands it
 * in its right-hand padding, under its head; a room (`SectionRoom.tsx`) says
 * where on its glass (`place`).
 */
export const PartsRail: React.FC<{
  scroller: React.RefObject<HTMLDivElement | null>;
  parts: { id: string; label: string }[];
  under: 'edge' | 'head';
  place?: React.CSSProperties;
}> = ({ scroller, parts, under, place }) => {
  const [shape, setShape] = useState<{ sizes: number[]; at: number } | null>(null);
  const tops = useRef<number[]>([]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const read = () => {
      const marks = parts.map((p) => el.querySelector<HTMLElement>(`[data-pane-part="${p.id}"]`));
      if (marks.some((m) => !m)) return setShape(null);
      const at = marks.map((m) => offsetIn(m!, el));
      tops.current = at;
      const sizes = at.map((t, i) => (at[i + 1] ?? el.scrollHeight) - (i === 0 ? 0 : t));
      // In view: the last part whose top has come up past a little above the middle — or, scrolled to the end, the last.
      const line = el.scrollTop + el.clientHeight * 0.45;
      let now = 0;
      at.forEach((t, i) => i > 0 && line >= t && (now = i));
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) now = at.length - 1;
      setShape((s) => (s && s.at === now && s.sizes.every((v, i) => Math.abs(v - sizes[i]) < 1) ? s : { sizes, at: now }));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    const ro = new ResizeObserver(read);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => {
      el.removeEventListener('scroll', read);
      ro.disconnect();
    };
  }, [scroller, parts]);

  const go = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const head = under === 'edge' ? parseFloat(getComputedStyle(el).paddingTop) || 0 : (el.parentElement?.querySelector('header')?.offsetHeight ?? 0);
    el.scrollTo({ top: i === 0 ? 0 : Math.max(0, tops.current[i] - head - 12), behavior: 'smooth' });
  };

  if (!shape) return null;
  return (
    <motion.nav
      aria-label="Parts of this list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.4, delay: 0.2 } }}
      className="absolute z-20 flex flex-col gap-2"
      style={place ?? { right: RAIL_RIGHT, top: `calc(${HEAD_TOP} + ${HEAD_ROW} + 28px)`, bottom: PANE_PAD.bottom }}
    >
      {parts.map((p, i) => {
        const on = shape.at === i;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => go(i)}
            aria-current={on ? 'true' : undefined}
            className="group/part flex min-h-[72px] items-start gap-[5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
            style={{ flexGrow: shape.sizes[i], flexBasis: 0 }}
          >
            <span
              className={`font-sans text-[9.5px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 [writing-mode:vertical-rl] ${
                on ? 'text-charcoal/75' : 'text-charcoal/35 group-hover/part:text-charcoal/60'
              }`}
            >
              {p.label}
            </span>
            <span className={`w-[2px] self-stretch rounded-full transition-colors duration-300 ${on ? 'bg-charcoal/55' : 'bg-charcoal/15 group-hover/part:bg-charcoal/30'}`} />
          </button>
        );
      })}
    </motion.nav>
  );
};

/**
 * How tall a list's glass must be to hold it, for a pane that's only as tall as what's on it (Writing):
 * the list laid out unseen, off the screen, at the width its glass will have, under the same head and inside the
 * same padding. Measured again as the fonts land and the window resizes, so the glass can take its height before
 * it sets off — the list is never laid out again on the glass to find it. Its pictures stay unloaded.
 */
export const PaneMeasure: React.FC<{ width: number; caption?: React.ReactNode; onHeight: (height: number) => void; children: React.ReactNode }> = ({
  width,
  caption,
  onHeight,
  children,
}) => {
  const sheet = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const look = () => onHeight(Math.ceil(el.getBoundingClientRect().height));
    look();
    const ro = new ResizeObserver(look);
    ro.observe(el);
    return () => ro.disconnect();
  }, [onHeight]);
  return (
    <div
      ref={sheet}
      aria-hidden="true"
      inert
      className="pointer-events-none invisible fixed left-[-10000px] top-0"
      style={{ width, paddingTop: HEAD_TOP, paddingInline: PANE_PAD.sides, paddingBottom: PANE_PAD.bottom }}
    >
      <Settled.Provider value={false}>
        <div style={{ height: `calc(${HEAD_ROW} + ${HEAD_BOTTOM})` }} />
        {caption && <p className={`mb-5 ${CAPTION}`}>{caption}</p>}
        {children}
      </Settled.Provider>
    </div>
  );
};

/** The pane clipped to a column at its left, `width` wide: a piece's (or a room's) column, as a piece opens out of it. */
const columnClip = (width: number, box: PaneBox) => `inset(0px ${Math.max(0, window.innerWidth - box.left - box.right - width)}px 0px 0px)`;

/** A rect on the screen as a clip of the pane in `box`: inset from each of its edges, with corners of `round`. */
const insetOf = (r: Rect, box: PaneBox, round: number) => {
  const top = r.y - box.top;
  const left = r.x - box.left;
  const right = window.innerWidth - box.right - (r.x + r.w);
  const bottom = window.innerHeight - box.bottom - (r.y + r.h);
  return `inset(${top}px ${right}px ${bottom}px ${left}px round ${round}px)`;
};

const SectionPane: React.FC<Props> = ({ card, box, layout, radius, railGutter = 0, onExpand, onBack, onClose }) => {
  const pane = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const turns = !useReducedMotion();
  const [, redraw] = useReducer((n: number) => n + 1, 0);

  // What's asked for, and what's on show: a card (or none, between two), and the glass's size. What's on show
  // follows what's asked for a step at a time.
  const asked = useRef({ card, box, layout, railGutter });
  asked.current = { card, box, layout, railGutter };
  const shown = useRef<{ key: string | null; box: PaneBox; layout: string; delay: number; width?: number }>({ key: card.key, box, layout, delay: 0 });
  // Opened out of a touched rect (a photo's cell), or out of a room's column (a piece): its first card is simply
  // there, and the glass opens round it.
  const [opened] = useState(() =>
    turns && (card.open || card.stack) ? { from: card.open, stack: card.stack, key: card.key } : null,
  );
  // Going, the way it closes, if it's closing into something (`custom` on the page's AnimatePresence).
  const present = useIsPresent();
  const closeTo = usePresenceData() as PaneClose | null | undefined;
  const closing = !present && turns && closeTo ? closeTo : null;
  const leaving = useRef(false);
  const moving = useRef(false);
  const moved = useRef(0);
  const frame = useRef(0);
  // Asked for less motion: the glass takes its new size at once.
  const instant = useRef(!turns);
  instant.current = !turns;

  /** How wide what's on the glass will be once the glass is in `box`: inside its sides, a rail's room if it has one, and its scrollbar if any. */
  const widthIn = (b: PaneBox, gutter: number) => {
    const el = scroller.current;
    if (!el) return undefined;
    const side = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return Math.max(0, window.innerWidth - b.left - b.right - 2 * side - gutter - (el.offsetWidth - el.clientWidth));
  };

  /** The card asked for comes on: early, made at its width while the glass is still on its way and fading in as it lands; or now. */
  const arrive = useCallback((early: boolean) => {
    const want = asked.current;
    const now = shown.current;
    if (now.key !== null || !sameBox(want.box, now.box)) return;
    now.layout = want.layout;
    now.key = want.card.key;
    now.width = early ? widthIn(want.box, want.card.parts ? want.railGutter : 0) : undefined;
    // Of a size, the next comes as the last has gone; a piece after a piece, as soon as it's started to, to pass it.
    now.delay = early ? MOVE_MS / 1000 - 0.14 : leaving.current ? (want.card.slide ? SLIDE.gap : LEAVE) : 0;
    redraw();
  }, []);

  const step = useCallback(() => {
    const want = asked.current;
    const now = shown.current;
    // The window resized: the glass follows it at once, with whatever's on it.
    if (want.layout === now.layout && !sameBox(want.box, now.box)) {
      now.box = want.box;
      redraw();
    }
    const sized = sameBox(want.box, now.box);
    const twice = (then: () => void) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => (frame.current = requestAnimationFrame(then)));
    };
    if (now.key !== null) {
      if (now.key === want.card.key && sized) return;
      // What's on show goes.
      now.key = null;
      leaving.current = true;
      redraw();
      // Of a size, the next is made beneath it straight away — two frames on, once the browser has the last one's
      // going in hand and runs it on its own, so making the next can't hold it up.
      if (sized) {
        twice(step);
        return;
      }
    }
    if (!sized) {
      // A new size: the glass sets off at once, while what was on it fades out held at its width.
      now.box = want.box;
      now.layout = want.layout;
      if (instant.current) {
        redraw();
        step();
        return;
      }
      moving.current = true;
      redraw();
      window.clearTimeout(moved.current);
      moved.current = window.setTimeout(() => {
        moving.current = false;
        now.width = undefined;
        redraw();
        step();
      }, MOVE_MS);
      // The next is made meanwhile, at the size it will have — its width held, and the height it fills told it.
      twice(() => arrive(true));
      return;
    }
    if (moving.current) return;
    arrive(false);
  }, [arrive]);

  const gone = useCallback(() => {
    leaving.current = false;
    step();
  }, [step]);

  useLayoutEffect(step, [card.key, box.top, box.right, box.bottom, box.left, layout, step]);
  useEffect(
    () => () => {
      window.clearTimeout(moved.current);
      cancelAnimationFrame(frame.current);
    },
    [],
  );

  // Anything under the head yet: the head takes a touch of tint to stand on.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 4);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const now = shown.current;
  const on = now.key === card.key ? card : null;
  // The glass thickens as soon as something's chosen to read, while the list goes and it takes its new size.
  const reading = card.look === 'view';
  const expands = card.look === 'select' && !!card.expandable;
  // What the list has of the glass's right beyond the usual padding: a rail's room, if it has one.
  const gutter = on?.parts ? railGutter : 0;
  // A name in the head's row keeps clear of its buttons — 40px each, 8px apart, and 16px of room — which sit in the
  // usual padding, so a rail's room is already part of the way.
  const titleClear = Math.max(0, (expands ? 88 : 40) + 16 - gutter);
  // A piece's progress: on a desktop or a tablet, its floor plan at the glass's right; on a phone, the ring.
  const roomy = useRoomy();
  const isPiece = (c: PaneCard | null) => c?.look === 'view' && !c.title;
  // The plan stands in for the scrollbar as soon as a piece is chosen, so the piece is made at the width it keeps.
  const plan = roomy && isPiece(card);

  const actions = useMemo(() => ({ back: onBack, close: onClose }), [onBack, onClose]);
  // How tall the glass is, or will be once it lands: for a piece's column that's as tall as the glass.
  const paneHeight = window.innerHeight - now.box.top - now.box.bottom;

  // A new card on show: start it from the top, and take the reader's focus to what names it.
  useLayoutEffect(() => {
    if (!on) return;
    scroller.current?.scrollTo({ top: 0 });
    pane.current?.querySelector<HTMLElement>('[data-pane-focus]')?.focus({ preventScroll: true });
  }, [on?.key]);

  return (
    <motion.section
      ref={pane}
      role="dialog"
      aria-modal="false"
      aria-labelledby={PANE_TITLE_ID}
      // Slid, never faded: frosted glass under a fade paints white in Safari until the fade lands.
      // The whole transform, not `x`: framer hands that to the browser, which slides it off the
      // main thread, so the scene's frames and React's work can't hold it up.
      // Opened out of a touched rect, it's clipped to that rect and opens round it, its corners from the cell's to its
      // own; and closes back into one the same way. Clipped, never faded, so the frost holds.
      variants={{
        hidden: opened?.stack
          ? { clipPath: columnClip(opened.stack.from, now.box) }
          : opened?.from
            ? { clipPath: insetOf(opened.from, now.box, OPEN_CORNER) }
            : { transform: 'translateX(112%)' },
        shown: opened?.stack
          ? {
              clipPath: [columnClip(opened.stack.from, now.box), columnClip(opened.stack.to, now.box), 'inset(0px 0px 0px 0px)'],
              transitionEnd: { clipPath: 'none' },
              transition: {
                duration: STACK.widen + STACK.card,
                times: [0, STACK.widen / (STACK.widen + STACK.card), 1],
                ease: [STACK.widenEase, STACK.cardEase],
              },
            }
          : opened?.from
            ? { clipPath: `inset(0px 0px 0px 0px round ${radius}px)`, transitionEnd: { clipPath: 'none' }, transition: PANE_SPRING }
            : { transform: 'translateX(0%)', transition: PANE_SPRING },
        gone: (to?: PaneClose | null) =>
          to && turns && 'column' in to
            ? {
                clipPath: ['inset(0px 0px 0px 0px)', columnClip(to.column.to, now.box), columnClip(to.column.from, now.box)],
                // Closed, it stays closed until it's taken away: never a frame of the whole pane between the two.
                transitionEnd: { clipPath: columnClip(to.column.from, now.box), visibility: 'hidden' },
                transition: {
                  duration: STACK.back.card + STACK.back.narrow,
                  times: [0, STACK.back.card / (STACK.back.card + STACK.back.narrow), 1],
                  ease: [STACK.back.cardEase, STACK.back.narrowEase],
                },
              }
            : to && turns && 'rect' in to
              ? {
                  clipPath: [`inset(0px 0px 0px 0px round ${radius}px)`, insetOf(to.rect, now.box, OPEN_CORNER)],
                  transitionEnd: { clipPath: insetOf(to.rect, now.box, OPEN_CORNER), visibility: 'hidden' },
                  transition: CLOSE_SPRING,
                }
              : { transform: 'translateX(112%)', transition: PANE_SPRING },
      }}
      initial="hidden"
      animate="shown"
      exit="gone"
      onAnimationComplete={() => setSettled(true)}
      className="fixed z-40"
      style={{ top: now.box.top, right: now.box.right, bottom: now.box.bottom, left: now.box.left, transition: moving.current ? MOVE : undefined }}
    >
      <Squircle
        radius={radius}
        smoothing={1}
        shadow={CARD_SHADOW}
        wrapperClassName="h-full w-full"
        className="relative h-full w-full"
        style={{ background: GLASS_TINT, backdropFilter: GLASS_BACKDROP, WebkitBackdropFilter: GLASS_BACKDROP, boxShadow: GLASS_EDGE }}
      >
        {/* The glass's own layers, under all that's on it: a tint thickening to read on — never a fade of the glass,
            see above — and its grain. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: VEIL, opacity: reading ? 1 : 0, transition: `opacity ${VEIL_MS}ms cubic-bezier(0.4, 0, 0.2, 1)` }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: FROST_NOISE, opacity: 0.07, mixBlendMode: 'overlay' }} />

        {/* The scroll runs the glass's full height, so what's on it scrolls up beneath the head. Each card starts below
            the head's row on its own — or level with it, for a name that scrolls — so turning from one to another never
            moves the one going. */}
        <div
          ref={scroller}
          data-pane-scroll=""
          // A list with a rail by its scrollbar has no scrollbar: the rail says where the reader is, and is a way about.
          // Nor does a piece with its plan, which says so too.
          data-rail={on?.parts || plan ? '' : undefined}
          // Never across: a piece sliding in from the right reaches past the glass for a moment.
          className="pane-scroll absolute inset-0 overflow-y-auto overflow-x-hidden"
          style={{
            overscrollBehavior: 'contain',
            paddingTop: HEAD_TOP,
            paddingLeft: PANE_PAD.sides,
            // A list with a rail: room kept for it, so nothing on the list reaches under it.
            paddingRight: gutter ? `calc(${PANE_PAD.sides} + ${gutter}px)` : PANE_PAD.sides,
            paddingBottom: PANE_PAD.bottom,
            ['--pane-h' as string]: `${paneHeight}px`,
          }}
        >
          {/* One cell for both cards, the one going and the one coming, as they overlap. */}
          <div className="grid grid-cols-[minmax(0,1fr)]">
            <NextWay.Provider value={turns ? card.slide ?? 0 : 0}>
            {/* The first card is simply there as the pane comes — but opening out of a room's column, its parts make their
                own way in (`WritingLayout`), so they're let. */}
            <AnimatePresence initial={!!opened?.stack} custom={card.slide} onExitComplete={gone}>
              {on && (
                <Notecard
                  key={on.key}
                  delay={now.delay}
                  turns={turns}
                  fade={on.fade}
                  slide={on.slide}
                  instant={opened?.key === on.key}
                  stack={opened?.key === on.key ? opened.stack : undefined}
                  width={now.width}
                  rest={settled && !moving.current}
                >
                  <Actions.Provider value={actions}>
                  <Closing.Provider value={closing}>
                  <Held.Provider value={now.width !== undefined ? window.innerHeight - now.box.top - now.box.bottom : null}>
                    <Look.Provider value={on.look}>
                      <Radius.Provider value={radius}>
                        {on.titleScrolls && !on.back ? (
                          on.title && (
                            <ListTitle inRow clear={titleClear}>
                              {on.title}
                            </ListTitle>
                          )
                        ) : (
                          <div aria-hidden="true" className={on.ownHead ? 'split:hidden' : undefined} style={{ height: `calc(${HEAD_ROW} + ${HEAD_BOTTOM})` }} />
                        )}
                        {/* With Back at the head, a list's name heads the list itself; its line about it is the list's first. */}
                        {on.back && on.title && <ListTitle>{on.title}</ListTitle>}
                        {on.caption && <p className={`mb-5 ${CAPTION}`}>{on.caption}</p>}
                        {on.node}
                      </Radius.Provider>
                    </Look.Provider>
                  </Held.Provider>
                  </Closing.Provider>
                  </Actions.Provider>
                </Notecard>
              )}
            </AnimatePresence>
            </NextWay.Provider>
          </div>
        </div>

        {/* A piece that draws its own head has it step aside, split in two: as soon as it's chosen, so it never shows
            over the piece coming in, and back as soon as something else is. */}
        <header
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 transition-[opacity,visibility] duration-300 [&_button]:pointer-events-auto ${
            card.ownHead ? 'split:invisible split:opacity-0' : ''
          }`}
          style={{ paddingTop: HEAD_TOP, paddingBottom: HEAD_BOTTOM, paddingInline: PANE_PAD.sides }}
        >
          <Haze tinted={scrolled} edge={!!on?.titleScrolls && !on.back} />
          <div className="relative flex items-center justify-between gap-6" style={{ height: HEAD_ROW }}>
            <div className="grid min-w-0 flex-1">
              <AnimatePresence initial={false}>
                {on && !(on.titleScrolls && !on.back) && (
                  <HeadItem key={on.key} delay={now.delay}>
                    {on.back ? <BackButton onClick={onBack} /> : <Title>{on.title}</Title>}
                  </HeadItem>
                )}
              </AnimatePresence>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {expands && (
                <IconButton label="Fill the screen" onClick={onExpand}>
                  <Maximize2 size={17} strokeWidth={1.75} />
                </IconButton>
              )}
              <IconButton label="Close" onClick={onClose}>
                <X size={19} strokeWidth={1.75} />
              </IconButton>
            </div>
          </div>
        </header>

        {isPiece(on) &&
          (roomy ? (
            // Where a list's rail stands.
            <FloorPlan
              key={on!.key}
              scroller={scroller}
              style={{ right: RAIL_RIGHT, top: `calc(${HEAD_TOP} + ${HEAD_ROW} + 28px)`, bottom: PANE_PAD.bottom }}
            />
          ) : (
            <CircularScrollIndicator key={on!.key} scroller={scroller} />
          ))}
        {on?.parts && <PartsRail key={on.key} scroller={scroller} parts={on.parts} under={on.titleScrolls && !on.back ? 'edge' : 'head'} />}
      </Squircle>
    </motion.section>
  );
};

export default SectionPane;
