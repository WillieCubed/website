import type { ReactNode } from 'react';

import SectionHeading from '@/components/brand/SectionHeading';

interface ChapterOverviewProps {
  /** The chapter's key, which prefixes the section's id. */
  chapter: string;
  children: ReactNode;
}

/**
 * Every chapter opens with this: why the guidance is the way it is, before
 * any of the guidance.
 */
export function ChapterOverview({ chapter, children }: ChapterOverviewProps) {
  const id = `${chapter}-overview`;
  return (
    <section className="brand-chapter-overview" aria-labelledby={id}>
      <SectionHeading id={id}>Overview</SectionHeading>
      {children}
    </section>
  );
}

interface Principle {
  title: string;
  text: string;
}

interface PrinciplesProps {
  items: Principle[];
}

/** A short list of rules, each a title and one or two sentences. */
export function Principles({ items }: PrinciplesProps) {
  return (
    <ul
      className="brand-principles"
      data-columns={items.length % 3 === 0 ? 3 : 2}
    >
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

interface RulesProps {
  items: Principle[];
}

/** Rules as a plain list: each rule's name beside its explanation. */
export function Rules({ items }: RulesProps) {
  return (
    <dl className="brand-rules">
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
