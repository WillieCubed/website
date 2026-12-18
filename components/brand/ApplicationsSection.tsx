import Image from 'next/image';
import type { CSSProperties } from 'react';

import { ChapterOverview, Principles } from '@/components/brand/Chapter';
import {
  Downloads,
  PlatformFiles,
  capitalize,
} from '@/components/brand/Downloads.tsx';

import { iosIconMask, kit } from '@/lib/brand/kit';

const PLATFORM_RULES = [
  {
    title: 'A small icon',
    text: 'Tabs and bookmarks show the mark at 16px. Use the small cut, whose faces sit further apart, at 48px and under.',
  },
  {
    title: 'A Home Screen icon',
    text: 'Anything that can be saved to a Home Screen ships an opaque square icon with the artwork inside the safe area, because the device crops it to its own shape.',
  },
  {
    title: 'Browser color',
    text: 'Set the theme color to the page surface, once for light and once for dark, so Safari and Chrome blend their own bars into the page. It is never pure white or black.',
  },
  {
    title: 'An app icon in layers',
    text: 'Give the platform separate layers: foreground, background, and one color. Apple lights them as glass and Android themes them.',
  },
  {
    title: 'A link preview with a name',
    text: 'A shared link shows the name and what the thing is. The cube alone doesn’t tell a stranger whose it is.',
  },
  {
    title: 'A version for each appearance',
    text: 'Where a platform offers light, dark, and tinted icons, supply all of them. A light icon left on a dark Home Screen looks out of place.',
  },
];

export default function ApplicationsSection() {
  return (
    <section className="brand-chapter" aria-labelledby="in-use">
      <h1 id="in-use" tabIndex={-1}>
        Platform adaptation
      </h1>
      <ChapterOverview chapter="platform">
        <p className="brand-section-note">
          Every platform shows a brand differently. A browser tab has 16 pixels,
          a Home Screen crops to its own shape, and a link preview has room for
          a name. The goal is the same on all of them: you recognize the cube
          and know whose thing you opened.
        </p>
        <p className="brand-section-note">
          So I adapt the artwork and the colors to each platform’s rules instead
          of forcing one file everywhere. This applies to anything I build, not
          only this site. The rules come first, and the files for each platform
          follow as reference.
        </p>
      </ChapterOverview>
      <section aria-labelledby="platform-rules">
        <h2 id="platform-rules" className="brand-subheading">
          What every project needs
        </h2>
        <Principles items={PLATFORM_RULES} />
      </section>
      <BrowserApplications />
      <SocialApplications />
      <AppleAppIcons />
      <AndroidAppIcons />
    </section>
  );
}

function BrowserApplications() {
  return (
    <section aria-labelledby="browser-icons" id="platforms">
      <h2 id="browser-icons" className="brand-subheading">
        Browser and Home Screen
      </h2>
      <p className="brand-section-note">
        I widen the gaps between the faces for the browser icon so you can still
        make out the cube at 16px. If you save the site to your Home Screen,
        your device uses one of the larger versions.
      </p>
      <div className="brand-grid brand-grid-wide">
        <figure className="brand-asset">
          <div className="brand-preview brand-use-preview">
            <div className="brand-browser-example" aria-hidden="true">
              <div className="brand-browser-tab">
                <Image
                  src="/brand/web/favicon.svg"
                  alt=""
                  aria-hidden="true"
                  width={16}
                  height={16}
                />
                <span>Willie Chalmers III</span>
                <span>×</span>
              </div>
              <div className="brand-browser-bar">
                <span>willie.page</span>
              </div>
            </div>
          </div>
          <figcaption>
            <h3>Browser tab</h3>
            <p>The icon at 16px, beside the page title.</p>
          </figcaption>
        </figure>
        <figure className="brand-asset">
          <div className="brand-preview brand-use-preview">
            <div className="brand-home-example" aria-hidden="true">
              <Image
                src="/brand/web/apple-touch-icon.png"
                alt=""
                aria-hidden="true"
                width={180}
                height={180}
                sizes="64px"
              />
              <span>Willie</span>
            </div>
          </div>
          <figcaption>
            <h3>Home Screen</h3>
            <p>The larger icon a phone shows once the site is saved.</p>
          </figcaption>
        </figure>
      </div>
      <PlatformFiles title="Web and PWA" />
    </section>
  );
}

function SocialApplications() {
  return (
    <section aria-labelledby="social">
      <h2 id="social" className="brand-subheading">
        Social profiles and link previews
      </h2>
      <p className="brand-section-note">
        I use the avatar across my profiles. For shared links, I include my name
        and what I do in the preview. You shouldn’t have to recognize the cube
        to know whose site you’re opening.
      </p>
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
              <h3>{asset.title}</h3>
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
    </section>
  );
}

function AppleAppIcons() {
  if (kit.appIcons.length === 0) return null;
  return (
    <section aria-labelledby="app-icon">
      <h2 id="app-icon" className="brand-subheading">
        Apple app icons
      </h2>
      <p className="brand-section-note">
        This is the cube in Liquid Glass. The three faces are separate layers in
        Icon Composer, which lets Apple’s renderer light them individually. It
        gives my otherwise flat logo some depth without changing the cube
        itself. These PNGs are useful for mockups; the editable Icon Composer
        version is in the{' '}
        <a href={kit.archive.href} download>
          brand kit
        </a>
        .
      </p>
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
              <h3>{capitalize(icon.appearance)}</h3>
              <Downloads files={icon.downloads} />
            </figcaption>
          </figure>
        ))}
      </div>
      <PlatformFiles title="Apple platforms" />
    </section>
  );
}

function AndroidAppIcons() {
  return (
    <section aria-labelledby="android-icons">
      <h2 id="android-icons" className="brand-subheading">
        Android app icons
      </h2>
      <p className="brand-section-note">
        On Android, I don’t get to pick the final outline. Your launcher might
        use a circle or a rounded square. The artwork leaves enough room around
        the cube for either crop, and the separate monochrome layer lets it
        follow your phone’s icon theme.
      </p>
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
              <h3>{title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
      <PlatformFiles title="Android" />
    </section>
  );
}
