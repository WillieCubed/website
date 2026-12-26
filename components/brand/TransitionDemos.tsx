'use client';

import type { ReactNode } from 'react';

import { ListRow, ScenePicture } from '@/components/brand/ExampleParts';
import Mark from '@/components/brand/Mark';
import { type MotionTiming, PlayStage } from '@/components/brand/MotionDemos';
import { Verdict } from '@/components/brand/Verdict';
import Icon, { type IconName } from '@/components/icons/Icon';

export type TransitionKind =
  | 'neighbor'
  | 'menu'
  | 'remove'
  | 'reverse'
  | 'entrance'
  | 'loop'
  | 'bounce';

interface TransitionScene {
  /** What the example shows, for the button's accessible name. */
  label: string;
  do: string;
  dont: string;
  drawing: ReactNode;
  /** A different drawing for the wrong way, when it needs one. */
  wrong?: ReactNode;
  /** Milliseconds before the example returns to rest by itself. */
  rest?: Record<'do' | 'dont', number>;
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

const SONGS = ['Night Ferry', 'Red Line', 'Neon Hills'];

/** A trip’s menu, open or closed by the example around it. */
const MENU_DRAWING = (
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
);

const HOME = (
  <>
    <span className="brand-entrance-bar">
      <Mark replay className="brand-entrance-mark" />
      Willie Chalmers III
    </span>
    <ScenePicture name="red-rock-day" eager />
    <strong>A morning at Red Rock</strong>
  </>
);

const SCENES: Record<TransitionKind, TransitionScene> = {
  neighbor: {
    label: 'next day',
    do: 'Slide the content that changes. Fade headings that stay in place to their new words.',
    dont: 'Don’t move elements that both views share, like headings and controls.',
    drawing: (
      <span className="brand-window brand-days">
        {DAYS.map(({ name }) => (
          <strong key={name} className="brand-days-name">
            {name}
          </strong>
        ))}
        <span className="brand-days-bar">
          <Icon name="arrow-left" size={18} />
          <Icon name="arrow-right" size={18} />
        </span>
        {DAYS.map(({ name, stops }) => (
          <span key={name} className="brand-days-page">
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
    do: 'Open menus, sheets, and dialogs from the control that triggers them, and close them back into it.',
    dont: 'Don’t bring a surface in from an unrelated direction. It hides what the surface belongs to.',
    drawing: MENU_DRAWING,
  },
  remove: {
    label: 'removed item',
    do: 'When an item leaves, move the remaining items into its space.',
    dont: 'Don’t let items jump to new positions. It’s hard to tell what changed.',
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
    do: 'When someone reverses a change partway, turn it around from its current position.',
    dont: 'Don’t finish a change before reversing it.',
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
  entrance: {
    label: 'first visit',
    do: 'Play an entrance while content is already readable.',
    dont: 'Don’t cover content with an entrance.',
    drawing: <span className="brand-window brand-entrance">{HOME}</span>,
    wrong: (
      <span className="brand-window brand-entrance">
        {HOME}
        <span className="brand-entrance-cover">
          <Mark replay />
        </span>
      </span>
    ),
    rest: { do: 1000, dont: 2000 },
  },
  loop: {
    label: 'loop',
    do: 'Loop to show ongoing activity, and stop when the activity stops.',
    dont: 'Don’t loop an element to get attention. It distracts from the content.',
    drawing: (
      <span className="brand-window brand-songs">
        {SONGS.map((song, index) => (
          <ListRow key={song} icon="music" name={song}>
            {index === 0 && (
              <span className="brand-songs-bars">
                <span />
                <span />
                <span />
              </span>
            )}
          </ListRow>
        ))}
      </span>
    ),
    wrong: (
      <span className="brand-window brand-songs">
        <ListRow icon="music" name="Desert Choir" />
        <ListRow icon="map-pin" name="Harbor Hall" />
        <span className="brand-songs-tickets">Get tickets</span>
      </span>
    ),
    rest: { do: 3000, dont: 3000 },
  },
  bounce: {
    label: 'bounce',
    do: 'Use a small bounce to celebrate an action.',
    dont: 'Don’t bounce elements people use often. Text is hard to read until it settles.',
    drawing: (
      <span className="brand-window brand-photo">
        <ScenePicture name="strip-night" eager />
        <span className="brand-photo-actions">
          <span className="brand-photo-heart">
            <Icon name="heart" size={24} />
            <Icon name="heart" size={24} />
          </span>
          <Icon name="share" size={24} />
        </span>
      </span>
    ),
    wrong: MENU_DRAWING,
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
  const { label, drawing, wrong, rest, ...text } = SCENES[scene];
  const side = kind === 'do' ? 'do' : 'don’t';
  const turnAfter =
    scene === 'reverse' ? parseFloat(timing.duration) * TURN_AT : rest?.[kind];
  return (
    <Verdict kind={kind} text={text[kind]}>
      <PlayStage
        label={`${label}, ${side}`}
        timing={timing}
        turnAfter={turnAfter}
      >
        <div className="brand-transition" data-scene={scene} data-side={kind}>
          {kind === 'dont' ? (wrong ?? drawing) : drawing}
        </div>
      </PlayStage>
    </Verdict>
  );
}
