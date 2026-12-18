import { Downloads } from '@/components/brand/Downloads.tsx';

import { kit } from '@/lib/brand/kit';
import { system } from '@/lib/brand/system';

const GROUPS = [
  {
    id: 'files-kit',
    title: 'Brand kit',
    note: 'Every logo file, the tokens, the examples, and the rules in one archive.',
    files: [kit.archive],
  },
  {
    id: 'files-system',
    title: 'Design system',
    note: 'This page as plain text: colors, type, spacing, components, and writing rules.',
    files: system.files.system,
  },
  {
    id: 'files-tokens',
    title: 'Tokens',
    note: 'Every color, type, spacing, and motion value, ready to load.',
    files: system.files.tokens,
  },
  {
    id: 'files-logo',
    title: 'Logo rules',
    note: 'Clear space, minimum sizes, and every file’s measurements.',
    files: kit.usage.guidelines,
  },
];

export default function FilesSection() {
  return (
    <section className="brand-chapter" aria-labelledby="files">
      <h2 id="files" tabIndex={-1}>
        Files
      </h2>
      <p className="brand-section-note">
        Everything on this page comes from one source, and these are its files.
      </p>
      <div className="brand-files">
        {GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={group.id}>
            <h3 id={group.id}>{group.title}</h3>
            <p>{group.note}</p>
            <Downloads files={group.files} showSize />
          </section>
        ))}
      </div>
    </section>
  );
}
