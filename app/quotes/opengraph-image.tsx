import { getQuotes } from '@/lib/quotes';
import { renderQuoteImage } from '@/lib/seo/og/render';

export const alt =
  'Willie Quotes Board — lines and passages Willie keeps close.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Render a PNG social preview for the Quotes Board using its lead quote. */
export default async function Image() {
  const lead = getQuotes()[0];
  return renderQuoteImage(lead);
}
