import Image from 'next/image';
import type { CSSProperties } from 'react';

import DataTable from '@/components/brand/DataTable';
import {
  Downloads,
  PlatformFiles,
  capitalize,
} from '@/components/brand/Downloads.tsx';

import { iosIconMask, kit } from '@/lib/brand/kit';

const REQUIREMENTS = [
  {
    need: 'Small icon',
    where: 'Browser tabs, bookmarks, and history',
    supply:
      'The small version of the mark, whose faces sit further apart, at 48px and under.',
  },
  {
    need: 'Home Screen icon',
    where: 'Phone and tablet Home Screens, installed web apps',
    supply:
      'An opaque square with the artwork inside the safe area. The device crops it to its own shape.',
  },
  {
    need: 'Browser color',
    where: 'Safari and Chrome toolbars',
    supply:
      'A theme color equal to the page surface, one value for light and one for dark. Never pure white or black.',
  },
  {
    need: 'Layered app icon',
    where: 'Apple and Android app icons',
    supply:
      'Separate foreground, background, and single-color layers, so the system can light or tint them.',
  },
  {
    need: 'Icon appearances',
    where: 'Home Screens in light, dark, and tinted modes',
    supply: 'A version for each appearance the platform offers.',
  },
  {
    need: 'Link preview',
    where: 'Messages, social posts, and search results',
    supply: 'An image that carries the name and what the thing is.',
  },
];

/** Eight Home Screen positions, with the cube among placeholder apps. */
const HOME_SLOTS = Array.from({ length: 8 }, (_, index) =>
  index === 5 ? 'cube' : `app-${index}`
);

/** What an app or site supplies, and where each item appears. */
export function PlatformRequirements() {
  return (
    <DataTable
      caption="Platform requirements"
      noun="requirements"
      searchable={false}
      columns={[
        { key: 'need', label: 'Requirement' },
        { key: 'where', label: 'Where it appears', prose: true },
        { key: 'supply', label: 'What to supply', prose: true },
      ]}
      rows={REQUIREMENTS.map((values) => ({ values }))}
    />
  );
}

/** The tab icon and the Home Screen icon, with the web files. */
export function WebExamples() {
  return (
    <>
      <div className="brand-grid brand-grid-wide">
        <figure className="brand-asset">
          <div className="brand-preview brand-use-preview">
            <Image
              className="brand-browser-capture"
              src="/assets/brand/browser-tab.png"
              alt="A browser window showing the cube beside the page title in its tab"
              width={1120}
              height={560}
              sizes="(min-width: 700px) 440px, 90vw"
            />
          </div>
          <figcaption>
            <h4>Browser tab</h4>
            <p>
              The icon at 16px beside the page title, captured from a Chromium
              window.
            </p>
          </figcaption>
        </figure>
        <figure className="brand-asset">
          <div className="brand-preview brand-use-preview">
            <div className="brand-home-example" aria-hidden="true">
              {HOME_SLOTS.map((slot) =>
                slot === 'cube' ? (
                  <span key={slot} className="brand-home-app">
                    <Image
                      src="/brand/web/apple-touch-icon.png"
                      alt=""
                      aria-hidden="true"
                      width={180}
                      height={180}
                      sizes="56px"
                    />
                    <span>Willie</span>
                  </span>
                ) : (
                  <span key={slot} className="brand-home-app" data-placeholder>
                    <span />
                    <span />
                  </span>
                )
              )}
            </div>
          </div>
          <figcaption>
            <h4>Home Screen</h4>
            <p>
              The larger icon, among other apps once the site is saved. The grey
              tiles stand in for those apps.
            </p>
          </figcaption>
        </figure>
      </div>
      <PlatformFiles title="Web and PWA" />
    </>
  );
}

/** The avatar and the link preview, with their files. */
export function SocialExamples() {
  return (
    <>
      <div className="brand-grid brand-grid-wide">
        {[
          {
            title: 'Avatar',
            preview: 'avatar-1024.png',
            width: 1024,
            height: 1024,
            prefix: 'avatar-',
          },
          {
            title: 'Link preview',
            preview: 'og-image.svg',
            width: 1200,
            height: 630,
            prefix: 'og-image.',
          },
        ].map((asset) => (
          <figure className="brand-asset" key={asset.title}>
            <div
              className={`brand-preview brand-social-preview ${asset.prefix === 'avatar-' ? 'brand-avatar-preview' : ''}`}
            >
              <Image
                src={`/brand/social/${asset.preview}`}
                alt={`WillieCubed ${asset.title.toLowerCase()}`}
                width={asset.width}
                height={asset.height}
                sizes={
                  asset.prefix === 'avatar-'
                    ? '160px'
                    : '(min-width: 1200px) 516px, (min-width: 600px) 80vw, 90vw'
                }
              />
            </div>
            <figcaption>
              <h4>{asset.title}</h4>
              <Downloads
                files={(
                  kit.platforms.find((group) => group.title === 'Social')
                    ?.files ?? []
                )
                  .filter((file) => file.name.startsWith(asset.prefix))
                  .map((file) => ({
                    ...file,
                    label: file.name
                      .replace(/^avatar-(\d+)\.png$/, 'PNG $1')
                      .replace(/^og-image\.(\w+)$/, (_, type: string) =>
                        type.toUpperCase()
                      ),
                  }))}
              />
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

/** The app icon in each appearance, with the Apple files. */
export function AppleAppIcons() {
  if (kit.appIcons.length === 0) return null;
  return (
    <>
      {/* The renders are opaque squares because iOS applies its own
                mask. The previews borrow that outline so the glass rim
                shows whole; the downloads stay unmasked. */}
      <div
        className="brand-grid"
        style={{ '--ios-mask': iosIconMask() } as CSSProperties}
      >
        {kit.appIcons.map((icon) => (
          <figure
            key={icon.preview}
            className="brand-asset"
            data-dark={icon.appearance !== 'default' || undefined}
          >
            <div className="brand-preview">
              <Image
                src={icon.preview}
                alt={`WillieCubed app icon, ${icon.appearance} appearance`}
                width={1024}
                height={1024}
                sizes="160px"
                quality={90}
                className="brand-app-icon"
              />
            </div>
            <figcaption>
              <h4>{capitalize(icon.appearance)}</h4>
              <Downloads files={icon.downloads} />
            </figcaption>
          </figure>
        ))}
      </div>
      <PlatformFiles title="Apple platforms" />
    </>
  );
}

/** The launcher crops, with the Android files. */
export function AndroidAppIcons() {
  return (
    <>
      <div className="brand-grid brand-grid-wide">
        {[
          { title: 'Circle', crop: 'circular', shape: 'circle' },
          { title: 'Rounded square', crop: 'rounded-square', shape: 'square' },
        ].map(({ title, crop, shape }) => (
          <figure className="brand-asset" key={title}>
            <div className="brand-preview brand-use-preview">
              <Image
                className="brand-android-icon"
                data-shape={shape}
                src="/brand/android/play-store-512.png"
                alt={`Cube with a ${crop} launcher crop`}
                width={512}
                height={512}
                sizes="120px"
              />
            </div>
            <figcaption>
              <h4>{title}</h4>
            </figcaption>
          </figure>
        ))}
      </div>
      <PlatformFiles title="Android" />
    </>
  );
}
