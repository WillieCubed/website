import { Rules } from '@/components/brand/Chapter';
import DataTable from '@/components/brand/DataTable';
import { Verdict, VerdictPair } from '@/components/brand/Verdict';
import { sceneVars } from '@/components/brand/scene';
import Icon from '@/components/icons/Icon';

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
    title: 'Pressable labels are fully round',
    text: 'Buttons, chips, and toggles use the full radius. Badges and tags can’t be pressed, so they use 4px. Fields that take typed text use 8px, so a place to type never looks like a thing to press.',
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

interface OrderProps {
  /** Draws the status with the shape of a control. */
  round?: boolean;
}

/** An order with its status, which informs, and its filters, which press. */
function Order({ round = false }: OrderProps) {
  return (
    <div
      className="brand-preview brand-layout-stage"
      style={sceneVars('light')}
      aria-hidden="true"
    >
      <span className="brand-order">
        <span className="brand-order-chips">
          <span data-selected>
            <Icon name="check" size={16} />
            Open
          </span>
          <span>Sent</span>
          <span>Paid</span>
        </span>
        <span className="brand-order-row">
          <strong>Print order</strong>
          <span className="brand-order-badge" data-round={round || undefined}>
            Paid
          </span>
        </span>
        <span className="brand-order-row">
          <strong>Sticker sheet</strong>
          <span className="brand-order-badge" data-round={round || undefined}>
            Sent
          </span>
        </span>
      </span>
    </div>
  );
}

/** How corners tell a control from a label. */
export function ShapeMeaning() {
  return (
    <VerdictPair>
      <Verdict
        kind="do"
        text="Give labels that only inform 4px corners, and keep full rounding for what can be pressed."
      >
        <Order />
      </Verdict>
      <Verdict
        kind="dont"
        text="Don’t give statuses the shape of a control. People will try to press them."
      >
        <Order round />
      </Verdict>
    </VerdictPair>
  );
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
