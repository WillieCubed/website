import type { CSSProperties, ReactNode } from 'react';

import JsonLd from '@/components/seo/JsonLd';
import TopBar from '@/components/site/TopBar';

import { kitColor } from '@/lib/brand/kit';
import {
  type BrandPage,
  brandChapters,
  brandOverview,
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
 * The frame every brand page shares: the top bar's trail and menu of brand
 * pages, and a list of the page's own sections beside its content.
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
          <nav className="brand-nav" aria-label="On this page">
            <ul>
              {(page.sections ?? []).map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                  {item.children && item.children.length > 0 && (
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <a href={`#${child.id}`}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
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
