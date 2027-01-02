import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

import {
  AUTHOR_NAME,
  AUTHOR_URL,
  BRAND_EMBED_CSS,
  BRAND_FONTS_STYLESHEET_URL,
  BRAND_FONT_CSP_DOMAINS,
  BRAND_NAME,
  BRAND_TOKENS_CSS,
  FILL_ICONS,
  ICON_SIZES,
  STROKE_ICONS,
  authorHeadHtml,
  authorLinkHtml,
  brandIconSvg,
  buttonClass,
  cubeMarkSvg,
  detectIconSides,
  hasButtonSurface,
  iconStrokeWidth,
  isFilledIcon,
  mcpAppHeadHtml,
  mcpAppResourceCsp,
  resolveIconSize,
} from '../../../packages/brand/src/index.ts';

const ROOT = process.cwd();
const PKG_DIR = join(ROOT, 'packages/brand');

test('@williecubed/brand package exports exist and styles stay in sync with the brand kit', () => {
  execFileSync(join(ROOT, 'node_modules/.bin/tsc'), [
    '-p',
    join(PKG_DIR, 'tsconfig.json'),
  ]);
  const pkg = JSON.parse(
    readFileSync(join(PKG_DIR, 'package.json'), 'utf8')
  ) as {
    name: string;
    exports: Record<string, string | { default: string; types?: string }>;
  };

  assert.equal(pkg.name, '@williecubed/brand');
  for (const target of Object.values(pkg.exports)) {
    const paths =
      typeof target === 'string'
        ? [target]
        : [target.default, ...(target.types ? [target.types] : [])];
    for (const rel of paths) {
      assert.equal(
        existsSync(join(PKG_DIR, rel)),
        true,
        `Missing package export target: ${rel}`
      );
    }
  }

  const kitTokens = readFileSync(
    join(ROOT, 'public/brand/tokens/williecubed.css'),
    'utf8'
  );
  const pkgTokens = readFileSync(join(PKG_DIR, 'styles/tokens.css'), 'utf8');
  assert.equal(pkgTokens, kitTokens);

  const pkgStyles = readFileSync(join(PKG_DIR, 'styles/styles.css'), 'utf8');
  const combined = `${pkgTokens}\n${pkgStyles}`;
  const defined = new Set(
    [...combined.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1])
  );
  const usedStrict = [...pkgStyles.matchAll(/var\((--[a-z0-9-]+)\)/g)].map(
    (m) => m[1]
  );
  const unresolved = [...new Set(usedStrict)].filter(
    (name) => !defined.has(name)
  );
  assert.deepEqual(unresolved, []);
  assert.match(pkgStyles, /\.site-control\s*\{[^}]*text-decoration:\s*none;/);
  assert.match(pkgStyles, /\.site-dialog__header\s*\{/);
  assert.match(pkgStyles, /\.site-dialog__close\s*\{/);
  assert.match(pkgStyles, /\.site-dialog__scroll\s*\{/);
  assert.match(
    pkgStyles,
    /\.site-dialog__footer\s*\{[^}]*border-top:\s*1px solid transparent;[^}]*background:\s*transparent;/
  );
  assert.match(
    pkgStyles,
    /\.site-dialog\[data-scroll-bottom='true'\] \.site-dialog__footer\s*\{/
  );
  assert.match(
    pkgStyles,
    /\.site-dialog\[data-scroll-top='true'\] \[data-site-dialog-chrome='top'\]\s*\{/
  );
  assert.match(
    pkgStyles,
    /\.site-dialog__actions\s*\{[^}]*flex-wrap:\s*nowrap;/
  );
  assert.match(pkgStyles, /\.site-field\s*\{[^}]*align-content:\s*start;/);
  assert.match(
    pkgStyles,
    /\.site-field:has\(> select\)::after\s*\{[^}]*top:\s*calc\(/
  );
  assert.match(pkgStyles, /\.site-notice\s*\{[^}]*--notice-ink:/);
  assert.match(
    pkgStyles,
    /\.site-notice \.site-button-tonal\s*\{[^}]*--button-ink:\s*var\(--notice-ink\);/
  );
});

test('@williecubed/brand helpers emit exact button classes, SVG marks, and author metadata', () => {
  assert.equal(
    buttonClass({ variant: 'primary' }),
    'site-button site-control site-button-primary'
  );
  assert.equal(
    buttonClass({ variant: 'danger' }),
    'site-button site-control site-button-danger'
  );
  assert.equal(
    buttonClass({ variant: 'tonal', iconOnly: true, split: 'start' }, 'extra'),
    'site-button site-control site-button-tonal site-button-icon site-button-split-start extra'
  );
  assert.equal(hasButtonSurface('extra-small'), true);
  assert.equal(hasButtonSurface('small'), true);
  assert.equal(hasButtonSurface('medium'), false);

  const bareSmall = cubeMarkSvg({ size: 'small', tone: 'light' });
  assert.match(bareSmall, /viewBox="0 0 385\.52 415\.92"/);
  assert.match(bareSmall, /stroke-width="35"/);

  const tiled = cubeMarkSvg({ size: 'small', tiled: true });
  assert.match(tiled, /rx="112" fill="#2f6f5e"/);

  const head = authorHeadHtml({
    siteName: 'Willie Metrics',
    siteUrl: 'https://metrics.willie.page/',
    includeJsonLd: true,
  });
  assert.match(head, new RegExp(`<link rel="author" href="${AUTHOR_URL}"`));
  assert.match(head, new RegExp(AUTHOR_NAME));

  const projectLink = authorLinkHtml({ variant: 'project' });
  assert.match(projectLink, /rel="author"/);
  assert.match(projectLink, new RegExp(BRAND_NAME));

  assert.equal(resolveIconSize('xs'), 12);
  assert.equal(resolveIconSize('sm'), 16);
  assert.equal(resolveIconSize('md'), 18);
  assert.equal(resolveIconSize('lg'), 20);
  assert.equal(resolveIconSize('xl'), 24);
  assert.equal(ICON_SIZES.md, 18);
  assert.equal(iconStrokeWidth(12), 2.25);
  assert.equal(iconStrokeWidth(14), 2.25);
  assert.equal(iconStrokeWidth(16), 2);
  assert.equal(isFilledIcon('github'), true);
  assert.equal(isFilledIcon('plus'), false);
  assert.ok('arrow-up-right' in STROKE_ICONS);
  assert.ok('outward' in FILL_ICONS);

  const iconSvg =
    '<svg class="wc-icon" viewBox="0 0 24 24"><path d="M0 0"/></svg>';
  assert.equal(detectIconSides(`${iconSvg} Quick log`), 'start');
  assert.equal(detectIconSides(`Next ${iconSvg}`), 'end');
  assert.equal(detectIconSides(`${iconSvg} Both ${iconSvg}`), 'start end');
  assert.equal(detectIconSides(`${iconSvg}${iconSvg} Share`), 'start');
  assert.equal(detectIconSides(iconSvg), undefined);
  assert.equal(
    detectIconSides('<svg class="site-loading"><circle/></svg> Save'),
    undefined
  );
});

test('@williecubed/brand standalone MCP App helpers stay token-pure and complete', () => {
  const pkgTokens = readFileSync(join(PKG_DIR, 'styles/tokens.css'), 'utf8');
  assert.equal(BRAND_TOKENS_CSS, pkgTokens);

  const defined = new Set(
    [...BRAND_TOKENS_CSS.matchAll(/(--wc-[a-z0-9-]+)\s*:/g)].map((m) => m[1])
  );
  const used = [...BRAND_EMBED_CSS.matchAll(/var\((--wc-[a-z0-9-]+)\)/g)].map(
    (m) => m[1]
  );
  const unresolved = [...new Set(used)].filter((name) => !defined.has(name));
  assert.deepEqual(unresolved, []);

  assert.equal(/#[0-9a-fA-F]{3,8}\b/.test(BRAND_EMBED_CSS), false);
  assert.equal(/text-transform:\s*uppercase/i.test(BRAND_EMBED_CSS), false);

  assert.match(brandIconSvg('check', { size: 'xs' }), /stroke-width="2\.25"/);
  assert.match(
    brandIconSvg('alert-triangle', { size: 'sm' }),
    /stroke-width="2"/
  );
  assert.match(brandIconSvg('pin', { size: 'sm' }), /aria-hidden="true"/);

  const csp = mcpAppResourceCsp({
    siteUrl: 'https://metrics.willie.page/api/mcp',
    extraResourceDomains: ['https://fonts.googleapis.com'],
  });
  assert.deepEqual(csp.resourceDomains, [
    ...BRAND_FONT_CSP_DOMAINS,
    'https://metrics.willie.page',
  ]);

  const head = mcpAppHeadHtml({
    title: 'Metrics <card>',
    siteOrigin: 'https://metrics.willie.page',
    extraCss: '.demo { display: grid; }',
  });
  assert.match(head, /<title>Metrics &lt;card&gt;<\/title>/);
  assert.ok(head.includes(BRAND_FONTS_STYLESHEET_URL));
  assert.match(
    head,
    /https:\/\/metrics\.willie\.page\/fonts\/AtkinsonHyperlegibleNext-Regular\.ttf/
  );
  assert.match(head, /--wc-primary:/);
  assert.match(head, /\.demo \{ display: grid; \}/);
});
