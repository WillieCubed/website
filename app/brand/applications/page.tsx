import ApplicationsSection from '@/components/brand/ApplicationsSection';
import BrandShell from '@/components/brand/BrandShell';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

const PAGE = brandChapter('/brand/applications');

export const metadata = pageMetadata(PAGE);

export default function BrandApplicationsPage() {
  return (
    <BrandShell page={PAGE}>
      <ApplicationsSection />
    </BrandShell>
  );
}
