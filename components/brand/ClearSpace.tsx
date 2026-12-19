import type { CSSProperties } from 'react';

import type { KitUsage } from '@/lib/brand/kit';

/**
 * A logo file inside its clear space, drawn from the kit's own measurements.
 * x is the width of one side face of the cube: a marked line below the cube
 * spans that face, with a guide up to each of its edges. The tinted band
 * is x wide on every side, measured by a marked line on three of them.
 */
interface ClearSpaceProps {
  src: string;
  usage: KitUsage;
}

interface Measure {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** A line with a tick at each end. */
function measurePath({ x1, y1, x2, y2 }: Measure, tick: number) {
  return x1 === x2
    ? `M${x1} ${y1}V${y2}M${x1 - tick} ${y1}h${2 * tick}M${x1 - tick} ${y2}h${2 * tick}`
    : `M${x1} ${y1}H${x2}M${x1} ${y1 - tick}v${2 * tick}M${x2} ${y1 - tick}v${2 * tick}`;
}

export default function ClearSpace({ src, usage }: ClearSpaceProps) {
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
  const tick = x * 0.12;
  // The left face starts at the cube's left edge and is x wide. Its measure
  // sits in the band below, and each guide stops where that edge of the
  // face ends: the outer edge higher up, the inner edge at the cube's foot.
  const face = { left: cube.x, right: cube.x + x };
  const faceY = h + x * 0.42;
  const cubeBottom = cube.y + cube.height;
  const band: Measure[] = [
    { x1: w, y1: h / 2, x2: w + x, y2: h / 2 },
    { x1: w / 2, y1: -x, x2: w / 2, y2: 0 },
    { x1: -x, y1: h / 2, x2: 0, y2: h / 2 },
  ];
  const labels: Array<{ style: CSSProperties; side: string }> = [
    { style: at((face.left + face.right) / 2, faceY + x * 0.26), side: 'face' },
    { style: at(w + x / 2, h / 2), side: 'level' },
    { style: at(w / 2, -x / 2), side: 'upright' },
    { style: at(-x / 2, h / 2), side: 'level' },
  ];

  return (
    <div
      className="brand-clear-space"
      style={
        {
          aspectRatio: `${box.width} / ${box.height}`,
          '--clear-space-ratio': box.width / box.height,
        } as CSSProperties
      }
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
        <path
          className="brand-clear-space-guide"
          d={`M${face.left} ${faceY}V${cubeBottom - cube.height * 0.2}M${face.right} ${faceY}V${cubeBottom - cube.height * 0.03}`}
        />
        <path
          className="brand-clear-space-measure"
          data-face
          d={measurePath(
            { x1: face.left, y1: faceY, x2: face.right, y2: faceY },
            tick
          )}
        />
        {band.map((measure) => (
          <path
            key={`${measure.x1} ${measure.y1}`}
            className="brand-clear-space-measure"
            d={measurePath(measure, tick)}
          />
        ))}
      </svg>
      {labels.map(({ style, side }, i) => (
        <span key={i} style={style} data-side={side} aria-hidden="true">
          x
        </span>
      ))}
    </div>
  );
}
