import type { ComponentProps } from 'react';

import { type ButtonStyle, buttonClass, hasSurface } from './button-class';

/** Site controls share typography, hit area, focus and state treatment. */
interface ButtonProps extends ComponentProps<'button'>, ButtonStyle {}

export default function Button({
  variant,
  iconOnly,
  className,
  size,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      data-control-size={size}
      {...props}
      className={buttonClass({ variant, iconOnly }, className)}
    >
      {hasSurface(size) ? (
        <span className="site-control__surface">{children}</span>
      ) : (
        children
      )}
    </button>
  );
}
