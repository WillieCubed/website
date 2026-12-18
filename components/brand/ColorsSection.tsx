import { ChapterOverview, Rules } from '@/components/brand/Chapter';
import {
  ColorCharts,
  ColorPalette,
  ColorReference,
  ColorRoles,
} from '@/components/brand/ColorParts';
import {
  ColorContent,
  ColorGraphics,
  ColorGuidelines,
  ColorInPractice,
  ColorSurfaces,
} from '@/components/brand/ColorUsage';

const BASIS = [
  {
    title: 'Foundation',
    text: 'Material Design 3’s color roles.',
  },
  {
    title: 'Additions',
    text: 'Status colors, six chart colors, and the three faces of the cube.',
  },
  {
    title: 'Used for',
    text: 'Apps and pages I build, the ones agents build on my behalf, and print such as posters and publications.',
  },
];

export default function ColorsSection() {
  return (
    <section className="brand-chapter" aria-labelledby="color">
      <h1 id="color" tabIndex={-1}>
        Colors
      </h1>
      <ChapterOverview chapter="color">
        <p className="brand-section-note">
          Color identifies my work before a logo appears. It is meant to be
          playful and still do a job.
        </p>
        <p className="brand-section-note">
          Every color is assigned by role. A role names a job, such as the page,
          a card, or the main action, and carries a light and a dark value. A
          layout built from roles works in both schemes without anyone choosing
          a hex.
        </p>
        <Rules items={BASIS} />
      </ChapterOverview>

      <ColorGuidelines />
      <ColorInPractice />
      <ColorSurfaces />
      <ColorContent />
      <ColorGraphics />

      <ColorPalette />
      <ColorRoles />
      <ColorCharts />
      <ColorReference />
    </section>
  );
}
