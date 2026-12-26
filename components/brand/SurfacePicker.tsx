'use client';

import { useState } from 'react';

import CopyValue from '@/components/brand/CopyValue';
import Icon from '@/components/icons/Icon';

export interface SurfaceChoice {
  name: string;
  /** When to use the surface. */
  text: string;
  /** The surface role, and the text role made for it. */
  fill: string;
  on: string;
  /** Literal fill and text colors in each scheme, for the preview. */
  light: { fill: string; on: string };
  dark: { fill: string; on: string };
}

interface SurfacePickerProps {
  surfaces: readonly SurfaceChoice[];
}

/**
 * Every surface role with a swatch of its color. Pressing one shows when
 * to use it, its tokens, and how text looks on it in light and in dark.
 */
export default function SurfacePicker({ surfaces }: SurfacePickerProps) {
  const [selected, setSelected] = useState(0);
  const surface = surfaces[selected];
  return (
    <div className="brand-surface-picker">
      <div className="brand-surface-picks" role="group" aria-label="Surface">
        {surfaces.map((choice, index) => (
          <button
            key={choice.fill}
            type="button"
            aria-pressed={index === selected}
            className="site-control"
            onClick={() => setSelected(index)}
          >
            <span
              className="brand-surface-swatch"
              style={{ background: `var(--color-${choice.fill})` }}
              aria-hidden="true"
            />
            {choice.name}
            {index === selected && <Icon name="check" size={16} />}
          </button>
        ))}
      </div>
      <div className="brand-surface-detail" aria-live="polite">
        <h4>{surface.name}</h4>
        <p>{surface.text}</p>
        <dl>
          <div>
            <dt>Surface</dt>
            <dd>
              <CopyValue value={surface.fill} />
            </dd>
          </div>
          <div>
            <dt>Text on it</dt>
            <dd>
              <CopyValue value={surface.on} />
            </dd>
          </div>
        </dl>
        <div className="brand-surface-previews">
          {(['light', 'dark'] as const).map((scheme) => (
            <p
              key={scheme}
              style={{
                background: surface[scheme].fill,
                color: surface[scheme].on,
              }}
            >
              {scheme === 'light' ? 'Light' : 'Dark'}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
