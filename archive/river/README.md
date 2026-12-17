# Archived: the river

Retired when a lake took its place between the knoll and the far hill (`SHORE` in `components/Maple/scenery.ts`,
`lakeColour` in `components/Maple/materials.ts`). Kept for reference only: nothing imports these files, and they're
excluded from the TypeScript build (`tsconfig.json`) and from Tailwind's class scan (`index.css`).

The river ran across the plain in front of the far woods, about 96–158 m out, from behind the knoll on the left to
behind the far hill on the right. As it was last: flowing to the right, its ripples carried downstream; from this low
mostly a mirror, of the far woods behind it (read off their outline, `buildWoodsLine`, which the lake still uses for
the woods' reflection along its far shore), the ridges beyond, its far bank's lip and the sky; its own colour showing
only where a ripple turned toward the eye; and the sun glinting on it now and then, by day.

The river as it first shipped, a still band of blue with the sky caught down its middle, is in the history at
`ce7fba4`.

| File | What it was |
| --- | --- |
| `components/Maple/river.ts` | Its parts, each from the file it lived in: `WATER`, its settings (from `mapleConfig.ts`); its course, `RIVER`, `inRiver` and `buildWoodsLine` (from `scenery.ts`); and `RIVER_GLSL`, `SKY_GLSL` and the ground's material as it painted the river (from `materials.ts`). |

To bring it back: put `WATER` and the river's colours back in `mapleConfig.ts`; its course, `RIVER` and `inRiver` back
in `scenery.ts` in place of the lake's shore, and `inRiver` back where `inLake` keeps the grass and the woods clear
(`grass.ts`, `buildGrove`); and the ground's material back in `materials.ts`, with `SKY_GLSL` shared with the sky's.
