import AxeBuilder from '@axe-core/playwright';
import { type Locator, expect, test } from '@playwright/test';

import kit from '../../../../lib/brand/kit.json' with { type: 'json' };

/** The brand's pages: the overview, then its eight chapters. */
const BRAND_PATHS = [
  '/brand',
  '/brand/mark',
  '/brand/colors',
  '/brand/typography',
  '/brand/spacing',
  '/brand/layout',
  '/brand/shape',
  '/brand/motion',
  '/brand/platforms',
];

test('brand actions keep separate focus and press states with usable targets', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/brand/mark');
  const action = page
    .getByRole('button', { name: 'More formats', exact: true })
    .first();
  await action.scrollIntoViewIfNeeded();
  await action.focus();
  await expect(action).toHaveCSS('outline-width', '3px');
  await expect(action).toHaveCSS('border-radius', '20px');
  const before = (await action.boundingBox())!;
  expect(before.width).toBeGreaterThanOrEqual(48);
  expect(before.height).toBeGreaterThanOrEqual(48);
  await action.hover();
  await page.mouse.down();
  await expect(action).toHaveCSS('border-radius', '8px');
  expect(await action.boundingBox()).toEqual(before);
  await page.mouse.up();
  await page.keyboard.press('Escape');

  await page.goto('/brand/colors');
  const copies = page.locator('.brand-copy button');
  await expect(copies).not.toHaveCount(0);
  for (const copy of await copies.all()) {
    const box = (await copy.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(48);
    expect(box.height).toBeGreaterThanOrEqual(48);
  }
});

test('typography guide shows composition and the complete role catalog', async ({
  page,
}) => {
  await page.goto('/brand/typography');
  const guide = page.locator('article[aria-labelledby="chapter-title"]');
  await expect(
    guide.getByRole('heading', { name: 'Applying type' })
  ).toBeVisible();
  await expect(guide.getByText('Subtitle, when it helps')).toBeVisible();
  await expect(
    guide.getByRole('heading', { name: 'Type scale' })
  ).toBeVisible();
  await expect(guide.locator('[data-type-role]')).toHaveCount(15);
  const roles = guide.getByRole('table', { name: 'Type scale tokens' });
  await expect(roles.locator('tbody tr')).toHaveCount(15);
  await guide.getByRole('button', { name: 'Body', exact: true }).click();
  await expect(roles.locator('tbody tr')).toHaveCount(3);
  await guide.getByRole('searchbox').fill('small');
  await expect(roles.locator('tbody tr')).toHaveCount(1);
  await guide.getByRole('searchbox').fill('');
  await guide.getByRole('button', { name: 'All', exact: true }).click();
  await roles.getByRole('button', { name: 'Size', exact: true }).click();
  await expect(roles.locator('tbody tr').first()).toContainText(
    'text-label-small'
  );
  await expect(
    roles.getByRole('columnheader', { name: 'Size' })
  ).toHaveAttribute('aria-sort', 'ascending');
  await expect(
    guide.locator('[data-type-role="display-large"] .brand-role-sample')
  ).toHaveCSS('font-size', '57px');
  await expect(
    guide.locator('[data-type-role="body-medium"] .brand-role-sample')
  ).toHaveCSS('line-height', '24px');
});

