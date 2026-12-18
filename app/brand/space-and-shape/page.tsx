import BrandShell from '@/components/brand/BrandShell';
import ShapeSection from '@/components/brand/ShapeSection';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/space-and-shape');

export const metadata = pageMetadata(PAGE);

export default function BrandShapePage() {
  return (
    <BrandShell page={PAGE}>
      <ShapeSection />
    </BrandShell>
  );
}
