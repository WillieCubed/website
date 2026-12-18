import TypographyGuide from '@/components/brand/TypographyGuide';

export default function TypeSection() {
  return (
    <section className="brand-chapter" aria-labelledby="type">
      <h2 id="type" tabIndex={-1}>
        Typography
      </h2>
      <TypographyGuide />
    </section>
  );
}
