import assert from 'node:assert/strict';
import test from 'node:test';

import {
  formatAttribution,
  getQuoteBySlug,
  getQuotes,
  parseQuotesFile,
} from '@/lib/quotes';

const VERBATIM_HAMILTON_TEXT =
  'If you got skin in the game, you stay in the game. But you don’t get to win unless you play in the game. Oh, you get love for it, you get hate for it. You get nothing if you wait for it, wait for it, wait.';
const VERBATIM_HAMILTON_ATTRIBUTION =
  'Lin-Manuel Miranda, Hamilton ("The Room Where It Happens"), 2015.';

test('seeded Hamilton quote preserves exact verbatim text and attribution', () => {
  const quotes = getQuotes();
  assert.ok(quotes.length >= 1);
  const seeded = getQuoteBySlug('skin-in-the-game');
  assert.ok(seeded);
  assert.equal(seeded.text, VERBATIM_HAMILTON_TEXT);
  assert.equal(seeded.text.includes('\u2019'), true);
  assert.equal(
    formatAttribution(seeded.attribution),
    VERBATIM_HAMILTON_ATTRIBUTION
  );
  assert.equal(seeded.prominence, 'anchor');
});

test('valid multi-tier quote fixtures pass validation', () => {
  const parsed = parseQuotesFile({
    quotes: [
      {
        slug: 'first-anchor',
        prominence: 'anchor',
        text: 'Anchor quote text.',
        attribution: {
          author: 'Author One',
          work: 'Work One',
          context: 'Chapter 1',
          year: 2020,
        },
      },
      {
        slug: 'second-feature',
        prominence: 'feature',
        text: 'Feature quote text.',
        attribution: {
          author: 'Author Two',
          work: 'Work Two',
          year: 2021,
        },
      },
      {
        slug: 'third-aside',
        prominence: 'aside',
        text: 'Aside quote text.',
        attribution: {
          author: 'Author Three',
          work: 'Work Three',
          year: 'c. 350 BCE',
        },
        note: 'Short editorial context.',
      },
    ],
  });
  assert.equal(parsed.length, 3);
  assert.deepEqual(
    parsed.map((quote) => quote.prominence),
    ['anchor', 'feature', 'aside']
  );
  assert.equal(
    formatAttribution(parsed[1].attribution),
    'Author Two, Work Two, 2021.'
  );
});

test('validation rejects missing author, work, year, empty text, duplicate slug, and unknown tier', () => {
  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'no-author',
            prominence: 'anchor',
            text: 'Text',
            attribution: { work: 'Work', year: 2025 },
          },
        ],
      }),
    /author/i
  );

  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'no-work',
            prominence: 'anchor',
            text: 'Text',
            attribution: { author: 'Author', year: 2025 },
          },
        ],
      }),
    /work/i
  );

  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'no-year',
            prominence: 'anchor',
            text: 'Text',
            attribution: { author: 'Author', work: 'Work' },
          },
        ],
      }),
    /year/i
  );

  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'empty-text',
            prominence: 'anchor',
            text: '   ',
            attribution: { author: 'Author', work: 'Work', year: 2025 },
          },
        ],
      }),
    /text/i
  );

  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'same-slug',
            prominence: 'anchor',
            text: 'First',
            attribution: { author: 'Author', work: 'Work', year: 2025 },
          },
          {
            slug: 'same-slug',
            prominence: 'aside',
            text: 'Second',
            attribution: { author: 'Author', work: 'Work', year: 2026 },
          },
        ],
      }),
    /Duplicate quote slug "same-slug"/
  );

  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'bad-tier',
            prominence: 'spotlight',
            text: 'Text',
            attribution: { author: 'Author', work: 'Work', year: 2025 },
          },
        ],
      }),
    /prominence/i
  );

  assert.throws(
    () =>
      parseQuotesFile({
        quotes: [
          {
            slug: 'Bad Slug!',
            prominence: 'anchor',
            text: 'Text',
            attribution: { author: 'Author', work: 'Work', year: 2025 },
          },
        ],
      }),
    /slug/i
  );
});
