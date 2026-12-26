import { Children, type ReactNode, isValidElement } from 'react';

import BlueskyIcon from '@/components/icons/BlueskyIcon';
import Icon from '@/components/icons/Icon';
import SpotifyIcon from '@/components/icons/SpotifyIcon';
import ThreadsIcon from '@/components/icons/ThreadsIcon';

import './site.css';
import './styles/buttons.css';

export interface ButtonStyle {
  variant?: 'surface' | 'outlined' | 'tonal' | 'primary' | 'quiet';
  iconOnly?: boolean;
  /** Which half of a split button this is. The two halves face each other. */
  split?: 'start' | 'end';
  size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large';
}

export function buttonClass(
  { variant = 'surface', iconOnly = false, split }: ButtonStyle,
  className = ''
): string {
  return Array.from(
    new Set([
      'site-button',
      'site-control',
      `site-button-${variant}`,
      ...(iconOnly ? ['site-button-icon'] : []),
      ...(split ? [`site-button-split-${split}`] : []),
      ...className.split(' '),
    ])
  )
    .filter(Boolean)
    .join(' ');
}

const ICONS: unknown[] = [Icon, BlueskyIcon, SpotifyIcon, ThreadsIcon];

const isIcon = (child: ReactNode) =>
  isValidElement(child) && ICONS.includes(child.type);

/**
 * Which ends of the label hold an icon. An icon carries empty space around
 * its drawing, so the button pads that side less.
 */
export function iconSides(children: ReactNode): string | undefined {
  const parts = Children.toArray(children);
  const sides = [
    ...(isIcon(parts[0]) ? ['start'] : []),
    ...(isIcon(parts[parts.length - 1]) ? ['end'] : []),
  ];
  return sides.join(' ') || undefined;
}

/** The two smallest sizes draw a surface smaller than their touch target. */
export function hasSurface(size: ButtonStyle['size']): boolean {
  return size === 'extra-small' || size === 'small';
}
