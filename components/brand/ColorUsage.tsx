import Image from 'next/image';
import type { CSSProperties } from 'react';

import { Principles } from '@/components/brand/Chapter';

import { kitColor } from '@/lib/brand/kit';
import { system } from '@/lib/brand/system';

/**
 * Every role's value in one scheme, as custom properties. The site's own
 * tokens follow the page's scheme, so a specimen that shows light and dark
 * side by side carries its values with it.
 */
function sceneColors(scheme: 'light' | 'dark'): CSSProperties {
  return {
    colorScheme: scheme,
    ...Object.fromEntries(
      Object.entries(system.schemes[scheme]).map(([role, value]) => [
        `--scene-${role}`,
        value,
      ])
    ),
  };
}

const SHARES = [
  { name: 'Paper', token: 'surface', share: 58 },
  { name: 'Tray', token: 'surface-container-high', share: 16 },
  { name: 'Ink', token: 'on-surface', share: 14 },
  { name: 'Muted', token: 'on-surface-variant', share: 6 },
  { name: 'Accent green', token: 'primary', share: 4 },
  { name: 'Mint', token: 'primary-container', share: 2 },
];

const SCHEMES = ['light', 'dark'] as const;

function ReadingScene() {
  return (
    <>
      <p className="brand-scene-meta">Field notes</p>
      <p className="brand-scene-title">A city that moves together</p>
      <p className="brand-scene-body">
        Buses that come every ten minutes change how people plan a day.{' '}
        <span className="brand-scene-link">See the route data</span>
      </p>
      <p className="brand-scene-actions">
        <span className="brand-scene-button">Read the essay</span>
        <span className="brand-scene-quiet">Save</span>
      </p>
    </>
  );
}

function InterfaceScene() {
  return (
    <>
      <p className="brand-scene-chips">
        <span data-selected="">Weekday</span>
        <span>Saturday</span>
        <span>Sunday</span>
      </p>
      <div className="brand-scene-panel">
        <p className="brand-scene-meta">Boardings</p>
        <p className="brand-scene-title">45,305</p>
        <div className="brand-scene-bars">
          {[62, 88, 54, 96, 70, 40].map((height, index) => (
            <span
              key={index}
              style={{
                blockSize: `${height}%`,
                background: `var(--scene-chart-${(index % 3) + 1})`,
              }}
            />
          ))}
        </div>
      </div>
      <p className="brand-scene-actions">
        <span className="brand-scene-status" data-status="success">
          On time
        </span>
        <span className="brand-scene-status" data-status="warning">
          4 buses short
        </span>
        <span className="brand-scene-button">Save</span>
      </p>
    </>
  );
}

const SCENES = [
  {
    title: 'Reading',
    note: 'Paper and ink carry the page. Green appears twice: the link and the one main action.',
    Scene: ReadingScene,
  },
  {
    title: 'Interface',
    note: 'Tray panels and a mint selection sit behind the content. Status and chart colors appear only on the data.',
    Scene: InterfaceScene,
  },
];

