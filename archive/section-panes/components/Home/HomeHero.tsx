import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import * as ReactRouterDOM from 'react-router-dom';
import type { MapleHandle } from '../Maple/MapleScene';
import { seasonOf, type Season } from '../Maple/mapleConfig';
import LoadGuard from '../UI/LoadGuard';
import Navbar, { navBottom, navGap, navPlace } from '../Layout/Navbar';
import SectionStack from './SectionStack';
import { useSafeArea, type Insets } from './safeArea';
import { MOBILE_MAX, isCompact } from '../../constants';
import SectionPane, { PaneMeasure, VEIL_MS, railRoom, type PaneBox, type PaneCard } from './SectionPane';
import { PiecePath } from '../Writing/pieces';
import Controls from './Controls';
import { usePaintTheme, useTheme } from './theme';
import {
  AboutSection,
  ContactSection,
  PHOTOS_CAPTION,
  PhotoPiece,
  PhotosSection,
  WRITING_CAPTION,
  WorkSection,
  WritingSection,
  prefetchAbout,
  prefetchPhotos,
  prefetchWork,
} from './sections';
import { SECTION_PATHS, prefetchPieces, routeFor, type SectionId } from './routes';
import './home.css';

const { useLocation, useNavigate } = ReactRouterDOM as any;

// Fetched from the first, alongside the type, and drawn when it's here. A failure is the guard's, round where it's drawn.
const scene = import('../Maple/SceneCanvas');
const SceneCanvas = lazy(() => scene);

/**
 * The site, all on one page: the maple scene filling the screen, beneath
 * everything else, with the name and the title set over it on the page's
 * grid and the sections stacked in the top right corner (SectionStack.tsx).
 * Everything else opens in the pane, and the address says what it shows
 * (routes.tsx):
 *
 * - home: nothing, just the scene, the name and the title;
 * - a section's list, chosen from the stack, in a frosted pane over the right
 *   of the scene: the stack steps over to the top left, the camera draws back
 *   and slides over so the tree stays in view beside it, the wind settles to a
 *   sway, and the name and the title step away until it's closed;
 * - a piece open to read, chosen from a list, or a list opened out to fill
 *   the screen: the pane fills it inside the reading margins and thickens to
 *   nearly solid, the nav goes up out of the way, and the scene, covered,
 *   stops drawing until it's back in view.
 *
 * The order on arrival: the meadow, painted by index.html before anything has
 * loaded (keep its colours with MEADOW's below); the name, then the title; the
 * scene, fading up over the meadow as soon as it has drawn; then the nav and
 * the controls; and, once the page is idle, what the sections will want.
 */

/** The page's one margin, on every edge: a desktop or tablet, and a phone. */
const MARGIN = { wide: 36, compact: 24 };
/** Reading, the pane comes nearer the edges, for the room: on a phone, as near as its pane already is. */
const READING_MARGIN = 18;

/** Painted behind the scene until it has drawn: its sky, its horizon, its grass. */
const MEADOW = 'linear-gradient(180deg, #4FADE8 0%, #73BDEC 30%, #A6D4EE 49%, #A9CDB9 52%, #9CC86A 60%, #8ABE5A 100%)';
/** The same at night (dark mode): the night's sky, and the grass by moonlight. */
const EVENING_MEADOW = 'linear-gradient(180deg, #1B264C 0%, #2A3F67 30%, #3D5A7B 49%, #425750 52%, #496545 60%, #4A693A 100%)';

/**
 * In Safari on iOS 26 and 27 the strips behind the status bar and the toolbar are Safari's own, painted solid in the
 * plain colour of the full-width pinned element at that edge; a gradient, like the meadow's, it samples once and
 * keeps, so it can't follow the light. So the page lays one of its own along each edge (`.hero-edge-top`,
 * `.hero-edge-foot`), in the colour of what Safari's strip meets there, read off the page on a phone where it does:
 *
 * - home, and a list: the scene, its sky at the top and its grass at the foot;
 * - a piece open to read: its glass, which fills the screen inside the safe area, edge to edge — the same for every
 *   piece (`WritingLayout`), cream by day, slate by night, the grass showing faintly through it at the foot.
 *
 * Safari reads a strip's colour as it appears, not as it changes, so each is made afresh as its colour changes.
 * Over the panes too, which would otherwise be what Safari reads. The scene's own plain colour under its gradient,
 * and the page's behind it, are the top strip's, for whatever else Safari reads.
 */
