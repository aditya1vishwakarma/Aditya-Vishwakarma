import React from 'react';
import Journey, { JourneyMove, JourneyPhone, JourneyStep } from '../../../components/Writing/Journey';

/**
 * The Spatial Album Art demo, start to finish (laid out by `Journey`): pick a cover, pick where to see it, then tap
 * it to see it spatial. The screens are drawn from the demo's own: its home page (a row of covers, then the two
 * experiences), and the music player's sheet. What's always on the screen is faint, so what's drawn in moss (what
 * changes, or what to press) is what's seen. The first cover carries it through: someone, shoulders up, against a
 * low sun, flat until the last screen, where they lift off it.
 */

/** A cover, in a 96 × 96 square of its own: a low sun, the horizon, and someone in front of them. */
const Cover: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="text-charcoal/60">
      <circle cx={76} cy={26} r={7} />
      <path d="M0 74H19M77 74H96" />
    </g>
    <g className="text-charcoal/80">
      <circle cx={48} cy={32} r={15} />
      <path d="M16 96c0-24 14-41 32-41s32 17 32 41" />
    </g>
  </g>
);

/** A tap: the fingertip, and a dashed ring round it. */
const Tap: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => (
  <>
    <circle cx={cx} cy={cy} r={2} fill="currentColor" stroke="none" />
    <circle cx={cx} cy={cy} r={8.5} strokeDasharray="2 2.6" />
  </>
);

/** The row of covers on the home page, 40 square: the first is the one picked, the third runs off the screen. */
const FIRST = { x: 8, y: 68, width: 40, height: 40, rx: 4 };
const SECOND = { x: 54, y: 68, width: 40, height: 40, rx: 4 };

/** An experience to choose, a row the screen's width: its icon on a tile, its name, and a chevron. */
const Experience: React.FC<{ y: number; name: number; children: React.ReactNode }> = ({ y, name, children }) => (
  <>
    <rect x={8} y={y} width={104} height={24} rx={10} />
    <rect x={12} y={y + 4} width={16} height={16} rx={4} />
    <g transform={`translate(0 ${y})`}>{children}</g>
    <path d={`M33 ${y + 12}H${33 + name}`} />
    <path d={`M103 ${y + 9.5}l2.5 2.5-2.5 2.5`} />
  </>
);
const LOCK_Y = 150;
const PLAYER_Y = 179;

/** The two icons, each drawn on its tile, in its row's own units. */
const LockIcon: React.FC = () => (
  <>
    <rect x={17} y={11} width={6} height={5} rx={1} />
    <path d="M18.2 11v-1.8a1.8 1.8 0 0 1 3.6 0V11" />
  </>
);

const NoteIcon: React.FC = () => (
  <>
    <path d="M21.5 7.5v7" />
    <circle cx={19.6} cy={14.5} r={1.9} />
    <path d="M21.5 7.5q2.5 0.5 3.5 2.5" />
  </>
);

/**
 * The demo's home page: its title; Album Art, and the row of covers; the picked one's title and artist; and
 * Experience, with Lock Screen and Music Player.
 */
const Home: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      <path d="M8 41H80" strokeWidth={3} />
      <path d="M8 57H33" strokeWidth={2} />
      <rect {...FIRST} />
      <rect {...SECOND} />
      <path d="M118 68H104a4 4 0 0 0-4 4v32a4 4 0 0 0 4 4H118" />
      <path d="M8 120H40" strokeWidth={2} />
      <path d="M8 127H32" />
      <path d="M8 142H38" strokeWidth={2} />
      <Experience y={LOCK_Y} name={25}>
        <LockIcon />
      </Experience>
      <Experience y={PLAYER_Y} name={27}>
        <NoteIcon />
      </Experience>
    </g>
    {/* The covers: ours, then a rainbow, then a scribble running off the edge */}
    <Cover x={FIRST.x} y={FIRST.y} s={FIRST.width / 96} />
    <g className="text-charcoal/60">
      <path d="M62 100a12 12 0 0 1 24 0M67 100a7 7 0 0 1 14 0M54 100H94" />
      <path d="M105 101c3-12 7-20 13-22M104 86c4-3 9-3 14 0" />
    </g>
    {children}
  </JourneyPhone>
);

