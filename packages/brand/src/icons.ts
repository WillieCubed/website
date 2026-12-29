/**
 * Canonical WillieCubed icon registry shared by React and Astro components.
 * Line icons sit on a 24x24 grid with round caps/joins in currentColor;
 * filled glyphs hold Material Rounded paths and brand marks.
 */

export const ICON_SIZES = {
  xs: 12,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
} as const;

export type IconSize = keyof typeof ICON_SIZES;

export const STROKE_ICONS = {
  plus: 'M12 5v14M5 12h14',
  sliders: 'M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6',
  eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
  cloud: 'M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11.7-1A4.5 4.5 0 0 0 7 18z',
  'cloud-sun':
    'M8 2v2M2 8h2m1-5 1 1m7-1-1 1M5 9a4 4 0 1 1 7-3M8 20h10a4 4 0 0 0 0-8 5 5 0 0 0-9.7-1A4.5 4.5 0 0 0 8 20z',
  'cloud-rain':
    'M5 15a4 4 0 0 1 1.3-7A6 6 0 0 1 18 7a4 4 0 0 1 1 8M8 17l-1 3m6-3-1 3m6-3-1 3',
  'cloud-snow':
    'M5 15a4 4 0 0 1 1.3-7A6 6 0 0 1 18 7a4 4 0 0 1 1 8M8 19h.01M12 21h.01M16 19h.01',
  'cloud-lightning':
    'M5 15a4 4 0 0 1 1.3-7A6 6 0 0 1 18 7a4 4 0 0 1 1 8M13 12l-4 6h5l-3 5',
  fog: 'M5 12a4 4 0 0 1 1.3-7A6 6 0 0 1 18 4a4 4 0 0 1 1 8M3 16h18M5 20h14',
  'map-pin':
    'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
  'pen-line': 'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z',
  'more-horizontal':
    'M6 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  'chevron-down': 'm6 9 6 6 6-6',
  rss: 'M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M6 19a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  search: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16m10 18-4.3-4.3',
  tag: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42zM7.5 8h.01',
  reply: 'M9 14 4 9l5-5M20 20v-7a4 4 0 0 0-4-4H4',
  share:
    'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.7 10.7l6.6-3.4m-6.6 6 6.6 3.4',
  heart:
    'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  repeat:
    'm17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14m-14 16-4-4 4-4m14-1v1a4 4 0 0 1-4 4H3',
  bookmark: 'm19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z',
  calendar:
    'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'arrow-left': 'm12 19-7-7 7-7M19 12H5',
  'arrow-right': 'M5 12h14m-7-7 7 7-7 7',
  'arrow-up-right': 'M7 17 17 7M7 7h10v10',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 3-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7',
  copy: 'M9 9h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zm7 0V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2',
  check: 'M20 6 9 17l-5-5',
  download: 'M12 3v12m0 0-5-5m5 5 5-5M5 21h14',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  image:
    'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3.5 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21',
  play: 'M6 4v16l14-8z',
  pause: 'M7 4h2v16H7zM15 4h2v16h-2z',
  'log-out': 'M9 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4m7-14 5 5-5 5m-7-5h12',
  x: 'M18 6 6 18M6 6l12 12',
  external:
    'M15 3h6v6m0-6-9 9M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
  music:
    'M9 18V5l12-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  file: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M16 13H8m8 4H8m2-8H8',
  compass:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.24 5.76-2.12 6.36-6.36 2.12 2.12-6.36z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
  moon: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z',
  contrast: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20',
  bus: 'M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M9 18h5M14 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  train:
    'M8 3.1V7a4 4 0 0 0 8 0V3.1M9 15l-1-1M15 15l-1-1M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5ZM8 19l-2 3M16 19l2 3',
  ship: 'M12 2v2M12 9.189V13M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
  bike: 'M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17M15 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M15 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M2 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0',
  walk: 'M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0M16 17h4M4 13h4',
  camera:
    'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4zM9 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  trash:
    'M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
  'bell-off':
    'M10.268 21a2 2 0 0 0 3.464 0M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742M2 2l20 20M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05',
  loader: 'M21 12a9 9 0 1 1-6.219-8.56',
  terminal: 'm4 17 6-6-6-6m8 14h8',
  plug: 'M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8Z',
  database:
    'M3 5a9 3 0 1 0 18 0 9 3 0 1 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  'alert-triangle':
    'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01',
  pin: 'M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z',
  'user-circle':
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.925 20.056a6 6 0 0 0-11.851.001',
} as const;

