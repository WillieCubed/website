'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

interface QuoteCopyButtonProps {
  slug: string;
  author: string;
}

const subscribe = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

/**
 * Progressive clipboard control rendered only after hydration so visitors
 * without JavaScript keep only the native fragment anchor link.
 */
export default function QuoteCopyButton({
  slug,
  author,
}: QuoteCopyButtonProps) {
  const hydrated = useHydrated();
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!hydrated) return null;

  async function handleCopy() {
    const url = `${window.location.origin}/quotes#${slug}`;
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
      <button
        type="button"
        className="quote-copy-button"
        data-copied={status === 'copied' ? 'true' : undefined}
        onClick={() => void handleCopy()}
        aria-label={`Copy link to quote by ${author}`}
      >
        {label}
      </button>
      <span className="quotes-sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
