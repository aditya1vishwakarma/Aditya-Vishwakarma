# Site rules

The site is one page: the maple scene, and a pane over it. These are the rules it's built to. Keep to them when you add to it.

## One page

- Every address except the museum's (`/#/mindmuseum`) renders the one page, `components/Home/HomeHero.tsx`. The address says what the pane shows. The table of addresses is `components/Home/routes.tsx`.
- Old addresses keep working: `/#/works/…` and `/#/blog/…` open that piece, and `/#/works` and `/#/blog` open the lists. A piece that's been renamed keeps its old address too (`MOVED` in `routes.tsx`). An address the site doesn't have goes home.
- Links within the site are hash links (`#/works/placemarks`). The page routes them itself, so the pane's Back and the browser's back button agree.
- To add a project or a post:
  1. Write its page under `pages/works` or `pages/blog`, using `WritingLayout` and `Prose`.
  2. Give it an entry in `constants.ts` (`PROJECTS` or `BLOG_POSTS`, with its `path`). The piece reads its details from there: its subheading (a project's `description`, a post's `excerpt`), date, role or read time, category, and a project's `tools`. A prop on `WritingLayout` overrides any of them.
  3. Add its address to `PIECES` in `routes.tsx`, with `page(() => import(…))`, so it's loaded apart from the page.

  See `components/Writing/renamewriting.md`.

## The pane's states