test('brand downloads, navigation, and disclosures work', async ({ page }) => {
  const downloads: Array<string | null> = [];
  for (const path of BRAND_PATHS) {
    await page.goto(path);
    downloads.push(
      ...(await page
        .locator('a[download]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href'))))
    );
  }
  const expectedDownloads = [
    kit.archive,
    ...kit.tokens,
    ...kit.marks.flatMap((mark) => [
      ...mark.downloads,
      ...(mark.small?.downloads ?? []),
    ]),
    ...kit.usage.guidelines,
    ...kit.lockups.flatMap((lockup) => lockup.downloads),
    ...kit.appIcons.flatMap((icon) => icon.downloads),
    ...kit.platforms.flatMap((group) => group.files),
  ];
  for (const file of expectedDownloads) expect(downloads).toContain(file.href);
  await page.goto('/brand');
  const cards = page.locator('.brand-overview-card');
  await expect(cards).toHaveCount(BRAND_PATHS.length - 1);
  for (const [index, path] of BRAND_PATHS.slice(1).entries())
    await expect(cards.nth(index)).toHaveAttribute('href', path);
  // The side list names the page's own sections, and shows only on wide
  // windows. The top bar's menu moves between pages at every width.
  const wide = (page.viewportSize()?.width ?? 0) >= 1200;
  const sections = page.getByRole('navigation', { name: 'On this page' });
  await expect(sections.getByRole('link')).toHaveCount(wide ? 3 : 0);
  await page
    .getByRole('button', { name: 'Open menu for Brand', exact: true })
    .click();
  await expect(
    page
      .getByRole('navigation', { name: 'Brand destinations' })
      .getByRole('link')
  ).toHaveCount(BRAND_PATHS.length);
  await page
    .getByRole('navigation', { name: 'Brand destinations' })
    .getByRole('link', { name: 'Brand mark', exact: true })
    .click();
  await expect(page).toHaveURL(/\/brand\/mark$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Brand mark'
  );
  if (wide) {
    await sections.getByRole('link', { name: 'Usage', exact: true }).click();
    await expect(page).toHaveURL(/\/brand\/mark#usage$/);
  }

  const mark = page.locator('figure').filter({
    has: page.getByRole('heading', { name: 'Default', exact: true }),
  });
  await expect(
    mark.getByRole('link', { name: 'Download PNG', exact: true })
  ).toHaveAttribute('href', '/brand/mark/png/williecubed-mark-1024.png');
  await expect(
    mark.getByRole('link', { name: 'PDF', exact: true })
  ).not.toBeVisible();
  await mark.getByRole('button', { name: 'More formats', exact: true }).click();
  await expect(
    mark.getByRole('link', { name: 'PDF', exact: true })
  ).toBeVisible();
  await expect(
    mark.getByRole('link', { name: 'PNG 2048', exact: true })
  ).toBeVisible();
  await page
    .getByRole('button', { name: 'Open menu for Brand mark', exact: true })
    .click();
  await page
    .getByRole('navigation', { name: 'Brand mark destinations' })
    .getByRole('link', { name: 'Colors', exact: true })
    .click();
  await expect(page).toHaveURL(/\/brand\/colors$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Colors');
  await page
    .getByRole('button', { name: 'Open menu for Colors', exact: true })
    .click();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('navigation', { name: 'Colors destinations' })
  ).not.toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Open menu for Colors', exact: true })
  ).toBeFocused();

  await page.goto('/brand/platforms');

  const platform = page.locator('.brand-platform').filter({
    has: page.locator('summary[aria-label="Web and PWA: browse files"]'),
  });
  await expect(
    platform.getByRole('link', { name: /favicon.svg/ })
  ).not.toBeVisible();
  await platform.locator('summary').click();
  await expect(
    platform.getByRole('link', { name: /favicon.svg/ })
  ).toBeVisible();
});

test('brand navigation surfaces appear only after scrolling', async ({
  page,
}) => {
  await page.goto('/brand');
  const header = page.locator('.brand-header header');
  const crumbs = header.locator('.site-breadcrumbs');
  const search = header.locator('.palette-trigger');

  await expect(crumbs).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(search).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

  await page.evaluate(() => window.scrollTo(0, 600));
  await expect(header).toHaveAttribute('data-scrolled', '');
  await expect(crumbs).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(search).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(crumbs).not.toHaveCSS('box-shadow', 'none');
  await expect(search).not.toHaveCSS('box-shadow', 'none');

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).not.toHaveAttribute('data-scrolled', '');
  await expect(crumbs).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(search).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(crumbs).toHaveCSS('box-shadow', 'none');
  await expect(search).toHaveCSS('box-shadow', 'none');
});

