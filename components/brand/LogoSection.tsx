import Image from 'next/image';
import type { CSSProperties } from 'react';

import { ChapterOverview } from '@/components/brand/Chapter';
import { AssetDownloads } from '@/components/brand/Downloads.tsx';
import { LogoUsage } from '@/components/brand/LogoUsage.tsx';

import { kit } from '@/lib/brand/kit';

export default function LogoSection() {
  return (
    <section className="brand-chapter" aria-labelledby="mark">
      <h1 id="mark" tabIndex={-1}>
        Brand mark
      </h1>
      <ChapterOverview chapter="mark">
        <p className="brand-section-note">
          The cube is my brand mark and, in practice, my logo. Its job is to
          represent me wherever I show up. Sometimes that’s obvious, like an app
          icon or the opening of a talk. Sometimes it’s subtle, like a corner of
          a poster or a browser tab.
        </p>
        <p className="brand-section-note">
          It’s a little cheesy, but the cube is me: one whole with several
          sides. Everything on this page exists so it stays recognizable at any
          size and on any background. That’s why there are a few fixed versions,
          a rule for the room around it, and a minimum size.
        </p>
      </ChapterOverview>
      <section aria-labelledby="cube">
        <h2 id="cube" className="brand-subheading">
          The cube
        </h2>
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
        <h2 id="lockups" className="brand-subheading">
          The logo with my name
        </h2>
        <p className="brand-section-note">
          The cube won’t tell everyone who I am on its own. These versions put
          my name beside it, with the spacing already worked out. Use one when
          you’re introducing me rather than just identifying one of my projects.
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
