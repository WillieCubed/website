// Keep imports relative: the framework's configuration loader resolves
// application aliases against a different root.
import {
  INDIEAUTH_AUTHORIZATION_ENDPOINT,
  INDIEAUTH_METADATA_ENDPOINT,
  INDIEAUTH_TOKEN_ENDPOINT,
  MICROPUB_ENDPOINT,
  WEBMENTION_ENDPOINT,
  WEBSUB_HUB,
} from './constants';

/**
 * How a client finds the IndieAuth server. `indieauth-metadata` is the
 * current mechanism; the two endpoint links serve clients written before it.
 * The document head and the WebFinger response both render this
 * list, so they cannot drift apart.
 */
export const INDIEAUTH_DISCOVERY_LINKS = [
  { rel: 'indieauth-metadata', href: INDIEAUTH_METADATA_ENDPOINT },
  { rel: 'authorization_endpoint', href: INDIEAUTH_AUTHORIZATION_ENDPOINT },
  { rel: 'token_endpoint', href: INDIEAUTH_TOKEN_ENDPOINT },
] as const;

/**
 * Every endpoint a client discovers from a page: where to send mentions
 * and posts, how to sign in as this site, and the WebSub hub. The document head renders them as `<link>` elements, and every page
 * response repeats them in an HTTP `Link` header
 * for clients that read headers without parsing HTML. Both render this
 * list, so they cannot drift apart. The paths stay relative, as they are in
 * the head, so a preview deployment advertises its own endpoints.
 */
export const ENDPOINT_DISCOVERY_LINKS = [
  { rel: 'webmention', href: WEBMENTION_ENDPOINT },
  { rel: 'micropub', href: MICROPUB_ENDPOINT },
  ...INDIEAUTH_DISCOVERY_LINKS,
  { rel: 'hub', href: WEBSUB_HUB },
] as const;

export interface LinkHeaderEntry {
  rel: string;
  href: string;
  type?: string;
}

/** Links as one RFC 8288 `Link` header value. */
export function linkHeader(links: ReadonlyArray<LinkHeaderEntry>): string {
  return links
    .map(({ rel, href, type }) =>
      type
        ? `<${href}>; rel="${rel}"; type="${type}"`
        : `<${href}>; rel="${rel}"`
    )
    .join(', ');
}
