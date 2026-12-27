import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

import { expectSingleFooterRow } from '../site/footer-row-contract.mts';

async function expectNoAxeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const summary = violations.map(
    ({ id, impact, nodes }) =>
      `${id} (${impact}): ${nodes.map((node) => node.target.join(' ')).join(', ')}`
  );
  expect(summary).toEqual([]);
}

function readPngDimensions(buffer: Buffer): { width: number; height: number } {
  expect(buffer.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

async function firstQuoteMeta(page: Page) {
  const entry = page.locator('article.quote-entry[id]').first();
  await expect(entry).toBeVisible();
  const slug = await entry.getAttribute('id');
  expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  const text =
    (await entry.locator('blockquote p').textContent())?.trim() ?? '';
  const author =
    (await entry.locator('.quote-author').textContent())?.trim() ?? '';
  const work = (await entry.locator('.quote-work').textContent())?.trim() ?? '';
  const source =
    (await entry.locator('.quote-source').textContent())?.trim() ?? '';
  expect(text.length).toBeGreaterThan(0);
  expect(author.length).toBeGreaterThan(0);
  expect(work.length).toBeGreaterThan(0);
  expect(source.length).toBeGreaterThan(work.length);
  return { slug: slug!, text, author, work, source };
}

for (const mode of ['light', 'dark'] as const) {
  for (const vp of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ] as const) {
    test(`/quotes passes typography, brand, anti-slop, and axe checks on ${vp.name} ${mode}`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ colorScheme: mode });
      const response = await page.goto('/quotes');
      expect(response?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);

      await expect(
        page.getByRole('heading', { level: 1, name: 'Quotes' })
      ).toBeVisible();
      await firstQuoteMeta(page);

      const audit = await page.evaluate(() => {
        const board = document.querySelector<HTMLElement>('.quotes-board');
        if (!board) throw new Error('Missing quotes board root');

        const isVisible = (el: Element) => {
          const style = getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden')
            return false;
          const rect = el.getBoundingClientRect();
          return rect.width > 1 && rect.height > 1;
        };

        const hasDirectText = (el: Element) =>
          [...el.childNodes].some(
            (n) =>
              n.nodeType === Node.TEXT_NODE &&
              (n.textContent ?? '').trim() !== ''
          );

        const describe = (el: Element) => `${el.tagName}.${el.className}`;

        const checkTextNode = (
          el: Element,
          style: CSSStyleDeclaration,
          findings: {
            sub14: string[];
            badFonts: string[];
            uppercaseText: string[];
            pillTags: string[];
          }
        ) => {
          const size = parseFloat(style.fontSize);
          if (size < 14) findings.sub14.push(`${describe(el)}: ${size}px`);
          if (!/Space Grotesk|DM Sans/i.test(style.fontFamily))
            findings.badFonts.push(`${describe(el)}: ${style.fontFamily}`);
          if (style.textTransform === 'uppercase')
            findings.uppercaseText.push(describe(el));
          const isPill =
            parseFloat(style.borderTopLeftRadius) >= 999 &&
            style.borderRadius !== '0px' &&
            !['BUTTON', 'A'].includes(el.tagName);
          if (isPill) findings.pillTags.push(describe(el));
        };

        const checkBoxNode = (
          el: Element,
          style: CSSStyleDeclaration,
          findings: { leftBorders: string[]; bentoCards: string[] }
        ) => {
          const left = parseFloat(style.borderLeftWidth);
          const others = Math.max(
            parseFloat(style.borderTopWidth),
            parseFloat(style.borderRightWidth),
            parseFloat(style.borderBottomWidth)
          );
          if (left >= 2 && left > others)
            findings.leftBorders.push(`${describe(el)}: ${left}px`);
          if (
            style.boxShadow !== 'none' &&
            parseFloat(style.borderTopLeftRadius) >= 8
          )
            findings.bentoCards.push(describe(el));
        };

        const interAnywhere = [...document.querySelectorAll('*')]
          .filter(
            (el) =>
              isVisible(el) &&
              /\bInter\b/i.test(getComputedStyle(el).fontFamily)
          )
          .map((el) => `${el.tagName}: ${getComputedStyle(el).fontFamily}`);

        const findings = {
          sub14: [] as string[],
          badFonts: [] as string[],
          interAnywhere,
          leftBorders: [] as string[],
          bentoCards: [] as string[],
          pillTags: [] as string[],
          uppercaseText: [] as string[],
        };

        for (const el of board.querySelectorAll('*')) {
          if (el.classList.contains('quotes-sr-only') || !isVisible(el))
            continue;
          const style = getComputedStyle(el);
          if (hasDirectText(el)) checkTextNode(el, style, findings);
          checkBoxNode(el, style, findings);
        }

        const themeToggleCount = board.querySelectorAll(
          'button[aria-label*="theme" i], button[aria-label*="dark" i], button[aria-label*="light" i], [data-theme-toggle]'
        ).length;

        return {
          ...findings,
          themeToggleCount,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      });

      expect(audit.sub14).toEqual([]);
      expect(audit.badFonts).toEqual([]);
      expect(audit.interAnywhere).toEqual([]);
      expect(audit.leftBorders).toEqual([]);
      expect(audit.bentoCards).toEqual([]);
      expect(audit.pillTags).toEqual([]);
      expect(audit.uppercaseText).toEqual([]);
      expect(audit.themeToggleCount).toBe(0);
      expect(audit.overflow).toBeLessThanOrEqual(1);

      await expectNoAxeViolations(page);
      await expectSingleFooterRow(page, `/quotes ${vp.name} ${mode}`);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }
}

test('auto prefers-color-scheme switches surface and ink tokens without a toggle', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/quotes');
  const light = await page.evaluate(() => ({
    bg: getComputedStyle(document.body).backgroundColor,
    ink: getComputedStyle(document.body).color,
  }));

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/quotes');
  const dark = await page.evaluate(() => ({
    bg: getComputedStyle(document.body).backgroundColor,
    ink: getComputedStyle(document.body).color,
  }));

  expect(light.bg).not.toBe(dark.bg);
  expect(light.ink).not.toBe(dark.ink);
});

