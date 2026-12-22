'use client';

import { useEffect } from 'react';

/**
 * Back and Forward fade between pages instead of cutting.
 *
 * The router swaps the page inside the browser's popstate event, so the
 * browser can restore the scroll position onto the new page. That leaves
 * no moment to capture the old page. Instead, a traversal's first popstate
 * is held back, a view transition captures the page still on screen, and
 * the same event is replayed inside it, where the router swaps the page as
 * before. Scroll restoration waits for the swap through the Navigation API
 * (`scroll: 'after-transition'`), so it still lands on the new page.
 */
export default function TraverseTransition() {
  useEffect(() => {
    if (!('navigation' in window) || !('startViewTransition' in document)) {
      return;
    }
    const { navigation } = window;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');

    let swapped: Promise<void> | null = null;
    let release: (() => void) | null = null;

    const onNavigate = (event: NavigateEvent) => {
      if (
        event.navigationType !== 'traverse' ||
        !event.canIntercept ||
        reduce.matches
      ) {
        return;
      }
      const done = new Promise<void>((resolve) => {
        release = resolve;
      });
      swapped = done;
      event.intercept({ scroll: 'after-transition', handler: () => done });
    };

    const onPopState = (event: PopStateEvent) => {
      const finish = release;
      if (!event.isTrusted || !swapped || !finish) return;
      swapped = null;
      release = null;
      // Only the router's own entries; anything else keeps its default.
      if (!(event.state as { __NA?: boolean } | null)?.__NA) {
        finish();
        return;
      }
      event.stopImmediatePropagation();
      const replay = () => {
        window.dispatchEvent(
          new PopStateEvent('popstate', { state: event.state })
        );
      };
      const root = document.documentElement;
      root.dataset.traverseTransition = '';
      const transition = document.startViewTransition(replay);
      transition.updateCallbackDone.then(finish, () => {
        // A skipped transition never ran the swap: run it now.
        replay();
        finish();
      });
      transition.finished.finally(() => {
        delete root.dataset.traverseTransition;
      });
    };

    navigation.addEventListener('navigate', onNavigate);
    window.addEventListener('popstate', onPopState, true);
    return () => {
      navigation.removeEventListener('navigate', onNavigate);
      window.removeEventListener('popstate', onPopState, true);
      release?.();
    };
  }, []);

  return null;
}
