/**
 * The site's addresses, kept apart from the pages they open (components/Home/routes.tsx) so the build can read them
 * too: it writes a copy of the page at each one (devtools/route-pages.ts), so every address loads as a page of its
 * own, with no `#` in it.
 */

export type SectionId = 'about' | 'work' | 'writing' | 'photos' | 'contact';

/** Each section's address. Contact's opens home, with its name unfolded into its links (components/Home/contact.ts). */
export const SECTION_PATHS: Record<SectionId, string> = {
  about: '/about',
  work: '/works',
  writing: '/blog',
  photos: '/photos',
  contact: '/contact',
};

/** One photo, open on its own: counted from 1. */
export const photoPath = (index: number) => `${SECTION_PATHS.photos}/${index + 1}`;

/** The mood board's home: a room of its own, outside the one page. */
export const MUSEUM = '/mindmuseum';

/** Old addresses, and where they go now, so existing links still land. */
export const REDIRECTS: Record<string, string> = {
  // The mood board's.
  '/moodboard': MUSEUM,
  '/moodboard-museum': MUSEUM,
  // Keep This Vibe's, from when it was the DJX Project.
  '/works/djx-project': '/works/keepthisvibe',
};

/** A piece's address before it was renamed (in lower case), and its address now: a link to the old one still lands. */
export const MOVED: Record<string, string> = {
  '/works/spacialmusic': '/works/SpatialMusic',
};
