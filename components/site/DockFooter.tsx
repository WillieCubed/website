'use client';

import { useLayoutEffect } from 'react';

import { setFooterDocked } from '@/lib/site/footer/docked';

/**
 * Rendered by the homepage to say that the footer is its contact row until
 * the page ends. It says so for exactly as long as the page is mounted, so
 * the footer goes back to its plain self on the way out, and no one has to
 * work out from the markup which page is on screen.
 */
export default function DockFooter() {
  // A layout effect, so a page change into the homepage docks the footer
  // before the change is captured, and the contact row is shown moving
  // into the dock rather than to the foot of the page.
  useLayoutEffect(() => {
    setFooterDocked(true);
    return () => setFooterDocked(false);
  }, []);

  return null;
}
