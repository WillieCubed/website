'use client';

import {
  type Edge,
  Handle,
  type Node,
  type NodeProps,
  Position,
  ReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/base.css';

import CopyValue from '@/components/brand/CopyValue';

type Side = 'right' | 'bottom';

export type ComponentNode = Node<
  { label: string; pressed: boolean; out: Side; onSelect?: () => void },
  'component'
>;
export type RoleNode = Node<{ token: string; out: Side }, 'role'>;
export type ValueNode = Node<{ light: string; dark: string }, 'value'>;
export type HeadNode = Node<{ label: string }, 'head'>;
export type FlowNode = ComponentNode | RoleNode | ValueNode | HeadNode;

/** In a tree, a link leaves a node near its left edge and runs down. */
const TREE_HANDLE = { left: 10 };

const side = (out: Side) =>
  out === 'right' ? Position.Right : Position.Bottom;

function ComponentBox({ data }: NodeProps<ComponentNode>) {
  return (
    <>
      {data.onSelect ? (
        <button
          type="button"
          className="brand-flow-box"
          aria-pressed={data.pressed}
          onClick={data.onSelect}
        >
          {data.label}
        </button>
      ) : (
        <span className="brand-flow-box" data-pressed="">
          {data.label}
        </span>
      )}
      <Handle
        type="source"
        position={side(data.out)}
        style={data.out === 'bottom' ? TREE_HANDLE : undefined}
      />
    </>
  );
}

function RoleBox({ data }: NodeProps<RoleNode>) {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <span className="brand-flow-box">
        <CopyValue value={data.token} />
      </span>
      <Handle
        type="source"
        position={side(data.out)}
        style={data.out === 'bottom' ? TREE_HANDLE : undefined}
      />
    </>
  );
}

function ValueBox({ data }: NodeProps<ValueNode>) {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <span className="brand-flow-box">
        {(['light', 'dark'] as const).map((scheme) => (
          <span key={scheme} className="brand-flow-value">
            <span
              className="brand-flow-swatch"
              style={{ background: data[scheme] }}
              aria-hidden="true"
            />
            <span className="sr-only">
              {scheme === 'light' ? 'Light' : 'Dark'}
            </span>
            <CopyValue value={data[scheme]} />
          </span>
        ))}
      </span>
    </>
  );
}

function HeadBox({ data }: NodeProps<HeadNode>) {
  return <span className="brand-flow-head">{data.label}</span>;
}

const NODE_TYPES = {
  component: ComponentBox,
  role: RoleBox,
  value: ValueBox,
  head: HeadBox,
};

interface ColorFlowProps {
  nodes: FlowNode[];
  edges: Edge[];
  width: number;
  height: number;
  label: string;
}

/**
 * The color graph on xyflow, with everything but nodes and edges turned
 * off: it does not pan, zoom, drag, select, or connect, so the page scrolls
 * over it like any other figure.
 */
export default function ColorFlow({
  nodes,
  edges,
  width,
  height,
  label,
}: ColorFlowProps) {
  return (
    <div
      className="brand-flow"
      role="group"
      aria-label={label}
      style={{ width, height }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        minZoom={1}
        maxZoom={1}
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        panOnDrag={false}
        panOnScroll={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
      />
    </div>
  );
}
