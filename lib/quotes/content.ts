import { join } from 'node:path';

import {
  existsSync,
  readFileSync,
  readdirSync,
} from '@/lib/content/runtime-files';
import { showDrafts } from '@/lib/content/visibility';

import { type Quote, parseQuoteDocument } from './schema';

export const DEFAULT_QUOTES_DIR = join(process.cwd(), 'content', 'quotes');

export interface QuoteQueryOptions {
  directory?: string;
  includeDrafts?: boolean;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const QUOTE_FILE_PATTERN = /\.(?:mdx|md)$/;

function quoteSlugFromFile(fileName: string): string {
  return fileName.replace(QUOTE_FILE_PATTERN, '');
}

export function getQuote(
  slug: string,
  directory = DEFAULT_QUOTES_DIR
): Quote | undefined {
  if (!SLUG_PATTERN.test(slug)) return undefined;
  for (const extension of ['.mdx', '.md']) {
    const filePath = join(directory, `${slug}${extension}`);
    if (existsSync(filePath)) {
      return parseQuoteDocument(slug, readFileSync(filePath, 'utf8'));
    }
  }
  return undefined;
}

export function getQuotes({
  directory = DEFAULT_QUOTES_DIR,
  includeDrafts = showDrafts,
}: QuoteQueryOptions = {}): Quote[] {
  const seen = new Set<string>();
  const quotes: Quote[] = [];
  for (const fileName of readdirSync(directory)) {
    if (fileName.startsWith('_') || !QUOTE_FILE_PATTERN.test(fileName)) {
      continue;
    }
    const slug = quoteSlugFromFile(fileName);
    if (seen.has(slug)) {
      throw new Error(`Duplicate quote slug "${slug}".`);
    }
    seen.add(slug);
    const quote = parseQuoteDocument(
      slug,
      readFileSync(join(directory, fileName), 'utf8')
    );
    if (!quote.draft || includeDrafts) quotes.push(quote);
  }
  return quotes.sort((a, b) =>
    a.order !== b.order ? a.order - b.order : a.slug.localeCompare(b.slug)
  );
}

export function getQuoteBySlug(
  slug: string,
  options: QuoteQueryOptions = {}
): Quote | undefined {
  const includeDrafts = options.includeDrafts ?? showDrafts;
  const quote = getQuote(slug, options.directory ?? DEFAULT_QUOTES_DIR);
  if (!quote) return undefined;
  if (quote.draft && !includeDrafts) return undefined;
  return quote;
}