test('brand format popovers move focus into their links and restore it', async ({
  page,
}) => {
  await page.goto('/brand/mark');
  const trigger = page.getByRole('button', { name: 'More formats' }).first();
  await trigger.click();
  const panel = page.locator('.site-popover:popover-open');
  await expect(panel.locator('a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('logo usage is drawn and listed from the kit', async ({ page }) => {
  await page.goto('/brand/mark#usage');
  const usage = page.locator('section[aria-labelledby="usage"]');
  // One diagram each for the tile, the bare cube, and a lockup, with an x
  // on the measured face and on three sides of the clear space.
  await expect(usage.locator('.brand-clear-space')).toHaveCount(3);
  await expect(usage.locator('.brand-clear-space > span')).toHaveCount(3 * 4);
  await expect(usage.locator('#clear-space ~ p').first()).toContainText(
    'the width of one side face'
  );
  const avoid = usage.locator('.brand-avoid > li');
  await expect(avoid).toHaveCount(kit.usage.prohibited.length);
  for (const item of kit.usage.prohibited)
    await expect(
      usage.getByRole('img', { name: `Incorrect: ${item.rule}` })
    ).toBeVisible();
  await expect(usage.locator('#minimum-size ~ p').first()).toContainText(
    `At ${kit.usage.smallMaxPx}px or smaller`
  );
});

for (const succeeds of [true, false]) {
  test(`hex copy ${succeeds ? 'succeeds' : 'fails accessibly'}`, async ({
    page,
  }) => {
    await page.addInitScript((ok) => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (value: string) => {
            if (!ok) throw new Error('Clipboard unavailable');
            document.documentElement.dataset.copied = value;
          },
        },
      });
    }, succeeds);
    await page.goto('/brand/colors');
    const button = page.getByRole('button', {
      name: 'Copy Accent green hex value',
    });
    await button.click();
    await expect(button).toBeFocused();
    const swatch = page.locator('.brand-swatch').first();
    await expect(swatch.getByRole('status')).toHaveText(
      succeeds
        ? 'Copied'
        : 'Could not copy. Select the hex value and copy it manually.'
    );
    await expect(swatch.locator('code').first()).toHaveText('#2f6f5e');
    if (succeeds)
      await expect(page.locator('html')).toHaveAttribute(
        'data-copied',
        '#2f6f5e'
      );
  });
}

for (const width of [320, 390, 1440]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`brand is accessible at ${width}px in ${colorScheme}`, async ({
      page,
    }) => {
      // Eight pages are each checked in full, which outlasts the default.
      test.slow();
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/brand');
      const headerCenters = await page
        .locator('.brand-header header > :visible')
        .evaluateAll((elements) =>
          elements.map((element) => {
            const box = element.getBoundingClientRect();
            return box.top + box.height / 2;
          })
        );
      expect(
        Math.max(...headerCenters) - Math.min(...headerCenters)
      ).toBeLessThan(2);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth
        )
      ).toBe(true);
      for (const path of BRAND_PATHS) {
        await page.goto(path);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth
          ),
          `${path} fits the window`
        ).toBe(true);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(violations, path).toEqual([]);
      }
      await page.goto('/brand');
      await page
        .getByRole('button', { name: 'Open menu for Brand', exact: true })
        .focus();
      await page.keyboard.press('Enter');
      await expect(
        page.locator('.site-breadcrumb-menu:popover-open')
      ).toHaveCSS('opacity', '1');
      await expect(
        page.getByRole('navigation', { name: 'Brand destinations' })
      ).toHaveCSS('opacity', '1');
      const openPicker = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(openPicker.violations).toEqual([]);
      await page
        .getByRole('navigation', { name: 'Brand destinations' })
        .getByRole('link', { name: 'Brand mark' })
        .focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/\/brand\/mark$/);
    });
  }
}

