/** Marks that this browser tab has already seen the cube assemble. */
export const CUBE_ENTRANCE_KEY = 'cube-entered';

/** How long the footer cube's faces take to assemble, staggers included.
 * The flag comes off when the last face lands, or after four times this. */
export const CUBE_ENTRANCE_MS = 900;

/**
 * Runs before first paint. On the first page of a visit, it flags the root so
 * the footer cube's three faces fly in and settle into place. Later pages in
 * the same tab, and visitors who ask for less motion, skip it.
 */
export const cubeEntranceScript = `(() => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('${CUBE_ENTRANCE_KEY}')) return;
    sessionStorage.setItem('${CUBE_ENTRANCE_KEY}', '1');
    const root = document.documentElement;
    root.dataset.cubeEntrance = '';
    const done = () => delete root.dataset.cubeEntrance;
    document.addEventListener('animationend', (event) => {
      if (event.animationName === 'site-footer-cube-right') done();
    });
    setTimeout(done, ${CUBE_ENTRANCE_MS} * 4);
  } catch {}
})();`;
