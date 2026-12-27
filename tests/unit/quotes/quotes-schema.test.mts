import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import {
  formatAttribution,
  getQuoteBySlug,
  getQuotes,
  parseQuoteDocument,
} from '@/lib/quotes';

test('content directory loads at least one structurally complete published quote', () => {
  const quotes = getQuotes({ includeDrafts: false });
  assert.ok(quotes.length >= 1);
  const slugs = new Set<string>();
  for (const quote of quotes) {
    assert.match(quote.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(quote.href, `/quotes/${quote.slug}`);
    assert.ok(quote.text.trim().length > 0);
    assert.ok(quote.attribution.author.trim().length > 0);
    assert.ok(quote.attribution.work.trim().length > 0);
    assert.ok(String(quote.attribution.year).trim().length > 0);
    assert.ok(formatAttribution(quote.attribution).endsWith('.'));
    assert.equal(slugs.has(quote.slug), false);
    slugs.add(quote.slug);
    assert.equal(
      getQuoteBySlug(quote.slug, { includeDrafts: false })?.slug,
      quote.slug
    );
  }
});

test('parseQuoteDocument handles all prominence tiers, optional context, and Markdown bodies', () => {
  const anchor = parseQuoteDocument(
    'sample-anchor',
    `---
prominence: anchor
order: 1
quote: >-
  First line of a synthetic test quote.
author: Author One
work: Work One
context: '"Section One"'
year: 2020
---

Short reflection paragraph with a [project link](/projects).
`
  );
  assert.equal(anchor.prominence, 'anchor');
  assert.equal(anchor.href, '/quotes/sample-anchor');
  assert.equal(
    formatAttribution(anchor.attribution),
    'Author One, Work One ("Section One"), 2020.'
  );
  assert.match(anchor.body, /Short reflection paragraph/);

  const feature = parseQuoteDocument(
    'sample-feature',
    `---
prominence: feature
quote: Second synthetic test quote.
author: Author Two
work: Work Two
year: 2021
---
`
  );
  assert.equal(feature.prominence, 'feature');
  assert.equal(feature.body, '');
  assert.equal(
    formatAttribution(feature.attribution),
    'Author Two, Work Two, 2021.'
  );

  const aside = parseQuoteDocument(
    'sample-aside',
    `---
prominence: aside
quote: Third synthetic test quote.
author: Author Three
work: Work Three
year: c. 350 BCE
---
`
  );
  assert.equal(aside.prominence, 'aside');
  assert.equal(aside.attribution.year, 'c. 350 BCE');
});

test('getQuotes sorts by order then slug and excludes drafts unless requested', () => {
  const dir = mkdtempSync(join(tmpdir(), 'quotes-test-'));
  try {
    writeFileSync(
      join(dir, 'later.mdx'),
      `---\nprominence: aside\norder: 20\nquote: Later.\nauthor: A\nwork: W\nyear: 2025\n---\n`
    );
    writeFileSync(
      join(dir, 'alpha.md'),
      `---\nprominence: anchor\norder: 1\nquote: Alpha.\nauthor: A\nwork: W\nyear: 2024\n---\n`
    );
    writeFileSync(
      join(dir, 'draft-item.mdx'),
      `---\nprominence: feature\norder: 0\ndraft: true\nquote: Draft.\nauthor: A\nwork: W\nyear: 2026\n---\n`
    );
    assert.deepEqual(
      getQuotes({ directory: dir, includeDrafts: false }).map((q) => q.slug),
      ['alpha', 'later']
    );
    assert.deepEqual(
      getQuotes({ directory: dir, includeDrafts: true }).map((q) => q.slug),
      ['draft-item', 'alpha', 'later']
    );
    assert.equal(
      getQuoteBySlug('draft-item', { directory: dir, includeDrafts: false }),
      undefined
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('parseQuoteDocument rejects missing fields, empty quote, unknown tier, and invalid slug', () => {
  assert.throws(
    () =>
      parseQuoteDocument(
        'no-author',
        `---\nprominence: anchor\nquote: Text\nwork: W\nyear: 2025\n---\n`
      ),
    /author/i
  );
  assert.throws(
    () =>
      parseQuoteDocument(
        'no-work',
        `---\nprominence: anchor\nquote: Text\nauthor: A\nyear: 2025\n---\n`
      ),
    /work/i
  );
  assert.throws(
    () =>
      parseQuoteDocument(
        'no-year',
        `---\nprominence: anchor\nquote: Text\nauthor: A\nwork: W\n---\n`
      ),
    /year/i
  );
  assert.throws(
    () =>
      parseQuoteDocument(
        'empty-quote',
        `---\nprominence: anchor\nquote: "   "\nauthor: A\nwork: W\nyear: 2025\n---\n`
      ),
    /quote/i
  );
  assert.throws(
    () =>
      parseQuoteDocument(
        'bad-tier',
        `---\nprominence: spotlight\nquote: Text\nauthor: A\nwork: W\nyear: 2025\n---\n`
      ),
    /prominence/i
  );
  assert.throws(
    () =>
      parseQuoteDocument(
        'Bad Slug!',
        `---\nprominence: anchor\nquote: Text\nauthor: A\nwork: W\nyear: 2025\n---\n`
      ),
    /slug/i
  );
});

test('parseQuoteDocument accepts valid http(s) source URLs and rejects invalid or unsafe ones', () => {
  const withSource = parseQuoteDocument(
    'with-source',
    `---\nprominence: anchor\nquote: Text.\nauthor: A\nwork: W\ncontext: '"Part One"'\nsource: https://example.com/source\nyear: 2025\n---\n`
  );
  assert.equal(withSource.attribution.source, 'https://example.com/source');

  const withoutSource = parseQuoteDocument(
    'without-source',
    `---\nprominence: feature\nquote: Text.\nauthor: A\nwork: W\nyear: 2025\n---\n`
  );
  assert.equal(withoutSource.attribution.source, undefined);

  assert.throws(
    () =>
      parseQuoteDocument(
        'js-source',
        `---\nprominence: anchor\nquote: Text.\nauthor: A\nwork: W\nsource: javascript:alert(1)\nyear: 2025\n---\n`
      ),
    /source/i
  );
  assert.throws(
    () =>
      parseQuoteDocument(
        'bad-source',
        `---\nprominence: anchor\nquote: Text.\nauthor: A\nwork: W\nsource: not-a-url\nyear: 2025\n---\n`
      ),
    /source/i
  );
});