test('/quotes works without JavaScript with a working fragment link button', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    const response = await page.goto('/quotes');
    expect(response?.status()).toBe(200);
    const { slug } = await firstQuoteMeta(page);
    await expect(page.locator(`#${slug} a.quote-link-button`)).toHaveAttribute(
      'href',
      `#${slug}`
    );
  } finally {
    await context.close();
  }
});

test('deep link, copy announcement, 200% zoom, reduced motion, and dedicated quote page', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/quotes');
  const { slug, author, text } = await firstQuoteMeta(page);

  await page.goto(`/quotes#${slug}`);
  const quote = page.locator(`#${slug}`);
  await expect(quote).toBeVisible();
  const topBarBottom = await page
    .locator('.site-top-bar, header, nav[aria-label="Breadcrumb"]')
    .first()
    .evaluate((el) => el.getBoundingClientRect().bottom);
  const quoteTop = await quote.evaluate((el) => el.getBoundingClientRect().top);
  expect(quoteTop).toBeGreaterThanOrEqual(topBarBottom - 4);

  const transitionDuration = await page
    .locator(`#${slug} .quote-link-button`)
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(
    transitionDuration.split(',').every((value) => parseFloat(value) <= 0.001)
  ).toBe(true);

  const copyButton = page.locator(`#${slug} .quote-link-button`);
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  await expect(
    page.locator(`#${slug} [role="status"][aria-live="polite"]`)
  ).toHaveText(`Copied link to quote by ${author}.`);

  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  const zoomOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(zoomOverflow).toBeLessThanOrEqual(1);

  const detailResponse = await page.goto(`/quotes/${slug}`);
  expect(detailResponse?.status()).toBe(200);
  await expect(page.locator(`#${slug} blockquote p`)).toHaveText(text);
  await expect(
    page.getByRole('heading', { level: 1, name: author })
  ).toBeVisible();
  await expectNoAxeViolations(page);

  const missingResponse = await page.goto('/quotes/does-not-exist');
  expect(missingResponse?.status()).toBe(404);
});

