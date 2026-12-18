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
}

const OVERVIEW = sitePage('/brand');

/** The brand overview: the kit, the examples, and every file. */
export const brandOverview: BrandPage = {
  path: OVERVIEW.path,
  label: 'Overview',
  title: OVERVIEW.label,
  description: OVERVIEW.description,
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
  },
  {
    path: '/brand/colors',
    label: 'Colors',
    title: 'Brand colors',
    description:
      'The WillieCubed palette, the role each color plays in light and dark, and the chart colors.',
    summary:
      'Six palette colors, twelve color roles in light and dark, and six chart colors.',
  },
  {
    path: '/brand/typography',
    label: 'Typography',
    title: 'Brand typography',
    description:
      'The WillieCubed typefaces, the type roles, and how they compose a page.',
    summary:
      'Atkinson Hyperlegible Next and Mono in fifteen roles, from a 57px display to an 11px label.',
  },
  {
    path: '/brand/space-and-shape',
    label: 'Space and shape',
    title: 'Brand space and shape',
    description: 'The WillieCubed spacing, corner radii, depth, and motion.',
    summary:
      'Eight spacing roles from 4px to 32px, five corner radii, and four motion durations.',
  },
  {
    path: '/brand/platforms',
    label: 'Platform adaptation',
    title: 'Brand platform adaptation',
    description:
      'How the WillieCubed cube and colors adapt to browsers, Home Screens, link previews, and app icons.',
    summary:
      'Rules for tab icons, Home Screen icons, browser color, link previews, and app icons, with every file.',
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
