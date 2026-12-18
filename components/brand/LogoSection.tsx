import Image from 'next/image';
import type { CSSProperties } from 'react';

import { ChapterOverview } from '@/components/brand/Chapter';
import { AssetDownloads } from '@/components/brand/Downloads.tsx';
import { LogoUsage } from '@/components/brand/LogoUsage.tsx';
import SectionHeading from '@/components/brand/SectionHeading';

import { kit } from '@/lib/brand/kit';

export default function LogoSection() {
  return (
    <section className="brand-chapter" aria-labelledby="mark">
      <h1 id="mark" tabIndex={-1}>
        Brand mark
      </h1>
      <ChapterOverview chapter="mark">
        <p className="brand-section-note">
          The cube is my brand mark and, in practice, my logo. It marks my work
          in any context, large or small.
        </p>
        <p className="brand-section-note">
          It appears at full size on an app icon or the first slide of a talk,
          and at 16 pixels in a browser tab or the corner of a poster. It has to
          be recognizable at both extremes, on light and on dark backgrounds.
          That is why there is a fixed set of versions, a clear space rule, and
          a minimum size.
        </p>
      </ChapterOverview>
      <section aria-labelledby="cube">
        <SectionHeading id="cube">The cube</SectionHeading>
        <div className="brand-grid">
          {kit.marks.map((mark) => (
            <figure
              key={mark.name}
              className="brand-asset"
              data-dark={mark.dark || undefined}
            >
              <div className="brand-preview">
                <Image
                  src={mark.preview}
                  alt={mark.label}
                  width={160}
                  height={160}
                />
              </div>
              <figcaption>
                <h3>{mark.label}</h3>
                <p>{mark.note}</p>
                <AssetDownloads files={mark.downloads} />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section aria-labelledby="lockups">
        <SectionHeading id="lockups">Wordmark and lockups</SectionHeading>
        <p className="brand-section-note">
          A lockup sets the cube beside a name at fixed spacing. Use one where
          the audience may not know the cube, such as an introduction or a title
          slide. The wordmark is the name alone, for places where the cube
          already appears nearby.
        </p>
        <div className="brand-grid brand-grid-wide">
          {kit.lockups.map((lockup) => (
            <figure
              key={lockup.name}
              className="brand-asset brand-asset-wide"
              data-dark={lockup.dark || undefined}
            >
              {/* Every lockup shows at one cap height, however wide it
                    runs; a long one scrolls inside its own card. */}
              <div
                className="brand-preview scroller"
                tabIndex={0}
                role="region"
                aria-label={`${lockup.label} preview`}
                style={
                  {
                    '--lockup-ratio': lockup.height / lockup.cap,
                  } as CSSProperties
                }
              >
                <Image
                  src={lockup.preview}
                  alt={lockup.label}
                  width={lockup.width}
                  height={lockup.height}
                />
              </div>
              <figcaption>
                <h3>{lockup.label}</h3>
                <p>{lockup.note}</p>
                <AssetDownloads files={lockup.downloads} />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <LogoUsage />
    </section>
  );
}
