import React, { useEffect, useRef, useState } from 'react';
import { motion as motionComponent, useReducedMotion } from 'framer-motion';

const motion = motionComponent as any;

interface Props {
  /** What's being read scrolls in this: the pane's scroll. */
  scroller: React.RefObject<HTMLElement | null>;
  /** Where it stands on the glass: the pane places it, where a list's rail stands. */
  style?: React.CSSProperties;
}

/** The plan's width, its doorways' (and so its doors'), and where each doorway's hinge is, px: on a half pixel, so its jambs are crisp. */
const WIDE = 18;
const DOOR = 8;
const HINGE = 5.5;
/** Beside the plan, the name of the room the reader's in, set along it: its line, and its gap to the plan. */
const NAME = 12;
const NAME_GAP = 5;

/**
 * The room a piece keeps clear for it at the glass's right, on a desktop or a tablet (`--plan-room`, index.css): the
 * most the pane sets it in from the edge (11px, as a list's rail), the plan, the name beside it, and 24px to the words.
 */
export const PLAN_ROOM = 11 + WIDE + NAME_GAP + NAME + 24;

/**
 * Midway through a piece, a heading's passed as it goes up past 40% of the way down the glass. Over the first screen
 * that line comes down from the top, and over the last it goes on to the foot, so the walk starts at the way in and
 * ends at the table.
 */
const LINE = 0.4;
/** How quickly the reader's figure catches up with the scroll, in seconds: a little behind, so it glides there. */
const CATCH_UP = 0.16;
/** A step, each this many pixels walked down the plan; but never more than this many a second, a stroll however fast the scroll. */
const STRIDE = 3.5;
const CADENCE = 1.6;
const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';

/**
 * The reader, as the slim figure an architect draws in for scale, front on: a small head, a shirt in the site's moss
 * (so it turns over with the look) with its sleeves to the wrist, trousers tapering to the feet; head to foot 16px.
 */
const FIGURE = { w: 9, h: 16 };
const SHIRT = 'M3.05 4.05C3.9 3.7 5.1 3.7 5.95 4.05C6.35 4.2 6.5 4.6 6.45 5.1L5.95 9.45H3.05L2.55 5.1C2.5 4.6 2.65 4.2 3.05 4.05Z';
const MOSS = { fill: 'var(--color-moss)' };
const MOSS_LINE = { stroke: 'var(--color-moss)' };
/**
 * Its walk, at a point in it: each step a half-turn of `phase`, one foot lifted and drawn in through it, then the
 * other, the arm against it swinging forward. Stood, at a whole number of half-turns, both feet down.
 */
const lifts = (phase: number) => {
  const s = Math.sin(phase);
  return { left: Math.max(0, s), right: Math.max(0, -s) };
};
const legsAt = (phase: number) => {
  const { left, right } = lifts(phase);
  return `M3.75 10.1L${3.5 + 0.3 * left} ${15.2 - 1.3 * left}M5.25 10.1L${5.5 - 0.3 * right} ${15.2 - 1.3 * right}`;
};
const armsAt = (phase: number) => {
  const { left, right } = lifts(phase);
  return `M2.6 4.75L${2.25 + 0.15 * right} ${8.95 - 0.6 * right}M6.4 4.75L${6.75 - 0.15 * left} ${8.95 - 0.6 * left}`;
};

/** Where the plane through the page is, the reader's place in it, for a scroll of `s`. */
const placeAt = (s: number, sh: number, ch: number) => {
  const most = sh - ch;
  if (most <= 0) return sh;
  // Less than a screen to scroll: the line simply runs from the top to the foot.
  if (most < ch) return s + (s / most) * ch;
  const line = LINE * Math.min(1, s / ch) + (1 - LINE) * (1 - Math.min(1, (most - s) / ch));
  return s + line * ch;
};

