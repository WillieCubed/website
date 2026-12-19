'use client';

import type { Edge } from '@xyflow/react';
import dynamic from 'next/dynamic';
import {
  type CSSProperties,
  useId,
  useState,
  useSyncExternalStore,
} from 'react';

import type { FlowNode } from '@/components/brand/ColorFlow';

export interface GraphRole {
  token: string;
  light: string;
  dark: string;
}

export interface GraphComponent {
  name: string;
  /** Tokens of the roles the component is drawn with. */
  roles: readonly string[];
}

interface ColorGraphProps {
  components: readonly GraphComponent[];
  /** Every role a component uses, in the order the system lists them. */
  roles: readonly GraphRole[];
}

const ColorFlow = dynamic(() => import('@/components/brand/ColorFlow'), {
  ssr: false,
});

/** Node height and the distance from one row to the next, in pixels. */
const NODE = 28;
const PITCH = 34;
const HEAD = 28;
/** The wide layout: three columns of nodes, left to right. */
const WIDE = {
  component: { x: 0, width: 184 },
  role: { x: 304, width: 232 },
  value: { x: 576, width: 232 },
};
const WIDE_WIDTH = WIDE.value.x + WIDE.value.width;
/** The narrow layout: a tree, each level indented under the one above. */
const TREE = { indent: 20, role: 232, value: 232, first: 44, step: 76 };
const TREE_WIDTH = 2 * TREE.indent + TREE.value;
/** The graph card needs this much window to hold the wide layout. */
const WIDE_QUERY = '(min-width: 1000px)';

const subscribe = (notify: () => void) => {
  const query = window.matchMedia(WIDE_QUERY);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};

const id = (kind: string, name: string) => `${kind}:${name}`;

interface Graph {
  nodes: FlowNode[];
  edges: Edge[];
  width: number;
  height: number;
}

/** A link from a node to the one a level below it. */
const link = (
  [fromKind, from]: [string, string],
  [toKind, to]: [string, string],
  on: boolean,
  tree = false
): Edge => ({
  id: `${id(fromKind, from)}>${id(toKind, to)}`,
  source: id(fromKind, from),
  target: id(toKind, to),
  type: tree ? 'smoothstep' : 'default',
  ...(tree && { pathOptions: { offset: 0, borderRadius: 6 } }),
  className: on ? 'brand-flow-on' : undefined,
  zIndex: on ? 1 : 0,
  ariaLabel:
    toKind === 'role' ? `${from} uses ${to}` : `${from} has these values`,
});
const mark = (on: boolean) => (on ? 'brand-flow-on' : undefined);

/** Every component and role in three columns, with one branch marked. */
function wideGraph(
  components: readonly GraphComponent[],
  roles: readonly GraphRole[],
  selected: number,
  select: (index: number) => void
): Graph {
  const active = new Set(components[selected].roles);
  const rows = Math.max(components.length, roles.length);
  // The shorter column is centered against the taller one.
  const top = (count: number, index: number) =>
    HEAD + ((rows - count) / 2 + index) * PITCH;
  const nodes: FlowNode[] = (
    [
      ['Component', WIDE.component],
      ['Role', WIDE.role],
      ['Light and dark value', WIDE.value],
    ] as const
  ).map(([label, column]) => ({
    id: id('head', label),
    type: 'head',
    position: { x: column.x, y: 0 },
    width: column.width,
    height: 20,
    data: { label },
  }));
  const edges: Edge[] = [];
  components.forEach((component, index) => {
    const on = index === selected;
    nodes.push({
      id: id('component', component.name),
      type: 'component',
      position: { x: WIDE.component.x, y: top(components.length, index) },
      width: WIDE.component.width,
      height: NODE,
      className: mark(on),
      data: {
        label: component.name,
        pressed: on,
        out: 'right',
        onSelect: () => select(index),
      },
    });
    for (const token of component.roles)
      edges.push(link(['component', component.name], ['role', token], on));
  });
  roles.forEach((role, index) => {
    const on = active.has(role.token);
    const y = top(roles.length, index);
    nodes.push(
      {
        id: id('role', role.token),
        type: 'role',
        position: { x: WIDE.role.x, y },
        width: WIDE.role.width,
        height: NODE,
        className: mark(on),
        data: { token: role.token, out: 'right' },
      },
      {
        id: id('value', role.token),
        type: 'value',
        position: { x: WIDE.value.x, y },
        width: WIDE.value.width,
        height: NODE,
        className: mark(on),
        data: { light: role.light, dark: role.dark },
      }
    );
    edges.push(link(['role', role.token], ['value', role.token], on));
  });
  return { nodes, edges, width: WIDE_WIDTH, height: HEAD + rows * PITCH };
}

/** One component's branch as a tree: its roles, each over its values. */
function treeGraph(
  component: GraphComponent,
  roles: readonly GraphRole[]
): Graph {
  const root = id('component', component.name);
  const branch = roles.filter((role) => component.roles.includes(role.token));
  const nodes: FlowNode[] = [
    {
      id: root,
      type: 'component',
      position: { x: 0, y: 0 },
      height: NODE,
      className: mark(true),
      data: { label: component.name, pressed: true, out: 'bottom' },
    },
  ];
  const edges: Edge[] = [];
  branch.forEach((role, index) => {
    const y = TREE.first + index * TREE.step;
    nodes.push(
      {
        id: id('role', role.token),
        type: 'role',
        position: { x: TREE.indent, y },
        width: TREE.role,
        height: NODE,
        data: { token: role.token, out: 'bottom' },
      },
      {
        id: id('value', role.token),
        type: 'value',
        position: { x: 2 * TREE.indent, y: y + PITCH },
        width: TREE.value,
        height: NODE,
        data: { light: role.light, dark: role.dark },
      }
    );
    edges.push(
      link(['component', component.name], ['role', role.token], false, true),
      link(['role', role.token], ['value', role.token], false, true)
    );
  });
  return {
    nodes,
    edges,
    width: TREE_WIDTH,
    height: TREE.first + (branch.length - 1) * TREE.step + PITCH + NODE,
  };
}

/**
 * The path a color takes, as a graph: a component links to the roles it
 * names, and each role links to its literal colors. A wide window shows
 * every component and role, and selecting a component highlights its
 * branch. A narrow window shows the selected component's branch as a tree.
 */
export default function ColorGraph({ components, roles }: ColorGraphProps) {
  const [selected, setSelected] = useState(0);
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => true
  );
  const selectId = useId();
  const current = components[selected];
  const graph = wide
    ? wideGraph(components, roles, selected, setSelected)
    : treeGraph(current, roles);

  return (
    <div
      className="brand-graph"
      data-layout={wide ? 'wide' : 'tree'}
      style={{ '--graph-height': `${graph.height}px` } as CSSProperties}
    >
      {!wide && (
        <p className="brand-graph-pick">
          <label htmlFor={selectId}>Component</label>
          <select
            id={selectId}
            value={selected}
            onChange={(event) => setSelected(Number(event.target.value))}
          >
            {components.map((component, index) => (
              <option key={component.name} value={index}>
                {component.name}
              </option>
            ))}
          </select>
        </p>
      )}
      <div className="brand-graph-frame">
        <ColorFlow {...graph} label={`Roles and colors of ${current.name}`} />
      </div>
    </div>
  );
}