test('command palette finds Quotes and navigates to /quotes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto('/');
  await page.waitForFunction(() => {
    const trigger = document.querySelector('.palette-trigger');
    return (
      !!trigger &&
      Object.keys(trigger).some((key) => key.startsWith('__reactProps'))
    );
  });
  await page.keyboard.press('ControlOrMeta+k');
  const dialog = page.getByRole('dialog', { name: 'Command palette' });
  const combobox = dialog.getByRole('combobox');
  await expect(combobox).toBeFocused();
  await combobox.fill('quotes');
  const topOption = dialog.getByRole('option').first();
  await expect(topOption).toContainText('Quotes');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/quotes$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Quotes' })
  ).toBeVisible();
});

test('Quotes Board OG preview routes return 1200x630 PNGs and 404 on unknown slugs', async ({
  page,
  request,
}) => {
  await page.goto('/quotes');
  const { slug } = await firstQuoteMeta(page);

  for (const path of ['/quotes/opengraph-image', `/quotes/og/${slug}`]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
    const dims = readPngDimensions(Buffer.from(await response.body()));
    expect(dims).toEqual({ width: 1200, height: 630 });
  }

  const missing = await request.get('/quotes/og/does-not-exist');
  expect(missing.status()).toBe(404);
});

test('quote attribution source links open in a new tab and match blockquote cite', async ({
  page,
}) => {
  await page.goto('/quotes');
  const { slug } = await firstQuoteMeta(page);
  const indexQuote = page.locator(`#${slug} blockquote`);
  const indexCite = await indexQuote.getAttribute('cite');
  expect(indexCite).toMatch(/^https?:\/\//);
  const indexLink = page.locator(`#${slug} a.quote-source-link`);
  await expect(indexLink).toHaveAttribute('href', indexCite!);
  await expect(indexLink).toHaveAttribute('target', '_blank');

  await page.goto(`/quotes/${slug}`);
  const detailQuote = page.locator(`#${slug} blockquote`);
  await expect(detailQuote).toHaveAttribute('cite', indexCite!);
  const detailLink = page.locator(`#${slug} a.quote-source-link`);
  await expect(detailLink).toHaveAttribute('href', indexCite!);
  await expect(detailLink).toHaveAttribute('target', '_blank');
});

test('/sitemap Browse includes /brand and /quotes while omitting brand subchapters', async ({
  page,
}) => {
  await page.goto('/sitemap');
  const browse = page.locator('section[aria-labelledby="sitemap-browse"]');
  await expect(browse.locator('a[href="/brand"]')).toBeVisible();
  await expect(browse.locator('a[href="/quotes"]')).toBeVisible();
  await expect(browse.locator('a[href="/brand/mark"]')).toHaveCount(0);
  await expect(browse.locator('a[href="/brand/spacing"]')).toHaveCount(0);
});

test('quote typography scales smoothly across viewports and quote mark stays tightly bounded', async ({
  page,
}) => {
  const sizes: Array<{ title: number; mark: number; text: number }> = [];
  for (const vp of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/quotes');
    await page.evaluate(() => document.fonts.ready);
    const measured = await page.evaluate(() => {
      const readSize = (selector: string) => {
        const el = document.querySelector(selector);
        if (!el) throw new Error(`Missing ${selector}`);
        return parseFloat(getComputedStyle(el).fontSize);
      };
      return {
        title: readSize('.quotes-title'),
        mark: readSize('.quote-mark'),
        text: readSize('.quote-entry--anchor .quote-text p'),
      };
    });
    sizes.push(measured);
    if (vp.width === 390) {
      const markBox = await page.locator('.quote-mark').first().boundingBox();
      expect(markBox).not.toBeNull();
      expect(markBox!.width).toBeLessThan(160);
    }
  }

  expect(sizes[1].title).toBeGreaterThan(sizes[0].title);
  expect(sizes[2].title).toBeGreaterThan(sizes[1].title);
  expect(sizes[1].mark).toBeGreaterThan(sizes[0].mark);
  expect(sizes[2].mark).toBeGreaterThan(sizes[1].mark);
  expect(sizes[1].text).toBeGreaterThan(sizes[0].text);
  expect(sizes[2].text).toBeGreaterThan(sizes[1].text);

  const { slug } = await firstQuoteMeta(page);
  await page.locator(`#${slug} a.quote-note-link`).click();
  await expect(page).toHaveURL(new RegExp(`/quotes/${slug}$`));
  await expect(page.locator(`#${slug} .quote-mark`)).toBeVisible();
});
