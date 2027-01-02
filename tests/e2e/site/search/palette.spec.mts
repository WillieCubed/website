import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

/**
 * The command palette. Every page gets the ⌘K / Ctrl+K shortcut from the
 * root layout, and the palette accepts either modifier on any platform, so
 * these press ControlOrMeta rather than guess the emulated device's.
 */

// The rail hides its trigger on desktop windows under 721px tall, where
// the sticky rail has no room for it, and Desktop Chrome is 720px.
// Tall enough that the homepage rail shows its search row, which short
// desktop windows hide.
test.use({ viewport: { width: 1280, height: 1000 } });

/** Waits out the open or close morph, while the page shows snapshots. */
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

function palette(page: Page) {
  return page.getByRole('dialog', { name: 'Command palette' });
}

function combobox(page: Page) {
  return palette(page).getByRole('combobox');
}

test('the search button opens with Space without navigating', async ({
  page,
}) => {
  await page.goto('/writings');
  const trigger = page.getByRole('button', { name: 'Search', exact: true });
  await trigger.focus();
  await page.keyboard.press('Space');
  await expect(combobox(page)).toBeFocused();
  await expect(page).toHaveURL(/\/writings$/);
  await settled(page);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('the search button still navigates when JavaScript is unavailable', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: test.info().project.use.baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto('/writings');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await expect(page).toHaveURL(/\/search\??$/);
    await expect(
      page.getByRole('heading', { name: 'Search', exact: true })
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

for (const path of ['/', '/writings']) {
  test(`⌘K opens the palette on ${path}`, async ({ page }) => {
    await page.goto(path);
    // The server renders the trigger, so seeing it does not mean the page
    // has hydrated. The shortcut is registered in an effect once it has.
    await page.waitForFunction(() => {
      const trigger = document.querySelector('.palette-trigger');
      return (
        !!trigger &&
        Object.keys(trigger).some((key) => key.startsWith('__reactProps'))
      );
    });
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => setTimeout(resolve))
        )
    );
    await page.keyboard.press('ControlOrMeta+k');
    await expect(palette(page)).toBeVisible();
    await expect(combobox(page)).toBeFocused();
    await expect(
      palette(page).getByRole('option', { name: /Writings/ })
    ).toBeVisible();
    await settled(page);
    await page.keyboard.press('ControlOrMeta+k');
    await expect(palette(page)).toBeHidden();
  });
}

test('a query returns Pagefind results with the hit marked', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('.palette-trigger').first().click();
  // Only a venture's detail text says "journal", so the match can come from
  // the search index alone, not from a command's title.
  await combobox(page).fill('journal');
  const result = palette(page).getByRole('option', { name: /^LogDate/ });
  await expect(result).toBeVisible();
  await expect(result.locator('mark').first()).toHaveText(/journal/i);
  await expect(
    palette(page).getByRole('group', { name: 'Pages' })
  ).toBeVisible();
});

test('the hint strip takes its fill only while results run on beneath it', async ({
  page,
}) => {
  await page.goto('/');
  await page.locator('.palette-trigger').first().click();
  const list = palette(page).getByRole('listbox');
  const hints = palette(page).locator('.palette-hints');
  await expect(list).toBeVisible();
  expect(await list.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(
    true
  );
  await expect(hints).toHaveAttribute('data-under', '');
  await list.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(hints).not.toHaveAttribute('data-under', '');
});

test('search recovery follows the current failed or timed-out query', async ({
  page,
}) => {
  await page.route('**/pagefind/pagefind.js', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: `
      export async function options() {}
      export async function init() {}
      export async function debouncedSearch(query) {
        if (query === 'zzz-failed') throw new Error('Index request failed');
        if (query === 'zzz-pending') return new Promise(() => {});
        return { results: [] };
      }
    `,
    })
  );
  await page.goto('/');
  await page.locator('.palette-trigger').first().click();
  await expect(combobox(page)).toBeFocused();
  await settled(page);
  await page.clock.install();
  await combobox(page).fill('zzz-failed');
  const recovery = palette(page).getByRole('link', {
    name: 'Search without instant search',
  });
  await expect(recovery).toHaveAttribute('href', '/search?q=zzz-failed');
  await combobox(page).fill('zzz-pending');
  await expect(palette(page).getByRole('status').first()).toHaveText(
    'Searching…'
  );
  await expect(recovery).toHaveCount(0);
  await page.clock.fastForward(10_001);
  await expect(recovery).toHaveAttribute('href', '/search?q=zzz-pending');
  await combobox(page).fill('z');
  await expect(recovery).toHaveCount(0);
  await combobox(page).fill('zzz-empty');
  await expect(palette(page).getByRole('status').first()).toContainText(
    'Nothing on the site matches'
  );
  await expect(recovery).toHaveCount(0);
});

