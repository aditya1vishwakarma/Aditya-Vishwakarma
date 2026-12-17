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
| `components/UI/meshGradient.ts` | The selected works' mesh gradients, made from each work's hex codes as Apple Music's are from an album's (`meshImage`, `meshPixels`): never committed, kept here when the card it was for went (below). |

**Retired since, without a file here:** the selected works' carousel. Past a view's worth of works (`PER_VIEW`: three
on a pane, four in a room or opened out), the row turned into a strip that snapped to each tile, sized
`calc((100cqw - var(--per) * 12px) / (var(--per) + 0.12))` so a sliver of the next showed, under `COLUMNS`' counts of
one, two and four. A room's works now wrap two up instead (`SelectedCard` in `components/Home/sections.tsx`), and it's in
the history from before. The two-up card's first look, never committed, went too: each card was its picture's own
background colour, the picture running to its edges with no seam, its words on that colour in an `ink` worked out for
each work (the field's hue at OKLCH lightness 0.25, or 0.985 on a dark field). After it came one card on the page's own
ground with a mesh of the work's colours (`meshGradient.ts` here, and `mesh` on each work's entry; the mesh drifted as
the card was pointed at, `mesh-drift` in `home.css`), the picture set in it with a shadow of its own, and the work's
`pills` outlined under its line; also never committed. A selected work is now its picture with no card round it, its
words under it, and its phone playing a recording of the work as it's pointed at.

**Retired since, without a file here:** Contact's page, a room on a desktop and a pane on a phone (`ContactSection`
in `components/Home/sections.tsx`): *Feel free to reach out!*, a line under it, the links as a list with an arrow each,
and on a phone the maker's mark at its foot. Contact's name now unfolds into its links where it stands
(`components/Home/contact.ts`). The page is in the history from before, and much as it was in `sections.tsx` here.

`SectionPane.tsx` itself is still the site's: it carries what's read (pieces and photos) on every screen, and a phone's
lists. Its open-out button and `onExpand` are left in it, unused.

To bring the panes back on a desktop, restore `HomeHero.tsx` from here, and `sections.tsx`'s About and Photos with it.
