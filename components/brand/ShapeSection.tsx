import { Rules } from '@/components/brand/Chapter';
import DataTable from '@/components/brand/DataTable';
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

export function ShapeScale() {
  return (
    <DataTable
      caption="Corner radius tokens"
      noun="steps"
      searchable={false}
      columns={[
        { key: 'name', label: 'Step' },
        { key: 'use', label: 'Use', prose: true },
        { key: 'token', label: 'Token', kind: 'copy' },
        { key: 'radius', label: 'Radius', kind: 'corner' },
      ]}
      rows={system.radius.map((radius) => ({
        values: {
          name: NAMES[radius.name] ?? radius.name,
          use: radius.use,
          token: `--wc-radius-${radius.name}`,
          radius: radius.value,
        },
      }))}
    />
  );
}

export function ShapeRules() {
  return <Rules items={RULES} />;
}

/** One card that uses every step, each element labelled with its radius. */
export function ShapeExample() {
  return (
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
        <h4>A card with every radius</h4>
        <p>
          Inner elements are one step tighter than their container. Fields are
          squarer than buttons, so they read as places to type.
        </p>
      </figcaption>
    </figure>
  );
}
