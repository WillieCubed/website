import { type Page, expect, test } from '@playwright/test';

/**
 * Scrollbars follow the theme. Headless Chromium hides them, so these tests
 * inspect computed properties rather than pixels.
 */

// Tall enough that the homepage rail shows its search row, which short
// desktop windows hide.
test.use({ viewport: { width: 1280, height: 1000 } });

function computed(page: Page, selector: string, property: string) {
  return page.evaluate(
    ([selector, property]) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Nothing matches ${selector}.`);
      return getComputedStyle(element).getPropertyValue(property);
    },
    [selector, property]
  );
}

test('the page draws a themed thumb', async ({ page }) => {
  await page.goto('/');
  expect(await computed(page, 'html', 'scrollbar-color')).not.toBe('auto');
});

test('compact viewports reserve only the actual scrollbar edge', async ({
  page,
}) => {
  await page.goto('/');
  for (const width of [320, 390, 599, 600, 839, 840, 1200]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await computed(page, 'html', 'scrollbar-gutter')).toBe(
      width < 840 ? 'stable' : 'stable both-edges'
    );
    if (width < 840) {
      // Classic scrollbars must not add a second empty rail before the
      // page's own inset. This also runs with overlay scrollbars.
      expect(
        await page
          .locator('body')
          .evaluate((body) => body.getBoundingClientRect().left)
      ).toBe(0);
    }
  }
});

test('the page keeps its scrollbar gutter under the detail view', async ({
  page,
}) => {
  await page.goto('/?detail=lvbt');
  await expect(page.locator('dialog.detail')).toBeVisible();
  expect(await computed(page, 'html', 'overflow')).toBe('hidden');
  expect(await computed(page, 'html', 'scrollbar-gutter')).toBe(
    'stable both-edges'
  );
});

test('the detail view scrolls with a thin bar in its venture colours', async ({
  page,
}) => {
  await page.goto('/?detail=transitmapper');
  await expect(page.locator('dialog.detail')).toBeVisible();
  expect(await computed(page, 'dialog.detail', 'scrollbar-width')).toBe('thin');
  const root = await computed(page, 'html', 'scrollbar-color');
  const dialog = await computed(page, 'dialog.detail', 'scrollbar-color');
  expect(dialog).not.toBe('auto');
  expect(dialog).not.toBe(root);
});

test('the command palette results scroll with a thin bar', async ({ page }) => {
  await page.goto('/');
  await page.locator('.palette-trigger').first().click();
  await expect(page.locator('.palette-list')).toBeVisible();
  expect(await computed(page, '.palette-list', 'scrollbar-width')).toBe('thin');
  expect(await computed(page, '.palette-list', 'scrollbar-color')).not.toBe(
    'auto'
  );
});

test('the detail card scrolls its text to its edges and its bar clear of its corners', async ({
  page,
}) => {
  await page.goto('/?detail=rtc');
  await expect(page.locator('dialog.detail')).toBeVisible();
  const layout = await page.evaluate(() => {
    const dialog = document.querySelector('dialog.detail')!;
    const column = document.querySelector('.d-content')!;
    const card = dialog.getBoundingClientRect();
    const box = column.getBoundingClientRect();
    const track = getComputedStyle(column, '::-webkit-scrollbar-track');
    return {
      dialogOverflow: getComputedStyle(dialog).overflowY,
      columnOverflow: getComputedStyle(column).overflowY,
      top: box.top - card.top,
      bottom: card.bottom - box.bottom,
      trackTop: parseFloat(track.marginTop),
      trackBottom: parseFloat(track.marginBottom),
      radius: parseFloat(getComputedStyle(dialog).borderTopRightRadius),
    };
  });
  expect(layout.dialogOverflow).toBe('hidden');
  expect(layout.columnOverflow).toBe('auto');
  // Twelve pixels down, an 18px corner has curved in by about a pixel, so a
  // bar that starts there stays inside the card.
  expect(layout.trackTop).toBeGreaterThanOrEqual(12);
  expect(layout.trackBottom).toBeGreaterThanOrEqual(12);
  // Only the bar is inset. The text itself is cut by the card, not above it.
  expect(layout.top).toBeLessThanOrEqual(1);
  expect(layout.bottom).toBeLessThanOrEqual(1);
  expect(layout.radius).toBe(18);
});

test('below 840px the detail view fills the window with square corners', async ({
  page,
}) => {
  await page.setViewportSize({ width: 760, height: 900 });
  await page.goto('/?detail=rtc');
  await expect(page.locator('dialog.detail')).toBeVisible();
  const view = await page.evaluate(() => {
    const dialog = document.querySelector('dialog.detail')!;
    const box = dialog.getBoundingClientRect();
    return {
      width: Math.round(box.width),
      availableWidth: Math.round(document.body.getBoundingClientRect().width),
      start: box.left,
      bodyStart: document.body.getBoundingClientRect().left,
      end: box.right,
      bodyEnd: document.body.getBoundingClientRect().right,
      height: Math.round(box.height),
      radius: getComputedStyle(dialog).borderTopRightRadius,
      overflow: getComputedStyle(dialog).overflowY,
    };
  });
  expect(view.width).toBe(view.availableWidth);
  expect(Math.abs(view.start - view.bodyStart)).toBeLessThanOrEqual(1);
  expect(Math.abs(view.end - view.bodyEnd)).toBeLessThanOrEqual(1);
  expect(view.height).toBe(900);
  expect(view.radius).toBe('0px');
  expect(view.overflow).toBe('auto');
});
