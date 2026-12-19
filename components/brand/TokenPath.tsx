import TokenGraph from '@/components/brand/TokenGraph';
import type {
  GraphComponent,
  GraphToken,
} from '@/components/brand/token-graph';

import { system } from '@/lib/brand/system';

type Kind = 'color' | 'type' | 'shape' | 'space' | 'motion';

/** The name of each kind, and of each level from the component token down. */
const KINDS: Record<Kind, { name: string; heads: string[] }> = {
  color: {
    name: 'Color',
    heads: [
      'Component token',
      'Role',
      'Scheme token',
      'Palette token',
      'Value',
    ],
  },
  type: {
    name: 'Type',
    heads: ['Component token', 'Type style', 'Property', 'Font', 'Value'],
  },
  shape: { name: 'Shape', heads: ['Component token', 'Shape token', 'Value'] },
  space: {
    name: 'Spacing',
    heads: ['Component token', 'Spacing role', 'Step', 'Value'],
  },
  motion: {
    name: 'Motion',
    heads: ['Component token', 'Motion token', 'Value'],
  },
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
    <TokenGraph
      kind={KINDS[kind].name}
      components={list}
      tokens={reached(list)}
      heads={KINDS[kind].heads}
    />
  );
}
