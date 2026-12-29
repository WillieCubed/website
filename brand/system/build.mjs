// Writes every file generated from the design system source.
//
//   pnpm brand:system           write the files
//   pnpm brand:system --check   exit 1 if any file differs from the source
//
// The logo generator also writes the brand kit files on a full rebuild. This
// script runs anywhere, without Xcode, and keeps the byte counts the brand
// page prints in the kit manifest current.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

import {
  applyCssRegions,
  brandFiles,
  brandPackageFiles,
  brandPackageGeneratedTokensTs,
  brief,
  systemJson,
  themeTs,
} from './outputs.mjs';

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

// Every generated file gets this timestamp so rebuilding unchanged files
// produces a byte-identical archive.
const BUILD_EPOCH = new Date('2026-01-01T00:00:00Z');

/** What the downloadable kit archive holds, relative to the kit folder. */
export const ZIP_CONTENTS = [
  'mark',
  'lockups',
  'web',
  'social',
  'apple',
  'android',
  'tokens',
  'examples',
  'DESIGN.md',
  'guidelines.json',
  'guidelines.md',
];

/** Rebuilds the kit archive in `dir` and returns its size in bytes. */
export function writeKitArchive(dir) {
  const archive = path.join(dir, 'williecubed-brand.zip');
  fs.rmSync(archive, { force: true });
  for (const f of fs.readdirSync(dir, { recursive: true }))
    fs.utimesSync(path.join(dir, f), BUILD_EPOCH, BUILD_EPOCH);
  execFileSync(
    'zip',
    ['-qrX', 'williecubed-brand.zip', ...ZIP_CONTENTS, '-x', '*.DS_Store'],
    { cwd: dir }
  );
  return fs.statSync(archive).size;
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
  const packageFormatted = await Promise.all(
    brandPackageFiles().map(async ([rel, data]) => [
      `packages/brand/${rel}`,
      await format(`packages/brand/${rel}`, data),
    ])
  );
  const formattedPkgTokens = packageFormatted.find(
    ([rel]) => rel === 'packages/brand/styles/tokens.css'
  )?.[1];
  if (formattedPkgTokens) {
    packageFormatted.push([
      'packages/brand/src/generated-tokens.ts',
      await format(
        'packages/brand/src/generated-tokens.ts',
        brandPackageGeneratedTokensTs(formattedPkgTokens)
      ),
    ]);
  }
  const all = [
    ...formatted,
    ...(await formattedBrandFiles()).map(([rel, data]) => [
      `public/brand/${rel}`,
      data,
    ]),
    ...packageFormatted,
  ];
  const sizes = Object.fromEntries(
    all
      .filter(([rel]) => rel.startsWith('public/'))
      .map(([rel, data]) => [
        `/${rel.slice('public/'.length)}`,
        Buffer.byteLength(data),
      ])
  );
  const system = 'lib/brand/system.json';
  all.push([
    system,
    await format(system, JSON.stringify(systemJson(sizes), null, 2) + '\n'),
  ]);
  return all;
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
  if (stale.some(([rel]) => rel.startsWith('public/brand/'))) {
    const bytes = writeKitArchive(path.join(ROOT, 'public/brand'));
    const kitPath = path.join(ROOT, 'lib/brand/kit.json');
    fs.writeFileSync(
      kitPath,
      fs
        .readFileSync(kitPath, 'utf8')
        .replace(
          /("href": "\/brand\/williecubed-brand\.zip",\n\s+"bytes": )\d+/,
          `$1${bytes}`
        )
    );
  }
  console.log(
    stale.length > 0
      ? `Wrote ${stale.map(([r]) => r).join(', ')}.`
      : 'Nothing to update.'
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
