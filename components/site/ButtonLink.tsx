import SiteLink, { type SiteLinkProps } from '@/components/link/SiteLink';

import { type ButtonStyle, buttonClass, hasSurface } from './button-class';

interface ButtonLinkProps
  extends React.PropsWithChildren<SiteLinkProps>, ButtonStyle {}

/** The site button for an action that navigates. */
export default function ButtonLink({
  variant,
  iconOnly,
  className,
  size,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <SiteLink
      data-control-size={size}
      {...props}
      className={buttonClass({ variant, iconOnly }, className)}
    >
      {hasSurface(size) ? (
        <span className="site-control__surface">{children}</span>
      ) : (
        children
      )}
    </SiteLink>
  );
}
