'use client';

import { useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';
import Button from '@/components/site/Button';

import { useHydrated } from '@/lib/dom/hydrated';

interface CopyHexProps {
  name: string;
  value: string;
}

export default function CopyHex({ name, value }: CopyHexProps) {
  const hydrated = useHydrated();
  const [status, setStatus] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied');
      timer.current = setTimeout(() => setStatus(''), 2500);
    } catch {
      setStatus('Could not copy. Select the hex value and copy it manually.');
    }
  }

  return (
    <div className="brand-copy">
      <div>
        <code>{value}</code>
        <Button
          type="button"
          variant="quiet"
          iconOnly
          size="extra-small"
          disabled={!hydrated}
          aria-label={`Copy ${name} hex value`}
          onClick={copy}
        >
          <Icon name="copy" size={16} />
        </Button>
      </div>
      <span role="status">{status}</span>
    </div>
  );
}
