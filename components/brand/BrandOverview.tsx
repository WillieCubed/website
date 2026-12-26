import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

import SiteLink from '@/components/link/SiteLink';

import { iosIconMask, kit } from '@/lib/brand/kit';
import { type BrandChapterPath, brandChapters } from '@/lib/brand/pages';
import { system } from '@/lib/brand/system';

const NAME_LOCKUP = kit.lockups.find(
  (lockup) => lockup.name === 'willie-chalmers-iii-lockup-ink'
);

/** Each chapter's card shows the thing itself, drawn from the kit. */
const SPECIMENS: Record<BrandChapterPath, ReactNode> = {
  '/brand/mark': NAME_LOCKUP && (
    <Image
      className="brand-overview-lockup"
      src={NAME_LOCKUP.preview}
      alt=""
      aria-hidden="true"
      width={NAME_LOCKUP.width}
      height={NAME_LOCKUP.height}
    />
  ),
  '/brand/colors': (
    <div className="brand-overview-palette">
      {kit.colors.map((color) => (
        <span key={color.key} style={{ backgroundColor: color.hex }} />
      ))}
    </div>
  ),
  '/brand/typography': (
    <p className="brand-overview-type">
      <span>Aa</span>
      <span className="font-mono">Aa</span>
    </p>
  ),
  '/brand/spacing': (
    <div className="brand-overview-spacing">
      {system.spacing.slice(0, 5).map((step) => (
        <span key={step.role} style={{ inlineSize: step.value }} />
      ))}
    </div>
  ),
  '/brand/layout': (
    <div className="brand-overview-layout">
      <span />
      <span />
      <span />
    </div>
  ),
  '/brand/shape': (
    <div className="brand-overview-shapes">
      {system.radius.map((radius) => (
        <span key={radius.name} style={{ borderRadius: radius.value }} />
      ))}
    </div>
  ),
  '/brand/motion': (
    <svg
      className="brand-overview-motion"
      viewBox="-4 -4 108 108"
      aria-hidden="true"
    >
      <path d="M0 0V100H100" />
      <path d="M0 100C20 20 20 0 100 0" />
    </svg>
  ),
  '/brand/platforms': (
    <div
      className="brand-overview-icons"
      style={{ '--ios-mask': iosIconMask() } as CSSProperties}
    >
      {kit.appIcons.map((icon) => (
        <Image
          key={icon.preview}
          className="brand-app-icon"
          src={icon.preview}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          sizes="72px"
          quality={90}
        />
      ))}
    </div>
  ),
};

/** The brand at a glance: one card per chapter, each a link to its page. */
export default function BrandOverview() {
  return (
    <section className="brand-overview" aria-label="Chapters">
      {brandChapters.map((chapter) => (
        <SiteLink
          key={chapter.path}
          href={chapter.path}
          preview={false}
          className="brand-asset brand-overview-card"
        >
          <div className="brand-preview" aria-hidden="true">
            {SPECIMENS[chapter.path]}
          </div>
          <div className="brand-overview-caption">
            <h2>{chapter.label}</h2>
            <p>{chapter.summary}</p>
          </div>
        </SiteLink>
      ))}
    </section>
  );
}
