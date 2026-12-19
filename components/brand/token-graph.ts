import type { Edge } from '@xyflow/react';

import type { FlowNode } from '@/components/brand/TokenFlow';

/** A link from a token: to another token, or to a literal value. */
export interface GraphLink {
  /** What the link is for: a scheme, or a property of a type style. */
  label?: string;
  to?: string;
  value?: string;
}

export interface GraphToken {
  name: string;
  value?: string;
  swatch?: string;
  links?: readonly GraphLink[];
}

export interface GraphPart {
  name: string;
  /** Ids of the tokens this part of the component is drawn with. */
  tokens: readonly string[];
}

export interface GraphVariant {
  /** Null when the component has one form only. */
  name: string | null;
  parts: readonly GraphPart[];
}

export interface GraphComponent {
  group: string;
  name: string;
  variants: readonly GraphVariant[];
}

/** Column names below the part: the token, what splits it, what it ends in. */
export interface GraphHeads {
  system: string;
  via?: string;
  ref?: string;
}

export interface Graph {
  nodes: FlowNode[];
  edges: Edge[];
  width: number;
  height: number;
}

export interface GraphInput {
  component: GraphComponent;
  /** Index of the variant whose parts are shown. */
  variant: number;
  tokens: Readonly<Record<string, GraphToken>>;
  heads: GraphHeads;
}

export interface WideInput extends GraphInput {
  /** Index of the part whose path is marked. */
  part: number;
  onVariant: (index: number) => void;
  onPart: (index: number) => void;
}

/** Node height and the distance from one row to the next, in pixels. */
const NODE = 28;
const PITCH = 34;
const HEAD = 28;
const GAP = 32;
const WIDTH = { variant: 108, part: 140, system: 232, ref: 216 };
/** A scheme name is short; a type property carries its value. */
const viaWidth = (tokens: GraphInput['tokens']) =>
  Object.values(tokens).some((token) =>
    token.links?.some((link) => link.value !== undefined)
  )
    ? 188
    : 72;
/** The tree: each level is indented under the one above. */
const INDENT = 12;

const ON = 'brand-flow-on';
const mark = (on: boolean) => (on ? ON : undefined);

interface Entry {
  node: FlowNode;
  label: string;
  on: boolean;
}

interface Column {
  head: string;
  width: number;
  entries: Entry[];
}

const tokenEntry = (
  id: string,
  token: GraphToken,
  on: boolean,
  out: boolean
): Entry => ({
  label: token.name,
  on,
  node: {
    id: `t:${id}`,
    type: 'token',
    position: { x: 0, y: 0 },
    data: {
      name: token.name,
      value: token.value,
      swatch: token.swatch,
      in: true,
      out: out ? 'right' : undefined,
    },
  },
});

/** A labelled step between a token and what it points to. */
const viaEntry = (id: string, link: GraphLink, on: boolean): Entry => ({
  label: link.label ?? '',
  on,
  node: {
    id,
    type: 'item',
    position: { x: 0, y: 0 },
    data: {
      label: link.label ?? '',
      value: link.value,
      in: true,
      out: link.to === undefined ? undefined : 'right',
    },
  },
});

/** The token, scheme or property, and reference columns for some parts. */
function tokenColumns(input: WideInput, parts: readonly GraphPart[]) {
  const { tokens, heads } = input;
  const system: Column = {
    head: heads.system,
    width: WIDTH.system,
    entries: [],
  };
  const via: Column = {
    head: heads.via ?? '',
    width: viaWidth(tokens),
    entries: [],
  };
  const ref: Column = { head: heads.ref ?? '', width: WIDTH.ref, entries: [] };
  const links: [string, string][] = [];
  const marked = new Set(parts[input.part]?.tokens);
  const seen = new Set<string>();
  const reach = (id: string, on: boolean) => {
    const known = ref.entries.find((entry) => entry.node.id === `t:${id}`);
    if (known) known.on ||= on;
    else ref.entries.push(tokenEntry(id, tokens[id], on, false));
  };
  for (const id of parts.flatMap((part) => part.tokens)) {
    if (seen.has(id)) continue;
    seen.add(id);
    const token = tokens[id];
    const on = marked.has(id);
    system.entries.push(tokenEntry(id, token, on, Boolean(token.links)));
    for (const link of token.links ?? []) {
      let from = `t:${id}`;
      if (link.label !== undefined) {
        const step = `l:${id}:${link.label}`;
        via.entries.push(viaEntry(step, link, on));
        links.push([from, step]);
        from = step;
      }
      if (link.to !== undefined) {
        reach(link.to, on);
        links.push([from, `t:${link.to}`]);
      }
    }
  }
  return { columns: [system, via, ref], links };
}

