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

/** Where a node's links leave it: its right edge, or down in a tree. */
type Side = 'right' | 'bottom';

// xyflow needs node data to be a plain record.
interface Ends extends Record<string, unknown> {
  /** Whether a link arrives at this node. */
  in: boolean;
  /** Where links leave this node, when any do. */
  out?: Side;
}

interface HandlesProps {
  ends: Ends;
}

/** A step that is not a copyable token: a variant, a property, a value. */
export type ItemNode = Node<
  Ends & {
    label: string;
    /** A literal value that ends the path here, such as a font size. */
    value?: string;
    /** The color to draw beside a literal color. */
    swatch?: string;
    /** Whether the label is a token name or a value, set in mono. */
    code?: boolean;
    pressed?: boolean;
    onSelect?: () => void;
  },
  'item'
>;
/** A token, which copies its name when pressed. */
export type TokenNode = Node<Ends & { name: string }, 'token'>;
export type HeadNode = Node<{ label: string }, 'head'>;
export type FlowNode = ItemNode | TokenNode | HeadNode;

/** In a tree, a link runs down from near a node's left edge, then turns
 * right into the node below, which is indented past it. */
const TREE_HANDLE = { left: 8 };

function Handles({ ends }: HandlesProps) {
  return (
    <>
      {ends.in && <Handle type="target" position={Position.Left} />}
      {ends.out !== undefined && (
        <Handle
          type="source"
          position={ends.out === 'right' ? Position.Right : Position.Bottom}
          style={ends.out === 'bottom' ? TREE_HANDLE : undefined}
        />
      )}
    </>
  );
}

function ItemBox({ data }: NodeProps<ItemNode>) {
  const content = (
    <>
      {data.swatch !== undefined && (
        <span
          className="brand-flow-swatch"
          style={{ background: data.swatch }}
          aria-hidden="true"
        />
      )}
      <span className="brand-flow-label" data-code={data.code || undefined}>
        {data.label}
      </span>
      {data.value !== undefined && (
        <span className="brand-flow-note">{data.value}</span>
      )}
    </>
  );
  return (
    <>
      {data.onSelect ? (
        <button
          type="button"
          className="brand-flow-box"
          aria-pressed={data.pressed === true}
          onClick={data.onSelect}
        >
          {content}
        </button>
      ) : (
        <span className="brand-flow-box">{content}</span>
      )}
      <Handles ends={data} />
    </>
  );
}

function TokenBox({ data }: NodeProps<TokenNode>) {
  return (
    <>
      <span className="brand-flow-box brand-flow-token">
        <CopyValue value={data.name} />
      </span>
      <Handles ends={data} />
    </>
  );
}

function HeadBox({ data }: NodeProps<HeadNode>) {
  return <span className="brand-flow-head">{data.label}</span>;
}

const NODE_TYPES = { item: ItemBox, token: TokenBox, head: HeadBox };

interface TokenFlowProps {
  nodes: FlowNode[];
  edges: Edge[];
  width: number;
  height: number;
  label: string;
}

/**
 * The token graph on xyflow, with everything but nodes and edges turned
 * off: it does not pan, zoom, drag, select, or connect, so the page scrolls
 * over it like any other figure.
 */
export default function TokenFlow({
  nodes,
  edges,
  width,
  height,
  label,
}: TokenFlowProps) {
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
