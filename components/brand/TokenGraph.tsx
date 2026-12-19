'use client';

import dynamic from 'next/dynamic';
import {
  type CSSProperties,
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import {
  type GraphComponent,
  type GraphToken,
  treeGraph,
  wideGraph,
} from '@/components/brand/token-graph';

interface TokenGraphProps {
  /** What the tokens are, for labels: "Color", "Type", and so on. */
  kind: string;
  components: readonly GraphComponent[];
  tokens: Readonly<Record<string, GraphToken>>;
  /** Column names, from the component token down to the literal value. */
  heads: readonly string[];
}

const TokenFlow = dynamic(() => import('@/components/brand/TokenFlow'), {
  ssr: false,
});

interface PickProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  children: React.ReactNode;
}

/** A labelled menu, styled as a text field. */
function Pick({ label, value, onChange, children }: PickProps) {
  const id = useId();
  return (
    <p className="brand-graph-pick">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {children}
      </select>
    </p>
  );
}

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
 * variant is drawn as a tree.
 */
export default function TokenGraph({
  kind,
  components,
  tokens,
  heads,
}: TokenGraphProps) {
  const [picked, setPicked] = useState({ component: 0, variant: 0, part: 0 });
  const frame = useRef<HTMLDivElement>(null);
  const available = useWidth(frame);
  const component = components[picked.component];
  const input = { component, variant: picked.variant, tokens, heads };
  const columns = wideGraph({
    ...input,
    part: picked.part,
    onVariant: (variant) => setPicked({ ...picked, variant, part: 0 }),
    onPart: (part) => setPicked({ ...picked, part }),
  });
  const wide = columns.width <= available;
  const graph = wide ? columns : treeGraph(input, available);
  const groups = [...new Set(components.map((entry) => entry.group))];
  const variant = component.variants[picked.variant];

  return (
    <div
      className="brand-graph"
      data-layout={wide ? 'wide' : 'tree'}
      style={{ '--graph-height': `${graph.height}px` } as CSSProperties}
    >
      <div className="brand-graph-picks">
        <Pick
          label="Component"
          value={picked.component}
          onChange={(index) =>
            setPicked({ component: index, variant: 0, part: 0 })
          }
        >
          {groups.map((group) => (
            <optgroup key={group} label={group}>
              {components.map(
                (entry, index) =>
                  entry.group === group && (
                    <option key={entry.name} value={index}>
                      {entry.name}
                    </option>
                  )
              )}
            </optgroup>
          ))}
        </Pick>
        {!wide && variant.name !== null && (
          <Pick
            label="Variant"
            value={picked.variant}
            onChange={(index) =>
              setPicked({ ...picked, variant: index, part: 0 })
            }
          >
            {component.variants.map((entry, index) => (
              <option key={entry.name} value={index}>
                {entry.name}
              </option>
            ))}
          </Pick>
        )}
      </div>
      <div ref={frame} className="brand-graph-frame">
        {available > 0 && (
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
