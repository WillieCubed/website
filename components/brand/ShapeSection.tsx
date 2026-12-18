import { system } from '@/lib/brand/system';

export default function ShapeSection() {
  return (
    <section className="brand-chapter" aria-labelledby="shape">
      <h2 id="shape" tabIndex={-1}>
        Space and shape
      </h2>
      <p className="brand-section-note">
        Spacing is named for the relationship it expresses, not its size.
        Corners get rounder as things get larger, and controls are fully round.
      </p>

      <section aria-labelledby="spacing">
        <h3 id="spacing" className="brand-subheading">
          Spacing
        </h3>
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
        <h3 id="radius" className="brand-subheading">
          Corners
        </h3>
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
        <h3 id="elevation" className="brand-subheading">
          Depth
        </h3>
        <p className="brand-section-note">{system.elevation}</p>
      </section>

      <section aria-labelledby="motion">
        <h3 id="motion" className="brand-subheading">
          Motion
        </h3>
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
