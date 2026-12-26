import Image from 'next/image';
import type { ReactNode } from 'react';

import { Field, ListRow } from '@/components/brand/ExampleParts';
import {
  GridResize,
  PanesResize,
  RowAtTextSize,
  RowResize,
} from '@/components/brand/LayoutDemos';
import { Verdict, VerdictPair } from '@/components/brand/Verdict';
import { sceneVars } from '@/components/brand/scene';
import Icon, { type IconName } from '@/components/icons/Icon';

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
    text: 'Stretches to fill its row. Every other part is as wide as its content.',
  },
  {
    part: 'Secondary action',
    text: 'Closes its label, then moves into a menu.',
  },
  { part: 'Gap', text: 'Tightens before anything else changes.' },
  { part: 'Main action', text: 'Always stays visible.' },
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
            Packing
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
      text="Rows take the first form that fits. Icons keep their size and place in a button while its label closes."
    >
      <RowResize />
    </Example>
  );
}

export function GridExample() {
  return (
    <Example
      title="Cards in a grid"
      text="A new column appears as soon as every card can hold 30 characters on a line."
    >
      <GridResize />
    </Example>
  );
}

export function PanesExample() {
  return (
    <Example
      title="A list and its detail"
      text="Panes show together while each can hold 30 characters on a line. Below that, only an open item stays."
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

interface Named {
  icon: IconName;
  name: string;
}

const EDITOR_ACTIONS: readonly Named[] = [
  { icon: 'check', name: 'Save' },
  { icon: 'eye', name: 'Preview' },
  { icon: 'trash', name: 'Discard' },
];

const FILTERS: readonly Named[] = [
  { icon: 'bus', name: 'Buses' },
  { icon: 'train', name: 'Trains' },
  { icon: 'ship', name: 'Ferries' },
  { icon: 'bike', name: 'Bikes' },
  { icon: 'walk', name: 'Walking' },
];

const ARRIVALS = [
  { icon: 'bus', name: 'Night bus', wait: '6 min' },
  { icon: 'train', name: 'Red Line', wait: '9 min' },
  { icon: 'ship', name: 'Harbor ferry', wait: '14 min' },
] as const;

const TRIPS = [
  {
    icon: 'ship',
    name: 'Harbor ferry',
    date: 'Dec 26',
    long: 'December 26, 2026',
  },
  { icon: 'bus', name: 'Night bus', date: 'Dec 28', long: 'December 28, 2026' },
  { icon: 'train', name: 'Red Line', date: 'Jan 2', long: 'January 2, 2027' },
] as const;

interface EditorProps {
  stacked?: boolean;
}

/** The end of an event editor: its last field, then its actions. */
function Editor({ stacked = false }: EditorProps) {
  return (
    <Drawing>
      <div className="brand-place">
        <Field label="Event" value="Beach cleanup" icon="pen-line" />
        <div className="brand-wrap-buttons" data-stacked={stacked || undefined}>
          {EDITOR_ACTIONS.map(({ icon, name }, index) => (
            <span key={name} data-main={index === 0 || undefined}>
              <Icon name={icon} size={18} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </Drawing>
  );
}

interface ArrivalsProps {
  wrapped?: boolean;
}

/** Arrivals at a stop, under the filters for them. */
function Arrivals({ wrapped = false }: ArrivalsProps) {
  return (
    <Drawing>
      <div className="brand-place brand-arrivals">
        <div className="brand-wrap-chips" data-wrapped={wrapped || undefined}>
          {FILTERS.map(({ icon, name }, index) => (
            <span key={name} data-selected={index === 0 || undefined}>
              <Icon name={icon} size={16} />
              {name}
            </span>
          ))}
        </div>
        {ARRIVALS.map(({ icon, name, wait }) => (
          <ListRow key={name} icon={icon} name={name}>
            <span className="brand-list-end">{wait}</span>
          </ListRow>
        ))}
      </div>
    </Drawing>
  );
}

interface TripsProps {
  wrapped?: boolean;
}

/** Trips with their dates. */
function Trips({ wrapped = false }: TripsProps) {
  return (
    <Drawing>
      <div className="brand-place">
        {TRIPS.map(({ icon, name, date, long }) => (
          <ListRow key={name} icon={icon} name={name}>
            <span
              className="brand-list-end"
              data-wrapped={wrapped || undefined}
            >
              {wrapped ? long : date}
            </span>
          </ListRow>
        ))}
      </div>
    </Drawing>
  );
}

/** The common ways a narrow container breaks a component, and the fix. */
export function WrappingExamples() {
  return (
    <>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Stack buttons at full width when they don’t fit side by side."
        >
          <Editor stacked />
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t let buttons wrap onto a second line at uneven widths."
        >
          <Editor />
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Let long rows of options scroll, and cut off the last visible one to show there are more."
        >
          <Arrivals />
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t wrap options onto several lines. They push the content down."
        >
          <Arrivals wrapped />
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Shorten dates, prices, and numbers so they stay on one line."
        >
          <Trips />
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t break dates, prices, or numbers across lines."
        >
          <Trips wrapped />
        </Verdict>
      </VerdictPair>
    </>
  );
}

/** Controls with what they change, and controls apart from it. */
export function PlacementExamples() {
  const photo = (
    <>
      <Image
        className="brand-place-photo"
        src="/assets/headshot.jpg"
        width={48}
        height={48}
        alt=""
        aria-hidden="true"
      />
      Photo
    </>
  );
  const change = (
    <span className="brand-place-button">
      <Icon name="camera" size={16} />
      Change
    </span>
  );
  const fields = (
    <>
      <Field label="Name" value="Willie Chalmers" />
      <Field label="City" value="Las Vegas" icon="map-pin" />
    </>
  );
  const alerts = ARRIVALS.slice(0, 2);
  return (
    <>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Place a control beside the content it changes."
        >
          <Drawing>
            <div className="brand-place">
              <span className="brand-place-row">
                {photo}
                {change}
              </span>
              {fields}
            </div>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t separate a control from its content. It’s unclear what it changes."
        >
          <Drawing>
            <div className="brand-place">
              <span className="brand-place-row">{photo}</span>
              {fields}
              {change}
            </div>
          </Drawing>
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict kind="do" text="Give each item its own controls.">
          <Drawing>
            <div className="brand-place">
              {alerts.map(({ icon, name }) => (
                <ListRow key={name} icon={icon} name={name}>
                  <span className="brand-place-button">
                    <Icon name="bell-off" size={16} />
                    Mute
                  </span>
                </ListRow>
              ))}
            </div>
          </Drawing>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t group controls away from the items they change."
        >
          <Drawing>
            <div className="brand-place">
              {alerts.map(({ icon, name }) => (
                <ListRow key={name} icon={icon} name={name} />
              ))}
              {alerts.map(({ name }) => (
                <span key={name} className="brand-place-button">
                  <Icon name="bell-off" size={16} />
                  Mute {name}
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
    text: 'A row at normal text size.',
  },
  {
    scale: 2,
    title: 'Text at 200%',
    text: 'The same container width. Larger text needs more room, so labels close.',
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
