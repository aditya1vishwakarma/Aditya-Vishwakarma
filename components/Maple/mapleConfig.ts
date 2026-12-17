/**
 * Every dimension, colour and timing for the maple scene lives here.
 *
 * Units are metres and seconds. Axes: +x runs to the right of the shot, the
 * way the wind blows; +y is up; +z points toward the viewer. The tree stands
 * at the origin, on the crown of its knoll.
 */

/* ─── Tree ───────────────────────────────────────────────────── */

export const TREE = {
  seed: 11,
  /** Where the trunk divides into its stems: low, so the crown sits close over a short trunk. */
  forkY: 1.7,
  /** The trunk at its foot, above the roots; its stems are in proportion. */
  trunkRadius: 0.49,
  /** The crown as a whole: a full, rounded oval the leaf masses are set around. */
  crownCentre: [0.2, 5.25, 0] as const,
  crownRadii: [3.1, 4.2, 3.1] as const,
  /** Each leaf mass is a rough sphere of foliage; these bound its radius. */
  lobeRadius: [1.7, 2.1] as const,
  /** Leaf cards for a lobe of middling size; bigger lobes get more. */
  cardsPerLobe: 300,
  /** Edge length of a leaf card: one carrying a lone leaf, and one carrying a spray of two or three. */
  cardSize: { lone: [0.48, 0.62] as const, spray: [0.6, 0.78] as const },
  /**
   * Each leaf mass is made of smaller clumps, each lit as its own little dome.
   * How many to a mass of middling size, and how big, as a fraction of it.
   */
  clumpsPerLobe: 6,
  clumpRadius: 0.48,
  /**
   * In a section's room, where the tree stands small in the left column, the trunk and the stems it divides into are
   * this much wider, so it reads as sturdy at that size: 0.15 is 15%. It eases in with the camera's move and out
   * again at home (`uCalm`).
   */
  roomGirth: 0.15,
};

/** At most this many leaf masses; the shaders loop over them for shadow. */
export const MAX_LOBES = 16;

/* ─── Light ──────────────────────────────────────────────────── */

/** Toward the sun: high and a little to the left and front, as near noon. */
export const SUN_DIR: [number, number, number] = [-0.42, 0.84, 0.3];
/**
 * The sun the tree's shadow is cast from: the same, but higher, so the
 * shadow pools under the crown as at noon rather than reaching away.
 */
export const CAST_SUN_DIR: [number, number, number] = [-0.24, 0.96, 0.17];

/* ─── Wind ───────────────────────────────────────────────────── */

export const WIND = {
  /** The first gust comes soon, so whoever opens the page sees one. */
  firstGust: 3.5,
  /** Seconds of calm air between gusts. */
  calm: [6, 13] as const,
  /** Seconds a gust takes to build, to hold, and to die away. */
  rise: 1.4,
  hold: [2.2, 3.4] as const,
  fall: 3.2,
  /** How hard a gust blows, as a fraction of the strongest. */
  strength: [0.7, 1.0] as const,
  /** Once the wind has been held (while a pane is open), at least this much calm before the next gust. */
  afterHold: 4,
};

/* ─── Leaves in flight ───────────────────────────────────────── */

export const FLIGHT = {
  /** Most gusts loose one leaf; now and then, two. */
  twoLeafChance: 0.3,
  /** How often the gust's path throws a loop, like the "e" in the sketch. */
  loopChance: 0.8,
  /**
   * Edge length of a loose leaf: its neighbours' size as it lets go, and
   * larger than life once it's clear of the crown, so it reads at a distance.
   */
  size: 0.55,
  flyingSize: 0.88,
  /** How fast a leaf is carried along the wind's path, and the streak drawn ahead of it. */
  rideSpeed: 2.8,
  streakSpeed: 6.5,
  /** How much of the path the streak shows at once. */
  streakLength: 6.5,
  /** Once the gust lets go: how fast it drifts and sinks, and how it swings as it falls. */
  drift: 0.35,
  sink: 0.85,
  swingPeriod: 2.7,
  swingWidth: 0.55,
  /** How far it rises at the end of each swing, tipping up before it swings back. */
  swingLift: 0.12,
  /** Seconds a fallen leaf lies in the grass, and how many may lie there at once. */
  restFor: 28,
  maxResting: 6,
};

/* ─── The breeze ─────────────────────────────────────────────── */

/**
 * Wind that runs through the rest of the scene between gusts: a pale line
 * every few seconds, the same way as the gusts, mostly across the lower part
 * of the frame — never through the tree, so it carries nothing off.
 */
