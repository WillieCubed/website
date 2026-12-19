'use client';

import { type CSSProperties, useState } from 'react';

import CopyValue from '@/components/brand/CopyValue';

export interface GraphRole {
  token: string;
  light: string;
  dark: string;
}

export interface GraphComponent {
  name: string;
  roles: GraphRole[];
}

interface ColorGraphProps {
  components: GraphComponent[];
  /** How the roles move to the selected component, from the motion tokens. */
  motion: { duration: string; easing: string };
}

/** The height of one row plus the gap under it, in pixels. */
const PITCH = 36;
/** The width of the drawing that joins a component to its roles. */
const JOIN = 72;

/**
 * The path a color takes: a component names roles, and each role resolves to
 * one literal color per scheme. Selecting a component draws its branch.
 */
export default function ColorGraph({ components, motion }: ColorGraphProps) {
  const [selected, setSelected] = useState(0);
  const { name, roles } = components[selected];
  // The roles sit level with their component, as far as the list allows.
  const first = Math.min(
    Math.max(Math.round(selected - (roles.length - 1) / 2), 0),
    components.length - roles.length
  );
  const center = (row: number) => row * PITCH + (PITCH - 4) / 2;
  const from = center(selected);

  return (
    <div
      className="brand-graph"
      style={
        {
          '--graph-pitch': `${PITCH}px`,
          '--graph-join': `${JOIN}px`,
          '--graph-rows': components.length,
          '--graph-first': first,
          '--graph-duration': motion.duration,
          '--graph-easing': motion.easing,
        } as CSSProperties
      }
    >
      <div className="brand-graph-level">
        <p id="graph-components">Component</p>
        <ul aria-labelledby="graph-components">
          {components.map((component, index) => (
            <li key={component.name}>
              <button
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                {component.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <svg
        className="brand-graph-join"
        viewBox={`0 0 ${JOIN} ${components.length * PITCH}`}
        aria-hidden="true"
      >
        {roles.map((role, index) => {
          const to = center(first + index);
          return (
            <path
              key={role.token}
              d={`M0 ${from}C${JOIN / 2} ${from} ${JOIN / 2} ${to} ${JOIN} ${to}`}
            />
          );
        })}
      </svg>
      <div className="brand-graph-level brand-graph-branch">
        <div className="brand-graph-heads" aria-hidden="true">
          <p>Role</p>
          <p>Light</p>
          <p>Dark</p>
        </div>
        <ul aria-live="polite" aria-label={`Roles and colors of ${name}`}>
          {roles.map((role) => (
            <li key={role.token}>
              <CopyValue value={role.token} />
              <span className="brand-graph-link" aria-hidden="true" />
              {(['light', 'dark'] as const).map((scheme) => (
                <span key={scheme} className="brand-graph-value">
                  <span
                    className="brand-graph-swatch"
                    style={{ background: role[scheme] }}
                    aria-hidden="true"
                  />
                  <span className="brand-graph-scheme">
                    {scheme === 'light' ? 'Light' : 'Dark'}
                  </span>
                  <CopyValue value={role[scheme]} />
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
