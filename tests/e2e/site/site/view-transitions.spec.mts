import { type Page, expect, test } from '@playwright/test';

import { skipUnlessPublished } from '../../../support/browser/published.mts';

// React names shared titles and breadcrumbs only while a navigation's
// view transition runs, so the test
// wraps document.startViewTransition and records the names on the page it
// leaves (when the transition starts) and on the page it lands on (once
// React's update has run), plus the groups the browser animates.

interface Recorded {
  before: string[];
  after?: string[];
  groups?: string[];
  running?: number;
  root?: string;
}

declare global {
  interface Window {
    __transitions?: Recorded[];
  }
}

async function recordTransitions(page: Page) {
  await page.addInitScript(() => {
    const named = () =>
      [...document.querySelectorAll<HTMLElement>('*')]
        .filter((element) => element.style.viewTransitionName)
        .map((element) => {
          const style = getComputedStyle(element);
          return `${element.tagName}:${style.viewTransitionName}:${style.viewTransitionClass}`;
        });
    const recorded: Recorded[] = [];
    window.__transitions = recorded;
    const start = Document.prototype.startViewTransition;
    Document.prototype.startViewTransition = function (
      this: Document,
      arg?: ViewTransitionUpdateCallback | StartViewTransitionOptions
    ) {
      const record: Recorded = { before: named() };
      recorded.push(record);
      const options = typeof arg === 'function' ? { update: arg } : arg;
      const transition = start.call(this, {
        ...options,
        update: async () => {
          await options?.update?.();
          record.after = named();
        },
      });
      transition.ready
        .then(() => {
          const animations = document.getAnimations();
          record.groups = animations
            .map(
              (animation) => (animation.effect as KeyframeEffect)?.pseudoElement
            )
            .filter((pseudo): pseudo is string =>
              Boolean(pseudo?.startsWith('::view-transition-group('))
            );
          record.running = animations.filter(
            (animation) =>
              (animation.effect as KeyframeEffect)?.pseudoElement?.startsWith(
                '::view-transition-group('
              ) && animation.effect?.getComputedTiming().duration !== 0
          ).length;
          record.root = document.documentElement.style.viewTransitionName;
        })
        .catch(() => undefined);
      transition.finished.catch(() => undefined);
      return transition;
    };
  });
}

function transitions(page: Page): Promise<Recorded[]> {
  return page.evaluate(() => {
    if (!window.__transitions) {
      throw new Error('View transition recording was not initialized.');
    }
    return window.__transitions;
  });
}

/** Waits until the router has the destination, so one commit swaps pages. */
async function settle(page: Page) {
  await page.waitForLoadState('networkidle');
}

const TITLE = 'title-initiative-fall-tour-2026';

test('a homepage tile’s title morphs into the initiative’s heading and back', async ({
  page,
  request,
}) => {
  await skipUnlessPublished(request, '/initiatives/fall-tour-2026');
  await recordTransitions(page);
  await page.goto('/');
  await settle(page);
  await page.locator('#initiative-fall-tour-2026 a.cover').click();
  await expect(page).toHaveURL('/initiatives/fall-tour-2026');
  await expect
    .poll(async () => (await transitions(page)).at(-1)?.groups)
    .toContain(`::view-transition-group(${TITLE})`);

  const [forward] = await transitions(page);
  // The tile's words carry the name on the homepage, the heading's on the
  // initiative page, and the page around them cuts rather than fading.
  expect(forward.before).toContain(`SPAN:${TITLE}:title-small`);
  expect(forward.after).toContain(`SPAN:${TITLE}:title-large`);
  expect(forward.root).toBe('none');

  // The top bar's name leads home, where the heading shrinks into the tile.
  await settle(page);
  await page
    .getByRole('banner')
    .getByRole('link', { name: 'Willie Chalmers III' })
    .click();
  await expect(page).toHaveURL('/');
  await expect.poll(async () => (await transitions(page)).length).toBe(2);
  const back = (await transitions(page))[1];
  expect(back.before).toContain(`SPAN:${TITLE}:title-large`);
  expect(back.after).toContain(`SPAN:${TITLE}:title-small`);
});

test('the top bar and an index card’s title move to the next page', async ({
  page,
  request,
}) => {
  await skipUnlessPublished(request, '/initiatives/twd');
  await recordTransitions(page);
  await page.goto('/initiatives');
  await settle(page);
  await page
    .getByRole('main')
    .getByRole('link', { name: 'The Willie Diaries' })
    .click();
  await expect(page).toHaveURL('/initiatives/twd');
  await expect
    .poll(async () => (await transitions(page)).at(-1)?.groups)
    .toContain('::view-transition-group(site-top-bar)');

  const [record] = await transitions(page);
  expect(record.before).toEqual(
    expect.arrayContaining([
      'HEADER:site-top-bar:top-bar',
      'SPAN:title-initiative-twd:title-small',
    ])
  );
  expect(record.after).toEqual(
    expect.arrayContaining([
      'HEADER:site-top-bar:top-bar',
      'SPAN:title-initiative-twd:title-large',
    ])
  );
  expect(record.groups).toContain(
    '::view-transition-group(title-initiative-twd)'
  );
  expect(record.running).toBeGreaterThan(0);
});

