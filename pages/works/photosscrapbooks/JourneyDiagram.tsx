import React from 'react';
import Journey, { JourneyMove, JourneyPhone, JourneyStep } from '../../../components/Writing/Journey';

/**
 * The Shared Album Scrapbook, start to finish (laid out by `Journey`): the album, its Scrapbook, a caption written on
 * a photo, and Play. The screens are drawn from the demo's own. What's always on a screen is faint, so what's drawn in
 * moss (what changes, or what to press) is what's seen. One photo carries it through: a ridge and a low sun, in the
 * grid, on its page, written on, and played.
 */

/** Rounded to a tenth, so the drawing's numbers stay short. */
const r = (v: number) => Math.round(v * 10) / 10;

/** A photo in a box: a ridge across it, and a low sun. */
const Photo: React.FC<{ x: number; y: number; w: number; h: number; sun?: boolean }> = ({ x, y, w, h, sun = true }) => (
  <g className="text-charcoal/60">
    <path
      d={`M${r(x)} ${r(y + 0.82 * h)}L${r(x + 0.24 * w)} ${r(y + 0.5 * h)}L${r(x + 0.38 * w)} ${r(y + 0.66 * h)}L${r(x + 0.62 * w)} ${r(y + 0.24 * h)}L${r(x + w)} ${r(y + 0.86 * h)}`}
    />
    {sun && <circle cx={r(x + 0.82 * w)} cy={r(y + 0.22 * h)} r={r(0.075 * w)} />}
  </g>
);

/** Back, at the top left. */
const Back: React.FC = () => (
  <>
    <circle cx={15} cy={27} r={7} />
    <path d="M16.5 23.5L13 27l3.5 3.5" />
  </>
);

/** The ≡ glyph in the album's pill, on its own so a step can draw it again in moss. */
const FILTER = 'M59 25H67M59 27.5H67M59 30H67';

/** The album's top, in the grid and in the Scrapbook: back, a pill of people, view and more, and Select. */
const AlbumTop: React.FC = () => (
  <g className="text-charcoal/35">
    <Back />
    <rect x={40} y={20} width={46} height={14} rx={7} />
    <circle cx={47.5} cy={27} r={1.5} fill="currentColor" stroke="none" />
    <circle cx={51.5} cy={27} r={1.5} fill="currentColor" stroke="none" />
    <path d={FILTER} />
    <circle cx={73.6} cy={27} r={1.1} fill="currentColor" stroke="none" />
    <circle cx={77} cy={27} r={1.1} fill="currentColor" stroke="none" />
    <circle cx={80.4} cy={27} r={1.1} fill="currentColor" stroke="none" />
    <rect x={91} y={20} width={20} height={14} rx={7} />
    <path d="M95 27H107" />
  </g>
);

/** A caption or a comment: who wrote it at the left, their words beside, every line starting at the same edge. */
const Note: React.FC<{ y: number; lines: number[]; big?: boolean; x?: number }> = ({ y, lines, big = false, x = 17 }) => (
  <>
    <circle cx={x} cy={y} r={big ? 5 : 3.6} />
    {lines.map((end, i) => (
      <path key={i} d={`M${x + 11} ${y - (big ? 2 : 0) + i * 8}H${end}`} strokeWidth={big ? 2 : 1.2} />
    ))}
  </>
);

/** The album's screen: its cover, playing through the photos, the title, Activity and Play, and the grid. */
const GRID = [8, 44, 80].flatMap((x) => [126, 160, 194].map((y) => ({ x, y })));
const Album: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      <path d="M1 118H119" />
      <path d="M10 96H50" strokeWidth={3} />
      <path d="M10 106H34" />
      <circle cx={93} cy={100} r={6} />
      <circle cx={107} cy={100} r={6} />
      <path d="M105.5 97.5v5l4-2.5z" />
      {GRID.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={32} height={30} rx={3} />
      ))}
      <path d="M48 251H72" />
    </g>
    <Photo x={1} y={36} w={118} h={62} />
    <Photo x={44} y={126} w={32} h={30} sun={false} />
    <AlbumTop />
    {children}
  </JourneyPhone>
);

