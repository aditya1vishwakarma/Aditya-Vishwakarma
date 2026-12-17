
import { Project, BlogPost, MoodBoardItem } from './types';

/**
 * Single source of truth for the mobile/desktop split. Mirrors the `md`
 * variant in index.css — change both together or the CSS and JS layouts
 * disagree mid-page.
 *
 * 740 lands in the 736 (iPhone 8 Plus landscape) → 744 (iPad mini portrait)
 * gap, so no device sits on the boundary. Every iPad is desktop in both
 * orientations; phones are mobile in portrait, desktop in landscape from the
 * iPhone X up (812–956), which matches how apple.com treats the same widths.
 */
export const MOBILE_MAX = 740;

/**
 * The one page's own split goes by height as well: a screen less than this
 * tall is a phone held sideways, whatever its width, and gets the phone's
 * layout — the pane filling the screen, the nav behind a button — as there's
 * no room for the nav, the margins and a pane beneath them. No iPad is this
 * short. Mirrored in components/Home/home.css.
 */
export const SHORT_MAX = 500;

/** The one page's phone layout: a screen that's narrow, or short. */
export const isCompact = (width: number, height: number) => width < MOBILE_MAX || height < SHORT_MAX;

/**
 * A piece split in two, its details pinned in a column beside what's read: as wide as an iPad on its side, and as
 * tall as `roomy`. The `split` variant in index.css is the same: keep them together.
 */
export const SPLIT_QUERY = '(min-width: 1024px) and (min-height: 500px)';

export const isMobileViewport = () =>
  typeof window !== 'undefined' && window.innerWidth < MOBILE_MAX;

