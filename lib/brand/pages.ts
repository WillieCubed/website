import { sitePage } from '@/lib/site/navigation';

export interface BrandPage {
  path: string;
  /** The name in the brand navigation and the page's heading. */
  label: string;
  /** The document title, which has to make sense away from the site. */
  title: string;
  description: string;
  /** One line for the chapter's card on the overview. */
  summary?: string;
  /** One sentence under the page's heading, above everything else. */
  subtitle?: string;
  /**
   * The page's sections, in order, for the list of what is on the page.
   * A chapter leaves this out: its sections are the headings of its MDX.
   */
  sections?: readonly BrandPageSection[];
  /** Alternate machine-readable Markdown spec advertised in page metadata. */
  markdownAlternate?: string;
}

export interface BrandPageSection {
  /** The id of the section's heading. */
  id: string;
  label: string;
  /** The h3 headings inside the section. */
  children?: readonly BrandPageSection[];
}

const section = (id: string, label: string): BrandPageSection => ({
  id,
  label,
});

const OVERVIEW = sitePage('/brand');

/** The brand overview: the kit, the examples, and every file. */
export const brandOverview: BrandPage = {
  path: OVERVIEW.path,
  label: 'Overview',
  title: OVERVIEW.label,
  description: OVERVIEW.description,
  sections: [
    section('character', 'Character'),
    section('examples', 'Examples'),
    section('files', 'Files'),
  ],
  markdownAlternate: '/brand.md',
};

/** The chapters under /brand, in reading order: identity, system, use. */
export const brandChapters = [
  {
    path: '/brand/mark',
    subtitle:
      'WillieCubed brand marks identify Willie’s work anywhere it appears.',
    label: 'Brand mark',
    title: 'Brand mark',
    description:
      'WillieCubed brand marks, wordmarks, and lockups to download, with clear space, minimum sizes, and what to avoid.',
    summary:
      'Brand marks, wordmarks, and name lockups in SVG and PNG, with clear space and minimum sizes.',
  },
  {
    path: '/brand/colors',
    subtitle: 'Color makes the work recognizable, playful, and easy to use.',
    label: 'Colors',
    title: 'Brand colors',
    description:
      'The WillieCubed palette, the role each color plays in light and dark, and the chart colors.',
    summary:
      'Six palette colors, twelve color roles in light and dark, and six chart colors.',
  },
  {
    path: '/brand/typography',
    subtitle:
      'Type is chosen to be easy to read first and recognizable second.',
    label: 'Typography',
    title: 'Brand typography',
    description:
      'The WillieCubed typefaces, the type roles, and how they compose a page.',
    summary:
      'Atkinson Hyperlegible Next and Mono in fifteen roles, from a 57px display to an 11px label.',
  },
  {
    path: '/brand/spacing',
    subtitle:
      'Each spacing value is named for the relationship between two things.',
    label: 'Spacing',
    title: 'Brand spacing',
    description:
      'The WillieCubed spacing roles, each named for the relationship it marks, with an example in use.',
    summary:
      'Eight spacing roles from 4px to 32px, each named for the relationship it marks.',
  },
  {
    path: '/brand/layout',
    subtitle: 'Components size themselves from their content.',
    label: 'Layout',
    title: 'Brand layout',
    description:
      'How WillieCubed interfaces adapt to any width: constraints, rows, grids, panes, wrapping, and control placement, with examples to resize.',
    summary:
      'How rows, grids, and panes fit any width, with examples to resize.',
  },
  {
    path: '/brand/shape',
    subtitle:
      'Every corner is rounded, by an amount that depends on size and purpose.',
    label: 'Shape',
    title: 'Brand shape',
    description:
      'The WillieCubed corner radii, the rules for choosing one, and an example in use.',
    summary:
      'Five corner radii from 4px to fully round, with the rules for choosing one.',
  },
  {
    path: '/brand/motion',
    subtitle: 'Motion shows what an action did.',
    label: 'Motion',
    title: 'Brand motion',
    description:
      'How WillieCubed interfaces move: principles, durations, easing curves, live examples, and reduced motion.',
    summary:
      'Four durations and four easing curves, with live examples and the reduced motion rule.',
  },
  {
    path: '/brand/platforms',
    subtitle: 'Each platform shows the brand under its own constraints.',
    label: 'Platform adaptation',
    title: 'Brand platform adaptation',
    description:
      'How WillieCubed brand marks and colors adapt to browsers, Home Screens, link previews, and app icons.',
    summary:
      'Rules for tab icons, Home Screen icons, browser color, link previews, and app icons, with every file.',
  },
] as const satisfies readonly BrandPage[];

export type BrandChapterPath = (typeof brandChapters)[number]['path'];

/** A chapter by path. Throws so a renamed chapter fails the build. */
export function brandChapter(path: BrandChapterPath): BrandPage {
  const chapter = brandChapters.find((item) => item.path === path);
  if (!chapter) throw new Error(`No brand chapter at ${path}`);
  return { ...chapter, markdownAlternate: '/brand.md' };
}

/** Every brand page, overview first. */
export const brandPages: readonly BrandPage[] = [
  brandOverview,
  ...brandChapters,
];
