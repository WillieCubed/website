// The WillieCubed design system: the one source every brand output and the
// site's own theme are generated from. Run `pnpm brand:system` after editing,
// and never edit a generated file by hand; `pnpm test` fails when one drifts.
//
// Keep this file about the brand itself. It describes surfaces, components,
// and rules, never a particular product or the tool that will read it.
import { COLOR } from '../palette.mjs';
import { typeScale } from '../type-scale.mjs';

export const VERSION = '1.0.0';
export const ORIGIN = 'https://willie.page';

export const identity = {
  name: 'WillieCubed',
  owner: 'Willie Chalmers III',
  summary:
    'Warm paper, deep green ink, one typeface family, flat surfaces with thin borders, and generous space. Calm by default, with small moments of play.',
  page: `${ORIGIN}/brand`,
};

export { COLOR, typeScale };

/**
 * Material 3 color roles as [light, dark]. Components use roles, never the
 * base palette, so the scheme alone switches between light and dark.
 */
export const roles = {
  primary: [
    '#2f6f5e',
    '#93d3bf',
    'Main actions, links, focus rings, the one accent on a surface.',
  ],
  'on-primary': ['#ffffff', '#00382c', 'Text and icons on primary.'],
  'primary-container': [
    '#c9e8db',
    '#2f6f5e',
    'Selected states, highlighted panels, tonal buttons.',
  ],
  'on-primary-container': ['#0f2b23', '#aeefda', 'Text on primary-container.'],
  secondary: ['#4c635b', '#b3ccc2', 'Less prominent actions and filters.'],
  'on-secondary': ['#ffffff', '#1e352e', 'Text on secondary.'],
  'secondary-container': [
    '#d5e7df',
    '#374e46',
    'Chips, tags, quiet selected states.',
  ],
  'on-secondary-container': [
    '#263d35',
    '#d0e8de',
    'Text on secondary-container.',
  ],
  tertiary: [
    '#a05a3c',
    '#ffb4a8',
    'A warm counterpoint, used sparingly for emphasis.',
  ],
  'on-tertiary': ['#ffffff', '#53211a', 'Text on tertiary.'],
  'tertiary-container': ['#f3dfd4', '#72372f', 'Warm callouts.'],
  'on-tertiary-container': [
    '#3b1e12',
    '#ffd9d2',
    'Text on tertiary-container.',
  ],
  surface: ['#f4f5ef', '#111413', 'The page background.'],
  'surface-dim': ['#e1e3dc', '#111413', 'A recessed page area.'],
  'surface-bright': ['#fbfcf9', '#363a38', 'A raised page area.'],
  'surface-container-lowest': ['#fbfcf9', '#0b0f0e', 'Cards on the page.'],
  'surface-container-low': ['#f4f5ef', '#191c1b', 'Quiet sections.'],
  'surface-container': ['#eef0e9', '#1d201f', 'Panels and sidebars.'],
  'surface-container-high': [
    '#e7eae2',
    '#272b29',
    'Trays, inputs, hovered rows.',
  ],
  'surface-container-highest': [
    '#dfe3da',
    '#323534',
    'The strongest neutral fill.',
  ],
  'on-surface': ['#1c231e', '#e1e3e0', 'Body text and icons.'],
  'on-surface-variant': [
    '#5c665e',
    '#bfc9c4',
    'Secondary text. Meets 4.5:1 on every surface container.',
  ],
  outline: [
    '#7f8981',
    '#89938e',
    'Input borders and dividers that must be seen.',
  ],
  'outline-variant': [
    '#dfe3da',
    '#3f4945',
    'Dividers, and borders on cards and tables.',
  ],
  error: ['#b3261e', '#ffb4ab', 'Errors and destructive actions.'],
  'on-error': ['#ffffff', '#690005', 'Text on error.'],
  'error-container': ['#f9dedc', '#93000a', 'Error messages and banners.'],
  'on-error-container': ['#410e0b', '#ffdad6', 'Text on error-container.'],
};

/** The cube's three faces, which swap in dark mode so it keeps its shading. */
export const cube = {
  'brand-cube-top': ['#8fd1b8', '#f4f5ef'],
  'brand-cube-left': ['#2f6f5e', '#8fd1b8'],
  'brand-cube-right': ['#1c231e', '#2f6f5e'],
};

/**
 * Status and chart colors are derived from these seeds with Material tonal
 * palettes, so they share the roles' tone structure.
 * Success sits at a yellower green than primary so the two never read as one.
 * Chart tones alternate so neighboring series also differ in lightness.
 */
export const statusSeeds = {
  success: { seed: '#3f7d3a', use: 'Completed, saved, healthy.' },
  warning: { seed: '#9a6b00', use: 'Needs attention but not broken.' },
  info: { seed: '#3d6aa8', use: 'Neutral notices and tips.' },
};

