import assert from 'node:assert/strict';
import test from 'node:test';

import { prefersMarkdown } from '@/lib/http/accept-markdown';

test('prefersMarkdown returns true for explicit text/markdown requests', () => {
  assert.equal(prefersMarkdown('text/markdown'), true);
  assert.equal(prefersMarkdown('TEXT/MARKDOWN; charset=utf-8'), true);
  assert.equal(prefersMarkdown('text/markdown, */*;q=0.1'), true);
});

test('prefersMarkdown compares q weights between text/markdown and text/html', () => {
  assert.equal(prefersMarkdown('text/markdown;q=0.9, text/html;q=0.8'), true);
  assert.equal(prefersMarkdown('text/markdown;q=0.9, text/html;q=0.9'), true);
  assert.equal(prefersMarkdown('text/html;q=0.9, text/markdown;q=0.5'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0, text/html;q=0'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0'), false);
});

test('prefersMarkdown rejects empty, wildcard, and browser Accept headers', () => {
  assert.equal(prefersMarkdown(null), false);
  assert.equal(prefersMarkdown(''), false);
  assert.equal(prefersMarkdown('*/*'), false);
  assert.equal(prefersMarkdown('text/*'), false);
  assert.equal(
    prefersMarkdown(
      'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
    ),
    false
  );
});

test('prefersMarkdown ignores malformed quality values', () => {
  assert.equal(prefersMarkdown('text/markdown;q=invalid'), false);
  assert.equal(prefersMarkdown('text/markdown;q=1.5'), false);
  assert.equal(prefersMarkdown('text/markdown;q=-0.1'), false);
});
