import { ChapterOverview, Rules } from '@/components/brand/Chapter';
import CopyValue from '@/components/brand/CopyValue';
import SectionHeading from '@/components/brand/SectionHeading';
import { sceneVars } from '@/components/brand/scene';

import { system } from '@/lib/brand/system';

const NAMES: Record<string, string> = {
  sm: 'Small',
  lg: 'Large',
  xl: 'Extra large',
  '2xl': 'Double extra large',
  full: 'Full',
};

const RULES = [
  {
    title: 'Radius grows with size',
    text: 'A small corner on a card looks sharp, and a large corner on a tag looks swollen. Pick the step that matches how big the element is.',
  },
  {
    title: 'Pressable controls are fully round',
    text: 'Buttons, chips, and toggles use the full radius. Fields that take typed text use 8px, so a place to type never looks like a thing to press.',
  },
  {
    title: 'Inner corners are tighter',
    text: 'An element inside a rounded container uses a smaller step than the container, so the two curves stay parallel.',
  },
  {
    title: 'All four corners match',
    text: 'An element uses one radius. The exception is an element attached to an edge of its container, which is square on that edge.',
  },
];

export default function ShapeSection() {
  return (
    <section className="brand-chapter" aria-labelledby="shape">
      <h1 id="shape" tabIndex={-1}>
        Shape
      </h1>
      <ChapterOverview chapter="shape">
        <p className="brand-section-note">
          Every corner is rounded, and how much depends on the element’s size
          and what it does. Round corners keep interfaces soft and a little
          playful.
        </p>
        <p className="brand-section-note">
          Shape also carries meaning. Anything fully round can be pressed, so a
          control is recognizable before its label is read.
        </p>
      </ChapterOverview>

      <section aria-labelledby="shape-scale">
        <SectionHeading id="shape-scale">Scale</SectionHeading>
        <p className="brand-section-note">
          Five steps, from a 4px corner to fully round. Select a token to copy
          it.
        </p>
        <ul className="brand-rows brand-shape-rows">
          {system.radius.map((radius) => (
            <li key={radius.name}>
              <span
                className="brand-shape-specimen"
                style={{ borderRadius: radius.value }}
              />
              <h3>{NAMES[radius.name] ?? radius.name}</h3>
              <CopyValue value={`--wc-radius-${radius.name}`} />
              <span className="brand-spec">
                {radius.name === 'full' ? 'Fully round' : radius.value}
              </span>
              <p>{radius.use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shape-rules">
        <SectionHeading id="shape-rules">Rules</SectionHeading>
        <Rules items={RULES} />
      </section>

      <section aria-labelledby="shape-use">
        <SectionHeading id="shape-use">In use</SectionHeading>
        <p className="brand-section-note">
          One card that uses every step. Each element is labelled with its own
          radius.
        </p>
        <figure className="brand-asset brand-shape-figure">
          <div className="brand-preview">
            <div
              className="brand-shape-demo"
              style={sceneVars('light')}
              aria-hidden="true"
            >
              <p className="brand-shape-label">Card, 16px</p>
              <div className="brand-shape-tile">Tile, 12px</div>
              <div className="brand-shape-field">Field, 8px</div>
              <p className="brand-shape-row">
                <span className="brand-shape-tag">Tag, 4px</span>
                <span className="brand-shape-chip">Chip, full</span>
                <span className="brand-shape-button">Button, full</span>
              </p>
            </div>
          </div>
          <figcaption>
            <h3>A card with every radius</h3>
            <p>
              The tile is one step tighter than the card that holds it. The
              field is square enough to read as a place to type.
            </p>
          </figcaption>
        </figure>
      </section>
    </section>
  );
}
