/**
 * Shared WillieCubed brand primitives: button class helpers, official cube SVG
 * geometry, and IndieWeb/schema.org authorship helpers. Zero runtime
 * dependencies so any Astro, React, Worker, or static build can consume it.
 */

export {
  BRAND_EMBED_CSS,
  BRAND_FONTS_STYLESHEET_URL,
  BRAND_FONT_CSP_DOMAINS,
  BRAND_TOKENS_CSS,
  mcpAppHeadHtml,
  mcpAppResourceCsp,
  type McpAppHeadHtmlOptions,
  type McpAppResourceCsp,
  type McpAppResourceCspOptions,
} from './embed.js';
export {
  FILL_ICONS,
  ICON_SIZES,
  STROKE_ICONS,
  brandIconSvg,
  detectIconSides,
  iconStrokeWidth,
  isFilledIcon,
  resolveIconSize,
  type BrandIconSvgOptions,
  type FillIconName,
  type IconName,
  type IconSize,
  type StrokeIconName,
} from './icons.js';

export const AUTHOR_URL = 'https://willie.page/';
export const AUTHOR_NAME = 'Willie Chalmers III';
export const BRAND_NAME = 'WillieCubed';

export type ButtonVariant =
  | 'surface'
  | 'outlined'
  | 'tonal'
  | 'primary'
  | 'danger'
  | 'quiet';
export type ButtonSize =
  | 'extra-small'
  | 'small'
  | 'medium'
  | 'large'
  | 'extra-large';
export type CubeTone = 'light' | 'dark' | 'black' | 'white';
export type CubeSize = 'regular' | 'small';

export interface ButtonStyle {
  variant?: ButtonVariant;
  iconOnly?: boolean;
  split?: 'start' | 'end';
  size?: ButtonSize;
}

export interface CubeMarkGeometry {
  readonly viewBox: string;
  readonly strokeWidth: number;
  readonly faces: readonly [string, string, string];
}

export interface TiledCubeMarkGeometry extends CubeMarkGeometry {
  readonly tileRadius: number;
  readonly tileFill: string;
  readonly colors: readonly [string, string, string];
}

export interface CubeMarkSvgOptions {
  tone?: CubeTone;
  size?: CubeSize;
  tiled?: boolean;
  title?: string;
  ariaHidden?: boolean;
}

export interface AuthorJsonLdOptions {
  siteName: string;
  siteUrl: string;
}

export interface AuthorHeadHtmlOptions {
  siteName?: string;
  siteUrl?: string;
  includeJsonLd?: boolean;
}

export interface AuthorLinkHtmlOptions {
  variant?: 'project' | 'author';
}

export const CUBE_MARK_GEOMETRY = {
  regular: {
    viewBox: '0 0 403.52 435.92',
    strokeWidth: 48.5,
    faces: [
      'M201.76 24.25L340.27 104.22L201.76 184.19L63.25 104.22Z',
      'M24.25 171.77L162.76 251.74L162.76 411.67L24.25 331.7Z',
      'M240.76 251.74L379.27 171.77L379.27 331.7L240.76 411.67Z',
    ] as const,
  },
  small: {
    viewBox: '0 0 385.52 415.92',
    strokeWidth: 35,
    faces: [
      'M192.76 17.5L326.77 94.87L192.76 172.24L58.75 94.87Z',
      'M17.5 166.32L151.51 243.69L151.51 398.42L17.5 321.05Z',
      'M234.01 243.69L368.02 166.32L368.02 321.05L234.01 398.42Z',
    ] as const,
  },
  tiled: {
    regular: {
      viewBox: '0 0 512 512',
      strokeWidth: 39.58,
      tileRadius: 112,
      tileFill: '#2f6f5e',
      faces: [
        'M256 88.75L369.02 154L256 219.25L142.98 154Z',
        'M111.15 209.12L224.18 274.37L224.18 404.88L111.15 339.63Z',
        'M287.82 274.37L400.85 209.12L400.85 339.63L287.82 404.88Z',
      ] as const,
      colors: ['#f4f5ef', '#8fd1b8', '#1c231e'] as const,
    },
    small: {
      viewBox: '0 0 512 512',
      strokeWidth: 29.96,
      tileRadius: 112,
      tileFill: '#2f6f5e',
      faces: [
        'M256 82.77L370.71 149L256 215.23L141.29 149Z',
        'M105.98 210.16L220.69 276.39L220.69 408.84L105.98 342.61Z',
        'M291.31 276.39L406.02 210.16L406.02 342.61L291.31 408.84Z',
      ] as const,
      colors: ['#f4f5ef', '#8fd1b8', '#1c231e'] as const,
    },
  },
} as const;

export const CUBE_FACE_COLORS: Record<
  CubeTone,
  readonly [string, string, string]
