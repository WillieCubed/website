import type { CSSProperties, ReactNode } from 'react';

import SiteLink from '@/components/link/SiteLink';
import JsonLd from '@/components/seo/JsonLd';
import TopBar from '@/components/site/TopBar';

import { kitColor } from '@/lib/brand/kit';
import {
  type BrandPage,
  brandChapters,
  brandOverview,
  brandPages,
} from '@/lib/brand/pages';
import {
  breadcrumbLd,
  graph,
  personLd,
  webPageLd,
  websiteLd,
} from '@/lib/seo/jsonld';

import './brand.css';

/** Asset previews keep the kit's own paper and ink in either scheme. */
const PREVIEW_SURFACES = {
  '--brand-paper': kitColor('paper'),
  '--brand-ink': kitColor('ink'),
  '--brand-green': kitColor('green'),
} as CSSProperties;

const CHAPTER_LINKS = brandChapters.map(({ label, path }) => ({
  label,
  href: path,
}));

interface BrandShellProps {
  /** The brand page being shown. */
  page: BrandPage;
  /** Shown above the page list. Only the overview has one. */
  intro?: ReactNode;
  children: ReactNode;
}

/**
 * The frame every brand page shares: the top bar's trail, the list of brand
 * pages, and the page's own chapters beside it.
 */
export default function BrandShell({ page, intro, children }: BrandShellProps) {
  const overview = page.path === brandOverview.path;
  const trail = overview
    ? [{ name: brandOverview.title, path: brandOverview.path }]
    : [
        { name: brandOverview.title, path: brandOverview.path },
        { name: page.label, path: page.path },
      ];
  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({
            name: page.title,
            description: page.description,
            path: page.path,
          }),
          breadcrumbLd(trail),
          websiteLd(),
          personLd()
        )}
      />
      <div className="brand-header">
        <TopBar
          floating
          crumbs={
            overview
              ? [
                  {
                    label: brandOverview.title,
                    href: brandOverview.path,
                    menuItems: CHAPTER_LINKS,
                  },
                ]
              : [
                  { label: brandOverview.title, href: brandOverview.path },
                  {
                    label: page.label,
                    href: page.path,
                    menuItems: CHAPTER_LINKS,
                  },
                ]
          }
        />
      </div>
      <main
        id="main"
        className="brand-page site-frame site-frame--wide pb-20"
        style={PREVIEW_SURFACES}
      >
        {intro}
        <div className="brand-body">
          <nav className="brand-nav" aria-label="Brand pages">
            <ul>
              {brandPages.map((item) => (
                <li key={item.path}>
                  <SiteLink
                    href={item.path}
                    preview={false}
                    aria-current={item.path === page.path ? 'page' : undefined}
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="brand-sections">{children}</div>
        </div>
      </main>
    </>
  );
}
