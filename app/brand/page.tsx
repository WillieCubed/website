import BrandIntro from '@/components/brand/BrandIntro';
import BrandOverview from '@/components/brand/BrandOverview';
import BrandShell from '@/components/brand/BrandShell';
import CharacterSection from '@/components/brand/CharacterSection';
import ExamplesSection from '@/components/brand/ExamplesSection';
import FilesSection from '@/components/brand/FilesSection';

import { brandOverview } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata(brandOverview);

export default function BrandPage() {
  return (
    <BrandShell page={brandOverview} intro={<BrandIntro />}>
      <BrandOverview />
      <CharacterSection />
      <ExamplesSection />
      <FilesSection />
    </BrandShell>
  );
}
