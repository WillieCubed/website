import BrandShell from '@/components/brand/BrandShell';
import SpacingSection from '@/components/brand/SpacingSection';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/spacing');

export const metadata = pageMetadata(PAGE);

export default function BrandSpacingPage() {
  return (
    <BrandShell page={PAGE}>
      <SpacingSection />
    </BrandShell>
  );
}
