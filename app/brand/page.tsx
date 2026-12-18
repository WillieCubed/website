import type { CSSProperties } from 'react';

import JsonLd from '@/components/seo/JsonLd';
import type { BreadcrumbMenuItem } from '@/components/site/BreadcrumbMenu';
import TopBar from '@/components/site/TopBar';

import { kitColor } from '@/lib/brand/kit';
import { graph, personLd, webPageLd, websiteLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { sitePage } from '@/lib/site/navigation';

import ApplicationsSection from '../../components/brand/ApplicationsSection';
import BrandIntro from '../../components/brand/BrandIntro';
import ColorsSection from '../../components/brand/ColorsSection';
import ExamplesSection from '../../components/brand/ExamplesSection';
import FilesSection from '../../components/brand/FilesSection';
import LogoSection from '../../components/brand/LogoSection';
import ShapeSection from '../../components/brand/ShapeSection';
import TypeSection from '../../components/brand/TypeSection';
import '../../components/brand/brand.css';

const BRAND_PAGE = sitePage('/brand');
const BRAND = {
  title: BRAND_PAGE.label,
  description: BRAND_PAGE.description,
  path: BRAND_PAGE.path,
};
/** The page's chapters, in reading order: identity, system, use, files. */
const BRAND_SECTIONS: BreadcrumbMenuItem[] = [
  { label: 'Logo', href: '#mark' },
  { label: 'Colors', href: '#color' },
  { label: 'Typography', href: '#type' },
  { label: 'Space and shape', href: '#shape' },
  { label: 'Examples', href: '#examples' },
  { label: 'Applications', href: '#in-use' },
  { label: 'Files', href: '#files' },
];
export const metadata = pageMetadata(BRAND);
/** Asset previews keep the kit's own paper and ink in either scheme. */
const PREVIEW_SURFACES = {
  '--brand-paper': kitColor('paper'),
  '--brand-ink': kitColor('ink'),
  '--brand-green': kitColor('green'),
} as CSSProperties;
export default function BrandPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({
            name: BRAND.title,
            description: BRAND.description,
            path: BRAND.path,
          }),
          websiteLd(),
          personLd()
        )}
      />
      <div className="brand-header">
        <TopBar
          floating
          crumbs={[
            {
              label: 'Brand',
              href: '/brand',
              menuItems: BRAND_SECTIONS,
            },
          ]}
        />
      </div>
      <main
        id="main"
        className="brand-page site-frame site-frame--wide pb-20"
        style={PREVIEW_SURFACES}
      >
        <BrandIntro />

        <div className="brand-body">
          <nav className="brand-nav" aria-label="On this page">
            <ul>
              {BRAND_SECTIONS.map((section) => (
                <li key={section.href}>
                  <a href={section.href}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="brand-sections">
            <LogoSection />
            <ColorsSection />
            <TypeSection />
            <ShapeSection />
            <ExamplesSection />
            <ApplicationsSection />
            <FilesSection />
          </div>
        </div>
      </main>
    </>
  );
}