test('the top bar’s name grows into the homepage headline', async ({
  page,
}) => {
  await recordTransitions(page);
  await page.goto('/writings');
  await settle(page);
  await page
    .getByRole('banner')
    .getByRole('link', { name: 'Willie Chalmers III' })
    .click();
  await expect(page).toHaveURL('/');
  await expect
    .poll(async () => (await transitions(page)).at(-1)?.groups)
    .toContain('::view-transition-group(title-site-name)');

  const [record] = await transitions(page);
  expect(record.before).toEqual(
    expect.arrayContaining([
      'HEADER:site-top-bar:page-exit',
      'SPAN:title-site-name:title-small',
    ])
  );
  expect(record.after).toContain('B:title-site-name:title-large');
  expect(record.running).toBeGreaterThan(0);
});

test('Back moves the name the way a click does', async ({ page }) => {
  await recordTransitions(page);
  await page.goto('/writings');
  await settle(page);
  await page
    .getByRole('banner')
    .getByRole('link', { name: 'Willie Chalmers III' })
    .click();
  await expect(page).toHaveURL('/');
  await settle(page);
  const before = (await transitions(page)).length;

  // Leaving home, the headline's name shrinks back into the top bar.
  await page.goBack();
  await expect(page).toHaveURL('/writings');
  await expect
    .poll(async () => (await transitions(page)).at(before)?.groups)
    .toContain('::view-transition-group(title-site-name)');
  const back = (await transitions(page))[before];
  expect(back.before).toContain('B:title-site-name:title-large');
  expect(back.after).toContain('SPAN:title-site-name:title-small');

  // And Forward grows it into the headline again.
  await settle(page);
  await page.goForward();
  await expect(page).toHaveURL('/');
  await expect
    .poll(async () => (await transitions(page)).at(before + 1)?.groups)
    .toContain('::view-transition-group(title-site-name)');
});

test('the footer folds into the homepage row and opens back out', async ({
  page,
}) => {
  await page.goto('/writings');
  await settle(page);
  // Every distinct step of how open the footer is while a page changes.
  await page.evaluate(() => {
    const root = document.documentElement;
    const steps: number[] = [];
    Object.assign(window, { footerSteps: steps });
    new MutationObserver(() => {
      const step = root.style.getPropertyValue('--footer-travel');
      if (step !== '') steps.push(Number(step));
    }).observe(root, { attributeFilter: ['style'] });
  });
  const steps = () =>
    page.evaluate(() =>
      (window as unknown as { footerSteps: number[] }).footerSteps.splice(0)
    );
  const partway = (step: number) => step > 0.05 && step < 0.95;

  await page
    .getByRole('banner')
    .getByRole('link', { name: 'Willie Chalmers III' })
    .click();
  await expect(page).toHaveURL('/');
  await settle(page);
  const root = page.locator('html');
  await expect(root).not.toHaveAttribute('data-footer-travel');
  await expect(root).toHaveAttribute('data-footer-dock');
  const folding = await steps();
  expect(folding[0]).toBeGreaterThan(0.95);
  expect(folding.some(partway)).toBe(true);
  expect(folding).toEqual([...folding].sort((a, b) => b - a));

  await page.goBack();
  await expect(page).toHaveURL('/writings');
  await settle(page);
  await expect(root).not.toHaveAttribute('data-footer-travel');
  await expect(root).not.toHaveAttribute('data-footer-dock');
  const opening = await steps();
  expect(opening[0]).toBeLessThan(0.05);
  expect(opening.some(partway)).toBe(true);
  expect(opening).toEqual([...opening].sort((a, b) => a - b));
});

test('Back still restores the scroll position', async ({ page }) => {
  await page.goto('/sitemap');
  await settle(page);
  await page.evaluate(() => window.scrollTo(0, 600));
  const scrolled = await page.evaluate(() => window.scrollY);
  // A script click, since a pointer click scrolls the link into view first.
  await page
    .getByRole('banner')
    .getByRole('link', { name: 'Willie Chalmers III' })
    .evaluate((link: HTMLElement) => link.click());
  await expect(page).toHaveURL('/');
  await settle(page);

  await page.goBack();
  await expect(page).toHaveURL('/sitemap');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrolled);
});

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('the shared elements jump to their new places without moving', async ({
    page,
    request,
  }) => {
    await skipUnlessPublished(request, '/initiatives/twd');
    await recordTransitions(page);
    await page.goto('/initiatives');
    await settle(page);
    await page
      .getByRole('main')
      .getByRole('link', { name: 'The Willie Diaries' })
      .click();
    await expect(page).toHaveURL('/initiatives/twd');
    await expect
      .poll(async () => (await transitions(page)).at(-1)?.groups)
      .toBeDefined();
    const [record] = await transitions(page);
    expect(record.after).toContain('SPAN:title-initiative-twd:title-large');
    expect(record.running).toBe(0);
  });
});
