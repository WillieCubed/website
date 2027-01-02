interface MediaRange {
  readonly type: string;
  readonly q: number;
}

function parseMediaRange(entry: string): MediaRange | null {
  const parts = entry.split(';').map((part) => part.trim());
  const type = parts[0]?.toLowerCase();
  if (!type) return null;

  let q = 1;
  for (const param of parts.slice(1)) {
    const [rawKey, rawValue] = param.split('=');
    if (rawKey?.trim().toLowerCase() !== 'q') continue;
    const parsed = Number(rawValue?.trim());
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1) return null;
    q = parsed;
    break;
  }

  return { type, q };
}

/**
 * Returns true only when the client explicitly asks for `text/markdown` with a
 * positive quality weight at least as high as `text/html`. Wildcard media
 * ranges and default browser Accept headers never match.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;

  let markdownQ = -1;
  let htmlQ = -1;

  for (const rawEntry of acceptHeader.split(',')) {
    const parsed = parseMediaRange(rawEntry);
    if (!parsed) continue;
    if (parsed.type === 'text/markdown') {
      markdownQ = Math.max(markdownQ, parsed.q);
    } else if (parsed.type === 'text/html') {
      htmlQ = Math.max(htmlQ, parsed.q);
    }
  }

  return markdownQ > 0 && (htmlQ <= 0 || markdownQ >= htmlQ);
}
