import { type Locator, type Page, expect, test } from '@playwright/test';

async function contentEdges(frame: Locator) {
  return frame.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      left: box.left + parseFloat(style.paddingLeft),
      right: box.right - parseFloat(style.paddingRight),
    };
  });
}

/** The footer's frame: never narrower than the wide frame on wide windows. */
async function surfaceEdges(page: Page) {
  return page.evaluate(() => {
    const probe = document.createElement('div');
    probe.style.cssText =
      'width: calc(100% - 2 * var(--sheet-side, 0px)); max-width: var(--surface-frame-max); margin-inline: auto; padding-inline: var(--page-frame-gutter); box-sizing: border-box; height: 0;';
    document.body.append(probe);
    const box = probe.getBoundingClientRect();
    const style = getComputedStyle(probe);
    const edges = {
      left: box.left + parseFloat(style.paddingLeft),
      right: box.right - parseFloat(style.paddingRight),
    };
    probe.remove();
    return edges;
  });
}

/** The footer sits on the surface frame, centered on the page's column. */
function expectFooterFrame(
  main: { left: number; right: number },
  footer: { left: number; right: number },
  surface: { left: number; right: number },
  label: string
) {
  expect(
    Math.abs(footer.left - surface.left),
    `${label} footer left`
  ).toBeLessThan(1);
  expect(
    Math.abs(footer.right - surface.right),
    `${label} footer right`
  ).toBeLessThan(1);
  expect(
    Math.abs(main.left + main.right - footer.left - footer.right),
    `${label} shared center`
  ).toBeLessThan(2);
  expect(
    main.left,
    `${label} page inside the footer frame`
  ).toBeGreaterThanOrEqual(footer.left - 1);
  expect(main.right).toBeLessThanOrEqual(footer.right + 1);
}

for (const width of [390, 1440, 1920]) {
  test(`header, page, and footer share a responsive frame at ${width}px`, async ({
    page,
  }, info) => {
    await page.setViewportSize({ width, height: width < 840 ? 844 : 1000 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const route of ['/', '/status', '/colophon', '/brand', '/search']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const main = page.locator(route === '/' ? '.home .shell' : '#main');
      const header = page.locator('header[data-column]').first();
      const brand = page.locator('.site-footer__brand');
      await expect(page.locator('html')).toHaveAttribute(
        'data-footer-motion',
        ''
      );
      const initial = await contentEdges(main);
      const before = await contentEdges(brand);
      expectFooterFrame(
        initial,
        before,
        await surfaceEdges(page),
        `${route}: initial`
      );
      if (route !== '/') {
        const top = await contentEdges(header);
        expect(
          Math.abs(top.left - initial.left),
          `${route}: header left`
        ).toBeLessThan(1);
        expect(
          Math.abs(top.right - initial.right),
          `${route}: header right`
        ).toBeLessThan(1);
      }
      const font = await page
        .locator('h1')
        .first()
        .evaluate((node) => getComputedStyle(node).fontSize);
      for (let i = 0; i < 4; i++) {
        await page.evaluate(async () => {
          document.documentElement.style.scrollSnapType = 'none';
          window.scrollTo(0, document.documentElement.scrollHeight);
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
        });
      }
      await expect(page.locator('html')).toHaveAttribute(
        'data-footer-sheet',
        ''
      );
      const sheet = await page.locator('body > .grow').boundingBox();
      const stationary =
        (await page.locator('html').getAttribute('data-footer-static')) !==
        null;
      if (!stationary) expect(sheet!.x).toBeGreaterThan(0);
      // TEMP diagnostic for a CI-only failure; removed after.
      console.log(
        'FRAME-DIAG',
        route,
        width,
        JSON.stringify(
          await page.evaluate(() => {
            const r = document.documentElement;
            const s = getComputedStyle(r);
            const m = document.querySelector<HTMLElement>('#main');
            const f = document.querySelector<HTMLElement>('footer');
            return {
              sy: scrollY,
              sh: r.scrollHeight,
              ih: innerHeight,
              fp: s.getPropertyValue('--footer-p'),
              sp: s.getPropertyValue('--sheet-p'),
              fh: f?.offsetHeight,
              mainSW: m?.scrollWidth,
              mainCW: m?.clientWidth,
              docSW: r.scrollWidth,
              attrs: r.getAttributeNames().join(' '),
            };
          })
        )
      );
      const end = await contentEdges(main);
      const footer = await contentEdges(brand);
      expectFooterFrame(
        end,
        footer,
        await surfaceEdges(page),
        `${route}: expanded`
      );
      expect(end.left).toBeGreaterThanOrEqual(sheet!.x);
      expect(end.right).toBeLessThanOrEqual(sheet!.x + sheet!.width);
      if (width === 390 && !stationary) {
        // Long pages can still be finishing the sheet's lift here.
        await expect
          .poll(
            async () => {
              const settled = await contentEdges(main);
              return (
                settled.left > initial.left + 6 &&
                settled.right < initial.right - 6
              );
            },
            { message: `${route}: content moves with the sheet` }
          )
          .toBe(true);
      }
      expect(
        await page
          .locator('h1')
          .first()
          .evaluate((node) => getComputedStyle(node).fontSize)
      ).toBe(font);
      await expect(page.locator('body > .grow')).toHaveCSS('scale', 'none');
      await page.screenshot({
        path: info.outputPath(`frame-${route.slice(1) || 'home'}-${width}.png`),
      });
    }
  });
}

for (const width of [390, 1440]) {
  test(`shared page frame aligns without JavaScript at ${width}px`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled: false,
      viewport: { width, height: 1000 },
    });
    const page = await context.newPage();
    for (const route of ['/status', '/colophon', '/brand', '/search']) {
      await page.goto(route);
      await page.screenshot();
      const main = await contentEdges(page.locator('#main'));
      const header = await contentEdges(
        page.locator('header[data-column]').first()
      );
      const footer = await contentEdges(page.locator('.site-footer__brand'));
      expect(Math.abs(main.left - header.left), route).toBeLessThan(1);
      expect(Math.abs(main.right - header.right), route).toBeLessThan(1);
      expectFooterFrame(main, footer, await surfaceEdges(page), route);
    }
    await context.close();
  });
}

test('active frame follows client navigation rather than retained hidden pages', async ({
  page,
}) => {
  await page.goto('/search');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-page-column', 'reading');
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: 'Willie Chalmers III' })
    .click();
  await expect(page).toHaveURL('/');
  await expect(root).toHaveAttribute('data-page-column', 'home');
  await page
    .locator('.site-footer__pages')
    .getByRole('link', { name: 'Colophon', exact: true })
    .click();
  await expect(page).toHaveURL('/colophon');
  await expect(root).toHaveAttribute('data-page-column', 'content');
  const main = await contentEdges(page.locator('#main'));
  const footer = await contentEdges(page.locator('.site-footer__brand'));
  expectFooterFrame(main, footer, await surfaceEdges(page), '/colophon');
});
