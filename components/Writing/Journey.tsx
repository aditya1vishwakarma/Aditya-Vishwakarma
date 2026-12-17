import React from 'react';

/**
 * A user journey, drawn in line: a few states of an app, each a bare wireframe of the phone, and between them
 * arrows saying what moves it on. Each piece draws its own phones, in a `JourneyPhone`; this lays them out.
 *
 * Across the figure where there's room for four phones and the arrows between (740px of it and up, with room
 * at its ends for the words under the first and last, which run a little wider than their phones); narrower, down
 * it, each phone beside its words. Laid out by its own width, so it reads the same in any column.
 *
 * It's a picture, not text to copy: nothing in it can be selected, and a long press on a phone calls nothing up.
 */

/** The phones' drawing, in its own units: a phone's proportions (393 × 852). */
const VIEW = { w: 120, h: 260 };
/** How wide a phone's drawn, across the figure; its arrows sit level with its middle, half its height down. */
const ACROSS = 112;
const MID = (ACROSS * VIEW.h) / VIEW.w / 2;

export type JourneyStep = { title: string; body: string; drawing: React.ReactNode };
export type JourneyMove = { action: string; note?: string };

/**
 * The phone: its edge and its island, and whatever's drawn on it. Its lines stay as fine however small it's
 * drawn. They're in charcoal at 80%; set a group's colour to fade what's always there, or moss for what changes.
 */
export const JourneyPhone: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg
    viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.25}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="block h-auto w-full overflow-visible text-charcoal/80 [&_*]:[vector-effect:non-scaling-stroke]"
  >
    <rect x={1} y={1} width={118} height={258} rx={20} />
    <rect x={48} y={9} width={24} height={7} rx={3.5} />
    {children}
  </svg>
);

/** Small capitals, as the site's labels are: strong enough to read on the glass. */
const LABEL = 'text-[11.5px] font-medium uppercase leading-[1.35] tracking-[0.16em] text-charcoal/75';

/** An arrow from one state to the next: down beside the phones, or across between them. */
const Arrow: React.FC<JourneyMove> = ({ action, note }) => (
  <li className="flex items-center gap-5 py-1 @min-[740px]:relative @min-[740px]:block @min-[740px]:min-w-[84px] @min-[740px]:max-w-[184px] @min-[740px]:flex-1 @min-[740px]:py-0">
    {/* The line and its head */}
    <span
      aria-hidden="true"
      className="flex w-[84px] shrink-0 flex-col items-center text-charcoal/55 @min-[740px]:absolute @min-[740px]:inset-x-3 @min-[740px]:top-[var(--mid)] @min-[740px]:w-auto @min-[740px]:-translate-y-1/2 @min-[740px]:flex-row"
    >
      <span className="h-10 w-px bg-current @min-[740px]:h-px @min-[740px]:w-auto @min-[740px]:flex-1" />
      <svg
        width="12"
        height="7"
        viewBox="0 0 12 7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="-mt-[6px] @min-[740px]:-ml-[6.5px] @min-[740px]:mt-0 @min-[740px]:-rotate-90"
      >
        <path d="M1 1l5 5 5-5" />
      </svg>
    </span>
    {/* What moves it on: above the line, across; beside it, down */}
    <span className="min-w-0 @min-[740px]:absolute @min-[740px]:inset-x-0 @min-[740px]:bottom-[calc(100%_-_var(--mid)_+_12px)] @min-[740px]:text-center">
      <span className={`block ${LABEL}`}>{action}</span>
      {note && (
        <span className="mt-1 block text-[13.5px] font-normal leading-snug text-charcoal/75 @min-[740px]:hidden">{note}</span>
      )}
    </span>
    {note && (
      <span className="hidden text-[13.5px] font-normal leading-snug text-charcoal/75 @min-[740px]:absolute @min-[740px]:inset-x-0 @min-[740px]:top-[calc(var(--mid)_+_12px)] @min-[740px]:block @min-[740px]:text-center">
        {note}
      </span>
    )}
  </li>
);

const State: React.FC<JourneyStep> = ({ title, body, drawing }) => (
  <li className="flex items-center gap-5 @min-[740px]:w-[var(--across)] @min-[740px]:shrink-0 @min-[740px]:flex-col @min-[740px]:items-stretch @min-[740px]:gap-0">
    <div className="w-[84px] shrink-0 @min-[740px]:w-full">{drawing}</div>
    <div className="min-w-0 @min-[740px]:-mx-4 @min-[740px]:mt-4 @min-[740px]:text-center">
      <p className="text-[16px] font-medium leading-tight tracking-[-0.01em] text-charcoal">{title}</p>
      <p className="mt-1 text-[14px] font-normal leading-snug text-charcoal/75">{body}</p>
    </div>
  </li>
);

type JourneyProps = {
  /** What a screen reader calls the list of steps. */
  label: string;
  steps: JourneyStep[];
  /** What moves each state on to the next: one fewer than the steps. */
  moves: JourneyMove[];
  caption: React.ReactNode;
  className?: string;
};

const Journey: React.FC<JourneyProps> = ({ label, steps, moves, caption, className = '' }) => (
  <figure
    style={{ '--across': `${ACROSS}px`, '--mid': `${MID}px` } as React.CSSProperties}
    className={`@container bleed-full my-10 select-none [-webkit-touch-callout:none] ${className}`}
  >
    <ol aria-label={label} className="flex flex-col gap-1 @min-[740px]:flex-row @min-[740px]:items-start @min-[740px]:justify-center @min-[740px]:px-4">
      {steps.map((step, i) => (
        <React.Fragment key={step.title}>
          {i > 0 && <Arrow {...moves[i - 1]} />}
          <State {...step} />
        </React.Fragment>
      ))}
    </ol>
    <figcaption className="mt-6 text-center text-xs italic text-charcoal/75 md:text-sm">{caption}</figcaption>
  </figure>
);

export default Journey;
