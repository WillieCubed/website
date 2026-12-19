'use client';

import { useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';
import SiteLink from '@/components/link/SiteLink';

import { isPlainClick } from '@/lib/dom/click';
import type { BrandKey } from '@/lib/home/ventures';

import {
  brandStyle,
  prefersReducedMotion,
  useHome,
  usePreviewHandlers,
} from './HomeContext';

interface TileProps {
  id: string;
  name: string;
  /** The label in the tile's top corner. */
  head: string;
  hint: string;
  brand: BrandKey;
  size: string;
  /** Custom properties for the tile's own scene, laid over its brand's. */
  palette?: Record<string, string>;
  children: React.ReactNode;
}

/**
 * One grid tile. It previews its entry on hover and focus, drifts its media
 * toward a mouse pointer, and opens its detail view when clicked.
 */
export function Tile({
  id,
  name,
  head,
  hint,
  brand,
  size,
  palette,
  children,
}: TileProps) {
  const { matches, openDetail, brands } = useHome();
  const handlers = usePreviewHandlers({ id });
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);
  const brandVars = brandStyle(brands, brand);
  const style = palette
    ? ({ ...brandVars, ...palette } as React.CSSProperties)
    : brandVars;

  const className = [
    'tile',
    size,
    hover ? 'hover' : '',
    matches(id) ? 'hit' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      ref={ref}
      className={className}
      data-brand={brand}
      data-branded={brandVars ? '' : undefined}
      id={id}
      data-id={id}
      style={style}
      onPointerEnter={() => {
        handlers.onPointerEnter();
        setHover(true);
      }}
      onPointerLeave={() => {
        handlers.onPointerLeave();
        setHover(false);
        ref.current?.style.removeProperty('--px');
        ref.current?.style.removeProperty('--py');
      }}
      onFocus={() => {
        handlers.onFocus();
        setHover(true);
      }}
      onBlur={() => {
        handlers.onBlur();
        setHover(false);
      }}
      // Media drifts a few pixels toward a mouse pointer so the tile feels
      // physical; touch input and reduced motion skip it.
      onPointerMove={(event) => {
        const el = ref.current;
        if (!el || event.pointerType !== 'mouse' || prefersReducedMotion())
          return;
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          '--px',
          (((event.clientX - r.left) / r.width) * 2 - 1).toFixed(3)
        );
        el.style.setProperty(
          '--py',
          (((event.clientY - r.top) / r.height) * 2 - 1).toFixed(3)
        );
      }}
    >
      <SiteLink
        className="cover"
        href={`/?detail=${id}`}
        aria-label={name}
        preview={false}
        // The click never navigates, so fetching the route ahead is wasted.
        prefetch={false}
        onClick={(event) => {
          if (!isPlainClick(event)) return;
          event.preventDefault();
          openDetail(id, event.currentTarget);
        }}
      />
      <div className="head">
        <span className="label">{head}</span>
        <span className="hint" aria-hidden="true">
          <span>{hint}</span>
          <i>
            <Icon name="outward" className="icon" />
          </i>
        </span>
      </div>
      {children}
    </article>
  );
}
