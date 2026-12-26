import { type Page, expect, test } from '@playwright/test';

import { waitForHomeDetailHydration as hydrated } from '../../../support/home/hydration.mts';

/**
 * The homepage detail view: a modal dialog whose open entry is mirrored in
 * `?detail=<id>`. Every way of closing it has to close it, whatever the URL
 * is doing at that moment, and closing has to leave history the way the
 * visitor found it.
 */

test.use({ viewport: { width: 1280, height: 900 } });

function detail(page: Page) {
  return page.locator('dialog.detail');
}

/** Waits out a morph; the page swaps snapshots in and out while it runs. */
function settled(page: Page) {
  return page.waitForFunction(
    () => !document.documentElement.matches(':active-view-transition')
  );
}

/**
 * Presses Escape once `dialog` is open and its opening morph is still
 * running, and fails if the key landed after the morph ended, when it
 * would only test an ordinary close.
 */
async function escapeMidMorph(page: Page, dialog: string) {
  await page.waitForFunction(
    (selector) =>
      !!document.querySelector<HTMLDialogElement>(selector)?.open &&
      document.documentElement.matches(':active-view-transition'),
    dialog
  );
  await page.evaluate(() => {
    const flags = window as Window & { escapedMidMorph?: boolean };
    window.addEventListener(
      'keydown',
      () => {
        flags.escapedMidMorph = document.documentElement.matches(
          ':active-view-transition'
        );
      },
      { capture: true, once: true }
    );
  });
  await page.keyboard.press('Escape');
  expect(
    await page.evaluate(
      () => (window as Window & { escapedMidMorph?: boolean }).escapedMidMorph
    )
  ).toBe(true);
}

async function open(page: Page, id = 'lvbt') {
  await page.locator(`#${id} a.cover`).click();
  await expect(detail(page)).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`\\?detail=${id}$`));
  await settled(page);
}

async function clickBackdrop(page: Page) {
  // Reserved scrollbar gutters are outside the dialog's backdrop and send
  // pointer events to the root. Click inside the page's actual viewport.
  const start = await page.evaluate(
    () => document.documentElement.getBoundingClientRect().left
  );
  await page.mouse.click(start + 8, 8);
}

const closers: [string, (page: Page) => Promise<void>][] = [
  [
    'the close button',
    (page) =>
      detail(page).getByRole('link', { name: 'Close', exact: true }).click(),
  ],
  // The top left corner of the viewport is backdrop at this size.
  ['the backdrop', clickBackdrop],
  ['Escape', (page) => page.keyboard.press('Escape')],
];

for (const [name, close] of closers) {
  test(`${name} closes the detail view`, async ({ page }) => {
    await page.goto('/');
    await hydrated(page);
    await open(page);
    await close(page);
    await expect(detail(page)).toBeHidden();
    await expect(page).toHaveURL(/\/$/);
  });
}

test('scrolled text leaves at the edge of the card', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto('/?detail=rtc');
  const text = detail(page).locator('.d-content');
  await expect(text).toBeVisible();
  const card = (await detail(page).boundingBox())!;
  const border = await detail(page).evaluate((el) => el.clientTop);
  const box = (await text.boundingBox())!;
  expect(box.y).toBeCloseTo(card.y + border, 0);
  expect(box.y + box.height).toBeCloseTo(card.y + card.height - border, 0);
  expect(await text.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(
    true
  );
});

test('a product opened inside the detail keeps one history entry and returns focus', async ({
  page,
}) => {
  await page.goto('/');
  await hydrated(page);
  await page.locator('#hypertext a.cover').press('Enter');
  await expect(detail(page)).toBeVisible();
  await expect(page).toHaveURL(/\?detail=hypertext$/);
  await settled(page);
  await detail(page)
    .getByRole('link', { name: /^LogDate/ })
    .click();
  await expect(page).toHaveURL(/\?detail=logdate$/);
  await expect(
    detail(page).getByRole('heading', { name: 'LogDate' })
  ).toBeVisible();
  await settled(page);
  await page.goBack();
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#hypertext a.cover')).toBeFocused();
});

test('a native close restores the tile and clears its detail URL', async ({
  page,
}) => {
  await page.goto('/');
  await hydrated(page);
  await open(page);
  await detail(page).evaluate((dialog: HTMLDialogElement) => dialog.close());
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await settled(page);
  await expect(page.locator('#lvbt a.cover')).toBeFocused();
  await expect(page.locator('#lvbt')).toBeVisible();
  await open(page);
});