/**
 * The music player, a sheet over the screen: its grabber, the cover's frame (drawn by each screen, since the last one
 * breaks it), the title and where it's from, how far through, and back, play and forward.
 */
const Player: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      <rect x={4} y={20} width={112} height={235} rx={16} />
      <path d="M54 25H66" />
      <path d="M12 160H58" strokeWidth={2} />
      <path d="M12 168H38" />
      <circle cx={91} cy={164} r={4.5} />
      <circle cx={103} cy={164} r={4.5} />
      <path d="M12 184H108" />
      <circle cx={34} cy={184} r={1.8} fill="currentColor" />
      <path d="M44 201.5l-7 4.5 7 4.5zM36 201.5l-7 4.5 7 4.5z" />
      <path d="M57 200.5v11l9.5-5.5z" />
      <path d="M76 201.5l7 4.5-7 4.5zM84 201.5l7 4.5-7 4.5z" />
      <path d="M48 251H72" />
    </g>
    {children}
  </JourneyPhone>
);

const STEPS: JourneyStep[] = [
  {
    title: 'Demo home',
    body: 'Select album art',
    drawing: (
      <Home>
        {/* A tap on the first cover */}
        <g className="text-moss">
          <rect x={FIRST.x - 3} y={FIRST.y - 3} width={FIRST.width + 6} height={FIRST.height + 6} rx={7} strokeDasharray="2 2.6" />
        </g>
      </Home>
    ),
  },
  {
    title: 'Choose a setting',
    body: 'The lock screen or the music player.',
    drawing: (
      <Home>
        <g className="text-moss">
          {/* The cover picked, and its check */}
          <rect {...FIRST} strokeWidth={2} />
          <circle cx={44} cy={72} r={2.75} fill="currentColor" stroke="none" />
          {/* A tap on Music Player */}
          <rect x={8} y={PLAYER_Y} width={104} height={24} rx={10} />
          <Tap cx={80} cy={PLAYER_Y + 12} />
        </g>
      </Home>
    ),
  },
  {
    title: 'The normal cover',
    body: 'Just as it shows today.',
    drawing: (
      <Player>
        <rect x={12} y={42} width={96} height={96} className="text-charcoal/35" />
        <Cover x={12} y={42} />
        <g className="text-moss">
          <Tap cx={95} cy={95} />
        </g>
      </Player>
    ),
  },
  {
    title: 'Spatial Album Art',
    body: 'The subject is separated from its background, and moves by tilting.',
    drawing: (
      <Player>
        {/* The frame, broken where the subject comes out over it */}
        <path d="M43 42H12V138H108V42H77" className="text-charcoal/35" />
        {/* What's behind, set back */}
        <g className="text-charcoal/35">
          <circle cx={94} cy={58} r={6} />
          <path d="M12 116H19M101 116H108" />
        </g>
        <g className="text-moss">
          {/* The subject, 1.3× from the cover's foot, and out of the frame */}
          <circle cx={60} cy={54.8} r={19.5} />
          <path d="M18.4 138c0-31.2 18.2-53.3 41.6-53.3s41.6 22.1 41.6 53.3" />
          {/* Tilt */}
          <path d="M46 146Q60 151 74 146" />
          <path d="M48.3 149.3L46 146l3.9-1.1M71.7 149.3L74 146l-3.9-1.1" />
          {/* The grabber, and down */}
          <path d="M54 25H66" strokeWidth={2} />
          <path d="M56.5 29l3.5 2.8 3.5-2.8" />
        </g>
      </Player>
    ),
  },
];

const MOVES: JourneyMove[] = [
  { action: '' },
  { action: '' },
  { action: '' },
];

const JourneyDiagram: React.FC<{ className?: string }> = ({ className }) => (
  <Journey
    label="Demo Workflow"
    steps={STEPS}
    moves={MOVES}
    caption="Swipe down from each view to go back to demo home page."
    className={className}
  />
);

export default JourneyDiagram;