/** The variant and part columns, with their links. */
function partColumns(input: WideInput) {
  const { component } = input;
  const variant = component.variants[input.variant];
  const named = component.variants.some((entry) => entry.name !== null);
  const links: [string, string][] = [];
  const item = (
    id: string,
    label: string,
    on: boolean,
    onSelect?: () => void
  ): Entry => ({
    label,
    on,
    node: {
      id,
      type: 'item',
      position: { x: 0, y: 0 },
      data: {
        label,
        in: named && id.startsWith('p:'),
        out: 'right',
        ...(onSelect && { pressed: on, onSelect }),
      },
    },
  });
  const variants: Column = {
    head: 'Variant',
    width: WIDTH.variant,
    entries: [],
  };
  if (named)
    component.variants.forEach((entry, index) => {
      variants.entries.push(
        item(`v:${index}`, entry.name ?? '', index === input.variant, () =>
          input.onVariant(index)
        )
      );
    });
  const parts: Column = { head: 'Part', width: WIDTH.part, entries: [] };
  variant.parts.forEach((part, index) => {
    parts.entries.push(
      item(`p:${index}`, part.name, index === input.part, () =>
        input.onPart(index)
      )
    );
    if (named) links.push([`v:${input.variant}`, `p:${index}`]);
    for (const token of part.tokens) links.push([`p:${index}`, `t:${token}`]);
  });
  return { columns: [variants, parts], links, parts: variant.parts };
}

/**
 * Every level below the component as a column, left to right: its variants,
 * the parts of the selected variant, then the tokens each part reaches.
 * The path from the selected part is marked.
 */
export function wideGraph(input: WideInput): Graph {
  const upper = partColumns(input);
  const lower = tokenColumns(input, upper.parts);
  const columns = [...upper.columns, ...lower.columns].filter(
    (column) => column.entries.length > 0
  );
  const rows = Math.max(...columns.map((column) => column.entries.length));
  const nodes: FlowNode[] = [];
  const found = new Map<string, Entry>();
  let x = 0;
  for (const column of columns) {
    nodes.push({
      id: `head:${column.head}`,
      type: 'head',
      position: { x, y: 0 },
      width: column.width,
      height: 20,
      data: { label: column.head },
    });
    column.entries.forEach((entry, index) => {
      found.set(entry.node.id, entry);
      nodes.push({
        ...entry.node,
        // A shorter column is centered against the tallest one.
        position: {
          x,
          y: HEAD + ((rows - column.entries.length) / 2 + index) * PITCH,
        },
        width: column.width,
        height: NODE,
        className: mark(entry.on),
      } as FlowNode);
    });
    x += column.width + GAP;
  }
  const edges = [...upper.links, ...lower.links].map(([from, to]): Edge => {
    const [source, target] = [found.get(from), found.get(to)];
    const on = source?.on === true && target?.on === true;
    return {
      id: `${from}>${to}`,
      source: from,
      target: to,
      className: mark(on),
      zIndex: on ? 1 : 0,
      ariaLabel: `${source?.label} to ${target?.label}`,
    };
  });
  return { nodes, edges, width: x - GAP, height: HEAD + rows * PITCH };
}

/** What a tree row draws, before it has a place. */
interface RowNode {
  type: FlowNode['type'];
  data: FlowNode['data'];
}

interface Row {
  id: string;
  parent?: string;
  depth: number;
  label: string;
  node: RowNode;
}

/** The rows of the tree, depth first, for one variant of a component. */
function treeRows({ component, variant, tokens }: GraphInput): Row[] {
  const rows: Row[] = [];
  const item = (
    id: string,
    depth: number,
    label: string,
    parent?: string,
    value?: string
  ) => {
    rows.push({
      id,
      parent,
      depth,
      label,
      node: {
        type: 'item',
        data: { label, value, in: parent !== undefined, out: 'bottom' },
      },
    });
    return id;
  };
  const token = (id: string, depth: number, parent: string) => {
    const { name, value, swatch, links } = tokens[id];
    const own = `${parent}/${id}`;
    rows.push({
      id: own,
      parent,
      depth,
      label: name,
      node: {
        type: 'token',
        data: { name, value, swatch, in: true, out: 'bottom' },
      },
    });
    for (const link of links ?? []) {
      const step =
        link.label === undefined
          ? own
          : item(
              `${own}/${link.label}`,
              depth + 1,
              link.label,
              own,
              link.value
            );
      if (link.to !== undefined)
        token(link.to, depth + (step === own ? 1 : 2), step);
    }
  };
  const current = component.variants[variant];
  let parent = item('c', 0, component.name);
  if (current.name !== null) parent = item('v', 1, current.name, parent);
  const depth = current.name === null ? 1 : 2;
  current.parts.forEach((part, index) => {
    const own = item(`p:${index}`, depth, part.name, parent);
    for (const id of part.tokens) token(id, depth + 1, own);
  });
  return rows;
}

/** One variant as a tree: each level sits indented under the one above. */
export function treeGraph(input: GraphInput, available: number): Graph {
  const rows = treeRows(input);
  const width = Math.min(Math.max(available, 272), 420);
  const labels = new Map(rows.map((row) => [row.id, row.label]));
  const nodes = rows.map(
    (row, index) =>
      ({
        ...row.node,
        id: row.id,
        position: { x: row.depth * INDENT, y: index * PITCH },
        // Every node ends at the same right edge.
        width: width - row.depth * INDENT,
        height: NODE,
      }) as FlowNode
  );
  // A link runs down from the parent, then turns into the child.
  const step = {
    type: 'smoothstep',
    pathOptions: { offset: 0, borderRadius: 6 },
  };
  const edges = rows.flatMap((row): Edge[] =>
    row.parent === undefined
      ? []
      : [
          {
            ...step,
            id: `${row.parent}>${row.id}`,
            source: row.parent,
            target: row.id,
            ariaLabel: `${labels.get(row.parent)} to ${row.label}`,
          },
        ]
  );
  return { nodes, edges, width, height: (rows.length - 1) * PITCH + NODE };
}