/** The colors used together, in two small scenes in each scheme. */
export function ColorInPractice() {
  return (
    <section aria-labelledby="color-use">
      <h2 id="color-use" className="brand-subheading">
        In practice
      </h2>
      <p className="brand-section-note">
        Most of a page is paper and ink. Green is the one accent, and it marks
        the action or link that matters most. Tray and mint sit behind things.
        Status and chart colors appear only with data.
      </p>
      <figure className="brand-color-shares">
        <div aria-hidden="true">
          {SHARES.map((color) => (
            <span
              key={color.token}
              style={{
                flexGrow: color.share,
                background: `var(--color-${color.token})`,
              }}
            />
          ))}
        </div>
        <figcaption>
          Roughly how much of a page each color covers:{' '}
          {SHARES.map((color) => color.name.toLowerCase()).join(', ')}.
        </figcaption>
      </figure>
      <div className="brand-grid brand-grid-wide">
        {SCENES.map(({ title, note, Scene }) => (
          <figure className="brand-asset brand-color-figure" key={title}>
            <div className="brand-color-scenes" aria-hidden="true">
              {SCHEMES.map((scheme) => (
                <div
                  key={scheme}
                  className="brand-color-scene"
                  style={sceneColors(scheme)}
                >
                  <Scene />
                </div>
              ))}
            </div>
            <figcaption>
              <h3>{title}</h3>
              <p>{note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const GUIDELINES = [
  {
    title: 'Never pure black or white',
    text: 'The lightest color is paper and the darkest is ink, and both carry a little green. Use true black or true white only where a platform leaves no choice.',
  },
  {
    title: 'Adaptive by default',
    text: 'Everything works in light and dark. Roles carry both values, so a design made from roles adapts without extra work.',
  },
  {
    title: 'Tonal before colorful',
    text: 'Build a view from neighboring tones of its surface. Hold green back for the thing that matters, so it still means something.',
  },
  {
    title: 'Content leads',
    text: 'Color is there to carry the content and what it says. When the content has color of its own, let it take over.',
  },
];

/** The rules that hold wherever the colors are used. */
export function ColorGuidelines() {
  return (
    <section aria-labelledby="color-guidelines">
      <h2 id="color-guidelines" className="brand-subheading">
        Guidelines
      </h2>
      <Principles items={GUIDELINES} />
    </section>
  );
}

const SURFACE_RULES = [
  {
    title: 'Page',
    text: 'The base of every view. Everything else sits on it.',
  },
  {
    title: 'Panel',
    text: 'One tone deeper. Groups related things: a sidebar, a section, a tool area.',
  },
  {
    title: 'Card',
    text: 'The lightest surface. Holds what people read or act on, so it stands out from a panel.',
  },
  {
    title: 'Tray',
    text: 'The deepest tone. Holds controls, inputs, and the row under the pointer.',
  },
  {
    title: 'Text comes in pairs',
    text: 'Every surface has a text role made for it, named on- and the surface. Use the two together and contrast is already right.',
  },
  {
    title: 'Step one tone at a time',
    text: 'Separate containers by tone, not by borders or shadows. Never place a surface inside the same surface.',
  },
];

function SurfaceStack() {
  return (
    <>
      <p className="brand-surface-label">
        Page <code>surface</code>
      </p>
      <div className="brand-surface-panel">
        <p className="brand-surface-label">
          Panel <code>surface-container</code>
        </p>
        <div className="brand-surface-card">
          <p className="brand-surface-label">
            Card <code>surface-container-lowest</code>
          </p>
          <div className="brand-surface-tray">
            <p className="brand-surface-label">
              Tray <code>surface-container-high</code>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/** Which surface goes where, and how containers nest. */
export function ColorSurfaces() {
  return (
    <section aria-labelledby="color-surfaces">
      <h2 id="color-surfaces" className="brand-subheading">
        Surfaces and containers
      </h2>
      <p className="brand-section-note">
        A view is built from four surfaces. They nest in this order, and the
        difference in tone does the separating.
      </p>
      <figure className="brand-asset brand-color-figure brand-surface-figure">
        <div className="brand-color-scenes" aria-hidden="true">
          {SCHEMES.map((scheme) => (
            <div
              key={scheme}
              className="brand-color-scene brand-surface-scene"
              style={sceneColors(scheme)}
            >
              <SurfaceStack />
            </div>
          ))}
        </div>
        <figcaption>
          <h3>The four surfaces, nested</h3>
          <p>Light on the left, dark on the right, from the same roles.</p>
        </figcaption>
      </figure>
      <Principles items={SURFACE_RULES} />
    </section>
  );
}

const CONTENT_EXAMPLES = [
  {
    title: 'Full bleed',
    note: 'The picture fills its container to the edges. A label sits on a scrim over the picture, never in a white box.',
    src: '/assets/home/week-without-driving-las-vegas.webp',
    bleed: true,
  },
  {
    title: 'Framed on a tone',
    note: 'When a picture can’t bleed, it sits on a tone from the palette, and the frame stays quiet.',
    src: '/assets/home/transit-mapper.webp',
    bleed: false,
  },
];

/** Content supplies the color; the interface around it stays tonal. */
export function ColorContent() {
  return (
    <section aria-labelledby="color-content">
      <h2 id="color-content" className="brand-subheading">
        Content as color
      </h2>
      <p className="brand-section-note">
        Photos, covers, maps, and artwork bring their own color, and that color
        is the point. Give them the room, run them to the edges where it fits,
        and keep everything around them tonal so the two don’t compete.
      </p>
      <div className="brand-grid brand-grid-wide">
        {CONTENT_EXAMPLES.map((example) => (
          <figure className="brand-asset" key={example.title}>
            <div
              className="brand-content-example"
              data-bleed={example.bleed || undefined}
              aria-hidden="true"
            >
              <div>
                <Image
                  src={example.src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1200px) 480px, 90vw"
                />
                {example.bleed && <span>Week Without Driving</span>}
              </div>
            </div>
            <figcaption>
              <h3>{example.title}</h3>
              <p>{example.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const POSTERS = [
  {
    name: 'Green field, paper type',
    field: 'green',
    ink: 'paper',
    mark: '/brand/mark/williecubed-cube-white.svg',
    line: 'Open studio',
    detail: 'Friday at six',
  },
  {
    name: 'Mint field, ink type',
    field: 'mint',
    ink: 'ink',
    mark: '/brand/mark/williecubed-cube-black.svg',
    line: 'Field notes',
    detail: 'Issue twelve',
  },
  {
    name: 'Ink field, mint type',
    field: 'ink',
    ink: 'mint',
    mark: '/brand/mark/williecubed-cube-on-dark.svg',
    line: 'A city that moves together',
    detail: 'A talk on transit',
  },
  {
    name: 'Paper field, ink type',
    field: 'paper',
    ink: 'ink',
    mark: '/brand/mark/williecubed-cube-on-light.svg',
    line: 'Make it useful',
    detail: 'Notes on building',
  },
];

/** The palette at full strength, for posters, covers, and slides. */
export function ColorGraphics() {
  return (
    <section aria-labelledby="color-graphics">
      <h2 id="color-graphics" className="brand-subheading">
        Graphic style
      </h2>
      <p className="brand-section-note">
        The same colors work off the screen. On a poster, a cover, or a slide,
        one palette color fills the whole sheet, the type is large, and the cube
        sits small in a corner. The four fields are green, mint, ink, and paper.
        Pure black and white are not among them.
      </p>
      <ul className="brand-posters">
        {POSTERS.map((poster) => (
          <li key={poster.name}>
            <div
              className="brand-poster"
              aria-hidden="true"
              style={{
                background: kitColor(poster.field),
                color: kitColor(poster.ink),
              }}
            >
              <span>{poster.line}</span>
              <span>{poster.detail}</span>
              <Image
                src={poster.mark}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
              />
            </div>
            <p>{poster.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
