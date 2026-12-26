'use client';

import dynamic from 'next/dynamic';
import {
  type CSSProperties,
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import GraphMenu, { type GraphMenuGroup } from '@/components/brand/GraphMenu';
import {
  type GraphComponent,
  type GraphToken,
  treeGraph,
  treeHeight,
  wideGraph,
} from '@/components/brand/token-graph';

interface TokenGraphProps {
  /** What the tokens are, for labels: "Color", "Type", and so on. */
  kind: string;
  components: readonly GraphComponent[];
  tokens: Readonly<Record<string, GraphToken>>;
}

const TokenFlow = dynamic(() => import('@/components/brand/TokenFlow'), {
  ssr: false,
});

/** The width of an element, kept current as it resizes. Zero until known. */
function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const observer = new ResizeObserver(notify);
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    },
    [ref]
  );
  return useSyncExternalStore(
    subscribe,
    () => ref.current?.clientWidth ?? 0,
    () => 0
  );
}

/**
 * The path a token takes, as a graph: a component, its variants, the
 * component tokens of a variant, and every token each one points to, down
 * to a literal value. When every level fits side by side they are columns,
 * and pressing a component token marks its path. Otherwise the selected
 * variant is drawn as a tree. The styles pick the height from the width, so
 * the page keeps its length when the graph arrives.
 */
export default function TokenGraph({
  kind,
  components,
  tokens,
}: TokenGraphProps) {
  const [picked, setPicked] = useState({ component: 0, variant: 0, part: 0 });
  const frame = useRef<HTMLDivElement>(null);
  const available = useWidth(frame);
  const component = components[picked.component];
  const input = { component, variant: picked.variant, tokens };
  const columns = wideGraph({
    ...input,
    part: picked.part,
    onVariant: (variant) => setPicked({ ...picked, variant, part: 0 }),
    onPart: (part) => setPicked({ ...picked, part }),
  });
  const wide = columns.width <= available;
  const measured = available > 0;
  const graph = wide ? columns : treeGraph(input, available);
  const componentGroups: GraphMenuGroup[] = [
    ...new Set(components.map((entry) => entry.group)),
  ].map((group) => ({
    label: group,
    options: components.flatMap((entry, value) =>
      entry.group === group ? [{ value, label: entry.name }] : []
    ),
  }));
  const variantGroups: GraphMenuGroup[] = [
    {
      options: component.variants.map((entry, value) => ({
        value,
        label: entry.name ?? '',
      })),
    },
  ];
  const variant = component.variants[picked.variant];

  return (
    <div
      className="brand-graph"
      data-layout={wide ? 'wide' : 'tree'}
      style={
        {
          '--columns-width': `${columns.width}px`,
          '--columns-height': `${columns.height}px`,
          '--tree-height': measured ? `${graph.height}px` : treeHeight(input),
        } as CSSProperties
      }
    >
      <div className="brand-graph-picks">
        <GraphMenu
          label="Component"
          value={picked.component}
          groups={componentGroups}
          onChange={(index) =>
            setPicked({ component: index, variant: 0, part: 0 })
          }
        />
        {!wide && variant.name !== null && (
          <GraphMenu
            label="Variant"
            value={picked.variant}
            groups={variantGroups}
            onChange={(index) =>
              setPicked({ ...picked, variant: index, part: 0 })
            }
          />
        )}
      </div>
      <div ref={frame} className="brand-graph-frame">
        {measured && (
          <TokenFlow
            {...graph}
            label={`${kind} tokens of ${[component.name, variant.name]
              .filter(Boolean)
              .join(', ')}`}
          />
        )}
      </div>
    </div>
  );
}
