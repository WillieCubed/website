import matter from 'gray-matter';
import { z } from 'zod';

export const QUOTE_PROMINENCES = ['anchor', 'feature', 'aside'] as const;

export type QuoteProminence = (typeof QUOTE_PROMINENCES)[number];

const nonEmptyText = z.string().trim().min(1);
const slugSchema = z
  .string()
  .trim()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug must use lowercase letters, digits, and single hyphens.'
  );

export const quoteFrontmatterSchema = z.strictObject({
  prominence: z.enum(QUOTE_PROMINENCES),
  quote: nonEmptyText,
  author: nonEmptyText,
  work: nonEmptyText,
  context: nonEmptyText.optional(),
  source: z
    .string()
    .trim()
    .url()
    .regex(/^https?:\/\//, 'Source must be an http(s) URL.')
    .optional(),
  year: z.union([z.number().int().min(-3000).max(2100), nonEmptyText]),
  order: z.number().int().default(100),
  updated: z.iso.date().optional(),
  draft: z.boolean().default(false),
});

export interface QuoteAttribution {
  author: string;
  work: string;
  context?: string;
  source?: string;
  year: number | string;
}

export interface Quote {
  slug: string;
  href: string;
  prominence: QuoteProminence;
  text: string;
  attribution: QuoteAttribution;
  body: string;
  order: number;
  updated?: string;
  draft: boolean;
}

export function parseQuoteDocument(slug: string, rawMarkdown: string): Quote {
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) {
    throw new Error(
      `Invalid quote slug "${slug}": ${parsedSlug.error.issues[0]?.message ?? 'invalid format'}`
    );
  }
  const { data, content } = matter(rawMarkdown);
  const parsed = quoteFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid quote frontmatter in "${slug}":\n${details}`);
  }
  const frontmatter = parsed.data;
  return {
    slug: parsedSlug.data,
    href: `/quotes/${parsedSlug.data}`,
    prominence: frontmatter.prominence,
    text: frontmatter.quote,
    attribution: {
      author: frontmatter.author,
      work: frontmatter.work,
      ...(frontmatter.context !== undefined
        ? { context: frontmatter.context }
        : {}),
      ...(frontmatter.source !== undefined
        ? { source: frontmatter.source }
        : {}),
      year: frontmatter.year,
    },
    body: content.trim(),
    order: frontmatter.order,
    ...(frontmatter.updated !== undefined
      ? { updated: frontmatter.updated }
      : {}),
    draft: frontmatter.draft,
  };
}

export function formatAttribution(attribution: QuoteAttribution): string {
  const context =
    attribution.context !== undefined && attribution.context !== ''
      ? ` (${attribution.context})`
      : '';
  return `${attribution.author}, ${attribution.work}${context}, ${attribution.year}.`;
}