/** Categorical chart series, in the order to assign them. */
export const chartSeeds = [
  ['green', '#2f6f5e'],
  ['clay', '#a05a3c'],
  ['blue', '#3d6aa8'],
  ['ochre', '#9a6b00'],
  ['plum', '#7a4e86'],
  ['slate', '#56636a'],
];

export const fonts = {
  sans: {
    family: 'Atkinson Hyperlegible Next',
    stack: "'Atkinson Hyperlegible Next', system-ui, sans-serif",
    weights: '200–800',
  },
  mono: {
    family: 'Atkinson Hyperlegible Mono',
    stack: "'Atkinson Hyperlegible Mono', ui-monospace, monospace",
    weights: '200–800',
  },
  // Both families are on Google Fonts; the site self-hosts them.
  googleFontsCss:
    'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Mono:wght@200..800&family=Atkinson+Hyperlegible+Next:wght@200..800&display=swap',
};

/** A 4px grid. Choose the relationship (role) before the size (step). */
export const spacing = {
  steps: {
    '2xs': '0.25rem',
    xs: '0.25rem',
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '3rem',
  },
  roles: {
    related: ['xs', 'Closely related metadata or items in a small group.'],
    inline: ['sm', 'Icon and label, adjacent controls, label to field.'],
    stack: ['lg', 'Content blocks within a group.'],
    group: ['xl', 'Groups within a section.'],
    section: ['2xl', 'Sections.'],
    'control-block': ['sm', 'Control padding along the block axis.'],
    'control-inline': ['lg', 'Control padding along the inline axis.'],
    panel: ['xl', 'Content inset within a panel or card.'],
  },
};

export const radius = [
  ['sm', '4px', 'Links, small tags.'],
  ['lg', '8px', 'Inputs and menus.'],
  ['xl', '12px', 'Tiles and nested panels.'],
  ['2xl', '16px', 'Cards, dialogs, figures.'],
  ['full', '9999px', 'Buttons, chips, avatars, progress tracks.'],
];

export const elevation =
  'Flat. Separate surfaces with a surface-container step or a 1px outline-variant border, not shadows. A shadow appears only on something floating above the page: a menu, popover, or dialog. Translucent blur is reserved for a sticky top bar.';

export const motion = {
  easing: {
    standard: [
      'cubic-bezier(0.2, 0.8, 0.2, 1)',
      'Moving or resizing an element.',
    ],
    theme: ['cubic-bezier(0.22, 1, 0.36, 1)', 'Light and dark scheme changes.'],
    effects: ['cubic-bezier(0.2, 0, 0, 1)', 'Color and opacity state changes.'],
  },
  duration: {
    effects: ['160ms', 'Hover, press, and focus feedback.'],
    shape: ['350ms', 'A control changing shape.'],
    transition: ['420ms', 'An element moving between places.'],
    theme: ['520ms', 'Scheme change.'],
  },
};

export const breakpoints = {
  medium: '600px',
  expanded: '840px',
  large: '1200px',
};

export const icons =
  'Line icons on a 24px grid, 2px stroke, round caps and joins, drawn in currentColor. Lucide matches this style. Icons accompany labels; an icon-only control needs an accessible name.';

/**
 * Two surface modes share every token. A page uses one, or nests one inside
 * the other, such as an interactive figure inside a reading page.
 */
export const modes = {
  reading: {
    name: 'Reading',
    summary: 'Hypertext people read: prose, links, figures, notes.',
    rules: [
      'Measure 60–75 characters (max-width 42rem for body text).',
      'body-large (18/28) for long prose; body-medium (16/24) elsewhere.',
      'One headline style per level; headings in sentence case.',
      'Links are primary with an underline; visited links do not change color.',
      'Spacing on the roomy end: section between major parts, stack between paragraphs.',
      'Figures and tables sit on surface-container-lowest with a 16px radius and a caption in body-small, on-surface-variant.',
      'Footnotes and asides use body-medium in on-surface-variant.',
    ],
  },
  interactive: {
    name: 'Interactive',
    summary: 'Surfaces people operate: controls, data, results.',
    rules: [
      'Compact spacing: inline and stack inside components, group between them.',
      'Controls are 40px tall in dense areas and 48px elsewhere; no target is smaller than 24px.',
      'Labels in label-large; data and numbers in body-medium with tabular figures.',
      'One primary action per view; everything else tonal, outlined, or quiet.',
      'Results update in place. Show the previous value until the new one is ready; never replace a whole area with a spinner.',
      'Motion only for state feedback: effects duration and easing. No decorative animation.',
      'Wide layouts may use a side panel on surface-container; content stays on surface.',
    ],
  },
};