const EDGES = {
  home: {
    day: { top: '#69B9EC', foot: '#9AC060' },
    evening: { top: '#1C284E', foot: '#49693A' },
  },
  piece: {
    day: { top: '#FAF9F8', foot: '#F1F5EA' },
    evening: { top: '#2C3239', foot: '#2D3537' },
  },
};

/** How much a section has to show, and so how wide its pane is. */
type PaneSize = 'wide' | 'medium' | 'narrow';

/**
 * Each section's pane: its name and a line about it, how wide, whether it's only as tall as what's on it (`fits`),
 * and whether it can be opened out to fill the screen — only those with plenty to look at.
 *
 * About, Work and Writing are all wide and all fill the room top to bottom, so their glass is exactly the same
 * (`glassWidthOf`): going from one to another never moves the camera, or the glass, only what's on it. Only going to
 * Contact, or home, moves them.
 *
 * A pane that `fits` (Contact) is as tall as its whole list, up to the screen's room, then scrolls.
 */
const SECTIONS: {
  id: SectionId;
  label: string;
  title: string;
  caption?: React.ReactNode;
  size: PaneSize;
  fits?: boolean;
  expandable: boolean;
  /** Not in the nav: reached from this section's list, it fills the screen from the first, and Back goes there. */
  within?: SectionId;
  Content: React.FC;
}[] = [
  { id: 'about', label: 'About', title: 'About', size: 'wide', expandable: false, Content: AboutSection },
  { id: 'work', label: 'Work', title: 'Selected Works', size: 'wide', expandable: true, Content: WorkSection },
  { id: 'writing', label: 'Blog', title: 'Writing', caption: WRITING_CAPTION, size: 'wide', expandable: false, Content: WritingSection },
  // Reached from About's card for it, not the nav: the grid fills the screen, and Back goes to About.
  { id: 'photos', label: 'Photos', title: 'Photos', caption: PHOTOS_CAPTION, size: 'wide', expandable: false, within: 'about', Content: PhotosSection },
  { id: 'contact', label: 'Contact', title: 'Contact', size: 'narrow', fits: true, expandable: false, Content: ContactSection },
];
type Section = (typeof SECTIONS)[number];

const NAV_ITEMS = SECTIONS.filter((s) => !s.within).map(({ id, label }) => ({ id, label }));

/** Between the sections' stack, at the top left, and a pane beside it: the pane never reaches nearer. */
const STACK_CLEAR = 24;

/** A tap, on a touch screen: lifted this soon, and moved no further than this, or it's a drag or a press held. */
const TAP = { ms: 500, slop: 12 };

/** The keys that open a section, as its nav item does: W, P and B. About and Contact have none. */
const SECTION_KEYS: Record<string, SectionId> = { w: 'work', p: 'photos', b: 'writing' };

const WORK_PARTS = [
  { id: 'selected', label: 'Selected' },
  { id: 'unselected', label: 'Un-Selected' },
];

/**
 * A heavy section takes two thirds of the screen's width; the others less. A narrow one widens a little on a big
 * screen (a fifth of it, up to 520px), so it never reads as a sliver. Never more than fits `inset` in from either side.
 */
const paneWidth = (size: PaneSize, width: number, inset: number) => {
  const most = width - 2 * inset;
  if (size === 'wide') return Math.min(most, 0.66 * width);
  if (size === 'medium') return Math.min(most, Math.max(460, 0.46 * width));
  return Math.min(most, Math.max(420, Math.min(520, 0.2 * width)));
};

const useViewport = () => {
  const [size, setSize] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
};

/* ─── The name and the title ───────────────────────────────────── */

/** Waiting on the fonts; coming in; and in. */
type Stage = 'waiting' | 'in' | 'done';

/** From the type starting to come in until the title's last line is up (home.css), and a moment. */
const REVEAL_MS = 1800;
/**
 * From the type starting to come in until the name's up — its last line, in at 0.15s, most of the way through its fade
 * (home.css) — when the nav follows it: the page can be got around while the rest is still coming.
 */
const NAV_AFTER_NAME_MS = 1000;
/** The scene's been up this long before the controls follow it: most of its fade (home.css). */
const SCENE_UP_MS = 1000;
/** The controls wait no longer than this after the type starts, for a scene that's slow or never comes. */
const CONTROLS_LATEST_MS = 4000;

