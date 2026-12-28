import {
  FILL_ICONS,
  type IconName,
  type IconSize,
  STROKE_ICONS,
  iconStrokeWidth,
  isFilledIcon,
  resolveIconSize,
} from '@/packages/brand/src/icons';
import type { SVGProps } from 'react';

export type { IconName, IconSize };

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number | IconSize;
  /** Read out by screen readers. Without it the icon is decoration. */
  title?: string;
}

/**
 * The small line icons the site uses inline: a 24-unit grid drawn in the
 * current text colour, so an icon follows whatever text it sits beside.
 */
export default function Icon({
  name,
  size = 16,
  title,
  className,
  ...rest
}: IconProps) {
  const filled = isFilledIcon(name);
  const px = resolveIconSize(size);
  const classes = ['wc-icon', className].filter(Boolean).join(' ');
  return (
    <svg
      className={classes}
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={iconStrokeWidth(px)}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title && <title>{title}</title>}
      <path d={filled ? FILL_ICONS[name] : STROKE_ICONS[name]} />
    </svg>
  );
}
