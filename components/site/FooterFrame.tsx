'use client';

import { usePathname } from 'next/navigation';
import React, { useLayoutEffect, useRef, useSyncExternalStore } from 'react';

import {
  getPageColumn,
  getPageColumnOnServer,
  subscribeTopBar,
} from '@/lib/site/footer/column';
import {
  getFooterDocked,
  subscribeFooterDocked,
} from '@/lib/site/footer/docked';

import { startFooterMotion } from './footer-dock-controller';
import './footer-dock.css';
import {
  type FooterPlace,
  type FooterTravel,
  footerPlace,
  startFooterTravel,
} from './footer-travel';

function revealProfile(event: React.FocusEvent<HTMLElement>) {
  const link = event.target.closest<HTMLElement>('.site-footer__profiles a');
  if (!link) return;
  const strip = link.closest<HTMLElement>('.site-footer__profiles')!;
  const target = link.getBoundingClientRect();
  const viewport = strip.getBoundingClientRect();
  if (target.left < viewport.left) {
    strip.scrollLeft += target.left - viewport.left;
  } else if (target.right > viewport.right) {
    strip.scrollLeft += target.right - viewport.right;
  }
}

interface PageChangeProps {
  pathname: string;
  /** Reads the footer on the old page, before the new one is in place. */
  onLeave: () => void;
  onArrive: () => void;
}

/** A class, because only one can look at the page before it changes. */
class PageChange extends React.Component<PageChangeProps> {
  getSnapshotBeforeUpdate(previous: PageChangeProps) {
    if (previous.pathname !== this.props.pathname) this.props.onLeave();
    return null;
  }
  componentDidUpdate(previous: PageChangeProps) {
    if (previous.pathname !== this.props.pathname) this.props.onArrive();
  }
  render() {
    return null;
  }
}

/**
 * Every page lifts into the shared sheet as its footer arrives. On the
 * homepage the footer also starts as the rail's contact
 * row until the page ends and then opens into the full footer: this marks
 * it for the stylesheet to draw and writes how far open it is as --p,
 * which the stylesheet derives everything else from. It also runs the
 * name's letter wave. On every page it carries the column the top bar
 * registered, so its text lines up with the page's.
 *
 * Both the mark and the opening are client-side, so a visitor without
 * scripting gets the plain footer rather than one stuck shut.
 */
export default function FooterFrame({ children }: React.PropsWithChildren) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const column = useSyncExternalStore(
    subscribeTopBar,
    getPageColumn,
    getPageColumnOnServer
  );

  const left = useRef<FooterPlace | null>(null);
  const travel = useRef<FooterTravel | null>(null);
  const restart = useRef(() => {});

  // Docking is applied straight from the store rather than through a
  // render, so it happens in the same commit as the page change. A view
  // transition then captures the footer where it really is.
  useLayoutEffect(() => {
    const footer = ref.current;
    if (!footer) return;
    let stop = () => {};
    let queued = false;
    const start = () => {
      const from = left.current;
      left.current = null;
      if (from) {
        travel.current?.cancel();
        travel.current = null;
      }
      stop();
      const { top } = footer.getBoundingClientRect();
      // Keep the server layout when the visitor has reached its footer.
      // Normal visits still get the complete scroll-driven dock.
      const docked = getFooterDocked() && top >= window.innerHeight;
      if (from && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const to = docked
          ? { p: 0, top: window.innerHeight - footer.offsetHeight, docked }
          : { p: 1, top, docked };
        travel.current = startFooterTravel(footer, from, to, () => {
          travel.current = null;
          start();
        });
      }
      stop = startFooterMotion(
        footer,
        docked || (travel.current?.folds ?? false),
        travel.current
      );
    };
    start();
    // The homepage undocks while its tree is being torn down, before the
    // next page is in place to measure, so wait for the commit to finish.
    restart.current = () => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        start();
      });
    };
    const unsubscribe = subscribeFooterDocked(restart.current);
    return () => {
      unsubscribe();
      stop();
    };
  }, [column]);

  return (
    <>
      <footer
        ref={ref}
        className="site-footer"
        data-column={column ?? undefined}
        onFocusCapture={revealProfile}
      >
        {children}
      </footer>
      <PageChange
        pathname={pathname}
        onLeave={() => {
          if (ref.current) left.current = footerPlace(ref.current);
        }}
        onArrive={() => restart.current()}
      />
      <span className="site-footer__snap-end" aria-hidden="true" />
    </>
  );
}