export const BREEZE = {
  /** Seconds between one line and the next. */
  every: [6, 7] as const,
  /** Now and then two come together. */
  pairChance: 0.25,
  /** Kept at least this far from any leaf mass. */
  clearance: 1.5,
  opacity: 0.85,
};

/* ─── Colour ─────────────────────────────────────────────────── */

export type Season = 'autumn' | 'summer';

/** The season the scene opens in, by the date: autumn from October through February, summer from March through September. */
export const seasonOf = (date: Date): Season => {
  const month = date.getMonth();
  return month >= 9 || month <= 1 ? 'autumn' : 'summer';
};

/** A painted ramp, darkest first: deep shadow, shade, light, highlight. */
export type Ramp = [string, string, string, string];

export interface Palette {
  /** Two families mixed leaf by leaf, so the crown never reads as one flat colour. */
  leaf: Ramp;
  leafAlt: Ramp;
  grass: Ramp;
  /** Sun-dried patches through the grass. */
  grassPatch: string;
  /** The trees across the plain that turn with the season; the rest stay evergreen. */
  grove: Ramp;
}

export const PALETTES: Record<Season, Palette> = {
  autumn: {
    leaf: ['#8C3043', '#CC553E', '#EE8A45', '#FCC066'],
    leafAlt: ['#984A3A', '#D5803C', '#F2AE48', '#FDDC8A'],
    grass: ['#3D6A4F', '#5B9249', '#86B456', '#ADCD69'],
    grassPatch: '#AFC160',
    grove: ['#7A4638', '#B0603D', '#CF8C47', '#E0B25E'],
  },
  summer: {
    leaf: ['#2D6450', '#4F9448', '#86BE58', '#C2DE78'],
    leafAlt: ['#3B6A47', '#6A9E47', '#A6C95A', '#DCE78A'],
    grass: ['#3B6A50', '#58914A', '#82B556', '#A8CD69'],
    grassPatch: '#A3C25C',
    grove: ['#3E6A50', '#5C8E57', '#7CAD62', '#9CC66E'],
  },
};

/** Colours that don't change with the season. */
export const SCENE_COLOURS = {
  skyZenith: '#4FADE8',
  skyMid: '#73BDEC',
  skyHorizon: '#A6D4EE',
  cloud: '#FFFFFF',
  cloudShade: '#C9D9EA',
  bark: ['#4D3F46', '#6B5957', '#94796A', '#BBA28C'] as Ramp,
  /** The two far ridges, and the haze the distance fades into. */
  ridgeNear: '#8DB98C',
  ridgeFar: '#A2C7BE',
  haze: '#B0D5E0',
  /** Trees far off that keep their green through the year. */
  evergreen: ['#36604D', '#4F8352', '#6FA25C', '#8CBB68'] as Ramp,
  /**
   * Daisies: petals in shade and in sun — white (only on the far hill), a
   * pastel pink and a butter yellow, kept soft so they don't call the eye
   * from the tree — and their eyes.
   */
  petal: [
    ['#DCDDEA', '#FFFFFF'],
    ['#D6BDCC', '#F5D5DE'],
    ['#D8CC9C', '#F7E5A4'],
  ],
  daisyEye: ['#D79A2E', '#F5C847'],
  /**
   * The lake, as a game paints water: a deep blue in its middle, a brighter blue through its body, turquoise
   * shallows round the shore, a soft gleam where it meets the bank, and pale crests on the ripples.
   */
  water: { deep: '#1C5FD2', body: '#2B88EE', shallow: '#53C6F2', foam: '#F4FCFF', crest: '#A6E5FF' },
  /**
   * The face of its bank, the earth between the grass and the water, which is land, and keeps its colour by night as
   * the land does.
   */
  bank: '#7D6C53',
  /** Ink for the outlines: a warm near-black, never pure. */
  ink: '#2D2932',
  streak: '#FFFEF8',
};

/* ─── Evening ────────────────────────────────────────────────── */

/**
 * The scene in dark mode: early night, the sun long down behind the far
 * hills and the last of its light gone from the sky. The sky is a deep blue,
 * darkest overhead and a little lighter along the hills, where there's more
 * air to see through; and the stars are out. The land keeps its own colours,
 * lit now by the moon rather than the afternoon sun: no gold in it, dimmed
 * and cooled a touch (`moonlight`), and a pale sheen on the side of the maple
 * that faces the moon. The night reaches the land only where it would: the
 * lake turns the night's blues, and the distance fades into the blue. The sky is
 * clear: the clouds dissolve as the night comes on, and now and then a star
 * falls (`shootingStars`).
 */
