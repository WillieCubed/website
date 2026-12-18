import BrandShell from '@/components/brand/BrandShell';
import TypeSection from '@/components/brand/TypeSection';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/typography');

export const metadata = pageMetadata(PAGE);

export default function BrandTypographyPage() {
  return (
    <BrandShell page={PAGE}>
      <TypeSection />
    </BrandShell>
  );
}
