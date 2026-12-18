'use client';

import { useEffect, useState } from 'react';

import { useHydrated } from '@/lib/dom/hydrated';

/**
 * Curfew's tile picture: its evening landscape filling the tile, with a live
 * clock counting down to the end of the visitor's workday.
 */
export function CurfewScene() {
  return (
    <div className="curfew-scene" data-media="">
      <Landscape />
      <div className="curfew-stage">
        <Clock />
      </div>
    </div>
  );
}

/**
 * The sky, the setting sun, and two ridges of hills. Decoration only. While a
 * mouse is over the tile, the sun and each ridge drift at their own depth.
 */
function Landscape() {
  return (
    <div className="landscape" aria-hidden="true">
      <span className="sun" />
      <svg viewBox="0 0 1200 400" preserveAspectRatio="none">
        <path
          className="far"
          d="M-60 254C140 222 260 238 400 226S640 196 780 214 1040 236 1260 204V400H-60Z"
        />
        <path
          className="near"
          d="M-60 316C180 282 330 300 500 290S800 262 960 280 1120 300 1260 288V400H-60Z"
        />
      </svg>
    </div>
  );
}

/** The workday ends here, in the visitor's own time. */
const END_HOUR = 18;
/** Before this hour, the clock treats the night as still going. */
const MORNING_HOUR = 6;

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * A live clock in the visitor's time zone: a countdown to six before then,
 * and the plain time after it.
 */
function Clock() {
  const hydrated = useHydrated();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [hydrated]);

  if (!now) {
    return (
      <p className="clock">
        <b>6:00 PM</b>
      </p>
    );
  }

  const end = new Date(now);
  end.setHours(END_HOUR, 0, 0, 0);
  const left = Math.floor((end.getTime() - now.getTime()) / 1000);

  if (left > 0 && now.getHours() >= MORNING_HOUR) {
    const h = Math.floor(left / 3600);
    const m = Math.floor((left % 3600) / 60);
    return (
      <p className="clock">
        <b>
          {h}:{pad(m)}:{pad(left % 60)}
        </b>
        <span>until six</span>
      </p>
    );
  }

  const time = now.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  return (
    <p className="clock">
      <b>{time}</b>
      <span>after six</span>
    </p>
  );
}
