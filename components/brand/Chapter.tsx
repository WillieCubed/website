interface Principle {
  title: string;
  text: string;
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
