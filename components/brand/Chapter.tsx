interface Principle {
  title: string;
  text: string;
}

interface RulesProps {
  items: Principle[];
  /** A summary sits on a card, apart from the text around it. */
  surface?: 'card';
}

/** Rules as a plain list: each rule's name beside its explanation. */
export function Rules({ items, surface }: RulesProps) {
  return (
    <dl className="brand-rules" data-surface={surface}>
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
