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
    'Warm paper, deep green ink, one typeface family, filled surfaces, and generous space. Calm by default, with small moments of play.',
  page: `${ORIGIN}/brand`,
};

export { COLOR, typeScale };

/**
 * The reference palette: every literal color, named by family and by its
 * tone (lightness from 0 to 100). Roles point here, so a color is written
 * once. The colors were tuned by hand, so where two in a family share a
 * tone, the darker one takes the number below.
 */
export const palette = {
  'paper-99': '#fbfcf9',
  'paper-96': '#f4f5ef',
  'paper-94': '#eef0e9',
  'paper-92': '#e7eae2',
  'paper-90': '#e1e3dc',
  'paper-89': '#dfe3da',
  'ink-13': '#1c231e',
  'charcoal-90': '#e1e3e0',
  'charcoal-24': '#363a38',
  'charcoal-22': '#323534',
  'charcoal-17': '#272b29',
  'charcoal-12': '#1d201f',
  'charcoal-10': '#191c1b',
  'charcoal-6': '#111413',
  'charcoal-4': '#0b0f0e',
  'stone-80': '#bfc9c4',
  'stone-60': '#89938e',
  'stone-56': '#7f8981',
  'stone-42': '#5c665e',
  'stone-30': '#3f4945',
  'green-90': '#aeefda',
  'green-89': '#c9e8db',
  'green-80': '#93d3bf',
  'green-79': '#8fd1b8',
  'green-42': '#2f6f5e',
  'green-20': '#00382c',
  'green-15': '#0f2b23',
  'sage-90': '#d5e7df',
  'sage-89': '#d0e8de',
  'sage-80': '#b3ccc2',
  'sage-40': '#4c635b',
  'sage-31': '#374e46',
  'sage-24': '#263d35',
  'sage-20': '#1e352e',
  'clay-90': '#f3dfd4',
  'clay-89': '#ffd9d2',
  'clay-80': '#ffb4a8',
  'clay-46': '#a05a3c',
  'clay-31': '#72372f',
  'clay-20': '#53211a',
  'clay-15': '#3b1e12',
  'red-91': '#f9dedc',
  'red-90': '#ffdad6',
  'red-80': '#ffb4ab',
  'red-40': '#b3261e',
  'red-30': '#93000a',
  'red-20': '#690005',
  'red-12': '#410e0b',
};

/**
 * Material 3 color roles as [light, dark], each a palette token. Components
 * use roles, never the palette, so the scheme alone switches between light
 * and dark.
 */
export const roles = {
  primary: [
    'green-42',
    'green-80',
    'Main actions, links, focus rings, the one accent on a surface.',
  ],
  'on-primary': ['paper-99', 'green-20', 'Text and icons on primary.'],
  'primary-container': [
    'green-89',
    'green-42',
    'Selected states, highlighted panels, tonal buttons.',
  ],
  'on-primary-container': [
    'green-15',
    'green-90',
    'Text on primary-container.',
  ],
  secondary: ['sage-40', 'sage-80', 'Less prominent actions and filters.'],
  'on-secondary': ['paper-99', 'sage-20', 'Text on secondary.'],
  'secondary-container': [
    'sage-90',
    'sage-31',
    'Chips, tags, quiet selected states.',
  ],
  'on-secondary-container': [
    'sage-24',
    'sage-89',
    'Text on secondary-container.',
  ],
  tertiary: [
    'clay-46',
    'clay-80',
    'A warm accent. Save it for warnings, pictures, and charts.',
  ],
  'on-tertiary': ['paper-99', 'clay-20', 'Text on tertiary.'],
  'tertiary-container': ['clay-90', 'clay-31', 'Warning callouts.'],
  'on-tertiary-container': [
    'clay-15',
    'clay-89',
    'Text on tertiary-container.',
  ],
  surface: ['paper-96', 'charcoal-6', 'The page background.'],
  'surface-dim': ['paper-90', 'charcoal-6', 'A recessed page area.'],
  'surface-bright': ['paper-99', 'charcoal-24', 'A raised page area.'],
  'surface-container-lowest': ['paper-99', 'charcoal-4', 'Cards on the page.'],
  'surface-container-low': ['paper-96', 'charcoal-10', 'Quiet sections.'],
  'surface-container': ['paper-94', 'charcoal-12', 'Panels and sidebars.'],
  'surface-container-high': [
    'paper-92',
    'charcoal-17',
    'Trays, inputs, hovered rows.',
  ],
  'surface-container-highest': [
    'paper-89',
    'charcoal-22',
    'The strongest neutral fill.',
  ],
  'on-surface': ['ink-13', 'charcoal-90', 'Body text and icons.'],
  'on-surface-variant': [
    'stone-42',
    'stone-80',
    'Secondary text. Meets 4.5:1 on every surface container.',
  ],
  outline: [
    'stone-56',
    'stone-60',
    'Input borders and dividers that must be seen.',
  ],
  'outline-variant': [
    'paper-89',
    'stone-30',
    'Dividers between unrelated sections, and quiet borders.',
  ],
  'outline-bright': [
    'paper-89',
    'stone-42',
    'Borders on surface-bright, around anything that floats.',
  ],
  error: ['red-40', 'red-80', 'Errors and destructive actions.'],
  'on-error': ['paper-99', 'red-20', 'Text on error.'],
  'error-container': ['red-91', 'red-30', 'Error messages and banners.'],
  'on-error-container': ['red-12', 'red-90', 'Text on error-container.'],
};

