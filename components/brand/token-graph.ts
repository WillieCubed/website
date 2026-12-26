import type { Edge } from '@xyflow/react';

import type { FlowNode } from '@/components/brand/TokenFlow';

/** A link from a token: to another token, or to a literal value. */
export interface GraphLink {
  to?: string;
  value?: string;
  /** The color to draw beside a literal color. */
  swatch?: string;
}

export interface GraphToken {
  /** What the token is, in plain words: "Container", "Light", "Role". */
  label: string;
  name: string;
  links: readonly GraphLink[];
}

export interface GraphVariant {
  /** Null when the component has one form only. */
  name: string | null;
  /** Ids of the component tokens of this variant. */
  parts: readonly string[];
}

export interface GraphComponent {
  group: string;
  name: string;
  variants: readonly GraphVariant[];
}

export interface Graph {
  nodes: FlowNode[];
  edges: Edge[];
  width: number;
  height: number;
}

export interface GraphInput {
  component: GraphComponent;
  /** Index of the variant whose tokens are shown. */
  variant: number;
  tokens: Readonly<Record<string, GraphToken>>;
}

export interface WideInput extends GraphInput {
  /** Index of the component token whose path is marked. */
  part: number;
  onVariant: (index: number) => void;
  onPart: (index: number) => void;
}

/** Node height and the distance from one row to the next, in pixels. */
const NODE = 48;
const PITCH = 56;
const GAP = 32;
/** The tree: each level is indented under the one above, rows 4px apart.
 * A narrow window indents less, so a token and its value stay on one row. */
const INDENT = { narrow: 8, wide: 16 };
const ROW_GAP = 4;
/** The narrowest and widest a tree is drawn. */
const TREE = { min: 272, max: 520 };
/** Each extra line of text in a tree row adds this much to its height. */
const LINE = 24;
/** Widths used to size a node to its text: a character, and the fixed parts. */
const CHAR = 7.6;
const LABEL_CHAR = 6.5;
const PADDING = 30;
/** A node's real padding and border, which its text can't use. */
const BOX = 26;
const ICON = 22;
const VALUE_GAP = 8;

const ON = 'brand-flow-on';
const mark = (on: boolean) => (on ? ON : undefined);

/** What a step shows, before it has an id or a place. */
interface StepContent {
  depth: number;
  /** What the step is, in plain words. */
  label: string;
  /** A token name, a value, or the name of a variant or component. */
  text: string;
  /** Whether the text is a token name, which can be copied. */
  token: boolean;
  /** A token's id in the token set, when the step is a token. */
  key?: string;
  /** The literal value the token holds, when it holds one. */
  value?: string;
  swatch?: string;
}

/** One node of the graph before it has a place. */
interface Step extends StepContent {
  id: string;
  parent?: string;
}

interface Start {
  parent?: string;
  depth: number;
}

/**
 * Every step below some component tokens, depth first. With `unique`, a
 * token reached twice is one step with two links; otherwise it is repeated
 * under each parent, as a tree needs.
 */
function walk(
  parts: readonly string[],
  tokens: GraphInput['tokens'],
  start: Start,
  unique: boolean
) {
  const steps: Step[] = [];
  const links: [string, string][] = [];
  const seen = new Set<string>();
  const add = (key: string, parent: string | undefined, step: StepContent) => {
    const id = unique || parent === undefined ? key : `${parent}/${key}`;
    if (parent !== undefined) links.push([parent, id]);
    if (seen.has(id)) return undefined;
    seen.add(id);
    steps.push({ ...step, id, parent });
    return id;
  };
  function token(key: string, parent: string | undefined, depth: number) {
    const { label, name, links: out } = tokens[key];
    // A token that holds a literal shows it; it is not a node of its own.
    const literal = out.find((link) => link.value !== undefined);
    const id = add(`t:${key}`, parent, {
      depth,
      label,
      text: name,
      token: true,
      key,
      value: literal?.value,
      swatch: literal?.swatch,
    });
    if (id === undefined) return;
    for (const link of out)
      if (link.to !== undefined) token(link.to, id, depth + 1);
  }
  for (const part of parts) token(part, start.parent, start.depth);
  return { steps, links };
}

