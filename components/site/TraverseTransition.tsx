'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

/** How long a held traversal waits for its page before giving up. */
const PATIENCE = 4000;

interface Held {
  event: NavigateEvent;
  finish: () => void;
}

/**
 * Back and Forward move between pages the way a click does: the name grows
 * into the homepage headline, the bar slides to the next page's column, and
 * a title morphs into its heading.
 *
 * The router swaps the page inside the browser's popstate event so the
 * browser can restore the scroll position onto the new page, and React
 * skips view transitions for that synchronous swap. Instead, a traversal to
 * another page holds its popstate and asks the router for the same address
 * as an ordinary transition, which runs the page's view transitions. The
 * Navigation API keeps the scroll restoration until the new page has
 * rendered, and restores it before the new page is captured, so the motion
 * ends where the visitor left off.
 */
export default function TraverseTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const shown = useRef(pathname);
  const held = useRef<Held | null>(null);

  // Restores the scroll position in the same commit that renders the page,
  // before the view transition captures it.
  useLayoutEffect(() => {
    shown.current = pathname;
    held.current?.finish();
  }, [pathname]);

  useEffect(() => {
    if (!('navigation' in window)) return;
    const { navigation } = window;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');

    const onNavigate = (event: NavigateEvent) => {
      const to = new URL(event.destination.url);
      if (
        event.navigationType !== 'traverse' ||
        !event.canIntercept ||
        reduce.matches ||
        to.origin !== location.origin ||
        to.pathname === shown.current
      ) {
        return;
      }
      held.current?.finish();
      let resolve = () => {};
      const done = new Promise<void>((settle) => {
        resolve = settle;
      });
      const timer = window.setTimeout(() => current.finish(), PATIENCE);
      const current: Held = {
        event,
        finish: () => {
          if (held.current !== current) return;
          held.current = null;
          window.clearTimeout(timer);
          try {
            event.scroll();
          } catch {
            // The traversal was cancelled or already scrolled.
          }
          resolve();
        },
      };
      held.current = current;
      event.intercept({ scroll: 'manual', handler: () => done });
    };

    const onPopState = (event: PopStateEvent) => {
      // Only the router's own entries; anything else keeps its default.
      if (
        !event.isTrusted ||
        !held.current ||
        !(event.state as { __NA?: boolean } | null)?.__NA
      ) {
        held.current?.finish();
        return;
      }
      event.stopImmediatePropagation();
      router.replace(location.href, { scroll: false });
    };

    navigation.addEventListener('navigate', onNavigate);
    window.addEventListener('popstate', onPopState, true);
    return () => {
      navigation.removeEventListener('navigate', onNavigate);
      window.removeEventListener('popstate', onPopState, true);
      held.current?.finish();
    };
  }, [router]);

  return null;
}
