import { ChapterOverview } from '@/components/brand/Chapter';
import CopyValue from '@/components/brand/CopyValue';
import SectionHeading from '@/components/brand/SectionHeading';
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

export default function SpacingSection() {
  return (
    <section className="brand-chapter" aria-labelledby="spacing">
      <h1 id="spacing" tabIndex={-1}>
        Spacing
      </h1>
      <ChapterOverview chapter="spacing">
        <p className="brand-section-note">
          Each spacing value is named for the relationship between two things,
          not for its size. Blocks in a group are a stack apart and sections are
          a section apart, so the same gap means the same thing on every page.
        </p>
        <p className="brand-section-note">
          Eight roles cover almost every layout. Distance shows grouping: things
          that belong together sit closer than things that don’t.
        </p>
      </ChapterOverview>

      <section aria-labelledby="spacing-scale">
        <SectionHeading id="spacing-scale">Scale</SectionHeading>
        <p className="brand-section-note">
          Five roles separate content and three set the padding inside controls
          and panels. Select a token to copy it.
        </p>
        <ul className="brand-rows brand-spacing">
          {system.spacing.map((step) => (
            <li key={step.role}>
              <span
                className="brand-spacing-bar"
                style={{ inlineSize: step.value }}
              />
              <CopyValue value={`--wc-space-${step.role}`} />
              <span className="brand-spec">{pixels(step.value)}</span>
              <p>{step.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="spacing-use">
        <SectionHeading id="spacing-use">In use</SectionHeading>
        <p className="brand-section-note">
          One card with every gap drawn at its real size. The green bands are
          the spacing, and each label names the role.
        </p>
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
            <h3>A card, measured</h3>
            <p>
              The band around the card is the panel inset,{' '}
              {pixels(VALUES.get('panel') ?? '0')}. The two buttons sit an
              inline gap apart, {pixels(VALUES.get('inline') ?? '0')}.
            </p>
          </figcaption>
        </figure>
      </section>
    </section>
  );
}
