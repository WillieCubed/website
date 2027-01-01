import type { CSSProperties } from 'react';

import { ListDetailDemo, StabilityDemo } from '@/components/brand/ChangeDemos';
import { Rules } from '@/components/brand/Chapter';
import DataTable from '@/components/brand/DataTable';
import {
  DurationDemo,
  EasingDemo,
  MotionInterface,
  type MotionTiming,
} from '@/components/brand/MotionDemos';
import {
  TransitionDemo,
  type TransitionKind,
} from '@/components/brand/TransitionDemos';
import { VerdictPair } from '@/components/brand/Verdict';
import { sceneVars } from '@/components/brand/scene';

import { system } from '@/lib/brand/system';

const { duration: DURATIONS, easing: EASINGS } = system.motion;

/** The examples are drawn in light, and the theme example also needs dark. */
const EXAMPLE_COLORS = {
  ...sceneVars('light'),
  '--scene-dark-surface': system.schemes.dark.surface,
  '--scene-dark-on-surface': system.schemes.dark['on-surface'],
  '--scene-dark-primary': system.schemes.dark.primary,
  '--scene-dark-on-primary': system.schemes.dark['on-primary'],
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
    use: 'Hover, press, and focus. A color or opacity change that confirms a control responded.',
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
    use: 'An element that moves from one place to another, like a task moved to Done.',
  },
  {
    kind: 'theme',
    title: 'Theme',
    timing: timing('theme', 'theme'),
    use: 'A switch between light and dark. The largest change gets the longest time.',
  },
] as const;

const EASING_TITLES: Record<string, string> = {
  standard: 'Standard',
  theme: 'Theme',
  effects: 'Effects',
  bounce: 'Bounce',
};

const PRINCIPLES = [
  {
    title: 'Motion should explain or delight',
    text: 'Most motion shows what an action did. Some is there for fun, like a brand mark that assembles on a first visit.',
  },
  {
    title: 'Time matches the size of the change',
    text: 'Feedback on controls takes 160ms, and so does anything opened from the keyboard, because people who use shortcuts already know what is coming. Larger changes get more time because there is more to follow: 350ms for shapes, 420ms for moves, and 520ms for color schemes.',
  },
  {
    title: 'Elements keep their identity',
    text: 'Elements that appear before and after a change move between their two positions. They don’t fade out in one place and fade in at another.',
  },
  {
    title: 'Playful motion should be small',
    text: 'Bounces suit rewards, like a filled heart after a like. Elements people use often, like menus and tabs, should settle without one.',
  },
];

const AVOID = [
  {
    title: 'Motion people have to wait for',
    text: 'People should be able to read and use content while an entrance plays.',
  },
  {
    title: 'Loops that mean nothing',
    text: 'Loops should show ongoing activity, like playback or loading, and stop when it does. Demonstrations can loop too, with a control to pause them.',
  },
  {
    title: 'Interface changes longer than 520ms',
    text: 'Color scheme changes are the upper limit. Entrances can take longer because nobody waits for them.',
  },
  {
    title: 'Motion that takes over scrolling',
    text: 'Pages should move exactly as far as people scroll them.',
  },
  {
    title: 'Unrelated things moving at once',
    text: 'Show one change at a time. Only what it affects should move, so it’s clear what an action did.',
  },
];

/** Which transition to use, by where the new content comes from. */
const PATTERNS = [
  {
    title: 'First-level and visual lists',
    text: 'Items expand into their detail views, and Back closes them into the same place.',
  },
  {
    title: 'Deep or often-used lists',
    text: 'The detail view slides in a short way from the side, and Back slides it out again. A full expansion gets slow when people repeat it all day.',
  },
  {
    title: 'Neighboring views',
    text: 'Content slides in the direction of travel, as it does between days, tabs, or steps. Headings and controls that both views share stay in place, and headings fade to their new words.',
  },
  {
    title: 'Menus, sheets, and dialogs',
    text: 'Temporary surfaces grow out of the control that opened them and close back into it.',
  },
  {
    title: 'Links within a page',
    text: 'Pages scroll smoothly to a linked section, so people can see where it sits. When it is more than three screens away, the page jumps to one screen from it and scrolls the rest.',
  },
  {
    title: 'Unrelated views',
    text: 'One view clears before another shows, so their words never overlap. Shared parts, like a top bar, stay in place.',
  },
];

const STABILITY_CHANGES = ['label', 'picture', 'error'] as const;

