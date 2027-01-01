'use client';

import { useEffect } from 'react';

/** How long smooth scrolling stays on in a browser without `scrollend`. */
const FALLBACK_MS = 3000;

/** A target further than this many screens away is scrolled to in two steps. */
const FAR_SCREENS = 3;

/**
 * Brings a far target to one screen away at once, so the smooth scroll that
 * follows is short and still shows its direction. Returns whether it moved.
 */
function approach(hash: string): boolean {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return false;
  const { top } = target.getBoundingClientRect();
  const screen = window.innerHeight;
  if (Math.abs(top) <= FAR_SCREENS * screen) return false;
  window.scrollBy({ top: top - Math.sign(top) * screen, behavior: 'instant' });
  return true;
}

/**
 * Scrolls smoothly when someone follows a link to another part of the same
 * page, after a jump when the target is far away. It is on only for that scroll, so page changes, Back, and scripts
 * that set a position still land at once. The reduced motion styles override
 * it.
 */
export default function SmoothAnchors() {
  useEffect(() => {
    const { documentElement: root } = document;
    let timer: ReturnType<typeof setTimeout> | undefined;
    /** Whether the next `scrollend` belongs to the jump, not the scroll. */
    let jumped = false;
    const reset = () => {
      clearTimeout(timer);
      root.style.scrollBehavior = '';
    };
    const settle = () => {
      if (jumped) jumped = false;
      else reset();
    };
    const follow = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey) return;
      if (event.shiftKey || event.altKey) return;
      const link =
        event.target instanceof Element && event.target.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.hash === '') return;
      const here = location.origin + location.pathname + location.search;
      if (link.origin + link.pathname + link.search !== here) return;
      clearTimeout(timer);
      jumped = approach(link.hash);
      root.style.scrollBehavior = 'smooth';
      timer = setTimeout(reset, FALLBACK_MS);
    };
    // Before the link's own handler, which may scroll at once.
    document.addEventListener('click', follow, { capture: true });
    document.addEventListener('scrollend', settle);
    return () => {
      document.removeEventListener('click', follow, { capture: true });
      document.removeEventListener('scrollend', settle);
      reset();
    };
  }, []);
  return null;
}
