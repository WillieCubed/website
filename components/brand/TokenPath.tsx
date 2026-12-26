import TokenGraph from '@/components/brand/TokenGraph';
import type {
  GraphComponent,
  GraphToken,
} from '@/components/brand/token-graph';

import { system } from '@/lib/brand/system';

type Kind = 'color' | 'type' | 'shape' | 'space' | 'shadow' | 'motion';

/** The name of each kind, for the graph's label. */
const KINDS: Record<Kind, string> = {
  color: 'Color',
  type: 'Type',
  shape: 'Shape',
  space: 'Spacing',
  shadow: 'Shadow',
  motion: 'Motion',
};

const { tokens, components } = system.tokenGraph;
const all: Readonly<Record<string, GraphToken>> = tokens;

/** The components that use tokens of one kind, with only those parts. */
function slice(kind: Kind): GraphComponent[] {
  return components.flatMap(({ group, name, variants }) => {
    const own = variants.map((variant) => ({
      name: variant.name,
      parts: variant.parts
        .filter((part) => part.kind === kind)
        .map((part) => part.token),
    }));
    if (own.every((variant) => variant.parts.length === 0)) return [];
    // Variants that share every part of this kind are shown as one.
    const same = own.every(
      (variant) =>
        JSON.stringify(variant.parts) === JSON.stringify(own[0].parts)
    );
    return [
      { group, name, variants: same ? [{ ...own[0], name: null }] : own },
    ];
  });
}

/** Every token the given components reach, directly or through a link. */
function reached(list: readonly GraphComponent[]) {
  const out: Record<string, GraphToken> = {};
  const visit = (id: string) => {
    if (id in out) return;
    out[id] = all[id];
    for (const link of all[id].links)
      if ('to' in link && link.to !== undefined) visit(link.to);
  };
  for (const component of list)
    for (const variant of component.variants) variant.parts.forEach(visit);
  return out;
}

interface TokenPathProps {
  kind: Kind;
}

/**
 * From a component, through its variants and parts, to the tokens of one
 * kind that it uses, and on to their literal values.
 */
export default function TokenPath({ kind }: TokenPathProps) {
  const list = slice(kind);
  return (
    <TokenGraph kind={KINDS[kind]} components={list} tokens={reached(list)} />
  );
}
