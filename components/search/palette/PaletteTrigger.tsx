'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

import Icon from '@/components/icons/Icon';
import '@/components/site/styles/buttons.css';

import { usePalette } from './PaletteProvider';
import './palette.css';

const subscribe = () => () => {};

/**
 * ⌘ on Apple platforms, Ctrl elsewhere. The server cannot know, so it
 * renders no hint and the client fills it in after hydration.
 */
function useShortcutLabel(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      const platform =
        (navigator as Navigator & { userAgentData?: { platform?: string } })
          .userAgentData?.platform || navigator.platform;
      return /mac|iphone|ipad/i.test(platform) ? '⌘K' : 'Ctrl K';
    },
    () => null
  );
}

interface PaletteTriggerProps {
  /**
   * `rail` is the homepage's search bar with the shortcut hint; `compact`
   * is the top bar's smaller button.
   */
  size: 'rail' | 'compact';
  glass?: boolean;
}

const SIZES = {
  rail: {
    controlSize: 'medium',
    label: 'Search or jump to',
    iconSize: 20,
    icon: undefined,
    className:
      'w-full max-w-[720px] gap-3 py-0 pr-6 pl-5 text-base [font-family:inherit] [line-height:inherit]',
  },
  compact: {
    controlSize: undefined,
    label: 'Search',
    iconSize: 18,
    icon: 'start',
    className: 'palette-trigger--compact site-button',
  },
} as const;

/**
 * Opens the command palette. The button is a tonal container that grows
 * into the palette's card and shrinks back into it on close.
 */
export default function PaletteTrigger({
  size,
  glass = false,
}: PaletteTriggerProps) {
  const { open, register } = usePalette();
  const ref = useRef<HTMLButtonElement>(null);
  const keyboardRef = useRef(false);
  const shortcut = useShortcutLabel();
  const style = SIZES[size];

  useEffect(() => {
    if (!ref.current) return;
    return register(ref.current);
  }, [register]);

  return (
    // A native submission keeps search usable before hydration and without JS.
    <form
      action="/search"
      className="palette-trigger-form"
      onSubmit={(event) => {
        event.preventDefault();
        const keyboard = keyboardRef.current;
        keyboardRef.current = false;
        open(ref.current, { keyboard });
      }}
    >
      <button
        ref={ref}
        type="submit"
        data-control-size={style.controlSize}
        data-icon={style.icon}
        className={`palette-trigger site-control no-underline ${style.className}${glass ? ' site-glass' : ''}`}
        aria-haspopup="dialog"
        aria-label={style.label}
        aria-keyshortcuts="Meta+K Control+K"
        onPointerDown={() => {
          keyboardRef.current = false;
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            keyboardRef.current = true;
          }
        }}
      >
        <Icon name="search" size={style.iconSize} className="flex-none" />
        <span
          className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap${size === 'compact' ? ' max-[599px]:absolute max-[599px]:size-px max-[599px]:[clip-path:inset(50%)]' : ''}`}
        >
          {size === 'rail' ? 'Search or jump to…' : 'Search'}
        </span>
        {/* Hidden from the accessible name, which aria-keyshortcuts covers. */}
        <kbd
          className={`palette-trigger__key ml-auto font-mono text-[13px] leading-none font-medium tracking-[.02em]${size === 'compact' ? ' hidden' : ''}`}
          aria-hidden="true"
        >
          {shortcut}
        </kbd>
      </button>
    </form>
  );
}
