# Brand kit and logo rules

[`brand/build.mjs`](../../../brand/build.mjs) generates the WillieCubed logo
files and usage rules. Edit that source, then run `pnpm brand:build`. Do not
edit `public/brand/` or `lib/brand/kit.json` by hand: the generator deletes and
rewrites both.

The generator keeps the drawings, downloadable files, diagrams, and written
rules tied to the same measurements. A manual correction to one output would
last only until the next build and could disagree with the version someone
downloads from `/brand`.

## Where the rules live

### Geometry and clear space

A lockup combines a brand mark and a name into one supplied drawing. The empty
space around any finished file is measured in one unit: _x_ is the drawn width
of one side face, 42.9% of a brand mark's drawn height. Someone placing a file
can measure that unit on the artwork itself.

In the generator, `CLEAR_SPACE` is computed from the brand mark's own geometry, and
`GAP` sets the space between a mark and name in a lockup. These “Usage rules”
constants sit beside the geometry they measure, so a change to the geometry updates
both the drawing and its instructions.

Every file is trimmed to its drawing. Measure clear space outward from
the file's edge on all four sides; there is no invisible padding in the file
that already satisfies the rule. Files without a tile use the same crop as
[`components/brand/Mark.tsx`](../../../components/brand/Mark.tsx), keeping the
site's rendered mark and the downloadable mark aligned.

### Small versions and minimum sizes

`SMALL_MAX_PX` defines the height at or below which a mark uses its `-small`
cut. The current threshold is 48px. Those cuts widen the gaps between faces so
brand marks remain legible at small sizes. The favicon, ICO, 48px manifest icon,
and Android mdpi icon use the same constant; updating the threshold therefore
changes both the rule and the files selected for those uses.

`MIN_SIZE` holds the smallest screen and print heights for each kind of file.
These values measure the file's height in pixels or millimeters. Read the
specific asset's generated `minSize` entry rather than borrowing a value from
another kind of mark. Lockups and wordmarks have no small cut, so their
minimum sizes remain the constraint.

### Selection and prohibited treatments

`SELECTION`, `PROHIBITED`, and `EXCEPTIONS` generate “Choosing a version,”
“What to avoid,” and the platform-file exception. Use a name lockup when
introducing Willie to someone who may not recognize a brand mark, a WillieCubed
lockup when crediting work made under that name, and a wordmark when a brand
mark is already nearby. Choose the provided light, dark, or one-color variant for
the placement rather than recoloring an asset.

Use the supplied drawings without rotating, stretching, skewing, redrawing,
rearranging, or adding effects. Their angles make them read as a cube;
changing those alters a mark rather than fitting it into a layout. The
provided variants solve placement problems without changing that geometry.
For a photograph or a one-ink print, choose the one-color version rather than
recoloring faces or adding an outline. Keep the supplied type and face order.

Platform files under `web/`, `apple/`, `android/`, and `social/` follow their
platform's templates and keep their supplied artwork. The general clear-space
and minimum-size rules apply to files in `mark/` and `lockups/`. A platform's
masking template is a defined exception, not permission to rearrange a lockup
for another use.

## What the build writes

### The page's structured kit

`lib/brand/kit.json` supplies `/brand`. Each mark and lockup carries a `usage`
block with its clear space, minimum size, and cube box. The page draws its
clear-space diagrams from those numbers, so the diagram explains the actual
asset rather than a separately maintained illustration.

When changing geometry, review the diagram together with the file. A correct
number rendered against an unexpected crop can still teach the wrong
placement.

### Machine-readable rules

`public/brand/guidelines.json` and `public/brand/guidelines.md` express the same
rules with absolute URLs. Both are included in the kit zip, and `/llms.txt`
links to them under “Brand.” The JSON provides structured measurements; the
Markdown gives a readable account of how to apply them. Neither is an
independent policy source.

`public/brand/guide/` contains images used only by the page and stays out of
the zip. That distinction keeps explanatory page graphics separate from the
assets someone should use in their own work.

## The design system

[`brand/system/source.mjs`](../../../brand/system/source.mjs) holds the rest
of the brand: color roles for light and dark, status and chart colors, spacing,
radius, elevation, motion, icons, two surface modes, component recipes, and the
writing rules. Edit it, then run `pnpm brand:system`. That command writes:

- `public/brand.md`: the whole system on one page, served at `/brand.md`.
- `public/brand/DESIGN.md`: the same prose with YAML tokens, in the DESIGN.md
  format.
- `public/brand/tokens/`: CSS custom properties with `light-dark()` roles, and
  W3C DTCG JSON.
- `public/brand/examples/`: a reading page and an interactive page, each one
  self-contained HTML file.
- The marked regions of `app/globals.css`: the site's own colors, spacing, and
  motion.
