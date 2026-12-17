import React, { useEffect, useRef, useState } from 'react';

/**
 * The pointer over a picture, as an iPad draws it: wherever a mouse or a trackpad rests on a photo or a video — About's
 * mosaic, the filmstrip, a photo open on its own, a piece's pictures and galleries — or anywhere on a selected work's
 * card (`data-media`), the arrow gives way to the prototypes' disc (`.ghost` in public/prototypes): dark and
 * translucent, a white hairline round it, no shadow. It grows in from a dot as the pointer comes on, follows it with a
 * touch of give, presses in as it's pressed, as the prototypes' tap does, and shrinks away as the pointer leaves, the
 * arrow back at once. The arrow itself is hidden over them by home.css (`.hero :is(img, video, [data-media])`),
 * statically, so nothing on the page is restyled as the pointer comes and goes.
 *
 * Only with a pointer that hovers and is fine (not a touch screen). Not over a frame (a prototype's), which the page
 * can't see into; not over a picture smaller than `LEAST`, nor one inside `[data-no-media-cursor]`.
 */

const FINE = '(hover: hover) and (pointer: fine)';
const MEDIA = 'img, video, [data-media]';
/** Pictures smaller than this either way are left the arrow: icons, not things to look at. */
const LEAST = 32;
/** How quickly it catches the pointer up, a second: a touch of give, never a lag you'd notice. */
const FOLLOW = 32;
/** Its size's spring, as it grows in, dips and shrinks away. */
const GROW = { stiffness: 520, damping: 30 };
/** Pressed, it presses in to this: the prototypes' tap. */
const PRESSED = 0.78;

const onMedia = (target: EventTarget | null) => {
  const media = (target as Element | null)?.closest?.(MEDIA);
  if (!media || media.closest('[data-no-media-cursor]')) return false;
  const box = media.getBoundingClientRect();
  return box.width >= LEAST && box.height >= LEAST;
};

const MediaCursor: React.FC = () => {
  const dot = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(() => typeof window !== 'undefined' && window.matchMedia(FINE).matches);
  useEffect(() => {
    const list = window.matchMedia(FINE);
    const onChange = () => setFine(list.matches);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = dot.current;
    if (!fine || !el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Where it is and where the pointer is; how big it is, how fast that's changing, and how big it's going to be.
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let size = 0;
    let speed = 0;
    let want = 0;
    let over = false;
    let pressed = false;
    let raf = 0;
    let last = 0;

    const draw = () => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${Math.max(0, size)})`;
      el.style.opacity = String(Math.min(1, Math.max(0, size * 1.6)));
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      if (still.matches) {
        x = tx;
        y = ty;
        size = want;
        speed = 0;
      } else {
        const k = 1 - Math.exp(-FOLLOW * dt);
        x += (tx - x) * k;
        y += (ty - y) * k;
        // Its size on a spring, in small steps, so it overshoots a hair as it grows in and settles.
        for (let t = 0; t < dt; t += 1 / 240) {
          const h = Math.min(1 / 240, dt - t);
          speed += (GROW.stiffness * (want - size) - GROW.damping * speed) * h;
          size += speed * h;
        }
      }
      draw();
      const resting = Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && Math.abs(want - size) < 0.002 && Math.abs(speed) < 0.01;
      if (resting) {
        size = want;
        draw();
        raf = 0;
        last = 0;
      } else raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const aim = () => {
      want = over ? (pressed ? PRESSED : 1) : 0;
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        over = false;
        return aim();
      }
      tx = e.clientX;
      ty = e.clientY;
      const next = onMedia(e.target);
      // Coming onto a picture from nothing, it starts where the pointer is, as a dot, rather than flying across.
      if (next && size < 0.05) {
        x = tx;
        y = ty;
        size = 0.3;
        speed = 0;
      }
      if (next !== over) {
        over = next;
        aim();
      } else wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pressed = true;
      aim();
    };
    const onUp = () => {
      pressed = false;
      aim();
    };
    const onLeave = () => {
      over = false;
      aim();
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [fine]);

  return fine ? <div ref={dot} aria-hidden="true" className="media-cursor" /> : null;
};

export default MediaCursor;
