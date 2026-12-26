'use client';

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { type SceneName, ScenePicture } from '@/components/brand/ExampleParts';
import ResizeStage from '@/components/brand/ResizeStage';
import Icon, { type IconName } from '@/components/icons/Icon';

interface RowAction {
  icon: IconName;
  label: string;
}

/** The actions in the example row, least important first. */
const ACTIONS: readonly RowAction[] = [
  { icon: 'search', label: 'Search' },
  { icon: 'share', label: 'Share' },
  { icon: 'plus', label: 'Add' },
];

/** The forms a row takes, widest first. */
const ROW_FORMS = [
  'Everything fits',
  'Gaps tighten',
  'Labels close',
  'Extra actions move into a menu',
] as const;

/** The row's fixed measurements, from the spacing scale and small button. */
const BUTTON = 40;
const PADDING = 16;
const GAP = 16;
const TIGHT_GAP = 8;

interface RowParts {
  title: number;
  labels: number;
  /** How many actions the row has. */
  count: number;
}

/** The narrowest container each form fits in, from the size of its text. */
function rowNeeds({ title, labels, count }: RowParts) {
  const base = 2 * PADDING + title + GAP;
  const buttons = count * BUTTON;
  const gaps = count - 1;
  return [
    base + buttons + labels + gaps * GAP,
    base + buttons + labels + gaps * TIGHT_GAP,
    base + buttons + gaps * TIGHT_GAP,
    base + 2 * BUTTON + TIGHT_GAP,
  ] as const;
}

function rowForm(width: number, parts: RowParts) {
  const form = rowNeeds(parts).findIndex((need) => width >= need);
  return form === -1 ? ROW_FORMS.length - 1 : form;
}

interface RowProps {
  form: number;
  actions?: readonly RowAction[];
  onMeasure?: (parts: RowParts) => void;
}

