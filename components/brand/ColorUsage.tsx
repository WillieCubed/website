import Image from 'next/image';

import { Rules } from '@/components/brand/Chapter';
import SurfacePicker from '@/components/brand/SurfacePicker';
import { sceneColors } from '@/components/brand/scene';
import Icon from '@/components/icons/Icon';

import { kitColor } from '@/lib/brand/kit';
import { system } from '@/lib/brand/system';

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
        Buses that come every ten minutes change how people plan a day.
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
    note: 'Paper and ink carry the page. Green fills the main action, and the second action is green text.',
    Scene: ReadingScene,
  },
  {
    title: 'Interface',
    note: 'Tray panels and a mint selection sit behind the content. Status and chart colors appear only on the data.',
    Scene: InterfaceScene,
  },
];

/** Roughly how much of a page each color covers. */
export function ColorProportions() {
  return (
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
  );
}

/** The colors used together, in two small scenes in each scheme. */
export function ColorScenes() {
  return (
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
            <h4>{title}</h4>
            <p>{note}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Paper and ink beside the pure white and black they replace. */
function PureExample() {
  const swatches = [
    { name: 'Paper', fill: 'var(--scene-surface)', used: true },
    { name: 'White', fill: 'white', used: false },
    { name: 'Ink', fill: 'var(--scene-on-surface)', used: true },
    { name: 'Black', fill: 'black', used: false },
  ];
  return (
    <div className="brand-principle-swatches">
      {swatches.map((swatch) => (
        <div key={swatch.name} data-used={swatch.used}>
          <span style={{ background: swatch.fill }} />
          <p>
            <Icon name={swatch.used ? 'check' : 'close'} size={14} />
            {swatch.name}
          </p>
        </div>
      ))}
    </div>
  );
}

/** One small card, drawn from the same roles in each scheme. */
function AdaptiveExample() {
  return (
    <div className="brand-principle-pair">
      {SCHEMES.map((scheme) => (
        <div
          key={scheme}
          className="brand-color-scene"
          style={sceneColors(scheme)}
        >
          <p className="brand-scene-meta">
            {scheme === 'light' ? 'Light' : 'Dark'}
          </p>
          <p className="brand-scene-title">Route 109</p>
          <p className="brand-scene-actions">
            <span className="brand-scene-button">Save</span>
          </p>
        </div>
      ))}
    </div>
  );
}

/** Three neighboring tones, and green on the one action. */
function TonalExample() {
  return (
    <div className="brand-principle-tones">
      <div className="brand-surface-panel">
        <div className="brand-surface-card">
          <p className="brand-scene-title">Route 109</p>
          <p className="brand-scene-chips">
            <span>Weekday</span>
            <span>Saturday</span>
          </p>
          <p className="brand-scene-actions">
            <span className="brand-scene-button">Save</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/** A tonal card whose only color is the chart inside it. */
function ContentExample() {
  return (
    <div className="brand-principle-content">
      <div className="brand-scene-bars">
        {[46, 72, 58, 96, 80, 64].map((height, index) => (
          <span
            key={index}
            style={{
              blockSize: `${height}%`,
              background: `var(--scene-chart-${index + 1})`,
            }}
          />
        ))}
      </div>
      <p className="brand-scene-meta">Boardings by line</p>
    </div>
  );
}

const GUIDELINES = [
  {
    title: 'Never pure black or white',
    text: 'No color in the system is pure white or pure black. The lightest and darkest tones both carry a little green.',
    Example: PureExample,
  },
  {
    title: 'Adaptive by default',
    text: 'Every role carries a light and a dark value, so a design made from roles works in both schemes.',
    Example: AdaptiveExample,
  },
  {
    title: 'Tonal before colorful',
    text: 'A view is built from neighboring tones of its surface. Green is kept for the one action that matters most.',
    Example: TonalExample,
  },
  {
    title: 'Content leads',
    text: 'When content has color of its own, such as a chart or a photo, the interface around it stays tonal.',
    Example: ContentExample,
  },
];

/** The rules that hold wherever the colors are used, each with an example. */
export function ColorPrinciples() {
  return (
    <div className="brand-grid brand-principle-grid">
      {GUIDELINES.map(({ title, text, Example }) => (
        <figure className="brand-asset brand-color-figure" key={title}>
          <div
            className="brand-principle"
            style={sceneColors('light')}
            aria-hidden="true"
          >
            <Example />
          </div>
          <figcaption>
            <h4>{title}</h4>
            <p>{text}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** When to use each surface, in nesting order and then the special ones. */
const SURFACE_USES: Record<string, string> = {
  Page: 'The base of every view. Everything else sits on it.',
  Panel:
    'One tone deeper. Groups related things: a sidebar, a section, a tool area.',
  Card: 'The lightest surface. Holds what people read or act on, so it stands out from a panel.',
  Tray: 'The deepest tone. Holds controls, inputs, and the row under the pointer.',
  Dim: 'A recessed area of the page itself, such as the space behind a sheet. In dark it equals the page.',
  Bright: 'A raised area of the page itself. In light it equals the card.',
  'Quiet section':
    'A section set off from the page by the smallest step. In light it equals the page.',
  'Strong fill':
    'The strongest neutral fill, for a control that sits inside a tray.',
};

const SURFACE_RULES = [
  {
    title: 'Text comes in pairs',
    text: 'Every surface has a text role made for it, named on- and the surface. Use the two together and contrast is already right.',
  },
  {
    title: 'Step one tone at a time',
    text: 'Separate containers by tone, not by borders or shadows. Never place a surface inside the same surface.',
  },
];

/** Every surface role with its use, its text role, and its literal colors. */
function surfaceChoices() {
  const pairs = system.roleGroups[0].pairs;
  const { light, dark } = system.schemes;
  const color = (scheme: typeof light, role: string) =>
    scheme[role as keyof typeof scheme];
  return Object.entries(SURFACE_USES).map(([name, text]) => {
    const pair = pairs.find((entry) => entry.label === name);
    if (!pair) throw new Error(`No surface role is named ${name}`);
    return {
      name,
      text,
      fill: pair.fill,
      on: pair.text,
      light: { fill: color(light, pair.fill), on: color(light, pair.text) },
      dark: { fill: color(dark, pair.fill), on: color(dark, pair.text) },
    };
  });
}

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
    <>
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
          <h4>The four main surfaces, nested</h4>
          <p>Light on the left, dark on the right, from the same roles.</p>
        </figcaption>
      </figure>
      <SurfacePicker surfaces={surfaceChoices()} />
      <Rules items={SURFACE_RULES} />
    </>
  );
}

/** How depth is shown, from the system's own rule. */
export function ElevationNote() {
  return <p className="brand-text">{system.elevation}</p>;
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
            <h4>{example.title}</h4>
            <p>{example.note}</p>
          </figcaption>
        </figure>
      ))}
    </div>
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
  );
}