/**
 * The name's face, in: Clash Grotesk (and Switzer, the title's, should it come back), asked for outright.
 * `document.fonts.ready` alone settles before the page has asked for them, so the type would come in in Helvetica
 * and change. A face that fails settles it all the same.
 */
const heroFonts = () =>
  Promise.all([document.fonts?.load('500 1em "Clash Grotesk"'), document.fonts?.load('500 1em Switzer'), document.fonts?.ready]).then(
    () => undefined,
    () => undefined,
  );

/** From a block's last baseline down to the bottom of its box, read off a point set on that baseline. */
const belowBaseline = (block: HTMLElement) => {
  const probe = block.querySelector('.hero-baseline');
  return probe ? block.getBoundingClientRect().bottom - probe.getBoundingClientRect().top : 0;
};

/** The least room between the name and the title side by side. */
const GUTTER = 48;
/** The smallest the title is set to make room beside the name; past that, the name alone gives way. */
const TITLE_LEAST = 13;
/** Between the title and the name below it, on a phone. */
const STACK_GAP = 18;

type Delay = React.CSSProperties & { '--delay': string };
const delay = (s: number): Delay => ({ '--delay': `${s}s` });

/**
 * The name at the bottom left, in capitals, its last line's baseline a margin
 * above the bottom of the screen: a real baseline, read off the type, not the
 * bottom of its box. It's set back to fit between the margins wherever it
 * would run past them.
 *
 * The title (Product Manager, Based in San Francisco) is put away for now,
 * commented out below. Brought back, it stands at the bottom right on the
 * name's baseline; where the two would run into each other, both are set
 * smaller, in proportion, until they fit side by side (the title no smaller
 * than 13px; the name gives way after that). On a phone it stands above the
 * name instead, flush left.
 */
const HeroText: React.FC<{ shown: boolean; margin: number; safe: Insets; compact: boolean; viewport: string }> = ({ shown, margin, safe, compact, viewport }) => {
  const name = useRef<HTMLHeadingElement>(null);
  const title = useRef<HTMLParagraphElement>(null);
  const [place, setPlace] = useState<{ name: number; title: number; nameFit: number; titleFit: number; key: string } | null>(null);

  useLayoutEffect(() => {
    let raf = 0;
    const measure = () => {
      const n = name.current;
      // The title, if it's there (it's put away for now).
      const t = title.current;
      if (!n) return;
      // Each at its own size first (home.css), to see whether they fit side by side; then smaller, to fit.
      n.style.setProperty('--fit', '1');
      t?.style.setProperty('--fit', '1');
      let nameFit = 1;
      let titleFit = 1;
      if (compact || !t) {
        // A phone, or the name alone: no wider than the room between the margins. On a phone it runs from margin to
        // margin, its long line (Vishwakarma) ending on the right one.
        const room = window.innerWidth - 2 * margin - safe.left - safe.right;
        const nameWidth = n.getBoundingClientRect().width;
        if (nameWidth > room) {
          nameFit = room / nameWidth;
          n.style.setProperty('--fit', String(nameFit));
        }
      } else {
        const room = window.innerWidth - 2 * margin - safe.left - safe.right - GUTTER - 1;
        const nameWidth = n.getBoundingClientRect().width;
        const titleWidth = t.getBoundingClientRect().width;
        if (nameWidth + titleWidth > room) {
          const least = TITLE_LEAST / parseFloat(getComputedStyle(t).fontSize);
          titleFit = Math.min(1, Math.max(room / (nameWidth + titleWidth), least));
          nameFit = (room - titleWidth * titleFit) / nameWidth;
          n.style.setProperty('--fit', String(nameFit));
          t.style.setProperty('--fit', String(titleFit));
        }
      }
      // Above a phone's home bar, too.
      const foot = margin + safe.bottom;
      const nameBottom = foot - belowBaseline(n);
      const nameBox = n.getBoundingClientRect();
      const titleWidth = t?.getBoundingClientRect().width ?? 0;
      const titleBottom = !t ? foot : compact ? nameBottom + nameBox.height + STACK_GAP : foot - belowBaseline(t);
      const key = `${viewport}:${nameBottom.toFixed(2)}:${titleBottom.toFixed(2)}:${nameBox.width.toFixed(1)}:${titleWidth.toFixed(1)}`;
      setPlace((p) => (p?.key === key ? p : { name: nameBottom, title: titleBottom, nameFit, titleFit, key }));
    };
    measure();
    // Measured again once the fonts are in: until then the lines are set in whatever stood in for them.
    heroFonts().then(() => {
      raf = requestAnimationFrame(measure);
    });
    return () => cancelAnimationFrame(raf);
  }, [margin, safe, compact, viewport]);

  return (
    <>
      <h1 ref={name} className="hero-name" data-hero-text="name" data-shown={shown} style={{ bottom: place?.name ?? margin, '--fit': place?.nameFit ?? 1 } as React.CSSProperties}>
        {/* In capitals (home.css), tracked in only a touch. */}
        <span data-line="" className="hero-reveal" style={{ letterSpacing: '-0.01em', ...delay(0) }}>
          Aditya
        </span>{' '}
        <span data-line="" className="hero-reveal" style={{ letterSpacing: '-0.01em', ...delay(0.15) }}>
          Vishwakarma
          <span className="hero-baseline" />
        </span>
      </h1>
      {/* The title, put away for now: the name stands alone at the foot. Uncomment it to bring it back; the name makes
          room for it again on its own (`measure`, above).
      <p ref={title} className="hero-title" data-hero-text="title" data-shown={shown}
        style={{ bottom: place?.title ?? margin, '--fit': place?.titleFit ?? 1 } as React.CSSProperties}
      >
        <span data-line="" className="hero-reveal" style={delay(0.45)}>
          Product Manager
        </span>{' '}
        <span data-line="" className="hero-reveal" style={delay(0.55)}>
          Based in San Francisco
          <span className="hero-baseline" />
        </span>
      </p>
      */}
    </>
  );
};