/** A Scrapbook page: its place and time of day, prints lying over each other, and what's written on them. */
const Page: React.FC = () => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      <path d="M48 251H72" />
      {/* Add, to open every photo in the album */}
      <rect x={90} y={46} width={22} height={12} rx={6} />
      <path d="M97 52H105M101 48V56" />
      {/* Which page: the cover, then a dot a page, a little apart where a new day starts */}
      <circle cx={38} cy={236} r={1.4} />
      <circle cx={54} cy={236} r={1.4} />
      <circle cx={66} cy={236} r={1.4} />
      <circle cx={74} cy={236} r={1.4} />
      <circle cx={82} cy={236} r={1.4} />
    </g>
    <circle cx={46} cy={236} r={1.8} fill="currentColor" className="text-charcoal/75" />
    <AlbumTop />
    {/* The prints, back to front, each drawn only where the one in front of it leaves it showing */}
    <g className="text-charcoal/60">
      <path d="M34 108H12V68H68V72" />
      <path d="M60 92V72H110V108H104" />
    </g>
    <rect x={34} y={92} width={70} height={48} className="text-charcoal/80" />
    <Photo x={34} y={92} w={70} h={48} />
    {/* The caption, and its two newest comments */}
    <g className="text-charcoal/80">
      <Note y={157} lines={[108, 86]} big />
      <Note y={179} lines={[100]} />
      <Note y={193} lines={[90]} />
    </g>
    <g className="text-moss">
      {/* Its place, and when */}
      <path d="M12 50H58" strokeWidth={2.5} />
      <path d="M12 59H82" />
      {/* On to the next page */}
      <circle cx={100} cy={214} r={2} fill="currentColor" stroke="none" />
      <path d="M92 214H62M68 209l-6 5 6 5" />
    </g>
  </JourneyPhone>
);

/** A photo opened, with what's written on it on a sheet of glass at its foot. */
const Written: React.FC = () => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      {/* Back, the photo's name, and more */}
      <Back />
      <rect x={36} y={20} width={48} height={14} rx={7} />
      <path d="M50 27H70" />
      <circle cx={105} cy={27} r={7} />
      <circle cx={101.5} cy={27} r={1} fill="currentColor" stroke="none" />
      <circle cx={105} cy={27} r={1} fill="currentColor" stroke="none" />
      <circle cx={108.5} cy={27} r={1} fill="currentColor" stroke="none" />
      {/* The photo, whole, above the sheet */}
      <path d="M1 62H119M1 141H119" />
      {/* The sheet, and its field */}
      <rect x={4} y={158} width={112} height={74} rx={10} />
      <rect x={10} y={208} width={100} height={16} rx={8} />
      <circle cx={18} cy={216} r={3.6} />
      <path d="M28 216H62" />
      <path d="M48 251H72" />
    </g>
    <Photo x={1} y={62} w={118} h={79} />
    <g className="text-charcoal/80">
      <Note y={194} lines={[96]} x={16} />
    </g>
    <g className="text-moss">
      <Note y={172} lines={[106, 80]} big x={16} />
    </g>
  </JourneyPhone>
);

/** The album, playing: the photo whole, its caption under it like a subtitle, and the strip of what's to come. */
const Play: React.FC = () => (
  <JourneyPhone>
    <Photo x={1} y={44} w={118} h={120} />
    <g className="text-charcoal/35">
      {/* Close, and share and more */}
      <circle cx={15} cy={27} r={7} />
      <path d="M12.5 24.5l5 5M17.5 24.5l-5 5" />
      <rect x={76} y={20} width={35} height={14} rx={7} />
      <circle cx={88} cy={27} r={1.3} fill="currentColor" stroke="none" />
      <circle cx={99} cy={27} r={1.3} fill="currentColor" stroke="none" />
      {/* The strip, where it's got to, and play */}
      {[0, 1, 2, 4, 5, 6].map((i) => (
        <rect key={i} x={9 + 15 * i} y={206} width={12} height={14} rx={2} />
      ))}
      <rect x={54} y={203} width={12} height={20} rx={2} className="text-charcoal/80" />
      <circle cx={60} cy={238} r={8} />
      <path d="M57.7 235v6M62.3 235v6" />
      <path d="M48 251H72" />
    </g>
    {/* The caption, as a subtitle: no avatar, only its words */}
    <g className="text-moss">
      <path d="M12 188H104" strokeWidth={2} />
      <path d="M12 196H78" strokeWidth={2} />
    </g>
  </JourneyPhone>
);

const STEPS: JourneyStep[] = [
  {
    title: 'Shared Album in Photos',
    body: '',
    drawing: (
      <Album>
        {/* A tap on ≡ */}
        <g className="text-moss">
          <path d={FILTER} />
          <circle cx={63} cy={27} r={9} strokeDasharray="2 2.6" />
        </g>
      </Album>
    ),
  },
  {
    title: 'Scrapbook',
    body: 'Highlights from the album grouped into pages.',
    drawing: <Page />,
  },
  {
    title: 'Caption photos',
    body: 'Caption individual photos',
    drawing: <Written />,
  },
  {
    title: 'Play',
    body: 'The scrapbook plays as a slideshow.',
    drawing: <Play />,
  },
];

const MOVES: JourneyMove[] = [
  { action: 'Choose Scrapbook' },
  { action: 'View a photo' },
  { action: 'Play', note: '' },
];

const JourneyDiagram: React.FC<{ className?: string }> = ({ className }) => (
  <Journey
    label="The Shared Album Scrapbook, step by step"
    steps={STEPS}
    moves={MOVES}
    caption=""
    className={className}
  />
);

export default JourneyDiagram;
