'use client';

import type { ReactNode } from 'react';

import {
  Field,
  type SceneName,
  ScenePicture,
} from '@/components/brand/ExampleParts';
import { type MotionTiming, PlayStage } from '@/components/brand/MotionDemos';
import { Verdict } from '@/components/brand/Verdict';
import Icon from '@/components/icons/Icon';

type VerdictKind = 'do' | 'dont';

const side = (kind: VerdictKind) => (kind === 'do' ? 'do' : 'don’t');

interface EventRow {
  name: string;
  time: string;
  picture: SceneName;
}

const EVENTS: readonly EventRow[] = [
  { name: 'Red Rock hike', time: '8:00 AM', picture: 'red-rock-day' },
  { name: 'Art walk', time: '2:00 PM', picture: 'downtown-day' },
  { name: 'Fountains', time: '9:00 PM', picture: 'strip-night' },
];
const OPENED = 1;

interface ListDetailDemoProps {
  kind: VerdictKind;
  timing: MotionTiming;
  text: string;
}

/** A list whose second row opens into its page, and closes back into place. */
export function ListDetailDemo({ kind, timing, text }: ListDetailDemoProps) {
  return (
    <Verdict kind={kind} text={text}>
      <PlayStage label={`list to detail, ${side(kind)}`} timing={timing}>
        <div className="brand-open">
          <span className="brand-open-bar">
            <span className="brand-open-back">
              <Icon name="arrow-left" size={18} />
            </span>
            Saturday
          </span>
          <span className="brand-open-view">
            {EVENTS.map(({ name, time, picture }, index) => (
              <span
                key={name}
                className="brand-open-item"
                data-opens={index === OPENED || undefined}
              >
                <span className="brand-open-picture">
                  <ScenePicture name={picture} />
                </span>
                <span className="brand-open-name">{name}</span>
                <span className="brand-open-time">{time}</span>
                {index === OPENED && (
                  <span className="brand-open-text">
                    Galleries and studios on Main Street stay open late.
                  </span>
                )}
              </span>
            ))}
          </span>
        </div>
      </PlayStage>
    </Verdict>
  );
}

type StabilityKind = 'label' | 'picture' | 'error';

const STABILITY_TEXT: Record<StabilityKind, Record<VerdictKind, string>> = {
  label: {
    do: 'Size a control for its longest label, so the elements around it stay in place.',
    dont: 'Don’t let a label change move other elements.',
  },
  picture: {
    do: 'Reserve space for media while it loads.',
    dont: 'Don’t let loading media push content down.',
  },
  error: {
    do: 'Reserve space for messages that may appear.',
    dont: 'Don’t let a message move controls. People can press the wrong one.',
  },
};

/** The parts of each example. The part marked still should never move. */
const STABILITY_SCENES: Record<StabilityKind, ReactNode> = {
  label: (
    <>
      <span className="brand-stable-title">Rename list</span>
      <Field label="Name" value="Packing" />
      <span className="brand-stable-actions">
        <span className="brand-stable-button" data-main>
          <span data-before>
            <Icon name="check" size={18} />
            Save
          </span>
          <span data-after>
            <Icon name="loader" size={18} />
            Saving changes
          </span>
        </span>
        <span className="brand-stable-button" data-still>
          Cancel
        </span>
      </span>
    </>
  ),
  picture: (
    <>
      <span className="brand-stable-picture">
        <ScenePicture name="downtown-day" eager />
      </span>
      <span className="brand-stable-text" data-still>
        <strong>Main Street closes to cars</strong>
        Walk, bike, or take the bus on Saturday.
      </span>
    </>
  ),
  error: (
    <>
      <Field label="Date" value="February 30" icon="calendar" />
      <span className="brand-stable-error">Enter a real date</span>
      <span className="brand-stable-button" data-main data-still>
        <span>
          Continue
          <Icon name="arrow-right" size={18} />
        </span>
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
  return (
    <Verdict kind={kind} text={STABILITY_TEXT[change][kind]}>
      <PlayStage label={`${change} change, ${side(kind)}`} timing={timing}>
        <div
          className="brand-stable"
          data-change={change}
          data-reserved={kind === 'do' || undefined}
        >
          {STABILITY_SCENES[change]}
        </div>
      </PlayStage>
    </Verdict>
  );
}
