import Image from 'next/image';
import type { CSSProperties } from 'react';

import { AssetDownloads } from '@/components/brand/Downloads.tsx';

import { kit } from '@/lib/brand/kit';

/** Every version of the cube, with its files. */
export function CubeVersions() {
  return (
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
            <h4>{mark.label}</h4>
            <p>{mark.note}</p>
            <AssetDownloads files={mark.downloads} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** The wordmark and the lockups, with their files. */
export function Lockups() {
  return (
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
            <h4>{lockup.label}</h4>
            <p>{lockup.note}</p>
            <AssetDownloads files={lockup.downloads} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
