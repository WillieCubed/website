// Writes every file generated from the design system source.
//
//   pnpm brand:system           write the files
//   pnpm brand:system --check   exit 1 if any file differs from the source
//
// The logo generator also writes the brand kit files on a full rebuild. This
// script runs anywhere, without Xcode, and keeps the byte counts the brand
// page prints in the kit manifest current.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

import { applyCssRegions, brandFiles, brief, themeTs } from './outputs.mjs';

const ROOT = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..'
);
const check = process.argv.includes('--check');

async function format(rel, text) {
  if (!/\.(ts|css|json|html)$/.test(rel)) return text;
  const options = (await prettier.resolveConfig(path.join(ROOT, rel))) ?? {};
  return prettier.format(text, { ...options, filepath: path.join(ROOT, rel) });
}

/** brandFiles(), formatted the way the repository stores them. */
export async function formattedBrandFiles() {
  return Promise.all(
    brandFiles().map(async ([rel, data, purpose]) => [
      rel,
      await format(`public/brand/${rel}`, data),
      purpose,
    ])
  );
}

export async function plannedFiles() {
  const globals = path.join(ROOT, 'app/globals.css');
  const files = [
    ['public/brand.md', brief()],
    ['lib/theme/tokens.ts', themeTs()],
    ['app/globals.css', applyCssRegions(fs.readFileSync(globals, 'utf8'))],
  ];
  const formatted = await Promise.all(
    files.map(async ([rel, data]) => [rel, await format(rel, data)])
  );
  return [
    ...formatted,
    ...(await formattedBrandFiles()).map(([rel, data]) => [
      `public/brand/${rel}`,
      data,
    ]),
  ];
}

function syncKitBytes(files) {
  const kitPath = path.join(ROOT, 'lib/brand/kit.json');
  const kit = fs.readFileSync(kitPath, 'utf8');
  const sizes = new Map(
    files
      .filter(([rel]) => rel.startsWith('public/brand/'))
      .map(([rel, data]) => [
        `/${rel.slice('public/'.length)}`,
        Buffer.byteLength(data),
      ])
  );
  const next = kit.replace(
    /("href": "([^"]+)",\n(\s+)"bytes": )\d+/g,
    (match, head, href) =>
      sizes.has(href) ? `${head}${sizes.get(href)}` : match
  );
  return ['lib/brand/kit.json', next];
}

async function main() {
  const files = await plannedFiles();
  files.push(syncKitBytes(files));
  const stale = files.filter(([rel, data]) => {
    const abs = path.join(ROOT, rel);
    return !fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== data;
  });
  if (check) {
    if (stale.length > 0) {
      console.error(
        `These files differ from the brand system source. Run \`pnpm brand:system\`:\n${stale.map(([r]) => `  ${r}`).join('\n')}`
      );
      process.exit(1);
    }
    console.log('Brand system outputs match the source.');
    return;
  }
  for (const [rel, data] of stale) {
    const abs = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, data);
  }
  console.log(
    stale.length > 0
      ? `Wrote ${stale.map(([r]) => r).join(', ')}.`
      : 'Nothing to update.'
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
