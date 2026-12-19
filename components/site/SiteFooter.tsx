import { Suspense } from 'react';

import BlueskyIcon from '@/components/icons/BlueskyIcon';
import Icon, { type IconName } from '@/components/icons/Icon';
import InstagramIcon from '@/components/icons/InstagramIcon';
import LinkedinIcon from '@/components/icons/LinkedinIcon';
import SpotifyIcon from '@/components/icons/SpotifyIcon';
import ThreadsIcon from '@/components/icons/ThreadsIcon';
import SiteLink from '@/components/link/SiteLink';
import LiveStatus from '@/components/status/LiveStatus';

import { spotifyProfileUrl } from '@/lib/site/identity';
import { site } from '@/lib/site/identity';
import { routedPages } from '@/lib/site/navigation';
import { randomlyChooseTagline, taglineHref } from '@/lib/site/taglines';
import { isPrivatePreview } from '@/lib/studio/config';

import FeedsButton from './FeedsButton';
import FooterFrame from './FooterFrame';
import FooterLockup from './FooterLockup';
import Webrings from './Webrings';
import './site.css';

/**
 * Brand stays available by direct link without promotion in the footer.
 * Search opens the command palette. Its trigger submits to /search when
 * scripts cannot run.
 */
const PAGES = routedPages
  .filter((page) => page.path !== '/brand')
  .map((page) => ({
    label: page.label,
    href: page.path,
  }));

const WORK_PATHS = ['/writings', '/projects', '/initiatives', '/media'];
const PROFILE_PATHS = ['/about', '/research', '/sitemap'];

function pagesAt(paths: string[]) {
  return paths.flatMap((path) => PAGES.filter((page) => page.href === path));
}

const FOOTER_PAGES = [
  ...pagesAt(WORK_PATHS),
  ...pagesAt(PROFILE_PATHS),
  // Newly routed pages remain reachable before they receive a position.
  ...PAGES.filter(
    (page) => ![...WORK_PATHS, ...PROFILE_PATHS].includes(page.href)
  ),
];

const ELSEWHERE: {
  label: string;
  href: string;
  icon: IconName;
}[] = [
  {
    label: 'Email',
    href: `mailto:${site.author.email}?subject=Hello%20Willie!`,
    icon: 'mail',
  },
];

// Keep Instagram beside Email even when compact footers hide secondary links.
const FOOTER_PROFILES = [...site.social].sort(
  (a, b) => Number(b.label === 'Instagram') - Number(a.label === 'Instagram')
);

interface SocialIconProps {
  label: string;
}

function SocialIcon({ label }: SocialIconProps) {
  switch (label) {
    case 'Bluesky':
      return <BlueskyIcon className="size-6" />;
    case 'Threads':
      return <ThreadsIcon className="size-6" />;
    case 'Instagram':
      return <InstagramIcon className="size-6" />;
    case 'LinkedIn':
      return <LinkedinIcon className="size-6" />;
    case 'GitHub':
      return <Icon name="github" size={24} viewBox="-1.8 -2.0863 27.6 27.6" />;
    default:
      return null;
  }
}

async function currentTagline(): Promise<string> {
  return randomlyChooseTagline();
}

async function Tagline() {
  const tagline = await currentTagline();
  const href = taglineHref(tagline);
  return (
    <p className="text-body-medium text-muted text-balance">
      {href ? (
        // A plain anchor: the target is a route handler, not a page the
        // router can render, so it takes a full navigation.
        <a
          href={href}
          className="site-footer__tagline-link transition-colors hover:text-accent"
        >
          {tagline}
        </a>
      ) : (
        tagline
      )}
    </p>
  );
}

/** How many profiles the collapsed row keeps beside the email link. */
const KEPT = 3;

const LINK =
  'inline-flex items-center gap-2 py-1 text-label-large text-ink transition-colors hover:text-accent';

/**
 * The end of every page: who this is, the way back to the main pages, the
 * feeds, and where else to find Willie. On the homepage, which asks for it
 * by rendering DockFooter, this same footer is the rail's contact row until
 * the page ends and then opens out of it (FooterFrame).
 */
export default function SiteFooter() {
  return (
    <FooterFrame>
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <FooterLockup name={site.name} />
            <div className="site-footer__brand-detail">
              <Suspense fallback={<p className="text-body-medium">&nbsp;</p>}>
                <Tagline />
              </Suspense>
            </div>
          </div>
          <div className="site-footer__navigation">
            <nav aria-label="Pages" className="site-footer__pages">
              <ul aria-label="Site">
                {FOOTER_PAGES.map((page) => (
                  <li key={page.href}>
                    <SiteLink preview={false} href={page.href} className={LINK}>
                      {page.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        {/* This is always one row. Profiles scroll when space is tight;
            city and Feeds retain their width. Never stack these groups. */}
        <div className="site-footer__row">
          <ul className="site-footer__profiles" data-footer-contact>
            {ELSEWHERE.map((place) => (
              <li key={place.href}>
                <SiteLink href={place.href} className={LINK}>
                  <Icon
                    name={place.icon}
                    size={24}
                    viewBox="-1.2 -1.2 26.4 26.4"
                  />
                  <span className="site-footer__label">{place.label}</span>
                </SiteLink>
              </li>
            ))}
            {FOOTER_PROFILES.map((profile, index) => (
              // The row is the homepage's footer while it is collapsed, and
              // only so much of it fits the rail's column: the ones past the
              // first few wait until the footer opens.
              <li
                key={profile.href}
                data-extra={index >= KEPT ? '' : undefined}
              >
                <a href={profile.href} rel="me" className={LINK}>
                  <SocialIcon label={profile.label} />
                  <span className="site-footer__label">{profile.label}</span>
                </a>
              </li>
            ))}
            <li data-extra="">
              <SiteLink href={spotifyProfileUrl} className={LINK}>
                <SpotifyIcon className="size-6" />
                <span className="site-footer__label">Spotify</span>
              </SiteLink>
            </li>
          </ul>
          <div className="site-footer__utilities">
            <Suspense fallback={null}>
              <LiveStatus />
            </Suspense>
            <Webrings placement="inline" />
            {!isPrivatePreview() && <FeedsButton />}
          </div>
        </div>
        <Webrings placement="stacked" />
      </div>
    </FooterFrame>
  );
}
