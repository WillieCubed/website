# `@williecubed/brand`

Published from `WillieCubed/website` (`packages/brand`) directly alongside the `willie.page/brand` generator so every `*.willie.page` application shares one canonical source for tokens, site control styles, official marks, and IndieWeb authorship.

## Stylesheets

- `@williecubed/brand/styles.css` — unified brand stylesheet (all `--wc-*` tokens plus the website's real `interactions`, `buttons`, `choices`, `popovers`, `breadcrumbs`, `frames`, `shadows`, and `accessibility` primitives).
- `@williecubed/brand/tokens.css` — `--wc-*` custom properties only, for projects that adopt the palette and type scale while owning their own component styles.
- `@williecubed/brand/tokens.json` — W3C DTCG JSON tokens.

## Components and helpers

- `@williecubed/brand/astro/Button.astro`
- `@williecubed/brand/astro/CubeMark.astro`
- `@williecubed/brand/astro/AuthorLink.astro`
- `@williecubed/brand/astro/AuthorHead.astro`
- `@williecubed/brand` — `buttonClass`, `hasButtonSurface`, `cubeMarkSvg`, `brandIconSvg`, `authorHeadHtml`, `authorJsonLd`, `authorLinkHtml`, `CUBE_MARK_GEOMETRY`, and standalone MCP App helpers (`BRAND_TOKENS_CSS`, `BRAND_EMBED_CSS`, `BRAND_FONTS_STYLESHEET_URL`, `BRAND_FONT_CSP_DOMAINS`, `mcpAppResourceCsp`, `mcpAppHeadHtml`).
