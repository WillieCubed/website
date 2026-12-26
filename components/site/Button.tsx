import type { ComponentProps } from 'react';

import {
  type ButtonStyle,
  buttonClass,
  hasSurface,
  iconSides,
} from './button-class';

/** Site controls share typography, hit area, focus and state treatment. */
interface ButtonProps extends ComponentProps<'button'>, ButtonStyle {}

export default function Button({
  variant,
  iconOnly,
  split,
  className,
  size,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      data-control-size={size}
      data-icon={iconSides(children)}
      {...props}
      className={buttonClass({ variant, iconOnly, split }, className)}
    >
      {hasSurface(size) ? (
        <span className="site-control__surface">{children}</span>
      ) : (
        children
      )}
    </button>
  );
}
