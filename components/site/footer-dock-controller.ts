import { visibleElement } from '@/lib/dom/visible';
import { footerProgress } from '@/lib/site/footer/dock';
import { getFooterDocked } from '@/lib/site/footer/docked';
import { createNameReveal, waveProgress } from '@/lib/site/footer/name-reveal';

import type { FooterTravel } from './footer-travel';

function dockElements(footer: HTMLElement) {
  return {
    footer,
    root: document.documentElement,
    surface: document.querySelector<HTMLElement>('body > .grow'),
    frame: footer.querySelector<HTMLElement>('.site-footer__inner'),
    contact: footer.querySelector<HTMLElement>('[data-footer-contact]'),
    row: footer.querySelector<HTMLElement>('.site-footer__row'),
    pages: footer.querySelector<HTMLElement>('.site-footer__pages'),
    rings: footer.querySelector<HTMLElement>(
      '.site-webrings[data-placement="stacked"]'
    ),
    allRings: [...footer.querySelectorAll<HTMLElement>('.site-webrings')],
    mark: footer.querySelector<HTMLElement>('.site-footer__mark-button'),
    feed: footer.querySelector<HTMLElement>('.feeds-button'),
    tagline: footer.querySelector<HTMLElement>(
      '.site-footer__brand-detail > p'
    ),
    extraProfiles: [...footer.querySelectorAll<HTMLElement>('[data-extra]')],
    headline: visibleElement('[data-footer-anchor]'),
  };
}
type DockElements = ReturnType<typeof dockElements>;

/** Measurements change on layout, while progress changes on every scroll frame. */
/** Moves the webrings under the row when they would push a profile out of it. */
function placeRings({ footer, row }: DockElements) {
  const inline = footer.querySelector<HTMLElement>(
    '.site-webrings[data-placement="inline"]'
  );
  const profiles = row?.querySelector<HTMLElement>('.site-footer__profiles');
  if (!inline || !profiles) return;
  delete footer.dataset.ringsStacked;
  if (inline.offsetWidth === 0) return;
  if (profiles.scrollWidth > profiles.clientWidth + 1)
    footer.dataset.ringsStacked = '';
}

function dockGeometry(elements: DockElements) {
  const { footer, root, rings, row, contact } = elements;
  let footerHeight = 0;
  let scrollHeight = 0;
  return {
    measure() {
      placeRings(elements);
      root.style.setProperty('--footer-row-h', `${row?.offsetHeight ?? 48}px`);
      root.style.setProperty(
        '--footer-contact-h',
        `${contact?.offsetHeight ?? 48}px`
      );
      footer.style.setProperty(
        '--footer-webrings-h',
        `${rings?.offsetHeight ?? 0}px`
      );
      footerHeight = footer.offsetHeight;
      scrollHeight = root.scrollHeight;
    },
    progress(keyboardDockOpen: boolean) {
      const flow = footerHeight > window.innerHeight;
      const p = keyboardDockOpen
        ? 1
        : flow
          ? Number(footer.getBoundingClientRect().top < window.innerHeight)
          : footerProgress({
              scrollY: window.scrollY,
              viewportHeight: window.innerHeight,
              scrollHeight,
              footerHeight,
            });
      return {
        flow,
        p,
        footerHeight,
        scrollRange: Math.max(0, scrollHeight - window.innerHeight),
      };
    },
  };
}

function setFocusAvailability(
  elements: DockElements,
  p: number,
  compact: boolean
) {
  const {
    footer,
    pages,
    allRings,
    mark,
    feed,
    tagline,
    contact,
    extraProfiles,
  } = elements;
  if (pages) pages.inert = p < 0.9;
  allRings.forEach((rings) => {
    rings.inert = p < 0.9;
  });
  if (mark) mark.inert = compact && p < 0.08;
  if (feed) feed.inert = p < 0.6;
  const status = footer.querySelector<HTMLElement>('.microstatus');
  if (status) status.inert = p < 0.9;
  if (tagline) tagline.inert = p < 0.9;
  if (contact) contact.inert = compact && p < 0.08;
  extraProfiles.forEach((profile) => {
    profile.inert = !compact && p < 0.5;
  });
}

