import TypographyGuide from '@/components/brand/TypographyGuide';

export default function TypeSection() {
  return (
    <section className="brand-chapter" aria-labelledby="type">
      <h1 id="type" tabIndex={-1}>
        Typography
      </h1>
      <TypographyGuide />
    </section>
  );
}
