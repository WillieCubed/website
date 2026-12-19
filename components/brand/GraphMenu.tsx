'use client';

import Icon from '@/components/icons/Icon';
import Popover from '@/components/site/Popover';

export interface GraphMenuOption {
  value: number;
  label: string;
}

export interface GraphMenuGroup {
  /** Heading above the options. Left out for a flat list. */
  label?: string;
  options: readonly GraphMenuOption[];
}

interface GraphMenuProps {
  label: string;
  value: number;
  groups: readonly GraphMenuGroup[];
  onChange: (value: number) => void;
}

/**
 * A labelled choice among a few named options, built on the site popover:
 * a trigger that shows the current option, and a panel of option buttons
 * that share the trigger's padding and corner.
 */
export default function GraphMenu({
  label,
  value,
  groups,
  onChange,
}: GraphMenuProps) {
  const current = groups
    .flatMap((group) => group.options)
    .find((option) => option.value === value);
  return (
    <div className="brand-graph-pick">
      <span className="brand-graph-pick__label">{label}</span>
      <Popover
        label={`${label}: ${current?.label ?? ''}`}
        width={280}
        trigger={
          <>
            <span className="brand-graph-menu__current">{current?.label}</span>
            <span className="brand-graph-menu__icon" aria-hidden="true">
              <Icon name="chevron-down" size={16} />
            </span>
          </>
        }
        triggerClassName="brand-graph-menu-trigger"
        panelClassName="brand-graph-menu"
      >
        {groups.map((group) => (
          <div
            key={group.label ?? 'options'}
            role="group"
            aria-label={group.label}
            className="brand-graph-menu__group"
          >
            {group.label && (
              <p className="brand-graph-menu__heading" aria-hidden="true">
                {group.label}
              </p>
            )}
            {group.options.map((option) => (
              <button
                key={option.value}
                type="button"
                className="brand-graph-menu__item site-control"
                aria-current={option.value === value ? 'true' : undefined}
                data-popover-dismiss
                onClick={() => onChange(option.value)}
              >
                {option.label}
                {option.value === value && <Icon name="check" size={16} />}
              </button>
            ))}
          </div>
        ))}
      </Popover>
    </div>
  );
}
