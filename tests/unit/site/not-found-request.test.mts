import assert from 'node:assert/strict';
import test from 'node:test';

import {
  describeClient,
  formatClock,
  responseMs,
} from '@/components/not-found/request';

test('prints a log timestamp to the millisecond', () => {
  assert.equal(formatClock(new Date(2026, 11, 18, 8, 4, 9, 7)), '08:04:09.007');
});

test('measures the server response for a loaded document', () => {
  assert.equal(responseMs({ requestStart: 12.2, responseStart: 50.4 }), 38);
});

test('prints no response time without a document request', () => {
  assert.equal(responseMs({ requestStart: 0, responseStart: 0 }), null);
});

test('names common browsers and systems', () => {
  const cases: [string, string][] = [
    [
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15',
      'Safari 18 · macOS',
    ],
    [
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1',
      'Safari 18 · iOS',
    ],
    [
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
      'Edge 131 · Windows',
    ],
    [
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
      'Chrome 131 · Android',
    ],
    [
      'Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0',
      'Firefox 133 · Linux',
    ],
  ];
  for (const [agent, expected] of cases) {
    assert.equal(describeClient(agent), expected);
  }
});

test('prints nothing for an unknown client', () => {
  assert.equal(describeClient('curl/8.5.0'), null);
});