for (const deviceScaleFactor of [1, 2, 3]) {
  test(`glass previews retain detail at ${deviceScaleFactor}x`, async ({
    browser,
  }, testInfo) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor,
    });
    const page = await context.newPage();
    await page.goto(
      new URL('/brand/platforms#apple', testInfo.project.use.baseURL).href
    );
    const images = page.locator('.brand-app-icon');
    await expect(images).toHaveCount(3);
    const measurements = [];
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(
          () =>
            image.evaluate(
              (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
            ),
          { timeout: 15_000 }
        )
        .toBe(true);
      const data = await image.evaluate((img: HTMLImageElement) => ({
        src: img.currentSrc,
        width: img.getBoundingClientRect().width,
        height: img.getBoundingClientRect().height,
        alt: img.alt,
      }));
      expect(data.width).toBe(160);
      expect(data.height).toBe(160);
      const url = new URL(data.src);
      expect(Number(url.searchParams.get('w'))).toBeGreaterThanOrEqual(
        160 * deviceScaleFactor
      );
      expect(url.searchParams.get('q')).toBe('90');
      const response = await context.request.get(data.src, {
        headers: { Accept: 'image/webp' },
      });
      expect(response.ok()).toBe(true);
      expect(response.headers()['content-type']).toBe('image/webp');
      const original = await context.request.get(
        new URL(url.searchParams.get('url')!, data.src).href
      );
      const master = await original.body();
      expect(master.readUInt32BE(16)).toBe(1024);
      expect(master.readUInt32BE(20)).toBe(1024);
      measurements.push({
        ...data,
        optimizedBytes: (await response.body()).length,
        originalBytes: master.length,
      });
    }
    await testInfo.attach('image-delivery', {
      body: JSON.stringify(measurements, null, 2),
      contentType: 'application/json',
    });
    console.log(`Glass ${deviceScaleFactor}x: ${JSON.stringify(measurements)}`);
    await page.screenshot({
      path: testInfo.outputPath(`glass-${deviceScaleFactor}x.png`),
    });
    await context.close();
  });
}

for (const width of [390, 1440]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`brand screenshots at ${width}px in ${colorScheme}`, async ({
      page,
    }, testInfo) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ colorScheme });
      await page.goto('/brand');
      await page.evaluate(() => document.fonts.ready);
      for (const [name, path, title] of [
        ['intro', '', 'WillieCubed brand'],
        ['downloads', '/mark', 'Brand mark'],
        ['colors', '/colors', 'Colors'],
        ['type', '/typography', 'Typography'],
        ['spacing', '/spacing', 'Spacing'],
        ['layout', '/layout', 'Layout'],
        ['shape', '/shape', 'Shape'],
        ['motion', '/motion', 'Motion'],
        ['glass', '/platforms#apple', 'Platform adaptation'],
        ['usage', '/mark#usage', 'Brand mark'],
        ['clear-space', '/mark#clear-space', 'Brand mark'],
        ['minimum-size', '/mark#minimum-size', 'Brand mark'],
        ['misuse', '/mark#misuse', 'Brand mark'],
      ] as const) {
        await page.goto(`/brand${path}`);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
        await page.screenshot({
          path: testInfo.outputPath(`${name}-${width}-${colorScheme}.png`),
        });
      }
    });
  }
}

test('every section is listed, links to itself, and copies its address', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const path of BRAND_PATHS.slice(1)) {
    await page.goto(path);
    const listed = await page
      .getByRole('navigation', { name: 'On this page' })
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    const headings = await page
      .locator('.brand-heading')
      .evaluateAll((items) => items.map((item) => `#${item.id}`));
    expect(listed, path).toEqual(headings);
  }
  await page.goto('/brand/motion');
  await page
    .getByRole('link', { name: 'Duration', exact: true })
    .last()
    .click();
  await expect(page).toHaveURL(/\/brand\/motion#duration$/);
  await expect(page.locator('#duration [role="status"]')).toHaveText(
    'Link copied'
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
    /\/brand\/motion#duration$/
  );
  // The page's one sentence sits under its title, above every section.
  await expect(page.locator('.brand-chapter-title p')).toHaveText(
    'Motion shows what an action did.'
  );
});

test('motion examples loop on screen until paused', async ({ page }) => {
  await page.goto('/brand/motion');
  const stage = page
    .locator('[data-kind="transition"] > .brand-motion-drawing')
    .first();
  // Off screen, nothing runs.
  await expect(stage).not.toHaveAttribute('data-on');
  await stage.scrollIntoViewIfNeeded();
  await expect(stage).toHaveAttribute('data-on', 'true');
  await expect(stage).not.toHaveAttribute('data-on');
  await expect(stage).toHaveAttribute('data-on', 'true');
  await page
    .getByRole('button', { name: 'Pause Transition', exact: true })
    .click();
  await page.waitForTimeout(2000);
  await expect(stage).toHaveAttribute('data-on', 'true');
  await expect(
    page.getByRole('button', { name: 'Play Transition', exact: true })
  ).toBeVisible();
  const days = page.getByRole('group', { name: 'Service day' });
  await days.getByRole('button', { name: 'Sunday', exact: true }).click();
  await expect(
    days.getByRole('button', { name: 'Sunday', exact: true })
  ).toHaveAttribute('aria-pressed', 'true');
  const alerts = page.getByRole('switch', { name: 'Delay alerts' });
  await alerts.click();
  await expect(alerts).toHaveAttribute('aria-checked', 'true');
});

