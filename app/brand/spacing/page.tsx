import BrandChapter from '@/components/brand/BrandChapter';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

import Content from './content.mdx';

const PAGE = brandChapter('/brand/spacing');

export const metadata = pageMetadata(PAGE);

export default function BrandSpacingPage() {
  return <BrandChapter page={PAGE} Content={Content} />;
}