test('brew sends a real POST /coffee and shows the 418', async ({ page }) => {
  await page.goto('/');
  await page.locator('.palette-trigger').first().click();
  const request = page.waitForResponse(
    (response) =>
      response.url().endsWith('/coffee') &&
      response.request().method() === 'POST'
  );
  await combobox(page).fill('brew');
  // An egg is never listed; Enter runs the exact name that was typed.
  await expect(palette(page).getByRole('option', { name: 'brew' })).toHaveCount(
    0
  );
  await page.keyboard.press('Enter');
  expect((await request).status()).toBe(418);
  const readout = palette(page).getByRole('region', { name: 'Command output' });
  await expect(readout).toContainText('HTTP 418');
  await expect(readout).toContainText('x-clacks-overhead');
  await expect(readout).toContainText("418 I'm a teapot");
  await expect(palette(page).getByRole('status')).toContainText('418');
});

test('Escape closes the palette and returns focus to its trigger', async ({
  page,
}) => {
  await page.goto('/');
  const trigger = page.locator('.palette-trigger').first();
  await trigger.click();
  await expect(combobox(page)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(combobox(page)).toHaveAttribute(
    'aria-activedescendant',
    /option-1$/
  );
  await settled(page);
  await page.keyboard.press('Escape');
  await expect(palette(page)).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('Escape during the opening morph closes once it ends', async ({
  page,
}) => {
  await page.goto('/');
  await page.addStyleTag({
    content:
      '::view-transition-group(palette) { animation-duration: 1800ms !important; }',
  });
  await page.locator('.palette-trigger').first().click();
  await escapeMidMorph(page, 'dialog.palette');
  await settled(page);
  await expect(palette(page)).toBeHidden();
});

test('opening from the keyboard uses the 160ms duration and pointer click keeps 420ms', async ({
  page,
}) => {
  await page.goto('/');
  await page.waitForFunction(() => {
    const trigger = document.querySelector('.palette-trigger');
    return (
      !!trigger &&
      Object.keys(trigger).some((key) => key.startsWith('__reactProps'))
    );
  });
  await page.evaluate(
    () =>
      new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)))
  );
  await page.keyboard.press('ControlOrMeta+k');
  const keyboardSample = await page.waitForFunction(() => {
    if (
      !document.querySelector<HTMLDialogElement>('dialog.palette')?.open ||
      !document.documentElement.matches(':active-view-transition')
    ) {
      return null;
    }
    return {
      trigger: document.documentElement.dataset.paletteTrigger ?? null,
      duration: getComputedStyle(
        document.documentElement,
        '::view-transition-group(palette)'
      ).animationDuration,
    };
  });
  expect(await keyboardSample.jsonValue()).toEqual({
    trigger: 'keyboard',
    duration: '0.16s',
  });
  await settled(page);
  expect(
    await page.evaluate(
      () => document.documentElement.dataset.paletteTrigger ?? null
    )
  ).toBeNull();

  await page.keyboard.press('Escape');
  await settled(page);

  await page.locator('.palette-trigger').first().click();
  const pointerSample = await page.waitForFunction(() => {
    if (
      !document.querySelector<HTMLDialogElement>('dialog.palette')?.open ||
      !document.documentElement.matches(':active-view-transition')
    ) {
      return null;
    }
    return {
      trigger: document.documentElement.dataset.paletteTrigger ?? null,
      duration: getComputedStyle(
        document.documentElement,
        '::view-transition-group(palette)'
      ).animationDuration,
    };
  });
  expect(await pointerSample.jsonValue()).toEqual({
    trigger: null,
    duration: '0.42s',
  });
  await settled(page);
});

test('the open palette passes axe', async ({ page }) => {
  await page.goto('/');
  await page.locator('.palette-trigger').first().click();
  await expect(combobox(page)).toBeFocused();
  // Let the morph finish so axe reads the settled dialog.
  await settled(page);
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .include('dialog.palette')
    .analyze();
  const summary = violations.map(
    ({ id, impact, nodes }) =>
      `${id} (${impact}): ${nodes.map((node) => node.target.join(' ')).join(', ')}`
  );
  expect(summary).toEqual([]);
});

test('rick and rickroll open the hidden Rick counter in a new tab', async ({
  page,
  context,
}) => {
  await context.route('https://rick.willie.page/**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<title>Rick counter</title>',
    })
  );
  await page.goto('/writings');
  for (const [query, width] of [
    ['rick', 390],
    ['rickroll', 1280],
  ] as const) {
    await page.setViewportSize({ width, height: 1000 });
    await page.keyboard.press('ControlOrMeta+k');
    await expect(combobox(page)).toBeFocused();
    await combobox(page).fill(query);
    await settled(page);
    await page.screenshot({
      path: test.info().outputPath(`rickroll-${width}.png`),
    });
    const opened = context.waitForEvent('page');
    await page.keyboard.press('Enter');
    const counter = await opened;
    await expect(counter).toHaveURL('https://rick.willie.page/');
    await expect(palette(page)).not.toBeVisible();
    await counter.close();
  }
});
