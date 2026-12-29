import { BRAND_TOKENS_CSS } from './generated-tokens.js';

export { BRAND_TOKENS_CSS } from './generated-tokens.js';

export const BRAND_FONTS_STYLESHEET_URL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Mono:wght@200..800&family=Atkinson+Hyperlegible+Next:wght@200..800&display=swap';

export const BRAND_FONT_CSP_DOMAINS = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
] as const;

export interface McpAppResourceCspOptions {
  siteUrl?: string;
  extraResourceDomains?: readonly string[];
  connectDomains?: readonly string[];
}

export interface McpAppResourceCsp {
  resourceDomains: string[];
  connectDomains?: string[];
}

export interface McpAppHeadHtmlOptions {
  title: string;
  siteOrigin?: string;
  extraCss?: string;
}

/**
 * Shared standalone stylesheet for Workers and SEP-1865 MCP Apps.
 * References only --wc-* custom properties so light/dark follows the active
 * color-scheme without hand-typed palettes.
 */
export const BRAND_EMBED_CSS = `:root {
  color-scheme: light dark;
}
:root[data-theme='light'] {
  color-scheme: light;
}
:root[data-theme='dark'] {
  color-scheme: dark;
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
html,
body {
  margin: 0;
  padding: 0;
  background: var(--wc-surface);
  color: var(--wc-on-surface);
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-body-medium);
  line-height: var(--wc-text-body-medium--line-height);
  -webkit-font-smoothing: antialiased;
}
:focus-visible {
  outline: 3px solid var(--wc-primary);
  outline-offset: 3px;
}
.wc-icon {
  flex: none;
  display: inline-block;
  vertical-align: middle;
}
.wc-card {
  background: var(--wc-card-container-color);
  color: var(--wc-card-text-color);
  border: 1px solid var(--wc-card-border-color);
  border-radius: var(--wc-card-container-shape);
  padding: var(--wc-card-padding);
  box-shadow: var(--wc-card-container-shadow);
}
.wc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--wc-button-icon-to-label);
  min-height: 44px;
  padding: 0 var(--wc-button-inline-padding);
  border: 1px solid transparent;
  border-radius: var(--wc-button-container-shape);
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-label-large);
  font-weight: var(--wc-text-label-large--font-weight);
  line-height: var(--wc-text-label-large--line-height);
  letter-spacing: var(--wc-text-label-large--letter-spacing);
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--wc-button-state-duration) var(--wc-button-state-easing),
    border-radius var(--wc-button-pressed-shape-duration) var(--wc-button-pressed-shape-easing);
}
.wc-btn:active:not(:disabled) {
  border-radius: var(--wc-button-container-pressed-shape);
}
.wc-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.wc-btn-primary {
  background: var(--wc-button-primary-container-color);
  color: var(--wc-button-primary-label-color);
}
.wc-btn-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--wc-primary) 88%, var(--wc-on-primary));
}
.wc-btn-tonal {
  background: var(--wc-button-tonal-container-color);
  color: var(--wc-button-tonal-label-color);
}
.wc-btn-tonal:hover:not(:disabled) {
  background: color-mix(in srgb, var(--wc-primary-container) 88%, var(--wc-on-primary-container));
}
.wc-btn-outlined {
  border-color: var(--wc-button-outlined-border-color);
  background: transparent;
  color: var(--wc-button-outlined-label-color);
}
.wc-btn-outlined:hover:not(:disabled) {
  background: var(--wc-surface-container-high);
}
.wc-btn-quiet {
  background: transparent;
  color: var(--wc-button-quiet-label-color);
}
.wc-btn-quiet:hover:not(:disabled) {
  background: var(--wc-button-quiet-container-hovered-color);
}
.wc-segmented {
  display: inline-flex;
  flex-wrap: nowrap;
  border: 1px solid var(--wc-segmented-border-color);
  border-radius: var(--wc-segmented-container-shape);
  overflow: hidden;
  background: transparent;
}
.wc-segmented button {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--wc-space-related);
  min-height: 44px;
  min-width: 44px;
  padding: 0 var(--wc-space-md);
  border: 0;
  background: transparent;
  color: var(--wc-on-surface);
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-label-large);
  font-weight: var(--wc-text-label-large--font-weight);
  line-height: var(--wc-text-label-large--line-height);
  letter-spacing: var(--wc-text-label-large--letter-spacing);
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--wc-segmented-state-duration) var(--wc-segmented-state-easing),
    color var(--wc-segmented-state-duration) var(--wc-segmented-state-easing);
}
.wc-segmented button + button {
  border-inline-start: 1px solid var(--wc-segmented-border-color);
}
.wc-segmented button[aria-pressed='true'] {
  background: var(--wc-segmented-selected-container-color);
  color: var(--wc-segmented-selected-label-color);
}
.wc-segmented button[aria-pressed='true']::before {
  content: '';
  flex: none;
  width: 16px;
  height: 16px;
  background: currentColor;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")
    center / contain no-repeat;
}
.wc-segmented button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.wc-segmented button:focus-visible {
  outline: 3px solid var(--wc-primary);
  outline-offset: -3px;
}
.wc-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--wc-space-related);
  padding: var(--wc-space-related) var(--wc-space-md);
  border-radius: var(--wc-chip-container-shape);
  background: var(--wc-chip-container-color);
  color: var(--wc-chip-label-color);
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-label-medium);
  font-weight: var(--wc-text-label-medium--font-weight);
  line-height: var(--wc-text-label-medium--line-height);
  letter-spacing: var(--wc-text-label-medium--letter-spacing);
  white-space: nowrap;
}
.wc-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--wc-space-related);
  padding: var(--wc-space-related) var(--wc-space-sm);
  border-radius: var(--wc-badge-container-shape);
  background: var(--wc-surface-container-high);
  color: var(--wc-on-surface-variant);
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-label-small);
  font-weight: var(--wc-text-label-small--font-weight);
  line-height: var(--wc-text-label-small--line-height);
  letter-spacing: var(--wc-text-label-small--letter-spacing);
  white-space: nowrap;
}
.wc-badge[data-tone='success'] {
  background: var(--wc-badge-success-container-color);
  color: var(--wc-badge-success-label-color);
}
.wc-badge[data-tone='warning'] {
  background: var(--wc-badge-warning-container-color);
  color: var(--wc-badge-warning-label-color);
}
.wc-badge[data-tone='error'] {
  background: var(--wc-badge-error-container-color);
  color: var(--wc-badge-error-label-color);
}
.wc-badge[data-tone='info'] {
  background: var(--wc-badge-info-container-color);
  color: var(--wc-badge-info-label-color);
}
.wc-field {
  display: grid;
  gap: var(--wc-space-inline);
  min-width: 0;
}
.wc-field__label {
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-label-large);
  font-weight: var(--wc-text-label-large--font-weight);
  line-height: var(--wc-text-label-large--line-height);
  letter-spacing: var(--wc-text-label-large--letter-spacing);
  color: var(--wc-on-surface);
}
.wc-field :is(input, select, textarea) {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: var(--wc-space-sm) var(--wc-space-md);
  border: 1px solid var(--wc-field-resting-border-color);
  border-radius: var(--wc-field-container-shape);
  background: var(--wc-field-container-color);
  color: var(--wc-field-text-color);
  font-family: var(--wc-font-sans);
  font-size: var(--wc-text-body-medium);
  line-height: var(--wc-text-body-medium--line-height);
  transition:
    border-color var(--wc-field-focus-duration) var(--wc-field-focus-easing),
    outline-color var(--wc-field-focus-duration) var(--wc-field-focus-easing);
}
.wc-field :is(input, select, textarea):focus-visible {
  border-color: var(--wc-field-focused-border-color);
  outline: 2px solid var(--wc-field-focused-border-color);
  outline-offset: -1px;
}
.wc-field[data-invalid='true'] :is(input, select, textarea) {
  border-color: var(--wc-error);
  outline-color: var(--wc-error);
}
.wc-field[data-invalid='true'] .wc-field__label {
  color: var(--wc-error);
}
.wc-select-wrap {
  position: relative;
  display: grid;
  min-width: 0;
}
.wc-select-wrap > select {
  padding-inline-end: var(--wc-space-2xl);
  appearance: none;
  cursor: pointer;
}
.wc-select-wrap::after {
  content: '';
  position: absolute;
  inset-inline-end: var(--wc-space-md);
  top: 50%;
  width: 18px;
  height: 18px;
  transform: translateY(-50%);
  pointer-events: none;
  background-color: var(--wc-on-surface-variant);
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
    center / contain no-repeat;
}
.wc-field__help {
  font-size: var(--wc-text-body-small);
  line-height: 20px;
  color: var(--wc-on-surface-variant);
}
.wc-field__error {
  font-size: var(--wc-text-body-small);
  font-weight: var(--wc-text-label-large--font-weight);
  line-height: 20px;
  color: var(--wc-error);
}
.wc-field__error[hidden] {
  display: none;
}
.wc-notice {
  display: flex;
  align-items: center;
  gap: var(--wc-space-md);
  padding: var(--wc-space-md) var(--wc-space-lg);
  border-radius: var(--wc-notice-container-shape);
  background: var(--wc-notice-info-container-color);
  color: var(--wc-notice-info-label-color);
  font-size: var(--wc-text-body-small);
  line-height: 20px;
}
.wc-notice[hidden] {
  display: none;
}
.wc-notice[data-tone='success'] {
  background: var(--wc-notice-success-container-color);
  color: var(--wc-notice-success-label-color);
}
.wc-notice[data-tone='warning'] {
  background: var(--wc-notice-warning-container-color);
  color: var(--wc-notice-warning-label-color);
}
.wc-notice[data-tone='error'] {
  background: var(--wc-notice-error-container-color);
  color: var(--wc-notice-error-label-color);
}
.wc-notice p {
  flex: 1 1 auto;
  margin: 0;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0ms !important;
    animation-duration: 0ms !important;
  }
}
@media (forced-colors: active) {
  .wc-card,
  .wc-btn,
  .wc-segmented,
  .wc-badge,
  .wc-chip,
  .wc-notice {
    border: 1px solid CanvasText;
  }
  .wc-select-wrap::after {
    background-color: ButtonText;
  }
}`;

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

