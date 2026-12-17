# Site rules

The site is one page: the maple scene, and a pane over it. These are the rules it's built to. Keep to them when you add to it.

## One page

- Every address except the museum's (`/mindmuseum`) renders the one page, `components/Home/HomeHero.tsx`. The address says what the pane shows. The addresses are in `components/Home/addresses.ts`, and what each opens is in `components/Home/routes.tsx`.
- Addresses are plain paths, with no `#`: `/works/placemarks`. The site is on GitHub Pages, which can't answer every path with the one page, so the build writes a copy of it at each address (`devtools/route-pages.ts`, run by `vite.config.ts`), and `404.html` for any other. Nothing to set up in GitHub or Cloudflare.
- Old addresses keep working: `/works/…` and `/blog/…` open that piece, and `/works` and `/blog` open the lists. A piece that's been renamed keeps its old address too (`MOVED`), as do the old redirects (`REDIRECTS`, both in `addresses.ts`). An address the site doesn't have goes home.
- The old hash addresses (`/#/works/placemarks`), from before, are turned into their paths as the page loads (the first script in `index.html`), so a link shared then still lands.
- Links within the site are plain links (`href="/works/placemarks"`). The page routes them itself, without loading again, so the pane's Back and the browser's back button agree. A link to a file (an image, a prototype's page) is left to the browser.
- To add a project or a post:
  1. Write its page under `pages/works` or `pages/blog`, using `WritingLayout` and `Prose`.
  2. Give it an entry in `constants.ts` (`PROJECTS` or `BLOG_POSTS`, with its `path`). The piece reads its details from there: its subheading (a project's `description`, a post's `excerpt`), date, role or read time, category, and a project's `tools`. A prop on `WritingLayout` overrides any of them.
  3. Add its address to `PIECES` in `routes.tsx`, with `page(() => import(…))`, so it's loaded apart from the page.

  See `components/Writing/renamewriting.md`.

## The pane's states

1. **Collapsed (home).** No pane: the scene and the name, with the sections stacked in the top right (see Nav). The title (Product Manager, Based in San Francisco) is put away for now: commented out in `HeroText` (`HomeHero.tsx`), and laid out with the name again if it's brought back.
2. **contentSelect (a section's list).** Chosen from the sections' stack (on a phone, its menu).
   - **On a desktop or a tablet (`roomy`), a section opens as a room,** across the whole screen, not on a pane: see Rooms. There are no list panes there any more, and nothing resizes between sections.
   - **On a phone,** its list is on a pane: frosted glass (an 84% tint), filling the screen below the menu button, whatever's on it.
     - **Head:** the section's name and close. A section's line about itself (Writing) sits directly under its name, as the first thing on the glass, and scrolls away under the head.
     - **Work's name** scrolls away with its list rather than staying in the head, so it never stacks over Un-Selected Works. Only the buttons stay, and only the glass's top edge blurs.
     - **Scene:** it keeps drawing behind, the wind settles, and the clouds thin away (see Clouds). Of the daisies that sway, only 5% go on swaying, while the tree sways on. They settle one at a time over about 2.4s, and take it up again at home (`FLOWERS_BESIDE` in `components/Maple/MapleScene.tsx`).
3. **contentView (a piece open to read).** Chosen from a list: a project, a post, or a photo from About's photos.
   - **Look:** the glass thickens to 94% solid over about 0.9s (`--glass-veil` over the tint). A project or a post takes the whole screen, square-cornered, inside the safe area, its glass's tint keeping the scene showing through; a photo fills the screen inside the reading margin.
   - **Over a room** (desktop and tablet), it's on the pane, which slides in over the room from the right and out again to it. The room stays where it was under it, scrolled as the reader left it, and isn't drawn once the glass has thickened over it.
   - **Head:** the same for everything, Back (to the list) and close. The exception is a project or a post split in two (see Content pages), which draws its own Back and Home in its left column; the pane's head steps aside for it (`ownHead` on the card).
   - **Nav:** the sections' stack (on a phone, the menu button) moves up off the screen.
   - **Scene:** it stops drawing once the glass has thickened, and starts again when the pane leaves this state. The camera doesn't move.
4. **expandedView** (a list opened out to fill the screen: Work's, and Photos' grid) is retired: a room is already as wide as the screen leaves it, and the photos are About's. Its code is kept in `archive/section-panes/`.

**A photo** opens from About's photos, in contentView. Back goes to them, as the reader left them.
- **Out of its cell, and back** (desktop and tablet): the pane opens out of the photo's cell in the mosaic rather than sliding in — clipped to the cell (its 4px corners) and opened to its box on the pane's spring — while the photo itself flies from the cell to its place, on the preview the cell had already decoded, the full photo coming in over it (`open` on the card, `PhotoPiece` in `sections.tsx`). The cell is hidden while its photo's out. Back or Escape reverses it: the glass closes round the cell and the photo flies home into it (`usePaneClosing`), if the cell's on the screen; if not, the pane slides away as before. Once closed it's held closed and hidden until it's taken away, so there's never a frame of the whole pane between.
- **Between photos:** a plain quick fade, not the notecard's turn.
- **On a touch screen** (a phone, or a tablet without a mouse), a photo is handled by touch (`components/Home/photoGestures.ts`):
  - No arrow buttons. They're still there for screen readers.
  - The photo takes the pane's whole width, to within 8px of the glass's sides.
  - A swipe across steps to the next or the last photo: 56px across, or a quick flick. The next one slides in from the side it was swiped toward. A drag up or down does nothing.
  - A pinch zooms up to 4×, and a double tap zooms to 2.5× where it's tapped, or back out. Zoomed, a drag moves the photo about, but never so far that a gap opens at an edge. The zoomed photo is clipped to its own room, below the head.
  - A computer keeps its arrow buttons and keys.

**The head** floats over what's on the glass. Whatever scrolls up under it blurs away progressively (three layers of blur, strongest at the top), with a touch of tint once anything is under it. Its height is fixed for each look, so nothing on the glass jumps.

**Navigating:**
- Escape goes up one level: from a piece or a photo to its list (a photo's is About), then from a list or a room to home. With a room's controls open, it closes them first.
- Back goes back through the history when the list is where the reader came from, and otherwise to the list.
- Stepping between photos replaces the history entry, so Back still goes straight to the grid.

## Margins

- **Desktop:** one margin, 36px, on every edge.
  - The sections' stack: at home, its words' letters end on the right margin; beside a pane, they start on the left one. Its first row's top is on the top margin, level with the controls' pill. Each word's pill hangs past the margin by its own padding.
  - The name's last baseline sits on it (and the title's, when it's there).
- **contentView:** the pane comes nearer, 18px from every edge, for the room. Nothing else is there to line up with, since the nav has gone.
  - **A project or a post** has no margin: its pane takes the whole screen, with square corners (a layout of its own, `piece` in `HomeHero.tsx`).
- **A room** has no margin either: its column and its glass run to the screen's edges, inside the safe area. The column's names and the glass's first line start on one line, 28–44px down by the screen's height (see Rooms).
- **Phone:**
  - The type sits on a 24px margin.
  - The menu button and the pane sit 14px from the edges (`navPlace` in `components/Layout/Navbar.tsx`). The sections' stack, at home, is type: its letters end on the 24px margin, and its first row is level with the controls' pill.
  - In contentView the pane takes the top as well, still 14px in.
- **Edge to edge:** the page is drawn under a phone's status bar, notch and home bar (`viewport-fit=cover` in `index.html`), so the scene fills the whole screen.
  - Everything placed on the margins is placed inside the safe area: the nav, the controls, the pane and the type, each on its margin plus the inset on that side.
  - Script reads the insets with `useSafeArea` (`components/Home/safeArea.ts`); CSS uses `env(safe-area-inset-*)`. Both are zero on a screen without them.
  - **In Safari 26 and 27 (iPhone and iPad)** the strips under the status bar and behind the toolbar are painted by Safari, not the page. It paints each solid, in the plain colour of the full-width pinned element at that edge, or else the page's background. It ignores `theme-color`. Only a page that has scrolled shows its own pixels under them, so the fixed scene can't reach behind the clock or the toolbar in a Safari tab, and the strips can't be made clear.
    - So the page lays a strip of its own along each edge, in the colour of what Safari's strip meets there, read off the page on a phone (`EDGES` in `HomeHero.tsx`):
      - **Home and the lists:** the scene. Sky at the top, `#69B9EC` by day and `#1C284E` by night; grass at the foot, `#9AC060` and `#49693A`.
      - **A piece open to read:** its glass, which fills the screen inside the safe area, edge to edge. The same for every piece (`WritingLayout`): `#FAF9F8` at the top and `#F1F5EA` at the foot by day, where the grass shows faintly through; `#2C3239` and `#2D3537` by night. What's read passes under them as it scrolls, but at rest every piece's top edge is this glass.
    - The top strip is as deep as the safe area there; on a touch screen with no inset at the top (an iPad), it's a pixel, so Safari still has it to read.
    - The foot strip is as deep as the safe area there too, but with Safari's toolbar up on a phone there's no inset at the foot: the page ends at the toolbar. So on a touch screen it's never less than 6px on the screen, and runs 8px on past the foot, under the toolbar. Without it, Safari read the scene's own sky there and painted the toolbar blue under the grass.
    - Safari reads a strip's colour as it appears, not when it changes. So the strips are made afresh (keyed by their colours) when the look turns over (dark mode is evening) or a piece opens or closes, and Safari's strips turn with them.
    - Behind them, the top strip's colour: the scene's container has it as a plain colour under its gradient, and the page's `html` and `body` take it.
    - They sit over the panes (z-index 45), so those never become what Safari reads. Anything that should own the strips, like a lightbox, goes above them.

## Breakpoints

- **Phone layout for the pane and the nav** (the pane filling the screen, and with one open, the sections behind a menu button): a screen narrower than 740px, or shorter than 500px, which is a phone held sideways (`isCompact` in `constants.ts`).
- **The lists** follow the layout. On a phone's pane, over the tree, they get the phone's rows; in a room (a tablet and up), the desktop's tiles and rows. Tailwind's `roomy:` variant (`index.css`) is that same split, 740px wide and 500px tall, the other side of `isCompact`: keep the two together.
- **The name** (and the title, when it's there) arranges by width alone.
  - Alone, the name sits at the bottom left, set back to fit between the margins wherever it would run past them (`--fit`). In capitals it's wider than it was: 1105px of a laptop's 1512.
  - With the title, from 740px wide, they always share one baseline on the bottom margin: the name at the left, the title at the right. A phone held sideways does this too.
  - Where they'd run into each other (an iPad, a smaller window), both are set smaller, in proportion, until they fit with 48px between. The title goes no smaller than 13px, and past that only the name shrinks (`--fit`, worked out in `HeroText` in `HomeHero.tsx`).
  - Below 740px, the title stands above the name, flush left, and the name runs from the left margin to the right one: 15vw would carry *VISHWAKARMA* past the right margin, so it's set back to fit the room between the margins (`--fit` again).
- **A piece splits in two** from 1024px wide and 500px tall (an iPad on its side and every desktop), Tailwind's `split:` variant (`index.css`) and `SPLIT_QUERY` (`constants.ts`): keep the two together. Narrower, it's stacked. Within either, writing goes by width, Tailwind's `md:` (740px and up).
- **Type scales with the screen** rather than jumping at breakpoints:
  - the name: a tenth of the width, never more than a quarter of the height, then smaller if it must be to fit beside the title; on the phone layout, the width between the margins, never more than a fifth of the height
  - the hero title: by the screen's shorter side, 15–24px (as small as 13px to fit beside the name); on the phone layout 13–17px
  - list names and article titles: `clamp()` between a phone size and a desktop size
- **Phone lists keep to the least it takes to choose:**
  - a selected work is a row with a small picture, its name, and what it is
  - un-selected works and posts are cards of their own (see *Pointing at things*), with no dividers between, and no role or date
  - an un-selected work: its name, and its line cut to two
  - a post: its name, its line cut to two, and how long it is to read under them
  - a card's line is 14px, a step down from its 20px name, so the name leads
  - small capitals drop to 10.5px

## Motion

- **A room never changes size between sections:** only what's on its glass changes (see Rooms). On a phone, and for what's read, the pane still moves as below.
- **Nothing on the glass is laid out again while the glass changes size.** Content reflowing during a resize stalls the main thread, badly in Firefox.
  - The glass sets off at once (0.44s). Meanwhile what was on it fades out (0.16s), held at the width it had.
  - The next card is built during the move, at the width and height it will have (`usePaneHeld` gives the height), and fades in as the glass lands. It's laid out once, never again frame by frame. It's built unseen during the move rather than after, because building it after the glass lands puts its cost in the very frame where it starts to fade in.
- **The order, every time:** the glass moves, then the card comes in, then its pictures. Opening Photos out takes about 0.8s: the glass in 0.44s, then the grid, with the 32 photos on it if they're in hand (see Photos), by about 0.6s.
- **New content at the same size:** the next card is built beneath the old one as soon as the old one starts to leave, and comes in once it has gone (the notecard turn). Building it can't hold the turn up.
- **A piece opened from a room's list opens out of the room's column** (split in two; `stack` on the card, `STACK` in `SectionPane.tsx`):
  1. The column widens from the room's width to the piece's (0.3s), turning to its grey over the room's own column, whose names fade from under it, and its Back and Home and rule come up on it.
  2. The piece's column comes in from the left: the title leading, on its spring, then the line under it and the details.
  3. The page comes out from under the column to the glass's edge (0.62s), as a card drawn from the bottom of a stack, its edge shaded until it lands. The pane's clip and the page share one curve for each step, so the glass's edge and the page's travel together.
  - **Back to the room reverses it:** the page slides back under the column and the column's parts go to the left (0.36s), then the column narrows to the room's (0.22s) and gives back to it as the pane goes; the room's names come in again.
  - A piece reached by its address, or from the pieces either side, still slides as below. So does every piece on a tablet held upright, where it isn't split.
- **A piece is pulled across** instead of turning, its title first, as if a hand had hold of it (`slide` on the card, `PULL` in `WritingLayout.tsx`).
- **A piece's code, once loaded, is drawn the moment it's opened** (`page` in `routes.tsx`), not through `lazy`, which would hold it back up to 300ms even so and leave its opening with nothing on it.
  - **Its card only fades** (0.15s in, 0.26s out), so the column's furniture — its grey, Back and Home, its rule — stays put from one piece to the next. The piece moves its own parts: the title, and the rest (the line under it, the details, and the page).
  - **Coming:** the title springs in from 120px to the right, lively (a spring of 0.5s, bounce 0.32), overshooting a few pixels and settling; the rest follows 0.09s behind from 72px, on a softer spring (0.62s, bounce 0.18), so it lands last. Going back to the piece before (its link's `turn`), all from the left.
  - **Going:** the title's pulled away first, 80px the other way from the piece coming, in 0.18s; the rest 0.05s after it, 40px, in 0.22s. The next piece's parts start 0.1s after the last one's start to go.
  - The column's edges mask what crosses them, so the title seems drawn out from behind the divider.
  - **Each part runs its own motion,** rather than waiting on its card's cue: a piece whose code is still loading arrives after its card has, and would otherwise stay hidden.
  - Going anywhere but another piece, a piece just fades with its card. The pane's scroll never goes sideways, so nothing in motion brings up a scrollbar. Not with reduced motion: then pieces fade.
- **Frosted glass is moved or tinted, never faded.** Safari paints faded frosted glass white.
  - To thicken it, animate the opacity of an overlay inside the glass.
  - To move the nav away, use `translate`.
- **Animate the whole `transform`, and `opacity`.** The browser runs those off the main thread. Avoid framer's `x`/`y` and layout properties. The one exception is the pane's edges during a resize, when there's nothing on it.
- **Reduced motion:** cards only fade, and the glass and the nav move at once.

## Performance

- **The order on arrival:** each step is there without waiting on the next.
  1. The meadow, painted by `index.html` itself, by day or night, before any script has loaded. Its colours are `MEADOW` and `EDGES` in `HomeHero.tsx`: keep them together. The museum's address skips it.
  2. The name, then the title, in the first, small bundle. They fade up by 1.65s from when the fonts are in (or 0.9s without them), in opacity alone, so they keep moving while the scene is built (`home.css`).
  3. The scene, in a chunk of its own with three.js (`SceneCanvas.tsx`). It's fetched from the start, and fades up over the meadow as soon as it has drawn.
  4. The sections' stack, as soon as the name's up: 1s after the type starts (`NAV_AFTER_NAME_MS`), whether or not the scene has come. It shows the page can be got around while the rest is still loading. It lifts into place as its words' ink fades up (see Nav).
  5. The controls, once the title is up and the scene has been up for a second, since they act on the scene. They wait no longer than 4s after the type starts (`CONTROLS_LATEST_MS`), for a scene that's slow or never comes. Neither the nav nor the controls wait at all with a pane open.
  6. Once the page is idle: the off-screen measuring of the lists that `fit` (at once, if a pane is open), the code of the pieces and the museum, the gallery's previews (see Photos), and last, About's pictures.
- **What's loaded apart from the page** is wrapped in `LoadGuard` (`components/UI/LoadGuard.tsx`), so a chunk that fails, or a screen with no WebGL, costs only that part, not the whole page.
- **The name and title's entrance animates opacity alone.** No masks, filters or paired transforms: those stick, or slide the letters about, while the scene is being built.
- **About's pictures** (the portrait and the museum's shelves) are fetched on every screen, except on a connection saving data, and as soon as About is pointed at; its photos are the gallery's previews (see Photos). The portrait and the photos, once decoded, come in with their card, with no wait and no fade of their own (`heldImages` in `sections.tsx`). They're the one exception to the glass, card, pictures order, and only because they cost nothing by then. Opened before they're decoded, they come in as any other.
- **A piece's code and the museum's** are fetched at idle on a connection that's neither slow nor saving data. The museum's images wait until it's opened.
- **A pane's pictures wait for the glass to land and the card to come in** (`usePaneSettled`, per card). A photo after a photo doesn't wait, so stepping through them stays quick.
- **They come in four a frame**, in the order they're laid out, so the browser never decodes and draws a whole grid in one frame. Each fades up only once it's decoded.
- A section's pictures start loading when its word in the stack is pointed at or focused: Work's, and About's, which on a desktop starts Photos' previews too. On any screen, pointing at About's photos, or touching them, starts the rest.
- Content images use `decoding="async"`, so a large picture never holds up a frame.
- A pane's pictures are never `loading="lazy"`: they're all in view once the pane rests, and Safari can leave a lazy picture in a clipped frame unloaded. Prefetched pictures are decoded ahead too.
- The scene draws 30fps in calm air and 60fps during a gust or a camera move. It draws nothing while contentView covers it: then it's a still picture, drawn again only while something it shows changes (the season, the night) and until that's done (`Settling` and `wake` on the `Pacer` in `MapleScene.tsx`). In a room it goes on drawing at its calm pace, as the tree sways in the column. Everything a room does besides — its edges, its cascades, its pointer, the cards' shuffle, the flights — is the page's, never the scene's: none of it asks the scene for a frame.

## Pointing at things

- **The home screen isn't selectable:** a stray tap, a double tap or a long press on a phone highlights nothing, and there's no grey tap flash. What's on the pane can still be selected and copied (`.hero` in `home.css`).
- **Pictures are never selected,** anywhere on the site: words dragged across, or a press held on a phone, select the words around a picture, a video or an icon, and never wash it in the selection's blue (`img, video, svg` in `index.css`, in the base layer, so anything that asks otherwise wins). The prototypes keep their own: their screens select nothing.
- **Lifting:** a row or tile pointed at, or tapped, is lifted onto the site's off-white, `--color-background` (#FBFAF8) at 80%. It's not a green tint, and titles don't turn green.
  - **A work in a room**, selected or un-selected, is its picture, so it isn't lifted onto the off-white: it answers whole, picture and words at once. Pointed at, focused or tapped, all of it grows 3%, as one piece, its picture's shadow deepening; its phone, where it has a recording, plays it (see Work); and the arrow slides in. On the room's names' ease (0.6s). With reduced motion it doesn't grow or play. Focused, a 2px ring in charcoal (cream by night) stands 5px off its picture.
- **Over a picture, the pointer is an iPad's disc** (`components/UI/MediaCursor.tsx`): with a mouse or a trackpad, wherever it rests on a photo or a video — About's mosaic, the filmstrip, a photo open on its own, a piece's pictures and galleries — or anywhere on a selected work in a room, its words too (`data-media`), the arrow gives way to the prototypes' own disc (`.ghost` in `public/prototypes`): black at 35% with a 1px white hairline at half, no shadow, so it reads on light pictures and dark ones and by night. 36px, a touch under the prototypes' on a laptop (54px at the phone's 76%), as it rests on what it's over rather than stands for a finger. It grows in from a dot as it comes on, follows with a touch of give, presses in to 78% as it's pressed (the prototypes' tap), and shrinks away as it leaves, the arrow back at once. The arrow's hidden over them by a static rule (`home.css`), so nothing's restyled as the pointer comes and goes. Not on a touch screen, not over a frame (a prototype's, which the page can't see into), nor a picture under 32px, nor anything inside `[data-no-media-cursor]`.
- **On the thickened glass of contentView** (the pane's `view` look) the glass is nearly that colour already, so a faint grey edge and a soft shadow show the lift as well.
- **Arrows:** a card's arrow slides in on hover, or on a tap. On a selected work in a room it's the same green arrow, at the right of its name.
- **Tapping a row** (Work and Writing, on any touch screen) lifts it as pointing at it does, so it's plain which was chosen (`useTapLift` in `sections.tsx`):
  - It lifts 70ms after the finger lands, so a list scrolled by a finger on a row doesn't flash, or as the finger comes up, for a quick tap. A scroll lets it go.
  - Chosen, it's held lifted for 110ms before its piece opens, through the router as any link within the site is, and stays lifted as the list goes.
  - Held down, it stays lifted: iOS doesn't peek at its page or select its words (no touch callout, no selection).
- **On a phone** nothing points, so un-selected works and posts are cards from the first (`CardFill` in `sections.tsx`):
  - White at 50%, under each row. No arrow: the fill says it's a way in, and the words get the room.
  - A card keeps to the column, its edges in line with the list's name and the selected works' pictures. Its words sit 16px in, and its corners are 18px, the museum card's on a phone.

## Nesting

- **Concentric corners:** anything nested in a rounded container keeps its corners concentric with the container's: outer radius = inner radius + the padding between.
- **A piece is square throughout,** as its full-screen glass is: its pictures, galleries and their controls, video, embeds, callouts, code, tables, and the lift under the pieces either side have no rounded corners. Only the reading-progress ring on a phone, which is the pane's, is round.
- **Smoothing:** anything nested in the pane's squircle corners is smoothed 100% too (`Squircle`, smoothing 1).
  - A selected work's picture in a room: 24px (`WORK_CORNER` in `sections.tsx`), about half the glass's 44px, as each nesting steps down. Nothing's nested in it to be concentric with but its phone's screen, whose own corners are the phone's. 16px, tried on a card, read as too straight beside the glass; 28 as a toy's.
  - A selected work's row on a phone: its picture's 12px corners plus 8px of padding make 20px.
- **About's pictures:** its portrait and the museum's banner are cards on the glass: 18px corners smoothed 100% (12px on a phone; `pictureCorner` in `sections.tsx`), the banner's cut on a card inside it so its focus ring isn't cut away. Its photos have only enough corner to take the edge off: 4px (`PHOTO_CORNER` in `sections.tsx`). A photo open on its own, larger, has 6px; the filmstrip's, 3px.

## Nav

- **The sections, stacked** (`components/Home/SectionStack.tsx`): About, Work, Blog and Contact, one under another, as words on the scene rather than links on glass. Photos isn't among them: it's reached from About (see Photos). Contact isn't a section: its word unfolds into its links (see Contact, below).
  - **Set as the hero's title is:** Switzer, medium, in capitals, tracked out 0.2em (0.18em on a phone), at the title's size (`clamp(15px, 2.8vmin, 24px)`; on a phone `clamp(13px, 4vmin, 17px)`), plain on the scene, with no shadow or haze (`.hero-stack-link` in `home.css`).
  - **Inked by what's behind them:** white on the sky, and dark wherever a cloud is behind them, part of a letter by part, following the cloud as it drifts (`StackWord` in `SectionStack.tsx`). Each word's own letters are clear; over them lies a layer cut to their shape (a mask drawn from the same face, size and tracking) that re-colours the scene behind it with a `backdrop-filter` (`.hero-stack-ink`): grey, then a hard step at about a cloud's brightness (the sky's about 0.67, a cloud's 0.9 and up), soft enough to follow a cloud's feathered edge, then turned over, so the sky, the tree and the hill come out off-white and a cloud a soft grey (`#6E6E6E`, 5:1 on a cloud): lighter than the ink a word takes as it's pointed at, so a word over a cloud never looks chosen. The browser does it every frame, on the GPU. By night there are no clouds, so it's white throughout. The open section's word, on the white pill, is plain ink, with no layer.
  - **Nothing that holds a word may fade or clip** (`opacity` below 1, `clip-path`, `filter`, `mask`): any of them cuts the word's layer off from the scene, and it draws nothing. So the words fade by their layer's own last step (`opacity()` in the filter), each pill fades by its own opacity in a layer of its own, and the stack arrives by a lift alone (`hero-stack-in`).
  - Where `backdrop-filter` isn't there, the words are plain off-white.
  - **Each row** is as tall as the old pill was, 43px (46px on a phone), so the first is level with the controls' pill, with room between the rows (`clamp(8px, 1.6vmin, 16px)`; 2px on a phone, whose rows are already as tall as a finger wants).
  - **At home** they stand at the top right, right-aligned, their letters ending on the margin.
  - **With a room open** (a desktop or a tablet) they step aside: they fade where they stand (0.16s), as the room's own names come in down its column (see Rooms), and come in again from the right, 0.3s after the room starts to go (`gone` on `SectionStack`). The word that was pressed doesn't fade: it flies to the column and becomes the room's lit name, and back again going home (`hide` on `SectionStack`, `NameFlight.tsx`). Not with reduced motion: then they're simply there, or gone.
  - **Reading** (a piece, a list opened out, a photo) they go up off the screen, and come back.
- **Pointing at a word** (with a pointer that hovers), or tabbing to it, grows it by 8% from its margin's side, so its letters stay on the margin (0.46s, easing out long), and turns it ink by day and gold (`#F2CF6B`) by night, its ink layer fading out under the colour (0.32s; `--stack-hover` in `home.css`). Not on a touch screen, where a tap opens the section at once, and not the open section's word. No pill under it.
- The open section's word sits on the white pill, in ink, which slides from word to word as the section changes. It's a squircle smoothed 100% with small corners, 11px (12px on a phone), not a round-ended pill. Pressing the open section's word closes its pane.
- **In dark mode** the pills that sit on the sky (a phone's menu button and its menu, and the controls') aren't the panes' slate, which sinks into the night sky. They're the day's cream frost, thinner: 16% where the day's is 60% (`--glass-pill-tint` in `index.css`).
  - That stands them off the night sky by the same step as by day: about 0.137 in OKLCH lightness, a pill of about `#394E89` on the sky's `#1D2A50`, as the day's `#ADE4FB` stands on `#69B8EA`. White type on it keeps over 7:1.
- **On a phone** the stack is there at home, in the top right. A pane fills the screen, so with one open the sections fold into a menu under a button reading *Menu*, in the top right, with the small name beside it, to go home (`components/Layout/Navbar.tsx`). The button is 72 × 40 in 3px of glass, and reads *Close* while the menu is open, in the same place.
- The frosted nav pill a desktop had before (the small name and every section, in the top right) is kept in `archive/nav-pill/`.
  - **Opened,** the menu has a section pane's top, 12px below the nav (`navGap`), its right edge, 14px in, and its corners, 30px smoothed 100% (`Squircle`, its shadow outside the cut), so over an open pane it lies on the pane's top right exactly.
  - **Its width:** on a phone held upright (under 480px wide) it's the pane's, 14px in on both sides. On anything wider (a phone on its side, a narrow window) it keeps to 360px, a menu's width rather than a pane's, so over a pane its left edge and foot both stand clear on the pane and it reads as a layer of its own. It's only as tall as its rows. The scene dims behind (14%). A tap anywhere else, or Escape, closes it.
  - Each link is a row across the glass's whole width, 56px tall, its name in Switzer, medium, at 24px (as tall as Newsreader was at 28px), tracked in 0.01em, centred. A tap anywhere on the glass lands on a row. The rows are smoothed 100% too, at the glass's 30px less its 8px of padding, as far as a 56px row allows (`squirclePath` holds full smoothing to 14px there). The open section's row sits on the white pill, cut to the row.
  - A spine down by the title, on a side the visitor chose, was tried and taken out: on a phone it didn't work.

## Contact

Contact isn't a section, with a room or a pane of its own: wherever its name stands, it unfolds in its place into the ways to reach Aditya, as icons (Email, LinkedIn, GitHub, Instagram, and Twitter/X, as X's mark drawn in the others' strokes; `CONTACT_LINKS` in `components/Home/contact.ts`), and folds back into the name. Its links open where they go: email in the mail app, the rest in a tab of their own.

- **How it unfolds** (`useUnfold` in `contact.ts`, the same everywhere):
  - With a pointer that hovers, resting on the name (70ms, so a pointer passing over doesn't set it going) unfolds it, and leaving the row folds it, all but at once (80ms, only so a pointer slipping off its edge for a frame doesn't fold it). A click in the first 0.38s after it unfolds is let go: it was meant for the name, not the icon that's just risen under the pointer.
  - On a touch screen, a tap on the name unfolds it, and a tap anywhere else folds it.
  - From the keyboard the name is a button (`aria-expanded`): pressed, it unfolds and the focus goes to Email. Escape folds it, the focus back on the name, before anything else hears it, so in a room it doesn't also go home. So does the focus leaving the row, or going back to the name.
  - **The motion:** the name lifts 0.3em as it fades, and the icons rise 0.3em into its place one after another (40ms apart), out from the name's own edge, so the row unfolds from where the name stands. Folding is the same the other way: the icons sink 0.3em as they fade, one after another, the last in the first out, and the name comes back down into its place as the last of them goes (0.12s in). Each moves on the same curve both ways (0.52s, easing out long); what goes fades quickly (0.15s), what comes more slowly (0.32s). With reduced motion they simply swap.
- **On the stack** (`ContactRow` in `SectionStack.tsx`): right-aligned, the last icon's drawing ending on the margin as the word's letters do, at the word's size (1em; 1.15em on a phone). Each icon is inked by what's behind it as the words are, a layer cut to its own drawing (`InkGlyph`). Each link is 44px across at the least, its room hanging past the margin as a word's pill does. Pointed at or focused, an icon grows 12% and takes the words' colour pointed at (ink by day, gold by night), and its name comes up under the row, in small capitals on the margin, inked too. The word itself doesn't grow as it's pointed at: it unfolds instead.
- **In a room's column** (`RoomContact` in `SectionRoom.tsx`): left-aligned, the first icon's drawing starting where the name's letters do, at 0.56em of the names' size, white at 86% with the names' shade, coming up whole and growing 10% as it's pointed at. Their names aren't shown: small white type on the sky wouldn't read. They're read out.
- **In a phone's menu** (`MenuContact` in `components/Layout/Navbar.tsx`): the row's name gives way to the icons across the row, each a fifth of it.
- **Its address,** `/contact`, opens home with the word unfolded, once the stack's in (`routeFor` in `routes.tsx`), so a link to it still lands.
- The page Contact had (a line, *Feel free to reach out!*, and the links as a list) is retired: see `archive/section-panes/README.md`.

## Work

- **Selected Works**, the list's title, is a grid in a room, two up (`SelectedCard` in `sections.tsx`), in the order of `PROJECTS`: Placemarks, Keep This Vibe, Scrapbooks, Locally Hosted Apps. Its date is kept to the piece itself.
  - **The columns** follow the room the list actually has, using container queries: one, then two from 560px, 32px apart, 40px between rows. More works wrap to more rows of two; nothing is a carousel, and one left alone in its row stays its column's width. On a laptop (1512×860) each is 497 wide, its picture 497×280 and 412 tall in all with its words under it, so the first row and the top of the second are on the glass, and the rail (below) says there's more; on an iPad on its side, two of 378; held upright, one, 465 wide.
  - **Its picture, its words under it, no card round it:** the picture is the thing. Three card mockups (a frameless plate, one card, a spec sheet), then ten layouts and five concepts away from a grid, then five Human Interface angles were weighed before this, *Alive*: each work's own picture, which comes alive where it stands.
  - **The picture** is in a frame of its own shape, 16:9, its corners 24px, smoothed, its `field` (on its entry, read off the picture by `devtools/work-fields.mjs`) showing while it loads, with a soft shadow of its own. It's drawn larger than the frame, so what's pictured (`art`, read off by the same script) fills it but for 24px of a 484 by 272 frame above and below (`ART_MARGIN`), or that at the sides where it's wide: Keep This Vibe's and Scrapbooks' and Placemarks' phones reach 24px from the top and foot; Locally Hosted Apps' NAS and laptop, wide and short, 24px from the sides. Never so far that the frame shows past the picture's edge.
  - **The words** under it: the work's name on a line of its own, in the headings' face at an un-selected work's size (21–27px by the screen's width, 27px on a laptop), so it reads as the work's name and not the start of a sentence, the green arrow at its right; under it its line, Clash Grotesk at 15px, led at 1.45, the site's ink at 75%, cut to two lines with an ellipsis past that; and under that its `facts`, what it is, where it lives and the part I played, each a tag: small capitals at 75% in a box with its corners just softened (5px), a step off the glass, charcoal at 7% by day and cream at 5.7% by night, the same 0.042 in OKLCH lightness either way, its words over 5:1 on it (`FACT`).
  - **Its phone plays the work** (`live` on its entry): pointed at or focused, the phone in the picture whose screen is `live.screen` plays a recording of the work over it, in place, at the picture's own size: Placemarks its tagging, in the phone at the right, which shows the photo the tagging ends on; Keep This Vibe and Scrapbooks their prototypes' own demos, in the middle phone, starting on the screen the picture shows. It fades in once it's playing, and out as the pointer leaves, back to its start. On a touch screen, where nothing points, it plays while 60% of the picture is in view. Never with reduced motion, nor where the browser won't (iOS in Low Power Mode): the picture stays as it is. Locally Hosted Apps has no phone, and doesn't play.
  - **The recordings** are short, muted H.264 loops, 300px wide (enough for the screen at twice its size on a laptop), about half a megabyte to a megabyte each, served from R2 as the site's other videos are; nothing's bundled. Where there's a pointer they load once the room's settled, so they start as soon as they're pointed at; on a touch screen, as they come into view. A prototype's comes from its self-running version: `node devtools/card-loop.mjs <prototype> <from> <to> <folder>` records the phone's screen alone, from the screen the picture shows; `swift devtools/frames-to-video.swift <folder> <loop.mp4>` encodes it. A screen recording is cut down with `swift devtools/web-video.swift <in> <out.mp4> 300 650000`. `node devtools/work-fields.mjs <picture> --screen <x>,<y>` finds the phone's screen in the picture.
  - **Keep This Vibe's picture** is three phones from its prototype on its blue, laid out as Scrapbooks' are (the same size, spacing and frames): DJ X switching things up, the song playing, and *Locked in*. Its first picture, a record turning into a mix, had no phone to play in.
  - **On a phone** a selected work is a row: a small picture beside its name and what it is (see Breakpoints).
- **A rail on the right** (a phone's pane, and Work's room) marks the two parts, Selected and Un-Selected: a line for each, as long as the part is tall, with its name set vertically along it. The part in view is darker, and each is a way to jump there (`PartsRail` in `SectionPane.tsx`). Any list can have one: mark its parts with `data-pane-part` and pass `parts` on its card, a pane's or a room's. In a room the four works run past the glass's foot, so the rail is what says there's Un-Selected Works below them.
  - **In a room** it stands 14px in from the glass's right edge, from level with the page's first line to as far from the glass's foot. The page keeps 62px clear at the glass's right for it (the rail, and room for a row lifted out past the list's edge): where the page's own margin is less (`--room-gutter`, under 62px below about 1550px across), the glass keeps the difference at its right and the page is centred in what's left (`RAIL_ROOM` in `SectionRoom.tsx`).
  - The rail takes the scrollbar's place: a pane with one hides its scrollbar (`data-rail`, in `home.css`). It still scrolls by wheel, touch and keys.
  - **The rail has room of its own:** the list's right-hand padding grows by `railRoom` (`SectionPane.tsx`), about 19–29px depending on the screen's width, and 22px on a phone.
    - A phone's pane is the screen's width, so there the list gives the room up. A selected work's row, lifted by a tap, reaches 8px past the list's edge and stops 10px short of the rail; the cards keep to the edge.
    - Selected Works, in the head's row, keeps clear of the head's buttons rather than of the rail's room, so it stays on one line on a 375px phone.
- A phone's rows and their pictures have 100%-smoothed (squircle) corners, and so does the lift. So do a room's cards and their pictures.
- **Un-Selected Works** is a section as distinct as a list of its own: its heading is the size of the pane's title, and its line about it stands beside it, the line's last baseline on the heading's; where there isn't room beside it (under about 440px), the line goes under it, across the list's whole width, so it keeps to as few lines as it can. No dates anywhere.
  - **In a room, a step down from the selected works** (`UnselectedCard` in `sections.tsx`): the same cards, smaller, three to a row, two where the room's narrower than 720px (326 wide on a laptop, its picture 326×183; 247 on an iPad on its side; 221 held upright). Each is its own colour or gradient (`preview.field`: Spatial Album Art on sand, Apple Music Desktop on Apple Music's reds, #FF4E6B over #FA2D48), with the work on it in its own shape, 82% of the picture's height: a phone's screens side by side, each a still of its recording's first frame, or a Mac's window. Corners 18px, smoothed. Under it, its name at 17–19px with the green arrow beside it, its line at 14px cut to two, and its facts as tags a step down too, 10.5px at any size, wrapping to a second row where they must.
  - **Its phones play**, on a selected work's terms: pointed at, focused or tapped, all of it grows 3% and its phones play together; on a touch screen, while it's in view; never with reduced motion. Each recording is a muted H.264 loop, 220px wide, about 250 KB, that plays forward and back so it never jumps: frames pulled from the screen recording at 30 a second, laid out forward then backward in one folder, and encoded with `swift devtools/frames-to-video.swift <folder> <loop.mp4> 220 380000`.
  - **Elsewhere** (a phone's pane), a row each, as before: its name and its line, and on a wide screen its facts as tags under them.

## Writing

- Its line about itself points to the Substack.
- Under it, a compact filter by category. The chosen chip sits on a pill, as the nav's open section does.
- In a room it's on the same glass as every other section, at the same width (`.room-flow`), each post's line kept to 60 characters.

## About

- **No name of its own on the glass in a room:** the column's lit name says where the reader is, and About's first lines are its own.
- **At the top:** a picture of me at the left, and beside it the opening lines across, with the two approaches under them side by side (from 760px across) under a rule each. The picture is as tall as the words beside it, 27% of the row's width (180–300px), cropped to fill. Its top, the opening lines' capitals and the column's first name all start on one line (`text-box` trimmed to the capitals).
- **Below a 620px row** (a phone, an iPad held upright), one under another: the opening lines, the approaches, then the picture, full width.
- **The museum:** a banner across the column, the way into the Mind Museum (`MuseumBanner` in `sections.tsx`): *Step inside* in small capitals over *My Mind Museum* in the headings' face at the left, and its shelves running off to the right, their edges fading into it (`public/museum/shelves.webp`, about 24 KB, cut out of two renders, its own shadows left out and a soft drop shadow worked out from the outline). Pointed at, it lifts onto the off-white and its arrow slides in.
- **Photography:** its heading, with a line about the photos beside it on the same baseline, over a rule; then every photo (see Photos).

## Photos

- **About's,** under its heading, not a section of its own: the stack and the room's column have no Photos. Their addresses still land: `/photos` opens About on its photos (P does too), and `/photos/3` opens that photo over it.
- **Stored** as ever: the photos are on R2 (`images.adityavishwakarma.com`), a preview and the full photo each, listed in `PHOTOS` in `constants.ts`. The portrait is among them; it heads About and isn't in the mosaic.
- **Each photo's shape and colour** are on its entry too: `ratio` (width over height) and `tone` (its average colour), written by `devtools/photo-shapes.mjs` from the previews in `devtools/previews-out/`. Run it again after adding a photo and its preview.
- **The mosaic:** justified rows, each photo whole at its own shape. A row takes photos in order until it's as near 220px tall as it can be at the column's width (150px on a phone), with its last photo or without it, whichever lands nearer, and is then set to fill the width exactly; the last row keeps the height, short of the width (`justify` in `sections.tsx`). 8px between them all round, their corners 4px. Each cell is its photo's own colour until the picture lands, so the mosaic reads as one from the first frame.
- **The rows come in** one after another the first time they're in view, 40ms apart, rising 10px (`cascade`).
- **The pictures themselves** are the previews, fetched at idle on a desktop, and on pointing at About. Once decoded they're kept, and come in with the card, with no wait or fade of their own.
- **The previews must be plain AVIFs**, about 800px on the short side, as `devtools/make-previews.mjs` makes them. Firefox can't decode tiled AVIFs, or ones with a crop box. It then falls back to the full-size photo, and decoding 32 of those at once froze opening Photos out for about 2s.
- **Pointing at a photo** lifts it out of its cell: it grows 6% over its neighbours in 0.24s, starting slowly so it eases up rather than popping, with a shadow fading in, from the corner that keeps it inside the grid (a photo on the right edge grows leftwards, and so on).
- **Back from a photo** goes through the history to About, scrolled just as the reader left it; from a photo opened by its address, to About's photos.
- **A photo, open on its own,** stands in a frame at its own shape, its corners 6px, so it has its size before it's loaded and can fly from its cell (see contentView). Arrows and keys step through the mosaic's order, the portrait left out.
- **The filmstrip:** every photo along the viewer's foot, 52px tall, each at its own shape over its colour; the one on show lifted and ringed in ink, kept in the middle (it glides there from where the last left it). Each is a way to it, the quick fade. Beside it on a desktop, *6 of 31* in small capitals.

## Rooms

A section on a desktop or a tablet (`roomy`): across the whole screen, laid out as a piece is, in two (`components/Home/SectionRoom.tsx`). It replaced the list panes, which hid the rest of the site behind a choice and changed size from section to section.

- **The column, at the left:** about a quarter of the screen, 260–400px (`roomColumn`): 363px on a laptop.
  - **Home, then the sections' names,** Home, About, Work, Blog and Contact, one under another from the top (Contact unfolding into its links, as it does everywhere: see Contact), Home's capitals level with the glass's first line: Home is one of them, in their face and size, without an arrow, and goes home. The headings' face, regular, as large as the column's width and the screen's height allow, 34–64px (53px on a laptop), led at 1.1, 0.18em between them (1.28em from one to the next). They're white on the sky, as the stack's words are at home, by day and by night: the site's off-white (`--room-ink` in `home.css`), with a soft shade under the letters to hold them off the sky (`--room-ink-shade`). The open one is white whole, stepped in 0.28em from the others (15px on a laptop), with no glint or other flourish as it's chosen; choosing another, the open one steps back as the next steps in (0.46s). The others are white at 86%: on the day's tinted sky the open one is 3:1 and up, as large type needs, and the others 2.7–3:1, the shade making up the rest. Pointed at, one comes up whole and steps 5px to the right. The open one's name takes what's on the glass back to its top. Opening a room, the reader's focus goes to the open name.
  - **The dot:** a 6px dot in the open name's white at the column's right edge, a faint shade under it, 14px in, level with the middle of the open name's small letters (half an x-height over its baseline, measured from the face itself, so it holds in any face). It glides to the next name as it's chosen, on a quick spring (380/34), and comes up as the names land (held back while a name's still flying in from the stack).
  - **The scene, through a thin tint** (`--room-col-tint-top` and `--room-col-tint-foot` in `home.css`): by day a faint shade of the sky's own deep blue, `rgba(18, 52, 92, 0.24)`, whole down to the last name (`--room-names-foot`, worked out in `SectionRoom.tsx`) so the white names read on it, and gone 140px below that, before the tree, so the land keeps its colours. Night's is the slate's, 46% thinning to 10% over the tree. Turn them up or down to try it thicker or clearer.
  - **The tree,** standing small on its knoll at the column's foot, its crown over the column's middle and 68% of its width, or less where the names leave less height (`treePlace`). The camera puts it there (see Scene, below).
  - **The maker's mark,** at the foot beside the controls, level with the cog: *Designed by Aditya.* over *California* and the year, in small capitals, in the names' off-white, `#FBFAF8` (`MARK` in `SectionRoom.tsx`).
  - **The controls,** at the foot: a cog on the nav's glass, 36px round. Pressed, the glass itself grows out of the button into a panel (224×124, 18px corners, on a spring with a little life in it), the cog keeping its lower-left corner, turned a quarter, as an iOS 26 menu grows from its button; the choices fade up once it's grown, and it folds back the same way. One piece of glass throughout, never faded; its rows are laid out at the panel's width and only shown once it's there (`CogPanel` in `CogPanel.tsx`, as at home; `RoomControls` in `SectionRoom.tsx`).
    - The choices are two segmented controls that show where things stand, as in Control Centre: *Summer | Autumn* and *Day | Night*, the chosen one on a white pill that slides between them. Arrow keys move a choice; S still swaps the season. No gust: the air's still.
    - A press elsewhere, or Escape, folds it, and the focus goes back to the cog.
- **The glass, at the right:** the pane's frost, its own tint, the site's off-white at 84% (the slate at 85% by night, so as little of the scene shows through; `--glass-tint` in `index.css`), edge to edge but for the column, and laid over it, a layer above: its left corners are a section pane's own, 44px smoothed 100% (`SHEET_CORNER` in `SectionRoom.tsx`, cut as a squircle on the left only), and its shadow falls left onto the column, close and soft then wide and faint, deeper by night (`--room-sheet-shadow` in `home.css`). The column's tint runs on under the corners and thins away beneath the glass, so where they curve off, the column shows on unbroken. No head and no blur along its top. Its edges dissolve, as iOS draws them now: once what's on it has scrolled, it fades into the glass over the top 28px, and while there's more below, over the foot's 40px — only the content, through a mask on the scroll; the glass is untouched (`.edge-scroll` in `home.css`, `useEdges` in `SectionRoom.tsx`). A list's name, where it has one (Work's *Selected Works*, Writing's), is its first line, trimmed to its capitals so it starts level with the column's first name.
  - **What's on it** is at a width that reads, centred in what the column leaves: 1080px at the most, with 28–64px either side (`.room-flow`).
- **Between sections** the cards shuffle, as notecards do (`SHUFFLE` and `RoomSheet` in `SectionRoom.tsx`): each section is on a card of its own, and the one on the glass shuffles out as the next shuffles in over it. Going down the column (About to Work) the last slips up and away past the screen's top, tipping 3°, quickening as it goes (0.42s); the next comes up from below, tipped 3° the other way, and straightens as it lands on a spring (210/28), a beat behind (0.05s). Going up, the other way. The next is the top card: its frost blurs the last as it passes over it, and its head or foot casts a shadow on it (off the screen at rest). The last keeps its page where it was read to, and can't be pressed while it goes; the next starts at its top. A change of section mid-shuffle shuffles that card out from wherever it's got to. Glass moved, never faded. The column stays put; only which name is lit, and the dot, move. With reduced motion the cards don't move: the next simply replaces the last.
- **What's on a page comes in one after another,** the first time it's in view: About's picture, opening lines, approaches and museum 55ms apart, Work's cards and rows and the posts 50ms apart, each rising 12px as it fades up (`cascade` in `components/UI/cascade.ts`, which a piece's galleries share). Pictures still loading pull into focus as they fade up (a 6px blur and 2% scale, easing away over 0.45s).
- **Opening:** the glass slides in from the right on the pane's spring; the column's tint fades up; Home and then each name slide in from 28px to the left, each a beat after the one above it (55ms apart, 0.72s, easing out); and the first page comes in as the glass lands. The home stack fades where it stands, and the name and the title step away.
  - **The word becomes the name** (from the stack, on a desktop or a tablet): the word pressed doesn't fade with the others. It flies to the column and becomes the large lit name, travelling and growing on the pane's spring, cross-fading from the stack's white capitals to the column's title case on the way (`NameFlight.tsx`). One flyer carries both, laid out at the name's own place and size, the capitals inside it at the inverse of its scale, so it starts exactly on the word and lands exactly on the name; the name itself is hidden until it lands, and the stack's word at once. Going home, the lit name flies back to its place in the stack and becomes the capitals again, the others coming in from the right around it. Not by the address, nor with reduced motion. **Going home**, the glass slides out to the right, the column fades (0.2s), the stack comes in again from the right, and the controls arrive 0.28s later, once the names have faded from under them. With reduced motion, a room is simply there, or gone.
- **Scene:** the camera moves on the glass's own spring (170/28), so the glass landing and the eye drawing back are one move, and a move turned back partway (home, a room, home again) turns on its way, keeping its speed, rather than starting over (`MOVE_SPRING` in `MapleScene.tsx`). It draws back along its line, as far as it must for the crown to be as wide as `treePlace` asks, and the picture slides across and down on a shift lens, nothing turned, until the tree stands over the column's middle with its foot just above the controls and the maker's mark (`composeRoom` and `lens` in `MapleScene.tsx`). Down the column, that leaves sky above the tree for the names, and the knoll under it. Meanwhile (1.1s) the leaves the wind carries are put away, as they'd only pass behind the glass, a blur; the clouds thin; and the trunk and the stems it divides into widen by 15% (`TREE.roomGirth`, `uCalm`), so the tree reads as sturdy at that size. The tree sways on in the column, as at home, in the held air a pane has (no gusts). At home the wind carries things again and the trunk goes back to its own girth (1.4s).
- **Under what's read:** a piece or a photo opens on the pane over the room (see contentView): a piece out of the room's column, a photo out of its cell (see Motion). Opened by its address, its room is simply there under it, with no way in.
- **On a phone** there's no room: a section's list is on its pane, as before.

## Season

- **The daisies:** on the knoll, behind the name, pastel pink and butter yellow, half and half, and none white, so they don't catch on the name's white letters (`KNOLL_PETALS` in `components/Maple/scenery.ts`); on the far hill, white, pink and yellow (`FAR_HILL_PETALS`).
- The scene opens in autumn from October through February, and in summer from March through September (`seasonOf` in `components/Maple/mapleConfig.ts`).
- S swaps it, or *Summer | Autumn* in the controls (at home, or at a room's foot). In a room it turns the column's tree. On the dev page, `?season=` sets it.

## Clouds

- **They drift with the wind along a line rising across the sky** (`BAND` in `components/Maple/clouds.ts`), as its streaks do on the screen: up from behind the land at the left, over the tree, and out over the top before the middle of the screen, about 35° on a laptop, then round again out of sight. Four, spaced unevenly, so the upper left has one or two at a time.
- **At home they never pass behind the sections' stack**, at the top right, on any screen from a phone held sideways to an ultrawide (measured over a whole round, `maple.current.clouds` in the dev view). A phone held upright frames the sky further left, and there they can: its words turn soft grey over one (see Nav).
- **Beside a pane** the stack stands at the top left, in their path, so they thin away as the camera makes its move (1.2s, `CLOUDS_THIN_S` in `MapleScene.tsx`), as the night thins them, and come back as the pane closes. With reduced motion, at once.
- **Behind all the land:** a cloud is drawn at the sky's depth, not its cards', so every hill and tree stands in front of it, the far ridge included. It rises from behind the hill line, never over it.

## Lake

The lake between the knoll and the far hill is painted by the ground (`lakeColour` in `components/Maple/materials.ts`; its shore `LAKE_SHORE` in `scenery.ts`, its settings `LAKE` in `mapleConfig.ts`).

- **Where it lies:** from behind the knoll's tree across the plain, its far shore always short of the woods, and on out of sight behind the far hill. Its shore wanders, a point and a cove or two, and is frayed a little more as it's painted, so it's never a smooth line.
- **Water as a game paints it:** blue, deepest out in the middle, with a narrow band of turquoise at the edge; small wavelets the wind raises, each a short pale stroke lying across the view, thinning to nothing at its ends, a fainter trough just nearer, rising, stretching and fading over a few seconds as it drifts left to right, smaller and closer-set toward the far shore, gathered where the wind ruffles the water and twice as many in a gust (`LAKE.wavelets`). Never a net or a tiling of cells: it read as hexagons; and the woods mirrored in deeper blue along the far shore, following their crowns (`buildWoodsLine`). A little less of the far haze over it than over the land, so it keeps its blue.
- **Full to its banks, sunk an inch or two below the grass:** never a gradient of sand or damp ground round it that would make it look as if it were drying up. The grass meets it in a fine line of shade; along the far shore the face of the bank shows above the water, a thin strip of earth (`SCENE_COLOURS.bank`); under the near shore the water lies in the bank's shade; and a soft gleam runs where it meets the bank.
- **It sparkles, by day:** now and then a four-pointed star of sun on it, white at heart, its long arms running twice through a rainbow's colours round it, swelling and turning, gone in about half a second (`LAKE.sparkles`). A star, never a bubble: no ring about it. About the same size anywhere on the lake; three times as many in a gust; none by night.
- **By night** it turns the night's blues, its crests and gleam dimmed; its bank keeps its colour in the moonlight, as the land does.

## Digital

The scene is a digital escape, after Porter Robinson's Nurture: nature, painted and alive, in a world that lets slip it's a render, never the maple itself, which stays as drawn. Settings `DIGITAL` in `components/Maple/mapleConfig.ts`.

- **The leaves the wind takes are holograms** (`makeLooseLeafMaterial`): as one lets go of the crown it turns, over a moment, a little see-through, its own orange or green running half into a cool light through a rainbow's colours as it turns, brightest at its edges, in fine scanlines crawling up it, flickering; on a few beats, slices of it slip sideways and it splits into magenta and cyan. A fifth larger than the leaf, so it reads against the sky. It lies in the grass a hologram still. A hologram marks no depth, so the ink passes it by.
- **The clouds are holograms too, but nearly solid** (`makeCloudMaterial`, `DIGITAL.cloud`): 80% cloud and 20% the sky through it, everywhere the cloud is whole, so it never reads as a ghost. Plain white: its own white and grey-blue, light and shade kept, and no colours running through it (a rainbow's sheen, tried first, drew the eye from everything else). Faint scanlines crawling up it, and half as often as a leaf: a flicker on 2% of the beats, and on 7% bands of it slipping sideways with a magenta and a cyan copy. Worked out on the screen and by the cloud, never by its cards, so its layers flicker and slip as one.
- **As one comes down, the grass and the flowers glitch** (`GLITCH_GLSL`, `TEAR_GLSL`): over the next 1.6s, about one in six of the tufts and daisies everywhere, the far hill's too, each at its own moment, for about half a second, changing 12 times a second. Glitched, one is torn as a real glitch tears a picture: jumped aside, stretched or squashed, cut into slices that slip sideways, a slice smeared out into streaks or gone, in blocks, its colours swapped and crushed slice by slice in dimmed scanlines, with a magenta and a cyan copy either side; out of the ink. No ripple, no wave: each on its own. `maple.current.glitch()` in the dev view sets them off.
- **A fringe of colour** toward the frame's edges, red and blue a little apart, 1.4px at the corners and none in the middle (`makeScreenMaterial`).
- **Nothing floats over the scene:** pixel "pollen" drifting across the screen was tried and taken out.
- **Nothing flickers or glitches** with a pane open or with reduced motion (`uGlitchOn`): the holograms hold still and the grass stays as drawn.
- The page's own type and glass are as they were: the digital layer is the scene's.

## Night

Dark mode is night in the scene (`EVENING` in `components/Maple/mapleConfig.ts`).

- **It follows the device** (`components/Home/theme.ts`): dark if the visitor's device is, light if it isn't, and it turns while they're here when theirs does (by hand, or its own sunset), easing over as from the controls.
  - *Day | Night* in the controls turns it against the device. That's kept in the browser only while it goes against the device: turned back to match, or once the device itself turns over, the device leads again.
  - The first paint (`index.html`) reads the same, so the meadow is night or day from the start.

- **The sky is clear:** the clouds dissolve as the night comes on, gone before the stars come out, and aren't drawn at all once it's night.
- **Now and then a star falls** (`components/Maple/shootingStars.ts`): the first 12–30s into the night, then every 40–90s. Not with a pane open, and not with reduced motion on.
  - **Its look:** dead straight and fast (0.55–0.85s), on any of the four diagonals, with a small bright head and a tail thinning away behind. The head burns out at the end of the line, and the tail lingers and fades for about 0.55s. It's drawn apart from the wind's lines, which are slow, curved and swell through their middles.
  - **Only in open sky:** each path is chosen on the screen as the shot stands then, wholly above the highest land in view, far trees included, and clear of the maple's crown. If none is clear, none falls that time.
  - It can pass behind the sections' stack, and on a phone with a pane open, behind the menu button's glass, which frosts it like anything else behind it.

## Type

Two faces, both from Fontshare and both variable, declared up front in `index.html`, a request apiece (Fontshare reads only the first family of a request that names two). Both are under ITF's Free Font License: free for commercial use, though not open source.

- **Switzer, for the headings** (`font-heading`, `--font-heading` in `index.css`): as near as there is to Suisse Int'l, calm in mixed case, so the headings sit quietly over the scene and leave it the character. Upright and italic, about 76 KB in all.
  - **Everywhere a heading is:** the home page's name; the phone's small name beside the menu button; the panes' titles and Un-Selected Works, at 28–40px (`PANE_TITLE` in `SectionPane.tsx`); every name on a list, About's approaches, its museum banner and Photography's heading (`HEADING` in `sections.tsx`); a room's sections' names (`.room-name` in `home.css`); and in a piece, its title and the line under it, its section headings (`H2`, `H3`), the pieces either side, a piece it leads on to, and an `Expandable`'s heading.
  - **Regular (400), not medium.** The scene is sky and meadow in a breeze, and heavy strokes at heading sizes stand against it like posts; at 400 the headings sit lightly on it. Hierarchy comes from size and space, not weight. Tracking tightens as the type grows, as Suisse's does: −0.02em for the panes' titles, a piece's title and its section headings (`H2`); −0.01em for the rest.
  - **The home page's name** is plain on the scene, with no shadow or haze: regular, in capitals, tracked in 0.01em, led at 0.9 (`home.css`). The type waits for Switzer, asked for outright (`heroFonts` in `HomeHero.tsx`), rather than coming in in Helvetica and changing.
  - **The sections' stack**, the phone's menu and the small capitals of a name's flight are Switzer too, set by name (`font-switzer`), and stay medium (500): they're small, and the stack's capitals sit straight on the sky, where thinner strokes would fade.
  - **Italics are Switzer's own**, wherever they are, as Clash Grotesk has none and a browser's slanted stand-in is poor (`index.css`).
- **Clash Grotesk, for everything that's read** (`font-sans`, `--font-sans` in `index.css`): the panes' words, the lists' lines, the small capitals, the controls, the maker's mark, and a piece's words and details. Narrower and more particular than Switzer, so what's read has a little character of its own under calm headings. Switzer, then Helvetica Neue, Helvetica and Arial, stand behind it while it loads.
  - **Set at Switzer's x-height:** Clash Grotesk's lowercase stands 0.494 of its size, Switzer's 0.531, so set as it is it reads smaller and cramped beside the headings. Every face is set at Switzer's (`font-size-adjust: ex-height 0.531` on `html`), which leaves Switzer as it is and sets Clash Grotesk about 7% larger. It's opened 0.01em too; anything with tracking of its own keeps it. Needs Safari 17 or Chrome 127 and up; older, it's simply a touch smaller. The museum's serif keeps its own size.
  - **Regular (400)** everywhere, the panes and a piece alike: its light is too thin to read on the glass. What's read in a piece is at 16–18px (`fluid-text-body`), charcoal at 85%; bold in it is semibold (600). Small capitals keep their open 0.16em.
- **The piece's title** is led at 0.95.
- **Serif:** Newsreader, from Google Fonts, only in the Mind Museum's own room. Nothing on the home page, the panes or the pieces.
- **Small text on the glass** keeps a contrast of at least 4.5:1: charcoal at 75% opacity or more.

## Content pages

- A page is `WritingLayout` around `Prose` components. Its details come from its entry in `constants.ts` (see One page), and its props override them.
- **Split in two** (`split:`):
  - **The left column** is pinned, as tall as the glass, `clamp(340px, 30vw, 460px)` wide, and solid: a grey, so it reads as the piece's information, a step of 0.045 in OKLCH lightness from the glass beside it, darker by day (`#E7E7E5`) and lighter by night (`#3A3E44`) (`--info-paper` in `index.css`). From the top: *← Back* at its left and *Home* at its right, as words with no pill; a rule; the title and the line under it; and at the foot the details. The page beside it starts level with it.
  - **It never scrolls, at any size.** All in it but its sides (20–28px, by width) is sized by the glass's height (`--col-*` in `index.css`, shares of `--pane-h`), at about these sizes on a laptop (860px tall) and closer on a short window (500px); the title takes what's left.

    | | 500px tall | 860px | 1080px and up |
    |---|---|---|---|
    | Padding, top and foot (`--col-y`) | 12px | 20px | 24px |
    | Back and Home's row (`--col-head`) | 28px | 32px | 32px |
    | Rule under it (`--col-head-rule`) | 8px | 12px | 12px |
    | Rule to title, title to details (`--col-gap`) | 14px | 24px | 28px |
    | About the details' rules (`--col-rule`) | 12px | 20px | 20px |
    | Between the details' rows (`--col-row`) | 5.5px | 9.5px | 10px |
    | A detail (`--col-value`) | 14px | 16.3px | 16.5px |
    | Its label (`--col-label`) | 10.5px | 11.5px | 11.5px |

    The title's top is trimmed to its capitals (`text-box`), so the gap under the rule is the gap that shows.
  - **The title** is as large as it can be, up to 184px (120px stacked), so long as no word breaks over more than two lines and, split in two, it and the line under it fit what the column has left (`useFitTitle`). It has no least size there: the column never scrolls, so the title is what gives. A word breaks only where its title has a soft hyphen, written `Place&shy;marks`, and shows the hyphen there; without one it keeps to a line. A browser's own hyphenation isn't used: Chrome never hyphenates a capitalised word, as titles' are, and its break points can't be trusted. On a laptop (1512×860) the titles run 87–144px; at 1024×500, 64–105px. The line under it is 0.18 of the title's size, and split in two no more than 2.8% of the glass's height: 14–24px (18–24px stacked). It's fitted again as the column changes size and as the fonts land.
  - **The details** are rows of a label and its value, the labels in the column's first half and the values from halfway across: Date and Role for a project, Date, Length and Category for a post, then a rule and its Tools, one to a line, if it has any (`tools` on its entry, a project's or a post's). Rows with nothing to say are left out.
  - **The right column** scrolls the piece on the glass, thickened as for anything read, the scene showing faintly through. Its margins are thin, `clamp(24px, 3vw, 56px)`, but at the right it keeps clear of the floor plan (see Reading progress). Its words and its pictures, galleries and embeds share one width, 46rem (about 80 characters), centred, or only as far left of centre as keeps them clear of the plan, so the words never look a thin line beside a picture (`.writing-flow` in `index.css`). A picture that needs the room is let through with `bleed="full"`, to the column's margin at the left and the plan's room at the right. `bleed="wide"` keeps to the words' width, as no bleed does.
  - **The glass is the piece's edge to edge:** it takes back the pane's padding. A pinned column keeps clear of its scroll's padding, so it's pinned that far above it. Going, a piece's column is held where it was, as the card is (see Motion).
- **Stacked:** the pane's head as for any card (Back and close), then the title (36–120px, its block no more than half the glass's height), the line under it, the details, a rule, the piece, and the pieces either side. All at the words' width, centred; on a tablet, centred in what's left clear of the plan.
- **The pieces either side** close the piece, under a rule: the one before at the left (`← name`), the one after at the right (`name →`), in the order their list has them, without wrapping round. Under each name, on a line of its own and in line with it, which list it's in, in italic and in brackets: *(Selected Works)* or *(Un-Selected Works)*, or a post's category. Pointing at one, or focusing it, turns it over rather than lifting it onto the off-white as a list's rows are: onto charcoal, its words in the glass's colour, the opposite of the page in either look, so it's plain which is chosen (`TURNED` in `WritingLayout.tsx`). Following one slides it in (see Motion) and takes the place of this piece in the history, as stepping between photos does, so Back still goes straight to the list. They stand clear of the reading progress.
- **A piece it leads on to** (`Related` in Prose, at the end of what's read: Placemarks and Learning App Icon Design lead to each other): a link on the gallery's faint mat, its picture at the left, shown whole on nothing, so an app icon keeps its own shape and a banner its own; then the piece's name, at the size of the pieces either side, read from its entry in `constants.ts`; a line about it under that (the line on its entry, a project's description or a post's excerpt, unless one's given); and an arrow at the right. No category or read time.
  - **The picture** is 64px tall (80px from `md:`) and as wide as its shape (`ratio`, square if not given), so its room is held before it loads. A wide one (wider than 1.25, as the gallery counts it) would leave the words a sliver beside it on a phone, so below `md:` it runs across the top of the card instead, at the card's width. Pointing at it, or focusing it, turns it over onto charcoal as the pieces either side do. Its picture and mat set it apart from them, as reading on rather than the next in the list. It's a link within the site, so the piece slides in from the right and adds a step to the history: the browser's back returns here, and the pane's Back goes to the piece's list.
- **Reading progress** is the pane's.
  - **On a desktop or a tablet** (`roomy`), the piece as a floor plan, walked through (`components/Writing/FloorPlan.tsx`), where a list's rail stands: 18px wide, in hairlines of the look's charcoal.
    - **Rooms:** each subheading (`H2`) starts one, as tall as its part of the piece; what comes before the first is the way in, a doorway with no door. A heading in a part that's closed (`Expandable`) isn't one until it's opened.
    - **Doors:** each doorway has a jamb either side. Ahead, its door is shut across it; as the reader passes the heading, it swings 90° into the room ahead and its swing is drawn in (0.45s), and it shuts again if they go back. The plan's foot is a wall, with no door: the way through ends in the last room.
    - **Lights:** on in every room the reader's walked into, warm: lamplight by day (`rgba(255, 186, 66, 0.30)`), and by night the same step from the slate glass, +0.049 in OKLCH lightness and +0.034 in chroma at the same amber, `#4B3F22` (`--plan-light`). At the end, the whole plan's lit.
    - **The reader** is a slim figure, as an architect draws in for scale, front on: 16px, solid, a small head, a red shirt (`--plan-shirt`, #B42518, the same by day and by night) with sleeves to the wrist, and trousers tapering to the feet, in the look's charcoal (not a stick figure). It walks down the plan, a step for every 3.5px, but never more than 1.6 steps a second, a stroll however fast the scroll: one foot lifts and draws in, then the other, the arm against it swinging forward. Stopped, it finishes its step and stands; with reduced motion it doesn't step. It follows the scroll a little behind (0.16s), so it glides there.
    - **The table:** at the foot of the last room, front on as the reader is. They walk up to it and stand behind it; once they've read to the end of the piece, they sit down at it, their arms on the table (a 0.35s cross-fade).
    - **The room's name** — only the heading, nothing else — is set along the plan from that room's top, as a list's rail names its parts (9.5px, medium, capitals, charcoal at 75%). None for the way in.
    - **When a heading's passed:** midway, as it goes up past 40% of the way down the glass; over the first screen that line comes down from the top, and over the last it goes on to the foot, so the walk starts at the way in and ends at the table.
    - The piece keeps clear of it: 70px from the glass's edge, the plan, its name and 24px more (`PLAN_ROOM`, `--plan-room`). The pane has no scrollbar with it, as with a list's rail: it says where the reader is. Only for a piece long enough to scroll.
  - **On a phone,** a ring in the pane's lower right that fills as the reader goes, and takes them back to the top (`CircularScrollIndicator.tsx`).
- **A gallery** (`MediaGallery`, `components/Writing/Gallery.tsx`) shows all its pictures and videos at once, each one whole, never cropped, never a carousel.
  - **Symmetric sets:** the items, in order, in runs of one shape — tall (a phone's screenshot, narrower than 0.85), even, or wide (wider than 1.25) — and each run in rows of equal frames: tall and even three across, wide two, evened out (4 is 2 and 2, 5 is 3 and 2), a lone one a row of its own. A row's frames take its items' average shape, each item whole on a faint mat. No frame is taller than `min(78vh, 720px)`: a lone tall one, or a pair, narrows and is centred.
  - **Shapes** are read from the files as the pane settles (or given, `ratio` on an item); the gallery comes in once they're known, so it never moves once it's there. One that can't be read is taken as 4:3, as is any not read within 4s.
  - **Beside the text** (`beside="left"` or `"right"`, on a gallery or an `Img`): set to one side at 42% of the words' width, the paragraphs after it wrapping round it, as a magazine's do. Best for one or two tall pictures, a column of their own. On a phone it's between paragraphs as ever; a section heading (`H2`) starts below it; and the words' column holds it, so it never runs into the pieces either side.
  - **Pointed at, or tabbed to,** a tile lifts over its neighbours, 1.3×, or less where it would reach past the gallery by more than 16px, growing from the side that keeps it in; a shadow comes up under it and the others dim to 60%. Transform and opacity only. The pointer is the iPad's circle over it, as over any picture (see Pointing at things): the lift is the cue, no magnifier.
  - **A video plays, muted, while it's lifted,** and pauses where it was when let go. Its mark in the lower left is a play sign, beating while it's lifted and still loading; playing, a line runs out beside it, filling as it plays. With a mouse or trackpad the video loads once the gallery's in view, so it starts as soon as it's pointed at; its first frame shows at rest, Safari too.
  - **With `autoplay`** (Spatial Album Art's, Placemarks'), its videos all play by themselves, muted, each on a loop, while it's on screen and the page is in front, and are loaded once it's in view. A tile pointed at lifts as ever and goes on playing. Nothing in the grid plays while the viewer's open, and with reduced motion on they wait to be pointed at.
  - **Its caption follows the pointer:** a solid label, charcoal by day and cream by night, 18px below and right of it, gliding after it on a spring; left of it near the gallery's right, above it near the screen's foot. Only for a tile with a caption of its own: its number (`02 / 05`) over the caption. A tile without one just lifts, with nothing by the pointer. Tabbed to, it sits in the tile's lower left corner. The gallery's own caption is a line under it. A screen reader hears each tile's number and caption.
  - **Chosen** (a click, a tap, Enter), a tile opens in the viewer over the whole pane: whole, with its number and caption; arrows, ←/→ and a swipe step through, Escape or the backdrop put it away. Its keys take precedence over the pane's: Escape closes the picture first. On a touch screen, with nothing to point, a tap opens the viewer straight away.
  - **The first time it scrolls into view,** its tiles come in one after another, 60ms apart, rising 18px as they fade up. Not with reduced motion.

## Controls

- **A cog on the nav's glass** in the top left, level with the sections' first row and as tall (43px round; 46px on a phone): the same cog a room has at its column's foot (`CogPanel` in `components/Home/CogPanel.tsx`, used by `components/Home/Controls.tsx`).
- It's there at home, with no pane open, on every screen. A room has its own, at the column's foot (see Rooms).
- **Pressed** (a click or a tap, on every screen), the glass itself grows out of the button into a panel, down and out from the top left, the cog keeping its corner, turned a quarter; the choices fade up once it's grown, and it folds back the same way. Its corners are the button's round throughout. A press elsewhere, or Escape, folds it, and the focus goes back to the cog.
  - **The cog's own row** is bare beside it, as a room's is.
  - **Below it**, the same two segmented controls as a room's: *Summer | Autumn* and *Day | Night*, the chosen one on a white pill that slides between them. Arrow keys move a choice; S still swaps the season.
  - **Under them, the gust.** With a pointer that hovers, *Blow the Breeze*: a strip as tall and as tinted as a choice's, its words centred as theirs are, its key, G, at its round end. On a touch screen (`(hover: none)`), a line to read, not a button, 30px tall: *Tap the tree for a breeze*.
  - **Its size:** 224px wide, as a room's. With a pointer, its rows are 34px tall (165px in all). On a touch screen the choices are 44px, the least a finger wants, their words 14px (184px in all), and the panel stops short of the sections' stack.
- **The tree:** on a touch screen, a tap on the tree at home sends a gust through it. A tap is lifted within 0.5s and moved less than 12px. The tree counts wherever it's drawn this frame: each leaf mass, 10% bigger than drawn, and the trunk, at least 18px wide (`treeAt` on the scene's handle).
- **The keys:**
  - G brings on a gust, and S swaps the season.
  - W and B open Work and the blog from anywhere, as the stack does, and P opens About on its photos: pressed again there, they close it. About has no key, nor Contact.
  - Keys do nothing with Cmd, Ctrl or Alt held, or while typing.
- **Music is off for now.** Its switch is commented out in `Controls.tsx` (it would be a row of its own below *Day | Night*); `music.ts` is kept as it was. When it comes back:
- **Music** is muted on every visit. It has no key, so a stray press can't start it: it only plays when it's turned on in the controls. That press is also what lets the browser play sound.
  - The song streams from R2 and loops. Set its address in `MUSIC_SRC` in `components/Home/music.ts`. Until then the switch works and nothing plays.
  - Nothing is fetched until it's first turned on.

## Dev view

- `devtools/maple.html`, served by the dev server only, is the one page for working on the scene.
- URL options: `?season=autumn`, `?gust=2`, `?hud=0` (no controls) and `?hero=0` (the scene alone).
- The scene's handle is on the console as `maple`: `maple.current.gust()`, `maple.current.treeAt(x, y)`, and by night `maple.current.shootingStar()`. For the clouds: `maple.current.sky(across, up)`, where a point on their sky (degrees across the shot and up) falls on the page, and `maple.current.clouds(at)`, each cloud's box on the page `at` seconds in.

## Retired

Retired code is kept for reference in `archive/` and never built (each folder's README lists what's there):
- `archive/old-site/`: the old multi-page site, with its pages, sections, footer, CSS utilities and test page.
- `archive/moodboard/`: the old mood board and its (Rest) tab, with their settings.
- `archive/nav-pill/`: the desktop's frosted nav pill, from before the sections were stacked.
- `archive/text-haze/`: the haze and shadows the name and title stood on, with what they measured.
- `archive/section-panes/`: the page and the sections as they were with a list on a pane beside the tree: the panes' sizes, About's ways on, Photos' own grid, and the expanded view.
- `archive/river/`: the river that ran across the plain before the lake, flowing, mirroring the woods and the sky.

Anything the live site stops using goes there, at the path it had, not left in the project.
