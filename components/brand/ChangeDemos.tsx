'use client';

import { type ReactNode, useState } from 'react';

import {
  type MotionTiming,
  PlayButton,
  timingStyle,
} from '@/components/brand/MotionDemos';
import { Verdict } from '@/components/brand/Verdict';
import Icon, { type IconName } from '@/components/icons/Icon';

type VerdictKind = 'do' | 'dont';

const side = (kind: VerdictKind) => (kind === 'do' ? 'do' : 'don’t');

const PLACES: readonly { icon: IconName; name: string }[] = [
  { icon: 'compass', name: 'City walk' },
  { icon: 'music', name: 'Jazz night' },
  { icon: 'sun', name: 'Beach day' },
];
const OPENED = 1;

interface ListDetailDemoProps {
  kind: VerdictKind;
  timing: MotionTiming;
  text: string;
}

/** A list whose second row opens into its page, and closes back into place. */
export function ListDetailDemo({ kind, timing, text }: ListDetailDemoProps) {
  const [on, setOn] = useState(false);
  return (
    <Verdict
      kind={kind}
      text={text}
      action={
        <div className="brand-motion-controls">
          <PlayButton
            label={`list to detail, ${side(kind)}`}
            onPlay={() => setOn((value) => !value)}
          />
        </div>
      }
    >
      <div
        className="brand-preview brand-motion-stage"
        style={timingStyle(timing)}
        aria-hidden="true"
      >
        <div className="brand-open" data-on={on || undefined}>
          <span className="brand-open-bar">
            <span className="brand-open-back">
              <Icon name="arrow-left" size={18} />
            </span>
            Saturday
          </span>
          <span className="brand-open-view">
            {PLACES.map(({ icon, name }, index) => (
              <span
                key={name}
                className="brand-open-item"
                data-opens={index === OPENED || undefined}
              >
                <span className="brand-open-picture">
                  <Icon name={icon} size={20} />
                </span>
                <span className="brand-open-name">{name}</span>
                {index === OPENED && (
                  <span className="brand-lines">
                    <span />
                    <span />
                    <span />
                  </span>
                )}
              </span>
            ))}
          </span>
        </div>
      </div>
    </Verdict>
  );
}

type StabilityKind = 'label' | 'picture' | 'error';

const STABILITY_TEXT: Record<StabilityKind, Record<VerdictKind, string>> = {
  label: {
    do: 'Size a button for its longest label. Its neighbor stays put.',
    dont: 'Don’t let a new label push the button beside it.',
  },
  picture: {
    do: 'Hold the picture’s space while it loads.',
    dont: 'Don’t let a picture push down what someone is reading.',
  },
  error: {
    do: 'Keep a line under the field for its error.',
    dont: 'Don’t let an error move the button someone is about to press.',
  },
};

/** The parts of each example. The part marked still should never move. */
const STABILITY_SCENES: Record<StabilityKind, ReactNode> = {
  label: (
    <>
      <span className="brand-stable-button" data-main>
        <span data-before>Save</span>
        <span data-after>Saving changes</span>
      </span>
      <span className="brand-stable-button" data-still>
        Cancel
      </span>
    </>
  ),
  picture: (
    <>
      <span className="brand-stable-picture">
        <Icon name="map-pin" size={24} />
      </span>
      <span className="brand-stable-text" data-still>
        The ferry leaves from Pier 4 every half hour.
      </span>
    </>
  ),
  error: (
    <>
      <span className="brand-stable-field">February 30</span>
      <span className="brand-stable-error">Enter a real date</span>
      <span className="brand-stable-button" data-main data-still>
        Continue
      </span>
    </>
  ),
};

interface StabilityDemoProps {
  kind: VerdictKind;
  change: StabilityKind;
  timing: MotionTiming;
}

/** One change of state, with its space reserved or not. */
export function StabilityDemo({ kind, change, timing }: StabilityDemoProps) {
  const [on, setOn] = useState(false);
  return (
    <Verdict
      kind={kind}
      text={STABILITY_TEXT[change][kind]}
      action={
        <div className="brand-motion-controls">
          <PlayButton
            label={`${change} change, ${side(kind)}`}
            onPlay={() => setOn((value) => !value)}
          />
        </div>
      }
    >
      <div
        className="brand-preview brand-motion-stage"
        style={timingStyle(timing)}
        aria-hidden="true"
      >
        <div
          className="brand-stable"
          data-change={change}
          data-reserved={kind === 'do' || undefined}
          data-on={on || undefined}
        >
          {STABILITY_SCENES[change]}
        </div>
      </div>
    </Verdict>
  );
}
