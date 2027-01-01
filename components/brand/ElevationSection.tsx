import type { CSSProperties, ReactNode } from 'react';

import { Rules } from '@/components/brand/Chapter';
import DataTable from '@/components/brand/DataTable';
import {
  ListRow,
  type SceneName,
  ScenePicture,
} from '@/components/brand/ExampleParts';
import ShadowPicker, {
  type ShadowComponent,
} from '@/components/brand/ShadowPicker';
import { Verdict, VerdictPair } from '@/components/brand/Verdict';
import { sceneColors, sceneVars } from '@/components/brand/scene';
import Icon, { type IconName } from '@/components/icons/Icon';

import { system } from '@/lib/brand/system';

const SCHEMES = ['light', 'dark'] as const;
const TOOLS: readonly IconName[] = ['plus', 'heart', 'share', 'trash'];
const MENU: readonly { icon: IconName; name: string }[] = [
  { icon: 'download', name: 'Download' },
  { icon: 'copy', name: 'Copy link' },
  { icon: 'calendar', name: 'Sort by date' },
];
const SETTINGS: readonly { icon: IconName; name: string; value: string }[] = [
  { icon: 'calendar', name: 'Calendar', value: 'On' },
  { icon: 'map-pin', name: 'Location', value: 'City only' },
  { icon: 'mail', name: 'Email', value: 'Weekly' },
];
const PICTURES: readonly SceneName[] = [
  'strip-night',
  'red-rock-day',
  'downtown-night',
  'strip-day',
  'red-rock-night',
  'downtown-day',
];

interface RaisedProps {
  className?: string;
  shadow?: string;
}

const shadowOf = (shadow: string): CSSProperties => ({ boxShadow: shadow });

/** A row of icon buttons with a gap on every side. */
function Toolbar({
  className = '',
  shadow = 'var(--scene-shadow-2)',
}: RaisedProps) {
  return (
    <span
      className={`brand-raised brand-float-bar ${className}`}
      style={shadowOf(shadow)}
    >
      {TOOLS.map((icon, index) => (
        <span key={icon} data-main={index === 0 || undefined}>
          <Icon name={icon} size={18} />
        </span>
      ))}
    </span>
  );
}

function Menu({
  className = 'brand-raised',
  shadow = 'var(--scene-shadow-2)',
}: RaisedProps) {
  return (
    <span className={`brand-float-menu ${className}`} style={shadowOf(shadow)}>
      {MENU.map(({ icon, name }) => (
        <span key={name}>
          <Icon name={icon} size={18} />
          {name}
        </span>
      ))}
    </span>
  );
}

interface SettingsProps {
  rows: typeof SETTINGS;
  shadow?: string;
}

function Settings({ rows, shadow = 'none' }: SettingsProps) {
  return (
    <span className="brand-float-card" style={shadowOf(shadow)}>
      {rows.map(({ icon, name, value }) => (
        <ListRow key={name} icon={icon} name={name}>
          <span className="brand-list-end">{value}</span>
        </ListRow>
      ))}
    </span>
  );
}

const POSTCARDS: readonly { picture: SceneName; place: string }[] = [
  { picture: 'red-rock-day', place: 'Red Rock' },
  { picture: 'strip-night', place: 'The Strip' },
  { picture: 'downtown-day', place: 'Downtown' },
];

interface PostcardsProps {
  /** Lines the cards up with no depth, as if they were rows of data. */
  flat?: boolean;
  shadow?: string;
}

/** A small collection of postcards. */
function Postcards({
  flat = false,
  shadow = 'var(--scene-shadow-1)',
}: PostcardsProps) {
  return (
    <span className="brand-postcards" data-flat={flat || undefined}>
      {POSTCARDS.map(({ picture, place }) => (
        <span key={place} style={flat ? undefined : shadowOf(shadow)}>
          <ScenePicture name={picture} />
          {place}
        </span>
      ))}
    </span>
  );
}

