import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion as motionComponent, useIsPresent, useMotionValue, useReducedMotion } from 'framer-motion';
import { Settings } from 'lucide-react';
import type { NavItem } from '../Layout/Navbar';
import { FROST_NOISE, GLASS_BACKDROP, GLASS_EDGE, GLASS_TINT, pillGlassStyle } from '../UI/glass';
import { squirclePath } from '../UI/Squircle';
import { PANE_TITLE, PaneFrame } from './SectionPane';
import type { Insets } from './safeArea';
import type { Season } from '../Maple/mapleConfig';
import { toggleTheme, useTheme } from './theme';

const motion = motionComponent as any;

/**
 * A section's room, on a desktop or a tablet (`roomy`): the section opens across the whole screen rather than on a
 * pane beside the tree, laid out as a piece is (`WritingLayout`), in two.
 *
 * - **The column, at the left** (`roomColumn`, 360px on a laptop): Home, then the sections' names, large, the open one
 *   in ink, stepped in, catching the light as it's chosen, a dot at the column's edge beside it; below them, the scene
 *   itself, the tree standing small on its knoll and swaying, seen through a thin tint (`--room-col-tint-*`,
 *   home.css); at the foot the controls, and the maker's mark beside them.
 * - **The glass, at the right**: the pane's frost, as wide as the column leaves, and what's on it scrolling at a width
 *   that reads (`.room-flow`, home.css).
 *
 * The column and the glass stay put between sections: going from one to another shuffles the next section's card in
 * over the last, as notecards are (`SHUFFLE`), and changes which name is lit, never the glass's size, nor the camera. The scene's
 * camera draws back as the room opens, so the tree stands in the column (`treePlace`), its trunk sturdier, nothing
 * carried on the wind (`calm` on `MapleScene`).
 */

/* ─── Its measures, shared with the scene's camera (HomeHero.tsx) ─── */

/** The column's width: about a quarter of the screen, 260–400px — 363px on a laptop (1512px). */
export const roomColumn = (width: number) => Math.round(Math.min(400, Math.max(260, 0.24 * width)));
/** Above the names, and above what's on the glass, so the first of each start level: by the screen's height. */
const roomTop = (height: number) => Math.round(Math.min(44, Math.max(28, 0.042 * height)));
/** The names' size: as large as the column's width allows, and the screen's height, 34–64px (53px on a laptop). */
const roomNameSize = (column: number, height: number) => Math.min(64, Math.max(34, Math.min(0.16 * column, 0.062 * height)));
/** The names' leading, and the room between them, in ems (home.css): one name to the next is 1.28em. */
const NAME = { line: 1.1, gap: 0.18 };
/**
 * At the column's foot, from the bottom: its padding, the row of the controls' button and the maker's mark beside
 * it, and the room the tree's foot keeps above them.
 */
const FOOT = { pad: 24, row: 36, clear: 18 };
/**
 * The tree: how much of the column's width its crown fills, how tall it stands for its crown's width (in the room's
 * shot), and the least room between it and the last of the names.
 */
const TREE = { fill: 0.68, tall: 1.05, clear: 36 };

/**
 * Where the tree is to stand in the room, for the scene's camera (`TreePlace` in MapleScene.tsx): its crown over the
 * column's middle, as wide as `TREE.fill` of the column, or less where the names leave less height; its foot just
 * above the caption, on the knoll.
 */
export const treePlace = (width: number, height: number, safe: Insets, names: number) => {
  const column = roomColumn(width);
  const size = roomNameSize(column, height);
  // Home, then the sections' names.
  const rows = names + 1;
  const below = roomTop(height) + safe.top + size * (rows * NAME.line + (rows - 1) * NAME.gap);
  const foot = height - safe.bottom - (FOOT.pad + FOOT.row + FOOT.clear);
  const crown = Math.max(64, Math.min(TREE.fill * column, (foot - below - TREE.clear) / TREE.tall));
  return { centre: (safe.left + column / 2) / width, foot: foot / height, width: crown / width };
};

/** The maker's mark, beside the controls at the column's foot: who made the site, and where, this year. */
const MARK = { by: 'Designed by Aditya.', where: `California ${new Date().getFullYear()}` };

