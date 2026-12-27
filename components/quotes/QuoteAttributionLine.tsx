import SiteLink from '@/components/link/SiteLink';

import type { QuoteAttribution } from '@/lib/quotes';

interface QuoteAttributionLineProps {
  attribution: QuoteAttribution;
}

export default function QuoteAttributionLine({
  attribution,
}: QuoteAttributionLineProps) {
  const { work, context, source, year } = attribution;
  const hasContext = context !== undefined && context !== '';
  const hasSource = source !== undefined && source !== '';

  if (hasSource && hasContext) {
    return (
      <span className="quote-source">
        <cite className="quote-work">{work}</cite> (
        <SiteLink
          href={source}
          className="quote-source-link link-animated"
          target="_blank"
          rel="noopener noreferrer"
        >
          {context}
        </SiteLink>
        ), {year}.
      </span>
    );
  }

  if (hasSource) {
    return (
      <span className="quote-source">
        <SiteLink
          href={source}
          className="quote-source-link link-animated"
          target="_blank"
          rel="noopener noreferrer"
        >
          <cite className="quote-work">{work}</cite>
        </SiteLink>
        , {year}.
      </span>
    );
  }

  return (
    <span className="quote-source">
      <cite className="quote-work">{work}</cite>
      {hasContext ? ` (${context})` : ''}, {year}.
    </span>
  );
}
