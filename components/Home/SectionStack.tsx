import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { NavCurrent, navHeight, navPlace, type NavItem } from '../Layout/Navbar';
import Squircle from '../UI/Squircle';
import { useSafeArea } from './safeArea';

/**
 * The sections, as words stacked one under another, set as the hero's title
 * is: Switzer, medium, in capitals, tracked out, plain on the scene.
 *
 * - **At home** they stand at the top right, right-aligned, their letters
 *   ending on the margin, as the title's do at the foot.
 * - **With a pane open** (on a desktop) they're at the top left, left-aligned
 *   on the margin, beside the pane. They don't travel there: they fade where
 *   they are as the glass sets off, and come in again at the left, each word
 *   sliding in from the left a beat after the one above it, as the glass
 *   lands. Going home, the same the other way, in from the right. The open
 *   section sits on the nav's white pill.
 * - **Reading** (a piece, or a list opened out) they go up off the screen.
 *
 * **Ink:** the words are white on the sky, and dark wherever a cloud is behind
 * them, letter by letter and part of a letter by part, following the cloud as
 * it drifts (`StackWord`).
 *
 * Each word is placed on its own `translate`: `100cqw` is the stack's width,
 * and `100%` the word's own, so no word's width is measured to place it. On a
 * phone, a pane covers the screen, so the stack is only at home: with a pane
 * open, the menu button stands in for it (`Navbar`).
 *
 * Nothing that holds a word may fade or clip (`opacity`, `clip-path`, `filter`,
 * `mask`): any of them would cut its ink off from the scene behind (see
 * `StackWord`). So the words fade by their ink, the pill by its own opacity,
 * and the stack arrives by a lift alone.
 */

/** Going: the words fade where they are, quickly, as the glass sets off (it moves in 0.44s). */
const OUT_MS = 160;
/** Coming: from the glass setting off until the words start in at their new side, as the glass is landing. */
const IN_AFTER_MS = 300;
/** Each word's way in, and the beat between one word and the next, top to bottom. */
const IN_MS = 720;
const IN_FADE_MS = 480;
const STAGGER_MS = 55;
/** How far each word slides in from, toward the side it's coming in on. */
const IN_FROM = 28;
const IN_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
/** Arriving on the page: the words' ink comes up this slowly. */
const SETTLE_MS = 1100;
/** Pointed at, a word grows and takes its colour this quickly; and once arrived, its ink follows the look (day or night) as fast. */
const HOVER_MS = 320;
/** A word pointed at grows from its margin's side, on a curve that eases out long, as if drawn toward the pointer. */
const GROW = { ms: 460, ease: 'cubic-bezier(0.2, 0.9, 0.25, 1)' };
/** Up off the screen and back, as the phone's nav goes. */
const AWAY_MS = 600;
const AWAY_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
/** The corners of a word's pill, pointed at or open: a squircle, smoothed 100%, as the site's glass is. */
const PILL_RADIUS = { wide: 11, compact: 12 };
/** The words' colour where they can't be inked (no backdrop-filter), and the open section's, on the white pill. */
const PLAIN = { white: '#fbfaf8', ink: '#333333' };

type Side = 'right' | 'left';
/** How something comes or goes: its time, its curve and its wait; `none` to jump; or left to its stylesheet. */
type Fade = { ms: number; ease: string; delay: number } | 'none' | undefined;
/** The transition for these properties, faded so. */
const fading = (properties: string[], fade: Fade): string | undefined => {
  if (fade === undefined) return undefined;
  if (fade === 'none') return 'none';
  const { ms, ease, delay } = fade;
  return properties.map((p) => `${p} ${ms}ms ${ease} ${delay}ms`).join(', ');
};
/** Shown; fading where they are; placed at their new side, unseen, ready to come in; and coming in. */
type Phase = 'shown' | 'leaving' | 'placed' | 'entering';

/** Whether the browser can ink the words by what's behind them. Without, they're plain white. */
const canInk = () =>
  typeof CSS !== 'undefined' && (CSS.supports('backdrop-filter', 'grayscale(1)') || CSS.supports('-webkit-backdrop-filter', 'grayscale(1)'));

