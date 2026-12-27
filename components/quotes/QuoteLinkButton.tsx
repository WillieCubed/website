'use client';

import { useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';
import SiteLink from '@/components/link/SiteLink';
import { buttonClass } from '@/components/site/button-class';

interface QuoteLinkButtonProps {
  slug: string;
  author: string;
  href?: string;
}

/**
 * Shared site button rendered as a link so it navigates without JavaScript
 * and copies the full permalink once hydrated.
 */
export default function QuoteLinkButton({
  slug,
  author,
  href,
}: QuoteLinkButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<number | null>(null);
  const targetHref = href ?? `#${slug}`;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const url = targetHref.startsWith('#')
      ? `${window.location.origin}/quotes${targetHref}`
      : `${window.location.origin}${targetHref}`;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    timerRef.current = window.setTimeout(() => setStatus('idle'), 2000);
  }

  const label =
    status === 'copied'
      ? 'Copied'
      : status === 'failed'
        ? 'Copy failed'
        : 'Copy link';
  const announcement =
    status === 'copied'
      ? `Copied link to quote by ${author}.`
      : status === 'failed'
        ? `Could not copy link to quote by ${author}.`
        : '';

  return (
    <>
      <SiteLink
        href={targetHref}
        preview={false}
        data-control-size="small"
        data-icon="start"
        className={buttonClass(
          { variant: 'surface', size: 'small' },
          'quote-link-button no-underline'
        )}
        onClick={() => void handleCopy()}
        aria-label={`Copy link to quote by ${author}`}
      >
        <span className="site-control__surface">
          <Icon name={status === 'copied' ? 'check' : 'copy'} size={16} />
          <span>{label}</span>
        </span>
      </SiteLink>
      <span className="quotes-sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
