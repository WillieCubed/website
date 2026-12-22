/** Where a page has the footer: how open it is, and its top in the window. */
export interface FooterPlace {
  p: number;
  top: number;
  docked: boolean;
}

export interface FooterTravel {
  /** Whether the homepage's row is at either end, so the footer folds. */
  readonly folds: boolean;
  /** How open the footer is now, or null once it has arrived. */
  progress: () => number | null;
  cancel: () => void;
}

/** The build may write 420ms as .42s. */
function milliseconds(time: string): number {
  return parseFloat(time) * (time.trim().endsWith('ms') ? 1 : 1000);
}

/** Reads the footer as it stands, including partway through a trip. */
export function footerPlace(footer: HTMLElement): FooterPlace {
  const docked = 'dock' in footer.dataset;
  return {
    p: docked ? Number(footer.style.getPropertyValue('--p')) : 1,
    top: footer.getBoundingClientRect().top,
    docked,
  };
}

/**
 * Carries the footer from where the old page had it to where the new one
 * does. The homepage's row and the full footer are one element at two
 * degrees of open, so a trip between them opens or folds it exactly as
 * scrolling does. An end that is off screen comes from, or goes to, just
 * under the window.
 */
export function startFooterTravel(
  footer: HTMLElement,
  from: FooterPlace,
  to: FooterPlace,
  onArrive: () => void
): FooterTravel | null {
  const height = footer.offsetHeight;
  const contact = footer.querySelector<HTMLElement>('[data-footer-contact]');
  // The footer sticks to the foot of the window for the trip.
  const base = window.innerHeight - height;
  const hidden = (place: FooterPlace) =>
    !place.docked && place.top >= window.innerHeight;
  const end = (place: FooterPlace, other: FooterPlace) => {
    if (!hidden(place)) return { p: place.p, y: place.top - base };
    // A folded row only has to clear its own height, with its margins.
    const folded = other.docked && other.p === 0;
    return {
      p: other.p,
      y: folded ? 2 * (contact?.offsetHeight ?? height) : height,
    };
  };
  if (hidden(from) && hidden(to)) return null;
  const start = end(from, to);
  const finish = end(to, from);
  if (start.p === finish.p && Math.abs(start.y - finish.y) < 1) return null;

  const style = getComputedStyle(footer);
  const animation = footer.animate(
    [{ translate: `0 ${start.y}px` }, { translate: `0 ${finish.y}px` }],
    {
      duration: milliseconds(
        style.getPropertyValue('--motion-duration-transition')
      ),
      easing: style.getPropertyValue('--motion-easing-standard'),
      fill: 'both',
    }
  );
  animation.onfinish = () => {
    animation.cancel();
    onArrive();
  };
  return {
    folds: from.docked || to.docked,
    progress() {
      const done = animation.effect?.getComputedTiming().progress;
      return done == null ? null : start.p + (finish.p - start.p) * done;
    },
    cancel: () => animation.cancel(),
  };
}
