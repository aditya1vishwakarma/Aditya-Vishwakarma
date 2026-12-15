# Archived: the section panes

Retired when a section on a desktop or a tablet became a room across the whole screen
(`components/Home/SectionRoom.tsx`): the sections' names and the tree in a column at the left, the section's list on
the pane's frost beside it. The panes hid the rest of the site behind a choice, and changed size from section to section.
Kept for reference only: nothing imports these files, and they're excluded from the TypeScript build (`tsconfig.json`)
and from Tailwind's class scan (`index.css`).

Each file sits at the path it had in the project, under this folder, as it was the moment before.

| File | What it was |
| --- | --- |
| `components/Home/HomeHero.tsx` | The page with a list on a pane beside the tree: each section's pane size (`SECTIONS`, `paneWidth`, `glassWidthOf`), Contact's pane measured unseen to fit (`PaneMeasure`), the camera's `clear` share for the tree beside a pane, and the expanded view (`openedOut`, Work's open-out button, Photos reached `within` About). |
| `components/Home/sections.tsx` | About as a pane that filled the room: the portrait sized to its approaches by measuring (`PICTURE_*`), and its ways on at its foot — a mosaic of seven photos to Photos, and the museum's shelves (`WayOn`, `PhotosCard`, `MuseumCard`, `WAYS_ON`); and Photos' own grid, fitted to fill its pane exactly (`PhotosSection`, `fitGrid`). |

`SectionPane.tsx` itself is still the site's: it carries what's read (pieces and photos) on every screen, and a phone's
lists. Its open-out button and `onExpand` are left in it, unused.

To bring the panes back on a desktop, restore `HomeHero.tsx` from here, and `sections.tsx`'s About and Photos with it.
