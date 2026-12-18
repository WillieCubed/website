'use client';

import { useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';

import { useHydrated } from '@/lib/dom/hydrated';
import type { Slide, SlideVisual } from '@/lib/home/ventures';

import { prefersReducedMotion } from './HomeContext';

/** How long each slide holds before the next one, in milliseconds. */
const HOLD = 6000;

interface SlideShowProps {
  label: string;
  cta: { label: string; href: string };
  slides: Slide[];
}

/**
 * A launch tile's slides over an evening landscape whose sun sets a little
 * further with each slide. They advance on their own while the tile is out of
 * the way, hold while it is pointed at or focused, and never move for a
 * visitor who prefers reduced motion. The link and the controls sit above the
 * tile's cover link, so they work without opening the detail view.
 */
export function SlideShow({ label, cta, slides }: SlideShowProps) {
  const hydrated = useHydrated();
  const root = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const held = useTileHeld(root);
  // Read after hydration so the server and first client render agree.
  const still = hydrated && prefersReducedMotion();

  const playing = hydrated && !still && !paused && !held;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setCurrent((i) => (i + 1) % slides.length),
      HOLD
    );
    return () => window.clearTimeout(timer);
  }, [playing, current, slides.length]);

  return (
    <div
      ref={root}
      className="slideshow"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      data-playing={playing ? '' : undefined}
      style={{ '--dusk': current / (slides.length - 1) } as React.CSSProperties}
    >
      <Landscape />
      {/* Frosts whatever the sun or the hills put behind the words. */}
      <div className="scrim" aria-hidden="true" />
      <div
        className="slides"
        aria-live={playing ? 'off' : 'polite'}
        aria-atomic="false"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className="slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== current}
            data-current={i === current ? '' : undefined}
            data-kind={slide.visual.kind}
          >
            <div className="slide-stage">
              {slide.visual.kind === 'clock' ? (
                <Clock live={i === current} />
              ) : (
                <Visual visual={slide.visual} />
              )}
            </div>
            <div className="slide-text">
              <h3>{slide.title}</h3>
              <p>{slide.text}</p>
            </div>
          </div>
        ))}
      </div>
      <a className="site-control slide-cta" href={cta.href}>
        {cta.label}
        <Icon name="forward" size={20} />
      </a>
      <div className="slide-controls">
        {!still && (
          <button
            type="button"
            className="site-control slide-pause"
            data-control-size="extra-small"
            disabled={!hydrated}
            aria-label={paused ? 'Play slides' : 'Pause slides'}
            onClick={() => setPaused((p) => !p)}
          >
            <span className="site-control__surface">
              <Icon name={paused ? 'play' : 'pause'} size={14} />
            </span>
          </button>
        )}
        <div className="pager" role="group" aria-label="Choose a slide">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              className="site-control"
              disabled={!hydrated}
              aria-label={`Slide ${i + 1}: ${slide.title}`}
              aria-current={i === current}
              onClick={() => setCurrent(i)}
            >
              {/* The current dot fills as its slide's time runs out. */}
              {i === current && playing && <span className="slide-timer" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Whether the visitor is pointing at or focused inside the tile around `root`.
 * The cover link sits over the slides, so this listens on the tile itself.
 */
function useTileHeld(root: React.RefObject<HTMLElement | null>): boolean {
  const [pointed, setPointed] = useState(false);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    const tile = root.current?.closest('.tile');
    if (!tile) return;
    const enter = () => setPointed(true);
    const leave = () => setPointed(false);
    const focusIn = () => setFocused(true);
    const focusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !tile.contains(next)) setFocused(false);
    };
    tile.addEventListener('pointerenter', enter);
    tile.addEventListener('pointerleave', leave);
    tile.addEventListener('focusin', focusIn);
    tile.addEventListener('focusout', focusOut as EventListener);
    return () => {
      tile.removeEventListener('pointerenter', enter);
      tile.removeEventListener('pointerleave', leave);
      tile.removeEventListener('focusin', focusIn);
      tile.removeEventListener('focusout', focusOut as EventListener);
    };
  }, [root]);

  return pointed || focused;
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

/** The workday ends here for the clock slide, in the visitor's own time. */
const END_HOUR = 18;
/** Before this hour, the clock treats the night as still going. */
const MORNING_HOUR = 6;

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * A live clock in the visitor's time zone: a countdown to six before then,
 * and after it, how long ago Curfew would have locked their Mac.
 */
interface ClockProps {
  /** Only the slide on screen keeps its clock ticking. */
  live: boolean;
}

function Clock({ live }: ClockProps) {
  const hydrated = useHydrated();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    if (!hydrated || !live) return;
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [hydrated, live]);

  if (!now) {
    return (
      <p className="scene clock">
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
      <p className="scene clock">
        <b>
          {h}:{pad(m)}:{pad(left % 60)}
        </b>
        <span>until six</span>
      </p>
    );
  }

  // Past six, or before morning: count from the most recent six o'clock.
  const since = left > 0 ? 24 * 3600 - left : -left;
  const hours = Math.floor(since / 3600);
  const time = now.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  return (
    <p className="scene clock">
      <b>{time}</b>
      <span>
        {hours < 1
          ? 'Curfew just locked your Mac.'
          : `Curfew would’ve locked your Mac ${hours} ${hours === 1 ? 'hour' : 'hours'} ago.`}
      </span>
    </p>
  );
}

interface VisualProps {
  visual: SlideVisual;
}

function Visual({ visual }: VisualProps) {
  switch (visual.kind) {
    case 'image':
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="slide-shot"
          src={visual.src}
          width={visual.width}
          height={visual.height}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
        />
      );
    case 'clock':
      return null;
    case 'warnings':
      return (
        <p className="scene notice">
          <b>Curfew</b>
          <span>5 minutes left. Save your work.</span>
        </p>
      );
    case 'assistant':
      return (
        <div className="scene request">
          <p>
            <b>Codex</b> wants 15 more minutes to finish a deploy.
          </p>
          <span className="choices" aria-hidden="true">
            <span>Not tonight</span>
            <span>Allow</span>
          </span>
        </div>
      );
    case 'night':
      return (
        <svg className="scene stars" viewBox="0 0 400 160" aria-hidden="true">
          {[
            [30, 40, 1.6],
            [90, 18, 1.1],
            [150, 60, 1.4],
            [210, 26, 1.8],
            [260, 74, 1.1],
            [320, 34, 1.5],
            [372, 66, 1.2],
            [120, 104, 1],
            [300, 112, 1.3],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </svg>
      );
  }
}