> = {
  light: ['#8fd1b8', '#2f6f5e', '#1c231e'],
  dark: ['#f4f5ef', '#8fd1b8', '#2f6f5e'],
  black: ['#000000', '#000000', '#000000'],
  white: ['#ffffff', '#ffffff', '#ffffff'],
};

/**
 * Class list for the site's shared button system so every app emits the same
 * control classes and modifiers.
 */
export function buttonClass(
  { variant = 'surface', iconOnly = false, split }: ButtonStyle = {},
  className = ''
): string {
  return Array.from(
    new Set([
      'site-button',
      'site-control',
      `site-button-${variant}`,
      ...(iconOnly ? ['site-button-icon'] : []),
      ...(split ? [`site-button-split-${split}`] : []),
      ...className.split(' '),
    ])
  )
    .filter(Boolean)
    .join(' ');
}

/** The two smallest sizes draw a surface smaller than their touch target. */
export function hasButtonSurface(size?: ButtonSize): boolean {
  return size === 'extra-small' || size === 'small';
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function renderFacePaths(
  faces: readonly [string, string, string],
  colors: readonly [string, string, string],
  strokeWidth: number
): string {
  return faces
    .map(
      (d, idx) =>
        `<path d="${d}" fill="${colors[idx]}" stroke="${colors[idx]}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`
    )
    .join('');
}

const CUBE_MARK_DEFAULTS: Required<CubeMarkSvgOptions> = {
  tone: 'light',
  size: 'regular',
  tiled: false,
  title: BRAND_NAME,
  ariaHidden: false,
};

function buildCubeSvg(
  geom: CubeMarkGeometry,
  colors: readonly [string, string, string],
  extras: string,
  attrs: { a11y: string; title: string }
): string {
  const paths = renderFacePaths(geom.faces, colors, geom.strokeWidth);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${geom.viewBox}"${attrs.a11y}>${attrs.title}${extras}${paths}</svg>`;
}

/**
 * Renders the official WillieCubed cube SVG string for Workers, OG cards,
 * static templates, and non-framework pages.
 */
export function cubeMarkSvg(options?: CubeMarkSvgOptions): string {
  const opts = { ...CUBE_MARK_DEFAULTS, ...options };
  const attrs = {
    a11y: opts.ariaHidden ? ' aria-hidden="true"' : '',
    title:
      !opts.ariaHidden && opts.title
        ? `<title>${escapeXml(opts.title)}</title>`
        : '',
  };
  const sizeKey: CubeSize = opts.size === 'small' ? 'small' : 'regular';
  if (opts.tiled) {
    const geom = CUBE_MARK_GEOMETRY.tiled[sizeKey];
    const tile = `<rect width="512" height="512" rx="${geom.tileRadius}" fill="${geom.tileFill}" />`;
    return buildCubeSvg(geom, geom.colors, tile, attrs);
  }
  const geom = CUBE_MARK_GEOMETRY[sizeKey];
  const colors = CUBE_FACE_COLORS[opts.tone];
  return buildCubeSvg(geom, colors, '', attrs);
}

/** Structured JSON-LD WebSite author record referencing willie.page/#person. */
export function authorJsonLd({
  siteName,
  siteUrl,
}: AuthorJsonLdOptions): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    author: {
      '@type': 'Person',
      '@id': `${AUTHOR_URL}#person`,
      name: AUTHOR_NAME,
      url: AUTHOR_URL,
    },
  };
}

/** Head `<link rel="author">` plus optional WebSite JSON-LD script tag. */
export function authorHeadHtml({
  siteName,
  siteUrl,
  includeJsonLd = false,
}: AuthorHeadHtmlOptions = {}): string {
  const link = `<link rel="author" href="${AUTHOR_URL}" />`;
  if (!includeJsonLd || !siteName || !siteUrl) return link;
  const payload = JSON.stringify(
    authorJsonLd({ siteName, siteUrl })
  ).replaceAll('<', '\\u003c');
  return `${link}\n<script type="application/ld+json">${payload}</script>`;
}

/** Standalone HTML author credit for offline, 404, or Worker-rendered pages. */
export function authorLinkHtml({
  variant = 'project',
}: AuthorLinkHtmlOptions = {}): string {
  if (variant === 'author') {
    const mark = cubeMarkSvg({ size: 'small', tiled: true, ariaHidden: true });
    return `<a class="wc-author-link h-card" rel="author" href="${AUTHOR_URL}">${mark}<span>${AUTHOR_NAME}</span></a>`;
  }
  const mark = cubeMarkSvg({ tone: 'black', size: 'small', ariaHidden: true });
  return `<p class="wc-author-credit">${mark}<span>A <a class="wc-author-link h-card" rel="author" href="${AUTHOR_URL}">${BRAND_NAME}</a> project</span></p>`;
}