export const PROJECTS: Project[] = [
  {
    id: '2',
    title: 'Placemarks',
    category: 'iOS Development',
    description: 'An iOS app that photographs, classifies, and curates architecture using native platform frameworks.',
    fullDescription: 'Placemarks is my in-development iOS app that allows you to curate the architecture you see around you. Just take a photo of a building you like and the app will suggest tags related to the photo. The result is an extremely personal mood board that stays on your phone. It uses Apple\'s native Vision, SwiftData, AVFoundation, and MapKit frameworks.',
    imageUrl: 'https://images.adityavishwakarma.com/projecthumbnails/Placemarks%20Banner.avif',
    date: '2026',
    role: 'PM/ Developer',
    tools: ['Xcode 27', 'Figma', 'Claude Code'],
    path: '/works/placemarks',
    isSelected: true,
    field: '#A1B98B',
    art: [0.2238, 0.1378, 0.8387, 0.86],
    // Its tagging recording, plays in the phone at the right, which shows where it ends. For review: to R2.
    live: { src: '/work-cards/placemarks-loop-1.mp4', screen: [0.65, 0.1511, 0.1808, 0.6993] },
    facts: ['App', 'iOS', 'Full Stack'],
  },
  {
    id: '1',
    title: 'Keep This Vibe, DJ X',
    category: 'Product Prototype',
    description: 'Idea to Prototype to PRD for a feature that helps DJ X keep the vibe going for long listening sessions.',
    fullDescription: 'The DJX Project focuses on analyzing 8.7 million songs to validate a simple feature for Spotify\'s AI DJ. How I used the full PM cycle to take a personal frustration, stress-test it with data, and prototype a solution.',
    // Three phones from its prototype, as Scrapbooks' picture has; was projecthumbnails/djx.jpg. For review: to R2.
    imageUrl: '/work-cards/keep-this-vibe-banner-1.avif',
    date: 'March 2026',
    role: 'Product Manager',
    tools: ['Claude Code', 'Figma'],
    path: '/works/keepthisvibe',
    isSelected: true,
    field: '#235BB2',
    art: [0.1738, 0.1611, 0.8263, 0.8389],
    // Its prototype's own demo (devtools/card-loop.mjs keep-this-vibe 10.2 21.5), in the middle phone. For review: to R2.
    live: { src: '/work-cards/keep-this-vibe-loop-1.mp4', screen: [0.4144, 0.1689, 0.1719, 0.6622] },
    facts: ['Prototype', 'Spotify', 'Product Manager'],
  },
  {
    id: '3',
    title: 'Un-Selected Works',
    category: 'Archive',
    description: 'Ideas/Projects I\'ve had that upon further exploration, found that I wouldn\'t or can\'t ship.',
    fullDescription: 'These are ideas that I had for a product or feature, but upon further exploration, I found that I couldn\'t vouch for them for one reason or another.',
    imageUrl: 'https://images.adityavishwakarma.com/projecthumbnails/unselected.avif',
    date: 'N/a',
    role: 'Myself',
    path: '/works#unselected-works',
    isRedirect: true
  },
  {
    id: '5',
    title: 'Scrapbooks in Photos',
    category: 'Product Prototype',
    description: 'A more personal way to view and remember memories in a Shared Albums in iOS\'s native Photos app.',
    fullDescription: 'A more personal way to view content in a Shared Album in Photos. Photos are curated into a scrapbook that the user can view and edit.',
    imageUrl: 'https://images.adityavishwakarma.com/projecthumbnails/photosscrapbook.avif',
    date: 'August 2026',
    role: 'Product Manager',
    path: '/works/photo-captions',
    isSelected: true,
    field: '#FDE789',
    art: [0.1737, 0.1556, 0.8263, 0.8444],
    // Its prototype's own demo (devtools/card-loop.mjs photo-captions 3.6 12.6), in the middle phone. For review: to R2.
    live: { src: '/work-cards/scrapbooks-loop-1.mp4', screen: [0.4138, 0.1678, 0.1725, 0.6644] },
    facts: ['Prototype', 'iOS Photos', 'Product Manager'],
  },
  // Sits after the first three so it stays out of the home carousel.
  {
    id: '6',
    title: 'Locally Hosted Apps',
    category: 'Self-Hosting',
    description: 'Running small, personal apps on my own NAS with TrueNAS, Pi-Hole, and Tailscale instead of the cloud.',
    fullDescription: 'Why I host light, personal apps on my own TrueNAS server, and how Pi-Hole DNS and Tailscale let me reach them from anywhere.',
    imageUrl: 'https://images.adityavishwakarma.com/projecthumbnails/locally%20hosted%20apps.avif',
    date: 'October 2026',
    role: 'Myself',
    path: '/works/locally-hosted-apps',
    isSelected: true,
    field: '#85AEE8',
    art: [0.2737, 0.3422, 0.7238, 0.6578],
    facts: ['Self-Hosting', 'NAS', 'Builder'],
  },
  {
    id: '4',
    title: 'Spatial Album Art',
    category: 'Product Prototype',
    description: 'An attempt to bring a fully immersive artwork experience to Apple Music.',
    fullDescription: 'A rough idea to bring a fully immersive artwork experience to all albums.',
    imageUrl: '',
    date: 'May 2026',
    role: 'Product Manager',
    path: '/works/SpatialMusic',
    facts: ['Prototype', 'Apple Music', 'Product Manager'],
    // Its two recordings: the lock screen, the astronaut floating over the clock (3.3s to 6.8s, and back), and the
    // player, the cover rising out of its frame (1.0s to 3.2s, held, and back). Review copies, served from public/
    // until they're on R2.
    preview: {
      field: '#CDB892',
      phones: [
        { still: '/work-cards/spatial-lock-1.avif', loop: '/work-cards/spatial-lock-loop-1.mp4', alt: 'Spatial Album Art on the lock screen: an astronaut floating over the clock' },
        { still: '/work-cards/spatial-player-1.avif', loop: '/work-cards/spatial-player-loop-1.mp4', alt: 'Spatial Album Art in the player: the album cover rising out of its frame' },
      ],
    },
  },
  {
    id: '5',
    title: 'Apple Music Desktop Redesign',
    category: 'Product Design Case Study',
    description: 'An attempt to re-make components and un-antiquate the Apple Music Desktop app in 2025.',
    fullDescription: 'A project that attempts to re-make components and un-antiquate the Apple Music Desktop app in 2025.',
    imageUrl: '',
    date: 'March/April 2025',
    role: 'Product Designer',
    path: '/works/AMDesktopRed',
    facts: ['Redesign', 'macOS', 'Product Designer'],
    // Its home page, the window alone (a review copy, served from public/ until it's on R2), on Apple Music's reds.
    preview: {
      field: 'linear-gradient(180deg, #FF4E6B 0%, #FA2D48 100%)',
      window: { src: '/work-cards/apple-music-desktop-1.avif', alt: 'Apple Music Desktop Redesign: its home page' },
    },
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '4',
    title: 'Learning App Icon Design',
    date: 'October 2026',
    readTime: '3 min read',
    category: 'Design',
    excerpt: 'How I designed my first app icon for Placemarks, from concept to iteration to final design.',
    tools: ['Icon Composer', 'Figma'],
    path: '/blog/app-icon-design',
    content: `I've never created a logo before. Let alone an app icon.`
  },
  {
    id: '2',
    title: 'Curation is the greatest skill.',
    date: 'Random Note, 2025',
    readTime: '4 min read',
    category: 'Random Thoughts',
    excerpt: 'Curation is the root of ones creative prowess.',
    path: '/blog/curation',
    content: `Curation is really the core of all creative prowess...`
  },
  {
    id: '3',
    title: 'The Curse of Nostalgia',
    date: 'Random Note, 2025',
    readTime: '1 min read',
    category: 'Random Thoughts',
    excerpt: 'Nostalgia is probably the most potent and dangerous feeling we have.',
    path: '/blog/nostalgia',
    content: `Nostalgia is probably the most potent and dangerous feeling we have.`
  }
];

