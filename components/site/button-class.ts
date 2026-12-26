import './site.css';
import './styles/buttons.css';

export interface ButtonStyle {
  variant?: 'surface' | 'outlined' | 'tonal' | 'primary' | 'quiet';
  iconOnly?: boolean;
  size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large';
}

export function buttonClass(
  { variant = 'surface', iconOnly = false }: ButtonStyle,
  className = ''
): string {
  return Array.from(
    new Set([
      'site-button',
      'site-control',
      `site-button-${variant}`,
      ...(iconOnly ? ['site-button-icon'] : []),
      ...className.split(' '),
    ])
  )
    .filter(Boolean)
    .join(' ');
}

/** The two smallest sizes draw a surface smaller than their touch target. */
export function hasSurface(size: ButtonStyle['size']): boolean {
  return size === 'extra-small' || size === 'small';
}
