import { isMain } from '../shared/command.mts';
import { runImageChecks } from './check-images.mts';
import { runQuotesCheck } from './check-quotes.mts';

export async function runContentChecks() {
  await runImageChecks();
  runQuotesCheck();
}

if (isMain(import.meta.url)) await runContentChecks();
