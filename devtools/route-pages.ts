import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { BLOG_POSTS, PHOTOS, PROJECTS } from '../constants';
import { MOVED, MUSEUM, REDIRECTS, SECTION_PATHS, photoPath } from '../components/Home/addresses';

/**
 * A page at every address, for the build. The site's addresses are plain paths (/works/placemarks), and GitHub Pages,
 * which serves it, has no way to answer every path with the one page: an address with no file is a 404. So the build
 * writes a copy of index.html for each, where GitHub Pages looks for it: /works/placemarks is served from
 * works/placemarks.html, with no redirect. An address that's also a folder (/works, with the pieces in it) gets
 * works/index.html too, so it's a page whichever GitHub Pages picks. And 404.html is the page as well, for an address
 * written another way (/Works/Placemarks): the page opens it all the same, or goes home.
 *
 * The addresses are read from the site's own lists (constants.ts, components/Home/addresses.ts), so a piece added
 * there gets its page with no more to do.
 */
export const sitePaths = (): string[] => {
  const pieces = [...PROJECTS, ...BLOG_POSTS].map((p) => p.path).filter((path) => !path.includes('#'));
  const photos = PHOTOS.map((_, i) => photoPath(i));
  return [...new Set([...Object.values(SECTION_PATHS), ...pieces, ...photos, MUSEUM, ...Object.keys(REDIRECTS), ...Object.keys(MOVED)])];
};

const routePages = (): Plugin => {
  let outDir = 'dist';
  return {
    name: 'route-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const page = readFileSync(join(outDir, 'index.html'), 'utf8');
      const write = (file: string) => {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, page);
      };
      const paths = sitePaths();
      for (const path of paths) {
        write(join(outDir, `${path.slice(1)}.html`));
        if (paths.some((p) => p.startsWith(`${path}/`))) write(join(outDir, path.slice(1), 'index.html'));
      }
      write(join(outDir, '404.html'));
    },
  };
};

export default routePages;