test('a row changes form when it stops fitting and never wraps', async ({
  page,
}) => {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/brand/layout');
    const handle = page.getByRole('slider', { name: 'Width of the row' });
    const stage = page.locator('.brand-resize').filter({ has: handle });
    const row = stage.locator('.brand-row');
    await handle.focus();
    await page.keyboard.press('End');
    const height = (await row.boundingBox())!.height;
    const [min, max] = await handle.evaluate((input: HTMLInputElement) => [
      Number(input.min),
      Number(input.max),
    ]);
    const forms = new Set<string>();
    for (let next = max!; next >= min!; next -= 6) {
      await handle.fill(String(next));
      forms.add((await row.getAttribute('data-form'))!);
      expect((await row.boundingBox())!.height, `${next}px`).toBe(height);
    }
    await handle.fill(String(min));
    await expect(row).toHaveAttribute('data-form', '3');
    await expect(handle).toHaveAttribute('aria-valuetext', /into a menu$/);
    // Once the change settles, every visible part is inside the container.
    await expect
      .poll(() => row.evaluate((el) => el.scrollWidth - el.clientWidth))
      .toBeLessThanOrEqual(0);
    if (width === 1440) expect([...forms].sort()).toEqual(['0', '1', '2', '3']);
  }
});

test('a grid adds a column as soon as every card holds a line', async ({
  page,
}) => {
  await page.goto('/brand/layout');
  const handle = page.getByRole('slider', { name: 'Width of the grid' });
  const line = /, (\d+) characters a line$/;
  for (const [width, columns] of [
    ['559', 'One column'],
    ['560', '2 columns'],
    ['848', '3 columns'],
  ]) {
    await handle.fill(width!);
    await expect(handle).toHaveAttribute(
      'aria-valuetext',
      new RegExp(`^${width} pixels\\. ${columns}, `)
    );
    const text = (await handle.getAttribute('aria-valuetext'))!;
    const characters = Number(line.exec(text)?.[1]);
    expect(characters).toBeGreaterThanOrEqual(30);
    expect(characters).toBeLessThanOrEqual(65);
  }
});

test('stable examples hold their layout and unstable ones move', async ({
  page,
}) => {
  await page.goto('/brand/motion');
  const figures = page
    .locator('figure')
    .filter({ has: page.locator('.brand-stable') });
  await expect(figures).toHaveCount(6);
  for (const figure of await figures.all()) {
    const example = figure.locator('.brand-stable');
    const verdict = await figure.getAttribute('data-verdict');
    const still = example.locator('[data-still]');
    const position = () =>
      still.evaluate((el) => {
        const stage = el.closest('.brand-stable')!.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        return [box.left - stage.left, box.top - stage.top].map(Math.round);
      });
    const drawing = figure.locator('.brand-motion-drawing');
    await figure.scrollIntoViewIfNeeded();
    // Each example loops, so compare its rest state with its changed state.
    await expect(drawing).toHaveAttribute('data-turned', 'true');
    const before = await position();
    await expect(drawing).toHaveAttribute('data-on', 'true');
    if (verdict === 'do') expect(await position()).toEqual(before);
    else await expect.poll(position).not.toEqual(before);
  }
});

test('transition examples each run and turn around', async ({ page }) => {
  await page.goto('/brand/motion');
  const figures = page
    .locator('figure')
    .filter({ has: page.locator('.brand-transition') });
  await expect(figures).toHaveCount(14);
  for (const figure of await figures.all()) {
    const drawing = figure.locator('.brand-motion-drawing');
    await figure.scrollIntoViewIfNeeded();
    await expect(drawing).toHaveAttribute('data-turned', 'true');
  }
});

test('reduced motion keeps examples still until played', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/brand/motion');
  const play = page.getByRole('button', { name: 'Play Shape', exact: true });
  await play.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await expect(
    page.locator('[data-kind="shape"] > .brand-motion-drawing')
  ).not.toHaveAttribute('data-on');
});

