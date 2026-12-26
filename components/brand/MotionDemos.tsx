'use client';

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

import CopyValue from '@/components/brand/CopyValue';
import Icon from '@/components/icons/Icon';
import Button from '@/components/site/Button';

export interface MotionTiming {
  name: string;
  /** A duration in milliseconds, with its unit. */
  duration: string;
  /** A CSS easing function. */
  easing: string;
}

const timingStyle = (timing: MotionTiming) =>
  ({
    '--demo-duration': timing.duration,
    '--demo-easing': timing.easing,
  }) as CSSProperties;

interface PlayStageProps {
  /** What Play runs, for the button's accessible name. */
  label: string;
  timing: MotionTiming;
  kind?: string;
  /** Milliseconds before the change reverses by itself, for an example of undoing one. */
  turnAfter?: number;
  /** The drawing. Its styles read `data-on` from the element around it. */
  children: ReactNode;
}

/**
 * A drawing with Play in the corner of its stage, as on a video. The drawing
 * stays still until Play is pressed, and each press runs the change the other
 * way.
 */
export function PlayStage({
  label,
  timing,
  kind,
  turnAfter,
  children,
}: PlayStageProps) {
  const [on, setOn] = useState(false);
  const [turned, setTurned] = useState(false);
  const turn = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(turn.current), []);

  const play = () => {
    if (turnAfter === undefined) {
      setOn((value) => !value);
      return;
    }
    clearTimeout(turn.current);
    setOn(true);
    turn.current = setTimeout(() => {
      setOn(false);
      setTurned(true);
    }, turnAfter);
  };

  return (
    <div className="brand-preview brand-motion-stage" data-kind={kind}>
      <div
        className="brand-motion-drawing"
        data-on={on || undefined}
        data-turned={(turned && !on) || undefined}
        style={timingStyle(timing)}
        aria-hidden="true"
      >
        {children}
      </div>
      <Button
        type="button"
        size="extra-small"
        iconOnly
        className="brand-motion-play"
        onClick={play}
      >
        <Icon name="play" size={16} />
        <span className="sr-only">Play {label}</span>
      </Button>
    </div>
  );
}

interface DurationDemoProps {
  timing: MotionTiming;
  /** Which change the stage shows. */
  kind: 'effects' | 'shape' | 'transition' | 'theme';
  title: string;
  use: string;
}

/** One duration, shown on the kind of change it is for. */
export function DurationDemo({ timing, kind, title, use }: DurationDemoProps) {
  return (
    <figure className="brand-asset brand-motion-card">
      <PlayStage label={title} timing={timing} kind={kind}>
        {kind === 'effects' && (
          <span className="brand-motion-button">
            <Icon name="bookmark" size={18} />
            Save
          </span>
        )}
        {kind === 'shape' && (
          <span className="brand-motion-bar">
            <span>Places</span>
            <span className="brand-motion-morph">
              <Icon name="search" size={18} />
              <span>Search places</span>
            </span>
          </span>
        )}
        {kind === 'transition' && (
          <span className="brand-motion-board">
            <span>To do</span>
            <span>Done</span>
            <span className="brand-motion-tile">
              <Icon name="ship" size={18} />
              Book ferry
            </span>
          </span>
        )}
        {kind === 'theme' && (
          <span className="brand-motion-scheme">
            <span>
              Saturday
              <Icon name="sun" size={18} />
              <Icon name="moon" size={18} />
            </span>
            <span>Ferry at 10:40, then lunch.</span>
            <span>
              <Icon name="map-pin" size={16} />
              Directions
            </span>
          </span>
        )}
      </PlayStage>
      <figcaption>
        <h4>{title}</h4>
        <p>{use}</p>
        <div className="brand-motion-controls">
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
  const { x1, y1, x2, y2 } = controlPoints(timing.easing);
  const curve = `M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`;
  return (
    <figure className="brand-asset brand-motion-card">
      <PlayStage label={title} timing={timing} kind="easing">
        <svg viewBox="-4 -4 108 108" className="brand-motion-curve">
          <path d="M0 0V100H100" />
          <path d={curve} />
        </svg>
        <span className="brand-motion-track">
          <span className="brand-motion-dot" />
        </span>
      </PlayStage>
      <figcaption>
        <h4>{title}</h4>
        <p>{use}</p>
        <div className="brand-motion-controls">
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
      <Button type="button" size="small" className="brand-motion-action">
        <Icon name="check" size={18} />
        Save
      </Button>
    </div>
  );
}