/** The dot at the column's right edge, level with the open name: its size, and how far in from the edge it sits. */
const DOT = { size: 6, inset: 14 };

/**
 * The glass's left corners: a section pane's own, 44px, smoothed 100%, so it reads as a sheet laid over the column
 * rather than a wall beside it. Its right corners are off past the screen's edge.
 */
const SHEET_CORNER = 44;

/**
 * The glass's outline, cut as a squircle at its left corners only: the path is laid out wider than the glass by its
 * corners' reach, so its right corners fall where there's nothing to cut. Until it's measured, the glass's own
 * rounding stands in.
 */
const useSheetCut = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState<string>();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w && h) setCut(`path('${squirclePath(w + 4 * SHEET_CORNER, h, SHEET_CORNER, 1)}')`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, cut };
};

/* ─── Motion ─── */

const EXPO_OUT = [0.16, 1, 0.3, 1];
/** The glass slides in from the right and out again, on the pane's spring: frosted glass is moved, never faded. */
const GLASS = {
  hidden: { transform: 'translateX(100%)' },
  shown: { transform: 'translateX(0%)', transition: { type: 'spring', stiffness: 170, damping: 28, mass: 1 } },
  gone: { transform: 'translateX(100%)', transition: { type: 'spring', stiffness: 220, damping: 32, mass: 1 } },
};
/** The column's tint and its foot come up as the glass slides in, and go quickly. Nothing frosted, so they may fade. */
const FADE = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.5, delay: 0.15, ease: 'easeOut' } },
  gone: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};
/** Each name slides in from the left a beat after the one above it, as the sections' stack does beside a pane. */
const nameIn = (i: number) => ({
  hidden: { opacity: 0, transform: 'translateX(-28px)' },
  shown: {
    opacity: 1,
    transform: 'translateX(0px)',
    transitionEnd: { transform: 'none' },
    transition: { duration: 0.72, delay: 0.22 + i * 0.055, ease: EXPO_OUT },
  },
  gone: { opacity: 0, transition: { duration: 0.16, ease: 'easeIn' } },
});
/** The open name that flew in from the stack: already in its place, seen as the flyer lands; it goes as the others do. */
const NAME_LANDING = {
  hidden: { opacity: 1 },
  shown: { opacity: 1 },
  gone: { opacity: 0, transition: { duration: 0.16, ease: 'easeIn' } },
};
/**
 * From one section to the next the cards shuffle, as notecards do: the one on the glass shuffles out and the next
 * shuffles in over it, each a card of its own. Going down the column (About to Work) the last slips up and away,
 * tipping a little, quickening as it goes, and the next comes up from below, tipped the other way, straightening as
 * it lands on a spring, a beat behind; going up, the other way. The next is the top card, its shadow falling on the
 * last as it passes. Glass moved, never faded.
 */
const SHUFFLE = {
  /** How far each card travels, in its own heights: past the screen's edge, tipped and shadow and all. */
  reach: 1.1,
  /** How far each tips, in degrees. */
  tip: 3,
  out: { duration: 0.42, ease: [0.45, 0, 0.8, 0.4] as [number, number, number, number] },
  in: { type: 'spring' as const, stiffness: 210, damping: 28, mass: 1, delay: 0.05 },
};
/** How a card comes and goes: the way down the column it went (1 down, -1 up, 0 neither), and whether it shuffles. */
interface SheetWay {
  dir: number;
  shuffle: boolean;
}
const shuffled = (dir: number, sign: 1 | -1) => {
  const way = (dir || 1) * sign;
  return `translateY(${way * SHUFFLE.reach * 100}%) rotate(${way * SHUFFLE.tip}deg)`;
};
const SHEET = {
  hidden: ({ dir, shuffle }: SheetWay) => (shuffle ? { transform: shuffled(dir, 1) } : {}),
  shown: ({ shuffle }: SheetWay) =>
    shuffle ? { transform: 'translateY(0%) rotate(0deg)', transitionEnd: { transform: 'none' }, transition: SHUFFLE.in } : {},
  gone: ({ dir, shuffle }: SheetWay) =>
    shuffle ? { transform: shuffled(dir, -1), transition: SHUFFLE.out } : { transform: 'none', transition: { duration: 0 } },
};

