import { createElement, lazy, type ComponentType } from 'react';
import { PHOTOS } from '../../constants';
import { MOVED, SECTION_PATHS, photoPath, type SectionId } from './addresses';

export { SECTION_PATHS, photoPath, type SectionId };

/**
 * The site is one page, and its address says what the pane shows: nothing
 * (home), a section's list, or a piece open to read. Work and the blog keep
 * the old site's addresses, so every link to them still lands. The addresses
 * themselves are in addresses.ts.
 */

/**
 * Each piece is loaded apart from the page: when it's opened, or ahead of that once the page is idle (`prefetchPieces`).
 * One already loaded is drawn as it's opened, straight away: not through `lazy`, which would hold it back a beat even
 * so (React waits up to 300ms to show what's suspended), leaving the piece's opening with nothing on it.
 */
const loaders: (() => Promise<unknown>)[] = [];
const page = (load: () => Promise<{ default: ComponentType }>) => {
  let loaded: ComponentType | null = null;
  const fetch = () =>
    load().then((m) => {
      loaded = m.default;
      return m;
    });
  loaders.push(fetch);
  const Lazy = lazy(fetch);
  const Page: ComponentType = () => createElement(loaded ?? Lazy);
  return Page;
};

/** The museum's code, loaded apart from the page: when it's opened, or ahead of that once the page is idle. Its images wait until it's opened. */
export const loadMuseum = () => import('../../pages/MoodBoardMuseumPage');

/**
 * Start every piece's code loading, and the museum's, for the page to call when it's idle, and the pieces' face with
 * them (Switzer, upright and italic, for their headings and italics, and Clash Grotesk for their words), so the first
 * opened has it in hand. A failure here is put right on opening one.
 */
export const prefetchPieces = () => {
  for (const load of [...loaders, loadMuseum]) load().catch(() => {});
  for (const face of ['1em Switzer', 'italic 1em Switzer', '400 1em "Clash Grotesk"']) document.fonts?.load(face).catch(() => {});
};

/** Every project and post, by its address, and the section whose list it's in. */
const PIECES: Record<string, { section: SectionId; Page: ComponentType }> = {
  '/works/placemarks': { section: 'work', Page: page(() => import('../../pages/works/Placemarks')) },
  '/works/keepthisvibe': { section: 'work', Page: page(() => import('../../pages/works/KeepThisVibe')) },
  '/works/locally-hosted-apps': { section: 'work', Page: page(() => import('../../pages/works/LocallyHostedApps')) },
  '/works/SpatialMusic': { section: 'work', Page: page(() => import('../../pages/works/SpatialMusic')) },
  '/works/AMDesktopRed': { section: 'work', Page: page(() => import('../../pages/works/AMDesktopRed')) },
  '/works/photo-captions': { section: 'work', Page: page(() => import('../../pages/works/PhotosScrapbooks')) },
  '/blog/app-icon-design': { section: 'writing', Page: page(() => import('../../pages/blog/AppIconDesign')) },
  '/blog/curation': { section: 'writing', Page: page(() => import('../../pages/blog/Curation')) },
  '/blog/nostalgia': { section: 'writing', Page: page(() => import('../../pages/blog/Nostalgia')) },
};

/** Addresses match whatever their case, as the old site's did. */
const PIECES_BY_LOWER = new Map(Object.entries(PIECES).map(([path, piece]) => [path.toLowerCase(), piece]));


export type PaneRoute =
  /** `contact`: Contact's address, which opens home with its word unfolded into its links (components/Home/contact.ts). */
  | { mode: 'home'; contact?: boolean }
  | { mode: 'select'; section: Exclude<SectionId, 'contact'> }
  | { mode: 'view'; section: SectionId; path: string; Page: ComponentType }
  | { mode: 'photo'; section: 'photos'; path: string; index: number };

/** What the pane shows at an address, or null for one the site doesn't have. */
export const routeFor = (pathname: string): PaneRoute | null => {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { mode: 'home' };
  const lower = path.toLowerCase();
  for (const [section, at] of Object.entries(SECTION_PATHS) as [SectionId, string][]) {
    if (lower !== at) continue;
    return section === 'contact' ? { mode: 'home', contact: true } : { mode: 'select', section };
  }
  const moved = MOVED[lower];
  const piece = PIECES_BY_LOWER.get(moved?.toLowerCase() ?? lower);
  if (piece) return { mode: 'view', section: piece.section, path: moved ?? path, Page: piece.Page };
  const photo = lower.match(/^\/photos\/(\d+)$/);
  if (photo) {
    const index = Number(photo[1]) - 1;
    if (index >= 0 && index < PHOTOS.length) return { mode: 'photo', section: 'photos', path, index };
  }
  return null;
};
