import { z } from 'zod';

export const QUOTE_PROMINENCES = ['anchor', 'feature', 'aside'] as const;

export type QuoteProminence = (typeof QUOTE_PROMINENCES)[number];

const nonEmptyText = z.string().trim().min(1);

export const quoteAttributionSchema = z.strictObject({
  author: nonEmptyText,
  work: nonEmptyText,
  context: nonEmptyText.optional(),
  year: z.union([z.number().int().min(-3000).max(2100), nonEmptyText]),
});

export type QuoteAttribution = z.infer<typeof quoteAttributionSchema>;

export const quoteSchema = z.strictObject({
  slug: z
    .string()
    .trim()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Slug must use lowercase letters, digits, and single hyphens.'
    ),
  prominence: z.enum(QUOTE_PROMINENCES),
  text: nonEmptyText,
  attribution: quoteAttributionSchema,
  note: nonEmptyText.optional(),
});

export type Quote = z.infer<typeof quoteSchema>;

export const quotesFileSchema = z
  .strictObject({
    quotes: z.array(quoteSchema).min(1, 'At least one quote is required.'),
  })
  .superRefine((value, ctx) => {
    const seen = new Set<string>();
    value.quotes.forEach((quote, index) => {
      if (seen.has(quote.slug)) {
        ctx.addIssue({
          code: 'custom',
          path: ['quotes', index, 'slug'],
          message: `Duplicate quote slug "${quote.slug}".`,
        });
      }
      seen.add(quote.slug);
    });
  });

export function parseQuotesFile(raw: unknown): Quote[] {
  const parsed = quotesFileSchema.safeParse(raw);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid quotes data:\n${details}`);
  }
  return parsed.data.quotes;
}

export function formatAttribution(attribution: QuoteAttribution): string {
  const context =
    attribution.context !== undefined && attribution.context !== ''
      ? ` (${attribution.context})`
      : '';
  return `${attribution.author}, ${attribution.work}${context}, ${attribution.year}.`;
}
