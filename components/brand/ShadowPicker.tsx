'use client';

import { type ReactNode, useState } from 'react';

import CopyValue from '@/components/brand/CopyValue';
import GraphMenu from '@/components/brand/GraphMenu';
import Choices from '@/components/site/Choices';

export interface ShadowComponent {
  name: string;
  /** The component's own shadow token. */
  token: string;
  /** The shadow step it points to in the system, or `none`. */
  shadow: string;
  /** Why it points there. */
  text: string;
  /** Whether a scrim covers what is behind it. */
  scrim?: boolean;
  /** The component. It reads its shadow from `--example-shadow`. */
  drawing: ReactNode;
}

interface ShadowPickerProps {
  components: readonly ShadowComponent[];
  /** The names of the shadow steps, from none to the largest. */
  steps: readonly string[];
  /** Each scheme's name with the styles its scene needs. */
  schemes: readonly { name: string; style: React.CSSProperties }[];
}

/**
 * A component beside the shadow its token points to. Pressing another shadow
 * points the token there, which changes that component and nothing else.
 */
export default function ShadowPicker({
  components,
  steps,
  schemes,
}: ShadowPickerProps) {
  const [selected, setSelected] = useState(0);
  const [picks, setPicks] = useState(() =>
    components.map(({ shadow }) => steps.indexOf(shadow))
  );
  const component = components[selected];
  const step = steps[picks[selected]];
  return (
    <figure className="brand-asset brand-color-figure brand-shadow-picker">
      <div className="brand-color-scenes" aria-hidden="true">
        {schemes.map(({ name, style }) => (
          <div
            key={name}
            className="brand-elevation-scene"
            data-scheme={name}
            data-scrim={component.scrim || undefined}
            style={
              {
                ...style,
                '--example-shadow': `var(--scene-shadow-${step})`,
              } as React.CSSProperties
            }
          >
            {component.drawing}
          </div>
        ))}
      </div>
      <figcaption className="brand-shadow-choices">
        <GraphMenu
          label="Component"
          value={selected}
          groups={[
            {
              options: components.map(({ name }, value) => ({
                value,
                label: name,
              })),
            },
          ]}
          onChange={setSelected}
        />
        <p>{component.text}</p>
        <CopyValue value={component.token} />
        <Choices
          kind="filter"
          className="brand-shadow-steps"
          label={`Shadow of ${component.name.toLowerCase()}`}
          options={steps.map((name) => [
            name,
            name === 'none' ? 'None' : `shadow-${name}`,
          ])}
          value={step}
          onChange={(name) =>
            setPicks(
              picks.map((pick, at) =>
                at === selected ? steps.indexOf(name) : pick
              )
            )
          }
        />
      </figcaption>
    </figure>
  );
}
