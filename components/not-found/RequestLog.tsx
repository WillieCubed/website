'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import SiteLink from '@/components/link/SiteLink';

import { isParkedPath } from '@/lib/site/navigation';

import { describeArrival } from './arrival';
import { closestPath } from './closest';
import './not-found.css';
import { describeClient, formatClock, responseMs } from './request';

interface RequestLogProps {
  /** Every routed page path, for the closest-match line. */
  paths: string[];
}

function resolveRequest(pathname: string, paths: string[], ready: boolean) {
  const parked = ready && isParkedPath(pathname);
  const match = ready && !parked ? closestPath(pathname, paths) : null;
  return { parked, match };
}

interface Visit {
  /** How the visitor arrived, for the last frame of the trace. */
  origin: string;
  /** When the request was made, as a log timestamp. */
  clock: string;
  /** How long the server took to answer, when this page made a request. */
  ms: number | null;
  /** The browser and system, when the user agent names them. */
  client: string | null;
}

function readVisit(): Visit {
  const load = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  const loadedHere =
    load == null || new URL(load.name).pathname === window.location.pathname;
  const timed = loadedHere && load ? load : null;
  return {
    origin: describeArrival({
      referrer: document.referrer,
      host: window.location.host,
      loadedHere,
    }),
    clock: formatClock(
      new Date(timed ? performance.timeOrigin + timed.requestStart : Date.now())
    ),
    ms: timed ? responseMs(timed) : null,
    client: describeClient(navigator.userAgent),
  };
}

interface RequestLineProps {
  visit: Visit | null;
  pathname: string;
  /** Print order of the access line and the client line. */
  styles: [React.CSSProperties, React.CSSProperties];
}

/** The access-log line and the client that sent the request. */
function RequestLine({ visit, pathname, styles }: RequestLineProps) {
  return (
    <>
      <span
        className="request-log__line"
        style={styles[0]}
        data-ready={!!visit}
      >
        <span className="request-log__dim">{visit?.clock}</span> GET{' '}
        {visit ? pathname : ''} <span className="request-log__status">404</span>
        {visit?.ms != null && (
          <span className="request-log__dim"> {visit.ms}ms</span>
        )}
      </span>
      {visit?.client != null && (
        <span className="request-log__line request-log__dim" style={styles[1]}>
          {visit.client}
        </span>
      )}
    </>
  );
}

/**
 * The failed request printed as a server log, one line at a time. The
 * last frame of the trace is the visitor: where they came from if the
 * browser says, or that they came straight here if it does not.
 */
export default function RequestLog({ paths }: RequestLogProps) {
  const pathname = usePathname() ?? '/';
  const [visit, setVisit] = useState<Visit | null>(null);

  // The referrer, timing, and user agent only exist in the browser, so the
  // request's facts are filled in after hydration and print with the log.
  useEffect(() => {
    setVisit(readVisit());
  }, []);

  // The 404 page is prerendered once, so on the server the pathname is the
  // prerender's own (/_not-found). Everything that depends on the visitor's
  // path waits for the browser, the same as their frame, so the server HTML
  // and the first client render match.
  const ready = visit !== null;
  const { parked, match } = resolveRequest(pathname, paths, ready);

  let line = 0;
  const next = () => ({ '--line': line++ }) as React.CSSProperties;

  return (
    <pre className="request-log">
      <RequestLine
        visit={visit}
        pathname={pathname}
        styles={[next(), next()]}
      />
      <span className="request-log__gap" />
      <span className="request-log__line" style={next()}>
        NotFoundError: no route matched
      </span>
      <span
        className="request-log__line request-log__frame request-log__dim"
        style={next()}
      >
        at match (app/router.ts:404:12)
      </span>
      <span
        className="request-log__line request-log__frame request-log__dim"
        style={next()}
      >
        at resolve (app/router.ts:118:5)
      </span>
      <span
        className="request-log__line request-log__frame request-log__dim"
        style={next()}
        data-ready={ready}
      >
        {visit ? `at you (${visit.origin})` : ' '}
      </span>
      {(parked || match) && <span className="request-log__gap" />}
      {parked && (
        <span className="request-log__line" style={next()}>
          <span className="request-log__status">note</span> This page is being
          rebuilt. It will be back.
        </span>
      )}
      {match && (
        <span className="request-log__line" style={next()}>
          <span className="request-log__dim">Closest match:</span>{' '}
          <SiteLink href={match} className="request-log__link">
            {match}
          </SiteLink>
        </span>
      )}
      <span className="request-log__line" style={next()}>
        <span className="request-log__cursor" aria-hidden="true" />
      </span>
    </pre>
  );
}
