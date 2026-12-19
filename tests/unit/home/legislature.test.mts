import assert from 'node:assert/strict';
import test from 'node:test';

import { daysUntil, sessionCountdown } from '@/lib/home/legislature';

test('before the 2027 session, it counts to the opening day', () => {
  const now = new Date('2026-12-18T14:00:00-08:00');
  const { deadline, caption } = sessionCountdown(now);
  assert.equal(deadline, '2027-02-01T00:00:00-08:00');
  assert.equal(caption, 'days until the 2027 session begins');
  assert.equal(daysUntil(deadline, now.getTime()), 45);
});

test('during the session, it counts to the end of day 120', () => {
  const now = new Date('2027-03-10T09:00:00-08:00');
  const { deadline, caption } = sessionCountdown(now);
  // February 1 plus 120 days: the session's last day is May 31.
  assert.equal(deadline, '2027-06-01T00:00:00-07:00');
  assert.equal(caption, 'days until the 2027 session ends');
});

test('after the session ends, it counts to the next one', () => {
  const now = new Date('2027-06-02T12:00:00-07:00');
  const { deadline, caption } = sessionCountdown(now);
  // The first Monday in February 2029 is February 5.
  assert.equal(deadline, '2029-02-05T00:00:00-08:00');
  assert.equal(caption, 'days until the 2029 session begins');
});
