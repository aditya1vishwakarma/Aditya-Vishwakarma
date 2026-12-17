import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import * as ReactRouterDOM from 'react-router-dom';
import type { MapleHandle } from '../Maple/MapleScene';
import { seasonOf, type Season } from '../Maple/mapleConfig';
import LoadGuard from '../UI/LoadGuard';
import Navbar, { navBottom, navGap, navPlace, type NavItem } from '../Layout/Navbar';
import SectionStack from './SectionStack';
import { useSafeArea, type Insets } from './safeArea';
import { MOBILE_MAX, isCompact } from '../../constants';
import SectionPane, { VEIL_MS, railRoom, rectOf, type PaneBox, type PaneCard, type PaneClose, type Rect } from './SectionPane';
import SectionRoom, { roomColumn, treePlace } from './SectionRoom';
import NameFlight, { flightEnd, type Flight, type FlightEnd } from './NameFlight';
import { PiecePath, pieceColumn } from '../Writing/pieces';
import { useSplit } from './touch';
import Controls from './Controls';
import MediaCursor from '../UI/MediaCursor';
import { usePaintTheme, useTheme } from './theme';
import {
  AboutSection,
  PhotoPiece,
  WRITING_CAPTION,
  WorkSection,
  WritingSection,
  prefetchAbout,
  prefetchPhotos,
  prefetchWork,
} from './sections';
import { SECTION_PATHS, prefetchPieces, routeFor, type SectionId } from './routes';
import { CONTACT_LINKS } from './contact';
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
 * - a section, chosen from the stack: on a desktop or a tablet, its room
 *   (SectionRoom.tsx), across the whole screen — the sections' names and the
 *   tree in a column at the left, the camera drawn back so the tree stands
 *   small in it, the air stilled and the scene a still picture; the section's
 *   list on the pane's frost beside it. On a phone, its list on a pane that
 *   fills the screen. The name and the title step away until it's closed;
 * - a piece or a photo open to read, chosen from a list: on the pane, over the
 *   room, filling the screen, thickened to nearly solid; the nav goes up out of
 *   the way, and the scene, covered, stops drawing until it's back in view.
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

/**
 * Each section: its name in the nav, and its list's name and a line about it. In a room, About goes without the
 * list's name (`roomTitle`): the column's lit name says where the reader is, and its first lines are its own.
 *
 * Photos isn't a section of its own any more: its photos are About's, under their heading, and its address
 * (`/photos`) opens About on them (`AboutSection`). Nor is Contact: its name is in the nav with the sections', but it
 * unfolds into its links where it stands (`NAV_ITEMS`, contact.ts).
 */
const SECTIONS: {
  id: Exclude<SectionId, 'photos' | 'contact'>;
  label: string;
  title: string;
  roomTitle: boolean;
  caption?: React.ReactNode;
  Content: React.FC;
}[] = [
  { id: 'about', label: 'About', title: 'About', roomTitle: false, Content: AboutSection },
  { id: 'work', label: 'Work', title: 'Selected Works', roomTitle: true, Content: WorkSection },
  { id: 'writing', label: 'Blog', title: 'Writing', roomTitle: true, caption: WRITING_CAPTION, Content: WritingSection },
];

/** The nav's names: the sections', and last Contact's, which unfolds into its links rather than opening a section. */
const NAV_ITEMS: NavItem[] = [...SECTIONS.map(({ id, label }) => ({ id, label })), { id: 'contact', label: 'Contact', links: CONTACT_LINKS }];

/** A tap, on a touch screen: lifted this soon, and moved no further than this, or it's a drag or a press held. */
const TAP = { ms: 500, slop: 12 };

/** The keys that open a section, as its nav item does: W, P and B. About and Contact have none. */
const SECTION_KEYS: Record<string, SectionId> = { w: 'work', p: 'photos', b: 'writing' };

