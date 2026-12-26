'use client';

import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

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

/** The row's fixed measurements, from the spacing scale and touch target. */
const TARGET = 44;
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
  const buttons = count * TARGET;
  const gaps = count - 1;
  return [
    base + buttons + labels + gaps * GAP,
    base + buttons + labels + gaps * TIGHT_GAP,
    base + buttons + gaps * TIGHT_GAP,
    base + 2 * TARGET + TIGHT_GAP,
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
        <span data-measure>Notes</span>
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

const UNMEASURED: RowParts = { title: 44, labels: 150, count: ACTIONS.length };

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
      {(width) => <Row form={rowForm(width, parts)} onMeasure={setParts} />}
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
      <Row
        form={rowForm(width, parts)}
        actions={TWO_ACTIONS}
        onMeasure={setParts}
      />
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

/** Three full rows at every number of columns the example reaches. */
const CARDS = Array.from({ length: 12 }, (_, index) => index);
const CARD_HEIGHT = 104;
const CARD_ROWS = 3;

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
      {CARDS.map((index) => (
        <span
          key={index}
          className="brand-cards-item"
          style={place(
            (index % columns) * (card + gap),
            Math.floor(index / columns) * (CARD_HEIGHT + gap),
            card
          )}
        >
          <strong>{lineLength(card / scale)}</strong>
          characters
        </span>
      ))}
    </div>
  );
}

const plural = (count: number) =>
  count === 1 ? 'One column' : `${count} columns`;

/** A grid that adds a column as soon as every column can hold a line. */
export function GridResize() {
  return (
    <ResizeStage
      label="the grid"
      min={PANEL_MIN}
      max={1200}
      scaled
      describe={(width) => plural(columnsAt(width))}
    >
      {(width, scale) => <Cards width={width} scale={scale} />}
    </ResizeStage>
  );
}

const ROWS = ['Red Line', 'Night bus', 'Harbor ferry', 'Airport link'];
const SELECTED = 1;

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
        {ROWS.map((name, index) => (
          <span key={name} data-selected={index === SELECTED || undefined}>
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
          {ROWS[SELECTED]}
        </span>
        <span className="brand-lines">
          <span />
          <span />
          <span />
        </span>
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
      max={960}
      scaled
      describe={(width) =>
        hasTwoPanes(width) ? 'List and detail' : 'Detail, with a way back'
      }
    >
      {(width, scale) => <Panes width={width} scale={scale} />}
    </ResizeStage>
  );
}
