import Script from 'next/script';
import type { Metadata, Viewport } from 'next/types';
import React from 'react';

import PaletteProvider from '@/components/search/palette/PaletteProvider';
import Fragmention from '@/components/site/Fragmention';
import SiteFooter from '@/components/site/SiteFooter';
import SkipLink from '@/components/site/SkipLink';
import SmoothAnchors from '@/components/site/SmoothAnchors';
import TraverseTransition from '@/components/site/TraverseTransition';

import { PUBLICATION_URI } from '@/lib/atproto/config';
import { ENDPOINT_DISCOVERY_LINKS } from '@/lib/indieweb/discovery-links';
import { cubeEntranceScript } from '@/lib/site/cube-entrance';
import { site } from '@/lib/site/identity';
import { SPECULATION_RULES } from '@/lib/site/speculation-rules';
import { isPrivatePreview } from '@/lib/studio/config';
import { themeTransitionScript } from '@/lib/theme/transition';

import { monoFont, sansFont } from '../components/site/fonts';
import '../components/site/glass.css';
import '../components/site/styles/frames.css';
import './globals.css';

/** Google shows the favicon in results only when it is a multiple of 48px. */
const SITE_ICONS: Metadata['icons'] = {
  icon: [
    { url: '/brand/web/icon-48.png', sizes: '48x48', type: 'image/png' },
    { url: '/icon.svg', type: 'image/svg+xml' },
  ],
  apple: '/apple-touch-icon.png',
};
const SITE_MANIFEST = '/manifest.webmanifest';

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: 'website',
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: site.shortDescription,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: SITE_ICONS,
  manifest: SITE_MANIFEST,
  robots: {
    index: !isPrivatePreview(),
    follow: !isPrivatePreview(),
    googleBot: {
      index: !isPrivatePreview(),
      follow: !isPrivatePreview(),
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: site.themeColors.light,
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: site.themeColors.dark,
    },
  ],
};

export default async function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    // The font variables live on <html>: the theme's --font-sans reads
    // --font-atkinson at :root, and a custom property that references an
    // undefined variable there computes to nothing.
    // The head script may set data-theme before React hydrates, from a
    // scheme the visitor picked in the command palette.
    <html
      lang={site.language}
      className={`${sansFont.variable} ${monoFont.variable}`}
      data-site-mode={isPrivatePreview() ? 'preview' : 'public'}
      suppressHydrationWarning
    >
      <head>
        {/* Keep CSS Highlight API rules out of Turbopack's unsupported selector transform. */}
        {/* eslint-disable-next-line @next/next/no-css-tags -- The valid ::highlight() selectors must be served unchanged. */}
        <link rel="stylesheet" href="/highlights.css" />
        <script
          id="theme-transition"
          dangerouslySetInnerHTML={{ __html: themeTransitionScript }}
        />
        <script
          id="cube-entrance"
          dangerouslySetInnerHTML={{ __html: cubeEntranceScript }}
        />
        {/* IndieWeb discovery: where to send mentions and posts, who vouches
            for this site, and where the feeds live. */}
        <link rel="author" href={`${site.origin}/`} />
        {/* After the homepage: the IndieWeb authorship algorithm follows
            the first rel="author" link to find the author's h-card. */}
        <link rel="author" type="text/plain" href="/humans.txt" />
        {!isPrivatePreview() &&
          ENDPOINT_DISCOVERY_LINKS.map(({ rel, href }) => (
            <link key={rel} rel={rel} href={href} />
          ))}
        {!isPrivatePreview() && (
          <>
            <link
              rel="alternate"
              type="application/rss+xml"
              title={`${site.name} (RSS)`}
              href="/feed.xml"
            />
            <link
              rel="alternate"
              type="application/atom+xml"
              title={`${site.name} (Atom)`}
              href="/feed/atom"
            />
            <link
              rel="alternate"
              type="application/feed+json"
              title={`${site.name} (JSON Feed)`}
              href="/feed/json"
            />
            {/* standard.site: the AT Protocol publication this site is.
                /.well-known/site.standard.publication confirms it. */}
            {PUBLICATION_URI && (
              <link rel="site.standard.publication" href={PUBLICATION_URI} />
            )}
          </>
        )}
        {/* Prefetches document navigations without running unused prerendered pages. */}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SPECULATION_RULES),
          }}
        />
        {/* Lets a browser offer this site as a search engine in its address bar. */}
        {!isPrivatePreview() && (
          <link
            rel="search"
            type="application/opensearchdescription+xml"
            title={site.shortName}
            href="/opensearch.xml"
          />
        )}
      </head>
      <body className="flex min-h-dvh flex-col bg-ground text-ink font-sans antialiased">
        <PaletteProvider>
          <SkipLink />
          {process.env.NODE_ENV === 'production' &&
            !isPrivatePreview() &&
            process.env.NEXT_PUBLIC_GTAG_ID && (
              <>
                <Script
                  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GTAG_ID}`}
                  strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                  {`
                window.dataLayer = window.dataLayer || [];
                function gtag() { dataLayer.push(arguments); }
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GTAG_ID}');
              `}
                </Script>
              </>
            )}
          {/* Grows to fill a short page so the footer rests on the bottom of
            the window instead of riding up under the content. */}
          <div className="grow">{children}</div>
          <SiteFooter />
        </PaletteProvider>
        <Fragmention />
        <SmoothAnchors />
        <TraverseTransition />
      </body>
    </html>
  );
}
