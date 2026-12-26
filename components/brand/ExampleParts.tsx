import Image from 'next/image';
import type { ReactNode } from 'react';

import Icon, { type IconName } from '@/components/icons/Icon';

/** The Las Vegas drawings that stand in for a person's own pictures. */
export type SceneName =
  | 'downtown-day'
  | 'downtown-night'
  | 'red-rock-day'
  | 'red-rock-night'
  | 'strip-day'
  | 'strip-night';

interface ScenePictureProps {
  name: SceneName;
  /** Loads at once, for a picture that is hidden when its example starts. */
  eager?: boolean;
}

/** A picture that fills its container, cropped to fit. */
export function ScenePicture({ name, eager = false }: ScenePictureProps) {
  return (
    <Image
      className="brand-picture"
      src={`/assets/brand/examples/${name}.webp`}
      width={840}
      height={560}
      sizes="20rem"
      alt=""
      aria-hidden="true"
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}

interface FieldProps {
  label: string;
  value: string;
  icon?: IconName;
}

/** A filled-in text field. */
export function Field({ label, value, icon }: FieldProps) {
  return (
    <span className="brand-field">
      <span className="brand-field-label">{label}</span>
      <span className="brand-field-value">
        {value}
        {icon && <Icon name={icon} size={18} />}
      </span>
    </span>
  );
}

interface ListRowProps {
  icon: IconName;
  name: string;
  /** What sits at the end of the row. */
  children?: ReactNode;
}

/** A row in a list: an icon, a name that takes the space, and an end part. */
export function ListRow({ icon, name, children }: ListRowProps) {
  return (
    <span className="brand-list-row">
      <span className="brand-list-icon">
        <Icon name={icon} size={18} />
      </span>
      <span className="brand-list-name">{name}</span>
      {children}
    </span>
  );
}