/** Whether a canvas can track its letters out itself (`letterSpacing`): Safari before 18.4 can't. */
const TRACKS = typeof CanvasRenderingContext2D !== 'undefined' && 'letterSpacing' in CanvasRenderingContext2D.prototype;

/** Past the word's box at each side, so a letter's overhang isn't cut off its ink. */
const INK_BLEED = 0.3;
/** The mask is drawn this much finer than the screen, so a word grown under the pointer (home.css) stays crisp. */
const INK_FINER = 1.1;

/**
 * A word, inked by what's behind it. Its own letters are clear; over them lies
 * a layer cut to their shape (a mask drawn from the same face, size and
 * tracking), which takes the scene behind it and re-colours it
 * (`.hero-stack-ink` in home.css): grey, then a hard step at about the
 * brightness of a cloud, then turned over, so the sky, the tree and the hill
 * come out white, and a cloud dark. The step is soft enough to follow a
 * cloud's feathered edge, so a word half over a cloud is dark only where the
 * cloud is.
 *
 * The browser does it every frame, as the clouds drift, on the GPU. The open
 * section's word sits on the white pill, plain ink, with no layer.
 */
const StackWord: React.FC<{ id: string; label: string; ink: boolean; on: boolean; fade: Fade; shape: string }> = ({ id, label, ink, on, fade, shape }) => {
  const word = useRef<HTMLSpanElement>(null);
  const [mask, setMask] = useState<{ url: string; bleed: number } | null>(null);

  // The mask: the word's letters, drawn as the page sets them. Again whenever they're set afresh (`shape`).
  useLayoutEffect(() => {
    const el = word.current;
    if (!el || !ink) return;
    const baseline = el.querySelector<HTMLElement>('.hero-baseline');
    const style = getComputedStyle(el);
    const size = parseFloat(style.fontSize);
    const spacing = parseFloat(style.letterSpacing) || 0;
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    if (!baseline || !size || !width || !height) return;
    const bleed = Math.ceil(size * INK_BLEED);
    const scale = Math.min(3, Math.max(1, window.devicePixelRatio || 1)) * INK_FINER;
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil((width + 2 * bleed) * scale);
    canvas.height = Math.ceil(height * scale);
    const g = canvas.getContext('2d');
    if (!g) return;
    g.scale(scale, scale);
    g.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
    g.fillStyle = '#000';
    g.textBaseline = 'alphabetic';
    const text = label.toUpperCase();
    // On the baseline the page sets them on, read off a point set there.
    const y = baseline.offsetTop;
    if (TRACKS) {
      g.letterSpacing = `${spacing}px`;
      g.fillText(text, bleed, y);
    } else {
      // Tracked by hand where the canvas can't track: a letter at a time.
      let x = bleed;
      for (const ch of text) {
        g.fillText(ch, x, y);
        x += g.measureText(ch).width + spacing;
      }
    }
    setMask({ url: `url(${canvas.toDataURL()})`, bleed });
  }, [label, ink, shape]);

  const inked = ink && !!mask;
  return (
    <span
      ref={word}
      // Where a room's name flies from, and back to (NameFlight.tsx).
      data-stack-word={id}
      className="hero-stack-word"
      style={{
        // Clear where it's inked; plain where it isn't, faded by its colour, as the ink is by its own.
        color: inked ? 'transparent' : on ? (ink ? PLAIN.white : PLAIN.ink) : 'transparent',
        // Its colour comes and goes with the stack; its growth, pointed at, in its own time (home.css).
        transition: fade === 'none' ? 'none' : [fading(['color'], fade), `scale ${GROW.ms}ms ${GROW.ease}`].filter(Boolean).join(', '),
      }}
    >
      {label}
      <span className="hero-baseline" />
      {inked && (
        <span
          aria-hidden="true"
          className="hero-stack-ink"
          data-on={on}
          style={{
            left: -mask.bleed,
            right: -mask.bleed,
            maskImage: mask.url,
            WebkitMaskImage: mask.url,
            transition: fading(['backdrop-filter', '-webkit-backdrop-filter'], fade),
          }}
        />
      )}
    </span>
  );
};

