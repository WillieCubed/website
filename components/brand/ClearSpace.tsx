import type { CSSProperties } from 'react';

import type { KitUsage } from '@/lib/brand/kit';

/**
 * A logo file inside its clear space, drawn from the kit's own measurements.
 * The tinted band is x wide on every side, measured by a marked line on
 * three of them. Four x squares stand beside the
 * cube to show that x is a quarter of its height, and in a lockup the gap
 * between cube and name is marked as the same x.
 */
interface ClearSpaceProps {
  src: string;
  usage: KitUsage;
  /** Mark the lockup's cube-to-name gap as x. */
  gap?: boolean;
}

export default function ClearSpace({
  src,
  usage,
  gap = false,
}: ClearSpaceProps) {
  const { width: w, height: h, cube, clearSpace } = usage;
  if (!cube || !clearSpace) return null;
  const { x } = clearSpace;
  // A sliver past the band, so its dashed edge isn't clipped.
  const margin = x * 0.06;
  const box = {
    x: -x - margin,
    y: -x - margin,
    width: w + 2 * (x + margin),
    height: h + 2 * (x + margin),
  };
  // Labels are HTML over the drawing, so they keep one size however far the
  // drawing scales.
  const at = (px: number, py: number): CSSProperties => ({
    left: `${((px - box.x) / box.width) * 100}%`,
    top: `${((py - box.y) / box.height) * 100}%`,
  });
  const units = [0, 1, 2, 3].map((i) => cube.y + i * x);
  const gapLeft = cube.x + cube.width;
  // A measuring mark across the band on three sides: a line with a tick
  // at each end, and its x beside it.
  const tick = x * 0.16;
  const measures = [
    { x1: w / 2, y1: -x, x2: w / 2, y2: 0 },
    { x1: w / 2, y1: h, x2: w / 2, y2: h + x },
    { x1: w, y1: h / 2, x2: w + x, y2: h / 2 },
  ];
  const labels: Array<{ style: CSSProperties; side: string }> = [
    { style: at(w / 2, -x / 2), side: 'upright' },
    { style: at(w / 2, h + x / 2), side: 'upright' },
    { style: at(w + x / 2, h / 2), side: 'level' },
    ...units.map((y) => ({ style: at(-x / 2, y + x / 2), side: 'unit' })),
    ...(gap
      ? [
          {
            style: at(gapLeft + x / 2, cube.y + cube.height / 2),
            side: 'unit',
          },
        ]
      : []),
  ];

  return (
    <div
      className="brand-clear-space"
      style={{ aspectRatio: `${box.width} / ${box.height}` }}
    >
      <svg
        viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
        aria-hidden="true"
      >
        <rect
          className="brand-clear-space-zone"
          x={-x}
          y={-x}
          width={w + 2 * x}
          height={h + 2 * x}
        />
        <image href={src} x={0} y={0} width={w} height={h} />
        {units.map((y) => (
          <rect
            key={y}
            className="brand-clear-space-unit"
            x={-x}
            y={y}
            width={x}
            height={x}
          />
        ))}
        {gap && (
          <rect
            className="brand-clear-space-unit"
            x={gapLeft}
            y={cube.y}
            width={x}
            height={cube.height}
          />
        )}
        {measures.map(({ x1, y1, x2, y2 }) => {
          const upright = x1 === x2;
          return (
            <path
              key={`${x1} ${y1}`}
              className="brand-clear-space-measure"
              d={
                upright
                  ? `M${x1} ${y1}V${y2}M${x1 - tick} ${y1}h${2 * tick}M${x1 - tick} ${y2}h${2 * tick}`
                  : `M${x1} ${y1}H${x2}M${x1} ${y1 - tick}v${2 * tick}M${x2} ${y1 - tick}v${2 * tick}`
              }
            />
          );
        })}
      </svg>
      {labels.map(({ style, side }, i) => (
        <span key={i} style={style} data-side={side} aria-hidden="true">
          x
        </span>
      ))}
    </div>
  );
}
