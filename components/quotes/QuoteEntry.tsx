import SiteLink from '@/components/link/SiteLink';
import SharedTitle from '@/components/site/SharedTitle';
import { buttonClass } from '@/components/site/button-class';

import type { Quote } from '@/lib/quotes';

import QuoteAttributionLine from './QuoteAttributionLine';
import QuoteLinkButton from './QuoteLinkButton';

interface QuoteEntryProps {
  quote: Quote;
}

export default function QuoteEntry({ quote }: QuoteEntryProps) {
  const { slug, href, prominence, text, attribution, body } = quote;
  const hasNote = body.length > 0;
  const quoteMark = (
    <span className="quote-mark" aria-hidden="true">
      “
    </span>
  );
  const quoteText = <p>{text}</p>;

  return (
    <article
      id={slug}
      className={`quote-entry quote-entry--${prominence}`}
      aria-labelledby={`${slug}-author`}
    >
      <figure className="quote-figure">
        {prominence === 'anchor' &&
          (hasNote ? (
            <SharedTitle id={`quote-mark-${slug}`} size="small">
              {quoteMark}
            </SharedTitle>
          ) : (
            quoteMark
          ))}
        <blockquote className="quote-text" cite={attribution.source}>
          {hasNote ? (
            <SharedTitle id={`quote-${slug}`} size="small">
              {quoteText}
            </SharedTitle>
          ) : (
            quoteText
          )}
        </blockquote>
        <figcaption className="quote-meta">
          <div className="quote-attribution">
            <span id={`${slug}-author`} className="quote-author">
              {attribution.author}
            </span>
            <QuoteAttributionLine attribution={attribution} />
          </div>
          <div className="quote-meta-actions">
            {hasNote && (
              <SiteLink
                href={href}
                preview={false}
                data-control-size="small"
                className={buttonClass(
                  { variant: 'outlined', size: 'small' },
                  'quote-note-link no-underline'
                )}
              >
                <span className="site-control__surface">
                  <span>Read note</span>
                </span>
              </SiteLink>
            )}
            <QuoteLinkButton slug={slug} author={attribution.author} />
          </div>
        </figcaption>
      </figure>
    </article>
  );
}