/** Where `el` starts down its scroll's content, by layout (so a card's slide doesn't move it). */
const offsetIn = (el: HTMLElement, scroller: HTMLElement) => {
  let top = 0;
  for (let at: HTMLElement | null = el; at && at !== scroller; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
  return top;
};

interface Shape {
  /** The page's height, and how tall the plan is drawn. */
  sh: number;
  tall: number;
  /** Where each heading starts down the page, and its name. */
  heads: number[];
  names: string[];
  /** Where what's read ends: past it, the reader's done. */
  end: number;
}

const sameShape = (a: Shape, b: Shape) =>
  a.tall === b.tall &&
  Math.abs(a.sh - b.sh) < 1 &&
  Math.abs(a.end - b.end) < 1 &&
  a.heads.length === b.heads.length &&
  a.heads.every((h, i) => Math.abs(h - b.heads[i]) < 1 && a.names[i] === b.names[i]);

/** The plan's foot: its bottom wall, on a half pixel, and the floor just inside it, where the table stands. */
const footOf = (tall: number) => Math.floor(tall) - 0.5;
const floorOf = (tall: number) => footOf(tall) - 0.5;

/** A doorway's door: shut, it lies across the doorway; open, it's swung 90° into the room ahead, its swing drawn behind it. */
const Door: React.FC<{ y: number; open: boolean; still: boolean | null }> = ({ y, open, still }) => (
  <g style={{ transform: `translate(${HINGE}px, ${y}px)` }}>
    <path
      d={`M${DOOR} 0A${DOOR} ${DOOR} 0 0 1 0 ${DOOR}`}
      pathLength={1}
      fill="none"
      stroke="currentColor"
      strokeOpacity={0.3}
      style={{ strokeDasharray: 1, strokeDashoffset: open ? 0 : 1, transition: still ? undefined : `stroke-dashoffset 450ms ${EASE}` }}
    />
    <line
      x1={0}
      y1={0}
      x2={DOOR}
      y2={0}
      stroke="currentColor"
      strokeOpacity={0.8}
      style={{ transform: `rotate(${open ? 90 : 0}deg)`, transition: still ? undefined : `transform 450ms ${EASE}` }}
    />
  </g>
);

/**
 * At the foot of the last room, a table, front on as the reader is; and, once they're done, the reader sat at it,
 * their arms on it. `F` is the floor.
 */
const Table: React.FC<{ F: number; seated: boolean; fade?: string }> = ({ F, seated, fade }) => (
  <>
    <g style={{ opacity: seated ? 1 : 0, transition: fade }}>
      <path d={`M8.25 ${F - 4.15}V${F - 0.45}M9.75 ${F - 4.15}V${F - 0.45}`} stroke="currentColor" strokeWidth={0.95} strokeLinecap="round" />
      <circle cx={9} cy={F - 12.3} r={1.45} fill="currentColor" />
      <path
        d={`M7.55 ${F - 10}C8.4 ${F - 10.35} 9.6 ${F - 10.35} 10.45 ${F - 10}C10.85 ${F - 9.85} 11 ${F - 9.45} 10.95 ${F - 8.95}L10.6 ${F - 5.75}H7.4L7.05 ${F - 8.95}C7 ${F - 9.45} 7.15 ${F - 9.85} 7.55 ${F - 10}Z`}
        style={MOSS}
      />
      <path
        d={`M7.1 ${F - 9.3}L6.7 ${F - 6.5}L8.15 ${F - 6.2}M10.9 ${F - 9.3}L11.3 ${F - 6.5}L9.85 ${F - 6.2}`}
        fill="none"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={MOSS_LINE}
      />
    </g>
    <path d={`M2.5 ${F - 5.5}H15.5`} stroke="currentColor" />
    <path d={`M3.5 ${F - 5}V${F}M14.5 ${F - 5}V${F}`} stroke="currentColor" strokeWidth={0.9} strokeOpacity={0.8} />
  </>
);

/**
 * How far through a piece the reader is, on a desktop or a tablet: the piece as a floor plan, walked through. Each
 * subheading starts a room, as tall as its part of the piece; what comes before the first is the way in. Doors ahead
 * are shut, and swing open as the reader passes them (and shut again if they go back); the lights are on in the rooms
 * they've walked through. The reader is the little figure walking down it, and beside it is the name of the room
 * they're in. At the foot of the last room there's a table: they walk up to it, and once they've read to the end, they
 * sit down at it. Hairlines in the look's charcoal, the lights warm (`--plan-light`) and the reader's shirt the site's
 * moss, so it's the same by day and by night. The figure's drawn each frame by transform alone; React only hears when a
 * door's passed. A phone keeps the ring (CircularScrollIndicator).
 */
const FloorPlan: React.FC<Props> = ({ scroller, style }) => {
  const still = useReducedMotion();
  const [shape, setShape] = useState<Shape>({ sh: 1, tall: 0, heads: [], names: [], end: 1 });
  // How many doors the reader's through: the room they're in. And whether they've sat down at the table.
  const [passed, setPassed] = useState({ room: 0, seated: false });
  const [scrolls, setScrolls] = useState(false);
  const plan = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const legs = useRef<SVGPathElement>(null);
  const arms = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let now: Shape = { sh: 1, tall: 0, heads: [], names: [], end: 1 };
    let ch = 1;
    let place = -1;
    let frame = 0;
    let last = 0;
    let phase = 0;
    let drawnAt = -1;
    let shown = { room: -1, seated: false };
    const snap = (v: number) => {
      const dpr = window.devicePixelRatio || 1;
      return Math.round(v * dpr) / dpr;
    };

    const draw = (time: number) => {
      frame = 0;
      const { sh, tall, heads, end } = now;
      const want = placeAt(el.scrollTop, sh, ch);
      const dt = last ? Math.min(time - last, 64) : 16;
      if (place < 0 || still) place = want;
      else place += (want - place) * (1 - Math.exp(-dt / 1000 / CATCH_UP));
      if (Math.abs(want - place) < 0.5) place = want;

      // The figure, its middle at the reader's place on the plan; but it walks no further than up to the table, where
      // it stands on the floor behind it.
      const along = (place / sh) * tall;
      const atTable = floorOf(tall) - FIGURE.h / 2;
      const y = Math.min(along, atTable);
      if (figure.current) figure.current.style.transform = `translate3d(${(WIDE - FIGURE.w) / 2}px, ${snap(y - FIGURE.h / 2)}px, 0)`;
      // Its walk: a step for each stride it goes, at a stroll at most; come to a stop, it finishes the step it's on.
      const moved = drawnAt >= 0 ? Math.abs(y - drawnAt) : 0;
      drawnAt = y;
      let resting = true;
      if (!still) {
        const most = CADENCE * Math.PI * (dt / 1000);
        const before = phase;
        if (moved > 0.01) phase += Math.min((moved / STRIDE) * Math.PI, most);
        else phase = Math.min(Math.ceil(phase / Math.PI - 1e-6) * Math.PI, phase + most);
        if (phase !== before) {
          legs.current?.setAttribute('d', legsAt(phase));
          arms.current?.setAttribute('d', armsAt(phase));
        }
        resting = moved <= 0.01 && Math.abs(phase - Math.round(phase / Math.PI) * Math.PI) < 1e-6;
      }

      let room = 0;
      heads.forEach((h, i) => place >= h && (room = i + 1));
      // Sat down once they've read to the end and come up to the table.
      const seated = place >= end && along >= atTable - 0.5;
      if (room !== shown.room || seated !== shown.seated) setPassed((shown = { room, seated }));

      // On until it's arrived, and stood still.
      if (place !== want || !resting) {
        last = time;
        frame = requestAnimationFrame(draw);
      } else last = 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const measure = () => {
      // The piece on show, not one on its way out beside it. Its rooms start at its subheadings — those there to read:
      // not those in a part that's closed.
      const flow = el.querySelector<HTMLElement>('.writing-piece:not([data-going]) .writing-flow');
      const found = flow ? Array.from(flow.querySelectorAll<HTMLElement>('h2')).filter((h) => h.offsetParent) : [];
      const sh = el.scrollHeight;
      ch = el.clientHeight;
      const next: Shape = {
        sh,
        tall: plan.current?.clientHeight ?? 0,
        heads: found.map((h) => offsetIn(h, el)),
        names: found.map((h) => h.textContent?.trim() ?? ''),
        end: flow ? offsetIn(flow, el) + flow.offsetHeight : sh,
      };
      now = next;
      setShape((s) => (sameShape(s, next) ? s : next));
      // Only for a piece long enough to scroll: 50px at least.
      setScrolls(sh - ch > 50);
      drawnAt = -1;
      kick();
    };

    measure();
    el.addEventListener('scroll', kick, { passive: true });
    // The piece grows as it arrives and its pictures do; the glass and the plan change with the window.
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    if (plan.current) ro.observe(plan.current);
    return () => {
      el.removeEventListener('scroll', kick);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [scroller, still]);

  const { sh, tall, heads, names } = shape;
  // Down the plan, on whole pixels plus a half, so the hairlines are crisp.
  const at = (y: number) => Math.round((y / sh) * tall) + 0.5;
  // The top wall, with the way in; then a wall at each heading. The foot is shut: the last room has the table.
  const walls = [0.5, ...heads.map(at)];
  const foot = footOf(tall);
  const R = WIDE - 0.5;
  // The outer walls and the foot; then each cross wall, its doorway left open in the middle for its door (the way in
  // has none), a jamb either side, so a shut door still reads as a door.
  const wallPath = [
    `M0.5 0.5V${foot}H${R}V0.5`,
    ...walls.map((y) => `M0.5 ${y}H${HINGE}M${HINGE + DOOR} ${y}H${R}M${HINGE} ${y - 1.5}V${y + 1.5}M${HINGE + DOOR} ${y - 1.5}V${y + 1.5}`),
  ].join('');
  const fade = still ? undefined : `opacity 500ms ${EASE}`;
  const sitFade = still ? undefined : `opacity 350ms ${EASE}`;
  const name = passed.room > 0 ? names[passed.room - 1] : '';
  const nameTop = passed.room > 0 ? walls[passed.room] : 0;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: scrolls ? 1 : 0, transition: { duration: still ? 0 : 0.4, delay: scrolls && !still ? 0.2 : 0 } }}
      className="pointer-events-none absolute z-10"
      style={{ width: WIDE + NAME_GAP + NAME, ...style }}
    >
      <div ref={plan} className="absolute inset-y-0 right-0 text-charcoal" style={{ width: WIDE }}>
        {tall > 0 && (
          <svg width={WIDE} height={tall} className="absolute left-0 top-0 overflow-visible">
            {/* The lights, on in each room walked into. */}
            {walls.map((y, i) => (
              <rect
                key={i}
                x={1}
                y={y}
                width={WIDE - 2}
                height={Math.max(0, (walls[i + 1] ?? foot) - y)}
                style={{ fill: 'var(--plan-light)', opacity: i <= passed.room ? 1 : 0, transition: fade }}
              />
            ))}
            <path d={wallPath} fill="none" stroke="currentColor" strokeOpacity={0.5} shapeRendering="crispEdges" />
            {walls.slice(1).map((y, i) => (
              <Door key={i} y={y} open={i < passed.room} still={still} />
            ))}
          </svg>
        )}
        {/* The reader, walking; gone into their seat once they're sat. */}
        <div ref={figure} className="absolute left-0 top-0 will-change-transform" style={{ opacity: passed.seated ? 0 : 1, transition: sitFade }}>
          <svg width={FIGURE.w} height={FIGURE.h} viewBox={`0 0 ${FIGURE.w} ${FIGURE.h}`} className="overflow-visible" fill="none" strokeLinecap="round">
            <circle cx={4.5} cy={1.75} r={1.45} fill="currentColor" />
            <path d="M3.15 9.3H5.85L5.8 10.5H3.2Z" fill="currentColor" />
            <path ref={legs} d={legsAt(0)} stroke="currentColor" strokeWidth={1.15} />
            <path ref={arms} d={armsAt(0)} strokeWidth={1} style={MOSS_LINE} />
            <path d={SHIRT} style={MOSS} />
          </svg>
        </div>
        {/* The table, in front of whoever's at it. */}
        {tall > 0 && (
          <svg width={WIDE} height={tall} className="absolute left-0 top-0 overflow-visible">
            <Table F={floorOf(tall)} seated={passed.seated} fade={sitFade} />
          </svg>
        )}
      </div>

      {/* The room's name, set along the plan from the room's top, as a list's rail names its parts. */}
      {name && (
        <motion.span
          key={passed.room}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: still ? 0 : 0.35 } }}
          className="absolute overflow-hidden text-ellipsis whitespace-nowrap font-sans text-[9.5px] font-medium uppercase leading-[12px] tracking-[0.18em] text-charcoal/75 [writing-mode:vertical-rl]"
          style={{ right: WIDE + NAME_GAP, top: nameTop + 2, maxHeight: Math.max(0, foot - nameTop - 2) }}
        >
          {name}
        </motion.span>
      )}
    </motion.div>
  );
};

export default FloorPlan;
