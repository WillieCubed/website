'use client';

import { useEffect } from 'react';

/** How long smooth scrolling stays on in a browser without `scrollend`. */
const FALLBACK_MS = 3000;

/**
 * Scrolls smoothly when someone follows a link to another part of the same
 * page. It is on only for that scroll, so page changes, Back, and scripts
 * that set a position still land at once. The reduced motion styles override
 * it.
 */
export default function SmoothAnchors() {
  useEffect(() => {
    const { documentElement: root } = document;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reset = () => {
      clearTimeout(timer);
      root.style.scrollBehavior = '';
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
      root.style.scrollBehavior = 'smooth';
      timer = setTimeout(reset, FALLBACK_MS);
    };
    // Before the link's own handler, which may scroll at once.
    document.addEventListener('click', follow, { capture: true });
    document.addEventListener('scrollend', reset);
    return () => {
      document.removeEventListener('click', follow, { capture: true });
      document.removeEventListener('scrollend', reset);
      reset();
    };
  }, []);
  return null;
}
