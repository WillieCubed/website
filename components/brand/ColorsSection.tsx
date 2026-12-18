import { ChapterOverview } from '@/components/brand/Chapter';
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

export default function ColorsSection() {
  return (
    <section className="brand-chapter" aria-labelledby="color">
      <h1 id="color" tabIndex={-1}>
        Colors
      </h1>
      <ChapterOverview chapter="color">
        <p className="brand-section-note">
          Color is how my work expresses itself. The palette has three jobs at
          once: read as me, feel playful, and stay useful. So the colors are fun
          while still being moderately professional, and you should be able to
          tell a thing is mine before you see a logo on it.
        </p>
        <p className="brand-section-note">
          The system builds on Material Design 3’s color roles and adds my own:
          status colors, chart colors, and the faces of the cube. A role names a
          job, like the page, a card, or the main action, and every role has a
          light and a dark value.
        </p>
        <p className="brand-section-note">
          Roles matter because I don’t build everything myself. Agents build
          apps and pages on my behalf, and the same colors go on posters and
          publications. Pick a role for the job it does and the result looks
          right by default, in light and in dark, without choosing a single hex.
        </p>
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