export const EVENING = {
  /** The sky from the horizon up: how high each colour lies, in degrees, and the colour. */
  sky: [
    [0, '#3D5A7B'],
    [3, '#344E73'],
    [7, '#2A3F67'],
    [12, '#213159'],
    [20, '#192348'],
    [40, '#101533'],
  ] as [number, string][],
  /**
   * The stars, fixed in the sky: the sky taken in patches `patch` degrees
   * across, the share of them that hold a star, and how bright the brightest
   * are. Fewer than on a moonless night; the moon washes out the faint ones.
   */
  stars: { patch: 1.5, share: 0.3, light: 0.9 },
  /**
   * A star falling (shootingStars.ts). Seconds until the first once it's night,
   * and between one and the next; how long it takes to run its line, and how
   * long what it left lingers; how long the line is, as a share of the screen's
   * shorter side; how steep, in degrees from level, either way, in any of the
   * four diagonals; and how much of the line its tail covers.
   */
  shootingStars: {
    first: [12, 30] as const,
    every: [40, 90] as const,
    flight: [0.55, 0.85] as const,
    linger: 0.55,
    length: [0.22, 0.4] as const,
    slant: [22, 62] as const,
    tail: 0.6,
  },
  /** Clouds lit by the moon as they are by the sun, only dimmer and bluer, while they dissolve. */
  cloud: '#425371',
  cloudShade: '#222F4F',
  /** The moon's light, laid over the land's own colours: dimmer than the sun's, and a little cooler. */
  moonlight: '#8D96AE',
  /**
   * The moon, out of the picture: a full moon rises opposite the sunset, so
   * it's behind the eye, up and a little to the left, the side the scene is
   * lit from. Where it is, measured as the sky is, in degrees from the shot's
   * own line (left of it, less than 0; 180 straight behind) and up from the
   * horizon; and the pale, cool light it lays on the side of the maple the eye
   * sees.
   */
  moon: { az: -150, el: 24, sheen: '#CFD5EC' },
  /** The lake by night: the same parts as by day, in the night's deep blues, its foam and crests dimmed. */
  water: { deep: '#0B193C', body: '#12295C', shallow: '#1D4677', foam: '#8EA6CA', crest: '#3B5F95' },
  /** The air over the far plain: the night's blue, as the sky is along the hills. */
  haze: '#3A4F68',
  /** Seconds the light takes to turn, either way. */
  turn: 2.6,
};

/* ─── The lake ───────────────────────────────────────────────── */

/**
 * The lake between the knoll and the far hill, painted as a game paints water (`SCENE_COLOURS.water`): small
 * wavelets the wind raises, each a short pale stroke that rises, stretches and fades as it drifts left to right, and
 * now and then a sparkle of sun on them, a four-pointed star with a white heart and long arms that run through the
 * colours of a rainbow as it turns.
 */
export const LAKE = {
  /** How fast the ripples drift with the wind, in metres a second. */
  drift: 0.9,
  /**
   * The wavelets: the water taken in cells `across` m wide, in rows stacked out toward the far shore, `rows` of them
   * to each time the distance grows by e (so rows narrow with distance, as the lake does: about 6px tall at the near
   * shore). Each cell has this `chance` of a wavelet every `every` seconds, more where the wind's ruffling the water
   * and twice as many in a gust.
   */
  wavelets: { across: 3.2, rows: 18, chance: 0.5, every: 2.8 },
  /**
   * The sparkles, by day: the lake taken in patches `cell` radians of the view across (about 32 px on a laptop),
   * each with this chance of a sparkle every `every` seconds — three times as likely in a gust — each one lasting
   * `flash` seconds, and `size` px from its heart to the tip of an arm at its brightest.
   */
  sparkles: { cell: 0.025, chance: 0.4, every: 2.2, flash: 0.55, size: 11 },
};


/* ─── Digital ────────────────────────────────────────────────── */

