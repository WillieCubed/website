import type { ComponentProps } from 'react';

import Icon from '@/components/icons/Icon';

import Button from './Button';
import ButtonLink from './ButtonLink';

const look = { size: 'extra-small', iconOnly: true } as const;

type CloseButtonProps = Omit<
  ComponentProps<typeof Button>,
  'children' | 'size' | 'iconOnly'
> & { 'aria-label': string };

/** Dismisses a dialog, panel or message. */
export default function CloseButton(props: CloseButtonProps) {
  return (
    <Button type="button" {...props} {...look}>
      <Icon name="x" size={20} />
    </Button>
  );
}

type CloseLinkProps = Omit<
  ComponentProps<typeof ButtonLink>,
  'children' | 'size' | 'iconOnly' | 'preview'
> & { 'aria-label': string };

/** Closes a view whose address changes with it, so it works without scripts. */
export function CloseLink(props: CloseLinkProps) {
  return (
    <ButtonLink {...props} {...look} preview={false}>
      <Icon name="x" size={20} />
    </ButtonLink>
  );
}