/**
 * Builds the `_meta.ui.csp` object for SEP-1865 MCP App resources so hosts
 * allow loading Atkinson Hyperlegible fonts and optional same-origin assets.
 */
export function mcpAppResourceCsp(
  options: McpAppResourceCspOptions = {}
): McpAppResourceCsp {
  const domains = new Set<string>(BRAND_FONT_CSP_DOMAINS);
  const origin = normalizeOrigin(options.siteUrl);
  if (origin) domains.add(origin);
  for (const domain of options.extraResourceDomains ?? []) {
    if (domain.trim()) domains.add(domain.trim());
  }
  const csp: McpAppResourceCsp = {
    resourceDomains: Array.from(domains),
  };
  if (options.connectDomains && options.connectDomains.length > 0) {
    csp.connectDomains = Array.from(
      new Set(options.connectDomains.map((d) => d.trim()).filter(Boolean))
    );
  }
  return csp;
}

/**
 * Builds the `<head>` HTML for a standalone WillieCubed SEP-1865 MCP App
 * document with canonical tokens, embedded component styles, and fonts.
 */
export function mcpAppHeadHtml(options: McpAppHeadHtmlOptions): string {
  const origin = normalizeOrigin(options.siteOrigin);
  const localFontFaces = origin
    ? `
@font-face {
  font-family: 'Atkinson Hyperlegible Next';
  src: url('${origin}/fonts/AtkinsonHyperlegibleNext-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Atkinson Hyperlegible Next';
  src: url('${origin}/fonts/AtkinsonHyperlegibleNext-Bold.ttf') format('truetype');
  font-weight: 600 700;
  font-style: normal;
  font-display: swap;
}`
    : '';
  const extraCss = options.extraCss ? `\n${options.extraCss}` : '';
  return `<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtmlAttr(options.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="${BRAND_FONTS_STYLESHEET_URL}" />
<style>${localFontFaces}
${BRAND_TOKENS_CSS}
${BRAND_EMBED_CSS}${extraCss}
</style>
</head>`;
}
