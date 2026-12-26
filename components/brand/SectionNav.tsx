'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';

import type { BrandPageSection } from '@/lib/brand/pages';

/** How far below the window's top a heading counts as reached. */
const REACHED = 120;

interface SectionNavProps {
  sections: readonly BrandPageSection[];
  /** The duration and easing of the color change, from the motion tokens. */
  effects: { duration: string; easing: string };
}

/**
 * The list of a page's sections. It marks the section being read: the last
 * heading that has scrolled up to the top of the window.
 */
export default function SectionNav({ sections, effects }: SectionNavProps) {
  const [current, setCurrent] = useState<string | undefined>(undefined);
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const ids = sections.flatMap((section) => [
      section.id,
      ...(section.children ?? []).map((child) => child.id),
    ]);
    let frame = 0;
    const update = () => {
      frame = 0;
      let reached: string | undefined;
      for (const id of ids) {
        const heading = document.getElementById(id);
        if (!heading) continue;
        if (heading.getBoundingClientRect().top > REACHED) break;
        reached = id;
      }
      // At the end of the page the last heading may never reach the top.
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setCurrent(atEnd ? ids.at(-1) : (reached ?? ids[0]));
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sections]);

  // In a short window the list scrolls, so it follows the marked section.
  useEffect(() => {
    const nav = list.current;
    const link = nav?.querySelector('[aria-current]');
    if (!nav || !link) return;
    const view = nav.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    if (box.top < view.top) nav.scrollTop -= view.top - box.top;
    else if (box.bottom > view.bottom)
      nav.scrollTop += box.bottom - view.bottom;
  }, [current]);

  const link = (item: BrandPageSection, open = false) => (
    <a
      href={`#${item.id}`}
      aria-current={current === item.id ? 'location' : undefined}
      data-open={open || undefined}
    >
      {item.label}
    </a>
  );

  return (
    <nav
      ref={list}
      className="brand-nav"
      aria-label="On this page"
      style={
        {
          '--effects-duration': effects.duration,
          '--effects-easing': effects.easing,
        } as CSSProperties
      }
    >
      <ul>
        {sections.map((item) => {
          const children = item.children ?? [];
          const open = children.some((child) => child.id === current);
          return (
            <li key={item.id}>
              {link(item, open)}
              {children.length > 0 && (
                <ul>
                  {children.map((child) => (
                    <li key={child.id}>{link(child)}</li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