/** The cube's three faces, which swap in dark mode so it keeps its shading. */
export const cube = {
  'brand-cube-top': ['green-79', 'paper-96'],
  'brand-cube-left': ['green-42', 'green-79'],
  'brand-cube-right': ['ink-13', 'green-42'],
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
  ['sm', '4px', 'Links, tags, badges, and corners between list items.'],
  ['lg', '8px', 'Inputs and menus.'],
  ['xl', '12px', 'Tiles and nested panels.'],
  ['2xl', '16px', 'Cards, dialogs, figures.'],
  ['full', '9999px', 'Buttons, chips, avatars, progress tracks.'],
];

/**
 * Shadow tokens. They say how a shadow looks and are named by size, never by
 * use: a component points to one with a token of its own, in
 * `componentTokens` below. Each step has two layers, a small sharp one near
 * the surface and a large soft one, and both take their color from `colors`.
 */
export const shadows = {
  /** [palette token, opacity] in light, then in dark. */
  colors: {
    near: [
      ['ink-13', 12],
      ['charcoal-4', 40],
    ],
    soft: [
      ['ink-13', 16],
      ['charcoal-4', 50],
    ],
  },
  /** The offsets and blur of each layer. */
  steps: {
    1: { near: '0 1px 2px', soft: '0 4px 12px', look: 'Close to the surface.' },
    2: { near: '0 2px 4px', soft: '0 8px 24px', look: 'Clearly above it.' },
    3: { near: '0 6px 12px', soft: '0 24px 72px', look: 'Far above it.' },
  },
  /** What sits behind a dialog: a palette token and its opacity. */
  scrim: ['charcoal-4', 32],
};

export const elevation = {
  summary:
    'Fill containers with a surface-container step, with no border. A shadow means an element sits above the page or stands for an object.',
  rules: [
    [
      'Each component names its shadow',
      'A component uses its own shadow token, which points to one of the shadow tokens. Changing one component leaves the others alone.',
    ],
    [
      'Dark surfaces need more than a shadow',
      'Shadows barely show on a dark page. Anything with a gap around it also takes surface-bright and a 1px outline-bright border, which stays visible in high contrast modes.',
    ],
    [
      'Most cards rise only while in use',
      'A card at rest is a fill with no border or shadow. A card that can be pressed or dragged rises 2px and gains a shadow while that happens. Touch screens skip the hover.',
    ],
    [
      'Objects can rest on a shadow',
      'Elements that stand for an object, such as postcards, album covers, tickets, or the steps of a diagram, can have a shadow at rest. They can overlap or tilt when they are shown as a collection. A picture can tint its soft layer with its own color. Controls, menus, and dialogs stay neutral.',
    ],
    [
      'One thing is on top',
      'When a dialog opens, anything that floats beneath it loses its shadow.',
    ],
  ],
};

/** Where things that float over content sit. */
export const floating = [
  [
    'Attached or floating',
    'A bar that touches an edge of the window belongs to it: use blur and no shadow. A bar with a gap on every side floats: use a solid fill and a shadow.',
  ],
  [
    'Edges',
    'Keep 8px from the edge on phones and 16px on wider windows. Where a phone’s safe area is larger, use that instead of adding the two.',
  ],
  [
    'Size',
    'A floating element is as wide as its contents, up to the gap on each side. Extra actions go in a menu.',
  ],
  [
    'Room to scroll',
    'A page ends with enough space for its last item to scroll clear of anything that floats over it. Keyboard focus never lands behind one.',
  ],
  [
    'One at a time',
    'A phone has room for one floating bar. Wider windows can hold more, on opposite sides.',
  ],
  [
    'Opened elements',
    'A menu sits 8px from the control that opened it, and flips to the other side when it doesn’t fit.',
  ],
  [
    'Order',
    'From back to front: the page, attached bars, floating controls, menus, dialogs, then short messages.',
  ],
];

