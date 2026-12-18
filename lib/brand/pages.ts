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
  /** The page's sections, in order, for the list of what is on the page. */
  sections: readonly BrandPageSection[];
}

export interface BrandPageSection {
  /** The id of the section's heading. */
  id: string;
  label: string;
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
  sections: [section('examples', 'Examples'), section('files', 'Files')],
};

/** The chapters under /brand, in reading order: identity, system, use. */
export const brandChapters = [
  {
    path: '/brand/mark',
    label: 'Brand mark',
    title: 'Brand mark',
    description:
      'The WillieCubed cube, Willie’s logo, and its lockups to download, with clear space, minimum sizes, and what to avoid.',
    summary:
      'Cube, wordmark, and name lockups in SVG and PNG, with clear space and minimum sizes.',
    sections: [
      section('mark-overview', 'Overview'),
      section('cube', 'The cube'),
      section('lockups', 'Wordmark and lockups'),
      section('usage', 'Rules'),
    ],
  },
  {
    path: '/brand/colors',
    label: 'Colors',
    title: 'Brand colors',
    description:
      'The WillieCubed palette, the role each color plays in light and dark, and the chart colors.',
    summary:
      'Six palette colors, twelve color roles in light and dark, and six chart colors.',
    sections: [
      section('color-overview', 'Overview'),
      section('color-guidelines', 'Guidelines'),
      section('color-use', 'In practice'),
      section('color-surfaces', 'Surfaces and containers'),
      section('color-content', 'Content as color'),
      section('color-graphics', 'Graphic style'),
      section('color-palette', 'Palette'),
      section('color-roles', 'Roles'),
      section('color-charts', 'Charts'),
      section('color-reference', 'Reference'),
    ],
  },
  {
    path: '/brand/typography',
    label: 'Typography',
    title: 'Brand typography',
    description:
      'The WillieCubed typefaces, the type roles, and how they compose a page.',
    summary:
      'Atkinson Hyperlegible Next and Mono in fifteen roles, from a 57px display to an 11px label.',
    sections: [
      section('type-overview', 'Overview'),
      section('type-faces', 'The two faces'),
      section('type-roles', 'Type roles'),
      section('type-compose', 'Composing a page'),
      section('type-reference', 'Reference'),
    ],
  },
  {
    path: '/brand/spacing',
    label: 'Spacing',
    title: 'Brand spacing',
    description:
      'The WillieCubed spacing roles, each named for the relationship it marks, with an example in use.',
    summary:
      'Eight spacing roles from 4px to 32px, each named for the relationship it marks.',
    sections: [
      section('spacing-overview', 'Overview'),
      section('spacing-scale', 'Scale'),
      section('spacing-use', 'In use'),
    ],
  },
  {
    path: '/brand/shape',
    label: 'Shape',
    title: 'Brand shape',
    description:
      'The WillieCubed corner radii, the rules for choosing one, and an example in use.',
    summary:
      'Five corner radii from 4px to fully round, with the rules for choosing one.',
    sections: [
      section('shape-overview', 'Overview'),
      section('shape-scale', 'Scale'),
      section('shape-rules', 'Rules'),
      section('shape-use', 'In use'),
    ],
  },
  {
    path: '/brand/motion',
    label: 'Motion',
    title: 'Brand motion',
    description:
      'How WillieCubed interfaces move: principles, durations, easing curves, live examples, and reduced motion.',
    summary:
      'Four durations and three easing curves, with live examples and the reduced motion rule.',
    sections: [
      section('motion-overview', 'Overview'),
      section('motion-principles', 'Principles'),
      section('motion-durations', 'Durations'),
      section('motion-easing', 'Easing'),
      section('motion-interface', 'In an interface'),
      section('motion-reduced', 'Reduced motion'),
      section('motion-avoid', 'What to avoid'),
      section('motion-reference', 'Reference'),
    ],
  },
  {
    path: '/brand/platforms',
    label: 'Platform adaptation',
    title: 'Brand platform adaptation',
    description:
      'How the WillieCubed cube and colors adapt to browsers, Home Screens, link previews, and app icons.',
    summary:
      'Rules for tab icons, Home Screen icons, browser color, link previews, and app icons, with every file.',
    sections: [
      section('platform-overview', 'Overview'),
      section('platform-rules', 'Requirements'),
      section('browser-icons', 'Browser and Home Screen'),
      section('social', 'Profiles and link previews'),
      section('app-icon', 'Apple app icons'),
      section('android-icons', 'Android app icons'),
    ],
  },
] as const satisfies readonly BrandPage[];

export type BrandChapterPath = (typeof brandChapters)[number]['path'];

/** A chapter by path. Throws so a renamed chapter fails the build. */
export function brandChapter(path: BrandChapterPath): BrandPage {
  const chapter = brandChapters.find((item) => item.path === path);
  if (!chapter) throw new Error(`No brand chapter at ${path}`);
  return chapter;
}

/** Every brand page, overview first. */
export const brandPages: readonly BrandPage[] = [
  brandOverview,
  ...brandChapters,
];
