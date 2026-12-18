import type { CSSProperties } from 'react';

import CopyHex from '@/components/brand/CopyHex';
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
        I use the same palette for the cube and this site. The paper color
        becomes its top face, the text color becomes its shaded face, and mint
        fills the third. Even the almost-black and almost-white have a little
        green in them. The logo doesn’t need a separate set of colors to feel at
        home here.
      </p>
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
                  <code>{role.fill}</code>
                  <p>{role.use}</p>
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
              <code>{color.key}</code>
              <p>{color.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="color-reference">
        <h2 id="color-reference" className="brand-subheading">
          Reference
        </h2>
        <p className="brand-section-note">
          Every value on this page, for looking one up.
        </p>
        <ReferenceTable
          caption="Palette values"
          columns={['Color', 'Hex', 'RGB', 'OKLCH']}
          rows={kit.colors.map((color) => [
            color.name,
            <HexCell key="hex" value={color.hex} />,
            <code key="rgb">{color.rgb}</code>,
            <code key="oklch">{color.oklch}</code>,
          ])}
        />
        <ReferenceTable
          caption="Role values"
          columns={['Role', 'Light', 'Dark', 'Use']}
          rows={[
            ...system.roleGroups.flatMap((group) =>
              group.pairs.map((role) => ({ ...role, name: role.fill }))
            ),
            ...system.lines,
            ...system.chart.map((color) => ({
              name: color.key,
              light: color.light,
              dark: color.dark,
              use: `Chart series, ${color.name}.`,
            })),
          ].map((role) => [
            <code key="name">{role.name}</code>,
            <HexCell key="light" value={role.light} />,
            <HexCell key="dark" value={role.dark} />,
            role.use,
          ])}
        />
      </section>
    </section>
  );
}