export const motion = {
  easing: {
    standard: [
      'cubic-bezier(0.2, 0.8, 0.2, 1)',
      'Moving or resizing an element.',
    ],
    theme: ['cubic-bezier(0.22, 1, 0.36, 1)', 'Light and dark scheme changes.'],
    effects: ['cubic-bezier(0.2, 0, 0, 1)', 'Color and opacity state changes.'],
    bounce: [
      'cubic-bezier(0.34, 1.56, 0.64, 1)',
      'A small reward, like a heart filling.',
    ],
  },
  duration: {
    effects: [
      '160ms',
      'Hover, press, and focus feedback, and anything opened from the keyboard.',
    ],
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

export const iconSizes = {
  xs: ['12px', 'Micro chevrons inside compact breadcrumb triggers.'],
  sm: [
    '16px',
    'Inline text links, extra-small labeled buttons, menu items, compact badges.',
  ],
  md: [
    '18px',
    'Small labeled buttons, extra-small icon-only buttons, title-large links, pager arrows.',
  ],
  lg: [
    '20px',
    'Small icon-only buttons, medium labeled buttons, close buttons, search fields.',
  ],
  xl: [
    '24px',
    'Medium and large icon-only buttons, large buttons, navigation dock icons.',
  ],
};

export const icons =
  'Line icons on a 24px grid, 2px stroke (2.25px at 14px and below for optical weight), round caps and joins, drawn in currentColor. Lucide matches this style. Use the icon size scale (12, 16, 18, 20, 24px); buttons size their own icons automatically. Icons accompany labels; an icon-only control needs an accessible name.';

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
      'Controls are 48px tall, 40px in dense areas, and 32px inside content, such as on a picture or in a list item. Every target can be pressed across at least 44px.',
      'Labels in label-large; data and numbers in body-medium with tabular figures.',
      'One primary action per view; everything else tonal, outlined, or quiet.',
      'Results update in place. Show the previous value until the new one is ready; never replace a whole area with a spinner.',
      'Motion shows what an action did, using the effects duration and easing. Small playful moments are welcome when nobody has to wait for them.',
      'Wide layouts may use a side panel on surface-container; content stays on surface.',
    ],
  },
};

/**
 * The tokens each component is drawn with, by part. `shared` applies to
 * every variant; a variant adds or replaces parts. Each kind names tokens
 * from its own set: color roles, radius steps, type styles, spacing roles,
 * shadow steps, and motion tokens (`duration-` or `ease-` plus the name). Each part is a
 * component token, named from the component (or its `slug`), the variant,
 * the part, and the kind: `button-primary-container-color`. The brand pages
 * draw the path from a component down to literal values from this, so list
 * only what the component recipes below state.
 */
