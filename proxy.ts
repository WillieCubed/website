import { NextRequest, NextResponse } from 'next/server';

import { prefersMarkdown } from '@/lib/http/accept-markdown';
import { authorizeStudio } from '@/lib/studio/auth';
import { isPrivatePreview, privateHeaders } from '@/lib/studio/config';
import { StudioError } from '@/lib/studio/errors';
import { tagPath } from '@/lib/writings/tags';

const BRAND_MARKDOWN_PATH =
  /^\/brand(?:\/(?:mark|colors|typography|spacing|layout|shape|motion|platforms))?$/;

function withVaryAccept(response: NextResponse): NextResponse {
  const existing = response.headers.get('Vary');
  if (!existing) {
    response.headers.set('Vary', 'Accept');
  } else if (
    !existing
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .includes('accept')
  ) {
    response.headers.set('Vary', `${existing}, Accept`);
  }
  return response;
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (!isPrivatePreview()) {
    if (/^\/(?:studio|api\/studio)(?:\/|$)/.test(path))
      return new NextResponse('Not found', { status: 404 });
    const tag =
      path === '/writings' ? request.nextUrl.searchParams.get('tag') : null;
    if (tag) {
      const target = request.nextUrl.clone();
      target.searchParams.delete('tag');
      target.pathname = tagPath(tag);
      return NextResponse.redirect(target, 308);
    }
    if (
      BRAND_MARKDOWN_PATH.test(path) &&
      prefersMarkdown(request.headers.get('accept'))
    ) {
      const target = request.nextUrl.clone();
      target.pathname = '/brand.md';
      // Redirect instead of rewriting: Cloudflare serves the static Markdown asset
      // before Next.js runs, so an internal rewrite misses it and returns 404.
      return withVaryAccept(NextResponse.redirect(target, 302));
    }
    return NextResponse.next();
  }
  return privateProxy(request);
}

async function privateProxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  try {
    await authorizeStudio(request);
  } catch (error) {
    return new NextResponse(
      error instanceof StudioError ? error.message : 'Preview access denied',
      {
        status: error instanceof StudioError ? error.status : 403,
        headers: privateHeaders,
      }
    );
  }
  // A private preview never syndicates or advertises protocol endpoints.
  if (
    /\/feed(?:\.|\/|$)|\/activity\/|^\/(?:sitemap\.xml|llms\.txt|oembed|mcp|micropub|webmentions?|indieauth|\.well-known|opensearch\.xml)(?:\/|$)|^\/api\/(?:indieweb|webmention|atproto|mcp|search\/reindex)/.test(
      path
    )
  )
    return new NextResponse('Not found', {
      status: 404,
      headers: privateHeaders,
    });
  const target = request.nextUrl.clone();
  let response: NextResponse;
  if (/^\/writings(?:\/|$)/.test(path) && !/opengraph-image/.test(path)) {
    target.pathname = '/studio/read' + path.slice('/writings'.length);
    response = NextResponse.rewrite(target);
  } else response = NextResponse.next();
  for (const [key, value] of Object.entries(privateHeaders))
    response.headers.set(key, value);
  return response;
}

// Every preview path, including static assets and direct-origin URLs, is authenticated.
export const config = { matcher: ['/:path*'] };
