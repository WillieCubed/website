import type { CSSProperties } from 'react';

import ColorUsage from '@/components/brand/ColorUsage';
import CopyHex from '@/components/brand/CopyHex';
import CopyValue from '@/components/brand/CopyValue';
import ReferenceTable, { HexCell } from '@/components/brand/ReferenceTable';

import { kit } from '@/lib/brand/kit';
import { system } from '@/lib/brand/system';

const pair = (light: string, dark: string) => `light-dark(${light}, ${dark})`;

export default function ColorsSection() {
  return (
    <section className="brand-chapter" aria-labelledby="color">
      <h1 id="color" tabIndex={-1}>
        Colors
      </h1>
      <p className="brand-section-note">
        The cube and this site share one palette. Even the near-black and
        near-white carry a little green.
      </p>
      <ColorUsage />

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

      <section aria-labelledby="color-roles">
        <h2 id="color-roles" className="brand-subheading">
          Roles
        </h2>
        <p className="brand-section-note">
          A page never picks a hex. It picks a role, and each role has a light
          and a dark value. Every fill below is shown with the text color made
          for it, in the scheme you’re viewing now.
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

      <section aria-labelledby="color-charts">
        <h2 id="color-charts" className="brand-subheading">
          Charts
        </h2>
        <p className="brand-section-note">
          Six series colors, used in this order. Neighbors differ in lightness
          as well as hue, so a chart never depends on hue alone.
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

      <section aria-labelledby="color-reference">
        <h2 id="color-reference" className="brand-subheading">
          Reference
        </h2>
        <p className="brand-section-note">
          Every value on this page. Select one to copy it.
        </p>
        <ReferenceTable
          caption="Palette values"
          columns={['Color', 'Hex', 'RGB', 'OKLCH']}
          rows={kit.colors.map((color) => [
            color.name,
            <HexCell key="hex" value={color.hex} />,
            <CopyValue key="rgb" value={color.rgb} />,
            <CopyValue key="oklch" value={color.oklch} />,
          ])}
        />
        <ReferenceTable
          caption="Role values"
          columns={['Role', 'Token', 'Light', 'Dark', 'Use']}
          rows={[
            ...system.roleGroups.flatMap((group) =>
              group.pairs.map((role) => ({ ...role, name: role.fill }))
            ),
            ...system.lines,
            ...system.chart.map((color) => ({
              name: color.key,
              label: `${color.label} series`,
              light: color.light,
              dark: color.dark,
              use: 'Charts.',
            })),
          ].map((role) => [
            role.label,
            <CopyValue key="name" value={role.name} />,
            <HexCell key="light" value={role.light} />,
            <HexCell key="dark" value={role.dark} />,
            role.use,
          ])}
        />
      </section>
    </section>
  );
}