export const FILL_ICONS = {
  // Material Rounded glyphs from @mui/icons-material, inlined so apps do not
  // pull a heavy icon runtime into their bundles.
  outward:
    'M6 7c0 .55.45 1 1 1h7.59l-8.88 8.88c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0L16 9.41V17c0 .55.45 1 1 1s1-.45 1-1V7c0-.55-.45-1-1-1H7c-.55 0-1 .45-1 1',
  forward:
    'M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42s1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 0 0-1.41 0c-.39.39-.39 1.02 0 1.41L16.17 11H5c-.55 0-1 .45-1 1s.45 1 1 1',
  close:
    'M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7a.996.996 0 0 0-1.41 0c-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0L12 13.41l4.89 4.89c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4',
  github:
    'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
} as const;

export type StrokeIconName = keyof typeof STROKE_ICONS;
export type FillIconName = keyof typeof FILL_ICONS;
export type IconName = StrokeIconName | FillIconName;

export function isFilledIcon(name: IconName): name is FillIconName {
  return name in FILL_ICONS;
}

export function resolveIconSize(size: number | IconSize = 'sm'): number {
  return typeof size === 'number' ? size : ICON_SIZES[size];
}

/**
 * Optical stroke compensation on the 24x24 viewBox so micro icons (<= 14px)
 * stay legible beside medium/semibold labels instead of thinning to 1px.
 */
export function iconStrokeWidth(size: number | IconSize = 'sm'): number {
  return resolveIconSize(size) <= 14 ? 2.25 : 2;
}

/**
 * Inspects rendered button slot HTML to set `data-icon="start"` or `"end"`
 * automatically so icon sides get tighter padding without manual attributes.
 */
export function detectIconSides(html: string): string | undefined {
  const trimmed = html.trim();
  if (!trimmed) return undefined;
  const startMatch =
    /^<svg\b[^>]*\bclass="[^"]*\bwc-icon\b[^"]*"[^>]*>[\s\S]*?<\/svg>/.exec(
      trimmed
    );
  const lastSvgStart = trimmed.lastIndexOf('<svg');
  const tail = lastSvgStart >= 0 ? trimmed.slice(lastSvgStart) : '';
  const endMatch =
    /^<svg\b[^>]*\bclass="[^"]*\bwc-icon\b[^"]*"[^>]*>[\s\S]*?<\/svg>$/.exec(
      tail
    );
  const sides: string[] = [];
  if (startMatch && trimmed.slice(startMatch[0].length).trim().length > 0) {
    sides.push('start');
  }
  if (endMatch && trimmed.slice(0, lastSvgStart).trim().length > 0) {
    sides.push('end');
  }
  return sides.length > 0 ? sides.join(' ') : undefined;
}

export interface BrandIconSvgOptions {
  size?: number | IconSize;
  className?: string;
  title?: string;
  ariaHidden?: boolean;
}

function escapeIconXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function iconA11yAttrs(
  title: string | undefined,
  ariaHidden: boolean
): { attrs: string; titleEl: string } {
  if (ariaHidden) return { attrs: ' aria-hidden="true"', titleEl: '' };
  if (!title) return { attrs: '', titleEl: '' };
  return {
    attrs: ' role="img"',
    titleEl: `<title>${escapeIconXml(title)}</title>`,
  };
}

/**
 * Renders a canonical WillieCubed icon as an inline SVG string for Workers,
 * standalone HTML, and SEP-1865 MCP Apps.
 */
export function brandIconSvg(
  name: IconName,
  options: BrandIconSvgOptions = {}
): string {
  const px = resolveIconSize(options.size ?? 'sm');
  const filled = isFilledIcon(name);
  const path = filled ? FILL_ICONS[name] : STROKE_ICONS[name];
  const className = options.className
    ? `wc-icon ${options.className}`
    : 'wc-icon';
  const a11y = iconA11yAttrs(
    options.title,
    options.ariaHidden ?? !options.title
  );
  const paintAttrs = filled
    ? 'fill="currentColor"'
    : `fill="none" stroke="currentColor" stroke-width="${iconStrokeWidth(px)}" stroke-linecap="round" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${escapeIconXml(className)}" width="${px}" height="${px}" viewBox="0 0 24 24" ${paintAttrs}${a11y.attrs}>${a11y.titleEl}<path d="${path}" /></svg>`;
}
