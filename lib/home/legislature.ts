/**
 * Nevada's regular session opens on the first Monday in February of each
 * odd-numbered year and runs at most 120 calendar days (Nevada Constitution,
 * article 4, section 2). The homepage counts down to the next opening, then,
 * once a session is under way, to its last day.
 */

const SESSION_DAYS = 120;
const DAY_MS = 86_400_000;

export interface SessionCountdown {
  /** The moment the count reaches zero, with its Pacific offset. */
  deadline: string;
  caption: string;
}

const ymd = (date: Date) => date.toISOString().slice(0, 10);

/** The first Monday in February of a year, as a UTC calendar date. */
function openingDay(year: number): Date {
  const first = new Date(Date.UTC(year, 1, 1));
  const toMonday = (8 - first.getUTCDay()) % 7;
  return new Date(first.getTime() + toMonday * DAY_MS);
}

/** Midnight Pacific at the start of a UTC calendar date. February is PST;
 * the session's end falls in late May or June, which is PDT. */
const pacificMidnight = (date: Date, offset: '-08:00' | '-07:00') =>
  `${ymd(date)}T00:00:00${offset}`;

export function sessionCountdown(now: Date = new Date()): SessionCountdown {
  let year = now.getUTCFullYear();
  if (year % 2 === 0) year -= 1;
  for (; ; year += 2) {
    const opens = openingDay(year);
    const opening = pacificMidnight(opens, '-08:00');
    if (now.getTime() < Date.parse(opening)) {
      return {
        deadline: opening,
        caption: `days until the ${year} session begins`,
      };
    }
    // The count runs out at the end of the session's 120th day.
    const closes = new Date(opens.getTime() + SESSION_DAYS * DAY_MS);
    const closing = pacificMidnight(closes, '-07:00');
    if (now.getTime() < Date.parse(closing)) {
      return {
        deadline: closing,
        caption: `days until the ${year} session ends`,
      };
    }
  }
}

/** Whole days left until a deadline, never below zero. */
export const daysUntil = (deadline: string, now: number = Date.now()) =>
  Math.max(0, Math.ceil((Date.parse(deadline) - now) / DAY_MS));
