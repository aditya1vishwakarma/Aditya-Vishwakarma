import React from 'react';
// Music is off for now, its switch with it: it would be a row of its own below the look, `aria-pressed`.
// import { Volume2, VolumeX } from 'lucide-react';
// import { toggleMuted, useMuted } from './music';
import { navHeight, navMenuWidth, navPlace } from '../Layout/Navbar';
import type { Season } from '../Maple/mapleConfig';
import { COG_PAD, COG_ROW, CogPanel, SceneChoices } from './CogPanel';
import { useSafeArea } from './safeArea';
import { useTouch } from './touch';

/** Open, as wide as a room's (`RoomControls`); on a touch screen, no wider than the room left beside the stack. */
const WIDTH = 224;
/**
 * A touch screen's rows: 44px, the least a finger wants, and their words a little larger. Its gust is a line to read
 * rather than a row, and only as tall as it needs.
 */
const TOUCH = { row: 44, text: 14, line: 30 };

const Key: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[8px] border border-charcoal/15 bg-wash/45 text-[11px] font-medium text-charcoal/70 dark:text-paper">
    {children}
  </span>
);

/**
 * The page's controls at home: the cog a room has at its column's foot (`CogPanel`), here on the nav's glass in the one
 * corner the page leaves clear — level with the nav, on the same margins, as tall. Pressed, it grows down and out from
 * the top left to the season and the look, each a choice of two that shows where things stand, and under them the
 * gust: with a keyboard, a button with its key, G; on a touch screen, a line to read, since there the gust is the
 * tree's, a tap on it. The cog's own row is bare beside it, as a room's is.
 */
const Controls: React.FC<{
  margin: number;
  compact: boolean;
  stackWidth: number;
  /** The screen's width, for a touch screen's panel to stop short of the stack. */
  viewport: number;
  season: Season;
  onSeason: (season: Season) => void;
  onGust: () => void;
  className?: string;
}> = ({ margin, compact, stackWidth, viewport, season, onSeason, onGust, className = '' }) => {
  // const muted = useMuted();
  const touch = useTouch();
  const safe = useSafeArea();
  // The nav's distance in from the right, taken in from the left.
  const inset = navPlace(margin, compact).right;
  const top = navPlace(margin, compact, safe).top;
  const left = inset + safe.left;
  const button = navHeight(compact);
  const row = touch ? TOUCH.row : COG_ROW;
  // On a touch screen, the open panel stops short of the sections' stack at the top right (`SectionStack`), whose
  // letters end on the margin, not the nav's inset. Until it's measured, short of where the menu button was.
  const nav = stackWidth ? margin - inset + stackWidth : navMenuWidth;
  const width = touch ? Math.min(WIDTH, viewport - (left + nav + 10 + inset + safe.right)) : WIDTH;
  // The rows start just below the cog's round, and the glass ends a pad below the last. A touch screen's last is a
  // line to read, with no strip under it, so it needs less height than a row.
  const rows = button + 2;
  const gustRow = touch ? TOUCH.line : row;
  const height = rows + 2 * row + gustRow + 3 * COG_PAD;

  return (
    <CogPanel
      corner="top"
      button={button}
      icon={18}
      width={width}
      height={height}
      className={`fixed z-[60] ${className}`}
      style={{ top, left }}
    >
      <div className="absolute flex flex-col" style={{ top: rows, left: COG_PAD, right: COG_PAD, gap: COG_PAD }}>
        <SceneChoices id="home" season={season} onSeason={onSeason} row={touch ? TOUCH.row : undefined} text={touch ? TOUCH.text : undefined} />
        {touch ? (
          <p className="flex items-center justify-center text-center text-[13px] leading-tight text-charcoal/65 dark:text-paper/70" style={{ height: gustRow }}>
            Tap the tree for a breeze
          </p>
        ) : (
          // A strip as tall as a choice's, its words centred as theirs are, its key at its round end.
          <button
            type="button"
            onClick={onGust}
            className="relative flex items-center justify-center rounded-full bg-charcoal/[0.07] text-[12.5px] font-medium text-charcoal/70 transition-[color,background-color,transform] duration-200 hover:bg-charcoal/[0.11] hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-moss active:scale-[0.97] dark:bg-paper/10 dark:text-paper/75 dark:hover:bg-paper/15 dark:hover:text-paper"
            style={{ height: row }}
          >
            <span className="absolute left-[6px] top-1/2 -translate-y-1/2">
              <Key>G</Key>
            </span>
            Blow the Breeze
          </button>
        )}
      </div>
    </CogPanel>
  );
};

export default Controls;
