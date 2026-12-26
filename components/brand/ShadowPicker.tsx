'use client';

import { type ReactNode, useState } from 'react';

import CopyValue from '@/components/brand/CopyValue';
import GraphMenu from '@/components/brand/GraphMenu';
import Icon from '@/components/icons/Icon';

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

interface ChoicesProps {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (index: number) => void;
}

function Choices({ label, options, value, onChange }: ChoicesProps) {
  return (
    <div className="brand-table-groups" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={index === value}
          onClick={() => onChange(index)}
        >
          {index === value && <Icon name="check" size={14} />}
          {option}
        </button>
      ))}
    </div>
  );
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
          label={`Shadow of ${component.name.toLowerCase()}`}
          options={steps.map((name) =>
            name === 'none' ? 'None' : `shadow-${name}`
          )}
          value={picks[selected]}
          onChange={(index) =>
            setPicks(picks.map((pick, at) => (at === selected ? index : pick)))
          }
        />
      </figcaption>
    </figure>
  );
}