interface Props {
  items: NavItem[];
  /** The section whose pane is open, if any: its word sits on the white pill. */
  active: string | null;
  onSelect: (id: string) => void;
  /** About to be chosen (pointed at, or focused), so what it opens can start loading. */
  onIntent?: (id: string) => void;
  /** No pane open: at the top right. Otherwise at the top left, beside the pane. */
  home: boolean;
  /** Up off the top of the screen, out of the way: while a piece, or a list opened out, is read. */
  away: boolean;
  /**
   * Stepped aside for a section's room, whose column has the sections' names of its own: the words fade where they
   * stand, and come in again from the right as the room goes.
   */
  gone?: boolean;
  /**
   * The word in flight to or from a room's column (NameFlight.tsx): hidden at once, where it stands, until the flight
   * lands; then simply there, with no fade or slide of its own.
   */
  hide?: string | null;
  /** Come in, a moment after the name. Until then it's laid out, but not seen. */
  arrived: boolean;
  /** The page's margin, which the words' letters end on. */
  margin: number;
  /** A phone's layout: the stack's rows are as tall as its nav was, and a finger wants. */
  compact: boolean;
  /** Changes with the window's size, so the words' ink is cut to their letters afresh. */
  viewport: string;
  /** How wide the stack is, its widest word and the pill round it, less the pill's room past the margin. */
  onWidth?: (width: number) => void;
}