/** The widths of a step's token name and of its value, with their icons. */
const measure = (step: Step, pressable: boolean) => ({
  name: step.text.length * CHAR + (step.token && !pressable ? ICON : 0),
  value:
    step.value === undefined
      ? 0
      : VALUE_GAP +
        step.value.length * CHAR +
        ICON +
        (step.swatch === undefined ? 0 : ICON),
});

/** The width a step needs to show its name and value on one row. */
const fit = (step: Step, pressable: boolean) => {
  const { name, value } = measure(step, pressable);
  return Math.ceil(
    PADDING + Math.max(step.label.length * LABEL_CHAR, name + value)
  );
};

/** How many rows of text a step needs below its label in a given width. */
const lines = (step: Step, room: number) => {
  const { name, value } = measure(step, false);
  const inner = room - BOX;
  if (name + value <= inner) return 1;
  // The value moves to its own row, and a long name wraps onto a second.
  return (name > inner ? 2 : 1) + (value > 0 ? 1 : 0);
};

interface Entry {
  step: Step;
  on: boolean;
  onSelect?: () => void;
}

const node = (entry: Entry, out: 'right' | 'bottom' | undefined): FlowNode => {
  const { step } = entry;
  return {
    id: step.id,
    type: 'step',
    position: { x: 0, y: 0 },
    data: {
      in: step.parent !== undefined,
      out,
      label: step.label,
      text: step.text,
      value: step.value,
      swatch: step.swatch,
      // A variant or component name is prose; a token name is code.
      code: step.token,
      copy: step.token && !entry.onSelect,
      ...(entry.onSelect && { pressed: entry.on, onSelect: entry.onSelect }),
    },
  };
};

/** The steps a link leads to from one step, directly or further on. */
function reach(from: string, links: readonly [string, string][]) {
  const found = new Set([from]);
  // A shared token's links come before a later link to it, so repeat.
  for (let size = 0; size !== found.size; ) {
    size = found.size;
    for (const [source, target] of links)
      if (found.has(source)) found.add(target);
  }
  return found;
}

/** The columns of the wide graph: variants, then one per level of tokens. */
function columns(input: WideInput) {
  const { component, tokens } = input;
  const variant = component.variants[input.variant];
  const named = component.variants.some((entry) => entry.name !== null);
  const base = named ? 1 : 0;
  const { steps, links } = walk(
    variant.parts,
    tokens,
    { parent: named ? `v:${input.variant}` : undefined, depth: base },
    true
  );
  const marked = reach(`t:${variant.parts[input.part]}`, links);
  const entries: Entry[] = steps.map((step) => ({
    step,
    on: marked.has(step.id),
    ...(step.depth === base && {
      onSelect: () => input.onPart(variant.parts.indexOf(step.key ?? '')),
    }),
  }));
  if (named)
    component.variants.forEach((entry, index) =>
      entries.push({
        step: {
          id: `v:${index}`,
          depth: 0,
          label: 'Variant',
          text: entry.name ?? '',
          token: false,
        },
        on: index === input.variant,
        onSelect: () => input.onVariant(index),
      })
    );
  const sources = new Set(links.map(([source]) => source));
  return { entries, links, sources };
}

/**
 * Every level below the component as a column, left to right: its variants,
 * the component tokens of the selected variant, then every token and value
 * those reach. The path from the selected component token is marked.
 */
