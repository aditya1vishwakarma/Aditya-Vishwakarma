import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as motionComponent, useReducedMotion } from 'framer-motion';
import { Settings } from 'lucide-react';
import type { Season } from '../Maple/mapleConfig';
import { pillGlassStyle } from '../UI/glass';
import { toggleTheme, useTheme } from './theme';

const motion = motionComponent as any;

/** The glass growing and folding: a spring with a little life in it, as a menu grown from its button has. */
const SPRING = { type: 'spring', stiffness: 430, damping: 34, mass: 0.9 } as const;

/** What's on the glass: between its edge and the rows, and between one row and the next. */
export const COG_PAD = 6;
/** A row: a choice's strip, as tall as a pointer needs. A touch screen's are taller (`CogPanel`'s callers). */
export const COG_ROW = 34;

/**
 * A choice of two, as Control Centre draws one: both on one strip, the chosen one on a white pill that slides between
 * them. Arrow keys move the choice, as a radio group's do.
 */
export const Segmented = <T extends string>({
  label,
  options,
  value,
  onChange,
  id,
  row = COG_ROW,
  text = 12.5,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  id: string;
  row?: number;
  text?: number;
}) => {
  const choose = (next: T) => next !== value && onChange(next);
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="relative grid grid-cols-2 rounded-full bg-charcoal/[0.07] p-[3px] dark:bg-paper/10"
      style={{ height: row }}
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
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            data-value={o.value}
            onClick={() => choose(o.value)}
            className={`relative z-0 rounded-full font-sans font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-moss ${
              on ? 'text-ink' : 'text-charcoal/70 hover:text-charcoal dark:text-paper/75 dark:hover:text-paper'
            }`}
            style={{ fontSize: text }}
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

/** The two choices both cogs offer: the season, and the look. Each shows where things stand. */
export const SceneChoices: React.FC<{ id: string; season: Season; onSeason: (season: Season) => void; row?: number; text?: number }> = ({
  id,
  season,
  onSeason,
  row,
  text,
}) => {
  const theme = useTheme();
  return (
    <>
      <Segmented
        id={`${id}-season`}
        label="Season"
        value={season}
        onChange={onSeason}
        row={row}
        text={text}
        options={[
          { value: 'summer', label: 'Summer' },
          { value: 'autumn', label: 'Autumn' },
        ]}
      />
      <Segmented
        id={`${id}-look`}
        label="Look"
        value={theme === 'dark' ? 'night' : 'day'}
        onChange={(look) => (look === 'night') !== (theme === 'dark') && toggleTheme()}
        row={row}
        text={text}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'night', label: 'Night' },
        ]}
      />
    </>
  );
};

/**
 * The page's controls: a cog on the nav's glass. Pressed, the glass itself grows out of the button into a panel — away
 * from the corner the cog keeps, turned a quarter — and what's on it fades up once it's grown. It folds back into the
 * button the same way. One piece of glass throughout, which grows and folds, never fades; nothing on it is laid out
 * while it moves (it's laid out at the panel's own size, pinned to its top left, and only shown once it's there).
 *
 * Its corners are the button's round throughout. A press anywhere else, or Escape, folds it, the focus back on the cog;
 * opened, the focus goes to the first choice's chosen side.
 */
export const CogPanel: React.FC<{
  /** The corner the cog keeps: the panel grows up from a foot, or down from the top. */
  corner: 'top' | 'bottom';
  /** The cog's round, closed, and the cog in it. */
  button: number;
  icon?: number;
  /** The panel, open. */
  width: number;
  height: number;
  /** Where it stands: the box the closed button fills. */
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ corner, button, icon = 17, width, height, className = '', style, children }) => {
  const [open, setOpen] = useState(false);
  const reduced = !!useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const cog = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const round = button / 2;
  const at = corner === 'top' ? 'top-0' : 'bottom-0';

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
    <div ref={root} className={className} style={{ width: button, height: button, ...style }}>
      <motion.div
        role="group"
        aria-label="Controls"
        className={`absolute left-0 ${at} overflow-hidden font-sans text-charcoal dark:text-paper`}
        style={pillGlassStyle}
        initial={false}
        animate={open ? { width, height, borderRadius: round } : { width: button, height: button, borderRadius: round }}
        transition={reduced ? { duration: 0 } : SPRING}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              ref={content}
              className="absolute left-0 top-0"
              style={{ width, height }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2, delay: reduced ? 0 : 0.12 } }}
              exit={{ opacity: 0, transition: { duration: 0.08 } }}
              onAnimationComplete={(def: { opacity?: number }) =>
                def?.opacity === 1 &&
                (content.current?.querySelector('[role="radio"][aria-checked="true"]') as HTMLElement | null)?.focus({ preventScroll: true })
              }
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
        {/* The button, at the panel's corner throughout. */}
        <button
          ref={cog}
          type="button"
          aria-label={open ? 'Close controls' : 'Controls'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`group absolute left-0 ${at} flex items-center justify-center rounded-full text-charcoal/70 transition-colors duration-300 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss aria-expanded:text-charcoal dark:text-paper/80 dark:hover:text-paper`}
          style={{ width: button, height: button }}
        >
          <Settings
            size={icon}
            strokeWidth={1.6}
            className="transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.25,1)] group-hover:rotate-45 group-aria-expanded:rotate-90"
          />
        </button>
      </motion.div>
    </div>
  );
};
