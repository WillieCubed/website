import type { ReactNode } from 'react';

import {
  GridResize,
  PanesResize,
  RowAtTextSize,
  RowResize,
} from '@/components/brand/LayoutDemos';
import { Verdict, VerdictPair } from '@/components/brand/Verdict';
import { sceneVars } from '@/components/brand/scene';
import Icon from '@/components/icons/Icon';

const SCENE = sceneVars('light');

interface ExampleProps {
  title: string;
  text: string;
  children: ReactNode;
}

/** An example across the full column, with its caption under it. */
function Example({ title, text, children }: ExampleProps) {
  return (
    <figure className="brand-asset">
      <div className="brand-preview brand-layout-stage" style={SCENE}>
        {children}
      </div>
      <figcaption>
        <h4>{title}</h4>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}

const ANATOMY = [
  {
    part: 'Title',
    text: 'Stretches to fill the row. Every other part is as wide as its content.',
  },
  {
    part: 'Secondary action',
    text: 'Closes its label, then moves into a menu.',
  },
  { part: 'Gap', text: 'Tightens before anything else changes.' },
  { part: 'Main action', text: 'Always stays in the row.' },
];

interface MarkerProps {
  number: number;
}

function Marker({ number }: MarkerProps) {
  return <span className="brand-anatomy-marker">{number}</span>;
}

/** The parts of a row, numbered, with what each does as space runs out. */
export function RowAnatomy() {
  return (
    <figure className="brand-asset">
      <div className="brand-preview brand-layout-stage" style={SCENE}>
        <div className="brand-row brand-anatomy" aria-hidden="true">
          <span className="brand-row-title">
            Notes
            <Marker number={1} />
          </span>
          <span className="brand-row-button">
            <Icon name="share" size={20} />
            <span className="brand-anatomy-label">Share</span>
            <Marker number={2} />
          </span>
          <span className="brand-anatomy-gap">
            <Marker number={3} />
          </span>
          <span className="brand-row-button" data-main>
            <Icon name="plus" size={20} />
            <span className="brand-anatomy-label">Add</span>
            <Marker number={4} />
          </span>
        </div>
      </div>
      <figcaption>
        <ol className="brand-anatomy-key">
          {ANATOMY.map(({ part, text }) => (
            <li key={part}>
              <strong>{part}</strong>
              {text}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

export function RowExample() {
  return (
    <Example
      title="Actions in a row"
      text="The row takes the first form that fits. Each icon keeps its size and place in the button while the label closes beside it."
    >
      <RowResize />
    </Example>
  );
}

export function GridExample() {
  return (
    <Example
      title="Cards in a grid"
      text="Each number is how many characters fit on a line in that card. A new column appears as soon as every card can hold 30."
    >
      <GridResize />
    </Example>
  );
}

export function PanesExample() {
  return (
    <Example
      title="A list and its detail"
      text="Both show while each can hold 30 characters. Below that, the list slides away and the open item stays."
    >
      <PanesResize />
    </Example>
  );
}

interface DrawingProps {
  children: ReactNode;
}

/** A phone-width container for one side of a comparison. */
function Drawing({ children }: DrawingProps) {
  return (
    <div
      className="brand-preview brand-layout-stage"
      style={SCENE}
      aria-hidden="true"
    >
      <div className="brand-wrap">{children}</div>
    </div>
  );
}

const CHIPS = ['Buses', 'Trains', 'Ferries', 'Bikes', 'Walking'];
const TRIPS = [
  { name: 'Harbor ferry', date: 'Dec 26', long: 'December 26, 2026' },
  { name: 'Night bus', date: 'Dec 28', long: 'December 28, 2026' },
];

const chips = CHIPS.map((name) => <span key={name}>{name}</span>);

/** The common ways a narrow container breaks a component, and the fix. */
export function WrappingExamples() {
  return (
    <>
      <VerdictPair>
        <Verdict
          kind="do"
          text="When buttons don’t fit side by side, give each one a full row."
        >
          <Drawing>
            <div className="brand-wrap-buttons" data-stacked>
              <span data-main>Save changes</span>
              <span>Preview</span>
              <span>Discard draft</span>
            </div>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t let one button fall onto a second line."
        >
          <Drawing>
            <div className="brand-wrap-buttons">
              <span data-main>Save changes</span>
              <span>Preview</span>
              <span>Discard draft</span>
            </div>
          </Drawing>
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Let a row of filters scroll, and show part of the next one."
        >
          <Drawing>
            <div className="brand-wrap-chips">{chips}</div>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t stack filters into lines that push the content down."
        >
          <Drawing>
            <div className="brand-wrap-chips" data-wrapped>
              {chips}
            </div>
          </Drawing>
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Use a shorter date that stays on one line. The name takes the rest of the row."
        >
          <Drawing>
            <ul className="brand-wrap-list">
              {TRIPS.map((trip) => (
                <li key={trip.name}>
                  <span>{trip.name}</span>
                  <span>{trip.date}</span>
                </li>
              ))}
            </ul>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t break a date, a price, or a number across lines."
        >
          <Drawing>
            <ul className="brand-wrap-list" data-wrapped>
              {TRIPS.map((trip) => (
                <li key={trip.name}>
                  <span>{trip.name}</span>
                  <span>{trip.long}</span>
                </li>
              ))}
            </ul>
          </Drawing>
        </Verdict>
      </VerdictPair>
    </>
  );
}

const TRIP_NAMES = TRIPS.map((trip) => trip.name);

const PROFILE_FIELDS = [
  { label: 'Name', value: 'Sam Rivera' },
  { label: 'City', value: 'Oakland' },
];

/** Controls with what they change, and controls apart from it. */
export function PlacementExamples() {
  const photo = (
    <>
      <span className="brand-place-photo">SR</span>
      Photo
    </>
  );
  const fields = PROFILE_FIELDS.map(({ label, value }) => (
    <span key={label} className="brand-place-field">
      <span>{label}</span>
      {value}
    </span>
  ));
  return (
    <>
      <VerdictPair>
        <Verdict kind="do" text="Put Change beside the photo it changes.">
          <Drawing>
            <div className="brand-place">
              <span className="brand-place-row">
                {photo}
                <span className="brand-place-button">Change</span>
              </span>
              {fields}
            </div>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t put it after other fields, where it looks like it changes them too."
        >
          <Drawing>
            <div className="brand-place">
              <span className="brand-place-row">{photo}</span>
              {fields}
              <span className="brand-place-button">Change</span>
            </div>
          </Drawing>
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict kind="do" text="Give each item in a list its own control.">
          <Drawing>
            <div className="brand-place">
              {TRIP_NAMES.map((name) => (
                <span key={name} className="brand-place-row">
                  {name}
                  <span className="brand-place-button">Mute</span>
                </span>
              ))}
            </div>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t collect the controls in one place, away from their items."
        >
          <Drawing>
            <div className="brand-place">
              {TRIP_NAMES.map((name) => (
                <span key={name} className="brand-place-row">
                  {name}
                </span>
              ))}
              {TRIP_NAMES.map((name) => (
                <span key={name} className="brand-place-button">
                  Mute {name.toLowerCase()}
                </span>
              ))}
            </div>
          </Drawing>
        </Verdict>
      </VerdictPair>
    </>
  );
}

const TEXT_SIZES = [
  {
    scale: 1,
    title: 'Text at 100%',
    text: 'The row at the browser’s normal text size.',
  },
  {
    scale: 2,
    title: 'Text at 200%',
    text: 'The same container. Larger text needs more room, so the labels close.',
  },
];

/** One container at two text sizes. */
export function LargerTextExample() {
  return (
    <div className="brand-verdicts">
      {TEXT_SIZES.map(({ scale, title, text }) => (
        <figure key={title} className="brand-asset">
          <div className="brand-preview brand-layout-stage" style={SCENE}>
            <RowAtTextSize scale={scale} />
          </div>
          <figcaption>
            <h4>{title}</h4>
            <p>{text}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