/** The three shadows side by side, then their values. */
export function ShadowScale() {
  return (
    <>
      <figure className="brand-asset brand-color-figure brand-shadow-scale">
        <div className="brand-color-scenes" aria-hidden="true">
          {SCHEMES.map((scheme) => (
            <div
              key={scheme}
              className="brand-elevation-scene"
              style={sceneColors(scheme)}
            >
              <div className="brand-shadow-steps">
                {system.shadows.map(({ name }) => (
                  <span
                    key={name}
                    style={shadowOf(`var(--scene-shadow-${name})`)}
                  >
                    shadow-{name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </figure>
      <DataTable
        caption="Shadow tokens"
        noun="shadows"
        searchable={false}
        columns={[
          { key: 'token', label: 'Token', kind: 'copy' },
          { key: 'look', label: 'Look', prose: true },
          { key: 'near', label: 'Near layer', kind: 'copy' },
          { key: 'soft', label: 'Soft layer', kind: 'copy' },
        ]}
        rows={system.shadows.map(({ name, look, near, soft }) => ({
          values: { token: `--wc-shadow-${name}`, look, near, soft },
        }))}
      />
    </>
  );
}

const EXAMPLE = 'var(--example-shadow)';

/** The shadow step a component token points to, from the system's graph. */
function shadowFor(token: string) {
  const entry =
    system.tokenGraph.tokens[
      `component.${token}` as keyof typeof system.tokenGraph.tokens
    ];
  const [link] = entry.links;
  if (!('to' in link) || !link.to?.startsWith('shadow.'))
    throw new Error(`${token} does not point to a shadow`);
  return link.to.slice('shadow.'.length);
}

const COMPONENTS: readonly Omit<ShadowComponent, 'shadow'>[] = [
  {
    name: 'Dialog',
    token: 'dialog-container-shadow',
    text: 'The page waits until a dialog closes, so it sits farthest above it.',
    scrim: true,
    drawing: (
      <span
        className="brand-raised brand-float-dialog"
        style={shadowOf(EXAMPLE)}
      >
        <strong>Delete 3 photos forever?</strong>
        <span>This can’t be undone.</span>
        <span className="brand-float-actions">
          <span>Cancel</span>
          <span>Delete</span>
        </span>
      </span>
    ),
  },
  {
    name: 'Menu',
    token: 'menu-container-shadow',
    text: 'A menu opens over a page that keeps working.',
    drawing: <Menu shadow={EXAMPLE} />,
  },
  {
    name: 'Toolbar',
    token: 'toolbar-container-shadow',
    text: 'A floating toolbar stays over content while it scrolls.',
    drawing: <Toolbar shadow={EXAMPLE} />,
  },
  {
    name: 'Cover',
    token: 'cover-container-shadow',
    text: 'A cover is a picture of an object, so it can rest on a small shadow.',
    drawing: (
      <span className="brand-cover">
        <span style={shadowOf(EXAMPLE)}>
          <ScenePicture name="red-rock-day" eager />
        </span>
        Red Rock
      </span>
    ),
  },
  {
    name: 'Card',
    token: 'card-container-shadow',
    text: 'A card at rest is separated from the page by its fill.',
    drawing: <Settings rows={SETTINGS} shadow={EXAMPLE} />,
  },
  {
    name: 'Object card',
    token: 'object-container-shadow',
    text: 'An object card stands for something that can be held, so it can rest on a small shadow.',
    drawing: <Postcards shadow={EXAMPLE} />,
  },
];

/** Components and the shadow each one's token points to. */
export function ShadowUses() {
  return (
    <ShadowPicker
      components={COMPONENTS.map((component) => ({
        ...component,
        token: `--${component.token}`,
        shadow: shadowFor(component.token),
      }))}
      steps={['none', ...system.shadows.map(({ name }) => name)]}
      schemes={SCHEMES.map((name) => ({ name, style: sceneColors(name) }))}
    />
  );
}

interface SceneProps {
  scheme?: (typeof SCHEMES)[number];
  children: ReactNode;
}

/** The drawing on one side of a comparison. */
function Scene({ scheme = 'light', children }: SceneProps) {
  return (
    <div
      className="brand-preview brand-elevation-scene"
      data-scheme={scheme}
      style={sceneColors(scheme)}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

/** When a shadow helps, and what dark surfaces need besides one. */
export function ElevationExamples() {
  const groups = [SETTINGS.slice(0, 2), SETTINGS.slice(2)];
  return (
    <>
      <Rules items={system.elevation} />
      <VerdictPair>
        <Verdict kind="do" text="Separate groups with surface color and space.">
          <Scene>
            <span className="brand-float-groups">
              {groups.map((rows) => (
                <Settings key={rows[0].name} rows={rows} />
              ))}
            </span>
          </Scene>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t put shadows on groups that never move or overlap. Nothing stands out when everything is raised."
        >
          <Scene>
            <span className="brand-float-groups">
              {groups.map((rows) => (
                <Settings
                  key={rows[0].name}
                  rows={rows}
                  shadow="var(--scene-shadow-3)"
                />
              ))}
            </span>
          </Scene>
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict
          kind="do"
          text="Give a collection of objects some depth. They can overlap and tilt like the real ones."
        >
          <Scene>
            <Postcards />
          </Scene>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t flatten objects into plain tiles. They lose what makes them worth collecting."
        >
          <Scene>
            <Postcards flat />
          </Scene>
        </Verdict>
      </VerdictPair>
      <VerdictPair>
        <Verdict
          kind="do"
          text="In dark mode, give raised surfaces a brighter color and a border as well as a shadow."
        >
          <Scene scheme="dark">
            <Menu />
          </Scene>
        </Verdict>
        <Verdict
          kind="dont"
          text="Don’t rely on a shadow alone against a dark background."
        >
          <Scene scheme="dark">
            <Menu className="brand-float-plain" />
          </Scene>
        </Verdict>
      </VerdictPair>
    </>
  );
}

const TINTS: readonly { picture: SceneName; tone: string }[] = [
  { picture: 'red-rock-day', tone: 'clay' },
  { picture: 'strip-night', tone: 'blue' },
  { picture: 'downtown-night', tone: 'plum' },
];

/** Pictures whose soft shadow takes their own color. */
export function ShadowTints() {
  return (
    <figure className="brand-asset brand-color-figure">
      <div className="brand-color-scenes" aria-hidden="true">
        {SCHEMES.map((scheme) => (
          <div
            key={scheme}
            className="brand-elevation-scene"
            style={sceneColors(scheme)}
          >
            <div className="brand-tints">
              {TINTS.map(({ picture, tone }) => (
                <span
                  key={picture}
                  style={
                    {
                      '--tint': system.chart.find(({ name }) => name === tone)
                        ?.light,
                    } as CSSProperties
                  }
                >
                  <ScenePicture name={picture} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}

interface WindowProps {
  title: string;
  /** Draws the example as a phone or as a wider window. */
  device?: 'phone' | 'window';
  titleShadow?: string;
  children: ReactNode;
}

/** Pictures scrolled under a title bar, with something over them. */
function AppWindow({ title, device, titleShadow, children }: WindowProps) {
  return (
    <div
      className={
        device ? 'brand-float-window brand-float-device' : 'brand-float-window'
      }
      data-device={device}
    >
      <span
        className="brand-float-title"
        style={titleShadow ? shadowOf(titleShadow) : undefined}
      >
        {title}
        <Icon
          name={device === 'window' ? 'more-horizontal' : 'search'}
          size={18}
        />
      </span>
      <div className="brand-float-pictures">
        {PICTURES.concat(PICTURES).map((name, index) => (
          <ScenePicture key={index} name={name} />
        ))}
      </div>
      {children}
    </div>
  );
}

/** A bar attached to an edge, and one that floats. */
export function AttachedExamples() {
  return (
    <VerdictPair>
      <Verdict
        kind="do"
        text="Use blur where a bar touches an edge. Where it doesn’t, use a solid fill and a shadow."
      >
        <div
          className="brand-preview brand-layout-stage"
          style={sceneVars('light')}
          aria-hidden="true"
        >
          <AppWindow title="Las Vegas">
            <Toolbar className="brand-float-place" />
          </AppWindow>
        </div>
      </Verdict>
      <Verdict
        kind="dont"
        text="Don’t put a shadow on something attached to an edge. It looks detached when it isn’t."
      >
        <div
          className="brand-preview brand-layout-stage"
          style={sceneVars('light')}
          aria-hidden="true"
        >
          <AppWindow title="Las Vegas" titleShadow="var(--scene-shadow-3)">
            <span
              className="brand-attached"
              style={shadowOf('var(--scene-shadow-3)')}
            >
              {TOOLS.map((icon) => (
                <span key={icon}>
                  <Icon name={icon} size={18} />
                </span>
              ))}
            </span>
          </AppWindow>
        </div>
      </Verdict>
    </VerdictPair>
  );
}

/** The gaps a floating toolbar keeps on a phone and in a wider window. */
export function FloatingPlacement() {
  const [, ...placement] = system.floating;
  return (
    <>
      <figure className="brand-asset">
        <div
          className="brand-preview brand-layout-stage"
          style={sceneVars('light')}
          aria-hidden="true"
        >
          <div className="brand-float-devices">
            <AppWindow title="Las Vegas" device="phone">
              <Toolbar className="brand-float-place" />
            </AppWindow>
            <AppWindow title="Las Vegas" device="window">
              <Menu className="brand-raised brand-float-place" />
              <Toolbar className="brand-float-place" />
            </AppWindow>
          </div>
        </div>
        <figcaption>
          <h4>One toolbar in two windows</h4>
          <p>
            On the phone, the safe area sets the gap. The wider window keeps
            16px.
          </p>
        </figcaption>
      </figure>
      <Rules items={placement} />
    </>
  );
}
