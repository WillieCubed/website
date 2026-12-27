import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

import { expectSingleFooterRow } from '../site/footer-row-contract.mts';

const VERBATIM_HAMILTON_TEXT =
  'If you got skin in the game, you stay in the game. But you don’t get to win unless you play in the game. Oh, you get love for it, you get hate for it. You get nothing if you wait for it, wait for it, wait.';
const VERBATIM_HAMILTON_AUTHOR = 'Lin-Manuel Miranda';
const VERBATIM_HAMILTON_WORK = 'Hamilton';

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
      await expect(page.locator('#skin-in-the-game blockquote p')).toHaveText(
        VERBATIM_HAMILTON_TEXT
      );
      await expect(page.locator('#skin-in-the-game .quote-author')).toHaveText(
        VERBATIM_HAMILTON_AUTHOR
      );
      await expect(page.locator('#skin-in-the-game .quote-work')).toHaveText(
        VERBATIM_HAMILTON_WORK
      );
      await expect(
        page.locator('#skin-in-the-game .quote-source')
      ).toContainText('("The Room Where It Happens"), 2015.');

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

test('/quotes works without JavaScript and hides the JS-only copy button', async ({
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
    await expect(page.locator('#skin-in-the-game blockquote p')).toHaveText(
      VERBATIM_HAMILTON_TEXT
    );
    await expect(
      page.locator('#skin-in-the-game a.quote-anchor')
    ).toHaveAttribute('href', '#skin-in-the-game');
    await expect(page.locator('.quote-copy-button')).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test('deep link #skin-in-the-game, copy announcement, 200% zoom, and reduced motion', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/quotes#skin-in-the-game');

  const quote = page.locator('#skin-in-the-game');
  await expect(quote).toBeVisible();
  const topBarBottom = await page
    .locator('.site-top-bar, header, nav[aria-label="Breadcrumb"]')
    .first()
    .evaluate((el) => el.getBoundingClientRect().bottom);
  const quoteTop = await quote.evaluate((el) => el.getBoundingClientRect().top);
  expect(quoteTop).toBeGreaterThanOrEqual(topBarBottom - 4);

  const transitionDuration = await page
    .locator('.quote-anchor')
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(
    transitionDuration.split(',').every((value) => parseFloat(value) <= 0.001)
  ).toBe(true);

  const copyButton = page.locator('#skin-in-the-game .quote-copy-button');
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  await expect(
    page.locator('#skin-in-the-game [role="status"][aria-live="polite"]')
  ).toHaveText('Copied link to quote by Lin-Manuel Miranda.');

  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  const zoomOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(zoomOverflow).toBeLessThanOrEqual(1);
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
  request,
}) => {
  for (const path of [
    '/quotes/opengraph-image',
    '/quotes/og/skin-in-the-game',
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
    const dims = readPngDimensions(Buffer.from(await response.body()));
    expect(dims).toEqual({ width: 1200, height: 630 });
  }

  const missing = await request.get('/quotes/og/does-not-exist');
  expect(missing.status()).toBe(404);
});
