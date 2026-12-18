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
    path: '/brand/logo',
    label: 'Logo',
    title: 'Brand logo',
    description:
      'The WillieCubed cube and its lockups to download, with clear space, minimum sizes, and what to avoid.',
    summary:
      'The cube, the versions with my name, and the rules for using them.',
  },
  {
    path: '/brand/colors',
    label: 'Colors',
    title: 'Brand colors',
    description:
      'The WillieCubed palette, the role each color plays in light and dark, and the chart colors.',
    summary:
      'The palette, the role each color plays in light and dark, and the chart colors.',
  },
  {
    path: '/brand/typography',
    label: 'Typography',
    title: 'Brand typography',
    description:
      'The WillieCubed typefaces, the type roles, and how they compose a page.',
    summary: 'Two typefaces, fifteen type roles, and how they compose a page.',
  },
  {
    path: '/brand/space-and-shape',
    label: 'Space and shape',
    title: 'Brand space and shape',
    description: 'The WillieCubed spacing, corner radii, depth, and motion.',
    summary: 'Spacing, corners, depth, and motion.',
  },
  {
    path: '/brand/applications',
    label: 'Applications',
    title: 'Brand applications',
    description:
      'Browser icons, social cards, and app icons made from the WillieCubed cube.',
    summary: 'Browser icons, social cards, and app icons.',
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