/** A title and three actions, drawn in one of the row's forms. */
function Row({ form, actions = ACTIONS, onMeasure }: RowProps) {
  const row = useRef<HTMLDivElement>(null);
  const report = useRef(onMeasure);
  useEffect(() => {
    report.current = onMeasure;
  });
  useLayoutEffect(() => {
    const element = row.current;
    if (!element) return;
    // The text is measured, so a longer label or larger type needs no change
    // here. A closed label is clipped, not resized, so it still measures.
    // Each action also gets its label's width, to animate from and to.
    const texts = [...element.querySelectorAll<HTMLElement>('[data-measure]')];
    const measure = () => {
      const [title = 0, ...labels] = texts.map((text) => text.offsetWidth);
      for (const text of texts.slice(1))
        text
          .closest<HTMLElement>('.brand-row-action')
          ?.style.setProperty('--label-width', `${text.offsetWidth}px`);
      report.current?.({
        title,
        labels: labels.reduce((sum, label) => sum + label, 0),
        count: labels.length,
      });
    };
    const observer = new ResizeObserver(measure);
    for (const text of texts) observer.observe(text);
    measure();
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={row} className="brand-row" data-form={form}>
      <span className="brand-row-title">
        <span data-measure>Packing</span>
      </span>
      {actions.map(({ icon, label }, index) => (
        <span
          key={label}
          className="brand-row-action"
          data-main={index === actions.length - 1 || undefined}
        >
          <span className="brand-row-button">
            <Icon name={icon} size={20} />
            <span className="brand-row-label" data-measure>
              {label}
            </span>
          </span>
        </span>
      ))}
      <span className="brand-row-action" data-more>
        <span className="brand-row-button">
          <Icon name="more-horizontal" size={20} />
        </span>
      </span>
    </div>
  );
}

const UNMEASURED: RowParts = { title: 57, labels: 150, count: ACTIONS.length };

const PACKING = [
  { name: 'Passport', packed: true },
  { name: 'Phone charger', packed: true },
  { name: 'Rain jacket', packed: false },
];

interface ListScreenProps {
  children: ReactNode;
}

/** A packing list under its row of actions. */
function ListScreen({ children }: ListScreenProps) {
  return (
    <div className="brand-window">
      {children}
      {PACKING.map(({ name, packed }) => (
        <span
          key={name}
          className="brand-check-row"
          data-checked={packed || undefined}
        >
          <span className="brand-check">
            {packed && <Icon name="check" size={14} />}
          </span>
          {name}
        </span>
      ))}
    </div>
  );
}

/** A row of actions that changes form as its container narrows. */
export function RowResize() {
  const [parts, setParts] = useState(UNMEASURED);
  return (
    <ResizeStage
      label="the row"
      min={rowNeeds(parts)[3]}
      max={520}
      describe={(width) => ROW_FORMS[rowForm(width, parts)] ?? ''}
    >
      {(width) => (
        <ListScreen>
          <Row form={rowForm(width, parts)} onMeasure={setParts} />
        </ListScreen>
      )}
    </ResizeStage>
  );
}

interface RowAtTextSizeProps {
  /** How much larger the text is than normal. */
  scale: number;
}

const TWO_ACTIONS = ACTIONS.slice(1);

/** The same row in the width it is given, with its text at a chosen size. */
export function RowAtTextSize({ scale }: RowAtTextSizeProps) {
  const [parts, setParts] = useState(UNMEASURED);
  const [width, setWidth] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(element.offsetWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={frame}
      className="brand-row-fixed"
      style={{ '--row-text-scale': scale } as CSSProperties}
      aria-hidden="true"
    >
      <ListScreen>
        <Row
          form={rowForm(width, parts)}
          actions={TWO_ACTIONS}
          onMeasure={setParts}
        />
      </ListScreen>
    </div>
  );
}

/** A line holds 30 to 65 characters. The average character is 8px here. */
const CHARACTER = 8;
const LINE_MIN = 30;
const LINE_MAX = 65;
const PANEL_MIN = LINE_MIN * CHARACTER + 2 * PADDING;

const lineLength = (panel: number) =>
  Math.min(LINE_MAX, Math.floor((panel - 2 * PADDING) / CHARACTER));

/** How long a change of form lasts, matching the transition duration. */
const SETTLE = 420;

/**
 * True while a component moves between two forms. Between changes its parts
 * follow the container directly, so dragging never lags.
 */
function useSettling(form: number) {
  const [settled, setSettled] = useState(form);
  useEffect(() => {
    if (settled === form) return;
    const timer = setTimeout(() => setSettled(form), SETTLE);
    return () => clearTimeout(timer);
  }, [form, settled]);
  return settled !== form;
}

const place = (left: number, top: number, width: number): CSSProperties => ({
  left,
  top,
  width,
});

interface EventCard {
  name: string;
  time: string;
  picture: SceneName;
}

/** Two full rows at every number of columns the example reaches. */
const CARDS: readonly EventCard[] = [
  { name: 'Hike', time: 'Sat 8 AM', picture: 'red-rock-day' },
  { name: 'Art walk', time: 'Sat 2 PM', picture: 'downtown-day' },
  { name: 'Fountains', time: 'Sat 9 PM', picture: 'strip-night' },
  { name: 'Photo walk', time: 'Sun 9 AM', picture: 'strip-day' },
  { name: 'Concert', time: 'Sun 7 PM', picture: 'downtown-night' },
  { name: 'Stargazing', time: 'Sun 9 PM', picture: 'red-rock-night' },
];
const CARD_HEIGHT = 168;
const CARD_ROWS = 2;

const columnsAt = (width: number) =>
  Math.max(1, Math.floor((width + GAP) / (PANEL_MIN + GAP)));

interface ScaledProps {
  /** The container's width, before the drawing is scaled to the stage. */
  width: number;
  scale: number;
}

function Cards({ width, scale }: ScaledProps) {
  const columns = columnsAt(width);
  const settling = useSettling(columns);
  const gap = GAP * scale;
  const card = (width * scale - gap * (columns - 1)) / columns;
  return (
    <div
      className="brand-cards"
      data-settling={settling || undefined}
      style={{ height: CARD_ROWS * (CARD_HEIGHT + gap) - gap }}
    >
      {CARDS.map(({ name, time, picture }, index) => (
        <span
          key={name}
          className="brand-cards-item"
          style={place(
            (index % columns) * (card + gap),
            Math.floor(index / columns) * (CARD_HEIGHT + gap),
            card
          )}
        >
          <ScenePicture name={picture} />
          <strong>{name}</strong>
          <span>{time}</span>
        </span>
      ))}
    </div>
  );
}

/** The number of columns, and how much text a card's line holds. */
function describeGrid(width: number) {
  const columns = columnsAt(width);
  const card = (width - GAP * (columns - 1)) / columns;
  const count = columns === 1 ? 'One column' : `${columns} columns`;
  return `${count}, ${lineLength(card)} characters a line`;
}

/** A grid that adds a column as soon as every column can hold a line. */
export function GridResize() {
  return (
    <ResizeStage
      label="the grid"
      min={PANEL_MIN}
      max={900}
      scaled
      describe={describeGrid}
    >
      {(width, scale) => <Cards width={width} scale={scale} />}
    </ResizeStage>
  );
}

const ROUTES: readonly { icon: IconName; name: string }[] = [
  { icon: 'train', name: 'Red Line' },
  { icon: 'bus', name: 'Night bus' },
  { icon: 'ship', name: 'Ferry' },
  { icon: 'bike', name: 'Bike share' },
];
const SELECTED = 1;
const DEPARTURES = [
  { time: '11:40 PM', wait: '6 min' },
  { time: '12:10 AM', wait: '36 min' },
  { time: '12:40 AM', wait: '1 hr' },
];

const hasTwoPanes = (width: number) => width >= 2 * PANEL_MIN + GAP;

function Panes({ width, scale }: ScaledProps) {
  const two = hasTwoPanes(width);
  const settling = useSettling(two ? 2 : 1);
  const full = width * scale;
  const gap = GAP * scale;
  const list = Math.max(PANEL_MIN, width * 0.36) * scale;
  return (
    <div
      className="brand-panes"
      data-two={two || undefined}
      data-settling={settling || undefined}
    >
      <div
        className="brand-panes-list"
        style={place(two ? 0 : -list - gap, 0, list)}
      >
        {ROUTES.map(({ icon, name }, index) => (
          <span key={name} data-selected={index === SELECTED || undefined}>
            <Icon name={icon} size={18} />
            {name}
          </span>
        ))}
      </div>
      <div
        className="brand-panes-detail"
        style={place(two ? list + gap : 0, 0, two ? full - list - gap : full)}
      >
        <span className="brand-panes-title">
          <span className="brand-panes-back">
            <Icon name="arrow-left" size={18} />
          </span>
          {ROUTES[SELECTED]?.name}
        </span>
        <span className="brand-panes-picture">
          <ScenePicture name="strip-night" />
        </span>
        {DEPARTURES.map(({ time, wait }) => (
          <span key={time} className="brand-panes-departure">
            <Icon name="clock" size={16} />
            {time}
            <span>{wait}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** A list beside its detail, until both can no longer hold a line. */
export function PanesResize() {
  return (
    <ResizeStage
      label="the panes"
      min={320}
      max={640}
      scaled
      describe={(width) =>
        hasTwoPanes(width) ? 'List and detail' : 'Detail, with a way back'
      }
    >
      {(width, scale) => <Panes width={width} scale={scale} />}
    </ResizeStage>
  );
}
