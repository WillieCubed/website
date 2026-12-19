'use client';

import { useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';

interface CopyValueProps {
  value: string;
}

/**
 * A value that copies itself when pressed. The copy icon is always shown so
 * the value reads as a control, and it turns into a check once copied.
 */
export default function CopyValue({ value }: CopyValueProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    timer.current = setTimeout(() => setStatus('idle'), 2500);
  }

  return (
    <button
      type="button"
      className="brand-copy-value"
      aria-label={`Copy ${value}`}
      data-status={status}
      onClick={copy}
    >
      <code>{value}</code>
      <Icon name={status === 'copied' ? 'check' : 'copy'} size={14} />
      <span role="status" className="sr-only">
        {status === 'copied'
          ? 'Copied'
          : status === 'failed'
            ? 'Could not copy'
            : ''}
      </span>
    </button>
  );
}
