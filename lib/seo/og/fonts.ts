import { join } from 'node:path';

import { readBinaryFile } from '@/lib/content/runtime-files';

const FONT_DIR = join(process.cwd(), 'brand', 'fonts');

/** The Atkinson faces next/og renders social images with. */
export async function loadOgFonts() {
  const [regular, bold] = await Promise.all([
    readBinaryFile(join(FONT_DIR, 'AtkinsonHyperlegibleNext-Regular.ttf')),
    readBinaryFile(join(FONT_DIR, 'AtkinsonHyperlegibleNext-Bold.ttf')),
  ]);
  return [
    {
      name: 'Atkinson',
      data: regular,
      weight: 400 as const,
      style: 'normal' as const,
    },
    {
      name: 'Atkinson',
      data: bold,
      weight: 700 as const,
      style: 'normal' as const,
    },
  ];
}

/** The Space Grotesk and DM Sans faces used by Quotes Board social cards. */
export async function loadQuotesOgFonts() {
  const [displayMedium, displayBold, bodyRegular, bodyMedium] =
    await Promise.all([
      readBinaryFile(join(FONT_DIR, 'SpaceGrotesk-Medium.woff')),
      readBinaryFile(join(FONT_DIR, 'SpaceGrotesk-Bold.woff')),
      readBinaryFile(join(FONT_DIR, 'DMSans-Regular.woff')),
      readBinaryFile(join(FONT_DIR, 'DMSans-Medium.woff')),
    ]);
  return [
    {
      name: 'Space Grotesk',
      data: displayMedium,
      weight: 500 as const,
      style: 'normal' as const,
    },
    {
      name: 'Space Grotesk',
      data: displayBold,
      weight: 700 as const,
      style: 'normal' as const,
    },
    {
      name: 'DM Sans',
      data: bodyRegular,
      weight: 400 as const,
      style: 'normal' as const,
    },
    {
      name: 'DM Sans',
      data: bodyMedium,
      weight: 500 as const,
      style: 'normal' as const,
    },
  ];
}