/** The same springs move the headline name out as the footer name arrives. */
function dockNames({ footer, headline }: DockElements, reduce: MediaQueryList) {
  const textIn = (element: Element | null | undefined) =>
    element?.firstChild instanceof Text ? element.firstChild : null;
  const footerText = textIn(footer.querySelector('[data-footer-name]'));
  const headlineText = textIn(headline?.firstElementChild ?? headline);
  const options = { reduceMotion: () => reduce.matches };
  const reveal = footerText ? createNameReveal(footerText, options) : null;
  const headlineReveal = headlineText
    ? createNameReveal(headlineText, options)
    : null;
  return {
    set(p: number, compact: boolean, footerHeight: number) {
      const box = compact ? null : (headline?.getBoundingClientRect() ?? null);
      const wave = waveProgress({ p, compact, headline: box, footerHeight });
      reveal?.set(wave);
      headlineReveal?.set(1 - wave);
    },
    destroy() {
      reveal?.destroy();
      headlineReveal?.destroy();
    },
  };
}

/** Only the homepage folds its contact row into the expanding footer. */
function dockPresentation(elements: DockElements, reduce: MediaQueryList) {
  elements.footer.dataset.dock = '';
  elements.root.dataset.footerDock = '';
  const names = dockNames(elements, reduce);
  return {
    paint(p: number, compact: boolean, height: number, nameP: number) {
      setFocusAvailability(elements, p, compact);
      names.set(nameP, compact, height);
    },
    destroy: () => names.destroy(),
  };
}

function paintDock(
  { footer, root }: DockElements,
  p: number,
  flow: boolean,
  footerHeight: number,
  scrollRange: number
) {
  footer.toggleAttribute('data-flow', flow);
  footer.style.setProperty('--p', p.toFixed(4));
  root.style.setProperty('--footer-p', p.toFixed(4));
  // Reveal the surface only once scrolling begins.
  const sheet = flow
    ? 0
    : Math.min(
        p,
        window.scrollY / Math.max(1, Math.min(footerHeight, scrollRange))
      );
  root.style.setProperty('--sheet-p', sheet.toFixed(4));
  const stationary = scrollRange <= 1 && p > 0;
  root.toggleAttribute('data-footer-static', stationary);
  root.toggleAttribute('data-footer-sheet', sheet > 0 || stationary);
}

/** Between pages the page is one plain surface under the moving footer. */
function paintTravel(root: HTMLElement, travelled: number | null) {
  root.toggleAttribute('data-footer-travel', travelled !== null);
  if (travelled === null) {
    root.style.removeProperty('--footer-travel');
    return;
  }
  root.style.setProperty('--footer-travel', travelled.toFixed(4));
  root.style.setProperty('--sheet-p', '0');
  root.removeAttribute('data-footer-static');
  root.removeAttribute('data-footer-sheet');
}

function resetDock(elements: DockElements) {
  const {
    footer,
    root,
    pages,
    allRings,
    mark,
    feed,
    tagline,
    contact,
    extraProfiles,
  } = elements;
  [
    pages,
    ...allRings,
    mark,
    feed,
    footer.querySelector<HTMLElement>('.microstatus'),
    tagline,
    contact,
    ...extraProfiles,
  ].forEach((element) => {
    if (element) element.inert = false;
  });
  footer.removeAttribute('style');
  delete footer.dataset.ringsStacked;
  delete footer.dataset.dock;
  delete footer.dataset.flow;
  root.style.removeProperty('--footer-row-h');
  root.style.removeProperty('--footer-contact-h');
  root.style.removeProperty('--footer-p');
  root.style.removeProperty('--sheet-p');
  root.removeAttribute('data-footer-sheet');
  root.removeAttribute('data-footer-static');
  delete root.dataset.footerDock;
  delete root.dataset.footerMotion;
}

interface DockEvents {
  schedule: () => void;
  remeasure: () => void;
  keepOpen: () => void;
  onFocusOut: () => void;
  onKey: (event: KeyboardEvent) => void;
  release: () => void;
}

