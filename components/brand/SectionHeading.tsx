'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';

interface SectionHeadingProps {
  /** The section's id, which is also the address the heading copies. */
  id: string;
  /**
   * A page-level heading is set larger than a chapter's section heading,
   * and a sub heading is an h3 inside a section.
   */
  level?: 'section' | 'page' | 'sub';
  children: ReactNode;
}

/**
 * A section heading that links to itself. Pressing it moves the address to
 * the section and copies that address; the # mark turns into a check.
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

  const Tag = level === 'sub' ? 'h3' : 'h2';
  return (
    <Tag
      id={id}
      tabIndex={-1}
      className={
        level === 'page' ? 'brand-heading' : 'brand-subheading brand-heading'
      }
      data-level={level}
    >
      <a href={`#${id}`} onClick={copy} title="Copy link to this section">
        {children}
        <span className="brand-heading-mark" aria-hidden="true">
          {copied ? <Icon name="check" size={16} /> : '#'}
        </span>
      </a>
      <span role="status" className="sr-only">
        {copied ? 'Link copied' : ''}
      </span>
    </Tag>
  );
}
