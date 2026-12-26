'use client';

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

interface ResizeStageProps {
  /** What is being resized, for the handle's accessible name. */
  label: string;
  /** The smallest width the example can show, in its own pixels. */
  min: number;
  /** The widest. A stage narrower than this draws the example to scale. */
  max: number;
  /** Fit the whole range into the stage by scaling, or stop at its edge. */
  scaled?: boolean;
  /** The form the component takes at a width, in a few words. */
  describe: (width: number) => string;
  /** Draws the component at a width. `scale` is screen pixels per pixel. */
  children: (width: number, scale: number) => ReactNode;
}

/**
 * A container whose width the reader sets. The handle on its edge is a
 * native range input, so it works with a pointer, touch, and the arrow keys.
 */
export default function ResizeStage({
  label,
  min,
  max,
  scaled = false,
  describe,
  children,
}: ResizeStageProps) {
  const area = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const [chosen, setChosen] = useState<number>();

  useEffect(() => {
    const element = area.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setAvailable(element.clientWidth);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const measured = available > 0;
  const scale = scaled && measured ? Math.min(1, available / max) : 1;
  const widest = measured ? Math.min(max, Math.floor(available / scale)) : max;
  const width = Math.max(min, Math.min(chosen ?? widest, widest));
  const form = describe(width);
  return (
    <div
      ref={area}
      className="brand-resize"
      style={
        {
          '--resize-min': `${min * scale}px`,
          '--resize-max': `${widest * scale}px`,
        } as CSSProperties
      }
    >
      <div className="brand-resize-box">
        <div
          className="brand-resize-frame"
          style={{ width: measured ? width * scale : '100%' }}
          aria-hidden="true"
        >
          {children(width, scale)}
        </div>
        <input
          type="range"
          className="brand-resize-handle"
          aria-label={`Width of ${label}`}
          aria-valuetext={`${width} pixels. ${form}`}
          min={min}
          max={widest}
          value={width}
          onChange={(event) => setChosen(Number(event.target.value))}
        />
      </div>
      <p className="brand-resize-readout" aria-hidden="true">
        <span>{width}px</span>
        {form}
      </p>
    </div>
  );
}