/**
 * The color roles each component is drawn with, in the order they are
 * applied: fill, text, then borders and states. The brand page draws the
 * path from a component to its roles to their literal colors from this.
 */
export const componentRoles = {
  'Button, primary': ['primary', 'on-primary'],
  'Button, tonal': ['primary-container', 'on-primary-container'],
  'Button, outlined': ['outline', 'on-surface'],
  'Button, quiet': ['primary', 'surface-container-high'],
  'Text field': ['surface-container-high', 'on-surface', 'outline', 'primary'],
  'Select and menu': [
    'surface-container-lowest',
    'on-surface',
    'outline-variant',
  ],
  'Checkbox, radio, switch': [
    'primary',
    'on-primary',
    'outline',
    'on-surface-variant',
  ],
  Card: ['surface-container-lowest', 'on-surface', 'outline-variant'],
  Table: [
    'surface-container-lowest',
    'on-surface',
    'on-surface-variant',
    'outline-variant',
    'surface-container-high',
  ],
  Tabs: ['on-surface', 'on-surface-variant', 'primary'],
  'Segmented button': [
    'outline',
    'secondary-container',
    'on-secondary-container',
  ],
  'Chip and tag': ['secondary-container', 'on-secondary-container'],
  'Badge and status': [
    'success-container',
    'on-success-container',
    'error-container',
    'on-error-container',
  ],
  Notice: ['info-container', 'on-info-container'],
  Dialog: ['surface-container-lowest', 'on-surface'],
  'Top bar': ['surface', 'on-surface'],
  'Side panel': ['surface-container', 'on-surface'],
  Loading: ['surface-container-high', 'primary', 'outline-variant'],
  Code: ['surface-container', 'on-surface'],
  Chart: [
    'chart-1',
    'chart-2',
    'chart-3',
    'chart-4',
    'chart-5',
    'chart-6',
    'outline-variant',
    'on-surface-variant',
  ],
};

/** One sentence per component: the roles and shapes that make it look right. */
export const components = [
  [
    'Button, primary',
    'Filled primary with on-primary text, full radius, label-large, 40–48px tall, padding control-inline. One per view.',
  ],
  [
    'Button, tonal',
    'primary-container fill with on-primary-container text. The default for secondary actions.',
  ],
  [
    'Button, outlined',
    'Transparent with a 1px outline border and on-surface text.',
  ],
  [
    'Button, quiet',
    'Text only in primary; a surface-container-high fill appears on hover.',
  ],
  [
    'Pressed and focus',
    'Pressed controls tighten from full radius to 8–16px. Focus is a 3px primary outline at a 3px offset, on keyboard focus only.',
  ],
  [
    'Text field',
    'surface-container-high fill, 8px radius, 1px outline border (a boundary must reach 3:1) that becomes 2px primary on focus. Label above in label-large; help or error text below in body-small, tied to the field with aria-describedby.',
  ],
  [
    'Select and menu',
    'Trigger looks like a text field with a chevron. The menu is surface-container-lowest, 12px radius, outline-variant border, the only place a small shadow is allowed.',
  ],
  [
    'Checkbox, radio, switch',
    'primary when on; an outline border with an on-surface-variant mark when off. Selection never relies on color alone: add a check or a change in shape.',
  ],
  [
    'Card',
    'surface-container-lowest, 1px outline-variant border, 16px radius, panel padding, no shadow. The whole card is the link when it leads somewhere.',
  ],
  [
    'Table',
    'Sits on surface-container-lowest with a 16px radius and no outer border; header row in label-medium, on-surface-variant; 1px outline-variant row dividers; numbers right-aligned with tabular figures; hovered row surface-container-high. A title and a row count sit above it, then a search field and a segmented button that filters by group. Column headers sort on press and show the direction. Split a long table by its groups, never by length. On a narrow window it scrolls sideways inside its own frame. Any value that gets pasted elsewhere copies on press and shows a copy icon.',
  ],
  [
    'Tabs',
    'Labels in title-small; the active tab gets on-surface text and a 3px primary indicator under it; others on-surface-variant. Use real tabs (tablist, tab, tabpanel, arrow keys) only when they switch panels; to filter one view, use a segmented button.',
  ],
  [
    'Segmented button',
    'A full-radius outline group; the selected segment gets secondary-container fill, on-secondary-container text, and a check icon.',
  ],
  [
    'Chip and tag',
    'secondary-container fill, on-secondary-container text, full radius, label-medium.',
  ],
  [
    'Badge and status',
    'The status role’s container fill with its on-container text, full radius, label-small. Pair color with a word or icon.',
  ],
  [
    'Notice',
    'The status container color, 12px radius, an icon and one sentence; actions as quiet buttons.',
  ],
  [
    'Dialog',
    'surface-container-lowest, 16px radius, a scrim behind at 32% black, title in headline-small, actions bottom right.',
  ],
  [
    'Top bar',
    'surface color, sticky; may use a translucent blur. Title in title-large.',
  ],
  [
    'Side panel',
    'surface-container, no border on the outer edge, panel padding.',
  ],
  [
    'Empty state',
    'One sentence in body-large saying what will appear and one action. No illustration required.',
  ],
  [
    'Loading',
    'Keep layout stable with placeholders in surface-container-high. A progress bar uses primary on a full-radius outline-variant track.',
  ],
  [
    'Code',
    'Mono font, surface-container fill, 8px radius; inline code at 0.9em.',
  ],
  [
    'Chart',
    'Series take the categorical colors in order; gridlines outline-variant; axis labels label-medium in on-surface-variant. Never rely on hue alone: label series directly, and add a marker or pattern where series touch.',
  ],
];

