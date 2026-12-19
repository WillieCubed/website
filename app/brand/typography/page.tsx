import BrandChapter from '@/components/brand/BrandChapter';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

import Content from './content.mdx';

const PAGE = brandChapter('/brand/typography');

export const metadata = pageMetadata(PAGE);

export default function BrandTypographyPage() {
  return <BrandChapter page={PAGE} Content={Content} />;
}
