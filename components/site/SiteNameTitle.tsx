'use client';

import type { ReactElement } from 'react';

import { ViewTransition } from './view-transition';

interface SiteNameTitleProps {
  /** Which end of the morph this is: the top bar's crumb or the headline. */
  size: 'small' | 'large';
  /** One element that fits the name, so the snapshot is the words alone. */
  children: ReactElement;
}

const MOVE = '::view-transition-group(title-site-name)';

/**
 * Moves what the name would run into out of its way. The rest of the trail
 * rides the name's right edge, and the page below sinks as far as the
 * name's foot drops, both fading as they go, so the growing name never
 * passes over words still on screen.
 */
function makeRoom() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  const move = document
    .getAnimations()
    .find(
      (animation) =>
        (animation.effect as KeyframeEffect | null)?.pseudoElement === MOVE
    );
  const effect = move?.effect as KeyframeEffect | undefined;
  const start = effect?.getKeyframes()[0];
  const name = document.querySelector('[data-site-name]');
  if (!effect || !start || !name) return;

  const matrix = new DOMMatrixReadOnly(String(start.transform));
  const from = new DOMRect(
    matrix.e,
    matrix.f,
    parseFloat(String(start.width)),
    parseFloat(String(start.height))
  );
  const to = name.getBoundingClientRect();
  const across = to.right - from.right;
  const level = to.top + to.height / 2 - (from.top + from.height / 2);
  const down = to.bottom - from.bottom;
  // A CSS animation keeps its timing function on its keyframes.
  const { duration } = effect.getTiming();
  const timing = { duration, easing: start.easing, fill: 'both' } as const;

  const leave = (pseudoElement: string, x: number, y: number) =>
    root.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 },
      ],
      { ...timing, pseudoElement }
    );
  const moves = [
    leave('::view-transition-old(site-top-bar)', across, level),
    leave('::view-transition-old(root)', 0, down),
  ];
  // They hold their last frame, so they must not outlive this transition
  // and fade the next one's pages from the start.
  return () => moves.forEach((animation) => animation.cancel());
}

/** The site's name, shared by the top bar's crumb and the homepage headline. */
export default function SiteNameTitle({ size, children }: SiteNameTitleProps) {
  return (
    <ViewTransition
      name="title-site-name"
      share={`title-${size}`}
      default="none"
      onShare={makeRoom}
    >
      {children}
    </ViewTransition>
  );
}
