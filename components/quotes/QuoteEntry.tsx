import SiteLink from '@/components/link/SiteLink';

import type { Quote } from '@/lib/quotes';

import QuoteCopyButton from './QuoteCopyButton';

interface QuoteEntryProps {
  quote: Quote;
}

export default function QuoteEntry({ quote }: QuoteEntryProps) {
  const { slug, prominence, text, attribution, note } = quote;
  const hasContext =
    attribution.context !== undefined && attribution.context !== '';

  return (
    <article
      id={slug}
      className={`quote-entry quote-entry--${prominence}`}
      aria-labelledby={`${slug}-author`}
    >
      <figure className="quote-figure">
        {prominence === 'anchor' && (
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
        )}
        <blockquote className="quote-text">
          <p>{text}</p>
        </blockquote>
        <figcaption className="quote-meta">
          <div className="quote-attribution">
            <span id={`${slug}-author`} className="quote-author">
              {attribution.author}
            </span>
            <span className="quote-source">
              <cite className="quote-work">{attribution.work}</cite>
              {hasContext ? ` (${attribution.context})` : ''},{' '}
              {attribution.year}.
            </span>
            {note !== undefined && note !== '' && (
              <p className="quote-note">{note}</p>
            )}
          </div>
          <div className="quote-actions">
            <SiteLink
              href={`#${slug}`}
              preview={false}
              className="quote-anchor"
              aria-label={`Direct link to quote by ${attribution.author}`}
            >
              #
            </SiteLink>
            <QuoteCopyButton slug={slug} author={attribution.author} />
          </div>
        </figcaption>
      </figure>
    </article>
  );
}
