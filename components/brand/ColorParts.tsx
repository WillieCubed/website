import type { CSSProperties } from 'react';

import ColorGraph from '@/components/brand/ColorGraph';
import CopyHex from '@/components/brand/CopyHex';
import DataTable from '@/components/brand/DataTable';

import { kit } from '@/lib/brand/kit';
import { system } from '@/lib/brand/system';

const pair = (light: string, dark: string) => `light-dark(${light}, ${dark})`;

const motionToken = (kind: 'duration' | 'easing', name: string) => {
  const token = system.motion[kind].find((entry) => entry.name === name);
  if (!token) throw new Error(`The brand system has no ${name} ${kind}`);
  return token.value;
};

/** From a component, to the roles it uses, to each role's literal colors. */
export function ColorPath() {
  return (
    <ColorGraph
      components={system.components.map(({ name, roles }) => ({
        name,
        roles: roles.map((token) => ({
          token,
          light:
            system.schemes.light[token as keyof typeof system.schemes.light],
          dark: system.schemes.dark[token as keyof typeof system.schemes.dark],
        })),
      }))}
      motion={{
        duration: motionToken('duration', 'shape'),
        easing: motionToken('easing', 'standard'),
      }}
    />
  );
}

export function ColorPalette() {
  return (
    <ul className="brand-swatches">
      {kit.colors.map((color) => (
        <li key={color.key} className="brand-swatch">
          <span className="brand-chip" style={{ backgroundColor: color.hex }} />
          <h4>{color.name}</h4>
          <CopyHex name={color.name} value={color.hex} />
          <p>{color.role}</p>
        </li>
      ))}
    </ul>
  );
}

export function ColorRoles() {
  return (
    <>
      {system.roleGroups.map((group) => (
        <div key={group.name} className="brand-roles">
          <h4>{group.name}</h4>
          <ul>
            {group.pairs.map((role) => (
              <li key={role.fill}>
                <span
                  className="brand-role-fill"
                  style={
                    {
                      background: pair(role.light, role.dark),
                      color: `var(--color-${role.text})`,
                    } as CSSProperties
                  }
                >
                  Aa
                </span>
                <h5>{role.label}</h5>
                <p>{role.use}</p>
                <code>{role.fill}</code>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="brand-roles">
        <h4>Outlines</h4>
        <ul>
          {system.lines.map((line) => (
            <li key={line.name}>
              <span className="brand-role-fill brand-role-line">
                <span
                  style={{ borderColor: pair(line.light, line.dark) }}
                  aria-hidden="true"
                />
              </span>
              <h5>{line.label}</h5>
              <p>{line.use}</p>
              <code>{line.name}</code>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function ColorCharts() {
  return (
    <ul className="brand-chart-colors">
      {system.chart.map((color) => (
        <li key={color.key}>
          <span style={{ background: pair(color.light, color.dark) }} />
          <h4>{color.label}</h4>
          <code>{color.key}</code>
        </li>
      ))}
    </ul>
  );
}

export function ColorTokens() {
  return (
    <>
      <DataTable
        caption="Key color values"
        noun="colors"
        searchable={false}
        columns={[
          { key: 'name', label: 'Color' },
          { key: 'hex', label: 'Hex', kind: 'hex' },
          { key: 'rgb', label: 'RGB', kind: 'copy' },
          { key: 'oklch', label: 'OKLCH', kind: 'copy' },
        ]}
        rows={kit.colors.map((color) => ({
          values: {
            name: color.name,
            hex: color.hex,
            rgb: color.rgb,
            oklch: color.oklch,
          },
        }))}
      />
      <DataTable
        caption="Color role tokens"
        noun="roles"
        columns={[
          { key: 'label', label: 'Role' },
          { key: 'use', label: 'Use', prose: true },
          { key: 'token', label: 'Token', kind: 'copy' },
          { key: 'light', label: 'Light', kind: 'hex' },
          { key: 'dark', label: 'Dark', kind: 'hex' },
        ]}
        rows={[
          ...system.roleGroups.flatMap((group) =>
            group.pairs.map((role) => ({
              group: group.name,
              values: {
                label: role.label,
                token: role.fill,
                light: role.light,
                dark: role.dark,
                use: role.use,
              },
            }))
          ),
          ...system.lines.map((line) => ({
            group: 'Outlines',
            values: {
              label: line.label,
              token: line.name,
              light: line.light,
              dark: line.dark,
              use: line.use,
            },
          })),
          ...system.chart.map((color) => ({
            group: 'Charts',
            values: {
              label: `${color.label} series`,
              token: color.key,
              light: color.light,
              dark: color.dark,
              use: 'Charts.',
            },
          })),
        ]}
      />
    </>
  );
}
