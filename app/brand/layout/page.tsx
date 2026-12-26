import BrandChapter from '@/components/brand/BrandChapter';

import { brandChapter } from '@/lib/brand/pages';
import { pageMetadata } from '@/lib/seo/metadata';

import Content from './content.mdx';

const PAGE = brandChapter('/brand/layout');

export const metadata = pageMetadata(PAGE);

export default function BrandLayoutPage() {
  return <BrandChapter page={PAGE} Content={Content} />;
}
