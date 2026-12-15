# Archived: the nav pill

Retired when the home screen's sections became a stack of words at the top right
(`components/Home/SectionStack.tsx`), which steps over to the top left beside an
open pane, and Photos moved into About. Kept for reference only: nothing imports
this file, and it's excluded from the TypeScript build (`tsconfig.json`) and from
Tailwind's class scan (`index.css`).

The file sits at the path it had in the project, under this folder, so its
relative imports read as they did when it was live.

| File | What it was |
| --- | --- |
| `components/Layout/Navbar.tsx` | The nav as it was: on a desktop, a frosted pill in the top right corner (the small name, then About, Work, Blog, Photos, Contact), the open section on a white pill; on a phone, the Menu button and its menu. |

The phone's Menu button and menu are still live, in `components/Layout/Navbar.tsx`,
for when a pane is open on a phone. To bring the desktop pill back, take its
`!compact` branch from the file here.