const STATE_FEEDBACK = ['duration-effects', 'ease-effects'];
/** The colors of anything that floats over the page. */
const RAISED = {
  container: 'surface-bright',
  text: 'on-surface',
  border: 'outline-bright',
};
const status = (name) => ({
  color: { container: `${name}-container`, label: `on-${name}-container` },
});
const STATUS_VARIANTS = {
  Success: status('success'),
  Warning: status('warning'),
  Info: status('info'),
  Error: status('error'),
};
export const componentTokens = [
  {
    group: 'Actions',
    name: 'Button',
    shared: {
      color: { 'focus ring': 'primary' },
      shape: { container: 'full', 'container, pressed': 'lg' },
      type: { label: 'label-large' },
      space: {
        'inline padding': 'control-inline',
        'block padding': 'control-block',
        'icon to label': 'inline',
      },
      motion: {
        state: STATE_FEEDBACK,
        'pressed shape': ['duration-shape', 'ease-standard'],
      },
    },
    variants: {
      Primary: { color: { container: 'primary', label: 'on-primary' } },
      Tonal: {
        color: {
          container: 'primary-container',
          label: 'on-primary-container',
        },
      },
      Outlined: { color: { border: 'outline', label: 'on-surface' } },
      Quiet: {
        color: {
          label: 'primary',
          'container, hovered': 'surface-container-high',
        },
      },
    },
  },
  {
    group: 'Actions',
    name: 'Segmented button',
    slug: 'segmented',
    shared: {
      color: { border: 'outline' },
      shape: { container: 'full' },
      motion: { state: STATE_FEEDBACK },
    },
    variants: {
      Selected: {
        color: {
          container: 'secondary-container',
          label: 'on-secondary-container',
        },
      },
      Unselected: {},
    },
  },
  {
    group: 'Actions',
    name: 'Floating toolbar',
    slug: 'toolbar',
    shared: {
      color: RAISED,
      shape: { container: 'full' },
      shadow: { container: '2' },
    },
  },
  {
    group: 'Text inputs',
    name: 'Text field',
    slug: 'field',
    shared: {
      color: { container: 'surface-container-high', text: 'on-surface' },
      shape: { container: 'lg' },
      type: { label: 'label-large', 'help text': 'body-small' },
      motion: { focus: STATE_FEEDBACK },
    },
    variants: {
      Resting: { color: { border: 'outline' } },
      Focused: { color: { border: 'primary' } },
    },
  },
  {
    group: 'Text inputs',
    name: 'Menu',
    shared: {
      color: RAISED,
      shape: { container: 'xl' },
      shadow: { container: '2' },
    },
  },
  {
    group: 'Selection',
    name: 'Checkbox, radio, switch',
    slug: 'check',
    shared: { motion: { toggle: STATE_FEEDBACK } },
    variants: {
      On: { color: { fill: 'primary', mark: 'on-primary' } },
      Off: { color: { border: 'outline', mark: 'on-surface-variant' } },
    },
  },
  {
    group: 'Selection',
    name: 'Chip',
    shared: {
      color: {
        container: 'secondary-container',
        label: 'on-secondary-container',
      },
      shape: { container: 'full' },
      type: { label: 'label-medium' },
    },
  },
  {
    group: 'Containment',
    name: 'Card',
    shared: {
      color: {
        container: 'surface-container-lowest',
        text: 'on-surface',
      },
      shape: { container: '2xl' },
      space: { padding: 'panel' },
      shadow: { container: 'none', 'container, hovered': '1' },
    },
  },
  {
    group: 'Containment',
    name: 'Object card',
    slug: 'object',
    shared: {
      color: RAISED,
      shape: { container: 'xl' },
      shadow: { container: '1', 'container, hovered': '2' },
    },
  },
  {
    group: 'Containment',
    name: 'Cover',
    shared: { shape: { container: 'xl' }, shadow: { container: '1' } },
  },
  {
    group: 'Containment',
    name: 'Dialog',
    shared: {
      color: RAISED,
      shape: { container: '2xl' },
      shadow: { container: '3' },
      type: { title: 'headline-small' },
    },
  },
  {
    group: 'Containment',
    name: 'Side panel',
    slug: 'panel',
    shared: {
      color: { container: 'surface-container', text: 'on-surface' },
      space: { padding: 'panel' },
    },
  },
  {
    group: 'Containment',
    name: 'List',
    shared: {
      type: { title: 'title-small', 'supporting text': 'body-small' },
      motion: { state: STATE_FEEDBACK },
    },
    variants: {
      'Item, resting': {
        color: { container: 'surface-container-lowest', text: 'on-surface' },
        shape: { 'outer corners': '2xl', 'inner corners': 'sm' },
      },
      'Item, hovered': { color: { container: 'surface-container-high' } },
      'Item, selected': {
        color: {
          container: 'primary-container',
          text: 'on-primary-container',
        },
        shape: { 'all corners': '2xl' },
      },
    },
  },
  {
    group: 'Containment',
    name: 'Table',
    shared: {
      color: {
        container: 'surface-container-lowest',
        text: 'on-surface',
        'header text': 'on-surface-variant',
      },
      shape: { container: '2xl' },
      type: { header: 'label-medium' },
    },
    variants: {
      'Row, resting': {},
      'Row, hovered': {
        color: { 'row fill': 'surface-container-high' },
        shape: { 'row fill': 'lg' },
      },
    },
  },
  {
    group: 'Containment',
    name: 'Code',
    shared: {
      color: { container: 'surface-container', text: 'on-surface' },
      shape: { container: 'lg' },
    },
  },
  {
    group: 'Navigation',
    name: 'Tabs',
    shared: { type: { label: 'title-small' } },
    variants: {
      Active: { color: { label: 'on-surface', indicator: 'primary' } },
      Inactive: { color: { label: 'on-surface-variant' } },
    },
  },
  {
    group: 'Navigation',
    name: 'Top bar',
    shared: {
      color: { container: 'surface', text: 'on-surface' },
      type: { title: 'title-large' },
    },
  },
  {
    group: 'Communication',
    name: 'Badge and status',
    slug: 'badge',
    shared: { shape: { container: 'sm' }, type: { label: 'label-small' } },
    variants: STATUS_VARIANTS,
  },
  {
    group: 'Communication',
    name: 'Tag',
    shared: {
      color: {
        container: 'secondary-container',
        label: 'on-secondary-container',
      },
      shape: { container: 'sm' },
      type: { label: 'label-medium' },
    },
  },
  {
    group: 'Communication',
    name: 'Notice',
    shared: { shape: { container: 'xl' } },
    variants: STATUS_VARIANTS,
  },
  {
    group: 'Communication',
    name: 'Tooltip',
    shared: {
      color: RAISED,
      shape: { container: 'lg' },
      type: { label: 'label-medium' },
      shadow: { container: '2' },
    },
  },
  {
    group: 'Communication',
    name: 'Link preview',
    slug: 'preview',
    shared: {
      color: RAISED,
      shape: { container: '2xl' },
      shadow: { container: '2' },
    },
  },
  {
    group: 'Communication',
    name: 'Loading',
    shared: {
      color: {
        placeholder: 'surface-container-high',
        'progress bar': 'primary',
        'progress track': 'outline-variant',
      },
      shape: { 'progress track': 'full' },
    },
  },
  {
    group: 'Communication',
    name: 'Chart',
    shared: {
      color: {
        'series 1': 'chart-1',
        'series 2': 'chart-2',
        'series 3': 'chart-3',
        'series 4': 'chart-4',
        'series 5': 'chart-5',
        'series 6': 'chart-6',
        gridline: 'outline-variant',
        'axis label': 'on-surface-variant',
      },
      type: { 'axis label': 'label-medium' },
    },
  },
];

