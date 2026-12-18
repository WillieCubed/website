/**
 * The facts the 404 log prints about the request itself, so the log reads
 * as a real one: when it arrived, how long the server took, and what sent it.
 */

/** A log timestamp in the visitor's own time zone: 18:21:30.412. */
export function formatClock(time: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(time.getHours())}:${two(time.getMinutes())}:${two(
    time.getSeconds()
  )}.${String(time.getMilliseconds()).padStart(3, '0')}`;
}

/**
 * How long the server took to answer the document request, in whole
 * milliseconds, or null when this page was not loaded by its own request
 * (in-site navigation) or the browser withheld the timing.
 */
export interface DocumentTiming {
  /** When the browser sent the request, from the time origin. */
  requestStart: number;
  /** When the first byte of the response arrived. */
  responseStart: number;
}

export function responseMs(entry: DocumentTiming): number | null {
  const ms = Math.round(entry.responseStart - entry.requestStart);
  return entry.requestStart > 0 && ms >= 0 ? ms : null;
}

const BROWSERS: [RegExp, string][] = [
  [/Edg(?:e|A|iOS)?\/(\d+)/, 'Edge'],
  [/OPR\/(\d+)/, 'Opera'],
  [/(?:Firefox|FxiOS)\/(\d+)/, 'Firefox'],
  [/(?:CriOS|Chrome)\/(\d+)/, 'Chrome'],
  [/Version\/(\d+)[\d.]* (?:Mobile\/\S+ )?Safari\//, 'Safari'],
];

const SYSTEMS: [RegExp, string][] = [
  [/iPhone/, 'iOS'],
  [/iPad/, 'iPadOS'],
  [/Android/, 'Android'],
  [/CrOS/, 'ChromeOS'],
  [/Mac OS X/, 'macOS'],
  [/Windows/, 'Windows'],
  [/Linux/, 'Linux'],
];

/**
 * The browser and system a user agent names, as a log would show them:
 * "Safari 18 · macOS". Null when neither is recognised.
 */
export function describeClient(userAgent: string): string | null {
  const browser = BROWSERS.flatMap(([pattern, name]) => {
    const found = pattern.exec(userAgent);
    return found ? [`${name} ${found[1]}`] : [];
  })[0];
  const system = SYSTEMS.find(([pattern]) => pattern.test(userAgent))?.[1];
  const parts = [browser, system].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : null;
}