/** Registers and removes the entire dock's observers as one lifetime. */
function observeDock(
  footer: HTMLElement,
  compact: MediaQueryList,
  reduce: MediaQueryList,
  events: DockEvents
) {
  const { schedule, remeasure, keepOpen, onFocusOut, onKey, release } = events;
  const resize = new ResizeObserver(remeasure);
  resize.observe(document.body);
  // A new city name changes the row without resizing the page.
  const status = footer.querySelector('.microstatus');
  if (status) resize.observe(status);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', remeasure);
  compact.addEventListener('change', remeasure);
  reduce.addEventListener('change', remeasure);
  footer.addEventListener('focusin', keepOpen);
  footer.addEventListener('focusout', onFocusOut);
  document.addEventListener('keydown', onKey);
  window.addEventListener('wheel', release, { passive: true });
  window.addEventListener('touchstart', release, { passive: true });
  window.addEventListener('pointerdown', release, { passive: true });
  return () => {
    resize.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', remeasure);
    compact.removeEventListener('change', remeasure);
    reduce.removeEventListener('change', remeasure);
    footer.removeEventListener('focusin', keepOpen);
    footer.removeEventListener('focusout', onFocusOut);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('wheel', release);
    window.removeEventListener('touchstart', release);
    window.removeEventListener('pointerdown', release);
  };
}

/** Scrolls a keyboard-focused control back in when layout moved it out. */
function revealFocus(footer: HTMLElement) {
  const focused = footer.querySelector<HTMLElement>(':focus-visible');
  if (!focused) return;
  const bounds = focused.getBoundingClientRect();
  if (bounds.top < 0 || bounds.bottom > window.innerHeight)
    focused.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

/** One animation lifetime owns progress, keyboard pinning and frame scheduling. */
export function startFooterMotion(
  footer: HTMLElement,
  dockContacts: boolean,
  travel: FooterTravel | null = null
) {
  const elements = dockElements(footer);
  const compact = window.matchMedia('(max-width: 839px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const geometry = dockGeometry(elements);
  const dock = dockContacts ? dockPresentation(elements, reduce) : null;
  let p = 0;
  let keyboardDockOpen = false;
  let keyboardFocus = false;
  let revealFocusAfterLayout = false;
  let frame = 0;
  const update = () => {
    frame = 0;
    const progress = geometry.progress(keyboardDockOpen);
    const travelled = travel?.progress() ?? null;
    p = travelled ?? progress.p;
    paintDock(
      elements,
      p,
      progress.flow,
      progress.footerHeight,
      progress.scrollRange
    );
    paintTravel(elements.root, travelled);
    // The names follow the page's own scroll, not the trip into it.
    dock?.paint(
      p,
      compact.matches,
      progress.footerHeight,
      getFooterDocked() ? progress.p : 0
    );
    if (travelled !== null) schedule();
    if (revealFocusAfterLayout) {
      revealFocusAfterLayout = false;
      revealFocus(footer);
    }
  };
  const schedule = () => {
    if (frame === 0) frame = requestAnimationFrame(update);
  };
  const remeasure = () => {
    geometry.measure();
    revealFocusAfterLayout = keyboardFocus;
    schedule();
  };
  const keepOpen = () => {
    keyboardFocus = footer.querySelector(':focus-visible') !== null;
    revealFocusAfterLayout = keyboardFocus;
    schedule();
    if (dock && p > 0.5) {
      keyboardDockOpen = true;
      schedule();
    }
  };
  const release = () => {
    keyboardDockOpen = false;
    keyboardFocus = false;
    revealFocusAfterLayout = false;
    schedule();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Tab' && footer.contains(document.activeElement))
      keepOpen();
  };
  const onFocusOut = () =>
    queueMicrotask(() => {
      if (!footer.contains(document.activeElement)) release();
    });
  elements.root.dataset.footerMotion = '';
  const unobserve = observeDock(footer, compact, reduce, {
    schedule,
    remeasure,
    keepOpen,
    release,
    onKey,
    onFocusOut,
  });
  geometry.measure();
  update();
  return () => {
    cancelAnimationFrame(frame);
    unobserve();
    dock?.destroy();
    paintTravel(elements.root, null);
    resetDock(elements);
  };
}