/**
 * What's on a card: the room's first page rises in as the glass lands; a page shuffled in is simply on its card.
 * Settled once, as it's made: a way in changed under it would put it back where that way starts.
 */
interface PageWay {
  wait: number;
  rise: boolean;
}
const PAGE = {
  hidden: ({ rise }: PageWay) => (rise ? { opacity: 0, transform: 'translateY(14px)' } : {}),
  shown: ({ wait, rise }: PageWay) =>
    rise
      ? {
          opacity: 1,
          transform: 'translateY(0px)',
          transitionEnd: { transform: 'none' },
          transition: { opacity: { duration: 0.32, delay: wait, ease: 'easeOut' }, transform: { duration: 0.55, delay: wait, ease: EXPO_OUT } },
        }
      : {},
};
/** The dot comes up as the names land, and goes as they do; it glides from name to name on a quick spring. */
const DOT_FADE = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.4, delay: 0.55, ease: 'easeOut' } },
  gone: { opacity: 0, transition: { duration: 0.16, ease: 'easeIn' } },
};
const DOT_SPRING = { type: 'spring' as const, stiffness: 380, damping: 34, mass: 1 };
/** The first page waits for the glass to be most of the way in; a page after a page, only for the last to go. */
const FIRST_WAIT = 0.3;

/* ─── The controls ─── */

/** The controls' glass: a round button closed, and open, a panel grown out of it, the button still at its corner. */
const PANEL = { button: 36, width: 224, height: 124, pad: 6, row: 34, corner: 18 };
/** The glass growing and folding: a spring with a little life in it, as a menu grown from its button has. */
const PANEL_SPRING = { type: 'spring', stiffness: 430, damping: 34, mass: 0.9 } as const;

/**
 * A choice of two, as Control Centre draws one: both on one strip, the chosen one on a white pill that slides between
 * them. Arrow keys move the choice, as a radio group's do.
 */
const Segmented = <T extends string>({
  label,
  options,
  value,
  onChange,
  id,
  first,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  id: string;
  first?: React.Ref<HTMLButtonElement>;
}) => {
  const choose = (next: T) => next !== value && onChange(next);
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="relative grid grid-cols-2 rounded-full bg-charcoal/[0.07] p-[3px] dark:bg-paper/10"
      style={{ height: PANEL.row }}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const at = options.findIndex((o) => o.value === value);
        const next = options[(at + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length];
        choose(next.value);
        (e.currentTarget.querySelector(`[data-value="${next.value}"]`) as HTMLElement | null)?.focus();
      }}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={on ? first : undefined}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            data-value={o.value}
            onClick={() => choose(o.value)}
            className={`relative z-0 rounded-full font-sans text-[12.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-moss ${
              on ? 'text-ink' : 'text-charcoal/70 hover:text-charcoal dark:text-paper/75 dark:hover:text-paper'
            }`}
          >
            {on && (
              <motion.span
                layoutId={`${id}-on`}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_1px_2px_rgba(0,0,0,0.08),0_3px_10px_-3px_rgba(0,0,0,0.16)]"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
};

/**
 * The page's controls in a room, at the column's foot: a cog on the nav's glass. Pressed, the glass itself grows out
 * of the button into a panel — up and out, the cog keeping its corner, turned a quarter — and the choices fade up on
 * it once it's grown: the season, and the look, each a choice of two that shows where things stand. No gust: the air's
 * still here. It folds back into the button the same way. One piece of glass throughout, which grows and folds, never
 * fades; nothing on it is laid out while it moves (its rows are laid out at the panel's width, and only shown once
 * it's there).
 */
