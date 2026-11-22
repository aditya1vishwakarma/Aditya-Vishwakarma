import React from 'react';
import Journey, { JourneyMove, JourneyPhone, JourneyStep } from '../../../components/Writing/Journey';

/**
 * Placemarks at its simplest: from the wall of photos, out to a building, and back with it on the wall (laid out
 * by `Journey`). What's always on the screen is faint, so what's drawn in moss — what changes — is what's seen.
 * The building carries it through: the photo you took, then the tile it becomes, pushing the others down.
 */

/** A photo on the wall, and its name across its foot. */
type Tile = { x: number; y: number; h: number; name: number };

/** The wall, before: two columns of photos, each as tall as its shape, the last cut off by the foot. */
const WALL: Tile[] = [
  { x: 8, y: 38, h: 60, name: 22 },
  { x: 8, y: 102, h: 72, name: 30 },
  { x: 8, y: 178, h: 50, name: 18 },
  { x: 62, y: 38, h: 44, name: 26 },
  { x: 62, y: 86, h: 68, name: 20 },
  { x: 62, y: 158, h: 70, name: 28 },
];

/** After: the new photo at the top of the first column (drawn on its own), and that column's others below it. */
const WALL_AFTER: Tile[] = [
  { x: 8, y: 98, h: 60, name: 22 },
  { x: 8, y: 162, h: 66, name: 30 },
  ...WALL.slice(3),
];

const TileShape: React.FC<Tile> = ({ x, y, h, name }) => (
  <>
    <rect x={x} y={y} width={50} height={h} rx={4} />
    <path d={`M${x + 5} ${y + h - 6}h${name}`} />
  </>
);

/** The building, a temple front (40 × 29 at its own size): pediment, columns, steps. */
const Building: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="text-charcoal/60">
    <path d="M2 10L20 1l18 9z" />
    <path d="M3 13.5H37" />
    <path d="M8 14v11M16 14v11M24 14v11M32 14v11" />
    <path d="M3 25.5H37M1 29H39" />
  </g>
);

/** The + that opens the camera, at the foot on the right. */
const Plus: React.FC = () => (
  <>
    <circle cx={101} cy={242} r={7} />
    <path d="M101 238.5v7M97.5 242h7" />
  </>
);

/** Home: the wall, filter and more over it, and at the foot the two menus and the +. */
const Home: React.FC<{ tiles: Tile[]; children?: React.ReactNode }> = ({ tiles, children }) => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      {tiles.map((t) => (
        <TileShape key={`${t.x} ${t.y}`} {...t} />
      ))}
      <circle cx={92} cy={27} r={5} />
      <circle cx={105} cy={27} r={5} />
      <rect x={11} y={235} width={28} height={14} rx={7} />
      <circle cx={19.5} cy={242} r={1.6} fill="currentColor" />
      <circle cx={30.5} cy={242} r={1.6} fill="currentColor" />
      <Plus />
    </g>
    {children}
  </JourneyPhone>
);

/** Adding it: the photo up top with Cancel and Done over it, and the building in it, centred. */
const Adding: React.FC<{ photo: number; s: number; children: React.ReactNode }> = ({ photo, s, children }) => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      <rect x={8} y={22} width={104} height={photo} rx={5} />
      <rect x={13} y={27} width={18} height={7} rx={3.5} />
      <rect x={89} y={27} width={18} height={7} rx={3.5} />
      <path d="M48 251H72" />
    </g>
    <Building x={60 - 20 * s} y={25 + (photo - 29 * s) / 2} s={s} />
    {children}
  </JourneyPhone>
);

/** A tag, suggested; taken, it's filled in. */
type Chip = { x: number; y: number; w: number; on?: boolean };

const CHIPS: Chip[] = [
  // Style
  { x: 12, y: 136, w: 32, on: true },
  { x: 48, y: 136, w: 36 },
  { x: 12, y: 148, w: 34, on: true },
  { x: 50, y: 148, w: 38 },
  // Element
  { x: 12, y: 176, w: 18 },
  { x: 34, y: 176, w: 28, on: true },
  { x: 66, y: 176, w: 22 },
  // Vibe
  { x: 12, y: 204, w: 26, on: true },
];

