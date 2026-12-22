'use client';

import { usePathname } from 'next/navigation';

import Mark from '@/components/brand/Mark';
import Icon from '@/components/icons/Icon';
import SiteLink from '@/components/link/SiteLink';

import Popover from './Popover';
import SiteNameTitle from './SiteNameTitle';

export type BreadcrumbMenuItem = {
  label: string;
  /** The crumb this item stands in for inside the ellipsis crumb's menu. */
  depth?: number;
} & (
  | { href: string; onSelect?: never }
  | { href?: never; onSelect: () => void }
);

interface BreadcrumbMenuProps {
  label: string;
  /** Names the menu when the visible label cannot, such as an ellipsis. */
  title?: string;
  href: string;
  items: BreadcrumbMenuItem[];
  showArrow: boolean;
  home?: boolean;
  prefetchHome?: boolean;
}

export default function BreadcrumbMenu({
  label,
  title,
  href,
  items,
  showArrow,
  home = false,
  prefetchHome = true,
}: BreadcrumbMenuProps) {
  const pathname = usePathname();

  if (home) {
    return (
      <SiteLink
        href={href}
        preview={false}
        prefetch={prefetchHome ? undefined : false}
        rel="author"
        aria-current={href === pathname ? 'page' : undefined}
        className="site-breadcrumb site-breadcrumb-name site-control font-semibold text-ink"
      >
        <span className="site-control__surface">
          <Mark className="site-breadcrumb-name__mark" />
          {/* Grows into the homepage headline's name on the way home. */}
          <SiteNameTitle size="small">
            <span className="site-breadcrumb-name__label" data-site-name>
              {label}
            </span>
          </SiteNameTitle>
        </span>
      </SiteLink>
    );
  }

  return (
    <Popover
      label={title ?? `Open menu for ${label}`}
      current={href === pathname}
      placement="breadcrumb"
      trigger={
        <span className="site-control__surface">
          <span className="site-breadcrumb-menu__label">{label}</span>
          {showArrow && (
            <span className="site-breadcrumb-menu__icon" aria-hidden="true">
              <Icon name="chevron-down" size={12} />
            </span>
          )}
        </span>
      }
      triggerClassName="site-breadcrumb site-breadcrumb-menu-trigger site-control"
      panelClassName="site-breadcrumb-menu"
    >
      <nav
        className="site-breadcrumb-menu__items"
        aria-label={title ?? `${label} destinations`}
      >
        {items.map((item) =>
          item.onSelect ? (
            <button
              key={item.label}
              type="button"
              className="site-breadcrumb-menu__link site-control text-left"
              data-popover-dismiss
              onClick={item.onSelect}
            >
              {item.label}
            </button>
          ) : (
            <SiteLink
              key={item.href}
              href={item.href}
              preview={false}
              className="site-breadcrumb-menu__link"
              data-depth={item.depth}
              aria-current={item.href === pathname ? 'page' : undefined}
              onClick={() => {
                if (item.href.startsWith('#')) {
                  document
                    .getElementById(item.href.slice(1))
                    ?.focus({ preventScroll: true });
                }
              }}
            >
              {item.label}
            </SiteLink>
          )
        )}
      </nav>
    </Popover>
  );
}