const RoomControls: React.FC<{ season: Season; onSeason: (season: Season) => void }> = ({ season, onSeason }) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const reduced = !!useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const cog = useRef<HTMLButtonElement>(null);
  const firstChoice = useRef<HTMLButtonElement>(null);

  // A press anywhere else, or Escape, folds it: Escape before anything else hears it, so it doesn't also go home.
  useEffect(() => {
    if (!open) return;
    const elsewhere = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      setOpen(false);
      cog.current?.focus({ preventScroll: true });
    };
    window.addEventListener('pointerdown', elsewhere);
    window.addEventListener('keydown', key, true);
    return () => {
      window.removeEventListener('pointerdown', elsewhere);
      window.removeEventListener('keydown', key, true);
    };
  }, [open]);

  return (
    <div ref={root} className="room-controls relative shrink-0" style={{ width: PANEL.button, height: PANEL.button }}>
      <motion.div
        role="group"
        aria-label="Controls"
        className="absolute bottom-0 left-0 overflow-hidden font-sans text-charcoal dark:text-paper"
        style={pillGlassStyle}
        initial={false}
        animate={
          open
            ? { width: PANEL.width, height: PANEL.height, borderRadius: PANEL.corner }
            : { width: PANEL.button, height: PANEL.button, borderRadius: PANEL.button / 2 }
        }
        transition={reduced ? { duration: 0 } : PANEL_SPRING}
      >
        {/* The choices, laid out at the panel's own width and pinned to its top, so the glass growing never lays them
            out again: they're only shown once it's grown, and go before it folds. */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="absolute left-0 top-0 flex flex-col"
              style={{ width: PANEL.width, padding: PANEL.pad, gap: PANEL.pad }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2, delay: reduced ? 0 : 0.12 } }}
              exit={{ opacity: 0, transition: { duration: 0.08 } }}
              onAnimationComplete={(def: { opacity?: number }) => def?.opacity === 1 && firstChoice.current?.focus({ preventScroll: true })}
            >
              <Segmented
                id="room-season"
                label="Season"
                value={season}
                onChange={onSeason}
                first={firstChoice}
                options={[
                  { value: 'summer', label: 'Summer' },
                  { value: 'autumn', label: 'Autumn' },
                ]}
              />
              <Segmented
                id="room-look"
                label="Look"
                value={theme === 'dark' ? 'night' : 'day'}
                onChange={(look) => (look === 'night') !== (theme === 'dark') && toggleTheme()}
                options={[
                  { value: 'day', label: 'Day' },
                  { value: 'night', label: 'Night' },
                ]}
              />
            </motion.div>
          )}
        </AnimatePresence>
        {/* The button, at the panel's lower-left corner throughout. */}
        <button
          ref={cog}
          type="button"
          aria-label={open ? 'Close controls' : 'Controls'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="group absolute bottom-0 left-0 flex items-center justify-center rounded-full text-charcoal/70 transition-colors duration-300 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss aria-expanded:text-charcoal dark:text-paper/80 dark:hover:text-paper"
          style={{ width: PANEL.button, height: PANEL.button }}
        >
          <Settings
            size={17}
            strokeWidth={1.6}
            className="transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.25,1)] group-hover:rotate-45 group-aria-expanded:rotate-90"
          />
        </button>
      </motion.div>
    </div>
  );
};

/* ─── The glass's edges ─── */

/**
 * Whether what's on the glass has gone up past its top, and whether there's more below its foot, for the edges to
 * dissolve (`.edge-scroll`, home.css): on the scroller itself, written only as they change.
 */
const useEdges = (scroller: React.RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const mark = (name: string, on: boolean) => {
      if (on !== el.hasAttribute(name)) el.toggleAttribute(name, on);
    };
    const look = () => {
      mark('data-scrolled', el.scrollTop > 4);
      mark('data-more', el.scrollTop + el.clientHeight < el.scrollHeight - 4);
    };
    look();
    el.addEventListener('scroll', look, { passive: true });
    // As a page comes in, and its pictures land, how much there is changes too: each page is watched as it arrives.
    const ro = new ResizeObserver(look);
    ro.observe(el);
    const watch = () => {
      for (const flow of el.querySelectorAll('.room-flow')) ro.observe(flow);
      look();
    };
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(el, { childList: true });
    return () => {
      el.removeEventListener('scroll', look);
      ro.disconnect();
      mo.disconnect();
    };
  }, [scroller]);
};

/* ─── The room ─── */

/** What's on the glass: a section's list, with its name and a line about it if it has them. */
export interface RoomCard {
  key: string;
  title?: string;
  caption?: React.ReactNode;
  node: React.ReactNode;
}

const CAPTION = 'font-sans text-[15.5px] leading-relaxed text-charcoal/80';

