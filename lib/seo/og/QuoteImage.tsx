import type { Quote } from '@/lib/quotes';
import { site } from '@/lib/site/identity';
import { themeSchemes } from '@/lib/theme/tokens';

export interface QuoteImageProps {
  quote: Quote;
  /** Optional inlined data URI for the small brand mark. */
  mark?: string;
}

const PALETTE = {
  surface: themeSchemes.light.surface,
  card: themeSchemes.light.surfaceContainerLowest,
  ink: themeSchemes.light.onSurface,
  muted: themeSchemes.light.onSurfaceVariant,
  accent: themeSchemes.light.primary,
  line: themeSchemes.light.outlineVariant,
};

function excerptText(text: string, maxLength = 300): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 1);
  const boundary = sliced.lastIndexOf(' ');
  const trimmed =
    boundary > maxLength * 0.6 ? sliced.slice(0, boundary) : sliced;
  return `${trimmed.trimEnd()}…`;
}

function quoteFontSize(length: number): number {
  if (length <= 110) return 44;
  if (length <= 220) return 40;
  return 30;
}

/**
 * The 1200×630 social card for the Quotes Board and individual anchored quotes.
 * Uses Space Grotesk for display quotes and DM Sans for attribution and footer.
 */
export default function QuoteImage({ quote, mark }: QuoteImageProps) {
  const displayQuote = excerptText(quote.text);
  const fontSize = quoteFontSize(displayQuote.length);
  const { author, work, context, year } = quote.attribution;
  const sourceLine = `${work}${context !== undefined && context !== '' ? ` (${context})` : ''}, ${year}.`;

  return (
    <div
      style={{
        width: 1200,
        height: 630,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: PALETTE.surface,
        color: PALETTE.ink,
        fontFamily: 'DM Sans',
        padding: 56,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Space Grotesk',
            fontWeight: 700,
            fontSize: 72,
            lineHeight: 0.6,
            color: PALETTE.accent,
            marginBottom: 8,
          }}
        >
          “
        </div>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Space Grotesk',
            fontWeight: 500,
            fontSize,
            lineHeight: 1.22,
            letterSpacing: '-0.025em',
            color: PALETTE.ink,
            maxWidth: 1080,
          }}
        >
          {displayQuote}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          paddingTop: 28,
          borderTop: `1px solid ${PALETTE.line}`,
          gap: 32,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            maxWidth: 700,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontFamily: 'DM Sans',
              fontWeight: 500,
              fontSize: 24,
              lineHeight: 1.3,
              color: PALETTE.ink,
            }}
          >
            {author}
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'DM Sans',
              fontWeight: 400,
              fontSize: 20,
              lineHeight: 1.35,
              color: PALETTE.muted,
            }}
          >
            {sourceLine}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          {mark && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mark}
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              style={{
                width: 32,
                height: 32,
              }}
            />
          )}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                fontFamily: 'DM Sans',
                fontWeight: 500,
                fontSize: 18,
                color: PALETTE.ink,
              }}
            >
              Quotes Board
            </div>
            <div
              style={{
                display: 'flex',
                fontFamily: 'DM Sans',
                fontWeight: 400,
                fontSize: 16,
                color: PALETTE.muted,
              }}
            >
              {new URL(site.origin).host}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
