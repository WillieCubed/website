import DataTable from '@/components/brand/DataTable';
import { sceneVars } from '@/components/brand/scene';

import { system } from '@/lib/brand/system';

type SpacingRole = (typeof system.spacing)[number]['role'];

const VALUES = new Map<string, string>(
  system.spacing.map((step) => [step.role, step.value])
);

/** A rem value in pixels at the default text size. */
const pixels = (value: string) => `${parseFloat(value) * 16}px`;

interface GapProps {
  role: SpacingRole;
}

/** A gap drawn as a band of its real size, labelled with its role. */
function Gap({ role }: GapProps) {
  const value = VALUES.get(role) ?? '0';
  return (
    <span className="brand-gap" style={{ blockSize: value }}>
      <span>
        {role}, {pixels(value)}
      </span>
    </span>
  );
}

/** Padding roles set the inside of a control or panel. The rest separate. */
const isPadding = (role: string) =>
  role.startsWith('control') || role === 'panel';

export function SpacingScale() {
  return (
    <DataTable
      caption="Spacing tokens"
      noun="roles"
      searchable={false}
      columns={[
        { key: 'role', label: 'Role' },
        { key: 'use', label: 'Use', prose: true },
        { key: 'token', label: 'Token', kind: 'copy' },
        { key: 'size', label: 'Size', kind: 'bar' },
      ]}
      rows={system.spacing.map((step) => ({
        group: isPadding(step.role) ? 'Padding' : 'Spacers',
        values: {
          role: step.role,
          use: step.use,
          token: `--wc-space-${step.role}`,
          size: pixels(step.value),
        },
      }))}
    />
  );
}

/** One card with every gap drawn at its real size. */
export function SpacingExample() {
  return (
    <figure className="brand-asset brand-space-figure">
      <div className="brand-preview">
        <div
          className="brand-space-demo"
          style={sceneVars('light')}
          aria-hidden="true"
        >
          <div className="brand-space-card">
            <p className="brand-scene-meta">Field notes</p>
            <Gap role="related" />
            <p className="brand-scene-title">A city that moves together</p>
            <Gap role="stack" />
            <p>Buses that come every ten minutes change how people plan.</p>
            <Gap role="group" />
            <p className="brand-space-actions">
              <span className="brand-scene-button">Read</span>
              <span className="brand-gap-inline" />
              <span className="brand-scene-button" data-quiet>
                Save
              </span>
            </p>
            <Gap role="section" />
            <p className="brand-scene-title">Route data</p>
          </div>
        </div>
      </div>
      <figcaption>
        <h3>A card with every gap marked</h3>
        <p>
          The band around the card is the panel inset,{' '}
          {pixels(VALUES.get('panel') ?? '0')}. The two buttons sit an inline
          gap apart, {pixels(VALUES.get('inline') ?? '0')}.
        </p>
      </figcaption>
    </figure>
  );
}
