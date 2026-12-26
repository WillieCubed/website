import { expect, test } from '@playwright/test';

const appearances = ['light', 'dark'] as const;
const motions = ['no-preference', 'reduce'] as const;
const layouts = appearances.flatMap((colorScheme) =>
  [390, 1440].flatMap((width) =>
    motions.map((reducedMotion) => ({ colorScheme, width, reducedMotion }))
  )
);

for (const layout of layouts) {
  test(`public action targets stay stable: ${layout.width} ${layout.colorScheme} ${layout.reducedMotion}`, async ({
    page,
  }, testInfo) => {
    test.setTimeout(60_000);
    await page.setViewportSize({
      width: layout.width,
      height: layout.width < 840 ? 844 : 1000,
    });
    await page.emulateMedia(layout);
    await page.route('**/api/status', (route) =>
      route.fulfill({
        json: {
          location: {
            city: 'Las Vegas',
            region: 'Nevada',
            country: 'United States',
            timezone: 'America/Los_Angeles',
            updatedAt: null,
          },
          weather: {
            temperature: 72,
            unit: 'F',
            code: 0,
            isDay: true,
            observedAt: new Date().toISOString(),
          },
        },
      })
    );
    for (const [route, selector, pressed] of [
      ['/', '.palette-trigger[data-control-size="medium"]', '12px'],
      ['/search', '#main form button[type="submit"]', '8px'],
      ['/brand/mark', '.brand-asset-downloads > button', '8px'],
      ['/status', 'button.weather-reading', '8px'],
      ['/writings', '.site-breadcrumb-menu-trigger', '8px'],
      ['/writings', '.feeds-button', '8px'],
    ]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const target = page.locator(selector).first();
      await target.scrollIntoViewIfNeeded();
      await page.keyboard.press('Tab');
      await target.focus();
      await expect(target).toHaveCSS('outline-width', '3px');
      const initial = (await target.boundingBox())!;
      expect(initial.width).toBeGreaterThanOrEqual(48);
      expect(initial.height).toBeGreaterThanOrEqual(
        pressed === '12px' ? 56 : 48
      );
      const restingRadius = await target.evaluate(
        (el) => getComputedStyle(el).borderRadius
      );
      if (selector === '.feeds-button') {
        expect(restingRadius).toBe('24px');
        expect(initial.height).toBe(48);
        if (layout.width < 600) expect(initial.width).toBe(48);
      }
      await page.mouse.move(
        initial.x + initial.width / 2,
        initial.y + initial.height / 2
      );
      await page.mouse.down();
      try {
        await expect(target).toHaveCSS('border-radius', pressed);
        expect(await target.boundingBox()).toEqual(initial);
        if (layout.reducedMotion === 'reduce')
          await expect(target).toHaveCSS('transition-duration', '0s');
        if (route === '/search')
          await page.screenshot({
            path: testInfo.outputPath('search-held.png'),
          });
      } finally {
        // Release away from the target to inspect feedback without activation.
        await page.mouse.move(0, 0);
        await page.mouse.up();
      }
      await expect(target).toHaveCSS('border-radius', restingRadius);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth
        )
      ).toBe(true);
    }
  });
}

test('native search retains its action states without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  try {
    const page = await context.newPage();
    await page.goto('/search');
    const target = page.locator('#main form button[type="submit"]');
    await page.keyboard.press('Tab');
    await target.focus();
    await expect(target).toHaveCSS('outline-width', '3px');
    await page.getByRole('searchbox').fill('music');
    await target.click();
    await expect(page).toHaveURL(/\/search\?q=music/);
  } finally {
    await context.close();
  }
});

test('a button pads its icon side less and curves with its container', async ({
  page,
}) => {
  await page.goto('/this-page-does-not-exist');
  const button = page.getByRole('link', { name: 'Go home' });
  await expect(button).toHaveCSS('padding-left', '12px');
  await expect(button).toHaveCSS('padding-right', '16px');
  const pill = await button.evaluate(
    (element) => `${element.getBoundingClientRect().height / 2}px`
  );
  await expect(button).toHaveCSS('border-top-left-radius', pill);

  const place = (corner: string, gap: string) =>
    button.evaluate(
      (element, [corner, gap]) => {
        element.parentElement!.style.setProperty('--container-corner', corner);
        element.parentElement!.style.setProperty('--container-gap', gap);
      },
      [corner, gap]
    );
  await place('24px', '12px');
  await expect(button).toHaveCSS('border-top-left-radius', '12px');
  // Too little is left for a parallel curve, so the button stays round.
  await place('24px', '20px');
  await expect(button).toHaveCSS('border-top-left-radius', pill);
});

test('the top bar search button keeps its padding on pages with no other button', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/projects');
  const search = page.locator('header .palette-trigger');
  await expect(search).toHaveCSS('padding-left', '12px');
  await expect(search).toHaveCSS('padding-right', '16px');
});
