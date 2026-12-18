import type { CSSProperties } from 'react';

import { system } from '@/lib/brand/system';

/** The roles a scene paints with, set per scheme so both show side by side. */
const SCENE_ROLES = [
  'surface',
  'on-surface',
  'on-surface-variant',
  'surface-container-high',
  'primary',
  'on-primary',
  'primary-container',
  'on-primary-container',
  'success-container',
  'on-success-container',
  'warning-container',
  'on-warning-container',
  'chart-1',
  'chart-2',
  'chart-3',
] as const;

function sceneColors(scheme: 'light' | 'dark'): CSSProperties {
  const values: Record<string, string> = system.schemes[scheme];
  return {
    colorScheme: scheme,
    ...Object.fromEntries(
      SCENE_ROLES.map((role) => [`--scene-${role}`, values[role]])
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

/** How the colors are used together, before any single color is listed. */
export default function ColorUsage() {
  return (
    <section aria-labelledby="color-use">
      <h2 id="color-use" className="brand-subheading">
        How color is used
      </h2>
      <p className="brand-section-note">
        Most of a page is paper and ink. Green is the only accent, and it marks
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