/**
 * The scene as a digital escape, after Porter Robinson's Nurture: nature, painted and alive, in a world that lets slip
 * it's a render, but never the maple itself, which stays as drawn.
 *
 * - **The leaves the wind takes are holograms** (`hologram`): as one lets go of the crown it turns a little
 *   see-through, its own orange or green running half into a cool light through a rainbow's colours as it turns,
 *   brightest at its edges, drawn in fine scanlines that crawl up it, flickering; and now and then (`glitch` of its
 *   `beats` a second) slices of it slip sideways and its colours split. It lies in the grass a hologram still.
 * - **As one comes down, the grass and the flowers glitch** (`glitch`): over the next `length` s, a `share` of the
 *   tufts and daisies everywhere, the far hill's too, each at its own moment and for about `each` s, changing `beats`
 *   times a second. Glitched, one jumps aside, stretched or squashed; its picture is torn into slices that slip
 *   sideways, a slice smeared into streaks or gone; it goes to blocks, its colours swapped and crushed slice by slice,
 *   in dimmed scanlines, with a magenta and a cyan copy (`split`) either side; and it loses its ink. The last
 *   `landings` landings at once.
 * - **The clouds are holograms too** (`cloud`), but nearly solid and plain white: `solid` of the cloud showing and
 *   the rest the sky through it, in their own white and grey-blue, light and shade kept, with no colours running
 *   through them (a rainbow's sheen was too much to watch). Faint scanlines; and half as often as the leaves, bands
 *   slipping (`glitch` of the beats) and a flicker (`flicker`). A cloud's layers flicker and slip together, so it
 *   reads as one.
 * - **A fringe of colour** toward the frame's edges, red and blue drawn a little apart as a screen's glass splits
 *   light: `fringe` px at the corners, none in the middle.
 *
 * None of it flickers or glitches with a pane open or with reduced motion.
 */
export const DIGITAL = {
  hologram: { colour: '#8EF4FF', beats: 12, glitch: 0.14 },
  cloud: { solid: 0.8, glitch: 0.07, flicker: 0.02 },
  glitch: { share: 0.18, length: 1.6, each: 0.45, beats: 12 },
  landings: 4,
  split: ['#FF4FD8', '#45EFFF'] as const,
  fringe: 1.4,
};

/* ─── Camera ─────────────────────────────────────────────────── */

/**
 * The shot, framed by hand in the dev view on a wide screen: in front of the
 * tree and off to its right, looking past it, the trunk a third of the way
 * in from the left with open sky beyond for the wind. On a tall, narrow
 * screen the eye draws back along the same line and turns in toward the
 * tree, so it stays in frame. On a phone held upright it comes in close
 * instead, so the tree fills most of the screen.
 *
 * The world is only built as far as this shot can see, and the free camera
 * may only look about within it.
 */
export const SHOT = {
  /** Vertical field of view. Narrow, so the perspective stays flat like a drawing. */
  fov: 37,
  position: [27.92, 4.38, 26.82] as const,
  target: [10.12, 4.19, 0] as const,
  /** Where the eye turns, on the narrowest screens, and how much farther back it stands. */
  narrowTarget: [0.8, 4.3, 0] as const,
  drawBack: 1.5,
  /**
   * A phone held upright: nearer and wider, the tree filling about 70% of the
   * width, a little left of middle so there's room on its right for the leaf,
   * with sky above it for the leaf's loops. Framed for a screen of shape
   * `framedFor`; on narrower ones the eye stands back, so the tree keeps its
   * share of the width. Any screen narrower than the first `aspect` is a
   * phone; any wider than the second keeps the shot above; between the two,
   * the one turns into the other.
   */
  phone: {
    position: [32.3, 4.9, 18.4] as const,
    target: [0.7, 3.6, -0.8] as const,
    fov: 44,
    framedFor: 0.46,
    aspect: [0.56, 0.62] as const,
  },
  /** How far the free camera may turn about its target, either way, in degrees; and how much nearer or farther it may go. */
  freeTurn: 28,
  freeTilt: 16,
  freeReach: [0.55, 1.4] as const,
  /** Never closer to the grass than this. */
  minEyeHeight: 1.4,
};

/**
 * Frames a second: calm air needs few, and so does most of a gust — its
 * build-up, and the leaf's slow swinging fall. Only while the wind is
 * carrying a leaf, tumbling it along with the crown thrown about, or the
 * camera is moving, does the scene get the full rate.
 */
export const PACE = {
  calm: 30,
  full: 60,
};

/* ─── Ink ────────────────────────────────────────────────────── */

export const INK = {
  /** Line weight in CSS pixels. */
  weight: 1.15,
  /** How much an edge must stand proud of what's behind it to be drawn, as a fraction of its distance. */
  threshold: [0.014, 0.05] as const,
  /** Beyond these distances lines thin out, as they would in a drawing. */
  fade: [45, 170] as const,
  /**
   * Inside the crown, where one clump of leaves overlaps another: how dark the
   * faint line along the front clump's edge, and the shadow it lays on the one
   * behind — and how wide that shadow, in CSS pixels.
   */
  clumpLine: 0.3,
  clumpShadow: 0.11,
  clumpShadowWidth: 3.5,
};
