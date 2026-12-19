import { typeFamilies, typeScale } from '@/brand/type-scale.mjs';
import type { CSSProperties } from 'react';

import DataTable from '@/components/brand/DataTable';
import SiteLink from '@/components/link/SiteLink';

type TypeRole = (typeof typeScale)[number];

function roleStyle(role: TypeRole): CSSProperties {
  const token = `--text-${role.name}`;
  return {
    fontFamily: 'var(--font-display)',
    fontSize: `var(${token})`,
    lineHeight: `var(${token}--line-height)`,
    fontWeight: `var(${token}--font-weight)`,
    letterSpacing: `var(${token}--letter-spacing)`,
  };
}

/** Three small layouts that show the roles composed. */
export function TypeCompositions() {
  return (
    <div className="brand-type-layouts">
      <figure className="brand-type-layout brand-type-reading">
        <figcaption>Reading page</figcaption>
        <article>
          <p className="brand-type-eyebrow font-mono">
            Field notes · September 2026
          </p>
          <h3 className="text-headline-large">A city that moves together</h3>
          <p className="brand-type-annotation">
            Subtitle, when it helps · body large
          </p>
          <p className="text-body-large brand-type-subtitle">
            What a week without driving can teach us about the trips we all
            make.
          </p>
          <p className="text-body-medium">
            Every trip tells us something about the city around us. The details
            matter most when we listen to the people making them.
          </p>
          <h4 className="text-headline-small">What we noticed</h4>
          <p className="text-body-medium">
            A useful story gives each idea room to breathe and a clear place in
            the whole.
          </p>
        </article>
      </figure>

      <figure className="brand-type-layout brand-type-landing">
        <figcaption>Prominent introduction</figcaption>
        <div>
          <p className="brand-type-eyebrow font-mono">Willie Chalmers III</p>
          <h3 className="text-display-small desktop:text-display-medium">
            I build software and systems for people.
          </h3>
          <p className="text-body-large">
            Across products and public life, I make complicated things easier to
            use.
          </p>
          <span className="brand-type-action text-label-large">
            Explore the work <span aria-hidden="true">↗</span>
          </span>
        </div>
      </figure>

      <figure className="brand-type-layout brand-type-local">
        <figcaption>Local content and controls</figcaption>
        <div className="brand-type-local-card">
          <p className="text-label-medium brand-type-category">Project</p>
          <h3 className="text-title-large">A better way home</h3>
          <p className="text-body-medium">
            A practical idea, explained in one or two sentences.
          </p>
          <span className="brand-type-action text-label-large">
            See the project <span aria-hidden="true">↗</span>
          </span>
        </div>
        <p className="brand-type-local-note">
          The title belongs to this card. Its category and action are labels;
          both stay in the reading face here.
        </p>
      </figure>
    </div>
  );
}

export function Typefaces() {
  return (
    <div className="brand-type-faces">
      <div className="brand-type-face">
        <p className="brand-type-face-sample">Atkinson Hyperlegible Next</p>
        <p>Headings, body text, controls, and the wordmark.</p>
        <SiteLink href="https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next">
          Get the font
        </SiteLink>
      </div>
      <div className="brand-type-face">
        <p className="brand-type-face-sample font-mono">
          Atkinson Hyperlegible Mono
        </p>
        <p>Small metadata, captions, and code when it earns its space.</p>
        <SiteLink href="https://fonts.google.com/specimen/Atkinson+Hyperlegible+Mono">
          Get the font
        </SiteLink>
      </div>
    </div>
  );
}

interface TypeRolesProps {
  /** A family from the type scale: Display, Headline, Title, Body, Label. */
  family: string;
}

/** One family's roles, each shown at its actual size. */
export function TypeRoles({ family }: TypeRolesProps) {
  return (
    <div className="brand-type-role-list">
      {typeScale
        .filter((role) => role.name.startsWith(family.toLowerCase()))
        .map((role) => (
          <div
            className="brand-type-role"
            data-type-role={role.name}
            key={role.name}
          >
            <div className="brand-type-role-description">
              <h4>{role.name.replace('-', ' ')}</h4>
              <p>{role.use}</p>
              <code>text-{role.name}</code>
            </div>
            <div className="brand-type-role-preview">
              <p className="brand-role-sample" style={roleStyle(role)}>
                {role.sample}
              </p>
              <p className="brand-type-role-spec">
                {role.size}px / {role.lineHeight}px, weight {role.weight},{' '}
                {role.letterSpacing} tracking
              </p>
            </div>
          </div>
        ))}
    </div>
  );
}

export function TypeTokens() {
  return (
    <DataTable
      caption="Type scale tokens"
      noun="roles"
      columns={[
        { key: 'role', label: 'Class', kind: 'copy' },
        { key: 'use', label: 'Use', prose: true },
        { key: 'size', label: 'Size', numeric: true },
        { key: 'lineHeight', label: 'Line height', numeric: true },
        { key: 'weight', label: 'Weight', numeric: true },
        { key: 'tracking', label: 'Tracking', numeric: true },
      ]}
      rows={typeScale.map((role) => ({
        group: typeFamilies.find((family) =>
          role.name.startsWith(family.name.toLowerCase())
        )?.name,
        values: {
          role: `text-${role.name}`,
          size: `${role.size}px`,
          lineHeight: `${role.lineHeight}px`,
          weight: role.weight,
          tracking: role.letterSpacing,
          use: role.use,
        },
      }))}
    />
  );
}
