import BrandShell from '@/components/brand/BrandShell';
import MotionSection from '@/components/brand/MotionSection';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/motion');

export const metadata = pageMetadata(PAGE);

export default function BrandMotionPage() {
  return (
    <BrandShell page={PAGE}>
      <MotionSection />
    </BrandShell>
  );
}
