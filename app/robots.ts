import type { MetadataRoute } from 'next';

import { MCP_ENDPOINT } from '@/lib/mcp/constants';
import { absoluteUrl } from '@/lib/site/urls';
import { isPrivatePreview } from '@/lib/studio/config';

/**
 * Paths kept out of Google-Extended (Gemini training and grounding) so the
 * site root and brand system stay open without a site-wide Disallow: /.
 */
const GOOGLE_EXTENDED_DISALLOW = [
  '/writings',
  '/initiatives',
  '/llms.txt',
  '/search',
  '/pagefind/',
  '/feed.xml',
  '/feed/',
  '/activity/',
  '/entities.json',
  '/webmentions',
  '/media/',
  '/api/',
  '/studio',
  '/admin',
];

/**
 * Return crawler rules that allow public indexing and MCP access while
 * blocking other API paths and AI training crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  if (isPrivatePreview()) return { rules: { userAgent: '*', disallow: '/' } };

  return {
    rules: [
      // Everyone not named below, including agents reading the site summary:
      // assistants fetching a page for a reader (ChatGPT-User, Claude-User,
      // Perplexity-User) and AI search (OAI-SearchBot, Claude-SearchBot,
      // PerplexityBot) are deliberately left out of the training group.
      {
        userAgent: ['*'],
        // The site summary advertises the MCP server, which lives under /api/. The
        // longer Allow wins over the Disallow (RFC 9309).
        allow: ['/', MCP_ENDPOINT],
        disallow: ['/api/', '/studio'],
      },
      // AI training crawlers stay off the whole site, which covers the
      // writings and the search artifacts that carry their full text. Search
      // crawlers and link-preview bots (Slackbot, LinkedInBot,
      // facebookexternalhit, Twitterbot) are not listed, so results and
      // unfurls work. Applebot-Extended opts out of training only; Applebot
      // still indexes the site. Google-Extended has its own blocklist below.
      {
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'anthropic-ai',
          'Applebot-Extended',
          'meta-externalagent',
          'FacebookBot',
          'CCBot',
          'Bytespider',
          'cohere-training-data-crawler',
          'AI2Bot',
          'Omgilibot',
        ],
        disallow: ['/'],
      },
      // Gemini honors Google-Extended even when a person pastes a link into a
      // chat, and a site-wide Disallow: / blocks URL fetches on the origin.
      // Use a path-level blocklist instead so writings, initiatives, feeds,
      // search artifacts, and private routes stay out of training while the
      // root and brand pages stay open.
      {
        userAgent: ['Google-Extended'],
        allow: ['/'],
        disallow: GOOGLE_EXTENDED_DISALLOW,
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