- `lib/theme/tokens.ts`: colors for metadata, generated images, and plain
  route-handler pages.
- `lib/brand/system.json`: what the brand page shows beyond the logo kit: color
  roles, chart colors, spacing, corners, motion, the two examples, and each
  file's size.

The brand has nine pages, listed in `lib/brand/pages.ts`. `/brand` is the
overview: the kit download, the two examples, and every file once, under Files.
Brand mark, colors, typography, spacing, layout, shape, motion, and platform adaptation
each have a page under `/brand/`.

Each of those eight pages is a chapter. Its title and one-sentence subtitle
come from `lib/brand/pages.ts`, and its body is the `content.mdx` beside its
`page.tsx`. [`BrandChapter`](../../../components/brand/BrandChapter.tsx) reads
the MDX's second and third-level headings and draws the sections, their ids,
and the side list of what is on the page from them. A chapter's MDX can write
only those two heading levels and paragraphs, and all of them get one style
each, so a page cannot set its own text styles. Examples, tables, and
downloads are components the MDX imports; they draw their specimens from the
generated data and contain no section headings or introductions of their own.
Section names follow Material Design 3's guidelines where the subject matches:
Overview, Principles, a scale, Applying, Accessibility, Tokens.

`components/brand/BrandShell.tsx` gives all nine pages the same top bar,
whose menu moves between pages. Every section heading is a
[`SectionHeading`](../../../components/brand/SectionHeading.tsx), which links
to itself and copies its address. Tables are a
[`DataTable`](../../../components/brand/DataTable.tsx): the name first, then
what the value is for, then the token and value.

Layout and motion show each rule as a drawing. A right way and a wrong way sit
side by side in a [`VerdictPair`](../../../components/brand/Verdict.tsx), and a
[`ResizeStage`](../../../components/brand/ResizeStage.tsx) lets the reader set a
component's container width. An example's Play button sits in the corner of
its drawing, as on a video, and a resize handle sits on the drawing's edge, because a control belongs in or next to what it changes. The resizable examples measure their own text to
choose a form, so they hold no width for a component.

On a wide window [`SectionNav`](../../../components/brand/SectionNav.tsx)
lists a page's sections beside its content. It starts level with the first
section heading, stays in view, and marks the section being read as the page
scrolls. Its color change uses the effects duration and easing.

Each token page has a graph from a component to literal values, drawn by
[`TokenGraph`](../../../components/brand/TokenGraph.tsx) on xyflow
([`TokenFlow`](../../../components/brand/TokenFlow.tsx)). Every level is a
named token: a component token (`--button-primary-container-color`), a
role (`--color-primary`), a scheme token (`--color-primary-light`), a
palette token (`--color-green-42`), then the literal. Each node shows a
plain label over the token name. The data is
`componentTokens` and `palette` in `brand/system/source.mjs`, and the same
tokens are generated into `app/globals.css` and the published CSS. Roles
name palette tokens, never literal colors. When the columns don't fit, the
selected variant is drawn as a tree.

The site's stylesheet is an output like the others, so the site cannot use a
color the published system does not describe. `tests/unit/brand/brand-system.test.mts`
fails when any output differs from the source, when a text role drops below
4.5:1 on its pair, or when a brand file names what it will be used for.

### Why the brief is neutral

The brief describes surfaces, components, and rules, never what someone
will make with them. The same rules then apply to anything built in the
brand. Instructions about when to use the brand belong wherever that work is
set up, not in the brief.

### Rebuilding the brand kit

`pnpm brand:build` also writes the `public/brand/` files above and puts them,
with `DESIGN.md` and the example pages, in `williecubed-brand.zip`.
`pnpm brand:system` runs without Xcode: when a kit file changes, it rebuilds
the zip from the files already in `public/brand/` and updates the byte counts
the brand page prints.

## The site's own exception

The brand mark in willie.page's footer shifts between one color and the full-color
mark on hover, focus, and activation. The implementation lives in
[`components/site/FooterLockup.tsx`](../../../components/site/FooterLockup.tsx).
Its color change belongs to that object's interactive state on the personal
site.

Keep this exception here, outside `/brand` and the generated guidelines. A
visitor downloading a file needs a rule for placing the supplied asset, and
must not infer that the footer grants general permission to recolor the faces.
The exception does not alter the geometry or the selection rules for other
uses.

## Rebuilding on a different machine

The Apple renders in `public/brand/apple/` come from the local Xcode's Icon
Composer tooling. A newer Xcode can therefore change those outputs even when
the source is unchanged. Review generated differences with that dependency in
mind instead of assuming every changed render reflects an intentional edit to
the artwork.

Prefer the newer renders because they match what current Apple platforms draw.
Name the Xcode or Icon Composer change in the commit that ships them, so someone
reviewing the generated files can understand why they changed without searching
for a nonexistent artwork edit.
