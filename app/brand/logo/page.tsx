import BrandShell from '@/components/brand/BrandShell';
import LogoSection from '@/components/brand/LogoSection';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/logo');

export const metadata = pageMetadata(PAGE);

export default function BrandLogoPage() {
  return (
    <BrandShell page={PAGE}>
      <LogoSection />
    </BrandShell>
  );
}