test('a link within a page scrolls smoothly', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    // Load it fresh: only the hash differs from where the last pass ended.
    await page.goto('about:blank');
    await page.goto('/brand/motion');
    // The list marks a section once scripts are running.
    await expect(page.locator('.brand-nav [aria-current]')).toHaveCount(1);
    // Every position between the start and the section, as the page paints.
    const steps = await page.evaluate(async () => {
      const seen = new Set<number>();
      document
        .querySelector<HTMLAnchorElement>('.brand-nav a[href="#tokens"]')!
        .click();
      const until = performance.now() + 1500;
      while (performance.now() < until) {
        await new Promise(requestAnimationFrame);
        seen.add(Math.round(scrollY));
      }
      return seen.size;
    });
    if (reducedMotion === 'reduce') expect(steps).toBeLessThanOrEqual(2);
    else expect(steps).toBeGreaterThan(5);
    await expect(page.locator('#tokens')).toBeInViewport();
  }
});

test('token graphs keep their height as they load', async ({ browser }) => {
  test.slow();
  for (const width of [1440, 768, 390, 360]) {
    for (const path of ['colors', 'typography', 'motion']) {
      const heights: number[] = [];
      for (const javaScriptEnabled of [false, true]) {
        const context = await browser.newContext({
          javaScriptEnabled,
          viewport: { width, height: 900 },
        });
        const page = await context.newPage();
        let total = 0;
        await page.goto(`/brand/${path}`);
        if (javaScriptEnabled)
          await expect(page.locator('.react-flow__node').first()).toBeVisible();
        // Every graph on the page counts, and Colors has two.
        for (const graph of await page.locator('.brand-graph').all())
          total += (await graph.boundingBox())!.height;
        heights.push(Math.round(total));
        await context.close();
      }
      expect.soft(heights[1], `${path} at ${width}px`).toBe(heights[0]);
    }
  }
});

test('the section list marks the section being read', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/brand/colors');
  const list = page.getByRole('navigation', { name: 'On this page' });
  await expect(list.locator('[aria-current]')).toHaveText('Overview');
  // The list starts level with the first section heading, under the title.
  const top = (selector: string) =>
    page.locator(selector).evaluate((el) => el.getBoundingClientRect().top);
  expect(
    Math.abs((await top('.brand-nav')) - (await top('#overview')))
  ).toBeLessThan(8);
  await page.locator('#key-colors').scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 400);
  await expect(list.locator('[aria-current]')).toHaveText('Key colors');
  // Every row is tall enough to press, on one line, and in view when marked.
  await page.setViewportSize({ width: 1200, height: 500 });
  await page.goto('/brand/motion');
  for (const link of await list.getByRole('link').all()) {
    expect((await link.boundingBox())!.height).toBe(44);
  }
  await page.locator('#tokens').evaluate((el) => el.scrollIntoView());
  await expect(list.locator('[aria-current]')).toHaveText('Tokens');
  await expect(list.locator('[aria-current]')).toBeInViewport({ ratio: 1 });
});

/** Opens a graph menu from its trigger and presses one of its options. */
async function choose(graph: Locator, menu: string, option: string) {
  await graph.getByRole('button', { name: new RegExp(`^${menu}: `) }).click();
  await graph
    .page()
    .locator('.brand-graph-menu:popover-open')
    .getByRole('button', { name: option, exact: true })
    .click();
}

