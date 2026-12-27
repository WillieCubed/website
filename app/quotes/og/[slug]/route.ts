import { getQuoteBySlug } from '@/lib/quotes';
import { renderQuoteImage } from '@/lib/seo/og/render';

interface QuoteOgRouteContext {
  params: Promise<{ slug: string }>;
}

/** Render a PNG social preview for a single anchored quote slug. */
export async function GET(
  _request: Request,
  context: QuoteOgRouteContext
): Promise<Response> {
  const { slug } = await context.params;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return new Response('Quote not found.', { status: 404 });
  }
  const quote = getQuoteBySlug(slug);
  if (!quote) {
    return new Response('Quote not found.', { status: 404 });
  }
  return renderQuoteImage(quote);
}