/** MUST rules are hard; SHOULD rules are taste, explained. */
export const rules = {
  must: [
    'Use the color roles, never raw hex values or a framework’s default palette.',
    'Support light and dark schemes, following the system setting.',
    'Text meets WCAG 2.2 AA contrast: 4.5:1 for body text, 3:1 for large text and UI boundaries.',
    'Respect prefers-reduced-motion: no movement, only instant or opacity changes.',
    'Core content and navigation work without JavaScript where the medium allows.',
    'Every interactive element is reachable and visible with the keyboard.',
    'Use the logo files as supplied; follow the logo guidelines.',
  ],
  should: [
    'Be fun without being obnoxious: one small surprise that rewards attention beats constant animation.',
    'Let type and space carry hierarchy before color does.',
    'Keep one accent per surface; most of a page is neutral.',
    'Prefer a sentence of plain explanation over an icon whose meaning must be guessed.',
    'Show real content immediately and enhance it in place.',
  ],
  avoid: [
    'Purple, blue, or rainbow gradients, and gradient text.',
    'Inter, Roboto, or a system default font in place of Atkinson Hyperlegible.',
    'Drop shadows on cards or sections.',
    'Glassmorphism beyond a sticky top bar.',
    'Emoji in headings or as bullets.',
    'A centered hero with a large headline, a subtitle, and two buttons as the default opening.',
    'Pure black or pure white page backgrounds.',
    'Title Case Headings.',
    'All-caps or overline text, including small labels, eyebrows, and table headers. Labels use sentence case.',
  ],
};

/** Public rules for how prose reads, in labels, docs, and long text. */
export const writing = {
  summary:
    'Plain and direct. Say what you mean in as few words as it takes, to a reader you respect.',
  rules: [
    'Lead with the answer or the point. Context comes after, if it is needed.',
    'Say who does what. Prefer active verbs and a named actor.',
    'Use plain words. Do not dress up a simple idea to sound smart.',
    'State claims without hedging. Qualify only when the uncertainty is real, and say what it is.',
    'Use literal statements, not metaphors or aphorisms standing in for a claim.',
    'Keep sentences short. Avoid long appositives set off with em dashes.',
    'Do not describe what you are about to say. Say it.',
    'Use sentence case for headings, buttons, and labels.',
    'Buttons name the action with a verb: “Save draft”, not “OK”.',
    'Error messages say what happened and what to do next.',
  ],
  banned: [
    [
      '“That’s the real thing: a word with a dream.”',
      'A dramatic colon reveal instead of a plain statement.',
    ],
    ['“That’s not X. That’s Y.”', 'A manufactured contrast.'],
    [
      '“Here’s the thing.” / “There’s the rub.”',
      'Throat-clearing before the point.',
    ],
    [
      '“In this section, we will explore…”',
      'Describing the text instead of writing it.',
    ],
    [
      '“It’s worth noting that…” / “Importantly,”',
      'Filler that adds no information.',
    ],
    [
      '“Seamless”, “robust”, “leverage”, “unlock”, “elevate”',
      'Vague marketing words.',
    ],
    [
      '“Word, uncovered.”',
      'Fragment headlines that perform instead of inform.',
    ],
  ],
};

export const links = {
  brief: `${ORIGIN}/brand.md`,
  design: `${ORIGIN}/brand/DESIGN.md`,
  tokensJson: `${ORIGIN}/brand/tokens/williecubed.tokens.json`,
  tokensCss: `${ORIGIN}/brand/tokens/williecubed.css`,
  reading: `${ORIGIN}/brand/examples/reading.html`,
  interactive: `${ORIGIN}/brand/examples/interactive.html`,
  logo: `${ORIGIN}/brand/guidelines.md`,
  principles:
    'https://github.com/WillieCubed/website/blob/main/docs/concepts/design/design-principles.md',
};
