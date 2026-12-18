import BrandShell from '@/components/brand/BrandShell';
import ColorsSection from '@/components/brand/ColorsSection';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/colors');

export const metadata = pageMetadata(PAGE);

export default function BrandColorsPage() {
  return (
    <BrandShell page={PAGE}>
      <ColorsSection />
    </BrandShell>
  );
}