const WORK_PARTS = [
  { id: 'selected', label: 'Selected' },
  { id: 'unselected', label: 'Un-Selected' },
];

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
 * The name's face, in: Switzer, the headings' face (and Clash Grotesk, the text's, for what comes with it), asked
 * for outright. `document.fonts.ready` alone settles before the page has asked for them, so the type would come in in
 * Helvetica and change. A face that fails settles it all the same.
 */
const heroFonts = () =>
  Promise.all([document.fonts?.load('400 1em Switzer'), document.fonts?.load('400 1em "Clash Grotesk"'), document.fonts?.ready]).then(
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
  // The photos are About's, so their address, and each photo's, is About's too.
  const sectionId = route.mode === 'home' ? null : route.section === 'photos' ? 'about' : route.section;
  const section = SECTIONS.find((s) => s.id === sectionId) ?? null;

  // Filling the screen, the nav away: a piece, or a photo, inside the reading margin.
  const reading = route.mode === 'view' || route.mode === 'photo';
  // A piece fills the screen edge to edge, a layout of its own.
  const piece = route.mode === 'view';
  // On a desktop or a tablet, a section opens as a room, across the whole screen, and what's read opens over it.
  const room = !compact && !!section;
  // What Safari's bars meet (EDGES): a piece's glass while one's open to read, the scene otherwise.
  const edges = EDGES[piece ? 'piece' : 'home'][dusk ? 'evening' : 'day'];
  // The page's own colour, behind the scene: Safari's to fall back on for its bars, and what shows past its edges.
  useLayoutEffect(() => {
    const roots = [document.documentElement, document.body];
    roots.forEach((el) => (el.style.backgroundColor = edges.top));
    return () => roots.forEach((el) => (el.style.backgroundColor = ''));
  }, [edges.top]);
  const layoutOf = section ? (piece ? 'piece' : reading ? 'view' : `select:${section.id}`) : 'home';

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

  // A link within the site is the router's to follow, not the browser's: that way the page stays as it is (the scene
  // isn't loaded again) and it counts the step, for Back. A link to a file (an image, a prototype's page) or a
  // download is the browser's. A photo's cell hands on where it is, for the photo to open out of it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="/"]:not([href^="//"]):not([download])');
      if (!link || (link.getAttribute('target') ?? '_self') !== '_self') return;
      const to = link.getAttribute('href')!;
      if (/\.[a-z0-9]+$/i.test(to.split(/[?#]/)[0])) return;
      e.preventDefault();
      const from = link.hasAttribute('data-photo-cell') ? rectOf(link) : undefined;
      navigate(to, from ? { state: { from } } : undefined);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // The section's word, flying between the home page's stack and a room's column (NameFlight.tsx): on a desktop or a
  // tablet, and not with reduced motion. Coming, it's asked for as the word's pressed, and flown once the room's laid
  // out its name to land on; going, as the room's put away.
  const [flight, setFlight] = useState<Flight | null>(null);
  const flyingIn = useRef<{ id: string; stack: FlightEnd } | null>(null);
  const flies = !compact && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Whatever had the focus when the first pane opened, to hand it back once they're all closed.
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => {
    // From a room, its lit name flies home to its place in the stack.
    const from = room && route.mode === 'select' && flies && section ? document.querySelector<HTMLElement>('.room-name[aria-current] .room-name-word') : null;
    const to = section ? document.querySelector(`[data-stack-word="${section.id}"]`) : null;
    if (from && to && section) {
      setFlight({ id: section.id, label: section.label, way: 'out', stack: flightEnd(to), room: flightEnd(from) });
      from.style.visibility = 'hidden';
    }
    navigate('/');
  }, [navigate, room, route.mode, flies, section]);
  useEffect(() => {
    if (section) return;
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }, [section]);
  const choose = useCallback(
    (id: string) => {
      if (route.mode === 'select' && route.section === id) return close();
      if (!section) {
        opener.current = document.activeElement as HTMLElement | null;
        // From home, the word pressed is the one that flies into the room's column.
        const word = flies ? document.querySelector(`[data-stack-word="${id}"]`) : null;
        if (word) flyingIn.current = { id, stack: flightEnd(word) };
      }
      navigate(SECTION_PATHS[id as SectionId]);
    },
    [route, section, close, navigate, flies],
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
    // From a piece, to its list; from a photo, to About's photos — through the history, if that's where the reader
    // came from, so About is just as they left it.
    const list = route.mode === 'photo' ? SECTION_PATHS.photos : SECTION_PATHS[section.id];
    const from = route.mode === 'photo' ? [SECTION_PATHS.photos, SECTION_PATHS.about] : [list];
    const at = window.history.state?.idx;
    if (typeof at === 'number' && from.includes(steps.current.get(at - 1) ?? '')) navigate(-1);
    else navigate(list, { replace: true });
  }, [section, route.mode, navigate]);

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

  // Escape goes up a step: from a piece or a photo to its list; from a list to home.
  useEffect(() => {
    if (!section) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (reading) back();
      else close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [section, reading, back, close]);

  // Reading, the scene is covered: once the glass has thickened over it, it stops drawing until it's back in view.
  // A room under it is covered too, and isn't drawn either.
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    if (!reading) {
      setCovered(false);
      return;
    }
    // Once the glass has thickened, and a piece opening out of a room's column has landed over it.
    const timer = window.setTimeout(() => setCovered(true), VEIL_MS + 60);
    return () => window.clearTimeout(timer);
  }, [reading]);

  // Where the reader came from, as each step's taken: a piece opened from a room's list opens out of its column.
  const split = useSplit();
  const lastRoute = useRef(route);
  const cameFrom = useMemo(() => lastRoute.current, [location.key]);
  useEffect(() => {
    lastRoute.current = route;
  });
  const outOfColumn = route.mode === 'view' && room && split && cameFrom.mode === 'select';

  // A phone's list fills the screen, below its menu button; anything read fills it inside the reading margin, and a
  // piece edge to edge. On a desktop the pane is only for what's read, over the room.
  const edge = navPlace(margin, compact).right;
  const below = navBottom(margin, compact, safe) + navGap(compact);
  // How wide the sections' stack is (`SectionStack`), for a phone's controls to stop short of it.
  const [stackWidth, setStackWidth] = useState(0);
  const near = compact ? edge : READING_MARGIN;
  // Work's rail of its parts gets room of its own: a phone's pane fills the screen, so there the list gives it up.
  const railGutter = section?.id === 'work' ? railRoom(width, height) : 0;
  const box: PaneBox | null = !section
    ? null
    : piece
      ? // The whole screen, inside the safe area: the glass's own tint keeps the scene showing through.
        { top: safe.top, right: safe.right, bottom: safe.bottom, left: safe.left }
      : reading
        ? { top: near + safe.top, right: near + safe.right, bottom: near + safe.bottom, left: near + safe.left }
        : compact
          ? { top: below, right: edge + safe.right, bottom: edge + safe.bottom, left: edge + safe.left }
          : null;
  // In a room, where the tree's to stand in its column, for the camera: kept while reading over it, so the camera
  // doesn't move under the glass. A phone's pane covers the scene, so its camera stays.
  const place = useMemo(
    () => (room ? treePlace(width, height, safe, NAV_ITEMS.length) : null),
    [room, width, height, safe],
  );
  // The section whose list is open, in the nav: About, for its photos.
  const active = route.mode === 'select' && section ? section.id : null;

  // A photo opened from its cell, on a desktop: where the cell was, for it to open out of.
  const photoState = (location.state ?? {}) as { photoStep?: number; from?: Rect };
  const openedFrom = route.mode === 'photo' && !compact && !photoState.photoStep ? photoState.from : undefined;

  // What was open to read, as it's put away, and how the pane closes (`usePaneClosing`): a photo back into its cell
  // in About's mosaic, if it's on the screen, the photo flying home into it; a piece back into its room's column, its
  // page tucked under the column as the column narrows.
  const lastRead = useRef<typeof route | null>(null);
  if (route.mode === 'photo' || route.mode === 'view') lastRead.current = route;
  const closeTo = useMemo((): PaneClose | null => {
    const was = lastRead.current;
    if (compact || route.mode !== 'select' || !was) return null;
    if (was.mode === 'view') return split ? { column: { from: roomColumn(width), to: pieceColumn(width) } } : null;
    if (was.mode !== 'photo' || sectionId !== 'about') return null;
    const cell = document.querySelector(`[data-photo-cell="${was.index}"]`);
    if (!cell) return null;
    const r = rectOf(cell);
    return r.y + r.h > 0 && r.y < window.innerHeight && r.w > 0 ? { rect: r } : null;
    // Worked out once, as what was read is put away.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.mode, sectionId, compact]);
  const hiddenCell = useRef<HTMLElement | null>(null);
  const showCell = useCallback(() => {
    if (hiddenCell.current) hiddenCell.current.style.visibility = '';
    hiddenCell.current = null;
  }, []);
  useLayoutEffect(() => {
    if (compact || route.mode !== 'photo') return;
    const cell = document.querySelector<HTMLElement>(`[data-photo-cell="${route.index}"]`);
    if (cell === hiddenCell.current) return;
    showCell();
    if (cell) cell.style.visibility = 'hidden';
    hiddenCell.current = cell;
  }, [route, compact, showCell]);
  const onPaneGone = useCallback(() => {
    showCell();
    lastRead.current = null;
  }, [showCell]);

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
          // Opened from a room's list, it opens out of the room's column; otherwise it slides in from the right, and
          // going back to the piece before, from the left (`turn`, from its link).
          ...(outOfColumn
            ? { stack: { from: roomColumn(width), to: pieceColumn(width) } }
            : { slide: (location.state as { turn?: number } | null)?.turn === -1 ? (-1 as const) : (1 as const) }),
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
            key: `view:${route.path}`,
            look: 'view',
            back: true,
            // Opened from its cell in the mosaic, it opens out of the cell; stepped to from the photo before (an arrow,
            // a swipe, the filmstrip), it's a quick fade, for looking through them fast; by its address, it slides in.
            ...(photoState.photoStep ? { fade: true } : openedFrom ? { open: openedFrom } : { slide: 1 as const }),
            node: <PhotoPiece index={route.index} from={openedFrom} />,
          }
        : compact
          ? {
              key: `select:${section.id}`,
              look: 'select',
              // Work's name scrolls away with its list, rather than stacking over Un-Selected Works'.
              titleScrolls: section.id === 'work',
              // Work's two parts, marked by its scrollbar, so it's plain there's more than the first.
              parts: section.id === 'work' ? WORK_PARTS : undefined,
              title: section.title,
              caption: section.caption,
              node: <section.Content />,
            }
          : // On a desktop a section's list is in its room, not on the pane.
            null;
  // The room's laid out its lit name: the word pressed in the stack flies to it.
  useLayoutEffect(() => {
    const asked = flyingIn.current;
    if (!asked || !room || !section || asked.id !== section.id) return;
    flyingIn.current = null;
    const name = document.querySelector('.room-name[aria-current] .room-name-word');
    if (name) setFlight({ id: section.id, label: section.label, way: 'in', stack: asked.stack, room: flightEnd(name) });
  }, [room, section]);
  const landed = useCallback(() => setFlight(null), []);
  // The word in flight, at whichever end it's leaving or landing.
  const inFlight = flight?.id ?? flyingIn.current?.id ?? null;

  // What the room has on its glass: the section's list, whatever's open over it.
  const roomCard = useMemo(
    () =>
      section && {
        key: section.id,
        title: section.roomTitle ? section.title : undefined,
        caption: section.caption,
        // Work's two parts, by a rail at the glass's right: four cards fill the glass, so it's plain there's more.
        parts: section.id === 'work' ? WORK_PARTS : undefined,
        node: <section.Content />,
      },
    [section],
  );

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
              <SceneCanvas
                season={season}
                dusk={dusk}
                clear={1}
                place={place}
                still={!!section}
                calm={room}
                paused={covered}
                onReady={onReady}
                handle={handle}
              />
            </Suspense>
          </LoadGuard>
        </div>
      </div>
      {/* What Safari paints behind the status bar and the toolbar (EDGES): made afresh, by their keys, as their colours change. */}
      <div key={`top:${edges.top}`} aria-hidden="true" className="hero-edge-top fixed inset-x-0 top-0 z-[45]" style={{ background: edges.top }} />
      <div key={`foot:${edges.foot}`} aria-hidden="true" className="hero-edge-foot fixed inset-x-0 z-[45]" style={{ background: edges.foot }} />

      {overlay && (
        <>
          {/* Over a picture, the pointer becomes an iPad's soft circle. */}
          <MediaCursor />
          <HeroText
            shown={!section}
            margin={margin}
            safe={safe}
            compact={narrow}
            viewport={`${width}x${height}`}
          />

          {/* On a phone, a press anywhere on the scene puts a list away. Reading, the margins are only margins. */}
          {compact && section && !reading && <div aria-hidden="true" className="fixed inset-0 z-30" onPointerDown={close} />}

          {flight && <NameFlight key={`${flight.way}:${flight.id}`} flight={flight} onDone={landed} />}

          {/* A section's room, on a desktop or a tablet: under anything read, which opens over it. */}
          <AnimatePresence>
            {room && roomCard && (
              <SectionRoom
                key="room"
                items={NAV_ITEMS}
                active={section!.id}
                onSelect={choose}
                onIntent={onIntent}
                onHome={close}
                season={season}
                onSeason={setSeason}
                card={roomCard}
                covered={covered}
                under={reading}
                flying={!!inFlight && inFlight === section!.id && flight?.way !== 'out'}
                receding={route.mode === 'view' && split}
                width={width}
                height={height}
                safe={safe}
              />
            )}
          </AnimatePresence>

          <AnimatePresence custom={closeTo} onExitComplete={onPaneGone}>
            {card && box && (
              <SectionPane
                key="pane"
                card={card}
                box={box}
                layout={layoutOf}
                radius={piece ? 0 : compact ? 30 : 44}
                railGutter={railGutter}
                onExpand={() => {}}
                onBack={back}
                onClose={close}
              />
            )}
          </AnimatePresence>

          {controls && route.mode === 'home' && (
            <Controls
              margin={margin}
              compact={compact}
              stackWidth={stackWidth}
              viewport={width}
              season={season}
              onSeason={setSeason}
              onGust={gust}
              // Back from a room, a beat after its column's names have faded from under where it stands.
              className={!controlsIn ? 'invisible' : paneSeen.current ? (compact ? '' : 'hero-controls-back') : 'hero-nav-in'}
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
              active={room ? null : active}
              onSelect={choose}
              onIntent={onIntent}
              // On a desktop a section's room has the sections' names in its column: the stack steps aside for it.
              home
              gone={room}
              hide={inFlight}
              away={reading && !room}
              arrived={navIn}
              margin={margin}
              compact={compact}
              viewport={`${width}x${height}`}
              onWidth={setStackWidth}
              unfold={route.mode === 'home' && !!route.contact}
            />
          )}
        </>
      )}
    </div>
  );
};

export default HomeHero;