test('the token graph follows a component token down to its value', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/brand/colors');
  const graph = page
    .getByRole('region', { name: 'How the system works' })
    .locator('.brand-graph');
  await expect(
    graph.getByRole('group', { name: 'Color tokens of Button, Primary' })
  ).toBeVisible();
  // Every level is a token: component, role, scheme, palette, then the color.
  for (const token of [
    '--button-primary-container-color',
    '--color-on-primary',
    '--color-on-primary-light',
    '--color-paper-99',
  ])
    await expect(
      graph.getByRole('button', { name: `Copy ${token}`, exact: true })
    ).toBeVisible();
  await choose(graph, 'Variant', 'Tonal');
  await expect(
    graph.getByRole('button', { name: 'Copy --button-tonal-container-color' })
  ).toBeVisible();
  await expect(page.getByText(/hairline/i)).toHaveCount(0);

  await page.setViewportSize({ width: 390, height: 900 });
  await choose(graph, 'Component', 'Card');
  // The card, then under each of two component tokens: a role, two scheme
  // tokens, and two palette tokens, which hold the colors.
  await expect(graph.locator('.react-flow__node')).toHaveCount(13);
  // A value copies on press, like a token name.
  await expect(
    graph.getByRole('button', { name: 'Copy #fbfcf9' }).first()
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test('each token page has a graph for its own kind of token', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [path, token] of [
    ['/brand/typography', '--text-label-large--line-height'],
    ['/brand/shape', '--radius-full'],
    ['/brand/spacing', '--spacing-control-inline'],
    ['/brand/colors', '--shadow-2'],
    ['/brand/motion', '--motion-duration-effects'],
  ]) {
    await page.goto(path);
    await expect(
      page.locator('.brand-graph').getByRole('button', {
        name: `Copy ${token}`,
        exact: true,
      })
    ).toBeVisible();
  }
  // Where the levels fit side by side, pressing a component token marks its
  // path: the token, then the motion token, which holds the value.
  const graph = page.locator('.brand-graph');
  await graph.getByRole('button', { name: /--button-state-easing$/ }).click();
  await expect(graph.locator('.react-flow__node.brand-flow-on')).toHaveCount(2);
  await expect(graph.locator('.react-flow__edge.brand-flow-on')).toHaveCount(1);
});

test('a shadow changes only the component whose token points to it', async ({
  page,
}) => {
  for (const width of [1440, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/brand/colors');
    const picker = page.locator('.brand-shadow-picker');
    const chosen = (name: string) =>
      picker
        .getByRole('group', { name: `Shadow of ${name}` })
        .getByRole('button', { pressed: true });
    await expect(chosen('dialog')).toHaveText('shadow-3');
    await picker.getByRole('button', { name: 'shadow-1', exact: true }).click();
    await expect(chosen('dialog')).toHaveText('shadow-1');
    await choose(picker, 'Component', 'Menu');
    await expect(chosen('menu')).toHaveText('shadow-2');
    await expect(
      picker.getByRole('button', { name: 'Copy --menu-container-shadow' })
    ).toBeVisible();
    // Light and dark each draw their own scheme's shadow.
    const shadows = await picker
      .locator('.brand-float-menu')
      .evaluateAll((menus) =>
        menus.map((menu) => getComputedStyle(menu).boxShadow)
      );
    expect(new Set(shadows).size).toBe(2);
    // Every choice is in view, with none scrolled past the edge.
    // Measured against the group, not the viewport: the group can sit
    // below the fold at 1440x900, which says nothing about clipping.
    const group = picker.getByRole('group', { name: 'Shadow of menu' });
    const edge = (await group.boundingBox())!;
    for (const choice of await group.getByRole('button').all()) {
      const box = (await choice.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(edge.x - 0.5);
      expect(box.x + box.width).toBeLessThanOrEqual(edge.x + edge.width + 0.5);
    }
    await choose(picker, 'Component', 'Dialog');
    await expect(chosen('dialog')).toHaveText('shadow-1');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
  }
});

test('a surface is chosen from buttons, not read from a long list', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/brand/colors');
  const picker = page.locator('.brand-surface-picker');
  await expect(picker.getByRole('button', { pressed: true })).toHaveText(
    'Page'
  );
  await picker.getByRole('button', { name: 'Tray', exact: true }).click();
  await expect(
    picker.getByRole('button', { name: 'Copy surface-container-high' })
  ).toBeVisible();
  await expect(
    picker.getByRole('button', { name: 'Copy on-surface-variant' })
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test('pressing anywhere in a table cell copies its value', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value: string) => {
          document.documentElement.dataset.copied = value;
        },
      },
    });
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/brand/typography');
  const cell = page.locator('.brand-table tbody th').first();
  const box = (await cell.boundingBox())!;
  await cell.click({ position: { x: box.width - 6, y: box.height - 6 } });
  await expect(page.locator('html')).toHaveAttribute(
    'data-copied',
    (await cell.locator('code').textContent())!
  );
});