export function wideGraph(input: WideInput): Graph {
  const { entries, links, sources } = columns(input);
  const depths = [...new Set(entries.map((entry) => entry.step.depth))].sort();
  const rows = Math.max(
    ...depths.map(
      (depth) => entries.filter((entry) => entry.step.depth === depth).length
    )
  );
  const nodes: FlowNode[] = [];
  const found = new Map(entries.map((entry) => [entry.step.id, entry]));
  let x = 0;
  for (const depth of depths) {
    const column = entries.filter((entry) => entry.step.depth === depth);
    const width = Math.max(
      ...column.map((entry) => fit(entry.step, Boolean(entry.onSelect)))
    );
    column.forEach((entry, index) => {
      nodes.push({
        ...node(entry, sources.has(entry.step.id) ? 'right' : undefined),
        // A shorter column is centered against the tallest one.
        position: {
          x,
          y: ((rows - column.length) / 2 + index) * PITCH,
        },
        width,
        height: NODE,
        className: mark(entry.on),
      } as FlowNode);
    });
    x += width + GAP;
  }
  const edges = links.map(([from, to]): Edge => {
    const [source, target] = [found.get(from), found.get(to)];
    const on = source?.on === true && target?.on === true;
    return {
      id: `${from}>${to}`,
      source: from,
      target: to,
      className: mark(on),
      zIndex: on ? 1 : 0,
      ariaLabel: `${source?.step.text} to ${target?.step.text}`,
    };
  });
  return {
    nodes,
    edges,
    width: x - GAP,
    height: (rows - 1) * PITCH + NODE,
  };
}

/** One variant as a tree: each level sits indented under the one above. */
export function treeGraph(input: GraphInput, available: number): Graph {
  const { component, tokens } = input;
  const variant = component.variants[input.variant];
  const top: Step[] = [
    {
      id: 'c',
      depth: 0,
      label: 'Component',
      text: component.name,
      token: false,
    },
  ];
  if (variant.name !== null)
    top.push({
      id: 'v',
      parent: 'c',
      depth: 1,
      label: 'Variant',
      text: variant.name,
      token: false,
    });
  const start = { parent: top[top.length - 1].id, depth: top.length };
  const walked = walk(variant.parts, tokens, start, false);
  const steps = [...top, ...walked.steps];
  const links = [
    ...top.slice(1).map((step): [string, string] => ['c', step.id]),
    ...walked.links,
  ];
  const sources = new Set(links.map(([source]) => source));
  const width = Math.min(Math.max(available, TREE.min), TREE.max);
  const indent = available < 400 ? INDENT.narrow : INDENT.wide;
  const labels = new Map(steps.map((step) => [step.id, step.text]));
  let y = 0;
  const nodes = steps.map((step) => {
    const room = width - step.depth * indent;
    // A node is as wide as its text, up to the room left in the row.
    const box = Math.min(fit(step, false), room);
    const height = NODE + (lines(step, room) - 1) * LINE;
    const placed = {
      ...node({ step, on: false }, sources.has(step.id) ? 'bottom' : undefined),
      position: { x: step.depth * indent, y },
      width: box,
      height,
    } as FlowNode;
    y += height + ROW_GAP;
    return placed;
  });
  // A link runs down from the parent, then turns into the child.
  const elbow = {
    type: 'smoothstep',
    pathOptions: { offset: 0, borderRadius: 6 },
  };
  const edges = links.map(
    ([from, to]): Edge => ({
      ...elbow,
      id: `${from}>${to}`,
      source: from,
      target: to,
      ariaLabel: `${labels.get(from)} to ${labels.get(to)}`,
    })
  );
  return { nodes, edges, width, height: y - ROW_GAP };
}

/**
 * A tree's height as a CSS length that follows its container's width, for
 * before that width is known in script. Labels take more lines in a narrower
 * tree, so the height is that of the widest tree plus a term for each width
 * where it changes. A term is worth its full change below that width, and
 * nothing from it up.
 */
export function treeHeight(input: GraphInput): string {
  let height = treeGraph(input, TREE.max).height;
  const terms = [`${height}px`];
  for (let width = TREE.max - 1; width >= TREE.min; width -= 1) {
    const next = treeGraph(input, width).height;
    const change = next - height;
    if (change === 0) continue;
    const below = `(${width + 1}px - 100cqw) * 10000`;
    terms.push(
      change > 0
        ? `clamp(0px, ${below}, ${change}px)`
        : `clamp(${change}px, ${below} * -1, 0px)`
    );
    height = next;
  }
  return `calc(${terms.join(' + ')})`;
}
