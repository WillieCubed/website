import type { CSSProperties } from 'react';

import { ChapterOverview, Rules } from '@/components/brand/Chapter';
import DataTable from '@/components/brand/DataTable';
import {
  DurationDemo,
  EasingDemo,
  MotionInterface,
  type MotionTiming,
} from '@/components/brand/MotionDemos';
import SectionHeading from '@/components/brand/SectionHeading';
import { sceneVars } from '@/components/brand/scene';

import { system } from '@/lib/brand/system';

const { duration: DURATIONS, easing: EASINGS } = system.motion;

/** The examples are drawn in light, and the theme example also needs dark. */
const EXAMPLE_COLORS = {
  ...sceneVars('light'),
  '--scene-dark-surface': system.schemes.dark.surface,
  '--scene-dark-on-surface': system.schemes.dark['on-surface'],
  '--scene-dark-primary': system.schemes.dark.primary,
} as CSSProperties;

function durationOf(name: string) {
  const entry = DURATIONS.find((item) => item.name === name);
  if (!entry) throw new Error(`The brand system has no ${name} duration`);
  return entry;
}

function easingOf(name: string) {
  const entry = EASINGS.find((item) => item.name === name);
  if (!entry) throw new Error(`The brand system has no ${name} easing`);
  return entry;
}

/** Each duration with the curve it runs on. */
const timing = (duration: string, easing: string): MotionTiming => ({
  name: duration,
  duration: durationOf(duration).value,
  easing: easingOf(easing).value,
});

const DURATION_DEMOS = [
  {
    kind: 'effects',
    title: 'Effects',
    timing: timing('effects', 'effects'),
    use: 'Hover, press, and focus. A color or opacity change that confirms the control noticed.',
  },
  {
    kind: 'shape',
    title: 'Shape',
    timing: timing('shape', 'standard'),
    use: 'A control that grows, shrinks, or changes outline, like a search button opening into a field.',
  },
  {
    kind: 'transition',
    title: 'Transition',
    timing: timing('transition', 'standard'),
    use: 'An element that moves from one place to another, like a title carried between two pages.',
  },
  {
    kind: 'theme',
    title: 'Theme',
    timing: timing('theme', 'theme'),
    use: 'The whole view changing between light and dark. The largest change gets the longest time.',
  },
] as const;

const EASING_TITLES: Record<string, string> = {
  standard: 'Standard',
  theme: 'Theme',
  effects: 'Effects',
};

const PRINCIPLES = [
  {
    title: 'Motion follows an action',
    text: 'Something moves because a person pressed, hovered, focused, navigated, or changed a setting. Nothing loops, pulses, or plays when a page loads.',
  },
  {
    title: 'Time matches the size of the change',
    text: 'Feedback on a control takes 160ms. A larger change gets more time because the eye has further to follow: 350ms for a shape, 420ms for a move, 520ms for the whole scheme.',
  },
  {
    title: 'Elements keep their identity',
    text: 'When the same element appears before and after a change, it moves between the two positions. It does not fade out in one place and fade in at another.',
  },
  {
    title: 'Every curve settles',
    text: 'All three curves start quickly and slow into place. None of them bounces or overshoots.',
  },
];

const AVOID = [
  {
    title: 'Looping or ambient animation',
    text: 'Movement that never ends competes with the content for attention.',
  },
  {
    title: 'Animation on page load',
    text: 'Content appears in place. An entrance animation delays reading and carries no information.',
  },
  {
    title: 'Bounce, spring, and overshoot',
    text: 'An element that passes its target and returns reads as playful once and slow every time after.',
  },
  {
    title: 'Anything longer than 520ms',
    text: 'The scheme change is the upper limit. A longer animation makes the interface wait for itself.',
  },
  {
    title: 'Scroll-driven effects',
    text: 'Parallax and scroll-triggered reveals take control of something the reader is steering.',
  },
  {
    title: 'Several things moving at once',
    text: 'One change is shown at a time, so it is clear what the action did.',
  },
];

const REDUCED = [
  {
    change: 'Hover, press, and focus',
    standard: 'Color changes over 160ms',
    reduced: 'Color changes at once',
  },
  {
    change: 'A control changing shape',
    standard: 'Resizes over 350ms',
    reduced: 'Shown at its final size',
  },
  {
    change: 'An element moving',
    standard: 'Travels over 420ms',
    reduced: 'Shown in its final place',
  },
  {
    change: 'Light and dark',
    standard: 'Colors blend over 520ms',
    reduced: 'Colors switch at once',
  },
];

