import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

import {
  DEFAULT_QUOTES_DIR,
  formatAttribution,
  parseQuoteDocument,
} from '../../lib/quotes/index';
import { isMain } from '../shared/command.mts';

const QUOTE_FILE_PATTERN = /\.(?:mdx|md)$/;

export function runQuotesCheck(directory = DEFAULT_QUOTES_DIR): number {
  try {
    const seen = new Set<string>();
    const files = readdirSync(directory).filter(
      (file) => !file.startsWith('_') && QUOTE_FILE_PATTERN.test(file)
    );
    let published = 0;
    for (const fileName of files) {
      const slug = fileName.replace(QUOTE_FILE_PATTERN, '');
      if (seen.has(slug)) {
        throw new Error(`Duplicate quote slug "${slug}".`);
      }
      seen.add(slug);
      const quote = parseQuoteDocument(
        slug,
        readFileSync(join(directory, fileName), 'utf8')
      );
      if (!formatAttribution(quote.attribution)) {
        throw new Error(`Quote "${quote.slug}" produced an empty attribution.`);
      }
      if (!quote.draft) published += 1;
    }
    if (published === 0) {
      throw new Error('At least one published quote is required.');
    }
    console.log(
      `Quotes check passed (${published} published quote${published === 1 ? '' : 's'}).`
    );
    return 0;
  } catch (error) {
    const label = relative(process.cwd(), directory);
    const message = error instanceof Error ? error.message : String(error);
    console.error(`${label}: ${message}`);
    process.exitCode = 1;
    return 1;
  }
}

if (isMain(import.meta.url)) runQuotesCheck();
