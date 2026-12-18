'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';

interface SectionHeadingProps {
  /** The section's id, which is also the address the heading copies. */
  id: string;
  /** A page-level heading is set larger than a chapter's section heading. */
  level?: 'section' | 'page';
  children: ReactNode;
}

/**
 * A section heading that links to itself. Pressing it moves the address to
 * the section and copies that address; the link icon turns into a check.
 */
export default function SectionHeading({
  id,
  level = 'section',
  children,
}: SectionHeadingProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    const address = new URL(`#${id}`, window.location.href).href;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <h2
      id={id}
      tabIndex={-1}
      className={
        level === 'section' ? 'brand-subheading brand-heading' : 'brand-heading'
      }
    >
      <a href={`#${id}`} onClick={copy} title="Copy link to this section">
        {children}
        <Icon name={copied ? 'check' : 'link'} size={16} />
      </a>
      <span role="status" className="sr-only">
        {copied ? 'Link copied' : ''}
      </span>
    </h2>
  );
}