function Examples() {
  return (
    <>
      <section aria-labelledby="motion-durations">
        <SectionHeading id="motion-durations">Durations</SectionHeading>
        <p className="brand-section-note">
          Four durations, each tied to one kind of change. Press Play to run an
          example, and press it again to run it back.
        </p>
        <div className="brand-grid brand-grid-wide" style={EXAMPLE_COLORS}>
          {DURATION_DEMOS.map((demo) => (
            <DurationDemo key={demo.kind} {...demo} />
          ))}
        </div>
      </section>

      <section aria-labelledby="motion-easing">
        <SectionHeading id="motion-easing">Easing</SectionHeading>
        <p className="brand-section-note">
          Three curves. Each graph plots progress against time, and the marker
          under it travels on that curve over {durationOf('transition').value}.
        </p>
        <div className="brand-grid" style={EXAMPLE_COLORS}>
          {EASINGS.map((easing) => (
            <EasingDemo
              key={easing.name}
              title={EASING_TITLES[easing.name] ?? easing.name}
              use={easing.use}
              timing={{
                name: easing.name,
                duration: durationOf('transition').value,
                easing: easing.value,
              }}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="motion-interface">
        <SectionHeading id="motion-interface">In an interface</SectionHeading>
        <p className="brand-section-note">
          Working controls. The selection slides on the shape duration, the
          switch does the same, and the button’s color answers on the effects
          duration.
        </p>
        <figure className="brand-asset">
          <div
            className="brand-preview brand-motion-interface-stage"
            style={EXAMPLE_COLORS}
          >
            <MotionInterface
              effects={timing('effects', 'effects')}
              shape={timing('shape', 'standard')}
            />
          </div>
          <figcaption>
            <h3>Three controls</h3>
            <p>
              Each one moves only when it is used, and only the part that
              changed moves.
            </p>
          </figcaption>
        </figure>
      </section>
    </>
  );
}

function Reference() {
  return (
    <section aria-labelledby="motion-reference">
      <SectionHeading id="motion-reference">Reference</SectionHeading>
      <p className="brand-section-note">
        Every motion value. Filter by group or sort a column. Select a value to
        copy it.
      </p>
      <DataTable
        caption="Motion values"
        noun="values"
        searchable={false}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'token', label: 'Token', kind: 'copy' },
          { key: 'value', label: 'Value', kind: 'copy' },
          { key: 'use', label: 'Use', prose: true },
        ]}
        rows={[
          ...DURATIONS.map((item) => ({
            group: 'Durations',
            values: {
              name: `${item.name} duration`,
              token: `--wc-duration-${item.name}`,
              value: item.value,
              use: item.use,
            },
          })),
          ...EASINGS.map((item) => ({
            group: 'Easing',
            values: {
              name: `${item.name} easing`,
              token: `--wc-ease-${item.name}`,
              value: item.value,
              use: item.use,
            },
          })),
        ]}
      />
    </section>
  );
}

export default function MotionSection() {
  return (
    <section className="brand-chapter" aria-labelledby="motion">
      <h1 id="motion" tabIndex={-1}>
        Motion
      </h1>
      <ChapterOverview chapter="motion">
        <p className="brand-section-note">
          Motion shows what an action did. A control changes when it is pressed,
          and an element travels from where it was to where it ends up. Nothing
          moves until someone acts, so movement on screen always means something
          happened.
        </p>
        <p className="brand-section-note">
          Four durations and three easing curves cover every case.
        </p>
      </ChapterOverview>

      <section aria-labelledby="motion-principles">
        <SectionHeading id="motion-principles">Principles</SectionHeading>
        <Rules items={PRINCIPLES} />
      </section>

      <Examples />

      <section aria-labelledby="motion-reduced">
        <SectionHeading id="motion-reduced">Reduced motion</SectionHeading>
        <p className="brand-section-note">
          Some people ask their device to reduce motion. For them every change
          still happens, with the movement removed. The examples on this page
          follow the same rule.
        </p>
        <DataTable
          caption="With and without motion"
          noun="changes"
          searchable={false}
          columns={[
            { key: 'change', label: 'Change' },
            { key: 'standard', label: 'Standard', prose: true },
            { key: 'reduced', label: 'Reduced motion', prose: true },
          ]}
          rows={REDUCED.map((values) => ({ values }))}
        />
      </section>

      <section aria-labelledby="motion-avoid">
        <SectionHeading id="motion-avoid">What to avoid</SectionHeading>
        <Rules items={AVOID} />
      </section>

      <Reference />
    </section>
  );
}