export function MotionPrinciples() {
  return <Rules items={PRINCIPLES} />;
}

export function MotionAvoid() {
  return <Rules items={AVOID} />;
}

/** Each duration on the kind of change it is for. */
export function DurationExamples() {
  return (
    <div className="brand-grid brand-grid-wide" style={EXAMPLE_COLORS}>
      {DURATION_DEMOS.map((demo) => (
        <DurationDemo key={demo.kind} {...demo} />
      ))}
    </div>
  );
}

/** Each easing curve, drawn and played over the transition duration. */
export function EasingExamples() {
  return (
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
  );
}

/** Opening an item from a list, with and without a transition. */
export function NavigationExamples() {
  return (
    <div style={EXAMPLE_COLORS}>
      <VerdictPair>
        <ListDetailDemo
          kind="do"
          timing={timing('transition', 'standard')}
          text="Expand an item into its detail view, and run the same change in reverse on Back."
        />
        <ListDetailDemo
          kind="dont"
          timing={{ ...timing('transition', 'standard'), duration: '0ms' }}
          text="Don’t switch views without a transition. Nothing shows how they relate."
        />
      </VerdictPair>
    </div>
  );
}

export function TransitionPatterns() {
  return <Rules items={PATTERNS} />;
}

/** Slower than any real change, so the moment it turns around can be seen. */
const SLOWED = { ...timing('transition', 'standard'), duration: '1400ms' };

/** The examples that don’t run at the pace of a transition. */
const PACES: Partial<Record<TransitionKind, MotionTiming>> = {
  reverse: SLOWED,
  bounce: timing('shape', 'bounce'),
};

interface TransitionExamplesProps {
  scenes: readonly TransitionKind[];
}

/** Transitions run the right way, beside the same ones run the wrong way. */
export function TransitionExamples({ scenes }: TransitionExamplesProps) {
  return (
    <div className="brand-transition-pairs" style={EXAMPLE_COLORS}>
      {scenes.map((scene) => {
        const pace = PACES[scene] ?? timing('transition', 'standard');
        return (
          <VerdictPair key={scene}>
            <TransitionDemo kind="do" scene={scene} timing={pace} />
            <TransitionDemo kind="dont" scene={scene} timing={pace} />
          </VerdictPair>
        );
      })}
    </div>
  );
}

/** Three changes of state that hold their layout, beside ones that don’t. */
export function StabilityExamples() {
  return (
    <div style={EXAMPLE_COLORS}>
      {STABILITY_CHANGES.map((change) => (
        <VerdictPair key={change}>
          <StabilityDemo
            kind="do"
            change={change}
            timing={timing('effects', 'effects')}
          />
          <StabilityDemo
            kind="dont"
            change={change}
            timing={timing('effects', 'effects')}
          />
        </VerdictPair>
      ))}
    </div>
  );
}

/** Working controls that use the durations as an interface would. */
export function ComponentExample() {
  const shape = timing('shape', 'standard');
  const effects = timing('effects', 'effects');
  return (
    <figure className="brand-asset">
      <div
        className="brand-preview brand-motion-interface-stage"
        style={EXAMPLE_COLORS}
      >
        <MotionInterface effects={effects} shape={shape} />
      </div>
      <figcaption>
        <h4>Segmented button, switch, and button</h4>
        <p>
          The selection and the switch move over {shape.duration} on the
          standard curve. The button changes color over {effects.duration} on
          the effects curve.
        </p>
      </figcaption>
    </figure>
  );
}

/** The same move with motion and with reduced motion, to play side by side. */
export function ReducedMotionExample() {
  const standard = timing('transition', 'standard');
  return (
    <div className="brand-grid brand-grid-wide" style={EXAMPLE_COLORS}>
      <DurationDemo
        kind="transition"
        title="Standard"
        timing={standard}
        use={`Elements travel to their new position over ${standard.duration}.`}
      />
      <DurationDemo
        kind="transition"
        title="Reduced motion"
        timing={{ ...standard, duration: '0ms' }}
        use="Elements appear in their new position at once."
      />
    </div>
  );
}

export function MotionTokens() {
  return (
    <DataTable
      caption="Motion tokens"
      noun="tokens"
      searchable={false}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'use', label: 'Use', prose: true },
        { key: 'token', label: 'Token', kind: 'copy' },
        { key: 'value', label: 'Value', kind: 'copy' },
      ]}
      rows={[
        ...DURATIONS.map((item) => ({
          group: 'Duration',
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
  );
}
