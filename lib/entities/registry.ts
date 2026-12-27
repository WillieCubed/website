import { hasImageDescription } from '@/lib/accessibility/alt-policy';
import { formatRange } from '@/lib/initiatives/dates';
import { type Initiative, getInitiatives } from '@/lib/initiatives/index';
import { type Project, getPublishedProjects } from '@/lib/projects';
import { type Quote, formatAttribution, getQuotes } from '@/lib/quotes';
import { formatDate } from '@/lib/site/dates';
import { isInternalHref } from '@/lib/site/urls';
import { type WritingData, getAllWritings } from '@/lib/writings/index';

import { entityKey } from './key';
import { STATIC_PAGES } from './pages';
import { projectCards } from './projects';
import { tagCards } from './tags';
import type { EntityCard } from './types';
import { VENTURE_CARDS } from './ventures';

export type { EntityCard };

function writingCover(writing: WritingData) {
  if (!writing.featuredImage) return undefined;
  if (!hasImageDescription(writing.featuredImageAlt)) {
    throw new Error(
      `Writing "${writing.slug}" has a featured image without alt text.`
    );
  }
  return { src: writing.featuredImage, alt: writing.featuredImageAlt.trim() };
}

/**
 * Every entity on the site, keyed by path, for hover cards and social
 * images. Cached for an hour like the loaders it reads from.
 */
export async function getEntityRegistry(): Promise<EntityCard[]> {
  const [writings, initiatives, projects] = await Promise.all([
    getAllWritings(false),
    getInitiatives(),
    getPublishedProjects(),
  ]);
  const quotes = getQuotes({ includeDrafts: false });
  return entityCards(writings, initiatives, projects, quotes);
}

/**
 * Drops in-site links whose destination is not published, such as a chip
 * pointing at a writing that is still a draft. The link comes back on its own
 * once the page ships, so content can name a page before it exists.
 */
export async function publishedLinks<T extends { href: string }>(
  links: T[]
): Promise<T[]> {
  if (!links.some((link) => isInternalHref(link.href))) return links;
  const known = new Set(
    (await getEntityRegistry()).map((card) => entityKey(card.href))
  );
  return links.filter(
    (link) => !isInternalHref(link.href) || known.has(entityKey(link.href))
  );
}

function initiativeCards(initiative: Initiative): EntityCard[] {
  const cards: EntityCard[] = [];
  const brand = initiative.brand?.startsWith('#')
    ? initiative.brand
    : undefined;
  cards.push({
    href: initiative.href,
    kind: 'initiative',
    title: initiative.title,
    description: initiative.tagline,
    cover: initiative.cover,
    brand,
    meta:
      initiative.starts && initiative.ends
        ? formatRange(initiative.starts, initiative.ends)
        : undefined,
  });
  for (const part of initiative.parts) {
    cards.push({
      href: `${initiative.href}/${part.slug}`,
      kind: 'part',
      title: part.title,
      description: part.tagline ?? part.description ?? initiative.tagline,
      cover: part.cover ?? initiative.cover,
      brand,
      meta: `${initiative.title} · ${initiative.partLabel} ${part.number} of ${initiative.parts.length} · ${formatRange(part.starts, part.ends)}`,
    });
  }
  return cards;
}

/**
 * The cards for the static pages and ventures plus the given writings, the
 * tags they carry, initiatives, and published projects. Kept apart from the
 * cached loader so it runs under plain Node.
 */
export function entityCards(
  writings: WritingData[],
  initiatives: Initiative[],
  projects: Project[] = [],
  quotes: Quote[] = []
): EntityCard[] {
  const cards: EntityCard[] = [
    ...STATIC_PAGES,
    ...VENTURE_CARDS,
    ...projectCards(projects),
  ];

  for (const quote of quotes) {
    cards.push({
      href: quote.href,
      kind: 'page',
      title: quote.attribution.author,
      description: quote.text,
      meta: formatAttribution(quote.attribution),
    });
  }

  for (const writing of writings) {
    cards.push({
      href: `/writings/${writing.slug}`,
      kind: 'writing',
      title: writing.title,
      description: writing.description,
      cover: writingCover(writing),
      meta: `${formatDate(new Date(writing.published))} · ${writing.readingTime} min read`,
    });
  }
  cards.push(...tagCards(writings));

  for (const initiative of initiatives) {
    cards.push(...initiativeCards(initiative));
  }

  return cards;
}

export { entityKey };