test('closing before the URL catches up still closes', async ({ page }) => {
  await page.goto('/');
  await hydrated(page);
  // Hold the server round trip that `?detail=` needs, so the close lands
  // after the morph but before the URL changes.
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(
    (url) => url.searchParams.has('detail') && url.searchParams.has('_rsc'),
    async (route) => {
      await held;
      await route.continue().catch(() => undefined);
    }
  );
  await page.locator('#rtc a.cover').click();
  await expect(detail(page)).toBeVisible();
  await settled(page);
  await detail(page).getByRole('link', { name: 'Close', exact: true }).click();
  await expect(detail(page)).toBeHidden();
  release();
  await page.waitForTimeout(500);
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

test('Escape during the opening morph closes once it ends', async ({
  page,
}) => {
  await page.goto('/');
  await hydrated(page);
  await page.addStyleTag({
    content:
      '::view-transition-group(card), ::view-transition-group(media) { animation-duration: 1800ms !important; }',
  });
  const opening = page.locator('#transitmapper a.cover').click();
  await escapeMidMorph(page, 'dialog.detail');
  await opening;
  await settled(page);
  await expect(detail(page)).toBeHidden();
  await page.waitForTimeout(500);
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

test('Back after closing leaves the page instead of reopening it', async ({
  page,
}) => {
  await page.goto('/writings');
  await page.goto('/');
  await hydrated(page);
  await open(page);
  await detail(page).getByRole('link', { name: 'Close', exact: true }).click();
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/writings$/);
});

test('Back closes the view, and it closes again after Forward', async ({
  page,
}) => {
  await page.goto('/');
  await hydrated(page);
  await open(page);
  await page.goBack();
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await settled(page);
  await page.goForward();
  await expect(detail(page)).toBeVisible();
  await settled(page);
  await clickBackdrop(page);
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

test('selecting text out onto the backdrop keeps the view open', async ({
  page,
}) => {
  await page.goto('/');
  await hydrated(page);
  await open(page);
  const text = await detail(page).locator('.d-body p').first().boundingBox();
  if (!text) throw new Error('The detail view has no body text.');
  await page.mouse.move(text.x + 8, text.y + text.height / 2);
  await page.mouse.down();
  await page.mouse.move(8, 8, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(600);
  await expect(detail(page)).toBeVisible();
  await expect(page).toHaveURL(/\?detail=lvbt$/);
});

test('a modified click on a tile is left to the browser', async ({ page }) => {
  await page.goto('/');
  await hydrated(page);
  // Whether headless Chromium then opens a background tab is the browser's
  // business, and it sometimes does not; the page's part is to leave the
  // click uncancelled, which a listener on the window sees last.
  await page.evaluate(() => {
    const flags = window as Window & { clickCancelled?: boolean };
    window.addEventListener(
      'click',
      (event) => {
        flags.clickCancelled = event.defaultPrevented;
        event.preventDefault();
      },
      { once: true }
    );
  });
  await page.locator('#lvbt a.cover').click({ modifiers: ['ControlOrMeta'] });
  expect(
    await page.evaluate(
      () => (window as Window & { clickCancelled?: boolean }).clickCancelled
    )
  ).toBe(false);
  await page.waitForTimeout(500);
  await expect(detail(page)).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

test('an open detail view stays out of the command palette morph', async ({
  page,
}) => {
  await page.goto('/');
  await hydrated(page);
  await open(page);
  // Record what the command palette's transition captures on each side.
  const captured = page.evaluate(
    () =>
      new Promise<{ before: string[]; after: string[] }>((resolve) => {
        const names = () =>
          [...document.querySelectorAll<HTMLElement>('*')]
            .map((el) => getComputedStyle(el).viewTransitionName)
            .filter((name) => name !== 'none' && name !== 'root');
        const start = document.startViewTransition.bind(document);
        document.startViewTransition = ((update: () => void) => {
          const before = names();
          return start(() => {
            update();
            resolve({ before, after: names() });
          });
        }) as typeof document.startViewTransition;
      })
  );
  await page.keyboard.press('ControlOrMeta+k');
  await expect(
    page.getByRole('dialog', { name: 'Command palette' })
  ).toBeVisible();
  // The rail's trigger sits under the detail view's backdrop, so the command
  // palette does not grow out of it, and the detail view's own names are
  // gone.
  const { before, after } = await captured;
  expect(before).toEqual([]);
  expect(after).not.toContain('card');
  expect(after).not.toContain('media');
});