const SectionStack: React.FC<Props> = ({ items, active, onSelect, onIntent, home, away, gone = false, hide = null, arrived, margin, compact, viewport, onWidth }) => {
  const list = useRef<HTMLUListElement>(null);
  const safe = useSafeArea();
  const still = useReducedMotion();
  const side: Side = home ? 'right' : 'left';
  const place = navPlace(margin, compact, safe);
  const [inkable] = useState(canInk);
  // Arrived, and its ink up: from here the words answer the pointer, and the look, quickly.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!arrived) return;
    const timer = window.setTimeout(() => setSettled(true), SETTLE_MS + 100);
    return () => window.clearTimeout(timer);
  }, [arrived]);

  // Where the words are laid, which lags where they're bound while they're away between the two.
  const [at, setAt] = useState<Side>(side);
  const [phase, setPhase] = useState<Phase>('shown');
  useEffect(() => {
    if (side === at) {
      // Called back before they'd gone: they come in again where they were.
      if (phase === 'leaving') setPhase(still ? 'shown' : 'placed');
      return;
    }
    if (still) {
      setAt(side);
      setPhase('shown');
      return;
    }
    setPhase('leaving');
    const timer = window.setTimeout(() => {
      setAt(side);
      setPhase('placed');
    }, IN_AFTER_MS);
    return () => window.clearTimeout(timer);
    // Only a new side sets them going; their own phases carry on from there.
  }, [side, still]);
  // Back from a room: unseen until the room's glass is on its way out, then in from the right, as from a pane.
  const wasGone = useRef(gone);
  useEffect(() => {
    if (gone) {
      wasGone.current = true;
      return;
    }
    if (!wasGone.current) return;
    wasGone.current = false;
    if (still) return setPhase('shown');
    setPhase('leaving');
    const timer = window.setTimeout(() => setPhase('placed'), IN_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [gone, still]);
  // Placed unseen at their new side, a frame to be drawn there, then in.
  useEffect(() => {
    if (phase !== 'placed') return;
    let second = 0;
    const first = requestAnimationFrame(() => (second = requestAnimationFrame(() => setPhase('entering'))));
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [phase]);
  useEffect(() => {
    if (phase !== 'entering') return;
    const timer = window.setTimeout(() => setPhase('shown'), IN_MS + STAGGER_MS * items.length);
    return () => window.clearTimeout(timer);
  }, [phase, items.length]);

  // The words' letters as the page sets them: once Switzer is in, and again as the window changes size.
  const [fonts, setFonts] = useState(false);
  useEffect(() => {
    let live = true;
    Promise.resolve(document.fonts?.load('500 1em Switzer')).then(
      () => live && setFonts(true),
      () => live && setFonts(true),
    );
    return () => {
      live = false;
    };
  }, []);

  // How wide the stack is: a pane keeps clear of it on a desktop, and a phone's controls stop short of it.
  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul || !onWidth) return;
    const buttons = Array.from(ul.querySelectorAll<HTMLButtonElement>('button'));
    if (!buttons.length) return;
    const measure = () => {
      const widest = Math.max(...buttons.map((b) => b.offsetWidth));
      const pad = parseFloat(getComputedStyle(buttons[0]).paddingLeft) || 0;
      onWidth(Math.ceil(widest - pad));
    };
    const ro = new ResizeObserver(measure);
    buttons.forEach((b) => ro.observe(b));
    measure();
    return () => ro.disconnect();
  }, [items, onWidth]);

  // The word that last flew in from a room: it landed in place, so it keeps out of the others' slide in.
  const lastFlown = useRef<string | null>(null);
  if (hide) lastFlown.current = hide;
  else if (phase === 'shown' && !gone) lastFlown.current = null;

  const row = navHeight(compact);
  // Each word on its margin: its letters, not its pill, which hangs past the margin by its own padding.
  const base = at === 'right' ? 'calc(100cqw - 100% + var(--stack-pad))' : 'calc(-1 * var(--stack-pad))';
  // Placed, ready to come in: a little way off toward the side they're coming in on.
  const from = phase === 'placed' ? (at === 'left' ? -IN_FROM : IN_FROM) : 0;
  const shown = arrived && !gone && (phase === 'shown' || phase === 'entering');
  /** How a word's ink (or its colour), and its pill, come and go. */
  const fadeFor = (i: number): Fade => {
    if (still) return 'none';
    if (gone) return { ms: OUT_MS, ease: 'ease-in', delay: 0 };
    if (phase === 'leaving') return { ms: OUT_MS, ease: 'ease-in', delay: 0 };
    if (phase === 'placed') return 'none';
    if (phase === 'entering') return { ms: IN_FADE_MS, ease: 'ease-out', delay: i * STAGGER_MS };
    return settled ? { ms: HOVER_MS, ease: 'ease', delay: 0 } : { ms: SETTLE_MS, ease: 'ease', delay: 0 };
  };
  // The pill fades with its word, and takes its tint as it's pointed at.
  const pillMotion = (fade: Fade) => (fade === 'none' ? 'none' : [fading(['opacity'], fade), 'background-color 300ms ease'].filter(Boolean).join(', '));
  const slideFor = (i: number) => {
    if (still || phase !== 'entering') return phase === 'placed' ? 'none' : undefined;
    return `translate ${IN_MS}ms ${IN_EASE} ${i * STAGGER_MS}ms`;
  };

  return (
    <nav
      aria-label="Sections"
      inert={away || gone}
      data-side={at}
      className={`pointer-events-none fixed z-50 ${arrived ? 'hero-stack-in' : 'invisible'}`}
      style={{
        top: place.top,
        left: margin + safe.left,
        right: margin + safe.right,
        // `translate` rather than `transform`, which the stack's arrival holds at the end of its animation.
        translate: away ? `0 calc(-100% - ${place.top + 32}px)` : '0 0',
        transition: `translate ${AWAY_MS}ms ${AWAY_EASE}`,
      }}
    >
      <ul ref={list} className="hero-stack-list @container flex flex-col items-start">
        {items.map((item, i) => {
          const open = active === item.id;
          // In flight to or from a room: hidden, and once it lands, simply there, never slid.
          const flown = item.id === hide;
          const flownLast = item.id === lastFlown.current;
          const fade = flown || flownLast ? 'none' : fadeFor(i);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                onPointerEnter={() => onIntent?.(item.id)}
                onFocus={() => onIntent?.(item.id)}
                aria-current={open ? 'true' : undefined}
                className="hero-stack-link"
                style={{ minHeight: row, translate: `calc(${base} + ${flown || flownLast ? 0 : from}px) 0`, transition: flown || flownLast ? 'none' : slideFor(i) }}
              >
                {/* The pill, pointed at or open: a layer of its own, so its squircle clips nothing but itself. */}
                <Squircle
                  radius={compact ? PILL_RADIUS.compact : PILL_RADIUS.wide}
                  smoothing={1}
                  aria-hidden="true"
                  className="hero-stack-pill"
                  style={{ opacity: shown && !flown ? 1 : 0, transition: pillMotion(fade) }}
                >
                  {open && <NavCurrent />}
                </Squircle>
                <StackWord
                  id={item.id}
                  label={item.label}
                  ink={inkable && !open}
                  on={shown && !flown}
                  fade={fade}
                  shape={`${viewport}:${compact}:${fonts}`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SectionStack;
