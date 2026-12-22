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
 * Keeps the moving name clear of other words. The rest of the trail rides
 * the name's right edge, and the page below keeps the same distance from
 * the name's foot. Growing into the homepage headline, the page it leaves
 * moves aside as it fades. Shrinking back into a top bar, the page it
 * arrives on starts where the headline left it room and settles as it
 * shows.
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

  const shift = (x: number, y: number) => ({
    transform: `translate(${x}px, ${y}px)`,
    opacity: 0,
  });
  const rest = { transform: 'none', opacity: 1 };
  const slide = (pseudoElement: string, x: number, y: number, out: boolean) =>
    root.animate(out ? [rest, shift(x, y)] : [shift(-x, -y), rest], {
      ...timing,
      pseudoElement,
    });
  const out = to.width >= from.width;
  const moves = out
    ? [
        slide('::view-transition-old(site-top-bar)', across, level, true),
        slide('::view-transition-old(root)', 0, down, true),
      ]
    : [
        slide('::view-transition-new(site-top-bar)', across, level, false),
        // The arriving page is live under the transition, not a snapshot.
        ...[...document.querySelectorAll('main, footer:not(main footer)')].map(
          (element) => element.animate([shift(0, -down), rest], timing)
        ),
      ];
  // They hold their ends, so they must not outlive this transition and
  // fade the next one's pages from the start.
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