/**
 * One section's page on its card. Its pictures come in once the glass has landed and it has come in itself
 * (`PaneFrame`), as a pane's do.
 */
const RoomPage: React.FC<{ card: RoomCard; wait: number; rise: boolean; landed: boolean }> = ({ card, wait, rise, landed }) => {
  const [way] = useState<PageWay>(() => ({ wait, rise }));
  const [inPlace, setInPlace] = useState(false);
  useEffect(() => {
    const done = window.setTimeout(() => setInPlace(true), (way.wait + 0.32) * 1000);
    return () => window.clearTimeout(done);
    // Timed from when it's made, with the wait it was made with.
  }, []);
  return (
    <motion.div className="room-flow" variants={PAGE} custom={way} initial="hidden" animate="shown">
      <PaneFrame settled={landed && inPlace} look="room">
        {card.title && <h2 className={`room-title mb-4 ${PANE_TITLE}`}>{card.title}</h2>}
        {card.caption && <p className={`mb-5 ${CAPTION}`}>{card.caption}</p>}
        {card.node}
      </PaneFrame>
    </motion.div>
  );
};

/**
 * A section's card: the pane's frost, its left corners rounded, its shadow on the column, and its page scrolling on
 * it, at its top as it comes. Each section has its own, so one can shuffle out as the next shuffles in; the one on
 * its way out keeps its page where it was read to, under the next, and can't be pressed.
 */
const RoomSheet: React.FC<{
  card: RoomCard;
  wait: number;
  dir: number;
  shuffle: boolean;
  /** Its page rises in: the room's first, as the glass lands. */
  rise: boolean;
  landed: boolean;
  top: number;
  height: number;
  safe: Insets;
  /** Its scroll, while it's the card on the glass: the open name, pressed, takes it back to its top. */
  onScroller: (el: HTMLDivElement | null) => void;
}> = ({ card, wait, dir, shuffle, rise, landed, top, height, safe, onScroller }) => {
  const present = useIsPresent();
  const [way] = useState<SheetWay>(() => ({ dir, shuffle }));
  const scroller = useRef<HTMLDivElement>(null);
  useEdges(scroller);
  const sheet = useSheetCut();
  useLayoutEffect(() => {
    if (present) onScroller(scroller.current);
  }, [present, onScroller]);
  return (
    <motion.div
      className="room-sheet absolute inset-0"
      variants={SHEET}
      custom={way}
      initial="hidden"
      animate="shown"
      exit="gone"
      inert={!present}
      style={{ zIndex: present ? 2 : 1 }}
    >
      <div
        ref={sheet.ref}
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: `${SHEET_CORNER}px 0 0 ${SHEET_CORNER}px`,
          clipPath: sheet.cut,
          WebkitClipPath: sheet.cut,
          background: GLASS_TINT,
          backdropFilter: GLASS_BACKDROP,
          WebkitBackdropFilter: GLASS_BACKDROP,
          boxShadow: GLASS_EDGE,
        }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: FROST_NOISE, opacity: 0.07, mixBlendMode: 'overlay' }} />
        <div
          ref={scroller}
          data-pane-scroll=""
          className="pane-scroll edge-scroll absolute inset-0 overflow-y-auto overflow-x-hidden"
          style={{
            overscrollBehavior: 'contain',
            paddingTop: top + safe.top,
            paddingRight: safe.right,
            paddingBottom: 96 + safe.bottom,
            ['--pane-h' as string]: `${height}px`,
          }}
        >
          <RoomPage card={card} wait={wait} rise={rise} landed={landed} />
        </div>
      </div>
    </motion.div>
  );
};

interface Props {
  items: NavItem[];
  /** The open section: its name is lit. */
  active: string;
  onSelect: (id: string) => void;
  /** About to be chosen (pointed at, or focused), so what it opens can start loading. */
  onIntent?: (id: string) => void;
  onHome: () => void;
  season: Season;
  onSeason: (season: Season) => void;
  card: RoomCard;
  /** Covered by a piece or a photo open over it: not drawn, so the frost over it has only the scene to blur. */
  covered: boolean;
  /** Opened under a piece or a photo (its address, followed from elsewhere): it's simply there, under it. */
  under: boolean;
  /**
   * The open section's name, flying in from the home page's stack (NameFlight.tsx): it's in its place from the first,
   * unseen, for the flyer to land on, and shown as it lands.
   */
  flying?: boolean;
  /**
   * A piece opening out of the column over it: Home, the names, the dot and the maker's mark fade from under the
   * piece's widening grey, and the controls step out of sight; and they come back as it narrows again, going back to
   * the room.
   */
  receding?: boolean;
  width: number;
  height: number;
  safe: Insets;
}

