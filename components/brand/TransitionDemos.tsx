'use client';

import type { ReactNode } from 'react';

import { ListRow } from '@/components/brand/ExampleParts';
import { type MotionTiming, PlayStage } from '@/components/brand/MotionDemos';
import { Verdict } from '@/components/brand/Verdict';
import Icon, { type IconName } from '@/components/icons/Icon';

export type TransitionKind = 'neighbor' | 'menu' | 'remove' | 'reverse';

interface TransitionScene {
  /** What Play runs, for the button's accessible name. */
  label: string;
  do: string;
  dont: string;
  drawing: ReactNode;
}

interface Stop {
  icon: IconName;
  name: string;
  time: string;
}

const DAYS: readonly { name: string; stops: readonly Stop[] }[] = [
  {
    name: 'Saturday',
    stops: [
      { icon: 'walk', name: 'Red Rock hike', time: '8:00 AM' },
      { icon: 'camera', name: 'Art walk', time: '2:00 PM' },
    ],
  },
  {
    name: 'Sunday',
    stops: [
      { icon: 'ship', name: 'Harbor ferry', time: '10:40 AM' },
      { icon: 'music', name: 'Concert', time: '7:00 PM' },
    ],
  },
];

const MENU: readonly { icon: IconName; name: string }[] = [
  { icon: 'pen-line', name: 'Rename' },
  { icon: 'share', name: 'Share' },
  { icon: 'trash', name: 'Delete' },
];

const SCENES: Record<TransitionKind, TransitionScene> = {
  neighbor: {
    label: 'next day',
    do: 'Slide to the next day in the direction the person pressed. Going back slides the other way.',
    dont: 'Don’t fade one day into another. The words overlap, and nothing shows which day came first.',
    drawing: (
      <span className="brand-window brand-days">
        <span className="brand-days-bar">
          <Icon name="arrow-left" size={18} />
          <Icon name="arrow-right" size={18} />
        </span>
        {DAYS.map(({ name, stops }) => (
          <span key={name} className="brand-days-page">
            <strong>{name}</strong>
            {stops.map((stop) => (
              <ListRow key={stop.name} icon={stop.icon} name={stop.name}>
                <span className="brand-list-end">{stop.time}</span>
              </ListRow>
            ))}
          </span>
        ))}
      </span>
    ),
  },
  menu: {
    label: 'menu',
    do: 'Grow a menu out of the button that opens it, and close it back into the button.',
    dont: 'Don’t bring a menu in from somewhere else. It hides which item it belongs to.',
    drawing: (
      <span className="brand-window brand-menu">
        <ListRow icon="calendar" name="Weekend trip">
          <span className="brand-menu-button">
            <Icon name="more-horizontal" size={18} />
          </span>
        </ListRow>
        <ListRow icon="check" name="Packing" />
        <ListRow icon="camera" name="Photos" />
        <span className="brand-menu-list">
          {MENU.map(({ icon, name }) => (
            <span key={name}>
              <Icon name={icon} size={18} />
              {name}
            </span>
          ))}
        </span>
      </span>
    ),
  },
  remove: {
    label: 'removed item',
    do: 'Move the rest of the list into the space.',
    dont: 'Don’t let the list jump. It’s hard to tell which row left.',
    drawing: (
      <span className="brand-window brand-remove">
        <ListRow icon="bus" name="Night bus">
          <span className="brand-list-end">6 min</span>
        </ListRow>
        <span className="brand-remove-row">
          <ListRow icon="train" name="Red Line">
            <Icon name="trash" size={18} />
          </ListRow>
        </span>
        <ListRow icon="ship" name="Harbor ferry">
          <span className="brand-list-end">14 min</span>
        </ListRow>
        <ListRow icon="bike" name="Bike share">
          <span className="brand-list-end">2 min</span>
        </ListRow>
      </span>
    ),
  },
  reverse: {
    label: 'undo halfway',
    do: 'Turn around from where the card is when someone presses Undo.',
    dont: 'Don’t jump to the end and run back from there.',
    drawing: (
      <span className="brand-motion-board">
        <span>To do</span>
        <span>Done</span>
        <span className="brand-motion-tile">
          <Icon name="ship" size={18} />
          Book ferry
        </span>
      </span>
    ),
  },
};

/** How much of the move runs before the reversed example turns around. */
const TURN_AT = 0.2;

interface TransitionDemoProps {
  kind: 'do' | 'dont';
  scene: TransitionKind;
  timing: MotionTiming;
}

/** One kind of transition, run the right way or the wrong way. */
export function TransitionDemo({ kind, scene, timing }: TransitionDemoProps) {
  const { label, drawing, ...text } = SCENES[scene];
  const side = kind === 'do' ? 'do' : 'don’t';
  const turnAfter =
    scene === 'reverse' ? parseFloat(timing.duration) * TURN_AT : undefined;
  return (
    <Verdict kind={kind} text={text[kind]}>
      <PlayStage
        label={`${label}, ${side}`}
        timing={timing}
        turnAfter={turnAfter}
      >
        <div className="brand-transition" data-scene={scene} data-side={kind}>
          {drawing}
        </div>
      </PlayStage>
    </Verdict>
  );
}
