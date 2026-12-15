# Archived: the type's haze

Retired when the home page's type went plain on the scene: the name and the title
lost their shadow and their haze, and the sections' stack is inked by what's behind
it instead (`components/Home/SectionStack.tsx`). Kept for reference only: nothing
imports these files, and they're excluded from the TypeScript build (`tsconfig.json`)
and from Tailwind's class scan (`index.css`).

Each file sits at the path it had in the project, under this folder.

| File | What it was |
| --- | --- |
| `components/Home/TextHaze.tsx` | A soft haze behind a block of text, in the shape of its lines: the scene behind blurred and darkened a touch, drawn as a mask. |
| `components/Home/haze.css` | Its rules, from `components/Home/home.css`: `.hero-haze`, which fades by its blur and tint, never its opacity. |

The shadows went with it: the name's was `0 0 0.22em rgba(16, 32, 20, 0.46), 0 0.014em 0.055em rgba(16, 32, 20, 0.5)`,
and the title's `0 0 14px rgba(16, 32, 20, 0.55), 0 1px 3px rgba(16, 32, 20, 0.6)` (tighter under 24px:
`0 0 8px rgba(16, 32, 20, 0.72), 0 1px 2px rgba(16, 32, 20, 0.85)`), behind hazes tinted `rgba(16, 32, 20, 0.15)`
(0.25 for the title under 24px) and blurred 24px. Measured against the scene (WCAG 2.2), they kept the name at 3:1 on
99% of its letters' pixels and the title on all of them.

To bring it back, move the file to its original path, its rules back into `home.css`, and the shadows and
`<TextHaze>`s back into `HeroText` in `components/Home/HomeHero.tsx`.