const SectionRoom: React.FC<Props> = ({
  items,
  active,
  onSelect,
  onIntent,
  onHome,
  season,
  onSeason,
  card,
  covered,
  under,
  flying = false,
  receding = false,
  width,
  height,
  safe,
}) => {
  const reduced = !!useReducedMotion();
  // Asked for less motion, or opened under something read: no way in, it's simply there.
  const [still] = useState(() => reduced || under);
  const column = roomColumn(width);
  const top = roomTop(height);
  // The scroll of the card on the glass now (`RoomSheet`).
  const scroller = useRef<HTMLDivElement | null>(null);
  const setScroller = useCallback((el: HTMLDivElement | null) => {
    scroller.current = el;
  }, []);
  // The glass slid in: from here a page's pictures may come in.
  const [landed, setLanded] = useState(!!still);
  // The first page waits for the glass; every one after, only for the one before to go (`mode="wait"`).
  const first = useRef(true);
  const wait = first.current && !still ? FIRST_WAIT : 0;
  useEffect(() => {
    first.current = false;
  }, []);
  // The open name catches the light as it's chosen: after it's slid in, the first time; at once after that.
  const [shineLate, setShineLate] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setShineLate(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  // The name that flew in from the stack: in place from the first (not slid in), unseen until it lands. Which name
  // that is is settled once, as the room opens: a name's way in mustn't change under it once it's in, or it would be
  // put back where its way in starts.
  const [flewInto] = useState(() => (flying ? active : null));
  // Opened from the stack (or a key), the reader's focus goes on to the open section's name, as a pane's went to its
  // title: the stack it was on has stepped aside. Arriving by the address, nothing had it, and nothing takes it.
  const names = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const had = document.activeElement;
    if (under || !had || had === document.body) return;
    names.current?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true });
    // Only as it opens.
  }, []);

  // Which way the reader's going down the column, from the section before: the pages move that way.
  const order = items.findIndex((item) => item.id === active);
  const lastOrder = useRef(order);
  const dir = Math.sign(order - lastOrder.current);
  useEffect(() => {
    lastOrder.current = order;
  }, [order]);

  // The dot at the column's edge, level with the open name: the middle of its small letters (a probe in the word,
  // half an x-height over its baseline), measured as it changes, and again as the names' size or face does.
  const nav = useRef<HTMLElement>(null);
  const dotY = useMotionValue(0);
  const [dotPlaced, setDotPlaced] = useState(false);
  const placeDot = useRef((_glide: boolean) => {});
  placeDot.current = (glide: boolean) => {
    const probe = names.current?.querySelector('[aria-current] .room-dot-probe');
    if (!probe || !nav.current) return;
    const y = probe.getBoundingClientRect().top - nav.current.getBoundingClientRect().top - DOT.size / 2;
    if (glide && dotPlaced && !reduced) animate(dotY, y, DOT_SPRING);
    else dotY.set(y);
    if (!dotPlaced) setDotPlaced(true);
  };
  useLayoutEffect(() => {
    placeDot.current(true);
  }, [active]);
  useEffect(() => {
    const again = () => placeDot.current(false);
    const observer = new ResizeObserver(again);
    if (names.current) observer.observe(names.current);
    document.fonts?.addEventListener('loadingdone', again);
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', again);
    };
  }, []);

  const choose = (id: string) => {
    // The open section's name takes what's on the glass back to its top.
    if (id === active) scroller.current?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else onSelect(id);
  };

  const vars = {
    '--room-col': `${column}px`,
    '--room-top': `${top + safe.top}px`,
    '--room-name': `${roomNameSize(column, height)}px`,
    '--room-shine-delay': shineLate ? '0.7s' : '0.05s',
    '--room-sheet-corner': `${SHEET_CORNER}px`,
  } as React.CSSProperties;

  return (
    <motion.div
      className="room fixed inset-0 z-[35]"
      initial={still ? false : 'hidden'}
      animate="shown"
      exit={reduced ? undefined : 'gone'}
      inert={covered}
      style={{ ...vars, visibility: covered ? 'hidden' : undefined }}
    >
      {/* The column: the way home, the names, the scene and its tree through a thin tint, and at its foot the controls
          and the maker's mark. */}
      <div
        data-receding={receding ? '' : undefined}
        className="room-column absolute inset-y-0 left-0 flex flex-col"
        style={{ width: column + safe.left, paddingLeft: safe.left, paddingTop: top + safe.top, paddingBottom: FOOT.pad + safe.bottom }}
      >
        {/* Its tint runs on under the glass's corners, so the column reads as going on under the sheet. */}
        <motion.div aria-hidden="true" variants={FADE} className="room-col-tint pointer-events-none absolute inset-y-0 left-0" />
        <nav ref={nav} aria-label="Sections" className="relative px-[var(--room-x)]">
          <ul ref={names} className="room-names">
            {/* Home, first of the names and as one of them, its capitals level with the glass's first line. */}
            <li>
              <motion.button type="button" variants={nameIn(0)} onClick={onHome} className="room-name">
                <span className="room-name-word">Home</span>
              </motion.button>
            </li>
            {items.map((item, i) => (
              <li key={item.id}>
                <motion.button
                  type="button"
                  variants={item.id === flewInto ? NAME_LANDING : nameIn(i + 1)}
                  onClick={() => choose(item.id)}
                  onPointerEnter={() => onIntent?.(item.id)}
                  onFocus={() => onIntent?.(item.id)}
                  aria-current={item.id === active ? 'page' : undefined}
                  className="room-name"
                >
                  <span className="room-name-word" style={flying && item.id === active ? { visibility: 'hidden' } : undefined}>
                    {item.label}
                    {item.id === active && <span aria-hidden="true" className="room-dot-probe" />}
                  </span>
                </motion.button>
              </li>
            ))}
          </ul>
          {/* The dot, at the column's right edge, level with the open name: it glides to the next as it's chosen. Held
              back while the name's still flying in. */}
          {dotPlaced && (
            <motion.span aria-hidden="true" variants={DOT_FADE} className="room-dot-at" style={{ y: dotY, right: DOT.inset, width: DOT.size, height: DOT.size }}>
              <span className="room-dot" data-waiting={flying ? '' : undefined} />
            </motion.span>
          )}
        </nav>

        {/* The open scene, the tree standing in it. */}
        <div className="flex-1" />

        {/* The controls, and beside them the maker's mark, level with the button. */}
        <motion.div variants={FADE} className="relative flex items-center gap-3 px-[var(--room-x)]" style={{ height: FOOT.row }}>
          <RoomControls season={season} onSeason={onSeason} />
          {/* Small type on the grass: charcoal at 90%, for 4.5:1 and up over the knoll's lightest green. */}
          <p className="room-mark">
            {MARK.by}
            <br />
            {MARK.where}
          </p>
        </motion.div>
      </div>

      {/* The glass: the pane's frost, edge to edge but for the column, laid over it, its left corners rounded and its
          shadow falling on the column. The card that turns over between sections holds the shadow, as the glass's cut
          would take it away. */}
      <motion.section
        aria-label="Section"
        variants={GLASS}
        onAnimationComplete={(def: string) => def === 'shown' && setLanded(true)}
        className="absolute inset-y-0 right-0"
        style={{ left: column + safe.left }}
      >
        {/* Each section on a card of its own, shuffled in over the last (with reduced motion, simply swapped). */}
        <AnimatePresence custom={{ dir, shuffle: !reduced }}>
          <RoomSheet
            key={card.key}
            card={card}
            wait={wait}
            dir={dir}
            shuffle={!reduced && !first.current}
            rise={!reduced && first.current}
            landed={landed}
            top={top}
            height={height}
            safe={safe}
            onScroller={setScroller}
          />
        </AnimatePresence>
      </motion.section>
    </motion.div>
  );
};

export default SectionRoom;
