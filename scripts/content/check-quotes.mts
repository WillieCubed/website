import { readFileSync } from 'node:fs';
import { relative } from 'node:path';

import {
  DEFAULT_QUOTES_PATH,
  formatAttribution,
  parseQuotesFile,
} from '../../lib/quotes/index';
import { isMain } from '../shared/command.mts';

export function runQuotesCheck(filePath = DEFAULT_QUOTES_PATH): number {
  try {
    const raw = JSON.parse(readFileSync(filePath, 'utf8')) as unknown;
    const quotes = parseQuotesFile(raw);
    for (const quote of quotes) {
      if (!formatAttribution(quote.attribution)) {
        throw new Error(`Quote "${quote.slug}" produced an empty attribution.`);
      }
    }
    console.log(
      `Quotes check passed (${quotes.length} quote${quotes.length === 1 ? '' : 's'}).`
    );
    return 0;
  } catch (error) {
    const label = relative(process.cwd(), filePath);
    const message = error instanceof Error ? error.message : String(error);
    console.error(`${label}: ${message}`);
    process.exitCode = 1;
    return 1;
  }
}

if (isMain(import.meta.url)) runQuotesCheck();
