import { ChapterOverview } from '@/components/brand/Chapter';

import { system } from '@/lib/brand/system';

export default function ShapeSection() {
  return (
    <section className="brand-chapter" aria-labelledby="shape">
      <h1 id="shape" tabIndex={-1}>
        Space and shape
      </h1>
      <ChapterOverview chapter="shape">
        <p className="brand-section-note">
          Space and shape are what make separate things feel related. Spacing is
          named for the relationship it expresses, not its size, so the same gap
          always means the same thing.
        </p>
        <p className="brand-section-note">
          Corners get rounder as things get larger and controls are fully round,
          which keeps everything soft and a little playful. Surfaces stay flat,
          so depth comes from tone instead of shadow, and motion only ever
          answers an action.
        </p>
      </ChapterOverview>

      <section aria-labelledby="spacing">
        <h2 id="spacing" className="brand-subheading">
          Spacing
        </h2>
        <ul className="brand-rows brand-spacing">
          {system.spacing.map((step) => (
            <li key={step.role}>
              <span
                className="brand-spacing-bar"
                style={{ inlineSize: step.value }}
              />
              <code>{step.role}</code>
              <span className="brand-spec">{step.value}</span>
              <p>{step.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="radius">
        <h2 id="radius" className="brand-subheading">
          Corners
        </h2>
        <ul className="brand-radii">
          {system.radius.map((radius) => (
            <li key={radius.name}>
              <span style={{ borderRadius: radius.value }} />
              <code>{radius.name}</code>
              <span className="brand-spec">
                {radius.name === 'full' ? 'Fully round' : radius.value}
              </span>
              <p>{radius.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="elevation">
        <h2 id="elevation" className="brand-subheading">
          Depth
        </h2>
        <p className="brand-section-note">{system.elevation}</p>
      </section>

      <section aria-labelledby="motion">
        <h2 id="motion" className="brand-subheading">
          Motion
        </h2>
        <p className="brand-section-note">
          Motion answers an action. Nothing moves for decoration, and everything
          stops when someone asks for reduced motion.
        </p>
        <ul className="brand-rows brand-motion">
          {system.motion.duration.map((duration) => (
            <li key={duration.name}>
              <code>{duration.name}</code>
              <span className="brand-spec">{duration.value}</span>
              <p>{duration.use}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
