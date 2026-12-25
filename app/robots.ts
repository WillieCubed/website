import type { MetadataRoute } from 'next';

import { MCP_ENDPOINT } from '@/lib/mcp/constants';
import { absoluteUrl } from '@/lib/site/urls';
import { isPrivatePreview } from '@/lib/studio/config';

/** The design system: the brand page, its files, and the one-page brief. */
const BRAND_PATHS = ['/brand$', '/brand?', '/brand.md', '/brand/'];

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
      // still indexes the site. Google-Extended has its own group below.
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
      // Gemini honors Google-Extended even for a URL a person pastes into a
      // chat, so the brand pages that exist to be reused are open to it.
      // Everything else, including the writings and the summary that lists
      // them, stays out of training.
      {
        userAgent: ['Google-Extended'],
        allow: BRAND_PATHS,
        disallow: ['/'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
