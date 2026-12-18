import type { CSSProperties } from 'react';

import CopyHex from '@/components/brand/CopyHex';
import DataTable from '@/components/brand/DataTable';

import { kit } from '@/lib/brand/kit';
import { system } from '@/lib/brand/system';

const pair = (light: string, dark: string) => `light-dark(${light}, ${dark})`;

export function ColorPalette() {
  return (
    <section aria-labelledby="color-palette">
      <h2 id="color-palette" className="brand-subheading">
        Palette
      </h2>
      <ul className="brand-swatches">
        {kit.colors.map((color) => (
          <li key={color.key} className="brand-swatch">
            <span
              className="brand-chip"
              style={{ backgroundColor: color.hex }}
            />
            <h3>{color.name}</h3>
            <CopyHex name={color.name} value={color.hex} />
            <p>{color.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ColorRoles() {
  return (
    <section aria-labelledby="color-roles">
      <h2 id="color-roles" className="brand-subheading">
        Roles
      </h2>
      <p className="brand-section-note">
        A page never picks a hex. It picks a role, and each role has a light and
        a dark value. Every fill below is shown with the text color made for it,
        in the scheme you’re viewing now.
      </p>
      {system.roleGroups.map((group) => (
        <div key={group.name} className="brand-roles">
          <h3>{group.name}</h3>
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
                <h4>{role.label}</h4>
                <p>{role.use}</p>
                <code>{role.fill}</code>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function ColorCharts() {
  return (
    <section aria-labelledby="color-charts">
      <h2 id="color-charts" className="brand-subheading">
        Charts
      </h2>
      <p className="brand-section-note">
        Six series colors, used in this order. Neighbors differ in lightness as
        well as hue, so a chart never depends on hue alone.
      </p>
      <ul className="brand-chart-colors">
        {system.chart.map((color) => (
          <li key={color.key}>
            <span style={{ background: pair(color.light, color.dark) }} />
            <h3>{color.label}</h3>
            <code>{color.key}</code>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ColorReference() {
  return (
    <section aria-labelledby="color-reference">
      <h2 id="color-reference" className="brand-subheading">
        Reference
      </h2>
      <p className="brand-section-note">
        Every exact value. Search, filter by group, or sort a column. Select a
        value to copy it.
      </p>
      <DataTable
        caption="Palette values"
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
        caption="Role values"
        noun="roles"
        columns={[
          { key: 'label', label: 'Role' },
          { key: 'token', label: 'Token', kind: 'copy' },
          { key: 'light', label: 'Light', kind: 'hex' },
          { key: 'dark', label: 'Dark', kind: 'hex' },
          { key: 'use', label: 'Use', prose: true },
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
            group: 'Lines',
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
    </section>
  );
}
