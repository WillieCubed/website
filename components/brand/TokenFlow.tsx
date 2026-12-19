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

/** One step of a path: a plain label over a token name or a value. */
export type FlowNode = Node<
  Ends & {
    /** What the step is, in plain words: "Container", "Light", "Value". */
    label: string;
    /** The token name, the value, or the name of a variant or component. */
    text: string;
    /** The literal value the token holds, when it holds one. */
    value?: string;
    /** The color to draw beside a literal color. */
    swatch?: string;
    /** Whether the text is a token name, set in mono. */
    code: boolean;
    /** Whether pressing the text copies it. */
    copy: boolean;
    pressed?: boolean;
    onSelect?: () => void;
  },
  'step'
>;

/** In a tree, a link runs down from near a node's left edge, then turns
 * right into the node below, which is indented past it. */
const TREE_HANDLE = { left: 4 };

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

function StepBox({ data }: NodeProps<FlowNode>) {
  const content = (
    <>
      <span className="brand-flow-kind">{data.label}</span>
      <span className="brand-flow-main">
        {data.copy ? (
          <CopyValue value={data.text} />
        ) : (
          <span className="brand-flow-label" data-code={data.code || undefined}>
            {data.text}
          </span>
        )}
        {data.value !== undefined && (
          <span className="brand-flow-value">
            {data.swatch !== undefined && (
              <span
                className="brand-flow-swatch"
                style={{ background: data.swatch }}
                aria-hidden="true"
              />
            )}
            <CopyValue value={data.value} />
          </span>
        )}
      </span>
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

const NODE_TYPES = { step: StepBox };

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
