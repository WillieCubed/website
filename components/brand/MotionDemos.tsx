'use client';

import { type CSSProperties, useState } from 'react';

import CopyValue from '@/components/brand/CopyValue';
import Icon from '@/components/icons/Icon';

export interface MotionTiming {
  name: string;
  /** A duration in milliseconds, with its unit. */
  duration: string;
  /** A CSS easing function. */
  easing: string;
}

interface PlayButtonProps {
  label: string;
  onPlay: () => void;
}

export function PlayButton({ label, onPlay }: PlayButtonProps) {
  return (
    <button type="button" className="brand-motion-play" onClick={onPlay}>
      <Icon name="play" size={14} />
      Play
      <span className="sr-only"> {label}</span>
    </button>
  );
}

export const timingStyle = (timing: MotionTiming) =>
  ({
    '--demo-duration': timing.duration,
    '--demo-easing': timing.easing,
  }) as CSSProperties;

interface DurationDemoProps {
  timing: MotionTiming;
  /** Which change the stage shows. */
  kind: 'effects' | 'shape' | 'transition' | 'theme';
  title: string;
  use: string;
}

/**
 * One duration, shown on the kind of change it is for. The stage stays still
 * until Play is pressed, and each press runs the change the other way.
 */
export function DurationDemo({ timing, kind, title, use }: DurationDemoProps) {
  const [on, setOn] = useState(false);
  return (
    <figure className="brand-asset brand-motion-card">
      <div
        className="brand-preview brand-motion-stage"
        data-kind={kind}
        data-on={on || undefined}
        style={timingStyle(timing)}
        aria-hidden="true"
      >
        {kind === 'effects' && (
          <span className="brand-motion-button">Save</span>
        )}
        {kind === 'shape' && (
          <span className="brand-motion-morph">
            <Icon name="search" size={16} />
            <span>Search</span>
          </span>
        )}
        {kind === 'transition' && (
          <span className="brand-motion-track">
            <span className="brand-motion-tile" />
          </span>
        )}
        {kind === 'theme' && (
          <span className="brand-motion-scheme">
            <span>Aa</span>
            <span />
          </span>
        )}
      </div>
      <figcaption>
        <h4>{title}</h4>
        <p>{use}</p>
        <div className="brand-motion-controls">
          <PlayButton label={title} onPlay={() => setOn((value) => !value)} />
          <CopyValue value={timing.duration} />
        </div>
      </figcaption>
    </figure>
  );
}

interface EasingDemoProps {
  timing: MotionTiming;
  title: string;
  use: string;
}

/** The four numbers of a cubic-bezier value. */
function controlPoints(easing: string) {
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = (
    easing.match(/-?\d*\.?\d+/g) ?? []
  ).map(Number);
  return { x1, y1, x2, y2 };
}

/**
 * One easing curve: its graph of progress over time, and a marker that
 * travels with that curve when Play is pressed.
 */
export function EasingDemo({ timing, title, use }: EasingDemoProps) {
  const [on, setOn] = useState(false);
  const { x1, y1, x2, y2 } = controlPoints(timing.easing);
  const curve = `M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`;
  return (
    <figure className="brand-asset brand-motion-card">
      <div
        className="brand-preview brand-motion-stage"
        data-kind="easing"
        data-on={on || undefined}
        style={timingStyle(timing)}
        aria-hidden="true"
      >
        <svg viewBox="-4 -4 108 108" className="brand-motion-curve">
          <path d="M0 0V100H100" />
          <path d={curve} />
        </svg>
        <span className="brand-motion-track">
          <span className="brand-motion-dot" />
        </span>
      </div>
      <figcaption>
        <h4>{title}</h4>
        <p>{use}</p>
        <div className="brand-motion-controls">
          <PlayButton label={title} onPlay={() => setOn((value) => !value)} />
          <CopyValue value={timing.easing} />
        </div>
      </figcaption>
    </figure>
  );
}

const DAYS = ['Weekday', 'Saturday', 'Sunday'];

interface MotionInterfaceProps {
  effects: MotionTiming;
  shape: MotionTiming;
}

/**
 * Working controls that use the durations as an interface would: a
 * selection that slides, a switch, and a button.
 */
export function MotionInterface({ effects, shape }: MotionInterfaceProps) {
  const [day, setDay] = useState(0);
  const [alerts, setAlerts] = useState(false);
  return (
    <div
      className="brand-motion-interface"
      style={
        {
          '--effects-duration': effects.duration,
          '--effects-easing': effects.easing,
          '--shape-duration': shape.duration,
          '--shape-easing': shape.easing,
        } as CSSProperties
      }
    >
      <div
        className="brand-motion-segments"
        role="group"
        aria-label="Service day"
        style={{ '--selected': day } as CSSProperties}
      >
        {DAYS.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={day === index}
            onClick={() => setDay(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={alerts}
        className="brand-motion-switch"
        onClick={() => setAlerts((value) => !value)}
      >
        <span aria-hidden="true" />
        Delay alerts
      </button>
      <button type="button" className="brand-motion-action">
        Save
      </button>
    </div>
  );
}
