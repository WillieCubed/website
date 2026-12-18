import BrandIntro from '@/components/brand/BrandIntro';
import BrandShell from '@/components/brand/BrandShell';
import ExamplesSection from '@/components/brand/ExamplesSection';
import FilesSection from '@/components/brand/FilesSection';

import { brandOverview } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata(brandOverview);

export default function BrandPage() {
  return (
    <BrandShell page={brandOverview} intro={<BrandIntro />}>
      <ExamplesSection />
      <FilesSection />
    </BrandShell>
  );
}