// ─────────────────────────────────────────────────────────────
// MOOD BOARD PANES
// To add a new pane: duplicate any entry below and update fields.
// imageUrl → replace with your CDN link
// orientation → 'landscape' or 'portrait' (controls panel sizing)
// link → optional external source link
// ─────────────────────────────────────────────────────────────
export const MOOD_BOARD: MoodBoardItem[] = [

  { id: '1', title: 'Nurture by Porter Robinson', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/Nurture%20Visuals%202.avif', tags: ['Music'], description: 'Perhaps my favorite album of all time. The visuals on this album and the subsequent tour had a major impact in my relationship with nature and how I view the world. The album also is visually and sonically an interaction between ourselves, nature, and the digital world. It is a journey through depression and creative block, ultimately resulting in a hopeful message. Something I needed when this released, and that is what makes this album deeply meaningful to me.', orientation: 'landscape', link: 'https://jackentee.com/project/porter-robinson' },
  { id: '2', title: 'Japanese Gradients', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/%E3%81%86.avif', tags: ['Design'], description: 'Nuevo Tokyo is a studio based in Shibuya that does really good work in R&D and design. I bought this gradient pack a few years ago, this is the う varient I use often.', orientation: 'landscape', link: 'https://www.nuevo.tokyo/japanese-gradients-for-ui' },
  { id: '3', title: 'Air 2 Earth', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/a2e.avif', tags: ['Music'], description: 'Another Porter Robinson work. This is a side project that focuses on Airy House and Tranquil Progressive House.', orientation: 'landscape' },
  { id: '4', title: 'Indian Painters', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/peacock.avif', tags: ['Art'], description: 'Taken from the Chandra Mahal in Jaipur. Amazing Artistry.', orientation: 'portrait' },
  { id: '5', title: 'Ferrari Sp3 Daytona', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/sp3%20daytona.avif', tags: ['Cars'], description: 'One of the most beautiful modern cars.', orientation: 'landscape', link: 'https://en.wikipedia.org/wiki/Ferrari_Daytona_SP3' },
  { id: '6', title: 'The Henderson | Zaha Hadid Architects', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/_DSF2697.avif', tags: ['Architecture'], description: 'To me, this is perhaps the most beautiful building in the world. It is both modern and well-built, but also portrays the best of what design can be. The building is shaped like a budding bauhinia flower, the official flower and symbol of Hong Kong, where the building resides. The building itself represents the future of Hong Kong, extremeley modern and futuristic with its shapes and accents, but also extremely rooted in its cultural roots. Good design works to solve the problem while beign beautiful; and that is exactly what this building is.', orientation: 'landscape', link: 'https://www.zha.com/projects/architecture/the-henderson' },
  { id: '7', title: 'Astronaut Bruce McCandless Floating', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/spacewalk.avif', tags: ['Tech'], description: 'This is probably one of the most dangerous things anyone has ever done. Completely untethered to any semblance of humanity. If the MMU (Manned Maneuvering Unit) stopped working Bruce would have drifted away only in his space suit, while being so close to home (Earth). This also has a connection to me becuase I used to LOVE volunteering at the Tech Museum in San Jose, and the MMU exhibit/station was my favorite.' , orientation: 'landscape' },
  { id: '8', title: 'Neon Genesis Evangelion', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/neon-genesis-evangelion-unit01-hughes-thompson.avif', tags: ['Art'], description: 'This anime has inspired me to accept myself as I am and that any challenge is worth overcoming, not running away from. The visuals and soundtrack have also inspired me to no end.', orientation: 'portrait' },
  { id: '9', title: 'Space Shuttle Program', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/space%20shuttle.avif', tags: ['Tech'], description: 'The space shuttle, specifically Endeavour has had a huge impact on me. I saw the shuttle being taxi’d above my high school on the NASA’s 747. I then got to see it in all of its magnificence in person. The space shuttle program showed that we will never stop reaching for the stars.', orientation: 'landscape' },
  { id: '10', title: 'Discovery by Daft Punk', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/intrastella.avif', tags: ['Music'], description: 'Both Discovery and Intrastella 5555 have had a huge impact on me in terms of visual style. I am inspired by a future society where we are so advanced but something as primative and fundamental to us as music joins us. Also the themes of artist exploitation run deep in Intrastella the film, and it\'s a good warning for the future as AI becomes more commonplace in the creative world.', orientation: 'landscape', link: 'https://www.yokogaomag.com/editorial/interstella5555' },
  { id: '11', title: 'The iPad 2', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/iPad-2-ad.avif', tags: ['Tech'], description: 'This was the first iPad that I ever got. The thin design that formed around your hands along with the magnetic smart folio got my 13 year-old self extremely excited. I still remember the feeling of the spring air in Cupertino when we first got this device. I was excited to have my first ever iPad and ended up loving playing game and reading on it.', orientation: 'landscape', link: 'https://support.apple.com/en-us/111990' },
  { id: '12', title: 'Iridescence', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/iridescent.avif', tags: ['Art'], description: 'Taken at the Hakone Glass Museum - Iridescence is one of the coolest phenomena with light.', orientation: 'portrait' },
  { id: '13', title: 'Old Car Adverts', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/porschelemans.avif', tags: ['Design', 'Art'], description: 'Old car adverts, especially Porsche, had so much panache.', orientation: 'portrait' },
  { id: '14', title: 'Top Gear and The Grand Tour', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/tgafrica.avif', tags: ['Cars', 'TV'], description: 'Pictured: Top Gear’s Africa Special. Top Gear is the fundamental reason I love cars so much. I cannot say anything more perfectly summed up than what Jeremy Clarkson already has said: It’s what non-car people don’t get. They see all cars as just a ton and a half, two tons of wires, glass, metal, and rubber, and that’s all they see. People like you or I know we have an unshakable belief that cars are living entities… You can develop a relationship with a car and that’s what non-car people don’t get… When something has foibles and won’t handle properly, that gives it a particularly human quality because it makes mistakes, and that’s how you can build a relationship with a car that other people won’t get."', orientation: 'landscape', link: 'https://www.youtube.com/watch?v=qqQzU-q8S2o' },
  { id: '15', title: 'Solid Nature', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/solidnature.avif', tags: ['Design', 'Art'], description: 'This is a design firm that specializes in maximizing the potential of marble. At Milan Design Week 2026, they created a supermarket entirely out of marble.', orientation: 'portrait', link: 'https://www.designboom.com/design/il-sonno-supermarket-amo-oma-fruits-vegetables-carved-solidnature-stone-milan-room-dreams/' },
  { id: '16', title: 'Nurture by Porter Robinson | Tour Visuals', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/Nurture%20Visuals.avif', tags: ['Music'], description: 'The Nurture Tour was full of the same themes of appreciating life. Our relationship with nature and having hope for the future.', orientation: 'landscape', link: 'https://jackentee.com/project/porter-robinson' },
  { id: '17', title: 'Works of Hayden Clay', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/trackSocialMedia.avif', tags: ['Art'], description: 'Pictured: Track & Field. Hayden is a 3D artist that portrays the natural world through with a very surreal lens. His words: I’m particular interested in blurring the line between dreams and reality, creating sensations of strange tranquility" I resonate with these themes heavily as that is I also think about art and the world. ', orientation: 'landscape', link: 'https://www.haydenclay.com/other-work' },
  { id: '18', title: 'Works of Tomislav Topić', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/tomislav.avif', tags: ['Art'], description: 'Tomislav Topić is a Berlin based artist who does really great mesh/fabric instalations. I love how his works emphasize how color and light interact in a space.', orientation: 'landscape', link: 'https://tomislav-topic.com/installations' },
  { id: '19', title: 'Works of Takashi Murakami', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/IMG_9410.avif', tags: ['Art'], description: 'Takashi Murakami is a Japanese artist who has inspired many designers and artists I love, like Kanye West. This is a work from when he had an exhibit at the Asian Art Museum.', orientation: 'portrait', link: 'https://gagosian.com/artists/takashi-murakami/' },
  { id: '20', title: 'Mt Madonna', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/MtMadonna.avif', tags: ['Nature'], description: 'Nature has the best gradients. Also has my favorite temple in the world.', orientation: 'landscape' },
  { id: '21', title: 'Sixteen Oceans by Four Tet', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/Sixteen%20Oceans.avif', tags: ['Music'], description: 'This is a deeply personal album for me, as it brings me back to a similar place as Nurture does. But in a much more self-guided, introspective way.', orientation: 'landscape', link: 'https://fourtet.bandcamp.com/album/sixteen-oceans' },
  { id: '22', title: 'Random Access Memories by Daft Punk', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/daft%20punk.avif', tags: ['Music'], description: 'These guys are just the coolest ever. And RAM is a beautiful album built around the appreciation of music.', orientation: 'landscape', link: 'https://daftpunk.com/releases/random-access-memories' },
  { id: '23', title: 'Pokemon Generation 4', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/IMG_0316.avif', tags: ['Game'], description: 'Generation 4 of Pokemon is my favorite generation, I love the world, the lore, everything.', orientation: 'landscape', link: 'https://bulbapedia.bulbagarden.net/wiki/Generation_IV' },
  { id: '24', title: 'Horology', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/1165_metro_neomatik_41_update_1bn_pr.avif', tags: ['Watches'], description: 'I really admire the intricacy and detail that goes into watchmaking. Pictured is a Nomos Metro Neomatik 41 Update.', orientation: 'portrait', link: 'https://nomos-glashuette.com/en-us/tangente/tangente-neomatik-41-update-180?srsltid=AfmBOor2Lck20HVVuOaD7nfWEUsoqS5MjoumGBGn3oNgjH0bPaHGHjLC' },
  { id: '25', title: 'Singapore ArtScience Museum', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/_DSF5429.avif', tags: ['Architecture'], description: 'This building is one of my favorites in the world. The lotus is also a special flower in India, symbolizing symbolises creation, purity and enlightenment. Things that Art and Science stand for. The perfect concept for a building', orientation: 'landscape' },
  { id: '26', title: 'iPhone Air', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/iphoneair.avif', tags: ['Tech'], description: 'Greatest phone since the iPhone X. Ever since I have held and used one, I’ve realized that I can never go back to the other thicker phones. To me now, it’s like holding a brick laptop to a Macbook Air.', orientation: 'landscape', link: 'https://www.apple.com/iphone-air/' },
  { id: '27', title: 'Rajasthani Phad Paintings', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/IMG_8577.avif', tags: ['Art'], description: 'This is a painting my family bought form Rajhasthan. I love the use of color and contrast in this classical Indian painting style.', orientation: 'landscape' },
  { id: '28', title: 'Works of Hiroshi Yoshida', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/the-palace-of-udaipur.avif', tags: ['Art'], description: 'I discovered Hiroshi Yoshida and his work in late High School. He has a way of making the world feel more serene that I adore.', orientation: 'portrait', link: 'https://hiroshiyoshida.art/product-category/india-and-southeast-asia/' },
  { id: '29', title: 'Time n Place by Kero Kero Bonito', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/kkbtnp.avif', tags: ['Music'], description: ' I resonate heavily with this album because it talks all about how it sucks growing up. Makes me appreciate life as I grow older.', orientation: 'landscape', link: 'https://kerokerobonito.bandcamp.com/album/time-n-place' },
  { id: '30', title: 'Osaka World Expo - Joinery', imageUrl: 'https://images.adityavishwakarma.com/mood%20board/worldexpo.avif', tags: ['Architecture', 'Design'], description: 'The Osaka World Exo ring was one of the things I really wanted to see when I went. It uses a concept called Nuki which is a joinery style that tries to do everything without glue or nails. Sashimoni is also another joinery style I love.', orientation: 'portrait', link: 'https://www.dezeen.com/2025/04/24/the-grand-ring-expo-2025-osaka/' }
];

/** Photographs: a ~400px preview for grids, and the full-quality file for viewing one on its own. */
export const PHOTOS: { preview: string; full: string; ratio: number; tone: string }[] = [
  { preview: "https://images.adityavishwakarma.com/previewimges/cupertinoleaves.avif", full: "https://images.adityavishwakarma.com/fullimages/cupertinoleaves.avif", ratio: 1, tone: "#347da8" },
  { preview: "https://images.adityavishwakarma.com/previewimges/lovespring.avif", full: "https://images.adityavishwakarma.com/fullimages/lovespring.avif", ratio: 0.563, tone: "#65839d" },
  { preview: "https://images.adityavishwakarma.com/previewimges/appleparkvisitor.avif", full: "https://images.adityavishwakarma.com/fullimages/appleparkvisitor.avif", ratio: 0.8, tone: "#505a55" },
  { preview: "https://images.adityavishwakarma.com/previewimges/chicagowaves.avif", full: "https://images.adityavishwakarma.com/fullimages/chicagowaves.avif", ratio: 0.667, tone: "#95aeba" },
  { preview: "https://images.adityavishwakarma.com/previewimges/vancouverleaves.avif", full: "https://images.adityavishwakarma.com/fullimages/vancouverleaves.avif", ratio: 0.667, tone: "#3f7598" },
  { preview: "https://images.adityavishwakarma.com/previewimges/hakonejapanesemaple.avif", full: "https://images.adityavishwakarma.com/fullimages/hakonejapanesemaple.avif", ratio: 0.667, tone: "#8c4b4e" },
  { preview: "https://images.adityavishwakarma.com/previewimges/porscheracing.avif", full: "https://images.adityavishwakarma.com/fullimages/porscheracing.avif", ratio: 0.667, tone: "#807a7a" },
  { preview: "https://images.adityavishwakarma.com/previewimges/atlasbar.avif", full: "https://images.adityavishwakarma.com/fullimages/atlasbar.avif", ratio: 0.563, tone: "#727a81" },
  { preview: "https://images.adityavishwakarma.com/previewimges/daisies.avif", full: "https://images.adityavishwakarma.com/fullimages/daisies.avif", ratio: 0.667, tone: "#4d602d" },
  { preview: "https://images.adityavishwakarma.com/previewimges/alaskabus.avif", full: "https://images.adityavishwakarma.com/fullimages/alaskabus.avif", ratio: 0.667, tone: "#2c2e2d" },
  { preview: "https://images.adityavishwakarma.com/previewimges/mttam.avif", full: "https://images.adityavishwakarma.com/fullimages/mttam.avif", ratio: 0.667, tone: "#9fa4a0" },
  { preview: "https://images.adityavishwakarma.com/previewimges/self4.avif", full: "https://images.adityavishwakarma.com/fullimages/self4.avif", ratio: 1.778, tone: "#73724b" },
  { preview: "https://images.adityavishwakarma.com/previewimges/pfp.avif", full: "https://images.adityavishwakarma.com/fullimages/pfp.avif", ratio: 1.4, tone: "#716a62" },
  { preview: "https://images.adityavishwakarma.com/previewimges/maxverstappen.avif", full: "https://images.adityavishwakarma.com/fullimages/maxverstappen.avif", ratio: 1.5, tone: "#7b797e" },
  { preview: "https://images.adityavishwakarma.com/previewimges/hakone.avif", full: "https://images.adityavishwakarma.com/fullimages/hakone.avif", ratio: 1.5, tone: "#416b8c" },
  { preview: "https://images.adityavishwakarma.com/previewimges/beautiful.avif", full: "https://images.adityavishwakarma.com/fullimages/beautiful.avif", ratio: 0.667, tone: "#5e979a" },
  { preview: "https://images.adityavishwakarma.com/previewimges/futuresamurai.avif", full: "https://images.adityavishwakarma.com/fullimages/futuresamurai.avif", ratio: 0.667, tone: "#12111a" },
  { preview: "https://images.adityavishwakarma.com/previewimges/birdvsworld.avif", full: "https://images.adityavishwakarma.com/fullimages/birdvsworld.avif", ratio: 0.667, tone: "#687e8e" },
  { preview: "https://images.adityavishwakarma.com/previewimges/halfdome.avif", full: "https://images.adityavishwakarma.com/fullimages/halfdome.avif", ratio: 0.667, tone: "#5d6064" },
  { preview: "https://images.adityavishwakarma.com/previewimges/shibuyaskyview.avif", full: "https://images.adityavishwakarma.com/fullimages/shibuyaskyview.avif", ratio: 0.667, tone: "#3c4041" },
  { preview: "https://images.adityavishwakarma.com/previewimges/steph.avif", full: "https://images.adityavishwakarma.com/fullimages/steph.avif", ratio: 0.657, tone: "#544535" },
  { preview: "https://images.adityavishwakarma.com/previewimges/mbs.avif", full: "https://images.adityavishwakarma.com/fullimages/mbs.avif", ratio: 1.5, tone: "#242c39" },
  { preview: "https://images.adityavishwakarma.com/previewimges/selffav.avif", full: "https://images.adityavishwakarma.com/fullimages/selffav.avif", ratio: 0.8, tone: "#913684" },
  { preview: "https://images.adityavishwakarma.com/previewimges/sfhenge.avif", full: "https://images.adityavishwakarma.com/fullimages/sfhenge.avif", ratio: 1.334, tone: "#4b331c" },
  { preview: "https://images.adityavishwakarma.com/previewimges/thebay.avif", full: "https://images.adityavishwakarma.com/fullimages/thebay.avif", ratio: 1.5, tone: "#586f7d" },
  { preview: "https://images.adityavishwakarma.com/previewimges/whistler.avif", full: "https://images.adityavishwakarma.com/fullimages/whistler.avif", ratio: 1.5, tone: "#336392" },
  { preview: "https://images.adityavishwakarma.com/previewimges/water.avif", full: "https://images.adityavishwakarma.com/fullimages/water.avif", ratio: 0.563, tone: "#83898a" },
  { preview: "https://images.adityavishwakarma.com/previewimges/ucschills.avif", full: "https://images.adityavishwakarma.com/fullimages/ucschills.avif", ratio: 0.667, tone: "#8c998e" },
  { preview: "https://images.adityavishwakarma.com/previewimges/glassrain.avif", full: "https://images.adityavishwakarma.com/fullimages/glassrain.avif", ratio: 0.667, tone: "#594a3b" },
  { preview: "https://images.adityavishwakarma.com/previewimges/arashiyama.avif", full: "https://images.adityavishwakarma.com/fullimages/arashiyama.avif", ratio: 1.5, tone: "#868886" },
  { preview: "https://images.adityavishwakarma.com/previewimges/giantsgame.avif", full: "https://images.adityavishwakarma.com/fullimages/giantsgame.avif", ratio: 0.667, tone: "#716e55" },
  { preview: "https://images.adityavishwakarma.com/previewimges/20kgtoyota.avif", full: "https://images.adityavishwakarma.com/fullimages/20kgtoyota.avif", ratio: 1.5, tone: "#332e2e" }
];

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/madebyadityav/',
  twitter: 'https://x.com/adityav__',
  linkedin: 'https://www.linkedin.com/in/adityavishwakarma1/',
  email: 'mailto:aditya1vishwakarma@gmail.com',
  github: 'https://github.com/aditya1vishwakarma'
};