/* ─── The page ─────────────────────────────────────────────────── */

interface HomeHeroProps {
  /** The season to open in. By the date, unless it's given; S swaps it after. */
  season?: Season;
  handle?: React.MutableRefObject<MapleHandle | null>;
  /** The type, nav and pane over the scene. Off, to look at the scene alone. */
  overlay?: boolean;
  /** The controls pill at home. Off, to look at the page without it. */
  controls?: boolean;
}

const HomeHero: React.FC<HomeHeroProps> = ({ season: opening, handle: given, overlay = true, controls = true }) => {
  const { width, height } = useViewport();
  // On a phone, the scene runs under the status bar and the home bar; what's placed on the margins keeps clear of them.
  usePaintTheme();
  // Dark mode is night in the scene: a night sky with the stars out, the land lit by the moon.
  const dusk = useTheme() === 'dark';
  const safe = useSafeArea();
  // The pane's and the nav's phone layout, for a screen narrow or short; the name and title's, for a narrow one.
  const compact = isCompact(width, height);
  const narrow = width < MOBILE_MAX;
  const margin = compact ? MARGIN.compact : MARGIN.wide;
  const [season, setSeason] = useState<Season>(() => opening ?? seasonOf(new Date()));
  const own = useRef<MapleHandle | null>(null);
  const handle = given ?? own;
  const gust = useCallback(() => handle.current?.gust(), [handle]);
  const swapSeason = useCallback(() => setSeason((s) => (s === 'autumn' ? 'summer' : 'autumn')), []);


  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  // The type comes in as soon as its fonts are here — or after a moment without them — and doesn't wait for the scene.
  const [stage, setStage] = useState<Stage>('waiting');
  useEffect(() => {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      setStage('in');
    };
    heroFonts().then(start);
    const timer = window.setTimeout(start, 900);
    return () => {
      started = true;
      window.clearTimeout(timer);
    };
  }, []);
  useEffect(() => {
    if (stage !== 'in') return;
    const timer = window.setTimeout(() => setStage('done'), REVEAL_MS);
    return () => window.clearTimeout(timer);
  }, [stage]);

  // The meadow in index.html has done its job: this page paints its own from here.
  useLayoutEffect(() => {
    delete document.documentElement.dataset.boot;
  }, []);

  // A scene that's taking too long, or that won't ever come: what was waiting on it goes on without it.
  const typeIn = stage !== 'waiting';
  const [gaveUp, setGaveUp] = useState(false);
  useEffect(() => {
    if (!typeIn) return;
    const timer = window.setTimeout(() => setGaveUp(true), CONTROLS_LATEST_MS);
    return () => window.clearTimeout(timer);
  }, [typeIn]);
  const [nameUp, setNameUp] = useState(false);
  useEffect(() => {
    if (!typeIn) return;
    const timer = window.setTimeout(() => setNameUp(true), NAV_AFTER_NAME_MS);
    return () => window.clearTimeout(timer);
  }, [typeIn]);
  const [sceneUp, setSceneUp] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setSceneUp(true), SCENE_UP_MS);
    return () => window.clearTimeout(timer);
  }, [ready]);

  // What the pane shows, from the address. One the site doesn't have goes home.
  const location = useLocation();
  const navigate = useNavigate();
  const found = useMemo(() => routeFor(location.pathname), [location.pathname]);
  useEffect(() => {
    if (!found) navigate('/', { replace: true });
  }, [found, navigate]);
  const route = found ?? { mode: 'home' as const };
  const section = route.mode === 'home' ? null : SECTIONS.find((s) => s.id === route.section) ?? null;

  // A list opened out to fill the screen — the expanded view — is read like a piece. It's still so coming Back to it
  // from what was opened from it; another section opens at its own size.
  const [openedOut, setOpenedOut] = useState<SectionId | null>(null);
  useEffect(() => setOpenedOut(null), [section?.id]);
  // A section reached from another's list (Photos, from About) fills the screen from the first.
  const out = !!section && (!!section.within || (section.expandable && openedOut === section.id));
  const expanded = route.mode === 'select' && out;
  const onExpand = useCallback(() => section && setOpenedOut(section.id), [section]);
  // A photo opens in the pane it was chosen in: filling the screen from the expanded view, and from the list, in the
  // list's own pane, so the glass doesn't change size for it.
  const inPlace = route.mode === 'photo' && !out;
  // Filling the screen inside the reading margin, the nav away: a piece, the expanded view, or a photo from it.
  const reading = route.mode === 'view' || (route.mode === 'photo' && out) || expanded;
  // A piece fills the screen, a layout of its own: going to one from the expanded view is a move, as from a list.
  const piece = route.mode === 'view';
  // What Safari's bars meet (EDGES): a piece's glass while one's open to read, the scene otherwise.
  const edges = EDGES[piece ? 'piece' : 'home'][dusk ? 'evening' : 'day'];
  // The page's own colour, behind the scene: Safari's to fall back on for its bars, and what shows past its edges.
  useLayoutEffect(() => {
    const roots = [document.documentElement, document.body];
    roots.forEach((el) => (el.style.backgroundColor = edges.top));
    return () => roots.forEach((el) => (el.style.backgroundColor = ''));
  }, [edges.top]);
  const layoutOf =section ? (piece ? 'piece' : reading ? 'view' : `select:${section.id}`) : 'home';

  // The controls come on after the title and the tree, which they act on; the nav, as soon as the name's up, to show the
  // page can be got around while the rest is still loading. Both at once with a pane open, which needs them.
  const [controlsIn, setControlsIn] = useState(false);
  useEffect(() => {
    if (section || gaveUp || (stage === 'done' && sceneUp)) setControlsIn(true);
  }, [section, gaveUp, stage, sceneUp]);
  const navIn = nameUp || controlsIn;
  // The controls leave whenever a pane opens. Their entrance is for arriving on the page, not for each pane closed.
  const paneSeen = useRef(false);
  paneSeen.current ||= !!section;

  // Where each step of this visit led, by its place in the history — so Back from a piece goes back through the
  // history if its list is where the reader came from, and to the list otherwise.
  const steps = useRef(new Map<number, string>());
  useEffect(() => {
    const at = window.history.state?.idx;
    if (typeof at === 'number') steps.current.set(at, location.pathname);
  }, [location]);

  // A link within the site is the router's to follow, not the browser's: that way it counts the step, for Back.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#/"]');
      if (!link || (link.getAttribute('target') ?? '_self') !== '_self') return;
      e.preventDefault();
      navigate(link.getAttribute('href')!.slice(1));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // Whatever had the focus when the first pane opened, to hand it back once they're all closed.
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => navigate('/'), [navigate]);
  useEffect(() => {
    if (section) return;
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }, [section]);
  const choose = useCallback(
    (id: string) => {
      if (route.mode === 'select' && route.section === id) return close();
      if (!section) opener.current = document.activeElement as HTMLElement | null;
      navigate(SECTION_PATHS[id as SectionId]);
    },
    [route, section, close, navigate],
  );
  // The page's keys: G a gust, S the other season, and W, P and B open Work, Photos and the blog, as the nav does.
  // Not while typing, nor with a modifier held. The music has no key, so a stray press never starts it: it's only
  // turned on from the controls.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.defaultPrevented) return;
      if ((e.target as HTMLElement | null)?.closest?.('input, textarea, [contenteditable=true]')) return;
      const key = e.key.toLowerCase();
      if (key === 'g') gust();
      else if (key === 's') swapSeason();
      else if (key in SECTION_KEYS) choose(SECTION_KEYS[key]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gust, swapSeason, choose]);

  const back = useCallback(() => {
    if (!section) return;
    if (expanded && !section.within) return setOpenedOut(null);
    // From a section reached from another's list, back to that list; from a piece or a photo, to its own.
    const list = SECTION_PATHS[expanded && section.within ? section.within : section.id];
    const at = window.history.state?.idx;
    if (typeof at === 'number' && steps.current.get(at - 1) === list) navigate(-1);
    else navigate(list, { replace: true });
  }, [section, expanded, navigate]);

  // Once the scene has drawn and the page is idle, what the sections will want, so they open full. On a connection
  // that's neither slow nor saving data: the code of the pieces and the museum; and on a wide screen, the gallery's
  // previews, about 2 MB, which anywhere else load as Photos is pointed at or opened. Last, and on anything but a
  // connection saving data, About's two pictures, which are little.
  const settledIn = ready || gaveUp;
  useEffect(() => {
    if (!settledIn) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const saving = !!connection?.saveData;
    const slow = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
    const fetchAhead = () => {
      if (!saving && !slow) {
        prefetchPieces();
        if (!compact) prefetchPhotos();
      }
      if (!saving) prefetchAbout();
    };
    // Safari has no idle callback: a few seconds' wait stands in for one.
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(fetchAhead, { timeout: 6000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(fetchAhead, 2500);
    return () => clearTimeout(timer);
  }, [settledIn, compact]);
  // Work's pictures, about 470 KB, load only as Work is pointed at or opened. About's, and on a wide screen the
  // gallery's previews, a press away from it, as About is.
  const onIntent = useCallback(
    (id: string) => {
      if (id === 'about') {
        prefetchAbout();
        if (!compact) prefetchPhotos();
      }
      if (id === 'work') prefetchWork();
    },
    [compact],
  );

  // Escape goes up a step: from a piece, a photo or the expanded view to the list; from a list to home.
  useEffect(() => {
    if (!section) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (reading || inPlace) back();
      else close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [section, reading, inPlace, back, close]);

  // Reading, the scene is covered: once the glass has thickened over it, it stops drawing until it's back in view.
  // Looking at a photo in the list's pane, it pauses too, for as long as the photo's up.
  const still = reading || inPlace;
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    if (!still) {
      setCovered(false);
      return;
    }
    const timer = window.setTimeout(() => setCovered(true), VEIL_MS);
    return () => window.clearTimeout(timer);
  }, [still]);

  // How tall each list that `fits` needs its glass, measured unseen at the width its glass will have (`PaneMeasure`).
  const [fitted, setFitted] = useState<Partial<Record<SectionId, number>>>({});
  const onFitted = useMemo(
    () =>
      Object.fromEntries(
        SECTIONS.filter((s) => s.fits).map((s) => [s.id, (h: number) => setFitted((f) => (f[s.id] === h ? f : { ...f, [s.id]: h }))]),
      ) as Partial<Record<SectionId, (h: number) => void>>,
    [],
  );

  // A list's pane sits below the nav, its edges where the nav's right edge does, on the margin: two thirds of the
  // screen for a heavy section, less for the others. To read, it fills the screen inside the reading margin. A
  // phone's fills the screen either way.
  const edge = navPlace(margin, compact).right;
  // On a desktop the sections' stack steps aside to the top left, so a list's pane takes the top margin, level with
  // it. A phone's sits below its menu button.
  const below = compact ? navBottom(margin, compact, safe) + navGap(compact) : navPlace(margin, compact, safe).top;
  // How wide the sections' stack is (`SectionStack`), for a pane to keep clear of it, and a phone's controls.
  const [stackWidth, setStackWidth] = useState(0);
  const stackClear = compact ? 0 : margin + safe.left + stackWidth + STACK_CLEAR;
  const near = compact ? edge : READING_MARGIN;
  // Work's rail of its parts gets room of its own. On a desktop its pane is that much wider, so the list keeps its
  // width; a phone's pane fills the screen, so there the list gives the room up.
  const railGutter = section?.id === 'work' ? railRoom(width, height) : 0;
  // A wide pane's glass has room for a rail beside its list, whether or not it has one (only Work does), so every wide
  // pane's glass is as wide as Work's, and the camera holds still between them. Without a rail, the list has the room.
  const railOf = (s: Section) => (s.size === 'wide' ? railRoom(width, height) : 0);
  // On a desktop, never so wide that it reaches the sections' stack at the top left.
  const glassWidthOf = (s: Section) => {
    const across = width - safe.left - safe.right;
    const own = paneWidth(s.size, across, edge) + railOf(s);
    return Math.min(own, compact ? Infinity : width - safe.right - edge - stackClear);
  };
  const listWidth = section ? glassWidthOf(section) : 0;
  // A pane with a ceiling, or only as tall as what's on it, keeps its top and its right edge where they'd be; where it's
  // shorter than the room, its foot lifts off the margin.
  const fit = section?.fits ? fitted[section.id] : undefined;
  const listBottom = Math.max(edge + safe.bottom, height - below - (fit ?? Infinity));
  const box: PaneBox | null = !section
    ? null
    : piece
      ? // The whole screen, inside the safe area: the glass's own tint keeps the scene showing through.
        { top: safe.top, right: safe.right, bottom: safe.bottom, left: safe.left }
      : reading
      ? { top: near + safe.top, right: near + safe.right, bottom: near + safe.bottom, left: near + safe.left }
      : compact
        ? { top: below, right: edge + safe.right, bottom: edge + safe.bottom, left: edge + safe.left }
        : { top: below, right: edge + safe.right, bottom: listBottom, left: width - edge - safe.right - listWidth };
  // What a section's list leaves of the screen, from the left, for the tree — kept while reading, so the camera
  // doesn't move under the glass. A phone's pane covers it all, so the camera stays.
  const clear = section && !compact ? Math.max(0.16, (width - edge - listWidth) / width) : 1;
  // The section whose list is open, in the nav: About, for Photos reached from it.
  const active = route.mode === 'select' && section ? section.within ?? section.id : null;

  const card: PaneCard | null = !section
    ? null
    : route.mode === 'view'
      ? {
          key: `view:${route.path}`,
          look: 'view',
          back: true,
          // Split in two, a piece draws its own Back and Home. It's handed its address with it, so one on its way out
          // keeps its own.
          ownHead: true,
          // It slides in from the right; going back to the piece before, from the left (`turn`, from its link).
          slide: (location.state as { turn?: number } | null)?.turn === -1 ? -1 : 1,
          node: (
            <PiecePath.Provider value={route.path}>
              <LoadGuard>
                <Suspense fallback={null}>
                  <route.Page />
                </Suspense>
              </LoadGuard>
            </PiecePath.Provider>
          ),
        }
      : route.mode === 'photo'
        ? {
            // Opened out, it's a new card at the new size: the glass moves with nothing on it, as for the list.
            key: `view:${route.path}${out ? ':out' : ''}`,
            look: inPlace ? 'select' : 'view',
            back: true,
            // Opened from the list, it slides in from the right, as a piece does; stepped to from the photo before
            // (an arrow, a swipe, a key), it's a quick fade, for looking through them fast.
            ...((location.state as { photoStep?: number } | null)?.photoStep ? { fade: true } : { slide: 1 as const }),
            expandable: !compact && section.expandable,
            node: <PhotoPiece index={route.index} />,
          }
        : {
            key: `select:${section.id}${expanded ? ':out' : ''}`,
            look: expanded ? 'view' : 'select',
            back: expanded,
            // Work's name scrolls away with its list, rather than stacking over Un-Selected Works'.
            titleScrolls: section.id === 'work',
            // Work's two parts, marked by its scrollbar, so it's plain there's more than the first.
            parts: section.id === 'work' ? WORK_PARTS : undefined,
            title: section.title,
            caption: section.caption,
            expandable: !compact && section.expandable,
            node: <section.Content />,
          };

  // On a touch screen, a tap on the tree sends a gust through it, as G does with a keyboard.
  const touched = useRef<{ id: number; x: number; y: number; at: number } | null>(null);
  const onSceneDown = useCallback((e: React.PointerEvent) => {
    touched.current = e.pointerType === 'mouse' ? null : { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp };
  }, []);
  const onSceneUp = useCallback(
    (e: React.PointerEvent) => {
      const down = touched.current;
      touched.current = null;
      if (!down || down.id !== e.pointerId || e.timeStamp - down.at > TAP.ms || Math.hypot(e.clientX - down.x, e.clientY - down.y) > TAP.slop) return;
      if (handle.current?.treeAt(e.clientX, e.clientY)) gust();
    },
    [handle, gust],
  );

  const vars = {
    '--hero-m': `${margin}px`,
  } as React.CSSProperties;

  return (
    <div className="hero" data-stage={stage} style={vars}>
      {/* The scene, beneath everything. */}
      <div
        className="fixed inset-0 touch-manipulation"
        style={{ backgroundColor: edges.top, backgroundImage: dusk ? EVENING_MEADOW : MEADOW }}
        onPointerDown={onSceneDown}
        onPointerUp={onSceneUp}
        onPointerCancel={() => (touched.current = null)}
      >
        <div className="hero-scene" data-ready={ready}>
          <LoadGuard>
            <Suspense fallback={null}>
              <SceneCanvas season={season} dusk={dusk} clear={clear} still={!!section} paused={covered} onReady={onReady} handle={handle} />
            </Suspense>
          </LoadGuard>
        </div>
      </div>
      {/* What Safari paints behind the status bar and the toolbar (EDGES): made afresh, by their keys, as their colours change. */}
      <div key={`top:${edges.top}`} aria-hidden="true" className="hero-edge-top fixed inset-x-0 top-0 z-[45]" style={{ background: edges.top }} />
      <div key={`foot:${edges.foot}`} aria-hidden="true" className="hero-edge-foot fixed inset-x-0 z-[45]" style={{ background: edges.foot }} />

      {overlay && (
        <>
          <HeroText
            shown={!section}
            margin={margin}
            safe={safe}
            compact={narrow}
            viewport={`${width}x${height}`}
          />

          {/* A press anywhere on the scene puts a list away. Reading, the margins are only margins. */}
          {section && !reading && <div aria-hidden="true" className="fixed inset-0 z-30" onPointerDown={close} />}

          <AnimatePresence>
            {card && box && (
              <SectionPane
                key="pane"
                card={card}
                box={box}
                layout={layoutOf}
                radius={piece ? 0 : compact ? 30 : 44}
                railGutter={railGutter}
                onExpand={onExpand}
                onBack={back}
                onClose={close}
              />
            )}
          </AnimatePresence>

          {/* The lists only as tall as what's on them, laid out unseen to find how tall that is. A phone's pane fills the
              screen whatever's on it. Not on arrival, when it would only hold up the rest; with a pane open, at once. */}
          {!compact &&
            (settledIn || section) &&
            SECTIONS.filter((s) => s.fits).map((s) => (
              <PaneMeasure key={s.id} width={glassWidthOf(s)} caption={s.caption} onHeight={onFitted[s.id]!}>
                <s.Content />
              </PaneMeasure>
            ))}

          {controls && route.mode === 'home' && (
            <Controls
              margin={margin}
              compact={compact}
              stackWidth={stackWidth}
              onGust={gust}
              onSeason={swapSeason}
              className={!controlsIn ? 'invisible' : paneSeen.current ? '' : 'hero-nav-in'}
            />
          )}

          {/* The sections: a stack of words at the top right, stepping over to the top left beside a pane. A phone's
              pane covers the screen, so there, with one open, the menu button stands in for it. */}
          {compact && section ? (
            <Navbar
              items={NAV_ITEMS}
              active={active}
              onSelect={choose}
              showName
              onHome={close}
              onIntent={onIntent}
              margin={margin}
              away={reading}
              className="hero-nav-in"
            />
          ) : (
            <SectionStack
              items={NAV_ITEMS}
              active={active}
              onSelect={choose}
              onIntent={onIntent}
              home={!section}
              away={reading}
              arrived={navIn}
              margin={margin}
              compact={compact}
              viewport={`${width}x${height}`}
              onWidth={setStackWidth}
            />
          )}
        </>
      )}
    </div>
  );
};

export default HomeHero;