const ChipShape: React.FC<Chip> = ({ x, y, w, on }) => (
  <rect x={x} y={y} width={w} height={8} rx={4} fill={on ? 'currentColor' : 'none'} fillOpacity={on ? 0.2 : undefined} />
);

const STEPS: JourneyStep[] = [
  {
    title: 'Spot a building',
    body: 'Tap + to open the camera.',
    drawing: (
      <Home tiles={WALL}>
        {/* A tap on the + */}
        <g className="text-moss">
          <Plus />
          <circle cx={101} cy={242} r={11.5} strokeDasharray="2 2.6" />
        </g>
      </Home>
    ),
  },
  {
    title: 'Say why',
    body: 'Name it, and write what caught your eye.',
    drawing: (
      <Adding photo={96} s={1.5}>
        {/* The name, and what caught your eye, and where they're written */}
        <g className="text-charcoal/35">
          <rect x={8} y={126} width={104} height={50} rx={5} />
          <path d="M14 142H106" />
          <path d="M12 190H28" />
        </g>
        <g className="text-moss">
          <path d="M14 135H52" strokeWidth={2} />
          <path d="M14 151H104M14 159H96M14 167H66" />
          <path d="M69.5 163.5v7" />
          {/* View suggestions, and how many are ready */}
          <rect x={12} y={196} width={60} height={12} rx={6} />
          <path d="M19 202H55" />
          <circle cx={64.5} cy={202} r={3} fill="currentColor" stroke="none" />
        </g>
      </Adding>
    ),
  },
  {
    title: 'Tag it',
    body: 'Keep what fits, add your own.',
    drawing: (
      <Adding photo={70} s={1.1}>
        {/* The sheet: Cancel, Suggested Tags, Next; then style, element and vibe */}
        <g className="text-charcoal/35">
          <rect x={4} y={98} width={112} height={157} rx={16} />
          <path d="M54 104H66" />
          <rect x={11} y={110} width={17} height={7} rx={3.5} />
          <path d="M46 113.5H74" strokeWidth={2} />
          <rect x={92} y={110} width={17} height={7} rx={3.5} />
          <path d="M12 130H28M12 170H32M12 198H24" />
          {CHIPS.filter((c) => !c.on).map((c) => (
            <ChipShape key={`${c.x} ${c.y}`} {...c} />
          ))}
        </g>
        <g className="text-moss">
          {CHIPS.filter((c) => c.on).map((c) => (
            <ChipShape key={`${c.x} ${c.y}`} {...c} />
          ))}
          {/* One of your own */}
          <rect x={42} y={204} width={28} height={8} rx={4} strokeDasharray="2 2" />
          <path d="M46.5 208h4M48.5 206v4" />
        </g>
      </Adding>
    ),
  },
  {
    title: 'On your wall',
    body: 'Another place you stood in front of.',
    drawing: (
      <Home tiles={WALL_AFTER}>
        {/* The new photo, first */}
        <Building x={17} y={48} s={0.8} />
        <g className="text-moss">
          <rect x={8} y={38} width={50} height={56} rx={4} />
          <path d="M13 88h24" />
        </g>
      </Home>
    ),
  },
];

const MOVES: JourneyMove[] = [
  { action: 'Take the photo', note: 'Or import from your camera roll' },
  { action: 'View suggestions', note: 'Found on-device while you wrote' },
  { action: 'Done' },
];

const JourneyDiagram: React.FC<{ className?: string }> = ({ className }) => (
  <Journey
    label="Adding a building to Placemarks, step by step"
    steps={STEPS}
    moves={MOVES}
    caption="The simplest path: a photo, a few words on why, and the tags that fit."
    className={className}
  />
);

export default JourneyDiagram;