/** What every product has in common, and what each one decides for itself. */
export const character = {
  summary:
    'Products share the parts people learn once. Everything else should come from what the product is for, so no two look like copies.',
  shared: [
    ['Color and type', 'The color roles, both schemes, and the typefaces.'],
    [
      'Controls',
      'Buttons, fields, menus, and dialogs look and work the same everywhere.',
    ],
    [
      'Navigation',
      'Breadcrumbs, Back, and keyboard shortcuts work the same way.',
    ],
    ['Access', 'Contrast, target sizes, reduced motion, and keyboard use.'],
  ],
  own: [
    [
      'Layout',
      'Arrange the page around its main task, not around a layout another product uses.',
    ],
    [
      'A main object',
      'Give the page one thing to remember, such as a map, a chart, a cover, or a wall of photos.',
    ],
    [
      'Depth',
      'Collections of objects can overlap, tilt, or float. Records and numbers can stay flat.',
    ],
    [
      'Density and type',
      'Something read slowly gets space and large type. Something scanned gets compact rows and monospace for IDs and dates.',
    ],
    [
      'Play',
      'Choose a small surprise that only makes sense in this product, drawn from its real content.',
    ],
  ],
};

/** One sentence per component: the roles and shapes that make it look right. */
export const components = [
  [
    'Button, primary',
    'Filled primary with on-primary text, full radius, label-large, 48px tall, 40px in dense areas, or 32px inside content. Padding control-inline. One per view.',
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
    'Trigger looks like a text field with a chevron. The menu is surface-bright, 12px radius, outline-bright border, shadow-2.',
  ],
  [
    'Checkbox, radio, switch',
    'primary when on; an outline border with an on-surface-variant mark when off. Selection never relies on color alone: add a check or a change in shape.',
  ],
  [
    'Card',
    'surface-container-lowest, 16px radius, panel padding, no border, no shadow at rest. The whole card is the link when it leads somewhere; it then rises 2px with shadow-1 on hover.',
  ],
  [
    'Object card',
    'Stands for an object, such as a postcard, a ticket, or a step in a diagram. surface-bright, 12px radius, outline-bright border, shadow-1 at rest and shadow-2 on hover. Objects in a collection can overlap, tilt, or float in space.',
  ],
  [
    'Cover',
    'A picture of an object, such as an album cover, app icon, or screenshot. 12px radius, shadow-1.',
  ],
  [
    'List',
    'Each item has its own surface-container-lowest fill, with a 4px gap and no dividers. Outer corners are 16px and inner corners 4px. A hovered item is surface-container-high. A selected item is primary-container with 16px corners all around and a check icon. Inside a card, where the item and the card would share a color, use the next surface-container step.',
  ],
  [
    'Table',
    'Sits on surface-container-lowest with a 16px radius and no outer border; header row in label-medium, on-surface-variant; rows separated by spacing, with no dividers; numbers right-aligned with tabular figures; hovered row surface-container-high with an 8px radius. A title sits above it, then a search field and a segmented button that filters by group. Column headers sort on press and show the direction. Split a long table by its groups, never by length. On a narrow window it scrolls sideways inside its own frame. Any value that gets pasted elsewhere copies on press and shows a copy icon.',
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
    'Chip',
    'Can be pressed. secondary-container fill, on-secondary-container text, full radius, label-medium.',
  ],
  [
    'Tag',
    'Can’t be pressed. The same colors and type as a chip, with a 4px radius.',
  ],
  [
    'Badge and status',
    'The status role’s container fill with its on-container text, 4px radius, label-small. It can’t be pressed. Pair color with a word or icon.',
  ],
  [
    'Notice',
    'The status container color, 12px radius, an icon and one sentence; actions as quiet buttons.',
  ],
  [
    'Dialog',
    'surface-bright, 16px radius, outline-bright border, shadow-3, the dialog scrim behind, title in headline-small, actions bottom right.',
  ],
  [
    'Top bar',
    'surface color, attached to the top edge; may use a translucent blur, and has no shadow. Title in title-large.',
  ],
  [
    'Floating toolbar',
    'surface-bright, full radius, outline-bright border, shadow-2. As wide as its buttons, with a gap on every side.',
  ],
  [
    'Tooltip and link preview',
    'surface-bright, outline-bright border, shadow-2. A tooltip has an 8px radius and label-medium text; a link preview has a 16px radius.',
  ],
  [
    'Side panel',
    'surface-container, no border on the outer edge, panel padding.',
  ],
  [
    'Empty state',
    'An icon or graphic, one sentence in body-large saying what will appear, and one action.',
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
    'Never let buttons, tabs, filters, labels, numbers, or dates wrap by default, above all on a phone. When a row stops fitting, tighten its gaps, close the labels of widely known icons, then stack it, scroll it, or move extra actions into a menu. Paragraphs, headings, and error messages wrap. A label at an enlarged text size may take a second line, and is never cut off.',
    'Size components from their content and container, so they adapt without a fixed width for each one.',
    'Use brand mark files as supplied; follow their guidelines.',
  ],
  should: [
    'Be fun without being obnoxious: one small surprise that rewards attention beats constant animation.',
    'Let type and space carry hierarchy before color does.',
    'Keep one accent per surface, and make it green. Save orange for a real warning; most of a page is neutral.',
    'Leave an icon without a label only when it is widely known, such as search, close, share, or play. Anything else shows its label.',
    'Do what someone asks at once and offer Undo in a short message for at least 10 seconds. Ask first only when a change can’t be undone, such as sending, paying, or deleting forever.',
    'Give each product a character of its own. Share the parts that people learn once, and design the rest around what the product is for.',
    'Show real content immediately and enhance it in place.',
    'Put a control in or next to what it changes.',
    'Show where new content comes from: grow an item into its page from a first-level or visual list, slide a short way from a deep list or one used all day, grow a menu or sheet out of its button, and slide between neighbors such as days or tabs. When a label or heading stays in place and only its words change, fade the words where they are. Going back runs the same change in reverse.',
    'Scroll smoothly when a link points to another part of the same page. When it is more than three screens away, jump to one screen from it and scroll the rest.',
    'Open menus, dialogs, and search in 160ms when someone opens them from the keyboard.',
    'Move other items aside when one arrives, leaves, or grows, and let a person reverse a change before it finishes.',
    'Make motion playful where it costs no time: an entrance that leaves the content readable, a loop while something is happening, such as music playing, or a small bounce on a reward. Things people use all day should settle without a bounce.',
  ],
  avoid: [
    'Purple, blue, or rainbow gradients, and gradient text.',
    'Inter, Roboto, or a system default font in place of Atkinson Hyperlegible.',
    'Shadows on sections, on ordinary cards at rest, or on anything attached to an edge.',
    'Dividers between the rows of a list or a table.',
    'Glassmorphism beyond a bar attached to an edge.',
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
    'Leave out text that explains what the interface already shows.',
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
