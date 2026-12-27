import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import InitiativeBody from '@/components/initiatives/InitiativeBody';
import SiteLink from '@/components/link/SiteLink';
import QuoteAttributionLine from '@/components/quotes/QuoteAttributionLine';
import QuoteLinkButton from '@/components/quotes/QuoteLinkButton';
import { dmSansFont, spaceGroteskFont } from '@/components/quotes/fonts';
import '@/components/quotes/quotes.css';
import SharedTitle from '@/components/site/SharedTitle';
import TopBar, { COLUMN } from '@/components/site/TopBar';
import { buttonClass } from '@/components/site/button-class';

import { getQuoteBySlug, getQuotes } from '@/lib/quotes';
import { pageMetadata } from '@/lib/seo/metadata';

export async function generateStaticParams() {
  const quotes = getQuotes();
  return quotes.length > 0
    ? quotes.map((quote) => ({ slug: quote.slug }))
    : [{ slug: '_' }];
}

export async function generateMetadata(
  props: PageProps<'/quotes/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params;
  const quote = getQuoteBySlug(slug);
  if (!quote) notFound();
  return pageMetadata({
    title: `${quote.attribution.author} — ${quote.attribution.work}`,
    description: quote.text.slice(0, 160),
    path: quote.href,
    image: `/quotes/og/${quote.slug}`,
    imageAlt: `${quote.attribution.author}, ${quote.attribution.work}`,
  });
}

export default async function QuoteDetailPage(
  props: PageProps<'/quotes/[slug]'>
) {
  const { slug } = await props.params;
  const quote = getQuoteBySlug(slug);
  if (!quote) notFound();

  const { attribution, body, text, href } = quote;
  const hasNote = body.length > 0;
  const quoteMark = (
    <span className="quote-mark" aria-hidden="true">
      “
    </span>
  );
  const quoteText = <p>{text}</p>;

  return (
    <>
      <TopBar
        column="wide"
        crumbs={[
          { label: 'Quotes', href: '/quotes' },
          { label: attribution.author, href },
        ]}
      />
      <main
        id="main"
        className={`quotes-board quotes-detail ${COLUMN.wide} ${spaceGroteskFont.variable} ${dmSansFont.variable}`}
      >
        <article
          id={quote.slug}
          className="quote-entry quote-entry--anchor"
          aria-labelledby={`${quote.slug}-author`}
        >
          <figure className="quote-figure">
            {hasNote && quote.prominence === 'anchor' ? (
              <SharedTitle id={`quote-mark-${quote.slug}`} size="large">
                {quoteMark}
              </SharedTitle>
            ) : (
              quoteMark
            )}
            <blockquote className="quote-text" cite={attribution.source}>
              {hasNote ? (
                <SharedTitle id={`quote-${quote.slug}`} size="large">
                  {quoteText}
                </SharedTitle>
              ) : (
                quoteText
              )}
            </blockquote>
            <figcaption className="quote-meta">
              <div className="quote-attribution">
                <h1 id={`${quote.slug}-author`} className="quote-author">
                  {attribution.author}
                </h1>
                <QuoteAttributionLine attribution={attribution} />
              </div>
              <QuoteLinkButton
                slug={quote.slug}
                href={href}
                author={attribution.author}
              />
            </figcaption>
          </figure>
        </article>
        {hasNote && (
          <section className="quote-reflection" aria-label="Note">
            <InitiativeBody source={body} />
          </section>
        )}
        <nav className="quote-back-nav" aria-label="Quotes navigation">
          <SiteLink
            href="/quotes"
            preview={false}
            data-control-size="small"
            className={buttonClass(
              { variant: 'quiet', size: 'small' },
              'quote-note-link no-underline'
            )}
          >
            <span className="site-control__surface">
              <span>All quotes</span>
            </span>
          </SiteLink>
        </nav>
      </main>
    </>
  );
}