1. **Collapsed (home).** No pane: the scene, the name and the title, with the nav in the top right.
2. **contentSelect (a section's list).** Chosen from the nav.
   - **Look:** frosted glass (a 60% tint), below the nav.
   - **Width:** as wide as the section needs: wide (two thirds of the screen), medium or narrow. Narrow widens a little on a big screen (a fifth of it, 420–520px) so it never reads as a sliver. About takes its own share instead: 41% (see About).
   - **Height:** Work and Photos reach the bottom margin. On a desktop, the others stop where their content does (`SECTIONS` in `HomeHero.tsx`):
     - **About, Writing and Contact are only as tall as what's on them** (`fits`), up to the room, then they scroll. Each is laid out unseen, off the screen, at the width its glass will have (`PaneMeasure` in `SectionPane.tsx`), so the glass takes its height before it moves and nothing on it is laid out again. It's measured again as fonts land and the window resizes.
     - Writing's pane is as tall as every post, whichever category is chosen, so choosing one never moves the glass.
     - Shorter than the room, a pane keeps its top under the nav and its right edge on the margin; its foot lifts off the margin.
     - A phone's pane fills the screen, whatever's on it.
   - **Head:** the section's name, open out (Work and Photos), and close. A section's line about itself (Photos, Writing) sits directly under its name, as the first thing on the glass, and scrolls away under the head.
   - **Work's name** scrolls away with its list rather than staying in the head, so it never stacks over Un-Selected Works. Only the buttons stay, and only the glass's top edge blurs.
   - **Scene:** it keeps drawing, the camera slides so the tree stays in view beside the pane, and the wind settles.
   - **The field calms:** of the daisies that sway, only 5% go on swaying, while the tree sways on. They settle one at a time over about 2.4s, and take it up again at home (`FLOWERS_BESIDE` in `components/Maple/MapleScene.tsx`).
3. **contentView (a piece open to read).** Chosen from a list: a project, a post, or a photo from the expanded view.
   - **Look:** the glass thickens to 90% solid over about 0.9s. A project or a post takes the whole screen, square-cornered, inside the safe area, its glass's tint keeping the scene showing through; a photo fills the screen inside the reading margin.
   - **Head:** the same for everything, Back (to the list) and close. The exception is a project or a post split in two (see Content pages), which draws its own Back and Home in its left column; the pane's head steps aside for it (`ownHead` on the card).
   - **Nav:** it moves up off the screen.
   - **Scene:** it stops drawing once the glass has thickened, and starts again when the pane leaves this state. The camera doesn't move.
4. **expandedView (a list opened out).** A list's open-out button (Work, Photos). It isn't about reading one piece, but it works as contentView does: the reading margin, the thickened glass, Back and close, the nav away and the scene stopped. Back returns the list to its own size. The list's name and line about it head the list itself.

**A photo** opens in the pane it was chosen in:
- **From the list:** in the list's own pane, at the same size, so the glass never resizes for it. The head becomes Back, open out and close, and the scene pauses while the photo is up.
- **Opened out from there:** the same photo in contentView, as if chosen from expandedView. Back goes to the grid, in expandedView.
- **From expandedView:** in contentView.
- **Between photos:** a plain quick fade, not the notecard's turn.
- **On a touch screen** (a phone, or a tablet without a mouse), a photo is handled by touch (`components/Home/photoGestures.ts`):
  - No arrow buttons. They're still there for screen readers.
  - The photo takes the pane's whole width, to within 8px of the glass's sides.
  - A swipe across steps to the next or the last photo: 56px across, or a quick flick. The next one slides in from the side it was swiped toward. A drag up or down does nothing.
  - A pinch zooms up to 4×, and a double tap zooms to 2.5× where it's tapped, or back out. Zoomed, a drag moves the photo about, but never so far that a gap opens at an edge. The zoomed photo is clipped to its own room, below the head.
  - A computer keeps its arrow buttons and keys.

**The head** floats over what's on the glass. Whatever scrolls up under it blurs away progressively (three layers of blur, strongest at the top), with a touch of tint once anything is under it. Its height is fixed for each look, so nothing on the glass jumps.

**Navigating:**
- Escape goes up one level: from a piece, a photo or expandedView to the list, then from a list to home.
- Back goes back through the history when the list is where the reader came from, and otherwise to the list.
- Stepping between photos replaces the history entry, so Back still goes straight to the grid.

## Margins

- **Desktop:** one margin, 36px, on every edge.
  - The nav pill's top and right edges sit on it.
  - A list's pane has its right edge on it, and its bottom edge too unless what's on it is shorter than the room (Writing, Contact and About; see contentSelect's height).
  - The name's and the title's last baselines sit on it.
- **contentView and expandedView:** the pane comes nearer, 18px from every edge, for the room. Nothing else is there to line up with, since the nav has gone.
  - **A project or a post** has no margin: its pane takes the whole screen, with square corners (a layout of its own, `piece` in `HomeHero.tsx`, so coming to one from expandedView is still a move).
- **Phone:**
  - The type sits on a 24px margin.
  - The nav and the pane sit 14px from the edges (`navPlace` in `components/Layout/Navbar.tsx`).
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

- **Phone layout for the pane and the nav** (the pane filling the screen, the nav behind a menu button): a screen narrower than 740px, or shorter than 500px, which is a phone held sideways (`isCompact` in `constants.ts`).
- **The lists** follow the pane. Where it fills the screen over the tree, they get the phone's rows; where it sits beside the tree (a tablet and up), the desktop's tiles and rows. Tailwind's `roomy:` variant (`index.css`) is that same split, 740px wide and 500px tall, the other side of `isCompact`: keep the two together.
- **The name and title** arrange by width alone.
  - From 740px wide, they always share one baseline on the bottom margin: the name at the left, the title at the right. A phone held sideways does this too.
  - Where they'd run into each other (an iPad, a smaller window), both are set smaller, in proportion, until they fit with 48px between. The title goes no smaller than 13px, and past that only the name shrinks (`--fit`, worked out in `HeroText` in `HomeHero.tsx`).
  - Below 740px, the title stands above the name, flush left, and the name runs from the left margin to the right one: 15vw would carry Switzer's *Vishwakarma* past the right margin (to 6px from the edge at 420px wide), so it's set back to fit the room between the margins (`--fit` again).
  - Whenever the title is under 24px, it gets the deeper haze and tighter shadow that small text needs.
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

- **Nothing on the glass is laid out again while the glass changes size.** Content reflowing during a resize stalls the main thread, badly in Firefox.
  - The glass sets off at once (0.44s). Meanwhile what was on it fades out (0.16s), held at the width it had.
  - The next card is built during the move, at the width and height it will have (`usePaneHeld` gives the height), and fades in as the glass lands. It's laid out once, never again frame by frame. It's built unseen during the move rather than after, because building it after the glass lands puts its cost in the very frame where it starts to fade in.
- **The order, every time:** the glass moves, then the card comes in, then its pictures. Opening Photos out takes about 0.8s: the glass in 0.44s, then the grid, with the 32 photos on it if they're in hand (see Photos), by about 0.6s.
- **New content at the same size:** the next card is built beneath the old one as soon as the old one starts to leave, and comes in once it has gone (the notecard turn). Building it can't hold the turn up.
- **A piece is pulled across** instead of turning, its title first, as if a hand had hold of it (`slide` on the card, `PULL` in `WritingLayout.tsx`).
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
  4. The nav, as soon as the name's up: 1s after the type starts (`NAV_AFTER_NAME_MS`), whether or not the scene has come. It shows the page can be got around while the rest is still loading.
  5. The controls, once the title is up and the scene has been up for a second, since they act on the scene. They wait no longer than 4s after the type starts (`CONTROLS_LATEST_MS`), for a scene that's slow or never comes. Neither the nav nor the controls wait at all with a pane open.
  6. Once the page is idle: the off-screen measuring of the lists that `fit` (at once, if a pane is open), the code of the pieces and the museum, the gallery's previews (see Photos), and last, About's two pictures.
- **What's loaded apart from the page** is wrapped in `LoadGuard` (`components/UI/LoadGuard.tsx`), so a chunk that fails, or a screen with no WebGL, costs only that part, not the whole page.
- **The name and title's entrance animates opacity alone.** No masks, filters or paired transforms: those stick, or slide the letters about, while the scene is being built.
- **About's two pictures** are fetched on every screen, except on a connection saving data. The portrait, once decoded, comes in with its card, with no wait and no fade of its own (`ahead` on `PaneImage`). It's the one exception to the glass, card, pictures order, and only because it costs nothing by then. Opened before it's decoded, it comes in as any other.
- **A piece's code and the museum's** are fetched at idle on a connection that's neither slow nor saving data. The museum's images wait until it's opened.
- **A pane's pictures wait for the glass to land and the card to come in** (`usePaneSettled`, per card). A photo after a photo doesn't wait, so stepping through them stays quick.
- **They come in four a frame**, in the order they're laid out, so the browser never decodes and draws a whole grid in one frame. Each fades up only once it's decoded.
- A section's pictures start loading when its nav item is pointed at or focused (Work, Photos).
- Content images use `decoding="async"`, so a large picture never holds up a frame.
- A pane's pictures are never `loading="lazy"`: they're all in view once the pane rests, and Safari can leave a lazy picture in a clipped frame unloaded. Prefetched pictures are decoded ahead too.
- The scene draws 30fps in calm air and 60fps during a gust or a camera move. It draws nothing while contentView covers it.

## Pointing at things

- **The home screen isn't selectable:** a stray tap, a double tap or a long press on a phone highlights nothing, and there's no grey tap flash. What's on the pane can still be selected and copied (`.hero` in `home.css`).
- **Lifting:** a row or tile pointed at, or tapped, is lifted onto the site's off-white, `--color-background` (#FBFAF8) at 80%. It's not a green tint, and titles don't turn green.
- **In expandedView** the glass is nearly that colour already, so a faint grey edge and a soft shadow show the lift as well.
- **Arrows:** a card's arrow slides in on hover, or on a tap. On a selected work's tile it sits in the bottom-right corner.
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
  - A selected work's tile: its picture's 18px corners plus 10px of padding make 28px.
  - The way to the museum isn't nested in the pane's corners: it keeps to the column, as the portrait above it does. Its lift reaches 12px past the column, at 28px corners (18px on a phone), the same as a selected work's tile.

## Nav

- A frosted pill on the margins, 43px tall: 5px of glass round each link's own pill.
- The open section's link sits on a white pill, which slides from link to link as the section changes. Pointing at a link shows a fainter pill.
- **In dark mode** the pills that sit on the sky (the nav's, its menu with a pane open, and the controls') aren't the panes' slate, which sinks into the night sky. They're the day's cream frost, thinner: 16% where the day's is 60% (`--glass-pill-tint` in `index.css`).
  - That stands them off the night sky by the same step as by day: about 0.137 in OKLCH lightness, a pill of about `#394E89` on the sky's `#1D2A50`, as the day's `#ADE4FB` stands on `#69B8EA`. White type on it keeps over 7:1.
- **On a phone** the links fold into a menu under a button reading *Menu*, in the top right on every screen; with a pane open, the small name sits beside it, to go home. The button is 72 × 40 in 3px of glass, and reads *Close* while the menu is open, in the same place.
  - **Opened,** the menu has a section pane's top, 12px below the nav (`navGap`), its right edge, 14px in, and its corners, 30px smoothed 100% (`Squircle`, its shadow outside the cut), so over an open pane it lies on the pane's top right exactly.
  - **Its width:** on a phone held upright (under 480px wide) it's the pane's, 14px in on both sides. On anything wider (a phone on its side, a narrow window) it keeps to 360px, a menu's width rather than a pane's, so over a pane its left edge and foot both stand clear on the pane and it reads as a layer of its own. It's only as tall as its rows. The scene dims behind (14%). A tap anywhere else, or Escape, closes it.
  - Each link is a row across the glass's whole width, 56px tall, its name in Switzer, medium, at 24px (as tall as Newsreader was at 28px), tracked in 0.01em, centred. A tap anywhere on the glass lands on a row. The rows are smoothed 100% too, at the glass's 30px less its 8px of padding, as far as a 56px row allows (`squirclePath` holds full smoothing to 14px there). The open section's row sits on the white pill, cut to the row.
  - A spine down by the title, on a side the visitor chose, was tried and taken out: on a phone it didn't work.

## Work

- **Selected Works**, the pane's title, is a grid of tiles. Each is a picture over its name, what it is, and a line about it, wrapping within the tile. Its date is kept to the piece itself.
  - The columns follow the room the list actually has, using container queries: one, then two (from 440px), then three (from 680px). In expandedView, four from 920px.
  - **Past three selected works** (four in expandedView) the row becomes a horizontal carousel that snaps to each tile, with a sliver of the next one showing so it's plain there are more.
- **A rail on the right** marks the two parts, Selected and Un-Selected: a line for each, as long as the part is tall, with its name set vertically along it. The part in view is darker, and each is a way to jump there. Any list can have one: mark its parts with `data-pane-part` and pass `parts` on its card.
  - The rail takes the scrollbar's place: a pane with one hides its scrollbar (`data-rail`, in `home.css`). It still scrolls by wheel, touch and keys.
  - **The rail has room of its own:** the list's right-hand padding grows by `railRoom` (`SectionPane.tsx`), about 19–29px depending on the screen's width, and 22px on a phone.
    - On a desktop the pane is that much wider, so the list keeps its width. A row lifted under the pointer, which reaches 16px past the list's edge, still stops 10px short of the rail.
    - A phone's pane is the screen's width, so there the list gives the room up. A selected work's row, lifted by a tap, reaches 8px past the list's edge and stops 10px short of the rail; the cards keep to the edge.
    - Selected Works, in the head's row, keeps clear of the head's buttons rather than of the rail's room, so it stays on one line on a 375px phone.
- Tiles and their pictures have 100%-smoothed (squircle) corners, and so does the lift.
- **Un-Selected Works** is a section as distinct as a list of its own: its heading is the size of the pane's title, with its line about it. Each row has what it is and when beside its name and a line about it, as the old Works page had.

## Writing

- Its line about itself points to the Substack.
- Under it, a compact filter by category. The chosen chip sits on a pill, as the nav's open section does.
- On a desktop its pane is as tall as all its posts, and no wider than 880px (`WRITING_MOST`), about a third of a 27" display: 696×708 at 1512×860, and 880×708 on a 27". On a short screen (1280×720) the posts are taller than the room, so it fills the height and scrolls.

## About

- Smaller type, sized by the screen's height on desktop.
- **Its pane takes 41% of the screen's width on a desktop** (`ABOUT_SHARE` in `HomeHero.tsx`), and never less than 620px, the 41% of a 1512px laptop (`SHARE_LEAST`).
  - 41% is the least share at which About fits without a scroll on a laptop (1512×860) and a desktop (1920×1080), with the picture at a natural size. Narrower, its lines run on: at a third of the screen it still scrolls about 50px on a laptop. Keeping the picture at 1.15:1 everywhere would take 47%.
  - The floor keeps a smaller window's About laid out as the laptop's: 1280×720 fits without a scroll.
  - Like Writing and Contact, it's only as tall as what's on it. It hugs its content at 1920×1080 (787×692) and on a 27" (1050×730), and the scene shows below. On a laptop it fills the room (620×729).
- **The opening lines** run across the top.
- **Below them, on desktop and tablets** (about 400px of room and up): a picture of me in a squircle on the left, with the two approaches stacked on the right. The three are one group.
  - The picture is exactly as tall as the two approaches: its bottom edge is level with the last line of "how". Its width is chosen so it's a little taller than it's wide (about 1.15:1), at 30–50% of the row.
  - Where About would scroll, the picture narrows, giving the approaches more width and fewer lines, but never past 1.5:1 (`PICTURE_TALLEST`). It's 207×270 on a laptop. It never grows to fill space.
  - The spacing tightens with the screen's height.
  - A small window (890×692 or so) still scrolls a little, since the text alone is taller than the room.
- **On a phone**, everything stacks: the opening lines, the "what", the "how", then the picture, full width.
- **The way to the museum** sits at the foot, on the column's margins like everything above it. It has no card at rest:
  - "Step Inside: My Mind Museum", in moss: an invitation, so it reads as something to press. Its arrow slides in on hover; on a touch screen it's always shown.
  - Under it, the museum's shelves themselves, as wide as the column, straight on the glass, their edges fading into it (`public/museum/shelves.webp`, about 24 KB).
    - The cut-out is two renders of the museum, on a black wall and a white one, with what differs kept as transparency. The room's own shadows are left out, since they pooled into smudges on the glass. A soft drop shadow, worked out from the outline, stands the shelves off the glass instead.
    - They're a quarter of the column's width tall (120–300px), so they keep their shape as it widens.
    - On a short screen, once the picture has narrowed as far as it goes, they give up height, down to a 64px band (`SHELVES_LEAST`), so About still fits. At 1280×720 they're 105px.
  - Pointing at it lifts it all onto the off-white, reaching 12px past the column, as a list's rows do.

## Photos

- The grid fills the pane exactly, under its line about itself.
- **Wait before the photos appear:** switching to Photos waits for the last list to leave. From a narrower section, the glass also resizes first.
- **The pictures themselves** are already loaded by then: the previews are fetched at idle on desktop, and on pointing at Photos elsewhere. Once decoded they're kept, and come in with the card, with no wait or fade of their own: on opening Photos, and on coming Back from a photo.
- **No scrollbar:** the grid and a photo fill the glass exactly, so the pane doesn't scroll under them. Where the window's too small for the grid to fill it, it scrolls.
- **The previews must be plain AVIFs**, about 800px on the short side, as `devtools/make-previews.mjs` makes them. Firefox can't decode tiled AVIFs, or ones with a crop box. It then falls back to the full-size photo, and decoding 32 of those at once froze opening Photos out for about 2s.
- **A photo's corners** are squircles at full smoothing, as the glass and Work's pictures are.
- **Pointing at a photo** lifts it out of its cell: it grows 6% over its neighbours in 0.24s, starting slowly so it eases up rather than popping, with a shadow fading in, from the corner that keeps it inside the grid (a photo on the right edge grows leftwards, and so on).

## Season

- The scene opens in autumn from October through February, and in summer from March through September (`seasonOf` in `components/Maple/mapleConfig.ts`).
- S swaps it, or *Change Seasons* in the controls (*Swap Seasons* on a touch screen). On the dev page, `?season=` sets it.

## Night

Dark mode is night in the scene (`EVENING` in `components/Maple/mapleConfig.ts`).

- **It follows the device** (`components/Home/theme.ts`): dark if the visitor's device is, light if it isn't, and it turns while they're here when theirs does (by hand, or its own sunset), easing over as from the controls.
  - *Dark Mode / Light Mode* in the controls turns it against the device. That's kept in the browser only while it goes against the device: turned back to match, or once the device itself turns over, the device leads again.
  - The first paint (`index.html`) reads the same, so the meadow is night or day from the start.

- **The sky is clear:** the clouds dissolve as the night comes on, gone before the stars come out, and aren't drawn at all once it's night.
- **Now and then a star falls** (`components/Maple/shootingStars.ts`): the first 12–30s into the night, then every 40–90s. Not with a pane open, and not with reduced motion on.
  - **Its look:** dead straight and fast (0.55–0.85s), on any of the four diagonals, with a small bright head and a tail thinning away behind. The head burns out at the end of the line, and the tail lingers and fades for about 0.55s. It's drawn apart from the wind's lines, which are slow, curved and swell through their middles.
  - **Only in open sky:** each path is chosen on the screen as the shot stands then, wholly above the highest land in view, far trees included, and clear of the maple's crown. If none is clear, none falls that time.
  - It can pass behind the nav's glass, which frosts it like anything else behind the nav.

## Type

- **Serif:** Newsreader, from Google Fonts: the nav's name, the panes' titles, the lists' names.
- **The home page's name and title** are Switzer (below): the name medium, as a piece's title is, but tracked in only 0.01em (any tighter and the t and y of Aditya touch), and led at 0.9; the title medium, in capitals, tracked out 0.2em (`home.css`).
- **Sans:** Helvetica Neue, then Helvetica, then Arial (`--font-sans` in `index.css`). There's no web font for the sans.
- **Small text on the glass** keeps a contrast of at least 4.5:1: charcoal at 75% opacity or more.
- **The pieces** (`WritingLayout` and `Prose`) are set in one face, **Switzer**, from Fontshare: as near as there is to Suisse Int'l (`font-switzer`). Variable, upright and italic, about 76 KB in all. Its faces are declared up front in `index.html`, as Newsreader is, since the home page's name and title use it: the type waits for Switzer, asked for outright (`heroFonts` in `HomeHero.tsx`), rather than coming in in Helvetica and changing.
  - **Weights:** the title, the line under it, section headings and the names of the pieces either side are medium (500); what's read is light (300), at 16–18px (`fluid-text-body`) and charcoal at 85%, a touch darker than regular would need, for its thinner strokes; bold in it is semibold (600).
  - **Tracking** tightens as the type grows, as Suisse's does: −0.02em for the title and section headings (`H2`), −0.01em for the line under the title, `H3` and the pieces either side, none for what's read. Small capitals keep their open 0.16em.
  - The title is led at 0.95.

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
  - **Pointed at, or tabbed to,** a tile lifts over its neighbours, 1.3×, or less where it would reach past the gallery by more than 16px, growing from the side that keeps it in; a shadow comes up under it and the others dim to 60%. Transform and opacity only. The cursor stays the arrow: the lift is the cue, no magnifier.
  - **A video plays, muted, while it's lifted,** and pauses where it was when let go. Its mark in the lower left is a play sign, beating while it's lifted and still loading; playing, a line runs out beside it, filling as it plays. With a mouse or trackpad the video loads once the gallery's in view, so it starts as soon as it's pointed at; its first frame shows at rest, Safari too.
  - **With `autoplay`** (Spatial Album Art's, Placemarks'), its videos all play by themselves, muted, each on a loop, while it's on screen and the page is in front, and are loaded once it's in view. A tile pointed at lifts as ever and goes on playing. Nothing in the grid plays while the viewer's open, and with reduced motion on they wait to be pointed at.
  - **Its caption follows the pointer:** a solid label, charcoal by day and cream by night, 18px below and right of it, gliding after it on a spring; left of it near the gallery's right, above it near the screen's foot. Only for a tile with a caption of its own: its number (`02 / 05`) over the caption. A tile without one just lifts, with nothing by the pointer. Tabbed to, it sits in the tile's lower left corner. The gallery's own caption is a line under it. A screen reader hears each tile's number and caption.
  - **Chosen** (a click, a tap, Enter), a tile opens in the viewer over the whole pane: whole, with its number and caption; arrows, ←/→ and a swipe step through, Escape or the backdrop put it away. Its keys take precedence over the pane's: Escape closes the picture first. On a touch screen, with nothing to point, a tap opens the viewer straight away.
  - **The first time it scrolls into view,** its tiles come in one after another, 60ms apart, rising 18px as they fade up. Not with reduced motion.

## Controls

- **A pill on the nav's glass** in the top left, level with the nav and as tall, reading *Controls* in italic Helvetica Neue. Closed, it's only as wide as the word (`components/Home/Controls.tsx`).
- It's there at home, with no pane open, on every screen.
- **With a pointer that hovers** (a computer), pointing at it or tabbing to it opens it, 208px wide, down to:
  - *G* Gust of Wind
  - *S* Change Seasons
  - Dark Mode / Light Mode
- **On a touch screen** (`(hover: none)`: a phone or a tablet), a tap opens it, up to 224px wide and short of the nav's menu button: kept small, as it opens over the scene. A tap anywhere else closes it. Its words are 14px.
  - First, a line to read, not a button, 36px tall with no white under it: *Tap the tree for a breeze*. Its words line up with the rows' below.
  - Then each control, a row of its own, its whole width the button: 44px tall (the least a finger wants), on white at 40%, its corners 17px (the pane's 23px less the 6px round it), 4px between rows.
    - Change Seasons
    - Dark Mode / Light Mode
- **The tree:** on a touch screen, a tap on the tree at home sends a gust through it. A tap is lifted within 0.5s and moved less than 12px. The tree counts wherever it's drawn this frame: each leaf mass, 10% bigger than drawn, and the trunk, at least 18px wide (`treeAt` on the scene's handle).
- **The keys:**
  - G brings on a gust, and S swaps the season.
  - W, P and B open Work, Photos and the blog from anywhere, as the nav does: pressed again on that list, they close it. About and Contact have no key.
  - Keys do nothing with Cmd, Ctrl or Alt held, or while typing.
- **Music is off for now.** Its switch is commented out in `Controls.tsx`; `music.ts` is kept as it was. When it comes back:
- **Music** is muted on every visit. It has no key, so a stray press can't start it: it only plays when it's turned on in the controls. That press is also what lets the browser play sound.
  - The song streams from R2 and loops. Set its address in `MUSIC_SRC` in `components/Home/music.ts`. Until then the switch works and nothing plays.
  - Nothing is fetched until it's first turned on.

## Dev view

- `devtools/maple.html`, served by the dev server only, is the one page for working on the scene.
- URL options: `?season=autumn`, `?gust=2`, `?hud=0` (no controls) and `?hero=0` (the scene alone).
- The scene's handle is on the console as `maple`: `maple.current.gust()`, `maple.current.treeAt(x, y)`, and by night `maple.current.shootingStar()`.

## Retired

Retired code is kept for reference in `archive/` and never built (each folder's README lists what's there):
- `archive/old-site/`: the old multi-page site, with its pages, sections, footer, CSS utilities and test page.
- `archive/moodboard/`: the old mood board and its (Rest) tab, with their settings.

Anything the live site stops using goes there, at the path it had, not left in the project.
