import { Rules } from '@/components/brand/Chapter';
import SectionHeading from '@/components/brand/SectionHeading';

import { system } from '@/lib/brand/system';

/** What every product has in common, and what each one decides for itself. */
export default function CharacterSection() {
  const { summary, shared, own } = system.character;
  return (
    <section className="brand-chapter" aria-labelledby="character">
      <SectionHeading id="character" level="page">
        Character
      </SectionHeading>
      <p className="brand-text">{summary}</p>
      <div className="brand-character-group">
        <h3>Shared by every product</h3>
        <Rules items={shared} />
      </div>
      <div className="brand-character-group">
        <h3>Chosen by each product</h3>
        <Rules items={own} />
      </div>
    </section>
  );
}
