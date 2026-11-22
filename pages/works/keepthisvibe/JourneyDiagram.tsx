import React from 'react';
import Journey, { JourneyMove, JourneyPhone, JourneyStep } from '../../../components/Writing/Journey';

/**
 * Keep This Vibe's happy path: four states of the player, and between them what moves it on (laid out by
 * `Journey`). The player's the same faint drawing in each, so what's drawn in moss — what changes — is what's
 * seen. The covers carry the vibe: a sunset, varied a little song to song while it's locked, then something else
 * entirely once DJ's mixing again.
 */

/** The phone, and the player on it, faint: the same in every state. */
const Phone: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <JourneyPhone>
    <g className="text-charcoal/35">
      {/* Playing from DJ */}
      <path d="M50 27H70" />
      {/* The cover's frame, its title and artist, and how far through */}
      <rect x={12} y={46} width={96} height={96} />
      <path d="M12 156H62" strokeWidth={2} />
      <path d="M12 164H42" />
      <path d="M12 178H108" />
      <circle cx={40} cy={178} r={1.8} fill="currentColor" />
      {/* Back, pause, next */}
      <path d="M37 195v9M46 195l-6.5 4.5 6.5 4.5z" />
      <circle cx={60} cy={199.5} r={9} />
      <path d="M57.5 196v7M62.5 196v7" />
      <path d="M83 195v9M74 195l6.5 4.5-6.5 4.5z" />
      {/* Lossless, and the DJ button */}
      <path d="M12 228H28" />
      <circle cx={102} cy={228} r={7} />
      <path d="M48 251H72" />
    </g>
    {children}
  </JourneyPhone>
);

/** A sunset, set lower or higher: the locked vibe, varied a little song to song. */
const Sunset: React.FC<{ y: number; r: number; glints?: boolean }> = ({ y, r, glints = true }) => (
  <g className="text-charcoal/60">
    <path d={`M${60 - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0`} />
    <path d={`M12 ${y}H108`} />
    {glints && <path d={`M42 ${y + 10}H78M50 ${y + 18}H70`} />}
  </g>
);

/** The DJ button, drawn over the faint one. */
const Orb: React.FC = () => (
  <>
    <circle cx={102} cy={228} r={7} />
    <circle cx={102} cy={228} r={2} fill="currentColor" stroke="none" />
  </>
);

const STEPS: JourneyStep[] = [
  {
    title: 'In the groove',
    body: 'DJ X is playing exactly what you want.',
    drawing: (
      <Phone>
        <Sunset y={102} r={18} />
        {/* A thumb on DJ, swiping left */}
        <g className="text-moss">
          <Orb />
          <circle cx={102} cy={228} r={11.5} strokeDasharray="2 2.6" />
          <path d="M86 228H60M65.5 223l-5.5 5 5.5 5" />
        </g>
      </Phone>
    ),
  },
  {
    title: 'Vibe locked',
    body: 'Up next stays close to this vibe.',
    drawing: (
      <Phone>
        <Sunset y={106} r={14} />
        <g className="text-moss">
          {/* Vibe locked · 30m */}
          <rect x={38} y={32} width={44} height={9} rx={4.5} />
          <circle cx={45} cy={36.5} r={1.4} fill="currentColor" stroke="none" />
          <path d="M50 36.5H75" />
          {/* The lock's ring round DJ, full, and its badge */}
          <Orb />
          <circle cx={102} cy={228} r={11.5} />
          <circle cx={110.5} cy={219.5} r={3} fill="currentColor" stroke="none" />
        </g>
      </Phone>
    ),
  },
  {
    title: 'Easing out',
    body: 'The lock loosens. No hard cut.',
    drawing: (
      <Phone>
        <Sunset y={84} r={13} glints={false} />
        {/* DJ: "Your vibe lock is almost up", with Keep going */}
        <g>
          <rect x={18} y={104} width={84} height={32} rx={4} />
          <circle cx={27} cy={113} r={4} />
          <path d="M35 112H88M35 118H72" className="text-charcoal/60" />
        </g>
        <circle cx={102} cy={228} r={11.5} className="text-charcoal/20" />
        <g className="text-moss">
          <rect x={35} y={124} width={34} height={7} rx={3.5} />
          {/* The pill, running out; the ring, a fifth of it left */}
          <rect x={38} y={32} width={44} height={9} rx={4.5} strokeDasharray="2 2.4" />
          <Orb />
          <path d="M102 216.5A11.5 11.5 0 0 1 112.94 224.45" />
        </g>
      </Phone>
    ),
  },
  {
    title: "Back to DJ's mix",
    body: 'One tap locks the vibe again.',
    drawing: (
      <Phone>
        {/* Something else entirely */}
        <g className="text-charcoal/60">
          <path d="M12 134l26-36 16 19 22-31 32 48" />
          <circle cx={88} cy={66} r={6} />
        </g>
        <g className="text-charcoal/80">
          <Orb />
        </g>
      </Phone>
    ),
  },
];

const MOVES: JourneyMove[] = [
  { action: 'Swipe left on DJ', note: 'Tap for 30 min, or drag for up to 2 hr' },
  { action: 'Last 3 songs' },
  { action: 'Timer ends' },
];

const JourneyDiagram: React.FC<{ className?: string }> = ({ className }) => (
  <Journey
    label="Keep This Vibe, step by step"
    steps={STEPS}
    moves={MOVES}
    caption="The happy path: one swipe to keep the vibe, and no hard cut on the way out."
    className={className}
  />
);

export default JourneyDiagram;
