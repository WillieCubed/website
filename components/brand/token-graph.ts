import type { Edge } from '@xyflow/react';

import type { FlowNode } from '@/components/brand/TokenFlow';

/** A link from a token: to another token, or to a literal value. */
export interface GraphLink {
  /** The property of a type style this link is for. */
  label?: string;
  to?: string;
  value?: string;
  /** The color to draw beside a literal color. */
  swatch?: string;
}

export interface GraphToken {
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
  /** Column names, from the component token down to the literal value. */
  heads: readonly string[];
}

export interface WideInput extends GraphInput {
  /** Index of the component token whose path is marked. */
  part: number;
  onVariant: (index: number) => void;
  onPart: (index: number) => void;
}

/** Node height and the distance from one row to the next, in pixels. */
const NODE = 28;
const PITCH = 34;
const HEAD = 28;
const GAP = 32;
/** The tree: each level is indented under the one above, rows 4px apart. */
const INDENT = 16;
const ROW_GAP = 4;
/** A second line of a long token name adds this much to a tree row. */
const LINE = 16;
/** Widths used to size a node to its text: a character, and the fixed parts. */
const CHAR = 8;
const PADDING = 26;
const ICON = 24;

const ON = 'brand-flow-on';
const mark = (on: boolean) => (on ? ON : undefined);

/** What a step shows, before it has an id or a place. */
interface StepContent {
  depth: number;
  kind: 'token' | 'item';
  label: string;
  /** A token's id in the token set, when the step is a token. */
  token?: string;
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
  const follow = (key: string, link: GraphLink, id: string, depth: number) => {
    let from = id;
    let next = depth + 1;
    if (link.label !== undefined) {
      const step = add(`l:${key}:${link.label}`, id, {
        depth: next,
        kind: 'item',
        label: link.label,
        value: link.to === undefined ? link.value : undefined,
      });
      if (step === undefined) return;
      from = step;
      next += 1;
    } else if (link.value !== undefined) {
      add(`v:${key}`, id, {
        depth: next,
        kind: 'item',
        label: link.value,
        swatch: link.swatch,
      });
    }
    if (link.to !== undefined) token(link.to, from, next);
  };
  function token(key: string, parent: string | undefined, depth: number) {
    const id = add(`t:${key}`, parent, {
      depth,
      kind: 'token',
      label: tokens[key].name,
      token: key,
    });
    if (id === undefined) return;
    for (const link of tokens[key].links) follow(key, link, id, depth);
  }
  for (const part of parts) token(part, start.parent, start.depth);
  return { steps, links };
}

/** The width a step needs to show its text on one line. */
const fit = (step: Step, pressable: boolean) =>
  Math.ceil(
    PADDING +
      step.label.length * CHAR +
      (step.kind === 'token' && !pressable ? ICON : 0) +
      (step.swatch === undefined ? 0 : ICON) +
      (step.value === undefined ? 0 : 16 + step.value.length * CHAR)
  );

interface Entry {
  step: Step;
  on: boolean;
  onSelect?: () => void;
}

const node = (entry: Entry, out: 'right' | 'bottom' | undefined): FlowNode => {
  const { step } = entry;
  const ends = { in: step.parent !== undefined, out };
  return step.kind === 'token' && !entry.onSelect
    ? {
        id: step.id,
        type: 'token',
        position: { x: 0, y: 0 },
        data: { ...ends, name: step.label },
      }
    : {
        id: step.id,
        type: 'item',
        position: { x: 0, y: 0 },
        data: {
          ...ends,
          label: step.label,
          value: step.value,
          swatch: step.swatch,
          code: step.kind === 'token' || /(^|\/)v:/.test(step.id),
          ...(entry.onSelect && {
            pressed: entry.on,
            onSelect: entry.onSelect,
          }),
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
      onSelect: () => input.onPart(variant.parts.indexOf(step.token ?? '')),
    }),
  }));
  if (named)
    component.variants.forEach((entry, index) =>
      entries.push({
        step: {
          id: `v:${index}`,
          depth: 0,
          kind: 'item',
          label: entry.name ?? '',
        },
        on: index === input.variant,
        onSelect: () => input.onVariant(index),
      })
    );
  const heads = named ? ['Variant', ...input.heads] : input.heads;
  const sources = new Set(links.map(([source]) => source));
  return { entries, links, heads, sources };
}

/**
 * Every level below the component as a column, left to right: its variants,
 * the component tokens of the selected variant, then every token and value
 * those reach. The path from the selected component token is marked.
 */
export function wideGraph(input: WideInput): Graph {
  const { entries, links, heads, sources } = columns(input);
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
    nodes.push({
      id: `head:${depth}`,
      type: 'head',
      position: { x, y: 0 },
      width,
      height: 20,
      data: { label: heads[depth] ?? '' },
    });
    column.forEach((entry, index) => {
      nodes.push({
        ...node(entry, sources.has(entry.step.id) ? 'right' : undefined),
        // A shorter column is centered against the tallest one.
        position: {
          x,
          y: HEAD + ((rows - column.length) / 2 + index) * PITCH,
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
      ariaLabel: `${source?.step.label} to ${target?.step.label}`,
    };
  });
  return { nodes, edges, width: x - GAP, height: HEAD + rows * PITCH };
}

/** One variant as a tree: each level sits indented under the one above. */
export function treeGraph(input: GraphInput, available: number): Graph {
  const { component, tokens } = input;
  const variant = component.variants[input.variant];
  const top: Step[] = [
    { id: 'c', depth: 0, kind: 'item', label: component.name },
  ];
  if (variant.name !== null)
    top.push({
      id: 'v',
      parent: 'c',
      depth: 1,
      kind: 'item',
      label: variant.name,
    });
  const start = { parent: top[top.length - 1].id, depth: top.length };
  const walked = walk(variant.parts, tokens, start, false);
  const steps = [...top, ...walked.steps];
  const links = [
    ...top.slice(1).map((step): [string, string] => ['c', step.id]),
    ...walked.links,
  ];
  const sources = new Set(links.map(([source]) => source));
  const width = Math.min(Math.max(available, 272), 520);
  const labels = new Map(steps.map((step) => [step.id, step.label]));
  let y = 0;
  const nodes = steps.map((step) => {
    const box = width - step.depth * INDENT;
    // A name too long for its row wraps onto a second line.
    const height = fit(step, false) > box ? NODE + LINE : NODE;
    const placed = {
      ...node({ step, on: false }, sources.has(step.id) ? 'bottom' : undefined),
      position: { x: step.depth * INDENT, y },
      // Every node ends at the same right edge.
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
