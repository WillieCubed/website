import QuoteEntry from '@/components/quotes/QuoteEntry';
import { dmSansFont, spaceGroteskFont } from '@/components/quotes/fonts';
import '@/components/quotes/quotes.css';
import TopBar, { COLUMN } from '@/components/site/TopBar';

import { getQuotes } from '@/lib/quotes';
import { pageMetadata } from '@/lib/seo/metadata';
import { sitePage } from '@/lib/site/navigation';

const quotesPage = sitePage('/quotes');

export const metadata = pageMetadata({
  title: quotesPage.label,
  description: quotesPage.description,
  path: quotesPage.path,
  image: '/quotes/opengraph-image',
  imageAlt: 'Willie Quotes Board — lines and passages Willie keeps close.',
});

export default function QuotesPage() {
  const quotes = getQuotes();
  const isSingle = quotes.length === 1;

  return (
    <>
      <TopBar
        column="wide"
        crumbs={[{ label: quotesPage.label, href: quotesPage.path }]}
      />
      <main
        id="main"
        className={`quotes-board ${COLUMN.wide} ${spaceGroteskFont.variable} ${dmSansFont.variable}`}
      >
        <header className="quotes-header">
          <h1 className="quotes-title">{quotesPage.label}</h1>
          <p className="quotes-lead">Lines and passages I keep close.</p>
        </header>
        <section
          aria-label="Collected quotes"
          className={`quotes-stream${isSingle ? ' quotes-stream--single' : ''}`}
        >
          {quotes.map((quote) => (
            <QuoteEntry key={quote.slug} quote={quote} />
          ))}
        </section>
      </main>
    </>
  );
}
