import { join } from 'node:path';

import { readFileSync } from '@/lib/content/runtime-files';

import { type Quote, parseQuotesFile } from './schema';

export const DEFAULT_QUOTES_PATH = join(
  process.cwd(),
  'content',
  'quotes',
  'quotes.json'
);

export function getQuotes(filePath = DEFAULT_QUOTES_PATH): Quote[] {
  const raw = readFileSync(filePath, 'utf8');
  return parseQuotesFile(JSON.parse(raw));
}

export function getQuoteBySlug(
  slug: string,
  filePath = DEFAULT_QUOTES_PATH
): Quote | undefined {
  return getQuotes(filePath).find((quote) => quote.slug === slug);
}
