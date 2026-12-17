import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Github, Instagram, Linkedin, Mail, createLucideIcon, type LucideIcon } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants';

/**
 * Contact isn't a section with a page of its own: wherever its name stands (the home page's stack, a room's column, a
 * phone's menu), the name unfolds into the ways to reach Aditya, as icons in its place, and folds back into the name.
 * Its address (`/contact`) opens home with it unfolded.
 */
export interface ContactLink {
  /** What it is: read out, and shown under the icons as one's pointed at or focused. */
  label: string;
  href: string;
  Icon: LucideIcon;
}

/**
 * X's mark, drawn as Lucide draws its icons (24 square, in strokes 2 wide with round ends), so it sits with the others:
 * the broad stroke, top left to bottom right, as an outline, and the fine one across it, broken where it passes under.
 * It fills 3 to 21 of the 24, as near the others' 2 to 22 as a mark this dense wants to look as large. Lucide has no X of
 * its own, only Twitter's bird.
 */
const XLogo = createLucideIcon('x-logo', [
  ['path', { d: 'M3 3l13.2 18h4.8l-13.2 -18z', key: 'broad' }],
  ['path', { d: 'M3 21l7.614 -7.614m2.768 -2.768l7.618 -7.618', key: 'fine' }],
]);

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'Email', href: SOCIAL_LINKS.email, Icon: Mail },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: SOCIAL_LINKS.github, Icon: Github },
  { label: 'Instagram', href: SOCIAL_LINKS.instagram, Icon: Instagram },
  { label: 'Twitter/X', href: SOCIAL_LINKS.twitter, Icon: XLogo },
];

/** Where a link opens: email in the mail app, the rest in a tab of their own. */
export const linkTarget = (href: string) => (href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' });

/** The pointer rests on the name this long before it unfolds, so a pointer only passing over doesn't set it going. */
const REST_MS = 70;
/** It folds this soon after the pointer leaves the row: barely a pause, only so a pointer slipping off its edge for a frame doesn't fold it. */
const LEAVE_MS = 80;
/**
 * A click this soon after it unfolds was meant for the name, not the icon that's just risen under the pointer: it's
 * let go, so pressing Contact as it unfolds doesn't open Instagram.
 */
const SETTLE_MS = 380;

/**
 * A name that unfolds into its links, and folds back.
 *
 * - **With a pointer that hovers,** resting on the name unfolds it, and leaving the row (the name and the links) folds
 *   it.
 * - **On a touch screen,** a tap on the name unfolds it, and a tap anywhere else folds it.
 * - **From the keyboard,** the name is a button: pressed, it unfolds and the focus goes on to the first link. Escape
 *   folds it, the focus back on the name, before anything else hears it (so it doesn't also close a room), as does the
 *   focus leaving the row, or going back to the name.
 *
 * `asked`: unfold now (the address asked for it). `live`: the name's on the screen; once it isn't, it folds.
 */
export const useUnfold = ({ asked = false, live = true }: { asked?: boolean; live?: boolean } = {}) => {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement | null>(null);
  const word = useRef<HTMLButtonElement | null>(null);
  const timer = useRef(0);
  const focusFirst = useRef(false);

  const after = useCallback((ms: number, next: boolean) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), ms);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (asked && live) setOpen(true);
  }, [asked, live]);
  useEffect(() => {
    if (live) return;
    window.clearTimeout(timer.current);
    setOpen(false);
  }, [live]);

  // Unfolded: a press anywhere else, or Escape, folds it.
  useEffect(() => {
    if (!open) return;
    const elsewhere = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      const within = !!root.current?.contains(document.activeElement);
      setOpen(false);
      if (within) word.current?.focus({ preventScroll: true });
    };
    window.addEventListener('pointerdown', elsewhere);
    window.addEventListener('keydown', key, true);
    return () => {
      window.removeEventListener('pointerdown', elsewhere);
      window.removeEventListener('keydown', key, true);
    };
  }, [open]);

  const openedAt = useRef(0);
  useEffect(() => {
    if (open) openedAt.current = performance.now();
  }, [open]);

  // Unfolded from the keyboard: the focus goes on to the first link, once the links can take it.
  useEffect(() => {
    if (!open || !focusFirst.current) return;
    focusFirst.current = false;
    root.current?.querySelector<HTMLElement>('a[href]')?.focus({ preventScroll: true });
  }, [open]);

  /** On the row that holds the name and its links. */
  const row = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType !== 'touch' && after(open ? 0 : REST_MS, true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType !== 'touch' && after(LEAVE_MS, false),
    onBlur: (e: React.FocusEvent) => {
      if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
    },
    // A pointer's click on a link as it unfolds (a key's has no clicks to count).
    onClickCapture: (e: React.MouseEvent) => {
      if (e.detail === 0 || !(e.target as Element).closest?.('a[href]')) return;
      if (performance.now() - openedAt.current < SETTLE_MS) e.preventDefault();
    },
  };
  /** On the name, a button. */
  const name = {
    'aria-expanded': open,
    onClick: (e: React.MouseEvent) => {
      window.clearTimeout(timer.current);
      // A press from the keyboard has no clicks to count.
      if (!open && e.detail === 0) focusFirst.current = true;
      setOpen((v) => !v);
    },
    // Back on the name, the name is what's shown.
    onFocus: () => open && setOpen(false),
  };

  return { open, root, word, row, name };
};
